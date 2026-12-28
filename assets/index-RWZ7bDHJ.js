var Wm=Object.defineProperty;var Xm=(i,e,t)=>e in i?Wm(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var we=(i,e,t)=>Xm(i,typeof e!="symbol"?e+"":e,t);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const wd="attached",qm="detached";const Dt="srgb",Gn="srgb-linear",el="linear",gt="srgb";const Ad="300 es";function Km(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ym(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Aa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $m(){const i=Aa("canvas");return i.style.display="block",i}const Rd={};function tl(...i){const e="THREE."+i.shift();console.log(e,...i)}function Mf(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ne(...i){i=Mf(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ve(...i){i=Mf(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ar(...i){const e=i.join(" ");e in Rd||(Rd[e]=!0,Ne(...i))}function Zm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Jm={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3};class Js{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Cd=1234567;const va=Math.PI/180,Pr=180/Math.PI;function Di(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[e&255]+fn[e>>8&255]+"-"+fn[e>>16&15|64]+fn[e>>24&255]+"-"+fn[t&63|128]+fn[t>>8&255]+"-"+fn[t>>16&255]+fn[t>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function it(i,e,t){return Math.max(e,Math.min(t,i))}function vu(i,e){return(i%e+e)%e}function Qm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function jm(i,e,t){return i!==e?(t-i)/(e-i):0}function Sa(i,e,t){return(1-t)*i+t*e}function eg(i,e,t,n){return Sa(i,e,1-Math.exp(-t*n))}function tg(i,e=1){return e-Math.abs(vu(i,e*2)-e)}function ng(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function ig(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function sg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function rg(i,e){return i+Math.random()*(e-i)}function ag(i){return i*(.5-Math.random())}function og(i){i!==void 0&&(Cd=i);let e=Cd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function lg(i){return i*va}function cg(i){return i*Pr}function ug(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function dg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Tf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function hg(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),d=r((e-n)/2),h=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*d,l*h,o*c);break;case"YZY":i.set(l*h,o*u,l*d,o*c);break;case"ZXZ":i.set(l*d,l*h,o*u,o*c);break;case"XZX":i.set(o*u,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*u,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*u,o*c);break;default:Ne("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ll(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Su(i,e){if(e.constructor===Float32Array)return i;const t=Ll(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function yu(i,e){if(e.constructor===Float32Array)return i;const t=Ll(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const Qs={DEG2RAD:va,RAD2DEG:Pr,generateUUID:Di,clamp:it,euclideanModulo:vu,mapLinear:Qm,inverseLerp:jm,lerp:Sa,damp:eg,pingpong:tg,smoothstep:ng,smootherstep:ig,randInt:sg,randFloat:rg,randFloatSpread:ag,seededRandom:og,degToRad:lg,radToDeg:cg,isPowerOfTwo:ug,ceilPowerOfTwo:dg,floorPowerOfTwo:Tf,setQuaternionFromProperEuler:hg,normalize:yu,denormalize:Su},dd=class dd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};dd.prototype.isVector2=!0;let We=dd;class ri{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(d!==v||l!==h||c!==f||u!==g){let m=l*h+c*f+u*g+d*v;m<0&&(h=-h,f=-f,g=-g,v=-v,m=-m);let p=1-o;if(m<.9995){const x=Math.acos(m),E=Math.sin(x);p=Math.sin(p*x)/E,o=Math.sin(o*x)/E,l=l*p+h*o,c=c*p+f*o,u=u*p+g*o,d=d*p+v*o}else{l=l*p+h*o,c=c*p+f*o,u=u*p+g*o,d=d*p+v*o;const x=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=x,c*=x,u*=x,d*=x}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[a],h=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+u*d+l*f-c*h,e[t+1]=l*g+u*h+c*d-o*f,e[t+2]=c*g+u*f+o*h-l*d,e[t+3]=u*g-o*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),d=o(r/2),h=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"YZX":this._x=h*u*d+c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d-h*f*g;break;case"XZY":this._x=h*u*d-c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d+h*f*g;break;default:Ne("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const hd=class hd{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ld.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ld.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return oc.copy(this).projectOnVector(e),this.sub(oc)}reflect(e){return this.sub(oc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};hd.prototype.isVector3=!0;let D=hd;const oc=new D,Ld=new ri,fd=class fd{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],x=s[1],E=s[4],b=s[7],w=s[2],T=s[5],_=s[8];return r[0]=a*v+o*x+l*w,r[3]=a*m+o*E+l*T,r[6]=a*p+o*b+l*_,r[1]=c*v+u*x+d*w,r[4]=c*m+u*E+d*T,r[7]=c*p+u*b+d*_,r[2]=h*v+f*x+g*w,r[5]=h*m+f*E+g*T,r[8]=h*p+f*b+g*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,g=t*d+n*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=d*v,e[1]=(s*c-u*n)*v,e[2]=(o*n-s*a)*v,e[3]=h*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ar("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(lc.makeScale(e,t)),this}rotate(e){return Ar("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(lc.makeRotation(-e)),this}translate(e,t){return Ar("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(lc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};fd.prototype.isMatrix3=!0;let Ke=fd;const lc=new Ke,Pd=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dd=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fg(){const i={enabled:!0,workingColorSpace:Gn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===gt&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===gt&&(s.r=Rr(s.r),s.g=Rr(s.g),s.b=Rr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===""?el:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gn]:{primaries:e,whitePoint:n,transfer:el,toXYZ:Pd,fromXYZ:Dd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Dt},outputColorSpaceConfig:{drawingBufferColorSpace:Dt}},[Dt]:{primaries:e,whitePoint:n,transfer:gt,toXYZ:Pd,fromXYZ:Dd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Dt}}}),i}const nt=fg();function Ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Rr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let rr;class pg{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{rr===void 0&&(rr=Aa("canvas")),rr.width=e.width,rr.height=e.height;const s=rr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=rr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Aa("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ki(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ki(t[n]/255)*255):t[n]=Ki(t[n]);return{data:t,width:e.width,height:e.height}}else return Ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let mg=0;class bu{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=Di(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(cc(s[a].image)):r.push(cc(s[a]))}else r=cc(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function cc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pg.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ne("Texture: Unable to serialize Texture."),{})}let gg=0;const uc=new D;class Kt extends Js{constructor(e=Kt.DEFAULT_IMAGE,t=Kt.DEFAULT_MAPPING,n=1001,s=1001,r=1006,a=1008,o=1023,l=1009,c=Kt.DEFAULT_ANISOTROPY,u=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=Di(),this.name="",this.source=new bu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(uc).x}get height(){return this.source.getSize(uc).y}get depth(){return this.source.getSize(uc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ne(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ne(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=300;Kt.DEFAULT_ANISOTROPY=1;const pd=class pd{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(c+1)/2,b=(f+1)/2,w=(p+1)/2,T=(u+h)/4,_=(d+v)/4,M=(g+m)/4;return E>b&&E>w?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=T/n,r=_/n):b>w?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=T/s,r=M/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=_/r,s=M/r),this.set(n,s,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(h-u)*(h-u));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(d-v)/x,this.z=(h-u)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};pd.prototype.isVector4=!0;let St=pd;class _g extends Js{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Kt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new bu(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ei extends _g{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Ef extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class xg extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Cl=class Cl{constructor(e,t,n,s,r,a,o,l,c,u,d,h,f,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,d,h,f,g,v,m)}set(e,t,n,s,r,a,o,l,c,u,d,h,f,g,v,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Cl().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/ar.setFromMatrixColumn(e,0).length(),r=1/ar.setFromMatrixColumn(e,1).length(),a=1/ar.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const h=a*u,f=a*d,g=o*u,v=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=h-v*c,t[9]=-o*l,t[2]=v-h*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){const h=l*u,f=l*d,g=c*u,v=c*d;t[0]=h+v*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=v+h*o,t[10]=a*l}else if(e.order==="ZXY"){const h=l*u,f=l*d,g=c*u,v=c*d;t[0]=h-v*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=v-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const h=a*u,f=a*d,g=o*u,v=o*d;t[0]=l*u,t[4]=g*c-f,t[8]=h*c+v,t[1]=l*d,t[5]=v*c+h,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const h=a*l,f=a*c,g=o*l,v=o*c;t[0]=l*u,t[4]=v-h*d,t[8]=g*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*d+g,t[10]=h-v*d}else if(e.order==="XZY"){const h=a*l,f=a*c,g=o*l,v=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+v,t[5]=a*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*u,t[10]=v*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vg,e,Sg)}lookAt(e,t,n){const s=this.elements;return Fn.subVectors(e,t),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),us.crossVectors(n,Fn),us.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),us.crossVectors(n,Fn)),us.normalize(),so.crossVectors(Fn,us),s[0]=us.x,s[4]=so.x,s[8]=Fn.x,s[1]=us.y,s[5]=so.y,s[9]=Fn.y,s[2]=us.z,s[6]=so.z,s[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],x=n[3],E=n[7],b=n[11],w=n[15],T=s[0],_=s[4],M=s[8],O=s[12],L=s[1],N=s[5],B=s[9],K=s[13],I=s[2],X=s[6],Q=s[10],W=s[14],oe=s[3],Y=s[7],se=s[11],ae=s[15];return r[0]=a*T+o*L+l*I+c*oe,r[4]=a*_+o*N+l*X+c*Y,r[8]=a*M+o*B+l*Q+c*se,r[12]=a*O+o*K+l*W+c*ae,r[1]=u*T+d*L+h*I+f*oe,r[5]=u*_+d*N+h*X+f*Y,r[9]=u*M+d*B+h*Q+f*se,r[13]=u*O+d*K+h*W+f*ae,r[2]=g*T+v*L+m*I+p*oe,r[6]=g*_+v*N+m*X+p*Y,r[10]=g*M+v*B+m*Q+p*se,r[14]=g*O+v*K+m*W+p*ae,r[3]=x*T+E*L+b*I+w*oe,r[7]=x*_+E*N+b*X+w*Y,r[11]=x*M+E*B+b*Q+w*se,r[15]=x*O+E*K+b*W+w*ae,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15],x=l*f-c*h,E=o*f-c*d,b=o*h-l*d,w=a*f-c*u,T=a*h-l*u,_=a*d-o*u;return t*(v*x-m*E+p*b)-n*(g*x-m*w+p*T)+s*(g*E-v*w+p*_)-r*(g*b-v*T+m*_)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],x=t*o-n*a,E=t*l-s*a,b=t*c-r*a,w=n*l-s*o,T=n*c-r*o,_=s*c-r*l,M=u*v-d*g,O=u*m-h*g,L=u*p-f*g,N=d*m-h*v,B=d*p-f*v,K=h*p-f*m,I=x*K-E*B+b*N+w*L-T*O+_*M;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const X=1/I;return e[0]=(o*K-l*B+c*N)*X,e[1]=(s*B-n*K-r*N)*X,e[2]=(v*_-m*T+p*w)*X,e[3]=(h*T-d*_-f*w)*X,e[4]=(l*L-a*K-c*O)*X,e[5]=(t*K-s*L+r*O)*X,e[6]=(m*b-g*_-p*E)*X,e[7]=(u*_-h*b+f*E)*X,e[8]=(a*B-o*L+c*M)*X,e[9]=(n*L-t*B-r*M)*X,e[10]=(g*T-v*b+p*x)*X,e[11]=(d*b-u*T-f*x)*X,e[12]=(o*O-a*N-l*M)*X,e[13]=(t*N-n*O+s*M)*X,e[14]=(v*E-g*w-m*x)*X,e[15]=(u*w-d*E+h*x)*X,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,g=r*d,v=a*u,m=a*d,p=o*d,x=l*c,E=l*u,b=l*d,w=n.x,T=n.y,_=n.z;return s[0]=(1-(v+p))*w,s[1]=(f+b)*w,s[2]=(g-E)*w,s[3]=0,s[4]=(f-b)*T,s[5]=(1-(h+p))*T,s[6]=(m+x)*T,s[7]=0,s[8]=(g+E)*_,s[9]=(m-x)*_,s[10]=(1-(h+v))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ar.set(s[0],s[1],s[2]).length();const o=ar.set(s[4],s[5],s[6]).length(),l=ar.set(s[8],s[9],s[10]).length();r<0&&(a=-a),oi.copy(this);const c=1/a,u=1/o,d=1/l;return oi.elements[0]*=c,oi.elements[1]*=c,oi.elements[2]*=c,oi.elements[4]*=u,oi.elements[5]*=u,oi.elements[6]*=u,oi.elements[8]*=d,oi.elements[9]*=d,oi.elements[10]*=d,t.setFromRotationMatrix(oi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=2e3,l=!1){const c=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s);let g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===2e3)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===2001)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=2e3,l=!1){const c=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),f=-(n+s)/(n-s);let g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===2e3)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===2001)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Cl.prototype.isMatrix4=!0;let Xe=Cl;const ar=new D,oi=new Xe,vg=new D(0,0,0),Sg=new D(1,1,1),us=new D,so=new D,Fn=new D,Id=new Xe,Nd=new ri;class ys{constructor(e=0,t=0,n=0,s=ys.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(it(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-it(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(it(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Id.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Id,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nd.setFromEuler(this),this.setFromQuaternion(Nd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ys.DEFAULT_ORDER="XYZ";class Mu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let yg=0;const Ud=new D,or=new ri,Ui=new Xe,ro=new D,Qr=new D,bg=new D,Mg=new ri,Fd=new D(1,0,0),Od=new D(0,1,0),Bd=new D(0,0,1),kd={type:"added"},Tg={type:"removed"},lr={type:"childadded",child:null},dc={type:"childremoved",child:null};class wt extends Js{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=Di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=wt.DEFAULT_UP.clone();const e=new D,t=new ys,n=new ri,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xe},normalMatrix:{value:new Ke}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=wt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return or.setFromAxisAngle(e,t),this.quaternion.multiply(or),this}rotateOnWorldAxis(e,t){return or.setFromAxisAngle(e,t),this.quaternion.premultiply(or),this}rotateX(e){return this.rotateOnAxis(Fd,e)}rotateY(e){return this.rotateOnAxis(Od,e)}rotateZ(e){return this.rotateOnAxis(Bd,e)}translateOnAxis(e,t){return Ud.copy(e).applyQuaternion(this.quaternion),this.position.add(Ud.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fd,e)}translateY(e){return this.translateOnAxis(Od,e)}translateZ(e){return this.translateOnAxis(Bd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ro.copy(e):ro.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(Qr,ro,this.up):Ui.lookAt(ro,Qr,this.up),this.quaternion.setFromRotationMatrix(Ui),s&&(Ui.extractRotation(s.matrixWorld),or.setFromRotationMatrix(Ui),this.quaternion.premultiply(or.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ve("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kd),lr.child=e,this.dispatchEvent(lr),lr.child=null):Ve("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tg),dc.child=e,this.dispatchEvent(dc),dc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kd),lr.child=e,this.dispatchEvent(lr),lr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,e,bg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,Mg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}wt.DEFAULT_UP=new D(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ei extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Eg={type:"move"};class hc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Eg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ei;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const wf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ds={h:0,s:0,l:0},ao={h:0,s:0,l:0};function fc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Fe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=nt.workingColorSpace){if(e=vu(e,1),t=it(t,0,1),n=it(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=fc(a,r,e+1/3),this.g=fc(a,r,e),this.b=fc(a,r,e-1/3)}return nt.colorSpaceToWorking(this,s),this}setStyle(e,t=Dt){function n(r){r!==void 0&&parseFloat(r)<1&&Ne("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ne("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ne("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dt){const n=wf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ne("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}copyLinearToSRGB(e){return this.r=Rr(e.r),this.g=Rr(e.g),this.b=Rr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dt){return nt.workingToColorSpace(pn.copy(this),e),Math.round(it(pn.r*255,0,255))*65536+Math.round(it(pn.g*255,0,255))*256+Math.round(it(pn.b*255,0,255))}getHexString(e=Dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(pn.copy(this),t);const n=pn.r,s=pn.g,r=pn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=Dt){nt.workingToColorSpace(pn.copy(this),e);const t=pn.r,n=pn.g,s=pn.b;return e!==Dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ds),this.setHSL(ds.h+e,ds.s+t,ds.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ds),e.getHSL(ao);const n=Sa(ds.h,ao.h,t),s=Sa(ds.s,ao.s,t),r=Sa(ds.l,ao.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const pn=new Fe;Fe.NAMES=wf;class Af extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ys,this.environmentIntensity=1,this.environmentRotation=new ys,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const li=new D,Fi=new D,pc=new D,Oi=new D,cr=new D,ur=new D,Hd=new D,mc=new D,gc=new D,_c=new D,xc=new St,vc=new St,Sc=new St;class Jn{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),li.subVectors(e,t),s.cross(li);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){li.subVectors(s,t),Fi.subVectors(n,t),pc.subVectors(e,t);const a=li.dot(li),o=li.dot(Fi),l=li.dot(pc),c=Fi.dot(Fi),u=Fi.dot(pc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const h=1/d,f=(c*l-o*u)*h,g=(a*u-o*l)*h;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Oi.x),l.addScaledVector(a,Oi.y),l.addScaledVector(o,Oi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return xc.setScalar(0),vc.setScalar(0),Sc.setScalar(0),xc.fromBufferAttribute(e,t),vc.fromBufferAttribute(e,n),Sc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(xc,r.x),a.addScaledVector(vc,r.y),a.addScaledVector(Sc,r.z),a}static isFrontFacing(e,t,n,s){return li.subVectors(n,t),Fi.subVectors(e,t),li.cross(Fi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),li.cross(Fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Jn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Jn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Jn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Jn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Jn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;cr.subVectors(s,n),ur.subVectors(r,n),mc.subVectors(e,n);const l=cr.dot(mc),c=ur.dot(mc);if(l<=0&&c<=0)return t.copy(n);gc.subVectors(e,s);const u=cr.dot(gc),d=ur.dot(gc);if(u>=0&&d<=u)return t.copy(s);const h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(cr,a);_c.subVectors(e,r);const f=cr.dot(_c),g=ur.dot(_c);if(g>=0&&f<=g)return t.copy(r);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(ur,o);const m=u*g-f*d;if(m<=0&&d-u>=0&&f-g>=0)return Hd.subVectors(r,s),o=(d-u)/(d-u+(f-g)),t.copy(s).addScaledVector(Hd,o);const p=1/(m+v+h);return a=v*p,o=h*p,t.copy(n).addScaledVector(cr,a).addScaledVector(ur,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class gi{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ci):ci.fromBufferAttribute(r,a),ci.applyMatrix4(e.matrixWorld),this.expandByPoint(ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),oo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),oo.copy(n.boundingBox)),oo.applyMatrix4(e.matrixWorld),this.union(oo)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ci),ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(jr),lo.subVectors(this.max,jr),dr.subVectors(e.a,jr),hr.subVectors(e.b,jr),fr.subVectors(e.c,jr),hs.subVectors(hr,dr),fs.subVectors(fr,hr),Fs.subVectors(dr,fr);let t=[0,-hs.z,hs.y,0,-fs.z,fs.y,0,-Fs.z,Fs.y,hs.z,0,-hs.x,fs.z,0,-fs.x,Fs.z,0,-Fs.x,-hs.y,hs.x,0,-fs.y,fs.x,0,-Fs.y,Fs.x,0];return!yc(t,dr,hr,fr,lo)||(t=[1,0,0,0,1,0,0,0,1],!yc(t,dr,hr,fr,lo))?!1:(co.crossVectors(hs,fs),t=[co.x,co.y,co.z],yc(t,dr,hr,fr,lo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Bi=[new D,new D,new D,new D,new D,new D,new D,new D],ci=new D,oo=new gi,dr=new D,hr=new D,fr=new D,hs=new D,fs=new D,Fs=new D,jr=new D,lo=new D,co=new D,Os=new D;function yc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Os.fromArray(i,r);const o=s.x*Math.abs(Os.x)+s.y*Math.abs(Os.y)+s.z*Math.abs(Os.z),l=e.dot(Os),c=t.dot(Os),u=n.dot(Os);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Gt=new D,uo=new We;let wg=0;class kn extends Js{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?Ll(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)uo.fromBufferAttribute(this,t),uo.applyMatrix3(e),this.setXY(t,uo.x,uo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Su(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):yu(e,this.array)}}class Rf extends kn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Cf extends kn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class It extends kn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Ag=new gi,ea=new D,bc=new D;class Ii{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Ag.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ea.subVectors(e,this.center);const t=ea.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ea,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ea.copy(e.center).add(bc)),this.expandByPoint(ea.copy(e.center).sub(bc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Rg=0;const qn=new Xe,Mc=new wt,pr=new D,On=new gi,ta=new gi,en=new D;class Yt extends Js{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=Di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Km(e)?Cf:Rf)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,t,n){return qn.makeTranslation(e,t,n),this.applyMatrix4(qn),this}scale(e,t,n){return qn.makeScale(e,t,n),this.applyMatrix4(qn),this}lookAt(e){return Mc.lookAt(e),Mc.updateMatrix(),this.applyMatrix4(Mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new It(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];On.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ii);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if(On.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];ta.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(On.min,ta.min),On.expandByPoint(en),en.addVectors(On.max,ta.max),On.expandByPoint(en)):(On.expandByPoint(ta.min),On.expandByPoint(ta.max))}On.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)en.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(en));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)en.fromBufferAttribute(o,c),l&&(pr.fromBufferAttribute(e,c),en.add(pr)),s=Math.max(s,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new kn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let O=0;O<n.count;O++)o[O]=new D,l[O]=new D;const u=new D,d=new D,h=new D,f=new We,g=new We,v=new We,m=new D,p=new D;function x(O,L,N){c[O]=c[L]=c[N]=1,u.fromBufferAttribute(n,O),d.fromBufferAttribute(n,L),h.fromBufferAttribute(n,N),f.fromBufferAttribute(r,O),g.fromBufferAttribute(r,L),v.fromBufferAttribute(r,N),d.sub(u),h.sub(u),g.sub(f),v.sub(f);const B=1/(g.x*v.y-v.x*g.y);isFinite(B)&&(m.copy(d).multiplyScalar(v.y).addScaledVector(h,-g.y).multiplyScalar(B),p.copy(h).multiplyScalar(g.x).addScaledVector(d,-v.x).multiplyScalar(B),o[O].add(m),o[L].add(m),o[N].add(m),l[O].add(p),l[L].add(p),l[N].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let O=0,L=E.length;O<L;++O){const N=E[O],B=N.start,K=N.count;for(let I=B,X=B+K;I<X;I+=3)x(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const b=new D,w=new D,T=new D,_=new D;function M(O){T.fromBufferAttribute(s,O),_.copy(T);const L=o[O];b.copy(L),b.sub(T.multiplyScalar(T.dot(L))).normalize(),w.crossVectors(_,L);const B=w.dot(l[O])<0?-1:1;a.setXYZW(O,b.x,b.y,b.z,B)}for(let O=0,L=n.count;O<L;++O)c[O]&&M(O);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new kn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);const s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,u=new D,d=new D;if(e)for(let h=0,f=e.count;h<f;h+=3){const g=e.getX(h+0),v=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*u;for(let p=0;p<u;p++)h[g++]=c[f++]}return new kn(h,u,d)}if(this.index===null)return Ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Yt,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){const h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){const f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Lf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Di()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Gd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Gd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Gd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Di()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const bn=new D;class Ra{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Ll(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){tl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new kn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ra(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){tl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Su(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):yu(e,this.data.array)}}const Tc=new D,Cg=new D,Lg=new Ke;class gs{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Tc.subVectors(n,t).cross(Cg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(Tc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Lg.getNormalMatrix(e),s=this.coplanarPoint(Tc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Pg=0;class di extends Js{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=Di(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ne(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ne(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Fe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new gs().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new We().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new We().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Pf extends di{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let mr;const na=new D,gr=new D,_r=new D,xr=new We,ia=new We,Df=new Xe,ho=new D,sa=new D,fo=new D,zd=new We,Ec=new We,Vd=new We;class Dg extends wt{constructor(e=new Pf){if(super(),this.isSprite=!0,this.type="Sprite",mr===void 0){mr=new Yt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Lf(t,5);mr.setIndex([0,1,2,0,2,3]),mr.setAttribute("position",new Ra(n,3,0,!1)),mr.setAttribute("uv",new Ra(n,2,3,!1))}this.geometry=mr,this.material=e,this.center=new We(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ve('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),gr.setFromMatrixScale(this.matrixWorld),Df.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),_r.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&gr.multiplyScalar(-_r.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;po(ho.set(-.5,-.5,0),_r,a,gr,s,r),po(sa.set(.5,-.5,0),_r,a,gr,s,r),po(fo.set(.5,.5,0),_r,a,gr,s,r),zd.set(0,0),Ec.set(1,0),Vd.set(1,1);let o=e.ray.intersectTriangle(ho,sa,fo,!1,na);if(o===null&&(po(sa.set(-.5,.5,0),_r,a,gr,s,r),Ec.set(0,1),o=e.ray.intersectTriangle(ho,fo,sa,!1,na),o===null))return;const l=e.ray.origin.distanceTo(na);l<e.near||l>e.far||t.push({distance:l,point:na.clone(),uv:Jn.getInterpolation(na,ho,sa,fo,zd,Ec,Vd,new We),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function po(i,e,t,n,s,r){xr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ia.x=r*xr.x-s*xr.y,ia.y=s*xr.x+r*xr.y):ia.copy(xr),i.copy(e),i.x+=ia.x,i.y+=ia.y,i.applyMatrix4(Df)}const ki=new D,wc=new D,mo=new D,go=new D;class Xa{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ki.copy(this.origin).addScaledVector(this.direction,t),ki.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){wc.copy(e).add(t).multiplyScalar(.5),mo.copy(t).sub(e).normalize(),go.copy(this.origin).sub(wc);const r=e.distanceTo(t)*.5,a=-this.direction.dot(mo),o=go.dot(this.direction),l=-go.dot(mo),c=go.lengthSq(),u=Math.abs(1-a*a);let d,h,f,g;if(u>0)if(d=a*l-o,h=a*o-l,g=r*u,d>=0)if(h>=-g)if(h<=g){const v=1/u;d*=v,h*=v,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(wc).addScaledVector(mo,h),f}intersectSphere(e,t){if(e.radius<0)return null;ki.subVectors(e.center,this.origin);const n=ki.dot(this.direction),s=ki.dot(ki)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ki)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,f=e.z-a.z,g=t.x-a.x,v=t.y-a.y,m=t.z-a.z,p=n.x-a.x,x=n.y-a.y,E=n.z-a.z,b=Math.abs(l),w=Math.abs(c),T=Math.abs(u);let _,M,O,L,N,B,K,I,X,Q,W,oe;if(b>=w&&b>=T?(O=l,B=d,X=g,oe=p,l>=0?(_=c,M=u,L=h,N=f,K=v,I=m,Q=x,W=E):(_=u,M=c,L=f,N=h,K=m,I=v,Q=E,W=x)):w>=T?(O=c,B=h,X=v,oe=x,c>=0?(_=u,M=l,L=f,N=d,K=m,I=g,Q=E,W=p):(_=l,M=u,L=d,N=f,K=g,I=m,Q=p,W=E)):(O=u,B=f,X=m,oe=E,u>=0?(_=l,M=c,L=d,N=h,K=g,I=v,Q=p,W=x):(_=c,M=l,L=h,N=d,K=v,I=g,Q=x,W=p)),O===0)return null;const Y=_/O,se=M/O,ae=1/O,Ce=L-Y*B,ue=N-se*B,k=K-Y*X,j=I-se*X,de=Q-Y*oe,ye=W-se*oe,_e=de*j-ye*k,Oe=Ce*ye-ue*de,bt=k*ue-j*Ce;if(s){if(_e<0||Oe<0||bt<0)return null}else if((_e<0||Oe<0||bt<0)&&(_e>0||Oe>0||bt>0))return null;const ke=_e+Oe+bt;if(ke===0)return null;const ot=ae*(_e*B+Oe*X+bt*oe);return(ke>0?ot<0:ot>0)?null:this.at(ot/ke,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class kt extends di{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ys,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Wd=new Xe,Bs=new Xa,_o=new Ii,Xd=new D,xo=new D,vo=new D,So=new D,Ac=new D,yo=new D,qd=new D,bo=new D;class at extends wt{constructor(e=new Yt,t=new kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){yo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],d=r[l];u!==0&&(Ac.fromBufferAttribute(d,e),a?yo.addScaledVector(Ac,u):yo.addScaledVector(Ac.sub(t),u))}t.add(yo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(r),Bs.copy(e.ray).recast(e.near),!(_o.containsPoint(Bs.origin)===!1&&(Bs.intersectSphere(_o,Xd)===null||Bs.origin.distanceToSquared(Xd)>(e.far-e.near)**2))&&(Wd.copy(r).invert(),Bs.copy(e.ray).applyMatrix4(Wd),!(n.boundingBox!==null&&Bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Bs)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){const m=h[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),E=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=x,w=E;b<w;b+=3){const T=o.getX(b),_=o.getX(b+1),M=o.getX(b+2);s=Mo(this,p,e,n,c,u,d,T,_,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const x=o.getX(m),E=o.getX(m+1),b=o.getX(m+2);s=Mo(this,a,e,n,c,u,d,x,E,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){const m=h[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),E=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=x,w=E;b<w;b+=3){const T=b,_=b+1,M=b+2;s=Mo(this,p,e,n,c,u,d,T,_,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const x=m,E=m+1,b=m+2;s=Mo(this,a,e,n,c,u,d,x,E,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Ig(i,e,t,n,s,r,a,o){let l;if(e.side===1?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===0,o),l===null)return null;bo.copy(o),bo.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(bo);return c<t.near||c>t.far?null:{distance:c,point:bo.clone(),object:i}}function Mo(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,xo),i.getVertexPosition(l,vo),i.getVertexPosition(c,So);const u=Ig(i,e,t,n,xo,vo,So,qd);if(u){const d=new D;Jn.getBarycoord(qd,xo,vo,So,d),s&&(u.uv=Jn.getInterpolatedAttribute(s,o,l,c,d,new We)),r&&(u.uv1=Jn.getInterpolatedAttribute(r,o,l,c,d,new We)),a&&(u.normal=Jn.getInterpolatedAttribute(a,o,l,c,d,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new D,materialIndex:0};Jn.getNormal(xo,vo,So,h.normal),u.face=h,u.barycoord=d}return u}const ra=new St,Kd=new St,Yd=new St,Ng=new St,$d=new Xe,To=new D,Rc=new Ii,Zd=new Xe,Cc=new Xa;class Ug extends at{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=wd,this.bindMatrix=new Xe,this.bindMatrixInverse=new Xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new gi),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,To),this.boundingBox.expandByPoint(To)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ii),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,To),this.boundingSphere.expandByPoint(To)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rc.copy(this.boundingSphere),Rc.applyMatrix4(s),e.ray.intersectsSphere(Rc)!==!1&&(Zd.copy(s).invert(),Cc.copy(e.ray).applyMatrix4(Zd),!(this.boundingBox!==null&&Cc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Cc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new St,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===wd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===qm?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ne("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;Kd.fromBufferAttribute(s.attributes.skinIndex,e),Yd.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(ra.copy(t),t.set(0,0,0,0)):(ra.set(t.x,t.y,t.z,1),t.set(0,0,0)),ra.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const a=Yd.getComponent(r);if(a!==0){const o=Kd.getComponent(r);$d.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Ng.copy(ra).applyMatrix4($d),a)}}return t.isVector4&&(t.w=ra.w),t.applyMatrix4(this.bindMatrixInverse)}}class If extends wt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Tu extends Kt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=1003,u=1003,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Jd=new Xe,Fg=new Xe;class Eu{constructor(e=[],t=[]){this.uuid=Di(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ne("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Xe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Xe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:Fg;Jd.multiplyMatrices(o,t[r]),Jd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Eu(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Tu(t,e,e,1023,1015);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(Ne("Skeleton: No bone found with UUID:",r),a=new If),this.bones.push(a),this.boneInverses.push(new Xe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class nl extends kn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const vr=new Xe,Qd=new Xe,Eo=[],jd=new gi,Og=new Xe,aa=new at,oa=new Ii;class wu extends at{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new nl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Og)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vr),jd.copy(e.boundingBox).applyMatrix4(vr),this.boundingBox.union(jd)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ii),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vr),oa.copy(e.boundingSphere).applyMatrix4(vr),this.boundingSphere.union(oa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(aa.geometry=this.geometry,aa.material=this.material,aa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oa.copy(this.boundingSphere),oa.applyMatrix4(n),e.ray.intersectsSphere(oa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vr),Qd.multiplyMatrices(n,vr),aa.matrixWorld=Qd,aa.raycast(e,Eo);for(let a=0,o=Eo.length;a<o;a++){const l=Eo[a];l.instanceId=r,l.object=this,t.push(l)}Eo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new nl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Tu(new Float32Array(s*this.count),s,this.count,1028,1015));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ks=new Ii,Bg=new We(.5,.5),wo=new D;class Ca{constructor(e=new gs,t=new gs,n=new gs,s=new gs,r=new gs,a=new gs){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],g=r[8],v=r[9],m=r[10],p=r[11],x=r[12],E=r[13],b=r[14],w=r[15];if(s[0].setComponents(c-a,f-u,p-g,w-x).normalize(),s[1].setComponents(c+a,f+u,p+g,w+x).normalize(),s[2].setComponents(c+o,f+d,p+v,w+E).normalize(),s[3].setComponents(c-o,f-d,p-v,w-E).normalize(),n)s[4].setComponents(l,h,m,b).normalize(),s[5].setComponents(c-l,f-h,p-m,w-b).normalize();else if(s[4].setComponents(c-l,f-h,p-m,w-b).normalize(),t===2e3)s[5].setComponents(c+l,f+h,p+m,w+b).normalize();else if(t===2001)s[5].setComponents(l,h,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(e){ks.center.set(0,0,0);const t=Bg.distanceTo(e.center);return ks.radius=.7071067811865476+t,ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(wo.x=s.normal.x>0?e.max.x:e.min.x,wo.y=s.normal.y>0?e.max.y:e.min.y,wo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(wo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const eh=new Xe;class Au{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];eh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ca),n[s].setFromProjectionMatrix(eh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ca),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new Au().copy(this)}}class il extends di{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const sl=new D,rl=new D,th=new Xe,la=new Xa,Ao=new Ii,Lc=new D,nh=new D;class La extends wt{constructor(e=new Yt,t=new il){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)sl.fromBufferAttribute(t,s-1),rl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=sl.distanceTo(rl);e.setAttribute("lineDistance",new It(n,1))}else Ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ao.copy(n.boundingSphere),Ao.applyMatrix4(s),Ao.radius+=r,e.ray.intersectsSphere(Ao)===!1)return;th.copy(s).invert(),la.copy(e.ray).applyMatrix4(th);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){const f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let v=f,m=g-1;v<m;v+=c){const p=u.getX(v),x=u.getX(v+1),E=Ro(this,e,la,l,p,x,v);E&&t.push(E)}if(this.isLineLoop){const v=u.getX(g-1),m=u.getX(f),p=Ro(this,e,la,l,v,m,g-1);p&&t.push(p)}}else{const f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=f,m=g-1;v<m;v+=c){const p=Ro(this,e,la,l,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){const v=Ro(this,e,la,l,g-1,f,g-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ro(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(sl.fromBufferAttribute(o,s),rl.fromBufferAttribute(o,r),t.distanceSqToSegment(sl,rl,Lc,nh)>n)return;Lc.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Lc);if(!(c<e.near||c>e.far))return{distance:c,point:nh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const ih=new D,sh=new D;class kg extends La{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)ih.fromBufferAttribute(t,s),sh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ih.distanceTo(sh);e.setAttribute("lineDistance",new It(n,1))}else Ne("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Hg extends La{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Nf extends di{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const rh=new Xe,qc=new Xa,Co=new Ii,Lo=new D;class Gg extends wt{constructor(e=new Yt,t=new Nf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Co.copy(n.boundingSphere),Co.applyMatrix4(s),Co.radius+=r,e.ray.intersectsSphere(Co)===!1)return;rh.copy(s).invert(),qc.copy(e.ray).applyMatrix4(rh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=h,v=f;g<v;g++){const m=c.getX(g);Lo.fromBufferAttribute(d,m),ah(Lo,m,l,s,e,t,this)}}else{const h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=h,v=f;g<v;g++)Lo.fromBufferAttribute(d,g),ah(Lo,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ah(i,e,t,n,s,r,a){const o=qc.distanceSqToPoint(i);if(o<t){const l=new D;qc.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Uf extends Kt{constructor(e=[],t=301,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class js extends Kt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Dr extends Kt{constructor(e,t,n=1014,s,r,a,o=1003,l=1003,c,u=1026,d=1){if(u!==1026&&u!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:d};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new bu(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Ff extends Dr{constructor(e,t=1014,n=301,s,r,a=1003,o=1003,l,c=1026){const u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Of extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Tn extends Yt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],d=[];let h=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new It(c,3)),this.setAttribute("normal",new It(u,3)),this.setAttribute("uv",new It(d,2));function g(v,m,p,x,E,b,w,T,_,M,O){const L=b/_,N=w/M,B=b/2,K=w/2,I=T/2,X=_+1,Q=M+1;let W=0,oe=0;const Y=new D;for(let se=0;se<Q;se++){const ae=se*N-K;for(let Ce=0;Ce<X;Ce++){const ue=Ce*L-B;Y[v]=ue*x,Y[m]=ae*E,Y[p]=I,c.push(Y.x,Y.y,Y.z),Y[v]=0,Y[m]=0,Y[p]=T>0?1:-1,u.push(Y.x,Y.y,Y.z),d.push(Ce/_),d.push(1-se/M),W+=1}}for(let se=0;se<M;se++)for(let ae=0;ae<_;ae++){const Ce=h+ae+X*se,ue=h+ae+X*(se+1),k=h+(ae+1)+X*(se+1),j=h+(ae+1)+X*se;l.push(Ce,ue,j),l.push(ue,k,j),oe+=6}o.addGroup(f,oe,O),f+=oe,h+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class al extends Yt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new D,u=new We;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){const f=n+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new It(a,3)),this.setAttribute("normal",new It(o,3)),this.setAttribute("uv",new It(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new al(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class tn extends Yt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],d=[],h=[],f=[];let g=0;const v=[],m=n/2;let p=0;x(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new It(d,3)),this.setAttribute("normal",new It(h,3)),this.setAttribute("uv",new It(f,2));function x(){const b=new D,w=new D;let T=0;const _=(t-e)/n;for(let M=0;M<=r;M++){const O=[],L=M/r,N=L*(t-e)+e;for(let B=0;B<=s;B++){const K=B/s,I=K*l+o,X=Math.sin(I),Q=Math.cos(I);w.x=N*X,w.y=-L*n+m,w.z=N*Q,d.push(w.x,w.y,w.z),b.set(X,_,Q).normalize(),h.push(b.x,b.y,b.z),f.push(K,1-L),O.push(g++)}v.push(O)}for(let M=0;M<s;M++)for(let O=0;O<r;O++){const L=v[O][M],N=v[O+1][M],B=v[O+1][M+1],K=v[O][M+1];(e>0||O!==0)&&(u.push(L,N,K),T+=3),(t>0||O!==r-1)&&(u.push(N,B,K),T+=3)}c.addGroup(p,T,0),p+=T}function E(b){const w=g,T=new We,_=new D;let M=0;const O=b===!0?e:t,L=b===!0?1:-1;for(let B=1;B<=s;B++)d.push(0,m*L,0),h.push(0,L,0),f.push(.5,.5),g++;const N=g;for(let B=0;B<=s;B++){const I=B/s*l+o,X=Math.cos(I),Q=Math.sin(I);_.x=O*Q,_.y=m*L,_.z=O*X,d.push(_.x,_.y,_.z),h.push(0,L,0),T.x=X*.5+.5,T.y=Q*.5*L+.5,f.push(T.x,T.y),g++}for(let B=0;B<s;B++){const K=w+B,I=N+B;b===!0?u.push(I,I+1,K):u.push(I+1,I,K),M+=3}c.addGroup(p,M,b===!0?1:2),p+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ol extends tn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new ol(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class vn extends Yt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,d=e/o,h=t/l,f=[],g=[],v=[],m=[];for(let p=0;p<u;p++){const x=p*h-a;for(let E=0;E<c;E++){const b=E*d-r;g.push(b,-x,0),v.push(0,0,1),m.push(E/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){const E=x+c*p,b=x+c*(p+1),w=x+1+c*(p+1),T=x+1+c*p;f.push(E,b,T),f.push(b,w,T)}this.setIndex(f),this.setAttribute("position",new It(g,3)),this.setAttribute("normal",new It(v,3)),this.setAttribute("uv",new It(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Cr extends Yt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const u=[],d=new D,h=new D,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const x=[],E=p/n,b=a+E*o,w=e*Math.cos(b),T=Math.sqrt(e*e-w*w);let _=0;p===0&&a===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let M=0;M<=t;M++){const O=M/t,L=s+O*r;d.x=-T*Math.cos(L),d.y=w,d.z=T*Math.sin(L),g.push(d.x,d.y,d.z),h.copy(d).normalize(),v.push(h.x,h.y,h.z),m.push(O+_,1-E),x.push(c++)}u.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){const E=u[p][x+1],b=u[p][x],w=u[p+1][x],T=u[p+1][x+1];(p!==0||a>0)&&f.push(E,b,T),(p!==n-1||l<Math.PI)&&f.push(b,w,T)}this.setIndex(f),this.setAttribute("position",new It(g,3)),this.setAttribute("normal",new It(v,3)),this.setAttribute("uv",new It(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ru extends Yt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],u=[],d=[],h=new D,f=new D,g=new D;for(let v=0;v<=n;v++){const m=a+v/n*o;for(let p=0;p<=s;p++){const x=p/s*r;f.x=(e+t*Math.cos(m))*Math.cos(x),f.y=(e+t*Math.cos(m))*Math.sin(x),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),g.subVectors(f,h).normalize(),u.push(g.x,g.y,g.z),d.push(p/s),d.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){const p=(s+1)*v+m-1,x=(s+1)*(v-1)+m-1,E=(s+1)*(v-1)+m,b=(s+1)*v+m;l.push(p,x,b),l.push(x,E,b)}this.setIndex(l),this.setAttribute("position",new It(c,3)),this.setAttribute("normal",new It(u,3)),this.setAttribute("uv",new It(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ru(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Ir(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(oh(s))s.isRenderTargetTexture?(Ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(oh(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Mn(i){const e={};for(let t=0;t<i.length;t++){const n=Ir(i[t]);for(const s in n)e[s]=n[s]}return e}function oh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function zg(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Bf(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}const Vg={clone:Ir,merge:Mn};var Wg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class bs extends di{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wg,this.fragmentShader=Xg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ir(e.uniforms),this.uniformsGroups=zg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Fe().setHex(s.value);break;case"v2":this.uniforms[n].value=new We().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new St().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ke().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Xe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class qg extends bs{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Bt extends di{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ys,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class _i extends Bt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new We(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return it(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ar('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ar('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Kg extends di{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Yg extends di{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function _s(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ha(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function $g(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function lh(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function Zg(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}class Wr{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Jg extends Wr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:r=e,o=2*t-n;break;case 2402:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case 2401:a=e,l=2*n-t;break;case 2402:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}const c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,p=-h*m+2*h*v-h*g,x=(1+h)*m+(-1.5-2*h)*v+(-.5+h)*g+1,E=(-1-f)*m+(1.5+f)*v+.5*g,b=f*m-f*v;for(let w=0;w!==o;++w)r[w]=p*a[u+w]+x*a[c+w]+E*a[l+w]+b*a[d+w];return r}}class Qg extends Wr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}}class jg extends Wr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class e0 extends Wr{interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){const g=(n-t)/(s-t),v=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*g;return r}const h=o*2,f=e-1;for(let g=0;g!==o;++g){const v=a[c+g],m=a[l+g],p=f*h+g*2,x=d[p],E=d[p+1],b=e*h+g*2,w=u[b],T=u[b+1],_=n0(n,t,x,w,s);r[g]=kf(_,v,E,T,m)}return r}}function kf(i,e,t,n,s){const r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function t0(i,e,t,n,s){const r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function n0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){const o=kf(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;const l=t0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class xi{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_s(t,this.TimeBufferType),this.values=_s(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:_s(e.times,Array),values:_s(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ha(e.settings)&&(n.settings={inTangents:_s(e.settings.inTangents,Array),outTangents:_s(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new jg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Qg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Jg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new e0(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ne("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ha(this.settings)&&(ch(this.settings.inTangents,e),ch(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ha(this.settings)&&(uh(this.settings.inTangents,e),uh(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(Ve("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(Ve("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){Ve("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ve("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Ym(s))for(let o=0,l=s.length;o!==l;++o){const c=s[o];if(isNaN(c)){Ve("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===2302,r=e.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{const d=o*n,h=d-n,f=d+n;for(let g=0;g!==n;++g){const v=t[d+g];if(v!==t[h+g]||v!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const d=o*n,h=a*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ha(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}}function ch(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function uh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}xi.prototype.ValueTypeName="";xi.prototype.TimeBufferType=Float32Array;xi.prototype.ValueBufferType=Float32Array;xi.prototype.DefaultInterpolation=2301;class Xr extends xi{constructor(e,t,n){super(e,t,n)}}Xr.prototype.ValueTypeName="bool";Xr.prototype.ValueBufferType=Array;Xr.prototype.DefaultInterpolation=2300;Xr.prototype.InterpolantFactoryMethodLinear=void 0;Xr.prototype.InterpolantFactoryMethodSmooth=void 0;class Hf extends xi{constructor(e,t,n,s){super(e,t,n,s)}}Hf.prototype.ValueTypeName="color";class Pa extends xi{constructor(e,t,n,s){super(e,t,n,s)}}Pa.prototype.ValueTypeName="number";class i0 extends Wr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t);let c=e*o;for(let u=c+o;c!==u;c+=4)ri.slerpFlat(r,0,a,c-o,a,c,l);return r}}class Da extends xi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new i0(this.times,this.values,this.getValueSize(),e)}}Da.prototype.ValueTypeName="quaternion";Da.prototype.InterpolantFactoryMethodSmooth=void 0;class qr extends xi{constructor(e,t,n){super(e,t,n)}}qr.prototype.ValueTypeName="string";qr.prototype.ValueBufferType=Array;qr.prototype.DefaultInterpolation=2300;qr.prototype.InterpolantFactoryMethodLinear=void 0;qr.prototype.InterpolantFactoryMethodSmooth=void 0;class ll extends xi{constructor(e,t,n,s){super(e,t,n,s)}}ll.prototype.ValueTypeName="vector";class s0{constructor(e="",t=-1,n=[],s=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Di(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(a0(n[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(xi.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const u=$g(l);l=lh(l,1,u),c=lh(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Pa(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],u=c.name.match(r);if(u&&u.length>1){const d=u[1];let h=s[d];h||(s[d]=h=[]),h.push(c)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function r0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Pa;case"vector":case"vector2":case"vector3":case"vector4":return ll;case"color":return Hf;case"quaternion":return Da;case"bool":case"boolean":return Xr;case"string":return qr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function a0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=r0(i.type);if(i.times===void 0){const n=[],s=[];Zg(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),ha(i.settings)&&(t.settings={inTangents:_s(i.settings.inTangents,Float32Array),outTangents:_s(i.settings.outTangents,Float32Array)}),t}const zi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(dh(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!dh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function dh(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class o0{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){const d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){const f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const l0=new o0;class Kr{constructor(e){this.manager=e!==void 0?e:l0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Kr.DEFAULT_MATERIAL_NAME="__DEFAULT";const Hi={};class c0 extends Error{constructor(e,t){super(e),this.response=t}}class Gf extends Kr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=zi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Hi[e]!==void 0){Hi[e].push({onLoad:t,onProgress:n,onError:s});return}Hi[e]=[],Hi[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ne("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=Hi[e],d=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=h?parseInt(h):0,g=f!==0;let v=0;const m=new ReadableStream({start(p){x();function x(){d.read().then(({done:E,value:b})=>{if(E)p.close();else{v+=b.byteLength;const w=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:f});for(let T=0,_=u.length;T<_;T++){const M=u[T];M.onProgress&&M.onProgress(w)}p.enqueue(b),x()}},E=>{p.error(E)})}}});return new Response(m)}else throw new c0(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{const d=/charset="?([^;"\s]*)"?/i.exec(o),h=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(h);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{zi.add(`file:${e}`,c);const u=Hi[e];delete Hi[e];for(let d=0,h=u.length;d<h;d++){const f=u[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{const u=Hi[e];if(u===void 0)throw this.manager.itemError(e),c;delete Hi[e];for(let d=0,h=u.length;d<h;d++){const f=u[d];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Sr=new WeakMap;class u0 extends Kr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=zi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=Sr.get(a);d===void 0&&(d=[],Sr.set(a,d)),d.push({onLoad:t,onError:s})}return a}const o=Aa("img");function l(){u(),t&&t(this);const d=Sr.get(this)||[];for(let h=0;h<d.length;h++){const f=d[h];f.onLoad&&f.onLoad(this)}Sr.delete(this),r.manager.itemEnd(e)}function c(d){u(),s&&s(d),zi.remove(`image:${e}`);const h=Sr.get(this)||[];for(let f=0;f<h.length;f++){const g=h[f];g.onError&&g.onError(d)}Sr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),zi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class d0 extends Kr{constructor(e){super(e)}load(e,t,n,s){const r=new Kt,a=new u0(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Pl extends wt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class h0 extends Pl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Pc=new Xe,hh=new D,fh=new D;class Cu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new We(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ca,this._frameExtents=new We(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;hh.setFromMatrixPosition(e.matrixWorld),t.position.copy(hh),fh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Pc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Pc,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Pc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Po=new D,Do=new ri,Si=new D;class zf extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Po,Do,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Po,Do,Si.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Po,Do,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Po,Do,Si.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ps=new D,ph=new We,mh=new We;class Cn extends zf{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Pr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(va*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Pr*2*Math.atan(Math.tan(va*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ps.x,ps.y).multiplyScalar(-e/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ps.x,ps.y).multiplyScalar(-e/ps.z)}getViewSize(e,t){return this.getViewBounds(e,ph,mh),t.subVectors(mh,ph)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(va*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class f0 extends Cu{constructor(){super(new Cn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Pr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class p0 extends Pl{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new f0}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class m0 extends Cu{constructor(){super(new Cn(90,1,.5,500)),this.isPointLightShadow=!0}}class g0 extends Pl{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new m0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Lu extends zf{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class _0 extends Cu{constructor(){super(new Lu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Pu extends Pl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new _0}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class ya{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Dc=new WeakMap;class x0 extends Kr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ne("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ne("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=zi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Dc.has(a)===!0?(s&&s(Dc.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return zi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Dc.set(l,c),zi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});zi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const yr=-90,br=1;class Kc extends wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Cn(yr,br,e,t);s.layers=this.layers,this.add(s);const r=new Cn(yr,br,e,t);r.layers=this.layers,this.add(r);const a=new Cn(yr,br,e,t);a.layers=this.layers,this.add(a);const o=new Cn(yr,br,e,t);o.layers=this.layers,this.add(o);const l=new Cn(yr,br,e,t);l.layers=this.layers,this.add(l);const c=new Cn(yr,br,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class v0 extends Cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Du="\\[\\]\\.:\\/",S0=new RegExp("["+Du+"]","g"),Iu="[^"+Du+"]",y0="[^"+Du.replace("\\.","")+"]",b0=/((?:WC+[\/:])*)/.source.replace("WC",Iu),M0=/(WCOD+)?/.source.replace("WCOD",y0),T0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Iu),E0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Iu),w0=new RegExp("^"+b0+M0+T0+E0+"$"),A0=["material","materials","bones","map"];class R0{constructor(e,t,n){const s=n||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class _t{constructor(e,t,n){this.path=t,this.parsedPath=n||_t.parseTrackName(t),this.node=_t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new _t.Composite(e,t,n):new _t(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(S0,"")}static parseTrackName(e){const t=w0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);A0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=_t.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[s];if(a===void 0){const c=t.nodeName;Ve("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}_t.Composite=R0;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const gh=new Xe;class Vf{constructor(e,t,n=0,s=1/0){this.ray=new Xa(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Mu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ve("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return gh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gh),this}intersectObject(e,t=!0,n=[]){return Yc(e,this,n,t),n.sort(_h),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Yc(e[s],this,n,t);return n.sort(_h),n}}function _h(i,e){return i.distance-e.distance}function Yc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Yc(r[a],e,t,!0)}}class C0{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ne("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function xh(i,e,t,n){const s=L0(n);switch(t){case 1021:return i*e;case 1028:return i*e/s.components*s.byteLength;case 1029:return i*e/s.components*s.byteLength;case 1030:return i*e*2/s.components*s.byteLength;case 1031:return i*e*2/s.components*s.byteLength;case 1022:return i*e*3/s.components*s.byteLength;case 1023:return i*e*4/s.components*s.byteLength;case 1033:return i*e*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(e,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(i/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function L0(i){switch(i){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Wf(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function P0(i){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,d=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const u=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){const g=d[h],v=d[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,d[h]=v)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){const v=d[f];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var D0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,I0=`#ifdef USE_ALPHAHASH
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
#endif`,N0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,U0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,F0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,O0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,B0=`#ifdef USE_AOMAP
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
#endif`,k0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,H0=`#ifdef USE_BATCHING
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
#endif`,G0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,z0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,V0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,W0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,X0=`#ifdef USE_IRIDESCENCE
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
#endif`,q0=`#ifdef USE_BUMPMAP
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
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,J0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,j0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,e_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,t_=`#define PI 3.141592653589793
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
} // validated`,n_=`vec3 transformedNormal = objectNormal;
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
#endif`,i_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,s_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,r_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,a_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,o_="gl_FragColor = linearToOutputTexel( gl_FragColor );",l_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,c_=`#ifdef USE_ENVMAP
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
#endif`,u_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,d_=`#ifdef USE_ENVMAP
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
#endif`,h_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,f_=`#ifdef USE_ENVMAP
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
#endif`,p_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,m_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,g_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,__=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,x_=`#ifdef USE_GRADIENTMAP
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
}`,v_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,S_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,y_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,b_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,M_=`#ifdef USE_ENVMAP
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
#endif`,T_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,E_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,w_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,A_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,R_=`PhysicalMaterial material;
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
#endif`,C_=`uniform sampler2D dfgLUT;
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
}`,L_=`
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
#endif`,P_=`#if defined( RE_IndirectDiffuse )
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
#endif`,D_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,I_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,N_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,U_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,B_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,k_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,H_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,G_=`#if defined( USE_POINTS_UV )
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
#endif`,z_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,V_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,W_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,X_=`#if defined( USE_MORPHCOLORS )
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
#endif`,q_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K_=`#ifdef USE_MORPHTARGETS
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
#endif`,Y_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Z_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,J_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ex=`#ifdef USE_NORMALMAP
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
#endif`,tx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ix=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ax=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ox=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ux=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,px=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gx=`float getShadowMask() {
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
}`,_x=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xx=`#ifdef USE_SKINNING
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
#endif`,vx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sx=`#ifdef USE_SKINNING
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
#endif`,yx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ex=`#ifdef USE_TRANSMISSION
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
#endif`,wx=`#ifdef USE_TRANSMISSION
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
#endif`,Ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Px=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dx=`uniform sampler2D t2D;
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
}`,Ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nx=`uniform float backgroundBlurriness;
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
}`,Ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ox=`#include <common>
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
}`,Bx=`#if DEPTH_PACKING == 3200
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
}`,kx=`#define DISTANCE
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
}`,Hx=`#define DISTANCE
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
}`,Gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vx=`uniform float scale;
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
}`,Wx=`uniform vec3 diffuse;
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
}`,Xx=`#include <common>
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
}`,qx=`uniform vec3 diffuse;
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
}`,Kx=`#define LAMBERT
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
}`,Yx=`#define LAMBERT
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
}`,$x=`#define MATCAP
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
}`,Zx=`#define MATCAP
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
}`,Jx=`#define NORMAL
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
}`,Qx=`#define NORMAL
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
}`,jx=`#define PHONG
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
}`,ev=`#define PHONG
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
}`,tv=`#define STANDARD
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
}`,nv=`#define STANDARD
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
}`,iv=`#define TOON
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
}`,sv=`#define TOON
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
}`,rv=`uniform float size;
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
}`,av=`uniform vec3 diffuse;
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
}`,ov=`#include <common>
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
}`,lv=`uniform vec3 color;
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
}`,cv=`uniform float rotation;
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
}`,uv=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:D0,alphahash_pars_fragment:I0,alphamap_fragment:N0,alphamap_pars_fragment:U0,alphatest_fragment:F0,alphatest_pars_fragment:O0,aomap_fragment:B0,aomap_pars_fragment:k0,batching_pars_vertex:H0,batching_vertex:G0,begin_vertex:z0,beginnormal_vertex:V0,bsdfs:W0,iridescence_fragment:X0,bumpmap_pars_fragment:q0,clipping_planes_fragment:K0,clipping_planes_pars_fragment:Y0,clipping_planes_pars_vertex:$0,clipping_planes_vertex:Z0,color_fragment:J0,color_pars_fragment:Q0,color_pars_vertex:j0,color_vertex:e_,common:t_,defaultnormal_vertex:n_,displacementmap_pars_vertex:i_,displacementmap_vertex:s_,emissivemap_fragment:r_,emissivemap_pars_fragment:a_,colorspace_fragment:o_,colorspace_pars_fragment:l_,envmap_fragment:c_,envmap_common_pars_fragment:u_,envmap_pars_fragment:d_,envmap_pars_vertex:h_,envmap_physical_pars_fragment:M_,envmap_vertex:f_,fog_vertex:p_,fog_pars_vertex:m_,fog_fragment:g_,fog_pars_fragment:__,gradientmap_pars_fragment:x_,lightmap_pars_fragment:v_,lights_lambert_fragment:S_,lights_lambert_pars_fragment:y_,lights_pars_begin:b_,lights_toon_fragment:T_,lights_toon_pars_fragment:E_,lights_phong_fragment:w_,lights_phong_pars_fragment:A_,lights_physical_fragment:R_,lights_physical_pars_fragment:C_,lights_fragment_begin:L_,lights_fragment_maps:P_,lights_fragment_end:D_,lightprobes_pars_fragment:I_,logdepthbuf_fragment:N_,logdepthbuf_pars_fragment:U_,logdepthbuf_pars_vertex:F_,logdepthbuf_vertex:O_,map_fragment:B_,map_pars_fragment:k_,map_particle_fragment:H_,map_particle_pars_fragment:G_,metalnessmap_fragment:z_,metalnessmap_pars_fragment:V_,morphinstance_vertex:W_,morphcolor_vertex:X_,morphnormal_vertex:q_,morphtarget_pars_vertex:K_,morphtarget_vertex:Y_,normal_fragment_begin:$_,normal_fragment_maps:Z_,normal_pars_fragment:J_,normal_pars_vertex:Q_,normal_vertex:j_,normalmap_pars_fragment:ex,clearcoat_normal_fragment_begin:tx,clearcoat_normal_fragment_maps:nx,clearcoat_pars_fragment:ix,iridescence_pars_fragment:sx,opaque_fragment:rx,packing:ax,premultiplied_alpha_fragment:ox,project_vertex:lx,dithering_fragment:cx,dithering_pars_fragment:ux,roughnessmap_fragment:dx,roughnessmap_pars_fragment:hx,shadowmap_pars_fragment:fx,shadowmap_pars_vertex:px,shadowmap_vertex:mx,shadowmask_pars_fragment:gx,skinbase_vertex:_x,skinning_pars_vertex:xx,skinning_vertex:vx,skinnormal_vertex:Sx,specularmap_fragment:yx,specularmap_pars_fragment:bx,tonemapping_fragment:Mx,tonemapping_pars_fragment:Tx,transmission_fragment:Ex,transmission_pars_fragment:wx,uv_pars_fragment:Ax,uv_pars_vertex:Rx,uv_vertex:Cx,worldpos_vertex:Lx,background_vert:Px,background_frag:Dx,backgroundCube_vert:Ix,backgroundCube_frag:Nx,cube_vert:Ux,cube_frag:Fx,depth_vert:Ox,depth_frag:Bx,distance_vert:kx,distance_frag:Hx,equirect_vert:Gx,equirect_frag:zx,linedashed_vert:Vx,linedashed_frag:Wx,meshbasic_vert:Xx,meshbasic_frag:qx,meshlambert_vert:Kx,meshlambert_frag:Yx,meshmatcap_vert:$x,meshmatcap_frag:Zx,meshnormal_vert:Jx,meshnormal_frag:Qx,meshphong_vert:jx,meshphong_frag:ev,meshphysical_vert:tv,meshphysical_frag:nv,meshtoon_vert:iv,meshtoon_frag:sv,points_vert:rv,points_frag:av,shadow_vert:ov,shadow_frag:lv,sprite_vert:cv,sprite_frag:uv},Ee={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Ti={basic:{uniforms:Mn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:Mn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Fe(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:Mn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:Mn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:Mn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:Mn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:Mn([Ee.points,Ee.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:Mn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:Mn([Ee.common,Ee.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:Mn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:Mn([Ee.sprite,Ee.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:Mn([Ee.common,Ee.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:Mn([Ee.lights,Ee.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Ti.physical={uniforms:Mn([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};const Io={r:0,b:0,g:0},dv=new Xe,Xf=new Ke;Xf.set(-1,0,0,0,1,0,0,0,1);function hv(i,e,t,n,s,r){const a=new Fe(0);let o=s===!0?0:1,l,c,u=null,d=0,h=null;function f(x){let E=x.isScene===!0?x.background:null;if(E&&E.isTexture){const b=x.backgroundBlurriness>0;E=e.get(E,b)}return E}function g(x){let E=!1;const b=f(x);b===null?m(a,o):b&&b.isColor&&(m(b,1),E=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(x,E){const b=f(E);b&&b.isCubeTexture?(c===void 0&&(c=new at(new Tn(1,1,1),new bs({name:"BackgroundCubeMaterial",uniforms:Ir(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(dv.makeRotationFromEuler(E.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Xf),c.material.toneMapped=nt.getTransfer(b.colorSpace)!==gt,(u!==b||d!==b.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=b,d=b.version,h=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new at(new vn(2,2),new bs({name:"BackgroundMaterial",uniforms:Ir(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=nt.getTransfer(b.colorSpace)!==gt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=b,d=b.version,h=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,E){x.getRGB(Io,Bf(i)),t.buffers.color.setClear(Io.r,Io.g,Io.b,E,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,E=1){a.set(x),o=E,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(a,o)},render:g,addToRenderList:v,dispose:p}}function fv(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let r=s,a=!1;function o(N,B,K,I,X){let Q=!1;const W=d(N,I,K,B);r!==W&&(r=W,c(r.object)),Q=f(N,I,K,X),Q&&g(N,I,K,X),X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,b(N,B,K,I),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function u(N){return i.deleteVertexArray(N)}function d(N,B,K,I){const X=I.wireframe===!0;let Q=n[B.id];Q===void 0&&(Q={},n[B.id]=Q);const W=N.isInstancedMesh===!0?N.id:0;let oe=Q[W];oe===void 0&&(oe={},Q[W]=oe);let Y=oe[K.id];Y===void 0&&(Y={},oe[K.id]=Y);let se=Y[X];return se===void 0&&(se=h(l()),Y[X]=se),se}function h(N){const B=[],K=[],I=[];for(let X=0;X<t;X++)B[X]=0,K[X]=0,I[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:K,attributeDivisors:I,object:N,attributes:{},index:null}}function f(N,B,K,I){const X=r.attributes,Q=B.attributes;let W=0;const oe=K.getAttributes();for(const Y in oe)if(oe[Y].location>=0){const ae=X[Y];let Ce=Q[Y];if(Ce===void 0&&(Y==="instanceMatrix"&&N.instanceMatrix&&(Ce=N.instanceMatrix),Y==="instanceColor"&&N.instanceColor&&(Ce=N.instanceColor)),ae===void 0||ae.attribute!==Ce||Ce&&ae.data!==Ce.data)return!0;W++}return r.attributesNum!==W||r.index!==I}function g(N,B,K,I){const X={},Q=B.attributes;let W=0;const oe=K.getAttributes();for(const Y in oe)if(oe[Y].location>=0){let ae=Q[Y];ae===void 0&&(Y==="instanceMatrix"&&N.instanceMatrix&&(ae=N.instanceMatrix),Y==="instanceColor"&&N.instanceColor&&(ae=N.instanceColor));const Ce={};Ce.attribute=ae,ae&&ae.data&&(Ce.data=ae.data),X[Y]=Ce,W++}r.attributes=X,r.attributesNum=W,r.index=I}function v(){const N=r.newAttributes;for(let B=0,K=N.length;B<K;B++)N[B]=0}function m(N){p(N,0)}function p(N,B){const K=r.newAttributes,I=r.enabledAttributes,X=r.attributeDivisors;K[N]=1,I[N]===0&&(i.enableVertexAttribArray(N),I[N]=1),X[N]!==B&&(i.vertexAttribDivisor(N,B),X[N]=B)}function x(){const N=r.newAttributes,B=r.enabledAttributes;for(let K=0,I=B.length;K<I;K++)B[K]!==N[K]&&(i.disableVertexAttribArray(K),B[K]=0)}function E(N,B,K,I,X,Q,W){W===!0?i.vertexAttribIPointer(N,B,K,X,Q):i.vertexAttribPointer(N,B,K,I,X,Q)}function b(N,B,K,I){v();const X=I.attributes,Q=K.getAttributes(),W=B.defaultAttributeValues;for(const oe in Q){const Y=Q[oe];if(Y.location>=0){let se=X[oe];if(se===void 0&&(oe==="instanceMatrix"&&N.instanceMatrix&&(se=N.instanceMatrix),oe==="instanceColor"&&N.instanceColor&&(se=N.instanceColor)),se!==void 0){const ae=se.normalized,Ce=se.itemSize,ue=e.get(se);if(ue===void 0)continue;const k=ue.buffer,j=ue.type,de=ue.bytesPerElement,ye=j===i.INT||j===i.UNSIGNED_INT||se.gpuType===1013;if(se.isInterleavedBufferAttribute){const _e=se.data,Oe=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,bt=se.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let ke=0;ke<Y.locationSize;ke++)p(Y.location+ke,_e.meshPerAttribute);N.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let ke=0;ke<Y.locationSize;ke++)m(Y.location+ke);i.bindBuffer(i.ARRAY_BUFFER,k);for(let ke=0;ke<Y.locationSize;ke++)E(Y.location+ke,Ce/Y.locationSize,j,ae,Oe*de,(bt+Ce/Y.locationSize*ke)*de,ye)}else{if(se.isInstancedBufferAttribute){for(let _e=0;_e<Y.locationSize;_e++)p(Y.location+_e,se.meshPerAttribute);N.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let _e=0;_e<Y.locationSize;_e++)m(Y.location+_e);i.bindBuffer(i.ARRAY_BUFFER,k);for(let _e=0;_e<Y.locationSize;_e++)E(Y.location+_e,Ce/Y.locationSize,j,ae,Ce*de,Ce/Y.locationSize*_e*de,ye)}}else if(W!==void 0){const ae=W[oe];if(ae!==void 0)switch(ae.length){case 2:i.vertexAttrib2fv(Y.location,ae);break;case 3:i.vertexAttrib3fv(Y.location,ae);break;case 4:i.vertexAttrib4fv(Y.location,ae);break;default:i.vertexAttrib1fv(Y.location,ae)}}}}x()}function w(){O();for(const N in n){const B=n[N];for(const K in B){const I=B[K];for(const X in I){const Q=I[X];for(const W in Q)u(Q[W].object),delete Q[W];delete I[X]}}delete n[N]}}function T(N){if(n[N.id]===void 0)return;const B=n[N.id];for(const K in B){const I=B[K];for(const X in I){const Q=I[X];for(const W in Q)u(Q[W].object),delete Q[W];delete I[X]}}delete n[N.id]}function _(N){for(const B in n){const K=n[B];for(const I in K){const X=K[I];if(X[N.id]===void 0)continue;const Q=X[N.id];for(const W in Q)u(Q[W].object),delete Q[W];delete X[N.id]}}}function M(N){for(const B in n){const K=n[B],I=N.isInstancedMesh===!0?N.id:0,X=K[I];if(X!==void 0){for(const Q in X){const W=X[Q];for(const oe in W)u(W[oe].object),delete W[oe];delete X[Q]}delete K[I],Object.keys(K).length===0&&delete n[B]}}}function O(){L(),a=!0,r!==s&&(r=s,c(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:L,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function pv(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function mv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==1023&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const M=_===1016&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==1009&&_!==1015&&!M&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Ne("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:E,maxFragmentUniforms:b,maxSamples:w,samples:T}}function gv(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new gs,o=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){const g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{const x=r?0:n,E=x*4;let b=p.clippingState||null;l.value=b,b=u(g,h,E,f);for(let w=0;w!==E;++w)b[w]=t[w];p.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,g){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,x=h.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,b=f;E!==v;++E,b+=4)a.copy(d[E]).applyMatrix4(x,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}class Nu extends Ei{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Uf(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Tn(5,5,5),r=new bs({name:"CubemapFromEquirect",uniforms:Ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});r.uniforms.tEquirect.value=t;const a=new at(s,r),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=1006),new Kc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const vh=256,_v=3,xv=20,qf=256,Kf=16,vv=3,Sv=new D,yv=new Fe;class Ia{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Kc(1,10,null),this._boxMesh=new at(new Tn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=Sv}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(yv));const m=new Kc(n,s,u);return m.position.copy(o),m.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=g,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(vh,Tf(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?vh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Sh(e,!1,!1),n=Math.log2(e)-_v;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Sh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=bh()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yh()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=bv(),this._integrationMaterial=Mv());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Kf);for(let a=0;a<=n;a++){const o=Ia.lodToRoughness(a,n);if(a>n-vv)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(qf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Tv());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}}function Sh(i,e,t){return new Nu(i,{minFilter:1008,generateMipmaps:e,type:1016,colorSpace:Gn,depthBuffer:t})}function qa(i,e,t){return new bs({name:i,uniforms:e,vertexShader:Je.cube_vert,fragmentShader:t,side:1,blending:0,depthTest:!1,depthWrite:!1})}function bv(){return qa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qf}u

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
	`)}function Mv(){return qa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Kf}},`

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
	`)}function Tv(){return qa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xv}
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
	`)}function yh(){return qa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function bh(){return qa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ev(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){const f=h.mapping;if(f===303||f===304)if(e.has(h)){const g=e.get(h).texture;return o(g,h.mapping)}else{const g=h.image;if(g&&g.height>0){const v=new Nu(g.height);return v.fromEquirectangularTexture(i,h),e.set(h,v),h.addEventListener("dispose",c),o(v.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const f=h.mapping,g=f===303||f===304,v=f===301||f===302;if(g||v){let m=t.get(h);const p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new Ia(i)),m=g?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{const x=h.image;return g&&x&&x.height>0||v&&x&&l(x)?(n===null&&(n=new Ia(i)),m=g?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,f){return f===303?h.mapping=301:f===304&&(h.mapping=302),h}function l(h){let f=0;const g=6;for(let v=0;v<g;v++)h[v]!==void 0&&f++;return f===g}function c(h){const f=h.target;f.removeEventListener("dispose",c);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(h){const f=h.target;f.removeEventListener("dispose",u);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function wv(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Ar("WebGLRenderer: "+n+" extension not supported."),s}}}function Av(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);const v=r.get(g);v&&(e.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function u(g){const v=g.attributes;for(const m in v)e.update(v[m],i.ARRAY_BUFFER)}function d(g){const v=g.index,m=g.attributes.position;let p=0;if(m===void 0)return;const x=v!==null?v.array.length:m.array.length/3-1,E=m.count>=65535?Cf:Rf,b=new E(Math.ceil(x/3)*6,1),w=b.array;if(v!==null){const _=v.array;p=v.version;for(let M=0,O=0;M<x;M+=3){const L=_[M+0],N=_[M+1],B=_[M+2];w[O++]=L,w[O++]=N,w[O++]=N,w[O++]=B,w[O++]=B,w[O++]=L}}else{p=m.version;for(let _=0,M=0;_<x;_+=3){const O=_+0,L=_+1,N=_+2;w[M++]=O,w[M++]=L,w[M++]=L,w[M++]=N,w[M++]=N,w[M++]=O}}b.version=p;const T=r.get(g);T&&e.remove(T),r.set(g,b)}function h(g){const v=r.get(g);if(v){const m=g.index;m!==null&&v.version<m.version&&d(g)}else d(g);return r.get(g)}function f(){for(const g in s){const v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function Rv(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*a),t.update(h,n,1)}function c(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,d*a,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let v=0;for(let m=0;m<f;m++)v+=h[m];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Cv(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ve("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Lv(i,e,t){const n=new WeakMap,s=new St;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let h=n.get(o);if(h===void 0||h.count!==d){let L=function(){M.dispose(),n.delete(o),o.removeEventListener("dispose",L)};var f=L;h!==void 0&&h.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let b=0;g===!0&&(b=1),v===!0&&(b=2),m===!0&&(b=3);let w=o.attributes.position.count*b,T=1;w>e.maxTextureSize&&(T=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const _=new Float32Array(w*T*4*d),M=new Ef(_,w,T,d);M.type=1015,M.needsUpdate=!0;const O=b*4;for(let N=0;N<d;N++){const B=p[N],K=x[N],I=E[N],X=w*T*4*N;for(let Q=0;Q<B.count;Q++){const W=Q*O;g===!0&&(s.fromBufferAttribute(B,Q),_[X+W+0]=s.x,_[X+W+1]=s.y,_[X+W+2]=s.z,_[X+W+3]=0),v===!0&&(s.fromBufferAttribute(K,Q),_[X+W+4]=s.x,_[X+W+5]=s.y,_[X+W+6]=s.z,_[X+W+7]=0),m===!0&&(s.fromBufferAttribute(I,Q),_[X+W+8]=s.x,_[X+W+9]=s.y,_[X+W+10]=s.z,_[X+W+11]=I.itemSize===4?s.w:1)}}h={count:d,texture:M,size:new We(w,T)},n.set(o,h),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Pv(i,e,t,n,s){let r=new WeakMap;function a(c){const u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const Dv={1:"LINEAR_TONE_MAPPING",2:"REINHARD_TONE_MAPPING",3:"CINEON_TONE_MAPPING",4:"ACES_FILMIC_TONE_MAPPING",6:"AGX_TONE_MAPPING",7:"NEUTRAL_TONE_MAPPING",5:"CUSTOM_TONE_MAPPING"};function Iv(i,e,t,n,s,r){const a=new Ei(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new Yt;u.setAttribute("position",new It([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new It([0,2,0,0,2,0],2));const d=new qg({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new at(u,d),f=new Lu(-1,1,1,-1,0,1);let g=null,v=null,m=!1,p,x=null,E=[],b=!1;this.setSize=function(w,T){a.setSize(w,T),o!==null&&o.setSize(w,T),l!==null&&l.setSize(w,T);for(let _=0;_<E.length;_++){const M=E[_];M.setSize&&M.setSize(w,T)}},this.setEffects=function(w){E=w,b=E.length>0&&E[0].isRenderPass===!0;const T=a.width,_=a.height;E.length>0&&o===null&&(o=new Ei(T,_,{type:1016,depthBuffer:!1,stencilBuffer:!1}),l=new Ei(T,_,{type:1016,depthBuffer:!1,stencilBuffer:!1}));const M=s===!0&&E.some(O=>O.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new Dr(T,_),r===!0&&(c.format=1027,c.type=1020)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let O=0;O<E.length;O++){const L=E[O];L.setSize&&L.setSize(T,_),M&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(w,T){if(m||w.toneMapping===0&&E.length===0)return!1;if(x=T,T!==null){const _=T.width,M=T.height;(a.width!==_||a.height!==M)&&this.setSize(_,M)}return b===!1&&w.setRenderTarget(a),p=w.toneMapping,w.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(w,T){w.toneMapping=p,m=!0;let _=a,M=o;for(let O=0;O<E.length;O++){const L=E[O];L.enabled!==!1&&(L.render(w,M,_,T),L.needsSwap!==!1&&(_=M,M=M===o?l:o))}if(g!==w.outputColorSpace||v!==w.toneMapping){g=w.outputColorSpace,v=w.toneMapping,d.defines={},nt.getTransfer(g)===gt&&(d.defines.SRGB_TRANSFER="");const O=Dv[v];O&&(d.defines[O]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,w.setRenderTarget(x),w.render(h,f),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}const Yf=new Kt,$f=new Dr(1,1),Zf=new Ff(1),Jf=new Ef,Qf=new xg,jf=new Uf,Mh=[],Th=[],Eh=new Float32Array(16),wh=new Float32Array(9),Ah=new Float32Array(4);function Yr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Mh[s];if(r===void 0&&(r=new Float32Array(s),Mh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function $t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Dl(i,e){let t=Th[e];t===void 0&&(t=new Int32Array(e),Th[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Nv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Uv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2fv(this.addr,e),Zt(t,e)}}function Fv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;i.uniform3fv(this.addr,e),Zt(t,e)}}function Ov(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4fv(this.addr,e),Zt(t,e)}}function Bv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if($t(t,n))return;Ah.set(n),i.uniformMatrix2fv(this.addr,!1,Ah),Zt(t,n)}}function kv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if($t(t,n))return;wh.set(n),i.uniformMatrix3fv(this.addr,!1,wh),Zt(t,n)}}function Hv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if($t(t,n))return;Eh.set(n),i.uniformMatrix4fv(this.addr,!1,Eh),Zt(t,n)}}function Gv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function zv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2iv(this.addr,e),Zt(t,e)}}function Vv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3iv(this.addr,e),Zt(t,e)}}function Wv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4iv(this.addr,e),Zt(t,e)}}function Xv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function qv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2uiv(this.addr,e),Zt(t,e)}}function Kv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3uiv(this.addr,e),Zt(t,e)}}function Yv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4uiv(this.addr,e),Zt(t,e)}}function Il(i){return i.version===0&&(i.compareFunction=519,i.needsUpdate=!0),i}function $v(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Il($f):r=Yf,t.setTexture2D(e||r,s)}function Zv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Qf,s)}function Jv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Il(Zf):r=jf,t.setTextureCube(e||r,s)}function Qv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Jf,s)}function jv(i){switch(i){case 5126:return Nv;case 35664:return Uv;case 35665:return Fv;case 35666:return Ov;case 35674:return Bv;case 35675:return kv;case 35676:return Hv;case 5124:case 35670:return Gv;case 35667:case 35671:return zv;case 35668:case 35672:return Vv;case 35669:case 35673:return Wv;case 5125:return Xv;case 36294:return qv;case 36295:return Kv;case 36296:return Yv;case 35678:case 36198:case 36298:case 36306:case 35682:return $v;case 35679:case 36299:case 36307:return Zv;case 35680:case 36300:case 36308:case 36293:return Jv;case 36289:case 36303:case 36311:case 36292:return Qv}}function eS(i,e){i.uniform1fv(this.addr,e)}function tS(i,e){const t=Yr(e,this.size,2);i.uniform2fv(this.addr,t)}function nS(i,e){const t=Yr(e,this.size,3);i.uniform3fv(this.addr,t)}function iS(i,e){const t=Yr(e,this.size,4);i.uniform4fv(this.addr,t)}function sS(i,e){const t=Yr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function rS(i,e){const t=Yr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function aS(i,e){const t=Yr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function oS(i,e){i.uniform1iv(this.addr,e)}function lS(i,e){i.uniform2iv(this.addr,e)}function cS(i,e){i.uniform3iv(this.addr,e)}function uS(i,e){i.uniform4iv(this.addr,e)}function dS(i,e){i.uniform1uiv(this.addr,e)}function hS(i,e){i.uniform2uiv(this.addr,e)}function fS(i,e){i.uniform3uiv(this.addr,e)}function pS(i,e){i.uniform4uiv(this.addr,e)}function mS(i,e,t){const n=this.cache,s=e.length,r=Dl(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Il($f):a=Yf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function gS(i,e,t){const n=this.cache,s=e.length,r=Dl(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Qf,r[a])}function _S(i,e,t){const n=this.cache,s=e.length,r=Dl(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Il(Zf):a=jf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function xS(i,e,t){const n=this.cache,s=e.length,r=Dl(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Jf,r[a])}function vS(i){switch(i){case 5126:return eS;case 35664:return tS;case 35665:return nS;case 35666:return iS;case 35674:return sS;case 35675:return rS;case 35676:return aS;case 5124:case 35670:return oS;case 35667:case 35671:return lS;case 35668:case 35672:return cS;case 35669:case 35673:return uS;case 5125:return dS;case 36294:return hS;case 36295:return fS;case 36296:return pS;case 35678:case 36198:case 36298:case 36306:case 35682:return mS;case 35679:case 36299:case 36307:return gS;case 35680:case 36300:case 36308:case 36293:return _S;case 36289:case 36303:case 36311:case 36292:return xS}}class SS{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=jv(t.type)}}class yS{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vS(t.type)}}class bS{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Ic=/(\w+)(\])?(\[|\.)?/g;function Rh(i,e){i.seq.push(e),i.map[e.id]=e}function MS(i,e,t){const n=i.name,s=n.length;for(Ic.lastIndex=0;;){const r=Ic.exec(n),a=Ic.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Rh(t,c===void 0?new SS(o,i,e):new yS(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new bS(o),Rh(t,d)),t=d}}}class qo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);MS(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Ch(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const TS=37297;let ES=0;function wS(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Lh=new Ke;function AS(i){nt._getMatrix(Lh,nt.workingColorSpace,i);const e=`mat3( ${Lh.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case el:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return Ne("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ph(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+wS(i.getShaderSource(e),o)}else return r}function RS(i,e){const t=AS(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const CS={1:"Linear",2:"Reinhard",3:"Cineon",4:"ACESFilmic",6:"AgX",7:"Neutral",5:"Custom"};function LS(i,e){const t=CS[e];return t===void 0?(Ne("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const No=new D;function PS(){nt.getLuminanceCoefficients(No);const i=No.x.toFixed(4),e=No.y.toFixed(4),t=No.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function DS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fa).join(`
`)}function IS(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function NS(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function fa(i){return i!==""}function Dh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ih(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const US=/^[ \t]*#include +<([\w\d./]+)>/gm;function $c(i){return i.replace(US,FS)}function FS(i,e){const t=Je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return $c(t)}const OS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nh(i){return i.replace(OS,BS)}function BS(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Uh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const kS={1:"SHADOWMAP_TYPE_PCF",3:"SHADOWMAP_TYPE_VSM"};function HS(i){return kS[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const GS={302:"ENVMAP_MODE_REFRACTION"};function zS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":GS[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const VS={0:"ENVMAP_BLENDING_MULTIPLY",1:"ENVMAP_BLENDING_MIX",2:"ENVMAP_BLENDING_ADD"};function WS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":VS[i.combine]||"ENVMAP_BLENDING_NONE"}function XS(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=HS(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=zS(t),d=WS(t),h=DS(t),f=IS(r),g=s.createProgram();let v,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(fa).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(fa).join(`
`),m.length>0&&(m+=`
`)):(v=[Uh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fa).join(`
`),m=[Uh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?Je.tonemapping_pars_fragment:"",t.toneMapping!==0?LS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,RS("linearToOutputTexel",t.outputColorSpace),PS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fa).join(`
`)),a=$c(a),a=Dh(a,t),a=Ih(a,t),o=$c(o),o=Dh(o,t),o=Ih(o,t),a=Nh(a),o=Nh(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Ad?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ad?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=p+v+a,E=p+m+o,b=Ch(s,s.VERTEX_SHADER,x),w=Ch(s,s.FRAGMENT_SHADER,E);s.attachShader(g,b),s.attachShader(g,w),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(L){if(i.debug.checkShaderErrors){const N=s.getProgramInfoLog(g)||"",B=s.getShaderInfoLog(b)||"",K=s.getShaderInfoLog(w)||"",I=N.trim(),X=B.trim(),Q=K.trim();let W=!0,oe=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,b,w);else{const Y=Ph(s,b,"vertex"),se=Ph(s,w,"fragment");Ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+I+`
`+Y+`
`+se)}else I!==""?Ne("WebGLProgram: Program Info Log:",I):(X===""||Q==="")&&(oe=!1);oe&&(L.diagnostics={runnable:W,programLog:I,vertexShader:{log:X,prefix:v},fragmentShader:{log:Q,prefix:m}})}s.deleteShader(b),s.deleteShader(w),_=new qo(s,g),M=NS(s,g)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(g,TS)),O},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ES++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=w,this}let qS=0;class KS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new YS(e),t.set(e,n)),n}}class YS{constructor(e){this.id=qS++,this.code=e,this.usedTimes=0}}function $S(i){return i===1030||i===37490||i===36285}function ZS(i,e,t,n,s,r){const a=new Mu,o=new KS,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,M,O,L,N,B){const K=L.fog,I=N.geometry,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?L.environment:null,Q=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,W=e.get(_.envMap||X,Q),oe=h[_.type];let Y=n.precision;_.precision!==null&&(Y=n.getMaxPrecision(_.precision),Y!==_.precision&&Ne("WebGLProgram.getParameters:",_.precision,"not supported, using",Y,"instead."));const se=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,ae=se!==void 0?se.length:0;let Ce=0;I.morphAttributes.position!==void 0&&(Ce=1),I.morphAttributes.normal!==void 0&&(Ce=2),I.morphAttributes.color!==void 0&&(Ce=3);let ue,k,j,de;if(oe){const Te=Ti[oe];ue=Te.vertexShader,k=Te.fragmentShader}else{ue=_.vertexShader,k=_.fragmentShader;const Te=o.getVertexShaderStage(_),mt=o.getFragmentShaderStage(_);o.update(_,Te,mt),j=Te.id,de=mt.id}const ye=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),Oe=N.isInstancedMesh===!0,bt=N.isBatchedMesh===!0,ke=!!_.map,ot=!!_.matcap,ht=!!W,Qe=ht&&W.isPMREMTexture===!0,an=!!_.aoMap,Vt=!!_.lightMap,An=!!_.bumpMap&&_.wireframe===!1,Ct=!!_.normalMap,vi=!!_.displacementMap,Jt=!!_.emissiveMap,zn=!!_.metalnessMap,Vn=!!_.roughnessMap,Wn=_.anisotropy>0,F=_.clearcoat>0,Xn=_.diffuseRoughness>0,At=_.dispersion>0,Rt=_.retroreflectivity>0,be=_.iridescence>0,Wt=_.sheen>0,He=_.transmission>0,qe=Wn&&!!_.anisotropyMap,A=F&&!!_.clearcoatMap,S=F&&!!_.clearcoatNormalMap,G=F&&!!_.clearcoatRoughnessMap,le=Xn&&!!_.diffuseRoughnessMap,ie=be&&!!_.iridescenceMap,fe=be&&!!_.iridescenceThicknessMap,ve=Wt&&!!_.sheenColorMap,Z=Wt&&!!_.sheenRoughnessMap,ee=!!_.specularMap,me=!!_.specularColorMap,C=!!_.specularIntensityMap,te=He&&!!_.transmissionMap,$=He&&!!_.thicknessMap,ge=!!_.gradientMap,he=!!_.alphaMap,pe=_.alphaTest>0,Ue=!!_.alphaHash,Ze=!!_.extensions;let ce=0;_.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(ce=i.toneMapping);const Be=Qe?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,$e={shaderID:oe,shaderType:_.type,shaderName:_.name,vertexShader:ue,fragmentShader:k,defines:_.defines,customVertexShaderID:j,customFragmentShaderID:de,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:Y,batching:bt,batchingColor:bt&&N._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&N.instanceColor!==null,instancingMorph:Oe&&N.morphTexture!==null,outputColorSpace:ye===null?i.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:nt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:ke,matcap:ot,envMap:ht,envMapMode:ht&&W.mapping,envMapPMREM:Qe,envMapMaxLod:Qe?Be.length-1:null,envMapSize:Qe?Be[0].width:null,aoMap:an,lightMap:Vt,bumpMap:An,normalMap:Ct,displacementMap:vi,emissiveMap:Jt,normalMapObjectSpace:Ct&&_.normalMapType===1,normalMapTangentSpace:Ct&&_.normalMapType===0,packedNormalMap:Ct&&_.normalMapType===0&&$S(_.normalMap.format),metalnessMap:zn,roughnessMap:Vn,anisotropy:Wn,anisotropyMap:qe,clearcoat:F,clearcoatMap:A,clearcoatNormalMap:S,clearcoatRoughnessMap:G,diffuseRoughness:Xn,diffuseRoughnessMap:le,dispersion:At,retroreflection:Rt,iridescence:be,iridescenceMap:ie,iridescenceThicknessMap:fe,sheen:Wt,sheenColorMap:ve,sheenRoughnessMap:Z,specularMap:ee,specularColorMap:me,specularIntensityMap:C,transmission:He,transmissionMap:te,thicknessMap:$,gradientMap:ge,opaque:_.transparent===!1&&_.blending===1&&_.alphaToCoverage===!1,alphaMap:he,alphaTest:pe,alphaHash:Ue,combine:_.combine,mapUv:ke&&f(_.map.channel),aoMapUv:an&&f(_.aoMap.channel),lightMapUv:Vt&&f(_.lightMap.channel),bumpMapUv:An&&f(_.bumpMap.channel),normalMapUv:Ct&&f(_.normalMap.channel),displacementMapUv:vi&&f(_.displacementMap.channel),emissiveMapUv:Jt&&f(_.emissiveMap.channel),metalnessMapUv:zn&&f(_.metalnessMap.channel),roughnessMapUv:Vn&&f(_.roughnessMap.channel),anisotropyMapUv:qe&&f(_.anisotropyMap.channel),clearcoatMapUv:A&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(_.sheenRoughnessMap.channel),specularMapUv:ee&&f(_.specularMap.channel),specularColorMapUv:me&&f(_.specularColorMap.channel),specularIntensityMapUv:C&&f(_.specularIntensityMap.channel),transmissionMapUv:te&&f(_.transmissionMap.channel),thicknessMapUv:$&&f(_.thicknessMap.channel),alphaMapUv:he&&f(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Ct||Wn),vertexNormals:!!I.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!I.attributes.uv&&(ke||he),fog:!!K,useFog:_.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||I.attributes.normal===void 0&&Ct===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:_e,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:Ce,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:B.filter(Te=>Te.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:ce,decodeVideoTexture:ke&&_.map.isVideoTexture===!0&&nt.getTransfer(_.map.colorSpace)===gt,decodeVideoTextureEmissive:Jt&&_.emissiveMap.isVideoTexture===!0&&nt.getTransfer(_.emissiveMap.colorSpace)===gt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===2,flipSided:_.side===1,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ze&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&_.extensions.multiDraw===!0||bt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return $e.vertexUv1s=l.has(1),$e.vertexUv2s=l.has(2),$e.vertexUv3s=l.has(3),l.clear(),$e}function v(_){const M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(const O in _.defines)M.push(O),M.push(_.defines[O]);return _.isRawShaderMaterial===!1&&(m(M,_),p(M,_),M.push(i.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function m(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function p(_,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function x(_){const M=h[_.type];let O;if(M){const L=Ti[M];O=Vg.clone(L.uniforms)}else O=_.uniforms;return O}function E(_,M){let O=u.get(M);return O!==void 0?++O.usedTimes:(O=new XS(i,M,_,s),c.push(O),u.set(M,O)),O}function b(_){if(--_.usedTimes===0){const M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:x,acquireProgram:E,releaseProgram:b,releaseShaderCache:w,programs:c,dispose:T}}function JS(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function QS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Fh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Oh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,g,v,m,p){let x=i[e];return x===void 0?(x={id:h.id,object:h,geometry:f,material:g,materialVariant:a(h),groupOrder:v,renderOrder:h.renderOrder,z:m,group:p},i[e]=x):(x.id=h.id,x.object=h,x.geometry=f,x.material=g,x.materialVariant=a(h),x.groupOrder=v,x.renderOrder=h.renderOrder,x.z=m,x.group=p),e++,x}function l(h,f,g,v,m,p,x){x.reversedDepth===!0&&(m=-m);const E=o(h,f,g,v,m,p);g.transmission>0?n.push(E):g.transparent===!0?s.push(E):t.push(E)}function c(h,f,g,v,m,p){const x=o(h,f,g,v,m,p);g.transmission>0?n.unshift(x):g.transparent===!0?s.unshift(x):t.unshift(x)}function u(h,f){t.length>1&&t.sort(h||QS),n.length>1&&n.sort(f||Fh),s.length>1&&s.sort(f||Fh)}function d(){for(let h=e,f=i.length;h<f;h++){const g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function jS(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Oh,i.set(n,[a])):s>=r.length?(a=new Oh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function ey(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Fe};break;case"SpotLight":t={position:new D,direction:new D,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function ty(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let ny=0;function iy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function sy(i){const e=new ey,t=ty(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const s=new D,r=new Xe,a=new Xe;function o(c){let u=0,d=0,h=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,x=0,E=0,b=0,w=0,T=0,_=0,M=0,O=0,L=0;c.sort(iy);for(let B=0,K=c.length;B<K;B++){const I=c[B],X=I.color,Q=I.intensity,W=I.distance;let oe=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===1030?oe=I.shadow.map.texture:oe=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=X.r*Q,d+=X.g*Q,h+=X.b*Q;else if(I.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(I.sh.coefficients[Y],Q);L++}else if(I.isSunLight){const Y=e.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const se=I.shadow,ae=t.get(I);ae.shadowIntensity=se.intensity,ae.shadowBias=se.bias,ae.shadowNormalBias=se.normalBias,ae.shadowRadius=se.radius,ae.shadowMapSize.copy(se.mapSize).multiply(se.getFrameExtents()),n.sunShadow[g]=ae,n.sunShadowMap[g]=oe;const Ce=se.getViewportCount();for(let ue=0;ue<Ce;ue++)n.sunShadowMatrix[v+ue]=se.getMatrix(ue),n.sunShadowCascade[v+ue]=se._cascadeData[ue];v+=Ce,g++}n.sun[f]=Y,f++}else if(I.isDirectionalLight){const Y=e.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const se=I.shadow,ae=t.get(I);ae.shadowIntensity=se.intensity,ae.shadowBias=se.bias,ae.shadowNormalBias=se.normalBias,ae.shadowRadius=se.radius,ae.shadowMapSize=se.mapSize,n.directionalShadow[m]=ae,n.directionalShadowMap[m]=oe,n.directionalShadowMatrix[m]=I.shadow.matrix,w++}n.directional[m]=Y,m++}else if(I.isSpotLight){const Y=e.get(I);Y.position.setFromMatrixPosition(I.matrixWorld),Y.color.copy(X).multiplyScalar(Q),Y.distance=W,Y.coneCos=Math.cos(I.angle),Y.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Y.decay=I.decay,n.spot[x]=Y;const se=I.shadow;if(I.map&&(n.spotLightMap[M]=I.map,M++,se.updateMatrices(I),I.castShadow&&O++),n.spotLightMatrix[x]=se.matrix,I.castShadow){const ae=t.get(I);ae.shadowIntensity=se.intensity,ae.shadowBias=se.bias,ae.shadowNormalBias=se.normalBias,ae.shadowRadius=se.radius,ae.shadowMapSize=se.mapSize,n.spotShadow[x]=ae,n.spotShadowMap[x]=oe,_++}x++}else if(I.isRectAreaLight){const Y=e.get(I);Y.color.copy(X).multiplyScalar(Q),Y.halfWidth.set(I.width*.5,0,0),Y.halfHeight.set(0,I.height*.5,0),n.rectArea[E]=Y,E++}else if(I.isPointLight){const Y=e.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),Y.distance=I.distance,Y.decay=I.decay,I.castShadow){const se=I.shadow,ae=t.get(I);ae.shadowIntensity=se.intensity,ae.shadowBias=se.bias,ae.shadowNormalBias=se.normalBias,ae.shadowRadius=se.radius,ae.shadowMapSize=se.mapSize,ae.shadowCameraNear=se.camera.near,ae.shadowCameraFar=se.camera.far,n.pointShadow[p]=ae,n.pointShadowMap[p]=oe,n.pointShadowMatrix[p]=I.shadow.matrix,T++}n.point[p]=Y,p++}else if(I.isHemisphereLight){const Y=e.get(I);Y.skyColor.copy(I.color).multiplyScalar(Q),Y.groundColor.copy(I.groundColor).multiplyScalar(Q),n.hemi[b]=Y,b++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;const N=n.hash;(N.sunLength!==f||N.directionalLength!==m||N.pointLength!==p||N.spotLength!==x||N.rectAreaLength!==E||N.hemiLength!==b||N.numSunShadows!==g||N.numDirectionalShadows!==w||N.numPointShadows!==T||N.numSpotShadows!==_||N.numSpotMaps!==M||N.numLightProbes!==L)&&(n.sun.length=f,n.directional.length=m,n.spot.length=x,n.rectArea.length=E,n.point.length=p,n.hemi.length=b,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+M-O,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=O,n.numLightProbes=L,N.sunLength=f,N.directionalLength=m,N.pointLength=p,N.spotLength=x,N.rectAreaLength=E,N.hemiLength=b,N.numSunShadows=g,N.numDirectionalShadows=w,N.numPointShadows=T,N.numSpotShadows=_,N.numSpotMaps=M,N.numLightProbes=L,n.version=ny++)}function l(c,u){let d=0,h=0,f=0,g=0,v=0,m=0;const p=u.matrixWorldInverse;for(let x=0,E=c.length;x<E;x++){const b=c[x];if(b.isSunLight){const w=n.sun[d];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(p),d++}else if(b.isDirectionalLight){const w=n.directional[h];w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),h++}else if(b.isSpotLight){const w=n.spot[g];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),g++}else if(b.isRectAreaLight){const w=n.rectArea[v];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(p),a.identity(),r.copy(b.matrixWorld),r.premultiply(p),a.extractRotation(r),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){const w=n.point[f];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(p),f++}else if(b.isHemisphereLight){const w=n.hemi[m];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function Bh(i){const e=new sy(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ry(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Bh(i),e.set(s,[o])):r>=a.length?(o=new Bh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const ay=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,oy=`uniform sampler2D shadow_pass;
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
}`,ly=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],cy=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],kh=new Xe,ca=new D,Nc=new D;function uy(i,e,t){let n=new Ca;const s=new We,r=new We,a=new St,o=new Kg,l=new Yg,c={},u=t.maxTextureSize,d={0:1,1:0,2:2},h=new bs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:ay,fragmentShader:oy}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const g=new Yt;g.setAttribute("position",new kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new at(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let p=this.type;this.render=function(T,_,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===2&&(Ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=1);const O=i.getRenderTarget(),L=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),B=i.state;B.setBlending(0),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const K=p!==this.type;K&&_.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(X=>X.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,X=T.length;I<X;I++){const Q=T[I],W=Q.shadow;if(W===void 0){Ne("WebGLShadowMap:",Q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const oe=W.getFrameExtents();s.multiply(oe),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/oe.x),s.x=r.x*oe.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/oe.y),s.y=r.y*oe.y,W.mapSize.y=r.y));const Y=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=Y,W.map===null||K===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===3){if(Q.isPointLight){Ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Ei(s.x,s.y,{format:1030,type:1016,minFilter:1006,magFilter:1006,generateMipmaps:!1}),W.map.texture.name=Q.name+".shadowMap",W.map.depthTexture=new Dr(s.x,s.y,1015),W.map.depthTexture.name=Q.name+".shadowMapDepth",W.map.depthTexture.format=1026,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=1003,W.map.depthTexture.magFilter=1003}else Q.isPointLight?(W.map=new Nu(s.x),W.map.depthTexture=new Ff(s.x,1014)):(W.map=new Ei(s.x,s.y),W.map.depthTexture=new Dr(s.x,s.y,1014)),W.map.depthTexture.name=Q.name+".shadowMap",W.map.depthTexture.format=1026,this.type===1?(W.map.depthTexture.compareFunction=Y?518:515,W.map.depthTexture.minFilter=1006,W.map.depthTexture.magFilter=1006):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=1003,W.map.depthTexture.magFilter=1003);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);const se=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();Q.isPointLight!==!0&&W.updateMatrices(Q,M);const ae=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:M.layers;for(let Ce=0;Ce<se;Ce++){const ue=W.getCamera(Ce);if(Q.isPointLight){const k=W.camera,j=W.matrix,de=Q.distance||k.far;de!==k.far&&(k.far=de,k.updateProjectionMatrix()),ca.setFromMatrixPosition(Q.matrixWorld),k.position.copy(ca),Nc.copy(k.position),Nc.add(ly[Ce]),k.up.copy(cy[Ce]),k.lookAt(Nc),k.updateMatrixWorld(),j.makeTranslation(-ca.x,-ca.y,-ca.z),kh.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),W._frustum.setFromProjectionMatrix(kh,k.coordinateSystem,k.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,Ce),i.clear();else{Ce===0&&(i.setRenderTarget(W.map),i.clear());const k=W.getViewport(Ce);a.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),B.viewport(a)}n=W.getFrustum(Ce),b(_,M,ue,Q,ae,this.type)}W.isPointLightShadow!==!0&&this.type===3&&x(W,M),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(O,L,N)};function x(T,_){const M=e.update(v);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new Ei(s.x,s.y,{format:1030,type:1016}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(_,null,M,h,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(_,null,M,f,v,null)}function E(T,_,M,O){let L=null;const N=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(N!==void 0)L=N;else if(L=M.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const B=L.uuid,K=_.uuid;let I=c[B];I===void 0&&(I={},c[B]=I);let X=I[K];X===void 0&&(X=L.clone(),I[K]=X,_.addEventListener("dispose",w)),L=X}if(L.visible=_.visible,L.wireframe=_.wireframe,O===3?L.side=_.shadowSide!==null?_.shadowSide:_.side:L.side=_.shadowSide!==null?_.shadowSide:d[_.side],L.alphaMap=_.alphaMap,L.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,L.map=_.map,L.clipShadows=_.clipShadows,L.clippingPlanes=_.clippingPlanes,L.clipIntersection=_.clipIntersection,L.displacementMap=_.displacementMap,L.displacementScale=_.displacementScale,L.displacementBias=_.displacementBias,L.wireframeLinewidth=_.wireframeLinewidth,L.linewidth=_.linewidth,M.isPointLight===!0&&L.isMeshDistanceMaterial===!0){const B=i.properties.get(L);B.light=M}return L}function b(T,_,M,O,L,N){if(T.visible===!1)return;if(T.layers.test(L)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&N===3)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);const I=e.update(T),X=T.material;if(Array.isArray(X)){const Q=I.groups;for(let W=0,oe=Q.length;W<oe;W++){const Y=Q[W],se=X[Y.materialIndex];if(se&&se.visible){const ae=E(T,se,O,N);T.onBeforeShadow(i,T,_,M,I,ae,Y),i.renderBufferDirect(M,null,I,ae,T,Y),T.onAfterShadow(i,T,_,M,I,ae,Y)}}}else if(X.visible){const Q=E(T,X,O,N);T.onBeforeShadow(i,T,_,M,I,Q,null),i.renderBufferDirect(M,null,I,Q,T,null),T.onAfterShadow(i,T,_,M,I,Q,null)}}const K=T.children;for(let I=0,X=K.length;I<X;I++)b(K[I],_,M,O,L,N)}function w(T){T.target.removeEventListener("dispose",w);for(const M in c){const O=c[M],L=T.target.uuid;L in O&&(O[L].dispose(),delete O[L])}}}function dy(i,e){function t(){let C=!1;const te=new St;let $=null;const ge=new St(0,0,0,0);return{setMask:function(he){$!==he&&!C&&(i.colorMask(he,he,he,he),$=he)},setLocked:function(he){C=he},setClear:function(he,pe,Ue,Ze,ce){ce===!0&&(he*=Ze,pe*=Ze,Ue*=Ze),te.set(he,pe,Ue,Ze),ge.equals(te)===!1&&(i.clearColor(he,pe,Ue,Ze),ge.copy(te))},reset:function(){C=!1,$=null,ge.set(-1,0,0,0)}}}function n(){let C=!1,te=!1,$=null,ge=null,he=null;return{setReversed:function(pe){if(te!==pe){const Ue=e.get("EXT_clip_control");pe?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),te=pe;const Ze=he;he=null,this.setClear(Ze)}},getReversed:function(){return te},setTest:function(pe){pe?_e(i.DEPTH_TEST):Oe(i.DEPTH_TEST)},setMask:function(pe){$!==pe&&!C&&(i.depthMask(pe),$=pe)},setFunc:function(pe){if(te&&(pe=Jm[pe]),ge!==pe){switch(pe){case 0:i.depthFunc(i.NEVER);break;case 1:i.depthFunc(i.ALWAYS);break;case 2:i.depthFunc(i.LESS);break;case 3:i.depthFunc(i.LEQUAL);break;case 4:i.depthFunc(i.EQUAL);break;case 5:i.depthFunc(i.GEQUAL);break;case 6:i.depthFunc(i.GREATER);break;case 7:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ge=pe}},setLocked:function(pe){C=pe},setClear:function(pe){he!==pe&&(he=pe,te&&(pe=1-pe),i.clearDepth(pe))},reset:function(){C=!1,$=null,ge=null,he=null,te=!1}}}function s(){let C=!1,te=null,$=null,ge=null,he=null,pe=null,Ue=null,Ze=null,ce=null;return{setTest:function(Be){C||(Be?_e(i.STENCIL_TEST):Oe(i.STENCIL_TEST))},setMask:function(Be){te!==Be&&!C&&(i.stencilMask(Be),te=Be)},setFunc:function(Be,$e,Te){($!==Be||ge!==$e||he!==Te)&&(i.stencilFunc(Be,$e,Te),$=Be,ge=$e,he=Te)},setOp:function(Be,$e,Te){(pe!==Be||Ue!==$e||Ze!==Te)&&(i.stencilOp(Be,$e,Te),pe=Be,Ue=$e,Ze=Te)},setLocked:function(Be){C=Be},setClear:function(Be){ce!==Be&&(i.clearStencil(Be),ce=Be)},reset:function(){C=!1,te=null,$=null,ge=null,he=null,pe=null,Ue=null,Ze=null,ce=null}}}const r=new t,a=new n,o=new s;let l={};const c=new WeakMap;let u={},d={},h={},f=new WeakMap,g=[],v=null,m=!1,p=null,x=null,E=null,b=null,w=null,T=null,_=null,M=new Fe(0,0,0),O=0,L=!1,N=null,B=null,K=null,I=null,X=null;const Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,oe=0;const Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(Y)[1]),W=oe>=1):Y.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),W=oe>=2);let se=null,ae={};const Ce=i.getParameter(i.SCISSOR_BOX),ue=i.getParameter(i.VIEWPORT),k=new St().fromArray(Ce),j=new St().fromArray(ue);function de(C,te,$,ge){const he=new Uint8Array(4),pe=i.createTexture();i.bindTexture(C,pe),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ue=0;Ue<$;Ue++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,ge,0,i.RGBA,i.UNSIGNED_BYTE,he):i.texImage2D(te+Ue,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,he);return pe}const ye={};ye[i.TEXTURE_2D]=de(i.TEXTURE_2D,i.TEXTURE_2D,1),ye[i.TEXTURE_CUBE_MAP]=de(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[i.TEXTURE_2D_ARRAY]=de(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ye[i.TEXTURE_3D]=de(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_e(i.DEPTH_TEST),a.setFunc(3),An(!1),Ct(1),_e(i.CULL_FACE),an(0);function _e(C){u[C]!==!0&&(i.enable(C),u[C]=!0)}function Oe(C){u[C]!==!1&&(i.disable(C),u[C]=!1)}function bt(C,te){return h[C]!==te?(i.bindFramebuffer(C,te),h[C]=te,C===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=te),C===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=te),!0):!1}function ke(C,te){let $=g,ge=!1;if(C){$=f.get(te),$===void 0&&($=[],f.set(te,$));const he=C.textures;if($.length!==he.length||$[0]!==i.COLOR_ATTACHMENT0){for(let pe=0,Ue=he.length;pe<Ue;pe++)$[pe]=i.COLOR_ATTACHMENT0+pe;$.length=he.length,ge=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,ge=!0);ge&&i.drawBuffers($)}function ot(C){return v!==C?(i.useProgram(C),v=C,!0):!1}const ht={100:i.FUNC_ADD,101:i.FUNC_SUBTRACT,102:i.FUNC_REVERSE_SUBTRACT};ht[103]=i.MIN,ht[104]=i.MAX;const Qe={200:i.ZERO,201:i.ONE,202:i.SRC_COLOR,204:i.SRC_ALPHA,210:i.SRC_ALPHA_SATURATE,208:i.DST_COLOR,206:i.DST_ALPHA,203:i.ONE_MINUS_SRC_COLOR,205:i.ONE_MINUS_SRC_ALPHA,209:i.ONE_MINUS_DST_COLOR,207:i.ONE_MINUS_DST_ALPHA,211:i.CONSTANT_COLOR,212:i.ONE_MINUS_CONSTANT_COLOR,213:i.CONSTANT_ALPHA,214:i.ONE_MINUS_CONSTANT_ALPHA};function an(C,te,$,ge,he,pe,Ue,Ze,ce,Be){if(C===0){m===!0&&(Oe(i.BLEND),m=!1);return}if(m===!1&&(_e(i.BLEND),m=!0),C!==5){if(C!==p||Be!==L){if((x!==100||w!==100)&&(i.blendEquation(i.FUNC_ADD),x=100,w=100),Be)switch(C){case 1:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.ONE,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ve("WebGLState: Invalid blending: ",C);break}else switch(C){case 1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case 3:Ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:Ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ve("WebGLState: Invalid blending: ",C);break}E=null,b=null,T=null,_=null,M.set(0,0,0),O=0,p=C,L=Be}return}he=he||te,pe=pe||$,Ue=Ue||ge,(te!==x||he!==w)&&(i.blendEquationSeparate(ht[te],ht[he]),x=te,w=he),($!==E||ge!==b||pe!==T||Ue!==_)&&(i.blendFuncSeparate(Qe[$],Qe[ge],Qe[pe],Qe[Ue]),E=$,b=ge,T=pe,_=Ue),(Ze.equals(M)===!1||ce!==O)&&(i.blendColor(Ze.r,Ze.g,Ze.b,ce),M.copy(Ze),O=ce),p=C,L=!1}function Vt(C,te){C.side===2?Oe(i.CULL_FACE):_e(i.CULL_FACE);let $=C.side===1;te&&($=!$),An($),C.blending===1&&C.transparent===!1?an(0):an(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);const ge=C.stencilWrite;o.setTest(ge),ge&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Jt(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?_e(i.SAMPLE_ALPHA_TO_COVERAGE):Oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function An(C){N!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),N=C)}function Ct(C){C!==0?(_e(i.CULL_FACE),C!==B&&(C===1?i.cullFace(i.BACK):C===2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Oe(i.CULL_FACE),B=C}function vi(C){C!==K&&(W&&i.lineWidth(C),K=C)}function Jt(C,te,$){C?(_e(i.POLYGON_OFFSET_FILL),(I!==te||X!==$)&&(I=te,X=$,a.getReversed()&&(te=-te,$=-$),i.polygonOffset(te,$))):Oe(i.POLYGON_OFFSET_FILL)}function zn(C){C?_e(i.SCISSOR_TEST):Oe(i.SCISSOR_TEST)}function Vn(C){C===void 0&&(C=i.TEXTURE0+Q-1),se!==C&&(i.activeTexture(C),se=C)}function Wn(C,te,$){$===void 0&&(se===null?$=i.TEXTURE0+Q-1:$=se);let ge=ae[$];ge===void 0&&(ge={type:void 0,texture:void 0},ae[$]=ge),(ge.type!==C||ge.texture!==te)&&(se!==$&&(i.activeTexture($),se=$),i.bindTexture(C,te||ye[C]),ge.type=C,ge.texture=te)}function F(){const C=ae[se];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Xn(){try{i.compressedTexImage2D(...arguments)}catch(C){Ve("WebGLState:",C)}}function At(){try{i.compressedTexImage3D(...arguments)}catch(C){Ve("WebGLState:",C)}}function Rt(){try{i.texSubImage2D(...arguments)}catch(C){Ve("WebGLState:",C)}}function be(){try{i.texSubImage3D(...arguments)}catch(C){Ve("WebGLState:",C)}}function Wt(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Ve("WebGLState:",C)}}function He(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Ve("WebGLState:",C)}}function qe(){try{i.texStorage2D(...arguments)}catch(C){Ve("WebGLState:",C)}}function A(){try{i.texStorage3D(...arguments)}catch(C){Ve("WebGLState:",C)}}function S(){try{i.texImage2D(...arguments)}catch(C){Ve("WebGLState:",C)}}function G(){try{i.texImage3D(...arguments)}catch(C){Ve("WebGLState:",C)}}function le(C){return d[C]!==void 0?d[C]:i.getParameter(C)}function ie(C,te){d[C]!==te&&(i.pixelStorei(C,te),d[C]=te)}function fe(C){k.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),k.copy(C))}function ve(C){j.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),j.copy(C))}function Z(C,te){let $=c.get(te);$===void 0&&($=new WeakMap,c.set(te,$));let ge=$.get(C);ge===void 0&&(ge=i.getUniformBlockIndex(te,C.name),i.uniformBlockBinding(te,ge,ge),$.set(C,ge))}function ee(C,te,$){const he=c.get(te).get(C);l[he]!==$&&(i.bindBufferBase(i.UNIFORM_BUFFER,he,$),l[he]=$)}function me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},se=null,ae={},h={},l={},f=new WeakMap,g=[],v=null,m=!1,p=null,x=null,E=null,b=null,w=null,T=null,_=null,M=new Fe(0,0,0),O=0,L=!1,N=null,B=null,K=null,I=null,X=null,k.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_e,disable:Oe,bindFramebuffer:bt,drawBuffers:ke,useProgram:ot,setBlending:an,setMaterial:Vt,setFlipSided:An,setCullFace:Ct,setLineWidth:vi,setPolygonOffset:Jt,setScissorTest:zn,activeTexture:Vn,bindTexture:Wn,unbindTexture:F,compressedTexImage2D:Xn,compressedTexImage3D:At,texImage2D:S,texImage3D:G,pixelStorei:ie,getParameter:le,updateUBOMapping:Z,uniformBlockBinding:ee,texStorage2D:qe,texStorage3D:A,texSubImage2D:Rt,texSubImage3D:be,compressedTexSubImage2D:Wt,compressedTexSubImage3D:He,scissor:fe,viewport:ve,reset:me}}function hy(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new We,u=new WeakMap,d=new Set;let h;const f=new WeakMap,g=new Set,v=new FinalizationRegistry(A=>g.delete(A));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,S){return m?new OffscreenCanvas(A,S):Aa("canvas")}function x(A,S,G){let le=1;const ie=qe(A);if((ie.width>G||ie.height>G)&&(le=G/Math.max(ie.width,ie.height)),le<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const fe=Math.floor(le*ie.width),ve=Math.floor(le*ie.height);h===void 0&&(h=p(fe,ve));const Z=S?p(fe,ve):h;return Z.width=fe,Z.height=ve,Z.getContext("2d").drawImage(A,0,0,fe,ve),Ne("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+fe+"x"+ve+")."),Z}else return"data"in A&&Ne("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),A;return A}function E(A){return A.generateMipmaps}function b(A){i.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(A,S,G,le,ie,fe=!1){if(A!==null){if(i[A]!==void 0)return i[A];Ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ve;le&&(ve=e.get("EXT_texture_norm16"),ve||Ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=S;if(S===i.RED&&(G===i.FLOAT&&(Z=i.R32F),G===i.HALF_FLOAT&&(Z=i.R16F),G===i.UNSIGNED_BYTE&&(Z=i.R8),G===i.UNSIGNED_SHORT&&ve&&(Z=ve.R16_EXT),G===i.SHORT&&ve&&(Z=ve.R16_SNORM_EXT)),S===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.R8UI),G===i.UNSIGNED_SHORT&&(Z=i.R16UI),G===i.UNSIGNED_INT&&(Z=i.R32UI),G===i.BYTE&&(Z=i.R8I),G===i.SHORT&&(Z=i.R16I),G===i.INT&&(Z=i.R32I)),S===i.RG&&(G===i.FLOAT&&(Z=i.RG32F),G===i.HALF_FLOAT&&(Z=i.RG16F),G===i.UNSIGNED_BYTE&&(Z=i.RG8),G===i.UNSIGNED_SHORT&&ve&&(Z=ve.RG16_EXT),G===i.SHORT&&ve&&(Z=ve.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RG8UI),G===i.UNSIGNED_SHORT&&(Z=i.RG16UI),G===i.UNSIGNED_INT&&(Z=i.RG32UI),G===i.BYTE&&(Z=i.RG8I),G===i.SHORT&&(Z=i.RG16I),G===i.INT&&(Z=i.RG32I)),S===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),G===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),G===i.UNSIGNED_INT&&(Z=i.RGB32UI),G===i.BYTE&&(Z=i.RGB8I),G===i.SHORT&&(Z=i.RGB16I),G===i.INT&&(Z=i.RGB32I)),S===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),G===i.UNSIGNED_INT&&(Z=i.RGBA32UI),G===i.BYTE&&(Z=i.RGBA8I),G===i.SHORT&&(Z=i.RGBA16I),G===i.INT&&(Z=i.RGBA32I)),S===i.RGB&&(G===i.UNSIGNED_SHORT&&ve&&(Z=ve.RGB16_EXT),G===i.SHORT&&ve&&(Z=ve.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),S===i.RGBA){const ee=fe?el:nt.getTransfer(ie);G===i.FLOAT&&(Z=i.RGBA32F),G===i.HALF_FLOAT&&(Z=i.RGBA16F),G===i.UNSIGNED_BYTE&&(Z=ee===gt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&ve&&(Z=ve.RGBA16_EXT),G===i.SHORT&&ve&&(Z=ve.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function _(A,S){let G;return A?S===null||S===1014||S===1020?G=i.DEPTH24_STENCIL8:S===1015?G=i.DEPTH32F_STENCIL8:S===1012&&(G=i.DEPTH24_STENCIL8,Ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===1014||S===1020?G=i.DEPTH_COMPONENT24:S===1015?G=i.DEPTH_COMPONENT32F:S===1012&&(G=i.DEPTH_COMPONENT16),G}function M(A,S){return E(A)===!0||A.isFramebufferTexture&&A.minFilter!==1003&&A.minFilter!==1006?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function O(A){const S=new WeakRef(A);n.get(A).__ref=S,g.add(S),v.register(A,S,S)}function L(A){const S=n.get(A).__ref;S!==void 0&&(g.delete(S),v.unregister(S))}function N(A){K(A.target)}function B(A){I(A.target)}function K(A){A.removeEventListener("dispose",N),L(A),Q(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&d.delete(A)}function I(A){A.removeEventListener("dispose",B),L(A),oe(A)}function X(){for(const A of g){const S=A.deref();S!==void 0&&(S.isRenderTarget===!0?I(S):K(S))}g.clear(),d.clear()}function Q(A){const S=n.get(A);if(S.__webglInit===void 0)return;const G=A.source,le=f.get(G);if(le){const ie=le[S.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&W(A),Object.keys(le).length===0&&f.delete(G)}n.remove(A)}function W(A){const S=n.get(A);i.deleteTexture(S.__webglTexture);const G=A.source,le=f.get(G);delete le[S.__cacheKey],a.memory.textures--}function oe(A){const S=n.get(A);S.__depthDisposeCallback&&S.__depthDisposeCallback();const G=A.depthTexture;if(G&&G.renderTarget===A&&K(G),A.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(S.__webglFramebuffer[ie]))for(let fe=0;fe<S.__webglFramebuffer[ie].length;fe++)i.deleteFramebuffer(S.__webglFramebuffer[ie][fe]);else i.deleteFramebuffer(S.__webglFramebuffer[ie]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ie])}else{if(Array.isArray(S.__webglFramebuffer))for(let ie=0;ie<S.__webglFramebuffer.length;ie++)i.deleteFramebuffer(S.__webglFramebuffer[ie]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ie=0;ie<S.__webglColorRenderbuffer.length;ie++)S.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ie]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const le=A.textures;for(let ie=0,fe=le.length;ie<fe;ie++){const ve=n.get(le[ie]);ve.__webglTexture&&(i.deleteTexture(ve.__webglTexture),a.memory.textures--),n.remove(le[ie])}n.remove(A)}let Y=0;function se(){Y=0}function ae(){return Y}function Ce(A){Y=A}function ue(){const A=Y;return A>=s.maxTextures&&Ne("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,A}function k(A){const S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.mipmapsAutoUpdate),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function j(A,S){const G=n.get(A);if(A.isVideoTexture&&Wt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&G.__version!==A.version){const le=A.image;if(le===null)Ne("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)Ne("WebGLRenderer: Texture marked for update but image is incomplete");else{Vt(G,A,S);return}}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+S)}function de(A,S){const G=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){Vt(G,A,S);return}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+S)}function ye(A,S){const G=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){Vt(G,A,S);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+S)}function _e(A,S){const G=n.get(A);if(A.version>0&&G.__version!==A.version){An(G,A,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+S)}const Oe={1e3:i.REPEAT,1001:i.CLAMP_TO_EDGE,1002:i.MIRRORED_REPEAT},bt={1003:i.NEAREST,1004:i.NEAREST_MIPMAP_NEAREST,1005:i.NEAREST_MIPMAP_LINEAR,1006:i.LINEAR,1007:i.LINEAR_MIPMAP_NEAREST,1008:i.LINEAR_MIPMAP_LINEAR},ke={512:i.NEVER,519:i.ALWAYS,513:i.LESS,515:i.LEQUAL,514:i.EQUAL,518:i.GEQUAL,516:i.GREATER,517:i.NOTEQUAL};function ot(A,S){if(S.type===1015&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===1006||S.magFilter===1007||S.magFilter===1005||S.magFilter===1008||S.minFilter===1006||S.minFilter===1007||S.minFilter===1005||S.minFilter===1008)&&Ne("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,Oe[S.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Oe[S.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Oe[S.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,bt[S.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,bt[S.minFilter]),S.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,ke[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===1003||S.minFilter!==1005&&S.minFilter!==1008||S.type===1015&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ht(A,S){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",N),O(S));const le=S.source;let ie=f.get(le);ie===void 0&&(ie={},f.set(le,ie));const fe=k(S);if(fe!==A.__cacheKey){ie[fe]===void 0&&(ie[fe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ie[fe].usedTimes++;const ve=ie[A.__cacheKey];ve!==void 0&&(ie[A.__cacheKey].usedTimes--,ve.usedTimes===0&&W(S)),A.__cacheKey=fe,A.__webglTexture=ie[fe].texture}return G}function Qe(A,S,G){return Math.floor(Math.floor(A/G)/S)}function an(A,S,G,le){const fe=A.updateRanges;if(fe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,G,le,S.data);else{fe.sort((C,te)=>C.start-te.start);let ve=0;for(let C=1;C<fe.length;C++){const te=fe[ve],$=fe[C],ge=te.start+te.count,he=Qe($.start,S.width,4),pe=Qe(te.start,S.width,4);$.start<=ge+1&&he===pe&&Qe($.start+$.count-1,S.width,4)===he?te.count=Math.max(te.count,$.start+$.count-te.start):(++ve,fe[ve]=$)}fe.length=ve+1;const Z=t.getParameter(i.UNPACK_ROW_LENGTH),ee=t.getParameter(i.UNPACK_SKIP_PIXELS),me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let C=0,te=fe.length;C<te;C++){const $=fe[C],ge=Math.floor($.start/4),he=Math.ceil($.count/4),pe=ge%S.width,Ue=Math.floor(ge/S.width),Ze=he,ce=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ue),t.texSubImage2D(i.TEXTURE_2D,0,pe,Ue,Ze,ce,G,le,S.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Z),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,me)}}function Vt(A,S,G){let le=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(le=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(le=i.TEXTURE_3D);const ie=ht(A,S),fe=S.source;t.bindTexture(le,A.__webglTexture,i.TEXTURE0+G);const ve=n.get(fe);if(fe.version!==ve.__version||ie===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){const ce=nt.getPrimaries(nt.workingColorSpace),Be=S.colorSpace===""?null:nt.getPrimaries(S.colorSpace),$e=S.colorSpace===""||ce===Be?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let ee=x(S.image,!1,s.maxTextureSize);ee=He(S,ee);const me=r.convert(S.format,S.colorSpace),C=r.convert(S.type);let te=T(S.internalFormat,me,C,S.normalized,S.colorSpace,S.isVideoTexture);ot(le,S);let $;const ge=S.mipmaps,he=S.isVideoTexture!==!0,pe=ve.__version===void 0||ie===!0,Ue=fe.dataReady,Ze=M(S,ee);if(S.isDepthTexture)te=_(S.format===1027,S.type),pe&&(he?t.texStorage2D(i.TEXTURE_2D,1,te,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,te,ee.width,ee.height,0,me,C,null));else if(S.isDataTexture)if(ge.length>0){he&&pe&&t.texStorage2D(i.TEXTURE_2D,Ze,te,ge[0].width,ge[0].height);for(let ce=0,Be=ge.length;ce<Be;ce++)$=ge[ce],he?Ue&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,$.width,$.height,me,C,$.data):t.texImage2D(i.TEXTURE_2D,ce,te,$.width,$.height,0,me,C,$.data);S.generateMipmaps=!1}else he?(pe&&t.texStorage2D(i.TEXTURE_2D,Ze,te,ee.width,ee.height),Ue&&an(S,ee,me,C)):t.texImage2D(i.TEXTURE_2D,0,te,ee.width,ee.height,0,me,C,ee.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){he&&pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,te,ge[0].width,ge[0].height,ee.depth);for(let ce=0,Be=ge.length;ce<Be;ce++)if($=ge[ce],S.format!==1023)if(me!==null)if(he){if(Ue)if(S.layerUpdates.size>0){const $e=xh($.width,$.height,S.format,S.type);for(const Te of S.layerUpdates){const mt=$.data.subarray(Te*$e/$.data.BYTES_PER_ELEMENT,(Te+1)*$e/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,Te,$.width,$.height,1,me,mt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,$.width,$.height,ee.depth,me,$.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,te,$.width,$.height,ee.depth,0,$.data,0,0);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?Ue&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,$.width,$.height,ee.depth,me,C,$.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,te,$.width,$.height,ee.depth,0,me,C,$.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{he&&pe&&t.texStorage2D(i.TEXTURE_2D,Ze,te,ge[0].width,ge[0].height);for(let ce=0,Be=ge.length;ce<Be;ce++)$=ge[ce],S.format!==1023?me!==null?he?Ue&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,$.width,$.height,me,$.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,te,$.width,$.height,0,$.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?Ue&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,$.width,$.height,me,C,$.data):t.texImage2D(i.TEXTURE_2D,ce,te,$.width,$.height,0,me,C,$.data)}else if(S.isDataArrayTexture)if(he){if(pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,te,ee.width,ee.height,ee.depth),Ue)if(S.layerUpdates.size>0){const ce=xh(ee.width,ee.height,S.format,S.type);for(const Be of S.layerUpdates){const $e=ee.data.subarray(Be*ce/ee.data.BYTES_PER_ELEMENT,(Be+1)*ce/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Be,ee.width,ee.height,1,me,C,$e)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,me,C,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,te,ee.width,ee.height,ee.depth,0,me,C,ee.data);else if(S.isData3DTexture)he?(pe&&t.texStorage3D(i.TEXTURE_3D,Ze,te,ee.width,ee.height,ee.depth),Ue&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,me,C,ee.data)):t.texImage3D(i.TEXTURE_3D,0,te,ee.width,ee.height,ee.depth,0,me,C,ee.data);else if(S.isFramebufferTexture){if(pe)if(he)t.texStorage2D(i.TEXTURE_2D,Ze,te,ee.width,ee.height);else{let ce=ee.width,Be=ee.height;for(let $e=0;$e<Ze;$e++)t.texImage2D(i.TEXTURE_2D,$e,te,ce,Be,0,me,C,null),ce>>=1,Be>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){const ce=i.canvas;if(ce.hasAttribute("layoutsubtree")||ce.setAttribute("layoutsubtree","true"),ee.parentNode!==ce){ce.appendChild(ee),d.add(S),ce.onpaint=Be=>{const $e=Be.changedElements;for(const Te of d)$e.includes(Te.image)&&(Te.needsUpdate=!0)},ce.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ee);else{const $e=i.RGBA,Te=i.RGBA,mt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,$e,Te,mt,ee)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ge.length>0){if(he&&pe){const ce=qe(ge[0]);t.texStorage2D(i.TEXTURE_2D,Ze,te,ce.width,ce.height)}for(let ce=0,Be=ge.length;ce<Be;ce++)$=ge[ce],he?Ue&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,me,C,$):t.texImage2D(i.TEXTURE_2D,ce,te,me,C,$);S.generateMipmaps=!1}else if(he){if(pe){const ce=qe(ee);t.texStorage2D(i.TEXTURE_2D,Ze,te,ce.width,ce.height)}Ue&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,C,ee)}else t.texImage2D(i.TEXTURE_2D,0,te,me,C,ee);E(S)&&S.mipmapsAutoUpdate===!0&&b(le),ve.__version=fe.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function An(A,S,G){if(S.image.length!==6)return;const le=ht(A,S),ie=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+G);const fe=n.get(ie);if(ie.version!==fe.__version||le===!0){t.activeTexture(i.TEXTURE0+G);const ve=nt.getPrimaries(nt.workingColorSpace),Z=S.colorSpace===""?null:nt.getPrimaries(S.colorSpace),ee=S.colorSpace===""||ve===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);const me=S.isCompressedTexture||S.image[0].isCompressedTexture,C=S.image[0]&&S.image[0].isDataTexture,te=[];for(let Te=0;Te<6;Te++)!me&&!C?te[Te]=x(S.image[Te],!0,s.maxCubemapSize):te[Te]=C?S.image[Te].image:S.image[Te],te[Te]=He(S,te[Te]);const $=te[0],ge=r.convert(S.format,S.colorSpace),he=r.convert(S.type);let pe=T(S.internalFormat,ge,he,S.normalized,S.colorSpace);const Ue=S.isVideoTexture!==!0,Ze=fe.__version===void 0||le===!0,ce=ie.dataReady;let Be=M(S,$);ot(i.TEXTURE_CUBE_MAP,S);let $e;if(S.isDepthTexture){if(pe=_(S.format===1027,S.type),Ze)if(Ue)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,pe,$.width,$.height);else for(let Te=0;Te<6;Te++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,pe,$.width,$.height,0,ge,he,null)}else if(me){Ue&&Ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,pe,$.width,$.height);for(let Te=0;Te<6;Te++){$e=te[Te].mipmaps;for(let mt=0;mt<$e.length;mt++){const Qt=$e[mt];S.format!==1023?ge!==null?Ue?ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,mt,0,0,Qt.width,Qt.height,ge,Qt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,mt,pe,Qt.width,Qt.height,0,Qt.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,mt,0,0,Qt.width,Qt.height,ge,he,Qt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,mt,pe,Qt.width,Qt.height,0,ge,he,Qt.data)}}}else{if($e=S.mipmaps,Ue&&Ze){$e.length>0&&Be++;const Te=qe(te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,pe,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(C){Ue?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,te[Te].width,te[Te].height,ge,he,te[Te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,pe,te[Te].width,te[Te].height,0,ge,he,te[Te].data);for(let mt=0;mt<$e.length;mt++){const ls=$e[mt].image[Te].image;Ue?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,mt+1,0,0,ls.width,ls.height,ge,he,ls.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,mt+1,pe,ls.width,ls.height,0,ge,he,ls.data)}}else{Ue?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,ge,he,te[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,pe,ge,he,te[Te]);for(let mt=0;mt<$e.length;mt++){const Qt=$e[mt];Ue?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,mt+1,0,0,ge,he,Qt.image[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,mt+1,pe,ge,he,Qt.image[Te])}}}E(S)&&S.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),fe.__version=ie.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function Ct(A,S,G,le,ie,fe){const ve=r.convert(G.format,G.colorSpace),Z=r.convert(G.type),ee=T(G.internalFormat,ve,Z,G.normalized,G.colorSpace),me=n.get(S),C=n.get(G);if(C.__renderTarget=S,!me.__hasExternalTextures){const te=Math.max(1,S.width>>fe),$=Math.max(1,S.height>>fe);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,fe,ee,te,$,S.depth,0,ve,Z,null):t.texImage2D(ie,fe,ee,te,$,0,ve,Z,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),be(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,ie,C.__webglTexture,0,Rt(S)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,le,ie,C.__webglTexture,fe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function vi(A,S,G){if(i.bindRenderbuffer(i.RENDERBUFFER,A),S.depthBuffer){const le=S.depthTexture,ie=le&&le.isDepthTexture?le.type:null,fe=_(S.stencilBuffer,ie),ve=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;be(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt(S),fe,S.width,S.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt(S),fe,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,fe,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,A)}else{const le=S.textures;for(let ie=0;ie<le.length;ie++){const fe=le[ie],ve=r.convert(fe.format,fe.colorSpace),Z=r.convert(fe.type),ee=T(fe.internalFormat,ve,Z,fe.normalized,fe.colorSpace);be(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt(S),ee,S.width,S.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt(S),ee,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ee,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Jt(A,S,G){const le=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ie=n.get(S.depthTexture);ie.__renderTarget=S;const fe=le?S.depthTexture.image[0]:S.depthTexture.image;(!ie.__webglTexture||fe.width!==S.width||fe.height!==S.height)&&(fe.width=S.width,fe.height=S.height,S.depthTexture.needsUpdate=!0),le?_e(S.depthTexture,0):j(S.depthTexture,0);const ve=ie.__webglTexture,Z=Rt(S),ee=le?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,me=S.depthTexture.format===1027?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===1026)be(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,ee,ve,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,me,ee,ve,0);else if(S.depthTexture.format===1027)be(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,ee,ve,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,me,ee,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function zn(A){const S=n.get(A),G=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){const le=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),le){const ie=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,le.removeEventListener("dispose",ie)};le.addEventListener("dispose",ie),S.__depthDisposeCallback=ie}S.__boundDepthTexture=le}if(A.depthTexture&&!S.__autoAllocateDepthBuffer)if(G)for(let le=0;le<6;le++)Jt(S.__webglFramebuffer[le],A,le);else A.texture.mipmaps.length>0?Jt(S.__webglFramebuffer[0],A,0):Jt(S.__webglFramebuffer,A,0);else if(G){S.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[le]),S.__webglDepthbuffer[le]===void 0)S.__webglDepthbuffer[le]=i.createRenderbuffer(),vi(S.__webglDepthbuffer[le],A,!1);else{const ie=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=S.__webglDepthbuffer[le];i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,fe)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),vi(S.__webglDepthbuffer,A,!1);else{const ie=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,fe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Vn(A,S,G){const le=n.get(A);S!==void 0&&Ct(le.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&zn(A)}function Wn(A){const S=A.texture,G=n.get(A),le=n.get(S);A.addEventListener("dispose",B),O(A);const ie=A.textures,fe=A.isWebGLCubeRenderTarget===!0,ve=ie.length>1;if(ve||(le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture()),le.__version=S.version,a.memory.textures++),fe){G.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(S.mipmaps.length>0){G.__webglFramebuffer[Z]=[];for(let ee=0;ee<S.mipmaps.length;ee++)G.__webglFramebuffer[Z][ee]=i.createFramebuffer()}else G.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(S.mipmaps.length>0){G.__webglFramebuffer=[];for(let Z=0;Z<S.mipmaps.length;Z++)G.__webglFramebuffer[Z]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(ve)for(let Z=0,ee=ie.length;Z<ee;Z++){const me=n.get(ie[Z]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&be(A)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Z=0;Z<ie.length;Z++){const ee=ie[Z];G.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[Z]);const me=r.convert(ee.format,ee.colorSpace),C=r.convert(ee.type),te=T(ee.internalFormat,me,C,ee.normalized,ee.colorSpace,A.isXRRenderTarget===!0),$=Rt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,te,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,G.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),vi(G.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(fe){t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture),ot(i.TEXTURE_CUBE_MAP,S);for(let Z=0;Z<6;Z++)if(S.mipmaps.length>0)for(let ee=0;ee<S.mipmaps.length;ee++)Ct(G.__webglFramebuffer[Z][ee],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ee);else Ct(G.__webglFramebuffer[Z],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);E(S)?b(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let Z=0,ee=ie.length;Z<ee;Z++){const me=ie[Z],C=n.get(me);let te=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(te=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,C.__webglTexture),ot(te,me),Ct(G.__webglFramebuffer,A,me,i.COLOR_ATTACHMENT0+Z,te,0),E(me)&&b(te)}t.unbindTexture()}else{let Z=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Z=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,le.__webglTexture),ot(Z,S),S.mipmaps.length>0)for(let ee=0;ee<S.mipmaps.length;ee++)Ct(G.__webglFramebuffer[ee],A,S,i.COLOR_ATTACHMENT0,Z,ee);else Ct(G.__webglFramebuffer,A,S,i.COLOR_ATTACHMENT0,Z,0);E(S)?b(Z):S.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&zn(A)}function F(A){const S=A.textures;for(let G=0,le=S.length;G<le;G++){const ie=S[G];if(E(ie)&&ie.mipmapsAutoUpdate===!0){const fe=w(A),ve=n.get(ie).__webglTexture;t.bindTexture(fe,ve),b(fe),t.unbindTexture()}}}const Xn=[];function At(A){if(A.samples>0){if(be(A)===!1){const S=A.textures,G=A.width,le=A.height;let ie=i.COLOR_BUFFER_BIT;const fe=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(A),Z=S.length>1;if(Z)for(let me=0;me<S.length;me++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let me=0;me<S.length;me++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[me]);const C=n.get(S[me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,C,0)}i.blitFramebuffer(0,0,G,le,0,0,G,le,ie,i.NEAREST),l===!0&&(Xn.length=0,Xn.push(i.COLOR_ATTACHMENT0+me),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Xn.push(fe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Xn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let me=0;me<S.length;me++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,ve.__webglColorRenderbuffer[me]);const C=n.get(S[me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,C,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){const S=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Rt(A){return Math.min(s.maxSamples,A.samples)}function be(A){const S=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Wt(A){const S=a.render.frame;u.get(A)!==S&&(u.set(A,S),A.update())}function He(A,S){const G=A.colorSpace,le=A.format,ie=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||G!==Gn&&G!==""&&(nt.getTransfer(G)===gt?(le!==1023||ie!==1009)&&Ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ve("WebGLTextures: Unsupported texture color space:",G)),S}function qe(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=ue,this.resetTextureUnits=se,this.getTextureUnits=ae,this.setTextureUnits=Ce,this.setTexture2D=j,this.setTexture2DArray=de,this.setTexture3D=ye,this.setTextureCube=_e,this.rebindTextures=Vn,this.setupRenderTarget=Wn,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=zn,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=be,this.dispose=X}function fy(i,e){function t(n,s=""){let r;const a=nt.getTransfer(s);if(n===1009)return i.UNSIGNED_BYTE;if(n===1017)return i.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return i.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return i.BYTE;if(n===1011)return i.SHORT;if(n===1012)return i.UNSIGNED_SHORT;if(n===1013)return i.INT;if(n===1014)return i.UNSIGNED_INT;if(n===1015)return i.FLOAT;if(n===1016)return i.HALF_FLOAT;if(n===1021)return i.ALPHA;if(n===1022)return i.RGB;if(n===1023)return i.RGBA;if(n===1026)return i.DEPTH_COMPONENT;if(n===1027)return i.DEPTH_STENCIL;if(n===1028)return i.RED;if(n===1029)return i.RED_INTEGER;if(n===1030)return i.RG;if(n===1031)return i.RG_INTEGER;if(n===1033)return i.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(a===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===33776)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===33776)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===35840)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===36196||n===37492)return a===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===37496)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return r.COMPRESSED_R11_EAC;if(n===37489)return r.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return r.COMPRESSED_RG11_EAC;if(n===37491)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===37808)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===36492)return a===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===36283)return r.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const py=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,my=`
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

}`;class gy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Of(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new bs({vertexShader:py,fragmentShader:my,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new at(new vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class _y extends Js{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,g=null;const v=typeof XRWebGLBinding<"u",m=new gy,p={},x=t.getContextAttributes();let E=null,b=null;const w=[],T=[],_=new We;let M=null,O=null;const L=new Cn;L.viewport=new St;const N=new Cn;N.viewport=new St;const B=[L,N],K=new v0;let I=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let j=w[k];return j===void 0&&(j=new hc,w[k]=j),j.getTargetRaySpace()},this.getControllerGrip=function(k){let j=w[k];return j===void 0&&(j=new hc,w[k]=j),j.getGripSpace()},this.getHand=function(k){let j=w[k];return j===void 0&&(j=new hc,w[k]=j),j.getHandSpace()};function Q(k){const j=T.indexOf(k.inputSource);if(j===-1)return;const de=w[j];de!==void 0&&(de.update(k.inputSource,k.frame,c||a),de.dispatchEvent({type:k.type,data:k.inputSource}))}function W(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",oe);for(let k=0;k<w.length;k++){const j=T[k];j!==null&&(T[k]=null,w[k].disconnect(j))}I=null,X=null,m.reset();for(const k in p)delete p[k];if(e.setRenderTarget(E),f=null,h=null,d=null,s=null,b=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(_.width,_.height,!1),O!==null){const k=O.camera;k.fov=O.fov,k.zoom=O.zoom,k.updateProjectionMatrix(),O=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&Ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,n.isPresenting===!0&&Ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",W),s.addEventListener("inputsourceschange",oe),x.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,ye=null,_e=null;x.depth&&(_e=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=x.stencil?1027:1026,ye=x.stencil?1020:1014);const Oe={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Oe),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),b=new Ei(h.textureWidth,h.textureHeight,{format:1023,type:1009,depthTexture:new Dr(h.textureWidth,h.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const de={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,de),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Ei(f.framebufferWidth,f.framebufferHeight,{format:1023,type:1009,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ue.setContext(s),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function oe(k){for(let j=0;j<k.removed.length;j++){const de=k.removed[j],ye=T.indexOf(de);ye>=0&&(T[ye]=null,w[ye].disconnect(de))}for(let j=0;j<k.added.length;j++){const de=k.added[j];let ye=T.indexOf(de);if(ye===-1){for(let Oe=0;Oe<w.length;Oe++)if(Oe>=T.length){T.push(de),ye=Oe;break}else if(T[Oe]===null){T[Oe]=de,ye=Oe;break}if(ye===-1)break}const _e=w[ye];_e&&_e.connect(de)}}function Y(k,j){j===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(j.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let j=k.near,de=k.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(de=m.depthFar)),K.near=N.near=L.near=j,K.far=N.far=L.far=de,(I!==K.near||X!==K.far)&&(s.updateRenderState({depthNear:K.near,depthFar:K.far}),I=K.near,X=K.far),K.layers.mask=k.layers.mask|6,L.layers.mask=K.layers.mask&-5,N.layers.mask=K.layers.mask&-3;const ye=k.parent,_e=K.cameras;Y(K,ye);for(let Oe=0;Oe<_e.length;Oe++)Y(_e[Oe],ye);K.projectionMatrix.copy(L.projectionMatrix),K.projectionMatrixInverse.copy(L.projectionMatrixInverse),O===null&&k.isPerspectiveCamera&&(O={camera:k,fov:k.fov,zoom:k.zoom}),se(k,K,ye)};function se(k,j,de){de===null?k.matrix.copy(j.matrixWorld):(k.matrix.copy(de.matrixWorld),k.matrix.invert(),k.matrix.multiply(j.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(j.projectionMatrix),k.projectionMatrixInverse.copy(j.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Pr*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return K},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(k){l=k,h!==null&&(h.fixedFoveation=k),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=k)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(K)},this.getCameraTexture=function(k){return p[k]};let ae=null;function Ce(k,j){if(u=j.getViewerPose(c||a),g=j,u!==null){const de=u.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let ye=!1;de.length!==K.cameras.length&&(K.cameras.length=0,ye=!0);for(let ke=0;ke<de.length;ke++){const ot=de[ke];let ht=null;if(f!==null)ht=f.getViewport(ot);else{const an=d.getViewSubImage(h,ot);ht=an.viewport,ke===0&&(e.setRenderTargetTextures(b,an.colorTexture,an.depthStencilTexture),e.setRenderTarget(b))}let Qe=B[ke];Qe===void 0&&(Qe=new Cn,Qe.layers.enable(ke),Qe.viewport=new St,B[ke]=Qe),Qe.matrix.fromArray(ot.transform.matrix),Qe.matrix.decompose(Qe.position,Qe.quaternion,Qe.scale),Qe.projectionMatrix.fromArray(ot.projectionMatrix),Qe.projectionMatrixInverse.copy(Qe.projectionMatrix).invert(),Qe.viewport.set(ht.x,ht.y,ht.width,ht.height),ke===0&&(K.matrix.copy(Qe.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale)),ye===!0&&K.cameras.push(Qe)}const _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();const ke=d.getDepthInformation(de[0]);ke&&ke.isValid&&ke.texture&&m.init(ke,s.renderState)}if(_e&&_e.includes("camera-access")&&v){e.state.unbindTexture(),d=n.getBinding();for(let ke=0;ke<de.length;ke++){const ot=de[ke].camera;if(ot){let ht=p[ot];ht||(ht=new Of,p[ot]=ht);const Qe=d.getCameraImage(ot);ht.sourceTexture=Qe}}}}for(let de=0;de<w.length;de++){const ye=T[de],_e=w[de];ye!==null&&_e!==void 0&&_e.update(ye,j,c||a)}ae&&ae(k,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}const ue=new Wf;ue.setAnimationLoop(Ce),this.setAnimationLoop=function(k){ae=k},this.dispose=function(){}}}const xy=new Xe,ep=new Ke;ep.set(-1,0,0,0,1,0,0,0,1);function vy(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Bf(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,E,b){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,x,E):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===1&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===1&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=e.get(p),E=x.envMap,b=x.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(xy.makeRotationFromEuler(b)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(ep),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=E*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===1&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Sy(i,e,t,n){let s={},r={};function a(x,E){const b=E.program;n.uniformBlockBinding(x,b,s[x.id])}function o(x,E){let b=s[x.id];b===void 0&&(g(x),b=l(x),s[x.id]=b,x.addEventListener("dispose",m));const w=E.program;n.updateUBOMapping(x,w);const T=e.render.frame;r[x.id]!==T&&(c(x),r[x.id]=T)}function l(x){const E=i.createBuffer(),b=x.__size,w=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,b,w),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(x){const E=s[x.id],b=x.uniforms,w=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let T=0,_=b.length;T<_;T++){const M=b[T];if(Array.isArray(M))for(let O=0,L=M.length;O<L;O++)u(M[O],T,O,w);else u(M,T,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,E,b,w){if(h(x,E,b,w)===!0){const T=x.__offset,_=x.value;if(Array.isArray(_)){let M=0;for(let O=0;O<_.length;O++){const L=_[O],N=v(L,!0);d(L,x.__data,M),M+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,x.__data)}}function d(x,E,b){typeof x=="number"||typeof x=="boolean"?E[b]=x:x.isMatrix3?(E[b]=x.elements[0],E[b+1]=x.elements[1],E[b+2]=x.elements[2],E[b+3]=0,E[b+4]=x.elements[3],E[b+5]=x.elements[4],E[b+6]=x.elements[5],E[b+7]=0,E[b+8]=x.elements[6],E[b+9]=x.elements[7],E[b+10]=x.elements[8],E[b+11]=0):ArrayBuffer.isView(x)?E.set(x.subarray(0,E.length-b),b):x.toArray(E,b)}function h(x,E,b,w){const T=x.value,_=E+"_"+b;if(Array.isArray(T)){w[_]===void 0&&(w[_]=[]);const M=w[_];let O=!1;for(let L=0;L<T.length;L++)f(T[L],M,L)===!0&&(O=!0);return O}return f(T,w,_)}function f(x,E,b){if(E[b]===void 0)return typeof x=="number"||typeof x=="boolean"?E[b]=x:ArrayBuffer.isView(x)?E[b]=x.slice():E[b]=x.clone(),!0;{const w=E[b];if(typeof x=="number"||typeof x=="boolean"){if(w!==x)return E[b]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(w.equals(x)===!1)return w.copy(x),!0}}return!1}function g(x){const E=x.uniforms;let b=0;const w=16;for(let _=0,M=E.length;_<M;_++){const O=Array.isArray(E[_])?E[_]:[E[_]];for(let L=0,N=O.length;L<N;L++){const B=O[L],K=Array.isArray(B.value)?B.value:[B.value],I=Array.isArray(E[_])||Array.isArray(B.value);let X=b;for(let W=0,oe=K.length;W<oe;W++){const Y=K[W],se=v(Y,I),ae=b%w,Ce=ae%se.boundary,ue=ae+Ce;b+=Ce,ue!==0&&w-ue<se.storage&&(b+=w-ue),W===0&&(X=b),b+=se.storage}const Q=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new Q((b-X)/Float32Array.BYTES_PER_ELEMENT),B.__offset=X}}const T=b%w;return T>0&&(b+=w-T),x.__size=b,x.__cache={},this}function v(x,E){const b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=16,b.storage=48):x.isMatrix4?(b.boundary=16,b.storage=64):x.isTexture?Ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(b.boundary=16,b.storage=x.byteLength):Ne("WebGLRenderer: Unsupported uniform value type.",x),E===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(x){const E=x.target;E.removeEventListener("dispose",m),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(const x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:p}}const yy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let yi=null;function by(){return yi===null&&(yi=new Tu(yy,16,16,1030,1016),yi.name="DFG_LUT",yi.minFilter=1006,yi.magFilter=1006,yi.wrapS=1001,yi.wrapT=1001,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}class My{constructor(e={}){const{canvas:t=$m(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=1009}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const v=f,m=new Set([1033,1031,1029]),p=new Set([1009,1014,1012,1020,1017,1018]),x=new Uint32Array(4),E=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]};let w=null,T=null;const _=[],M=[];let O=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const L=this;let N=!1,B=null,K=null,I=null,X=null;this._outputColorSpace=Dt;let Q=0,W=0,oe=null,Y=-1,se=null;const ae=new St,Ce=new St;let ue=null;const k=new Fe(0);let j=0,de=t.width,ye=t.height,_e=1,Oe=null,bt=null;const ke=new St(0,0,de,ye),ot=new St(0,0,de,ye);let ht=!1;const Qe=new Ca,an=new Au;let Vt=!1,An=!1;const Ct=new Xe,vi=new D,Jt=new St,zn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Vn=!1;function Wn(){return oe===null?_e:1}let F=n;function Xn(y,P){return t.getContext(y,P)}let At,Rt,be,Wt,He,qe,A,S,G,le,ie,fe,ve,Z,ee,me,C,te,$,ge,he,pe,Ue;try{const y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r187"),t.addEventListener("webglcontextlost",Be,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",Te,!1),F===null){const P="webgl2";if(F=Xn(P,y),F===null)throw Xn(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(y){throw t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),Ve("WebGLRenderer: "+y.message),y}function Ze(){At=new wv(F),At.init(),he=new fy(F,At),Rt=new mv(F,At,e,he),be=new dy(F,At),Rt.reversedDepthBuffer&&h&&be.buffers.depth.setReversed(!0),K=F.createFramebuffer(),I=F.createFramebuffer(),X=F.createFramebuffer(),Wt=new Cv(F),He=new JS,qe=new hy(F,At,be,He,Rt,he,Wt),A=new Ev(L),S=new P0(F),pe=new fv(F,S),G=new Av(F,S,Wt,pe),le=new Pv(F,G,S,pe,Wt),te=new Lv(F,Rt,qe),ee=new gv(He),ie=new ZS(L,A,At,Rt,pe,ee),fe=new vy(L,He),ve=new jS,Z=new ry(At),C=new hv(L,A,be,le,g,l),me=new uy(L,le,Rt),Ue=new Sy(F,Wt,Rt,be),$=new pv(F,At,Wt),ge=new Rv(F,At,Wt),Wt.programs=ie.programs,L.capabilities=Rt,L.extensions=At,L.properties=He,L.renderLists=ve,L.shadowMap=me,L.state=be,L.info=Wt}v!==1009&&(O=new Iv(v,t.width,t.height,o,s,r));const ce=new _y(L,F);this.xr=ce,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const y=At.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=At.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(y){y!==void 0&&(_e=y,this.setSize(de,ye,!1))},this.getSize=function(y){return y.set(de,ye)},this.setSize=function(y,P,q=!0){if(ce.isPresenting){Ne("WebGLRenderer: Can't change size while VR device is presenting.");return}de=y,ye=P,t.width=Math.floor(y*_e),t.height=Math.floor(P*_e),q===!0&&(t.style.width=y+"px",t.style.height=P+"px"),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,y,P)},this.getDrawingBufferSize=function(y){return y.set(de*_e,ye*_e).floor()},this.setDrawingBufferSize=function(y,P,q){de=y,ye=P,_e=q,t.width=Math.floor(y*q),t.height=Math.floor(P*q),this.setViewport(0,0,y,P)},this.setEffects=function(y){if(v===1009){Ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let P=0;P<y.length;P++)if(y[P].isOutputPass===!0){Ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(ae)},this.getViewport=function(y){return y.copy(ke)},this.setViewport=function(y,P,q,H){y.isVector4?ke.set(y.x,y.y,y.z,y.w):ke.set(y,P,q,H),be.viewport(ae.copy(ke).multiplyScalar(Wn()).round())},this.getScissor=function(y){return y.copy(ot)},this.setScissor=function(y,P,q,H){y.isVector4?ot.set(y.x,y.y,y.z,y.w):ot.set(y,P,q,H),be.scissor(Ce.copy(ot).multiplyScalar(Wn()).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(y){be.setScissorTest(ht=y)},this.setOpaqueSort=function(y){Oe=y},this.setTransparentSort=function(y){bt=y},this.getClearColor=function(y){return y.copy(C.getClearColor())},this.setClearColor=function(){C.setClearColor(...arguments)},this.getClearAlpha=function(){return C.getClearAlpha()},this.setClearAlpha=function(){C.setClearAlpha(...arguments)},this.clear=function(y=!0,P=!0,q=!0){let H=0;if(y){let z=!1;if(oe!==null){const Se=oe.texture.format;z=m.has(Se)}if(z){const Se=oe.texture.type,Re=p.has(Se),xe=C.getClearColor(),Ae=C.getClearAlpha(),Ie=xe.r,Ye=xe.g,st=xe.b;Re?(x[0]=Ie,x[1]=Ye,x[2]=st,x[3]=Ae,F.clearBufferuiv(F.COLOR,0,x)):(E[0]=Ie,E[1]=Ye,E[2]=st,E[3]=Ae,F.clearBufferiv(F.COLOR,0,E))}else H|=F.COLOR_BUFFER_BIT}P&&(H|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),B=y},this.dispose=function(){t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),C.dispose(),ve.dispose(),Z.dispose(),qe.dispose(),He.dispose(),A.dispose(),le.dispose(),G.dispose(),pe.dispose(),Ue.dispose(),ie.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",gd),ce.removeEventListener("sessionend",_d),Is.stop()};function Be(y){y.preventDefault(),tl("WebGLRenderer: Context Lost."),N=!0}function $e(){tl("WebGLRenderer: Context Restored."),N=!1;const y=Wt.autoReset,P=me.enabled,q=me.autoUpdate,H=me.needsUpdate,z=me.type;Ze(),Wt.autoReset=y,me.enabled=P,me.autoUpdate=q,me.needsUpdate=H,me.type=z}function Te(y){Ve("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function mt(y){const P=y.target;P.removeEventListener("dispose",mt),Qt(P)}function Qt(y){ls(y),He.remove(y)}function ls(y){const P=He.get(y).programs;P!==void 0&&(P.forEach(function(q){ie.releaseProgram(q)}),y.isShaderMaterial&&ie.releaseShaderCache(y))}this.renderBufferDirect=function(y,P,q,H,z,Se){P===null&&(P=zn);const Re=z.isMesh&&z.matrixWorld.determinantAffine()<0,xe=Gm(y,P,q,H,z);be.setMaterial(H,Re);let Ae=q.index,Ie=1;if(H.wireframe===!0){if(Ae=G.getWireframeAttribute(q),Ae===void 0)return;Ie=2}const Ye=q.drawRange,st=q.attributes.position;let Le=Ye.start*Ie,rt=(Ye.start+Ye.count)*Ie;Se!==null&&(Le=Math.max(Le,Se.start*Ie),rt=Math.min(rt,(Se.start+Se.count)*Ie)),Ae!==null?(Le=Math.max(Le,0),rt=Math.min(rt,Ae.count)):st!=null&&(Le=Math.max(Le,0),rt=Math.min(rt,st.count));const Ht=rt-Le;if(Ht<0||Ht===1/0)return;pe.setup(z,H,xe,q,Ae);let Et,Mt=$;if(Ae!==null&&(Et=S.get(Ae),Mt=ge,Mt.setIndex(Et)),z.isMesh)H.wireframe===!0?(be.setLineWidth(H.wireframeLinewidth*Wn()),Mt.setMode(F.LINES)):Mt.setMode(F.TRIANGLES);else if(z.isLine){let dn=H.linewidth;dn===void 0&&(dn=1),be.setLineWidth(dn*Wn()),z.isLineSegments?Mt.setMode(F.LINES):z.isLineLoop?Mt.setMode(F.LINE_LOOP):Mt.setMode(F.LINE_STRIP)}else z.isPoints?Mt.setMode(F.POINTS):z.isSprite&&Mt.setMode(F.TRIANGLES);if(z.isBatchedMesh)if(At.get("WEBGL_multi_draw"))Mt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const dn=z._multiDrawStarts,Pe=z._multiDrawCounts,yn=z._multiDrawCount,dt=Ae?S.get(Ae).bytesPerElement:1,Ns=He.get(H).currentProgram.getUniforms();for(let hn=0;hn<yn;hn++)Ns.setValue(F,"_gl_DrawID",hn),Mt.render(dn[hn]/dt,Pe[hn])}else if(z.isInstancedMesh)Mt.renderInstances(Le,Ht,z.count);else if(q.isInstancedBufferGeometry){const dn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Pe=Math.min(q.instanceCount,dn);Mt.renderInstances(Le,Ht,Pe)}else Mt.render(Le,Ht)};function md(y,P,q,H){B!==null&&y.isNodeMaterial&&B.setObject(H,y),Vt===!0&&ee.setState(y,q,!1),y.transparent===!0&&y.side===2&&y.forceSinglePass===!1?(y.side=1,y.needsUpdate=!0,Jr(y,P,H),y.side=0,y.needsUpdate=!0,Jr(y,P,H),y.side=2):Jr(y,P,H)}this.compile=function(y,P,q=null){q===null&&(q=y),B!==null&&B.renderStart(y,P,q),T=Z.get(q),T.init(P),M.push(T),q.traverseVisible(function(z){z.isLight&&z.layers.test(P.layers)&&(T.pushLight(z),z.castShadow&&T.pushShadow(z))}),y!==q&&y.traverseVisible(function(z){z.isLight&&z.layers.test(P.layers)&&(T.pushLight(z),z.castShadow&&T.pushShadow(z))}),T.setupLights(),B!==null&&B.updateLights(T.state.lightsArray),An=this.localClippingEnabled,Vt=ee.init(this.clippingPlanes,An),Vt===!0&&ee.setGlobalState(this.clippingPlanes,P),B!==null&&me.render(T.state.shadowsArray,q,P);const H=new Set;return y.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const Se=z.material;if(Se)if(Array.isArray(Se))for(let Re=0;Re<Se.length;Re++){const xe=Se[Re];md(xe,q,P,z),H.add(xe)}else md(Se,q,P,z),H.add(Se)}),T=M.pop(),B!==null&&B.renderEnd(),H},this.compileAsync=function(y,P,q=null){const H=this.compile(y,P,q);return new Promise(z=>{function Se(){if(H.forEach(function(Re){const Ae=He.get(Re).currentProgram;(Ae===void 0||Ae.isReady())&&H.delete(Re)}),H.size===0){z(y);return}setTimeout(Se,10)}At.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let rc=null;function km(y){rc&&rc(y)}function gd(){Is.stop()}function _d(){Is.start()}const Is=new Wf;Is.setAnimationLoop(km),typeof self<"u"&&Is.setContext(self),this.setAnimationLoop=function(y){rc=y,ce.setAnimationLoop(y),y===null?Is.stop():Is.start()},ce.addEventListener("sessionstart",gd),ce.addEventListener("sessionend",_d),this.render=function(y,P){if(P!==void 0&&P.isCamera!==!0){Ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;B!==null&&B.renderStart(y,P);const q=ce.enabled===!0&&ce.isPresenting===!0,H=O!==null&&(oe===null||q)&&O.begin(L,oe);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(P),P=ce.getCamera()),y.isScene===!0&&y.onBeforeRender(L,y,P,oe),T=Z.get(y,M.length),T.init(P),T.state.textureUnits=qe.getTextureUnits(),M.push(T),Ct.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?an.setFromArrayCamera(P):Qe.setFromProjectionMatrix(Ct,2e3,P.reversedDepth),An=this.localClippingEnabled,Vt=ee.init(this.clippingPlanes,An),w=ve.get(y,_.length),w.init(),_.push(w),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){const Re=L.xr.getDepthSensingMesh();Re!==null&&ac(Re,P,-1/0,L.sortObjects)}ac(y,P,0,L.sortObjects),w.finish(),B!==null&&B.updateLights(T.state.lightsArray),L.sortObjects===!0&&w.sort(Oe,bt),Vn=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,Vn&&C.addToRenderList(w,y),this.info.autoReset===!0&&this.info.reset(),Vt===!0&&ee.beginShadows();const z=T.state.shadowsArray;if(me.render(z,y,P),Vt===!0&&ee.endShadows(),(H&&O.hasRenderPass())===!1){const Re=w.opaque,xe=w.transmissive;if(T.setupLights(),P.isArrayCamera){const Ae=P.cameras;if(xe.length>0)for(let Ie=0,Ye=Ae.length;Ie<Ye;Ie++){const st=Ae[Ie];vd(Re,xe,y,st)}Vn&&C.render(y);for(let Ie=0,Ye=Ae.length;Ie<Ye;Ie++){const st=Ae[Ie];xd(w,y,st,st.viewport)}}else xe.length>0&&vd(Re,xe,y,P),Vn&&C.render(y),xd(w,y,P)}oe!==null&&W===0&&(qe.updateMultisampleRenderTarget(oe),qe.updateRenderTargetMipmap(oe)),H&&O.end(L),y.isScene===!0&&y.onAfterRender(L,y,P),pe.resetDefaultState(),Y=-1,se=null,M.pop(),M.length>0?(T=M[M.length-1],qe.setTextureUnits(T.state.textureUnits),Vt===!0&&ee.setGlobalState(L.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,B!==null&&B.renderEnd()};function ac(y,P,q,H){if(y.visible===!1)return;if(y.layers.test(P.layers)){if(y.isGroup)q=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(P);else if(y.isLight)T.pushLight(y),y.castShadow&&T.pushShadow(y);else if(y.isSprite){const Re=P.isArrayCamera?an:Qe;if(!y.frustumCulled||y.intersectsFrustum(Re)){H&&Jt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Ct);const xe=le.update(y),Ae=y.material;Ae.visible&&w.push(y,xe,Ae,q,Jt.z,null,P)}}else if(y.isMesh||y.isLine||y.isPoints){const Re=P.isArrayCamera?an:Qe;if(!y.frustumCulled||y.intersectsFrustum(Re)){const xe=le.update(y),Ae=y.material;if(H&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Jt.copy(y.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Jt.copy(xe.boundingSphere.center)),Jt.applyMatrix4(y.matrixWorld).applyMatrix4(Ct)),Array.isArray(Ae)){const Ie=xe.groups;for(let Ye=0,st=Ie.length;Ye<st;Ye++){const Le=Ie[Ye],rt=Ae[Le.materialIndex];rt&&rt.visible&&w.push(y,xe,rt,q,Jt.z,Le,P)}}else Ae.visible&&w.push(y,xe,Ae,q,Jt.z,null,P)}}}const Se=y.children;for(let Re=0,xe=Se.length;Re<xe;Re++)ac(Se[Re],P,q,H)}function xd(y,P,q,H){const{opaque:z,transmissive:Se,transparent:Re}=y;T.setupLightsView(q),Vt===!0&&ee.setGlobalState(L.clippingPlanes,q),H&&be.viewport(ae.copy(H)),z.length>0&&no(z,P,q),Se.length>0&&no(Se,P,q),Re.length>0&&no(Re,P,q),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function vd(y,P,q,H){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[H.id]===void 0){const Le=At.has("EXT_color_buffer_half_float")||At.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[H.id]=new Ei(1,1,{generateMipmaps:!0,type:Le?1016:1009,minFilter:1008,samples:Math.max(4,Rt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nt.workingColorSpace})}const Se=T.state.transmissionRenderTarget[H.id],Re=H.viewport||ae;Se.setSize(Re.z*L.transmissionResolutionScale,Re.w*L.transmissionResolutionScale);const xe=L.getRenderTarget(),Ae=L.getActiveCubeFace(),Ie=L.getActiveMipmapLevel();L.setRenderTarget(Se),L.getClearColor(k),j=L.getClearAlpha(),j<1&&L.setClearColor(16777215,.5),L.clear(),Vn&&C.render(q);const Ye=L.toneMapping;L.toneMapping=0;const st=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),T.setupLightsView(H),Vt===!0&&ee.setGlobalState(L.clippingPlanes,H),no(y,q,H),qe.updateMultisampleRenderTarget(Se),qe.updateRenderTargetMipmap(Se),At.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let rt=0,Ht=P.length;rt<Ht;rt++){const Et=P[rt],{object:Mt,geometry:dn,material:Pe,group:yn}=Et;if(Pe.side===2&&Mt.layers.test(H.layers)){const dt=Pe.side;Pe.side=1,Pe.needsUpdate=!0,Sd(Mt,q,H,dn,Pe,yn),Pe.side=dt,Pe.needsUpdate=!0,Le=!0}}Le===!0&&(qe.updateMultisampleRenderTarget(Se),qe.updateRenderTargetMipmap(Se))}L.setRenderTarget(xe,Ae,Ie),L.setClearColor(k,j),st!==void 0&&(H.viewport=st),L.toneMapping=Ye}function no(y,P,q){const H=P.isScene===!0?P.overrideMaterial:null;for(let z=0,Se=y.length;z<Se;z++){const Re=y[z],{object:xe,geometry:Ae,group:Ie}=Re;let Ye=Re.material;Ye.allowOverride===!0&&H!==null&&(Ye=H),xe.layers.test(q.layers)&&Sd(xe,P,q,Ae,Ye,Ie)}}function Sd(y,P,q,H,z,Se){B!==null&&z.isNodeMaterial&&B.setObject(y,z),y.onBeforeRender(L,P,q,H,z,Se),y.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),z.onBeforeRender(L,P,q,H,y,Se),z.transparent===!0&&z.side===2&&z.forceSinglePass===!1?(z.side=1,z.needsUpdate=!0,L.renderBufferDirect(q,P,H,z,y,Se),z.side=0,z.needsUpdate=!0,L.renderBufferDirect(q,P,H,z,y,Se),z.side=2):L.renderBufferDirect(q,P,H,z,y,Se),y.onAfterRender(L,P,q,H,z,Se)}function yd(y){let P=0;for(const q of y)q.texture!==null&&P++;return P}function Jr(y,P,q){P.isScene!==!0&&(P=zn);const H=He.get(y),z=T.state.lights,Se=T.state.shadowsArray,Re=z.state.version,xe=ie.getParameters(y,z.state,Se,P,q,T.state.lightProbeGridArray),Ae=ie.getProgramCacheKey(xe);let Ie=H.programs;H.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?P.environment:null,H.fog=P.fog;const Ye=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;H.envMap=A.get(y.envMap||H.environment,Ye),H.envMapRotation=H.environment!==null&&y.envMap===null?P.environmentRotation:y.envMapRotation,Ie===void 0&&(y.addEventListener("dispose",mt),Ie=new Map,H.programs=Ie,H.programVariants=new Map);let st=Ie.get(Ae);if(st!==void 0){if(H.currentProgram===st&&H.lightsStateVersion===Re)return Md(y,xe),st}else xe.uniforms=ie.getUniforms(y),B!==null&&y.isNodeMaterial&&B.build(y,q,xe),y.onBeforeCompile(xe,L),st=ie.acquireProgram(xe,Ae),Ie.set(Ae,st),H.uniforms=xe.uniforms;const Le=H.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Le.clippingPlanes=ee.uniform),Md(y,xe),H.needsLights=Vm(y),H.lightsStateVersion=Re,H.needsLights&&(Le.ambientLightColor.value=z.state.ambient,Le.lightProbe.value=z.state.probe,Le.sunLights.value=z.state.sun,Le.sunLightShadows.value=z.state.sunShadow,Le.directionalLights.value=z.state.directional,Le.directionalLightShadows.value=z.state.directionalShadow,Le.spotLights.value=z.state.spot,Le.spotLightShadows.value=z.state.spotShadow,Le.rectAreaLights.value=z.state.rectArea,Le.ltc_1.value=z.state.rectAreaLTC1,Le.ltc_2.value=z.state.rectAreaLTC2,Le.pointLights.value=z.state.point,Le.pointLightShadows.value=z.state.pointShadow,Le.hemisphereLights.value=z.state.hemi,Le.sunShadowMatrix.value=z.state.sunShadowMatrix,Le.sunShadowCascade.value=z.state.sunShadowCascade,Le.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Le.spotLightMatrix.value=z.state.spotLightMatrix,Le.spotLightMap.value=z.state.spotLightMap,Le.pointShadowMatrix.value=z.state.pointShadowMatrix),H.numLightProbeGrids=yd(T.state.lightProbeGridArray),H.currentProgram=st,H.uniformsList=null,st}function Hm(y,P,q,H,z){const Se=He.get(y),Re=Se.currentProgram.id+","+H+","+z;let xe=Se.programVariants.get(Re);return xe===void 0?(xe=Jr(y,P,q),Se.programVariants.set(Re,xe)):(Se.currentProgram=xe,Se.uniformsList=null,Se.outputColorSpace=H,Se.toneMapping=z),xe}function bd(y){if(y.uniformsList===null){const P=y.currentProgram.getUniforms();y.uniformsList=qo.seqWithValue(P.seq,y.uniforms)}return y.uniformsList}function Md(y,P){const q=He.get(y);q.outputColorSpace=P.outputColorSpace,q.batching=P.batching,q.batchingColor=P.batchingColor,q.instancing=P.instancing,q.instancingColor=P.instancingColor,q.instancingMorph=P.instancingMorph,q.skinning=P.skinning,q.morphTargets=P.morphTargets,q.morphNormals=P.morphNormals,q.morphColors=P.morphColors,q.morphTargetsCount=P.morphTargetsCount,q.numClippingPlanes=P.numClippingPlanes,q.numIntersection=P.numClipIntersection,q.vertexAlphas=P.vertexAlphas,q.vertexTangents=P.vertexTangents,q.toneMapping=P.toneMapping}function Gm(y,P,q,H,z){P.isScene!==!0&&(P=zn),qe.resetTextureUnits();const Se=P.fog,Re=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?P.environment:null,xe=oe===null?L.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:nt.workingColorSpace,Ae=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ie=A.get(H.envMap||Re,Ae),Ye=H.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,st=!!q.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Le=!!q.morphAttributes.position,rt=!!q.morphAttributes.normal,Ht=!!q.morphAttributes.color;let Et=0;H.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(Et=L.toneMapping);const Mt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,dn=Mt!==void 0?Mt.length:0,Pe=He.get(H),yn=T.state.lights;if(Vt===!0&&(An===!0||y!==se)){const Lt=y===se&&H.id===Y;ee.setState(H,y,Lt)}let dt=!1,Ns=!1;H.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==yn.state.version||z.isBatchedMesh&&Pe.batching===!1||!z.isBatchedMesh&&Pe.batching===!0||z.isBatchedMesh&&Pe.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&Pe.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&Pe.instancing===!1||!z.isInstancedMesh&&Pe.instancing===!0||z.isSkinnedMesh&&Pe.skinning===!1||!z.isSkinnedMesh&&Pe.skinning===!0||z.isInstancedMesh&&Pe.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Pe.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Pe.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Pe.instancingMorph===!1&&z.morphTexture!==null||Pe.envMap!==Ie||H.fog===!0&&Pe.fog!==Se||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==ee.numPlanes||Pe.numIntersection!==ee.numIntersection)||Pe.vertexAlphas!==Ye||Pe.vertexTangents!==st||Pe.morphTargets!==Le||Pe.morphNormals!==rt||Pe.morphColors!==Ht||Pe.morphTargetsCount!==dn||Pe.numLightProbeGrids!==yd(T.state.lightProbeGridArray)?dt=!0:(Pe.outputColorSpace!==xe||Pe.toneMapping!==Et)&&(Ns=!0):(dt=!0,Pe.__version=H.version);let hn=Pe.currentProgram;(dt===!0||Ns===!0)&&(hn=Ns===!0?Hm(H,P,z,xe,Et):Jr(H,P,z),B&&H.isNodeMaterial&&B.onUpdateProgram(H,hn,Pe));let io=!1,cs=!1,Us=!1;const lt=hn.getUniforms(),on=Pe.uniforms;if(be.useProgram(hn.program)&&(io=!0,cs=!0,Us=!0),H.id!==Y&&(Y=H.id,cs=!0),io||se!==y){be.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),lt.setValue(F,"projectionMatrix",y.projectionMatrix),lt.setValue(F,"viewMatrix",y.matrixWorldInverse);const jt=lt.map.cameraPosition;jt!==void 0&&jt.setValue(F,vi.setFromMatrixPosition(y.matrixWorld)),Rt.logarithmicDepthBuffer&&lt.setValue(F,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&lt.setValue(F,"isOrthographic",y.isOrthographicCamera===!0),se!==y&&(se=y,cs=!0,Us=!0)}if(Pe.needsLights&&(yn.state.sunShadowMap.length>0&&lt.setValue(F,"sunShadowMap",yn.state.sunShadowMap,qe),yn.state.directionalShadowMap.length>0&&lt.setValue(F,"directionalShadowMap",yn.state.directionalShadowMap,qe),yn.state.spotShadowMap.length>0&&lt.setValue(F,"spotShadowMap",yn.state.spotShadowMap,qe),yn.state.pointShadowMap.length>0&&lt.setValue(F,"pointShadowMap",yn.state.pointShadowMap,qe)),z.isSkinnedMesh){lt.setOptional(F,z,"bindMatrix"),lt.setOptional(F,z,"bindMatrixInverse");const Lt=z.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),lt.setValue(F,"boneTexture",Lt.boneTexture,qe))}z.isBatchedMesh&&(lt.setOptional(F,z,"batchingTexture"),lt.setValue(F,"batchingTexture",z._matricesTexture,qe),lt.setOptional(F,z,"batchingIdTexture"),lt.setValue(F,"batchingIdTexture",z._indirectTexture,qe),lt.setOptional(F,z,"batchingColorTexture"),z._colorsTexture!==null&&lt.setValue(F,"batchingColorTexture",z._colorsTexture,qe));const ai=q.morphAttributes;if((ai.position!==void 0||ai.normal!==void 0||ai.color!==void 0)&&te.update(z,q,hn),(cs||Pe.receiveShadow!==z.receiveShadow)&&(Pe.receiveShadow=z.receiveShadow,lt.setValue(F,"receiveShadow",z.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&P.environment!==null&&(on.envMapIntensity.value=P.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=by()),cs){if(lt.setValue(F,"toneMappingExposure",L.toneMappingExposure),Pe.needsLights&&zm(on,Us),Se&&H.fog===!0&&fe.refreshFogUniforms(on,Se),fe.refreshMaterialUniforms(on,H,_e,ye,T.state.transmissionRenderTarget[y.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){const Lt=b;let jt=0;for(const Ni of T.state.lightProbeGridArray)Ni.texture!==null&&(Lt.textures[jt]=Ni.texture,Lt.min[jt]=Ni.boundingBox.min,Lt.max[jt]=Ni.boundingBox.max,Lt.resolution[jt]=Ni.resolution,jt++);for(const Ni in Lt)Lt[Ni].length=jt;on.probesSH.value=Lt.textures,on.probesMin.value=Lt.min,on.probesMax.value=Lt.max,on.probesResolution.value=Lt.resolution}qo.upload(F,bd(Pe),on,qe)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(qo.upload(F,bd(Pe),on,qe),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&lt.setValue(F,"center",z.center),lt.setValue(F,"modelViewMatrix",z.modelViewMatrix),lt.setValue(F,"normalMatrix",z.normalMatrix),lt.setValue(F,"modelMatrix",z.matrixWorld),H.uniformsGroups!==void 0){const Lt=H.uniformsGroups;for(let jt=0,Ni=Lt.length;jt<Ni;jt++){const Ed=Lt[jt];Ue.update(Ed,hn),Ue.bind(Ed,hn)}}return hn}function zm(y,P){y.ambientLightColor.needsUpdate=P,y.lightProbe.needsUpdate=P,y.sunLights.needsUpdate=P,y.sunLightShadows.needsUpdate=P,y.directionalLights.needsUpdate=P,y.directionalLightShadows.needsUpdate=P,y.pointLights.needsUpdate=P,y.pointLightShadows.needsUpdate=P,y.spotLights.needsUpdate=P,y.spotLightShadows.needsUpdate=P,y.rectAreaLights.needsUpdate=P,y.hemisphereLights.needsUpdate=P}function Vm(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return oe},this.setRenderTargetTextures=function(y,P,q){const H=He.get(y);H.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),He.get(y.texture).__webglTexture=P,He.get(y.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:q,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,P){const q=He.get(y);q.__webglFramebuffer=P,q.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(y,P=0,q=0){oe=y,Q=P,W=q;let H=null,z=!1,Se=!1;if(y){const xe=He.get(y);if(xe.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(F.FRAMEBUFFER,xe.__webglFramebuffer),ae.copy(y.viewport),Ce.copy(y.scissor),ue=y.scissorTest,be.viewport(ae),be.scissor(Ce),be.setScissorTest(ue),Y=-1;return}else if(xe.__webglFramebuffer===void 0)qe.setupRenderTarget(y);else if(xe.__hasExternalTextures)qe.rebindTextures(y,He.get(y.texture).__webglTexture,He.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const Ye=y.depthTexture;if(xe.__boundDepthTexture!==Ye){if(Ye!==null&&He.has(Ye)&&(y.width!==Ye.image.width||y.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(y)}}const Ae=y.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(Se=!0);const Ie=He.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ie[P])?H=Ie[P][q]:H=Ie[P],z=!0):y.samples>0&&qe.useMultisampledRTT(y)===!1?H=He.get(y).__webglMultisampledFramebuffer:Array.isArray(Ie)?H=Ie[q]:H=Ie,ae.copy(y.viewport),Ce.copy(y.scissor),ue=y.scissorTest}else ae.copy(ke).multiplyScalar(_e).floor(),Ce.copy(ot).multiplyScalar(_e).floor(),ue=ht;if(q!==0&&(H=K),be.bindFramebuffer(F.FRAMEBUFFER,H)&&be.drawBuffers(y,H),be.viewport(ae),be.scissor(Ce),be.setScissorTest(ue),z){const xe=He.get(y.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+P,xe.__webglTexture,q)}else if(Se){const xe=P;for(let Ae=0;Ae<y.textures.length;Ae++){const Ie=He.get(y.textures[Ae]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ae,Ie.__webglTexture,q,xe)}}else if(y!==null&&q!==0){const xe=He.get(y.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,xe.__webglTexture,q)}Y=-1};function Td(y){const P=He.get(y);return(P.__readFormat!==y.format||P.__readType!==y.type)&&(P.__readFormat=y.format,P.__readType=y.type,P.__formatReadable=Rt.textureFormatReadable(y.format),P.__typeReadable=Rt.textureTypeReadable(y.type)),P}this.readRenderTargetPixels=function(y,P,q,H,z,Se,Re,xe=0){if(!(y&&y.isWebGLRenderTarget)){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=He.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Re!==void 0&&(Ae=Ae[Re],Array.isArray(Ae)&&(Ae=Ae[0])),Ae){be.bindFramebuffer(F.FRAMEBUFFER,Ae);try{const Ie=y.textures[xe],Ye=Ie.format,st=Ie.type;y.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+xe);const Le=Td(Ie);if(Le.__formatReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Le.__typeReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=y.width-H&&q>=0&&q<=y.height-z&&F.readPixels(P,q,H,z,he.convert(Ye),he.convert(st),Se)}finally{const Ie=oe!==null?He.get(oe).__webglFramebuffer:null;be.bindFramebuffer(F.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(y,P,q,H,z,Se,Re,xe=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=He.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Re!==void 0&&(Ae=Ae[Re],Array.isArray(Ae)&&(Ae=Ae[0])),Ae)if(P>=0&&P<=y.width-H&&q>=0&&q<=y.height-z){be.bindFramebuffer(F.FRAMEBUFFER,Ae);const Ie=y.textures[xe],Ye=Ie.format,st=Ie.type;y.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+xe);const Le=Td(Ie);if(Le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const rt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,rt),F.bufferData(F.PIXEL_PACK_BUFFER,Se.byteLength,F.STREAM_READ),F.readPixels(P,q,H,z,he.convert(Ye),he.convert(st),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const Ht=oe!==null?He.get(oe).__webglFramebuffer:null;be.bindFramebuffer(F.FRAMEBUFFER,Ht);const Et=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Zm(F,Et,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,rt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Se),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(rt),F.deleteSync(Et),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,P=null,q=0){const H=Math.pow(2,-q),z=Math.floor(y.image.width*H),Se=Math.floor(y.image.height*H),Re=P!==null?P.x:0,xe=P!==null?P.y:0;qe.setTexture2D(y,0),F.copyTexSubImage2D(F.TEXTURE_2D,q,0,0,Re,xe,z,Se),be.unbindTexture()},this.copyTextureToTexture=function(y,P,q=null,H=null,z=0,Se=0){let Re,xe,Ae,Ie,Ye,st,Le,rt,Ht;const Et=y.isCompressedTexture?y.mipmaps[Se]:y.image;if(q!==null)Re=q.max.x-q.min.x,xe=q.max.y-q.min.y,Ae=q.isBox3?q.max.z-q.min.z:1,Ie=q.min.x,Ye=q.min.y,st=q.isBox3?q.min.z:0;else{const lt=Math.pow(2,-z);Re=Math.floor(Et.width*lt),xe=Math.floor(Et.height*lt),y.isDataArrayTexture?Ae=Et.depth:y.isData3DTexture?Ae=Math.floor(Et.depth*lt):Ae=1,Ie=0,Ye=0,st=0}H!==null?(Le=H.x,rt=H.y,Ht=H.z):(Le=0,rt=0,Ht=0);const Mt=he.convert(P.format),dn=he.convert(P.type);let Pe;P.isData3DTexture?(qe.setTexture3D(P,0),Pe=F.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(qe.setTexture2DArray(P,0),Pe=F.TEXTURE_2D_ARRAY):(qe.setTexture2D(P,0),Pe=F.TEXTURE_2D),be.activeTexture(F.TEXTURE0),be.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,P.flipY),be.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),be.pixelStorei(F.UNPACK_ALIGNMENT,P.unpackAlignment);const yn=be.getParameter(F.UNPACK_ROW_LENGTH),dt=be.getParameter(F.UNPACK_IMAGE_HEIGHT),Ns=be.getParameter(F.UNPACK_SKIP_PIXELS),hn=be.getParameter(F.UNPACK_SKIP_ROWS),io=be.getParameter(F.UNPACK_SKIP_IMAGES);be.pixelStorei(F.UNPACK_ROW_LENGTH,Et.width),be.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Et.height),be.pixelStorei(F.UNPACK_SKIP_PIXELS,Ie),be.pixelStorei(F.UNPACK_SKIP_ROWS,Ye),be.pixelStorei(F.UNPACK_SKIP_IMAGES,st);const cs=y.isDataArrayTexture||y.isData3DTexture,Us=P.isDataArrayTexture||P.isData3DTexture;if(y.isDepthTexture){const lt=He.get(y),on=He.get(P),ai=He.get(lt.__renderTarget),Lt=He.get(on.__renderTarget);be.bindFramebuffer(F.READ_FRAMEBUFFER,ai.__webglFramebuffer),be.bindFramebuffer(F.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let jt=0;jt<Ae;jt++)cs&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,He.get(y).__webglTexture,z,st+jt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,He.get(P).__webglTexture,Se,Ht+jt)),F.blitFramebuffer(Ie,Ye,Ie+Re,Ye+xe,Le,rt,Le+Re,rt+xe,F.DEPTH_BUFFER_BIT,F.NEAREST);be.bindFramebuffer(F.READ_FRAMEBUFFER,null),be.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(z!==0||y.isRenderTargetTexture||He.has(y)){const lt=He.get(y),on=He.get(P);be.bindFramebuffer(F.READ_FRAMEBUFFER,I),be.bindFramebuffer(F.DRAW_FRAMEBUFFER,X);for(let ai=0;ai<Ae;ai++)cs?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,lt.__webglTexture,z,st+ai):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,lt.__webglTexture,z),Us?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,on.__webglTexture,Se,Ht+ai):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,on.__webglTexture,Se),z!==0?F.blitFramebuffer(Ie,Ye,Ie+Re,Ye+xe,Le,rt,Le+Re,rt+xe,F.COLOR_BUFFER_BIT,F.NEAREST):Us?F.copyTexSubImage3D(Pe,Se,Le,rt,Ht+ai,Ie,Ye,Re,xe):F.copyTexSubImage2D(Pe,Se,Le,rt,Ie,Ye,Re,xe);be.bindFramebuffer(F.READ_FRAMEBUFFER,null),be.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Us?y.isDataTexture||y.isData3DTexture?F.texSubImage3D(Pe,Se,Le,rt,Ht,Re,xe,Ae,Mt,dn,Et.data):P.isCompressedArrayTexture?F.compressedTexSubImage3D(Pe,Se,Le,rt,Ht,Re,xe,Ae,Mt,Et.data):F.texSubImage3D(Pe,Se,Le,rt,Ht,Re,xe,Ae,Mt,dn,Et):y.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Se,Le,rt,Re,xe,Mt,dn,Et.data):y.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Se,Le,rt,Et.width,Et.height,Mt,Et.data):F.texSubImage2D(F.TEXTURE_2D,Se,Le,rt,Re,xe,Mt,dn,Et);be.pixelStorei(F.UNPACK_ROW_LENGTH,yn),be.pixelStorei(F.UNPACK_IMAGE_HEIGHT,dt),be.pixelStorei(F.UNPACK_SKIP_PIXELS,Ns),be.pixelStorei(F.UNPACK_SKIP_ROWS,hn),be.pixelStorei(F.UNPACK_SKIP_IMAGES,io),Se===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&F.generateMipmap(Pe),be.unbindTexture()},this.initRenderTarget=function(y){He.get(y).__webglFramebuffer===void 0&&qe.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?qe.setTextureCube(y,0):y.isData3DTexture?qe.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?qe.setTexture2DArray(y,0):qe.setTexture2D(y,0),be.unbindTexture()},this.resetState=function(){Q=0,W=0,oe=null,be.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}}function Ty(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Yt;l.morphTargetsRelative=o;let c=0;for(let u=0;u<i.length;++u){const d=i[u];let h=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in d.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(d.attributes[g]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in d.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(d.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,u),c+=g}}if(t){let u=0;const d=[];for(let h=0;h<i.length;++h){const f=i[h].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+u);u+=i[h].attributes.position.count}l.setIndex(d)}for(const u in r){const d=Hh(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(const u in a){const d=a[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){const f=[];for(let v=0;v<a[u].length;++v)f.push(a[u][v][h]);const g=Hh(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}}return l}function Hh(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){const u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const a=new e(r),o=new kn(a,t,n);let l=0;for(let c=0;c<i.length;++c){const u=i[c];if(u.isInterleavedBufferAttribute){const d=l/t;for(let h=0,f=u.count;h<f;h++)for(let g=0;g<t;g++){const v=u.getComponent(h,g);o.setComponent(h+d,g,v)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}function Gh(i,e){if(e===0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===2||e===1){let t=i.getIndex();if(t===null){const r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===2)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Ey(i){const e=new Map,t=new Map,n=i.clone();return tp(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function tp(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)tp(i.children[n],e.children[n],t)}class wy extends Kr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Py(t)}),this.register(function(t){return new Dy(t)}),this.register(function(t){return new Iy(t)}),this.register(function(t){return new zy(t)}),this.register(function(t){return new Vy(t)}),this.register(function(t){return new Wy(t)}),this.register(function(t){return new Uy(t)}),this.register(function(t){return new Fy(t)}),this.register(function(t){return new Oy(t)}),this.register(function(t){return new By(t)}),this.register(function(t){return new Ly(t)}),this.register(function(t){return new ky(t)}),this.register(function(t){return new Ny(t)}),this.register(function(t){return new Gy(t)}),this.register(function(t){return new Hy(t)}),this.register(function(t){return new Ry(t)}),this.register(function(t){return new zh(t,je.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new zh(t,je.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Xy(t)})}load(e,t,n,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=ya.extractUrlBase(e);a=ya.resolveURL(c,this.path)}else a=ya.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Gf(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===np){try{a[je.KHR_BINARY_GLTF]=new qy(e)}catch(d){s&&s(d);return}r=JSON.parse(a[je.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new rb(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const d=this.pluginCallbacks[u](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const d=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(d){case je.KHR_MATERIALS_UNLIT:a[d]=new Cy;break;case je.KHR_DRACO_MESH_COMPRESSION:a[d]=new Ky(r,this.dracoLoader);break;case je.KHR_TEXTURE_TRANSFORM:a[d]=new Yy;break;case je.KHR_MESH_QUANTIZATION:a[d]=new $y;break;default:h.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function Ay(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Nt(i,e,t){const n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const je={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Ry{constructor(e){this.parser=e,this.name=je.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const u=new Fe(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Gn);const d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Pu(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new g0(u),c.distance=d;break;case"spot":c=new p0(u),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Mi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class Cy{constructor(){this.name=je.KHR_MATERIALS_UNLIT}getMaterialType(){return kt}extendParams(e,t,n){const s=[];e.color=new Fe(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Gn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Dt))}return Promise.all(s)}}class Ly{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=Nt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class Py{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?_i:null}extendMaterialParams(e,t){const n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new We(r,r)}return Promise.all(s)}}class Dy{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?_i:null}extendMaterialParams(e,t){const n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}}class Iy{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?_i:null}extendMaterialParams(e,t){const n=Nt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class Ny{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?_i:null}extendMaterialParams(e,t){const n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}}class Uy{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_SHEEN}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?_i:null}extendMaterialParams(e,t){const n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(t.sheenColor=new Fe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Gn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Dt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}}class Fy{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?_i:null}extendMaterialParams(e,t){const n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}}class Oy{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_VOLUME}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?_i:null}extendMaterialParams(e,t){const n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Fe().setRGB(r[0],r[1],r[2],Gn),Promise.all(s)}}class By{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_IOR}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?_i:null}extendMaterialParams(e,t){const n=Nt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class ky{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?_i:null}extendMaterialParams(e,t){const n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return t.specularColor=new Fe().setRGB(r[0],r[1],r[2],Gn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Dt)),Promise.all(s)}}class Hy{constructor(e){this.parser=e,this.name=je.EXT_MATERIALS_BUMP}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?_i:null}extendMaterialParams(e,t){const n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}}class Gy{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?_i:null}extendMaterialParams(e,t){const n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}}class zy{constructor(e){this.parser=e,this.name=je.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class Vy{constructor(e){this.parser=e,this.name=je.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class Wy{constructor(e){this.parser=e,this.name=je.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class zh{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const l=s.byteOffset||0,c=s.byteLength||0,u=s.count,d=s.byteStride,h=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,d,h,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(u*d);return a.decodeGltfBuffer(new Uint8Array(f),u,d,h,s.mode,s.filter),f})})}else return null}}class Xy{constructor(e){this.name=je.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const c of s.primitives)if(c.mode!==Kn.TRIANGLES&&c.mode!==Kn.TRIANGLE_STRIP&&c.mode!==Kn.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const u=c.pop(),d=u.isGroup?u.children:[u],h=c[0].count,f=[];for(const g of d){const v=new Xe,m=new D,p=new ri,x=new D(1,1,1),E=new wu(g.geometry,g.material,h);for(let w=0;w<h;w++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,w),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,w),l.SCALE&&x.fromBufferAttribute(l.SCALE,w),E.setMatrixAt(w,v.compose(m,p,x));let b=null;for(const w in l)if(w==="_COLOR_0"){const T=l[w];E.instanceColor=new nl(T.array,T.itemSize,T.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(b===null){const _=E.geometry;b=new Yt,b.name=_.name;for(const M in _.attributes)b.setAttribute(M,_.attributes[M]);for(const M in _.morphAttributes)b.morphAttributes[M]=_.morphAttributes[M];_.index!==null&&b.setIndex(_.index),b.morphTargetsRelative=_.morphTargetsRelative;for(const M of _.groups)b.addGroup(M.start,M.count,M.materialIndex);_.boundingBox!==null&&(b.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(b.boundingSphere=_.boundingSphere.clone()),b.drawRange.start=_.drawRange.start,b.drawRange.count=_.drawRange.count,b.userData=Object.assign({},_.userData),E.geometry=b}const T=l[w];b.setAttribute(w,new nl(T.array,T.itemSize,T.normalized))}wt.prototype.copy.call(E,g),this.parser.assignFinalMaterial(E),f.push(E)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}}const np="glTF",ua=12,Vh={JSON:1313821514,BIN:5130562};class qy{constructor(e){this.name=je.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,ua),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==np)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-ua,r=new DataView(e,ua);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const l=r.getUint32(a,!0);if(a+=4,l===Vh.JSON){const c=new Uint8Array(e,ua+a,o);this.content=n.decode(c)}else if(l===Vh.BIN){const c=ua+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Ky{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=je.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const u in a){const d=Zc[u]||u.toLowerCase();o[d]=a[u]}for(const u in e.attributes){const d=Zc[u]||u.toLowerCase();if(a[u]!==void 0){const h=n.accessors[e.attributes[u]],f=Lr[h.componentType];c[d]=f.name,l[d]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(d,h){s.decodeDracoFile(u,function(f){for(const g in f.attributes){const v=f.attributes[g],m=l[g];m!==void 0&&(v.normalized=m)}d(f)},o,c,Gn,h)})})}}class Yy{constructor(){this.name=je.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class $y{constructor(){this.name=je.KHR_MESH_QUANTIZATION}}class ip extends Wr{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=s-t,d=(n-t)/u,h=d*d,f=h*d,g=e*c,v=g-c,m=-2*f+3*h,p=f-h,x=1-m,E=p-h+d;for(let b=0;b!==o;b++){const w=a[v+b+o],T=a[v+b+l]*u,_=a[g+b+o],M=a[g+b]*u;r[b]=x*w+E*T+m*_+p*M}return r}}const Zy=new ri;class Jy extends ip{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return Zy.fromArray(r).normalize().toArray(r),r}}const Kn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Lr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Wh={9728:1003,9729:1006,9984:1004,9985:1007,9986:1005,9987:1008},Xh={33071:1001,33648:1002,10497:1e3},Uc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Zc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ms={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Qy={CUBICSPLINE:void 0,LINEAR:2301,STEP:2300},Fc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function jy(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Bt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),i.DefaultMaterial}function Hs(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Mi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function eb(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){const d=e[c];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){const d=e[c];if(n){const h=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;a.push(h)}if(s){const h=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;o.push(h)}if(r){const h=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;l.push(h)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const u=c[0],d=c[1],h=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=d),r&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function tb(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function nb(i){let e;const t=i.extensions&&i.extensions[je.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Oc(t.attributes):e=i.indices+":"+Oc(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Oc(i.targets[n]);return e}function Oc(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Jc(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function ib(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const sb=new Xe;class rb{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Ay,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new d0(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new x0(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Gf(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Hs(r,o,s),Mi(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,u]of a.children.entries())r(u,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[je.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){n.load(ya.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=Uc[s.type],o=Lr[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new kn(c,a,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],l=Uc[s.type],c=Lr[s.componentType],u=c.BYTES_PER_ELEMENT,d=u*l,h=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0;let v,m;if(f&&f!==d){const p=Math.floor(h/f),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count;let E=t.cache.get(x);E||(v=new c(o,p*f,s.count*f/u),E=new Lf(v,f/u),t.cache.add(x,E)),m=new Ra(E,l,h%f/u,g)}else o===null?v=new c(s.count*l):v=new c(o,h,s.count*l),m=new kn(v,l,g);if(s.sparse!==void 0){const p=Uc.SCALAR,x=Lr[s.sparse.indices.componentType],E=s.sparse.indices.byteOffset||0,b=s.sparse.values.byteOffset||0,w=new x(a[1],E,s.sparse.count*p),T=new c(a[2],b,s.sparse.count*l);o!==null&&(m=new kn(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let _=0,M=w.length;_<M;_++){const O=w[_];if(m.setX(O,T[_*l]),l>=2&&m.setY(O,T[_*l+1]),l>=3&&m.setZ(O,T[_*l+2]),l>=4&&m.setW(O,T[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);const h=(r.samplers||{})[a.sampler]||{};return u.magFilter=Wh[h.magFilter]||1006,u.minFilter=Wh[h.minFilter]||1008,u.wrapS=Xh[h.wrapS]||1e3,u.wrapT=Xh[h.wrapT]||1e3,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==1003&&u.minFilter!==1006,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const a=s.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(h){return new Promise(function(f,g){t.parse(h,f,g)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(h){c=!0;const f=new Blob([h],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(h){return new Promise(function(f,g){let v=f;t.isImageBitmapLoader===!0&&(v=function(m){const p=new Kt(m);p.needsUpdate=!0,f(p)}),t.load(ya.resolveURL(h,r.path),v,void 0,g)})})}const d=u.then(function(h){return c===!0&&o.revokeObjectURL(l),Mi(h,a),h.userData.mimeType=a.mimeType||ib(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=d,d}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[je.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[je.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=r.associations.get(a);a=r.extensions[je.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Nf,di.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new il,di.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Bt}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let a;const o={},l=r.extensions||{},c=[];if(l[je.KHR_MATERIALS_UNLIT]){const d=s[je.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),c.push(d.extendParams(o,r,t))}else{const d=r.pbrMetallicRoughness||{};if(o.color=new Fe(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){const h=d.baseColorFactor;o.color.setRGB(h[0],h[1],h[2],Gn),o.opacity=h[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",d.baseColorTexture,Dt)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=2);const u=r.alphaMode||Fc.OPAQUE;if(u===Fc.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Fc.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==kt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new We(1,1),r.normalTexture.scale!==void 0)){const d=r.normalTexture.scale;o.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&a!==kt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==kt){const d=r.emissiveFactor;o.emissive=new Fe().setRGB(d[0],d[1],d[2],Gn)}return r.emissiveTexture!==void 0&&a!==kt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Dt)),Promise.all(c).then(function(){const d=new a(o);return r.name&&(d.name=r.name),Mi(d,r),t.associations.set(d,{materials:e}),r.extensions&&Hs(s,d,r),d})}createUniqueName(e){const t=_t.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[je.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return qh(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],u=nb(c),d=s[u];if(d)a.push(d.promise);else{let h;c.extensions&&c.extensions[je.KHR_DRACO_MESH_COMPRESSION]?h=r(c):h=qh(new Yt,c,t),c.mode===Kn.TRIANGLE_STRIP?h=h.then(f=>Gh(f,1)):c.mode===Kn.TRIANGLE_FAN&&(h=h.then(f=>Gh(f,2))),s[u]={primitive:c,promise:h},a.push(h)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const u=a[l].material===void 0?jy(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){const c=l.slice(0,l.length-1),u=l[l.length-1],d=[];for(let f=0,g=u.length;f<g;f++){const v=u[f],m=a[f];let p;const x=c[f];if(m.mode===Kn.TRIANGLES||m.mode===Kn.TRIANGLE_STRIP||m.mode===Kn.TRIANGLE_FAN||m.mode===void 0){const E=r.isSkinnedMesh===!0,b=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");E&&b===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=E&&b?new Ug(v,x):new at(v,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(m.mode===Kn.LINES)p=new kg(v,x);else if(m.mode===Kn.LINE_STRIP)p=new La(v,x);else if(m.mode===Kn.LINE_LOOP)p=new Hg(v,x);else if(m.mode===Kn.POINTS)p=new Gg(v,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&tb(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Mi(p,r),m.extensions&&Hs(s,p,m),t.assignFinalMaterial(p),d.push(p)}for(let f=0,g=d.length;f<g;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return r.extensions&&Hs(s,d[0],r),d[0];const h=new ei;r.extensions&&Hs(s,h,r),t.associations.set(h,{meshes:e});for(let f=0,g=d.length;f<g;f++)h.add(d[f]);return h})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Cn(Qs.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Lu(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Mi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),a=s,o=[],l=[];for(let c=0,u=a.length;c<u;c++){const d=a[c];if(d){o.push(d);const h=new Xe;r!==null&&h.fromArray(r.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Eu(o,l)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let d=0,h=s.channels.length;d<h;d++){const f=s.channels[d],g=s.samplers[f.sampler],v=f.target,m=v.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,x=s.parameters!==void 0?s.parameters[g.output]:g.output;v.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",x)),c.push(g),u.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(d){const h=d[0],f=d[1],g=d[2],v=d[3],m=d[4],p=[];for(let E=0,b=h.length;E<b;E++){const w=h[E],T=f[E],_=g[E],M=v[E],O=m[E];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();const L=n._createAnimationTracks(w,T,_,M,O);if(L)for(let N=0;N<L.length;N++)p.push(L[N])}const x=new s0(r,void 0,p);return Mi(x,s),x})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){const u=c[0],d=c[1],h=c[2];h!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(h,sb)});for(let f=0,g=d.length;f<g;f++)u.add(d[f]);if(u.userData.pivot!==void 0&&d.length>0){const f=u.userData.pivot,g=d[0];u.pivot=new D().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new If:c.length>1?u=new ei:c.length===1?u=c[0]:u=new wt,u!==c[0])for(let d=0,h=c.length;d<h;d++)u.add(c[d]);if(r.name&&(u.userData.name=r.name,u.name=a),Mi(u,r),r.extensions&&Hs(n,u,r),r.matrix!==void 0){const d=new Xe;d.fromArray(r.matrix),u.applyMatrix4(d)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const d=s.associations.get(u);s.associations.set(u,{...d})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new ei;n.name&&(r.name=s.createUniqueName(n.name)),Mi(r,n),n.extensions&&Hs(t,r,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,d=l.length;u<d;u++){const h=l[u];h.parent!==null?r.add(Ey(h)):r.add(h)}const c=u=>{const d=new Map;for(const[h,f]of s.associations)(h instanceof di||h instanceof Kt)&&d.set(h,f);return u.traverse(h=>{const f=s.associations.get(h);f!=null&&d.set(h,f)}),d};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){const a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}ms[r.path]===ms.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch(ms[r.path]){case ms.weights:u=Pa;break;case ms.rotation:u=Da;break;case ms.translation:case ms.scale:u=ll;break;default:switch(n.itemSize){case 1:u=Pa;break;case 2:case 3:default:u=ll;break}break}const d=s.interpolation!==void 0?Qy[s.interpolation]:2301,h=this._getArrayFromAccessor(n);for(let f=0,g=l.length;f<g;f++){const v=new u(l[f]+"."+ms[r.path],t.array,h,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),a.push(v)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Jc(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof Da?Jy:ip;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function ab(i,e,t){const n=e.attributes,s=new gi;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),o.normalized){const u=Jc(Lr[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new D,l=new D;for(let c=0,u=r.length;c<u;c++){const d=r[c];if(d.POSITION!==void 0){const h=t.json.accessors[d.POSITION],f=h.min,g=h.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),h.normalized){const v=Jc(Lr[h.componentType]);l.multiplyScalar(v)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const a=new Ii;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function qh(i,e,t){const n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(const a in n){const o=Zc[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){const a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return nt.workingColorSpace!==Gn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${nt.workingColorSpace}" not supported.`),Mi(i,e),ab(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?eb(i,e.targets,t):i})}const cl=["S","H","D","C"],ob=[5,25,100],wi=1e3,lb=15,cb={11:"Jack",12:"Queen",13:"King",14:"Ace"};function wn(i){return cb[i]??String(i)}function ii(i){return i===14?"A":i===13?"K":i===12?"Q":i===11?"J":String(i)}function Bc(i){const e=i.slice(-1).toUpperCase(),t=i.slice(0,-1).toUpperCase(),n=t==="A"?14:t==="K"?13:t==="Q"?12:t==="J"?11:t==="T"?10:Number(t);if(!cl.includes(e)||!(n>=2&&n<=14))throw new Error("bad card "+i);return{rank:n,suit:e}}function Zi(){const i=[];for(const e of cl)for(let t=2;t<=14;t++)i.push({rank:t,suit:e});return i}function Nr(i,e=ub){const t=i.slice();for(let n=t.length-1;n>0;n--){const s=Math.floor(e()*(n+1));[t[n],t[s]]=[t[s],t[n]]}return t}function ub(){const i=new Uint32Array(1);return crypto.getRandomValues(i),i[0]/4294967296}function Uu(i){if(i.length!==5)throw new Error("need 5 cards");const e=i.map(u=>u.rank),t=i.every(u=>u.suit===i[0].suit),n=[...new Set(e)].sort((u,d)=>u-d);let s=0;n.length===5&&(n[4]-n[0]===4?s=n[4]:n[0]===2&&n[1]===3&&n[2]===4&&n[3]===5&&n[4]===14&&(s=5));const r=s>0,a=new Map;for(const u of e)a.set(u,(a.get(u)??0)+1);const o=[...a.entries()].sort((u,d)=>d[1]-u[1]||d[0]-u[0]),l=[0,1,2,3,4],c=u=>l.filter(d=>u(i[d]));if(r&&t)return s===14?{name:"Royal Flush",odds:1e3,winning:l}:{name:s===5?"Straight Flush (Steel Wheel)":"Straight Flush",odds:200,winning:l};if(o[0][1]===4)return{name:"Four of a Kind",odds:50,winning:c(u=>u.rank===o[0][0])};if(o[0][1]===3&&o[1][1]===2)return{name:"Full House",odds:11,winning:l};if(t)return{name:"Flush",odds:8,winning:l};if(r)return{name:s===5?"Straight (Wheel)":"Straight",odds:5,winning:l};if(o[0][1]===3)return{name:"Three of a Kind",odds:3,winning:c(u=>u.rank===o[0][0])};if(o[0][1]===2&&o[1][1]===2)return{name:"Two Pair",odds:2,winning:c(u=>a.get(u.rank)===2)};if(o[0][1]===2){const u=o[0][0],d=c(h=>h.rank===u);return u>=10?{name:"Pair of "+Qc(u),odds:1,winning:d}:{name:"Pair of "+Qc(u),odds:0,winning:[]}}return{name:"High Card",odds:0,winning:[]}}function Qc(i){return i===6?"6s":wn(i)+"s"}function db(i,e,t){const n=e*t;if(i<=0)return{activeBets:t,stake:n,winnings:0,returned:0};const s=i*e*t;return{activeBets:t,stake:n,winnings:s,returned:n+s}}function re(i){return"$"+Math.round(i).toLocaleString("en-US")}function hb(i){return i===1?["center"]:i===2?["left","right"]:["left","center","right"]}const kc=i=>ii(i.rank)+i.suit,$n=["desertTrio","sunsetBoard","monsoon","heatWave","tripleMesa"],Nl=[{id:"desertTrio",name:"Desert Trio",short:"Trio",perHand:!0,when:"deal",desc:"your 3 cards, pays right on the deal",pays:[["Straight Flush",40],["Three of a Kind",30],["Straight",5],["Flush",3],["Pair",1]]},{id:"sunsetBoard",name:"Sunset Board",short:"Sunset",perHand:!1,when:"showdown",desc:"the 2 shared cards, pays at showdown",pays:[["Pocket Aces",15],["Any Pair (2s-Ks)",5],["Suited Connectors",4]]},{id:"monsoon",name:"Monsoon",short:"Monsoon",perHand:!0,when:"showdown",desc:"5-card high-hand chase, trips or better",pays:[["Royal Flush",1e3],["Straight Flush",200],["Four of a Kind",50],["Full House",15],["Flush",8],["Straight",5],["Three of a Kind",3]]},{id:"heatWave",name:"Heat Wave",short:"Heat",perHand:!0,when:"showdown",desc:"5-card color & face sweat, best tier pays",pays:[["All Court / Ace Cards",25],["All Same Suit",12],["All Red or All Black",5]]},{id:"tripleMesa",name:"Triple Mesa",short:"Triple",perHand:!1,when:"showdown",desc:"all 3 hands win together",pays:[["All 3 win, 2+ are Two Pair or better",25],["All 3 hands win",8]]}],Uo=[0,5,10,25],sp={desertTrio:!0,sunsetBoard:!0,monsoon:!1,heatWave:!1,tripleMesa:!1},Ms=i=>Nl.find(e=>e.id===i),Ka={name:"",odds:0};function fb(i){const e=new Map;for(const t of i)e.set(t.rank,(e.get(t.rank)??0)+1);return e}function pb(i){const e=[...new Set(i)].sort((t,n)=>t-n);if(e.length!==i.length)return!1;if(e[e.length-1]-e[0]===e.length-1)return!0;if(e[e.length-1]===14){const t=[...e.slice(0,-1),1].sort((n,s)=>n-s);return t[t.length-1]-t[0]===t.length-1}return!1}function mb(i){if(i.length!==3)throw new Error("need 3 cards");const e=i.every(r=>r.suit===i[0].suit),t=i.map(r=>r.rank),n=pb(t),s=Math.max(...fb(i).values());return n&&e?{name:"Straight Flush",odds:40}:s===3?{name:"Three of a Kind",odds:30}:n?{name:"Straight",odds:5}:e?{name:"Flush",odds:3}:s===2?{name:"Pair",odds:1}:Ka}function gb(i){if(i.length!==2)throw new Error("need 2 cards");const[e,t]=i;if(e.rank===t.rank)return e.rank===14?{name:"Pocket Aces",odds:15}:{name:"Pair of "+Qc(e.rank),odds:5};const n=e.suit===t.suit,r=Math.abs(e.rank-t.rank)===1||Math.min(e.rank,t.rank)===2&&Math.max(e.rank,t.rank)===14;return n&&r?{name:"Suited Connectors",odds:4}:Ka}function _b(i){const e=Uu(i);return e.name==="Royal Flush"?{name:e.name,odds:1e3}:e.name.startsWith("Straight Flush")?{name:"Straight Flush",odds:200}:e.name==="Four of a Kind"?{name:e.name,odds:50}:e.name==="Full House"?{name:e.name,odds:15}:e.name==="Flush"?{name:e.name,odds:8}:e.name.startsWith("Straight")?{name:"Straight",odds:5}:e.name==="Three of a Kind"?{name:e.name,odds:3}:Ka}function xb(i){if(i.length!==5)throw new Error("need 5 cards");if(i.every(t=>t.rank>=11))return{name:"All Court / Ace Cards",odds:25};if(i.every(t=>t.suit===i[0].suit))return{name:"All Same Suit",odds:12};const e=t=>t.suit==="H"||t.suit==="D";return i.every(e)?{name:"All Red",odds:5}:i.every(t=>!e(t))?{name:"All Black",odds:5}:Ka}function vb(i){if(i.length!==3||!i.every(t=>t.odds>0))return Ka;const e=i.filter(t=>t.odds>=2).length;return e>=2?{name:"All 3 win, "+e+" Two Pair+",odds:25}:{name:"All 3 hands win",odds:8}}function Fo(i,e,t,n,s){const r=Ms(i).name,a=n.odds>0?t*(n.odds+1):0,o=r+(e?" ("+e+")":""),l=n.odds>0?o+": "+n.name+" "+n.odds+":1 · +"+re(a):o+": no win · −"+re(t);return{id:i,name:r,spot:e,wager:t,hit:n.name,odds:n.odds,returned:a,when:s,text:l}}class Sb{constructor(){we(this,"bankroll",wi);we(this,"unit",25);we(this,"handCount",3);we(this,"phase","betting");we(this,"spots",[]);we(this,"activeIndex",0);we(this,"community",[]);we(this,"revealed",[!1,!1]);we(this,"deck",[]);we(this,"rigged",null);we(this,"message","pick a chip and press deal");we(this,"roundStart",wi);we(this,"roundCost",0);we(this,"roundReturned",0);we(this,"sideActive",{...sp});we(this,"sideWager",{desertTrio:0,sunsetBoard:0,monsoon:0,heatWave:0,tripleMesa:0});we(this,"sideResults",[]);we(this,"sidePlaced",[]);we(this,"decideKind",null)}get activeSpots(){return hb(this.handCount)}get mainCost(){return this.handCount*3*this.unit}sideLive(e){return this.sideActive[e]&&(e!=="tripleMesa"||this.handCount===3)}get liveSideBets(){return $n.filter(e=>this.sideLive(e))}sideCostOf(e,t=this.sideWager[e]){return!this.sideLive(e)||t<=0?0:Ms(e).perHand?t*this.handCount:t}get sideCost(){return $n.reduce((e,t)=>e+this.sideCostOf(t),0)}get dealCost(){return this.mainCost+this.sideCost}get current(){return this.phase!=="decision1"&&this.phase!=="decision2"?null:this.spots[this.activeIndex]??null}get activeStake(){return this.spots.reduce((e,t)=>e+t.bets.filter(Boolean).length*this.unit,0)}get canDeal(){return this.phase==="betting"&&this.bankroll>=this.dealCost}get needsRebuy(){return this.phase!=="decision1"&&this.phase!=="decision2"&&this.bankroll<lb}get roundNet(){return this.bankroll-this.roundStart}get bets(){return(this.current??this.spots[0])?.bets??[!1,!1,!1]}get player(){return(this.current??this.spots[0])?.cards??[]}get activeBets(){return this.bets.filter(Boolean).length}get result(){return this.spots.length===1?this.spots[0].result:null}setUnit(e){return this.phase!=="betting"||!ob.includes(e)?!1:(this.unit=e,this.trimSideBets(),this.message=this.bettingMessage(),!0)}setHandCount(e){return this.phase!=="betting"||![1,2,3].includes(e)?!1:(this.handCount=e,this.trimSideBets(),this.message=this.bettingMessage(),!0)}setSideActive(e,t){return $n.includes(e)?(this.sideActive[e]=!!t,t||(this.sideWager[e]=0),this.phase==="betting"&&(this.message=this.bettingMessage()),!0):!1}cycleSideBet(e){if(this.phase!=="betting"||!this.sideLive(e))return!1;const t=Uo.indexOf(this.sideWager[e]);for(let n=1;n<=Uo.length;n++){const s=Uo[(Math.max(t,0)+n)%Uo.length];if(s===0||this.mainCost+this.sideCost-this.sideCostOf(e)+this.sideCostOf(e,s)<=this.bankroll)return this.sideWager[e]=s,this.message=this.bettingMessage(),!0}return!1}clearSideBets(){for(const e of $n)this.sideWager[e]=0}trimSideBets(){const e=[...$n].sort((t,n)=>this.sideCostOf(n)-this.sideCostOf(t));for(const t of e){if(this.dealCost<=this.bankroll)break;this.sideWager[t]=0}}bettingMessage(){return this.needsRebuy?"out of chips: rebuy $1,000":this.bankroll<this.dealCost?"not enough chips for "+this.handCount+(this.handCount===1?" hand":" hands")+" at "+re(this.unit)+(this.sideCost>0?" + side bets":"")+": lower bet, fewer hands, or reset $1,000":this.sideCost>0?"deal "+re(this.dealCost)+" · side bets "+re(this.sideCost):"pick a chip and press deal"}deal(){if(this.phase==="showdown"&&this.nextHand(),this.phase!=="betting")return!1;if(this.bankroll<this.dealCost)return this.message=this.bettingMessage(),!1;this.roundStart=this.bankroll,this.roundCost=this.dealCost,this.roundReturned=0,this.bankroll-=this.dealCost,this.sidePlaced=$n.filter(n=>this.sideCostOf(n)>0).map(n=>({id:n,wager:this.sideWager[n],hands:this.handCount})),this.sideResults=[];const e=this.rigged?this.riggedFrom(this.rigged):Nr(Zi());this.rigged=null,this.deck=e;const t=this.activeSpots;return this.spots=t.map((n,s)=>({spot:n,cards:e.slice(s*3,s*3+3),bets:[!0,!0,!0],result:null,pulled:0})),this.community=e.slice(t.length*3,t.length*3+2),this.revealed=[!1,!1],this.activeIndex=0,this.phase="decision1",this.resolveDesertTrio(),this.message=this.decisionMessage(),!0}placed(e){return this.sidePlaced.find(t=>t.id===e)??null}resolveDesertTrio(){const e=this.placed("desertTrio");if(e)for(const t of this.spots){const n=Fo("desertTrio",this.spots.length>1?t.spot:null,e.wager,mb(t.cards),"deal");this.sideResults.push(n),this.bankroll+=n.returned,this.roundReturned+=n.returned}}get desertTrioWon(){return this.sideResults.some(e=>e.id==="desertTrio"&&e.odds>0)}resolveShowdownSideBets(){const e=this.spots.map(t=>t.result.hand);for(const t of this.sidePlaced){if(t.id==="desertTrio")continue;const n=s=>{this.sideResults.push(s),this.bankroll+=s.returned,this.roundReturned+=s.returned};if(t.id==="sunsetBoard")n(Fo(t.id,null,t.wager,gb(this.community),"showdown"));else if(t.id==="tripleMesa")this.spots.length===3&&n(Fo(t.id,null,t.wager,vb(e),"showdown"));else for(const s of this.spots){const r=[...s.cards,...this.community];n(Fo(t.id,this.spots.length>1?s.spot:null,t.wager,t.id==="monsoon"?_b(r):xb(r),"showdown"))}}}get sideBetWon(){return this.sideResults.some(e=>e.odds>0)}sideSummary(e){return this.sideResults.filter(t=>!e||t.when===e).map(t=>t.text).join(" · ")}riggedFrom(e){const t=new Set(e.map(n=>n.rank+n.suit));return[...e,...Nr(Zi().filter(n=>!t.has(n.rank+n.suit)))]}decisionMessage(){const e=this.current;if(!e)return this.message;const t=this.spots.length,n=this.phase==="decision2"?"bet 2":"bet 1";return(t===1?"":"hand "+(this.activeIndex+1)+"/"+t+" ("+e.spot+"): ")+"pull "+n+" or hold bet"}pullBack(){return this.decide(!0)}letItRide(){return this.decide(!1)}decide(e){const t=this.current;if(!t)return this.decideKind=null,!1;const n=this.phase==="decision1"?0:1;return e&&(t.bets[n]=!1,this.bankroll+=this.unit,t.pulled+=this.unit),this.activeIndex<this.spots.length-1?(this.activeIndex++,this.decideKind="next",this.message=this.decisionMessage(),!0):(this.activeIndex=0,this.phase==="decision1"?(this.revealed[0]=!0,this.phase="decision2",this.decideKind="flip1",this.message=this.decisionMessage()):(this.decideKind="flip2",this.showdown()),!0)}showdown(){this.revealed[1]=!0,this.phase="showdown";let e=0;for(const t of this.spots){const n=Uu([...t.cards,...this.community]),s=t.bets.filter(Boolean).length,r=db(n.odds,this.unit,s),a=n.odds>0?n.odds+":1 · "+r.activeBets+(r.activeBets===1?" bet":" bets")+" active → +"+re(r.returned):"no payout · "+r.activeBets+(r.activeBets===1?" bet":" bets")+" lost → −"+re(r.stake);t.result={...r,hand:n,text:this.spots.length===1?n.name+" · "+a:this.spotText(n,r)},e+=r.returned}this.bankroll+=e,this.roundReturned+=e,this.resolveShowdownSideBets(),this.message=this.showdownMessage()}spotText(e,t){return e.odds>0?"WIN · "+e.name+" "+e.odds+":1 · +"+re(t.returned):"NO WIN · "+e.name}showdownMessage(){if(this.spots.length===1){const n=this.spots[0].result,s=n,r=n.hand.odds>0?n.hand.odds+":1 · "+s.activeBets+(s.activeBets===1?" bet":" bets")+" active → +"+re(s.returned):"no payout · "+s.activeBets+(s.activeBets===1?" bet":" bets")+" lost → −"+re(s.stake);return n.hand.name+" · "+r}const e=this.spots.map(n=>n.spot+" "+(n.result.hand.odds>0?n.result.hand.name+" +"+re(n.result.returned):"no win")),t=this.roundNet;return e.join(" · ")+" · net "+(t>=0?"+":"−")+re(Math.abs(t))}nextHand(){return this.phase!=="showdown"?!1:(this.phase="betting",this.spots=[],this.community=[],this.revealed=[!1,!1],this.activeIndex=0,this.sideResults=[],this.sidePlaced=[],this.message=this.bettingMessage(),!0)}rebuy(){this.bankroll=wi,this.phase==="showdown"&&this.nextHand(),this.message=this.bettingMessage()}snapshot(){const e=this.current??this.spots[0]??null,t=this.spots.length===1?this.spots[0].result:null;return{bankroll:this.bankroll,unit:this.unit,phase:this.phase,handCount:this.handCount,bets:e?[...e.bets]:[!1,!1,!1],activeBets:e?e.bets.filter(Boolean).length:0,player:e?e.cards.map(kc):[],community:this.community.map(kc),revealed:[...this.revealed],result:t?{name:t.hand.name,odds:t.hand.odds,returned:t.returned,text:t.text,winning:t.hand.winning}:null,message:this.message,needsRebuy:this.needsRebuy,dealCost:this.dealCost,canDeal:this.canDeal,activeStake:this.activeStake,activeIndex:this.activeIndex,currentSpot:this.current?.spot??null,spots:this.spots.map(n=>({spot:n.spot,cards:n.cards.map(kc),bets:[...n.bets],activeBets:n.bets.filter(Boolean).length,pulled:n.pulled,result:n.result?{name:n.result.hand.name,odds:n.result.hand.odds,returned:n.result.returned,text:n.result.text,winning:n.result.hand.winning}:null})),roundReturned:this.roundReturned,roundNet:this.phase==="showdown"?this.roundNet:0,roundCost:this.roundCost,mainCost:this.mainCost,sideCost:this.sideCost,sideActive:{...this.sideActive},sideWager:{...this.sideWager},liveSideBets:this.liveSideBets,sideCosts:Object.fromEntries($n.map(n=>[n,this.sideCostOf(n)])),sidePlaced:this.sidePlaced.map(n=>({...n})),sideResults:this.sideResults.map(n=>({...n})),desertTrioWon:this.desertTrioWon,sideBetWon:this.sideBetWon}}}function Cs(i,e){const t=document.createElement("canvas");return t.width=i,t.height=e,{c:t,ctx:t.getContext("2d")}}function Ls(i,e=!0){const t=new js(i);return e&&(t.colorSpace=Dt),t.anisotropy=8,t}const rp={S:"#111318",C:"#111318",H:"#c8102e",D:"#c8102e"};function Kh(i,e,t,n,s){if(i.save(),i.translate(t,n),i.fillStyle=rp[e],i.beginPath(),e==="D")i.moveTo(0,-s*.55),i.lineTo(s*.42,0),i.lineTo(0,s*.55),i.lineTo(-s*.42,0),i.closePath();else if(e==="H")i.moveTo(0,s*.5),i.bezierCurveTo(-s*.62,s*.05,-s*.5,-s*.5,0,-s*.18),i.bezierCurveTo(s*.5,-s*.5,s*.62,s*.05,0,s*.5);else if(e==="S")i.moveTo(0,-s*.52),i.bezierCurveTo(s*.62,s*0,s*.5,s*.42,0,s*.16),i.bezierCurveTo(-s*.5,s*.42,-s*.62,s*0,0,-s*.52),i.fill(),i.beginPath(),i.moveTo(-s*.2,s*.52),i.quadraticCurveTo(0,s*.3,0,s*.05),i.quadraticCurveTo(0,s*.3,s*.2,s*.52),i.closePath();else{const r=s*.2;i.arc(0,-s*.26,r,0,Math.PI*2),i.moveTo(-s*.24+r,s*.08),i.arc(-s*.24,s*.08,r,0,Math.PI*2),i.moveTo(s*.24+r,s*.08),i.arc(s*.24,s*.08,r,0,Math.PI*2),i.fill(),i.beginPath(),i.moveTo(-s*.16,s*.52),i.quadraticCurveTo(0,s*.3,0,s*.02),i.quadraticCurveTo(0,s*.3,s*.16,s*.52),i.closePath()}i.fill(),i.restore()}const Xt=256,ft=360;function En(i,e,t,n,s,r){i.beginPath(),i.moveTo(e+r,t),i.arcTo(e+n,t,e+n,t+s,r),i.arcTo(e+n,t+s,e,t+s,r),i.arcTo(e,t+s,e,t,r),i.arcTo(e,t,e+n,t,r),i.closePath()}function yb(i,e,t){i.fillStyle="#ffffff",En(i,3,3,Xt-6,ft-6,18),i.fill(),i.lineWidth=7,i.strokeStyle="#14161b",En(i,4,4,Xt-8,ft-8,18),i.stroke();const n=ii(e),s=rp[t],r=a=>{i.save(),a&&(i.translate(Xt,ft),i.rotate(Math.PI)),i.fillStyle=s,i.textAlign="center",i.textBaseline="middle",i.font="900 "+(n==="10"?92:112)+"px Arial, Helvetica, sans-serif",i.fillText(n,n==="10"?58:52,66),Kh(i,t,n==="10"?58:52,150,62),i.restore()};r(!1),r(!0),i.fillStyle=s,i.textAlign="center",i.textBaseline="middle",i.font="900 "+(n==="10"?118:140)+"px Arial, Helvetica, sans-serif",i.lineWidth=3,i.strokeStyle=s,i.fillText(n,Xt/2,ft/2-52),Kh(i,t,Xt/2,ft/2+72,118)}function bb(){const{c:i,ctx:e}=Cs(Xt*13,ft*4);cl.forEach((n,s)=>{for(let r=0;r<13;r++)e.save(),e.translate(r*Xt,s*ft),yb(e,r+2,n),e.restore()});const t=Ls(i);return t.generateMipmaps=!0,t.minFilter=1008,{texture:t,uv:n=>[(n.rank-2)/13,(3-cl.indexOf(n.suit))/4]}}let jc=null;const ap=new WeakMap;function op(i){if(!jc)return;const e=i.getContext("2d");e.save(),En(e,14,14,Xt-28,ft-28,12),e.clip(),e.drawImage(jc,14,14,Xt-28,ft-28),e.restore()}function Mb(i,e){jc=e;const t=ap.get(i);!t||!e||(op(t),i.needsUpdate=!0)}function Tb(){const{c:i,ctx:e}=Cs(Xt,ft);e.fillStyle="#fbf6ec",En(e,3,3,Xt-6,ft-6,18),e.fill(),e.lineWidth=4,e.strokeStyle="#2a1a12",En(e,3,3,Xt-6,ft-6,18),e.stroke();const t=e.createLinearGradient(0,16,0,ft-16);t.addColorStop(0,"#c9603a"),t.addColorStop(.55,"#b24e30"),t.addColorStop(1,"#8e3a26"),En(e,14,14,Xt-28,ft-28,12),e.fillStyle=t,e.fill(),e.save(),En(e,14,14,Xt-28,ft-28,12),e.clip(),e.strokeStyle="rgba(15, 89, 89, 0.85)",e.lineWidth=5;const n=36;for(let o=-ft;o<Xt+ft;o+=n)e.beginPath(),e.moveTo(o,0),e.lineTo(o+ft,ft),e.stroke(),e.beginPath(),e.moveTo(o,ft),e.lineTo(o+ft,0),e.stroke();e.strokeStyle="rgba(240, 200, 120, 0.35)",e.lineWidth=1.5;for(let o=-ft+n/2;o<Xt+ft;o+=n)e.beginPath(),e.moveTo(o,0),e.lineTo(o+ft,ft),e.stroke(),e.beginPath(),e.moveTo(o,ft),e.lineTo(o+ft,0),e.stroke();e.restore(),e.strokeStyle="#e9c27a",e.lineWidth=4,En(e,22,22,Xt-44,ft-44,8),e.stroke(),e.strokeStyle="#0f5959",e.lineWidth=3,En(e,29,29,Xt-58,ft-58,6),e.stroke();const s=Xt/2,r=ft/2;e.fillStyle="#0d4a4c",e.beginPath(),e.arc(s,r,62,0,Math.PI*2),e.fill(),e.strokeStyle="#f0cc84",e.lineWidth=4,e.beginPath(),e.arc(s,r,62,0,Math.PI*2),e.stroke(),e.strokeStyle="#e9c27a",e.lineWidth=3;for(let o=0;o<16;o++){const l=o/16*Math.PI*2,c=40,u=o%2?50:56;e.beginPath(),e.moveTo(s+Math.cos(l)*c,r+Math.sin(l)*c),e.lineTo(s+Math.cos(l)*u,r+Math.sin(l)*u),e.stroke()}e.fillStyle="#c9603a",e.beginPath(),e.moveTo(s,r-36),e.lineTo(s+30,r),e.lineTo(s,r+36),e.lineTo(s-30,r),e.closePath(),e.fill(),e.strokeStyle="#f6d99a",e.lineWidth=2.5,e.stroke(),e.fillStyle="#fbe7b8",e.beginPath(),e.moveTo(s,r-16),e.lineTo(s+13,r),e.lineTo(s,r+16),e.lineTo(s-13,r),e.closePath(),e.fill();for(const o of[-104,104])e.fillStyle="#f0cc84",e.beginPath(),e.moveTo(s,r+o-12),e.lineTo(s+10,r+o),e.lineTo(s,r+o+12),e.lineTo(s-10,r+o),e.closePath(),e.fill();const a=Ls(i);return ap.set(a,i),op(i),a}let pa={};function Yh(i){pa={...i}}function $h(i,e){const t=parseInt(i.slice(1),16),n=s=>Math.max(0,Math.min(255,Math.round(e<0?s*(1+e):s+(255-s)*e)));return"#"+[n(t>>16),n(t>>8&255),n(t&255)].map(s=>s.toString(16).padStart(2,"0")).join("")}const tt={x0:-.9,x1:.9,z0:-.46,z1:.46,w:1800,h:920};function Mr(i,e){return[(i-tt.x0)/(tt.x1-tt.x0)*tt.w,(e-tt.z0)/(tt.z1-tt.z0)*tt.h]}function Fu(i,e){const{c:t,ctx:n}=Cs(tt.w,tt.h),s=n.createRadialGradient(tt.w/2,tt.h*.55,80,tt.w/2,tt.h*.55,tt.w*.62),r=pa.color;if(s.addColorStop(0,r?$h(r,.1):"#13696a"),s.addColorStop(.55,r??"#0f5959"),s.addColorStop(1,r?$h(r,-.36):"#0a3a3c"),n.fillStyle=s,n.fillRect(0,0,tt.w,tt.h),pa.logo){const x=pa.logo,E=x.naturalWidth||x.width||1,b=x.naturalHeight||x.height||1,w=Math.min(520/E,300/b),T=E*w,_=b*w;n.save(),n.globalAlpha=.38,n.drawImage(x,tt.w/2-T/2,tt.h*.56-_/2,T,_),n.restore()}let a=7;const o=()=>(a=a*1664525+1013904223>>>0,a/4294967296);for(let x=0;x<9e3;x++)n.fillStyle=o()>.5?"rgba(255,255,255,0.025)":"rgba(0,0,0,0.05)",n.fillRect(o()*tt.w,o()*tt.h,2,2);const l="rgba(240, 204, 128, 0.95)",c="rgba(214, 138, 84, 0.95)",u="rgba(255, 246, 222, 0.95)";n.textAlign="center",n.textBaseline="middle",n.strokeStyle=c,n.lineWidth=7,En(n,14,14,tt.w-28,tt.h-28,26),n.stroke(),n.strokeStyle=l,n.lineWidth=3,En(n,28,28,tt.w-56,tt.h-56,20),n.stroke();const d=(x,E,b,w)=>{n.fillStyle=w,n.beginPath(),n.moveTo(x,E-b),n.lineTo(x+b*.8,E),n.lineTo(x,E+b),n.lineTo(x-b*.8,E),n.closePath(),n.fill()};for(let x=70;x<tt.w-60;x+=58)d(x,21,6,l),d(x,tt.h-21,6,l);for(let x=70;x<tt.h-60;x+=58)d(21,x,6,l),d(tt.w-21,x,6,l);for(const[x,E]of[[52,52],[tt.w-52,52],[52,tt.h-52],[tt.w-52,tt.h-52]])d(x,E,16,c),d(x,E,8,"#0a3a3c"),d(x,E,4,l);const h=tt.w/2,f=Mr(0,-.012)[1];((x,E,b,w,T)=>{n.font=b,n.fillStyle=w;const _=[...x],M=_.map(N=>n.measureText(N).width+T);let L=-M.reduce((N,B)=>N+B,0)/E/2;for(let N=0;N<_.length;N++){const B=M[N]/2/E;L+=B,n.save(),n.translate(h,f+E),n.rotate(L),n.lineWidth=7,n.strokeStyle="rgba(4, 28, 30, 0.85)",n.lineJoin="round",n.strokeText(_[N],0,-E),n.fillStyle=w,n.fillText(_[N],0,-E),n.restore(),L+=B}})((pa.title||"MESA NIGHTS POKER").toUpperCase().slice(0,32),1500,"bold 50px Georgia, serif",l,8),n.font="bold 24px Arial, sans-serif",n.fillStyle=u,n.fillText("ARIZONA DESERT LOUNGE  ·  PLAY CHIPS ONLY",h,Mr(0,-.05)[1]);for(const x of e){const[E,b]=Mr(x.x-x.w/2,x.z-x.h/2),[w,T]=Mr(x.x+x.w/2,x.z+x.h/2);n.strokeStyle="rgba(240, 204, 128, 0.6)",n.lineWidth=3,En(n,E,b,w-E,T-b,10),n.stroke()}for(const x of i){const[E,b]=Mr(x.x,x.z),w=.058/(tt.x1-tt.x0)*tt.w;n.beginPath(),n.arc(E,b,w,0,Math.PI*2),n.strokeStyle=c,n.lineWidth=7,n.stroke(),n.beginPath(),n.arc(E,b,w*.8,0,Math.PI*2),n.strokeStyle=l,n.lineWidth=2.5,n.stroke(),n.fillStyle=u,n.font="bold 58px Georgia, serif",n.fillText(x.label,E,b+2)}const m=["BET 1","BET 2","BET $"];i.forEach((x,E)=>{const[b,w]=Mr(x.x+(x.captionDx??0),x.z+(x.captionAbove?-.076:.078));n.fillStyle=l,n.font="bold 24px Arial, sans-serif",n.fillText(x.caption??m[E%3],b,w)});const p=Ls(t);return p.wrapS=p.wrapT=1001,p}class Eb{constructor(){we(this,"canvas");we(this,"ctx");we(this,"texture");const{c:e,ctx:t}=Cs(1280,800);this.canvas=e,this.ctx=t,this.texture=Ls(e)}draw(e,t,n,s="ARIZONA DESERT LOUNGE  ·  PLAY CHIPS ONLY",r=null){const a=this.ctx,o=1280,l=800;a.fillStyle="#0b2a2b",a.fillRect(0,0,o,l),a.strokeStyle="#c8824f",a.lineWidth=14,a.strokeRect(12,12,o-24,l-24),a.strokeStyle="#7a5a24",a.lineWidth=3,a.strokeRect(30,30,o-60,l-60),a.textAlign="center",a.textBaseline="middle",a.fillStyle="#f3d58a",a.font="bold 76px Georgia, serif",a.fillText("MESA NIGHTS POKER",o/2,92),a.fillStyle="#e9e2cf",a.font="30px Arial, sans-serif",a.fillText(s,o/2,150);const c=r??[["Royal Flush","1000 : 1"],["Straight Flush","200 : 1"],["Four of a Kind","50 : 1"],["Full House","11 : 1"],["Flush","8 : 1"],["Straight","5 : 1"],["Three of a Kind","3 : 1"],["Two Pair","2 : 1"],["Pair of 10s or Better","1 : 1"]],u=c.length>9?42:50;a.font="bold 40px Arial, sans-serif",c.forEach(([d,h],f)=>{const g=212+f*u,v=n&&(n===d||n.startsWith(d)||d==="Pair of 10s or Better"&&/^Pair of (10s|Jacks|Queens|Kings|Aces)$/.test(n)||d==="Straight Flush"&&n.startsWith("Straight Flush"));v&&(a.fillStyle="rgba(216, 178, 94, 0.32)",a.fillRect(70,g-24,o-140,48)),a.textAlign="left",a.fillStyle=v?"#fff4cf":"#f4efe2",a.fillText(d,100,g),a.textAlign="right",a.fillStyle=v?"#fff4cf":"#f3d58a",a.fillText(h,o-100,g)}),a.fillStyle="#06191a",a.fillRect(44,668,o-88,96),a.strokeStyle="#d8b25e",a.lineWidth=3,a.strokeRect(44,668,o-88,96),a.textAlign="center",a.fillStyle="#ffffff",a.font="bold 44px Arial, sans-serif",eu(a,e,o/2,t?700:716,o-120),t&&(a.fillStyle="#f3d58a",a.font="bold 32px Arial, sans-serif",eu(a,t,o/2,742,o-120)),this.texture.needsUpdate=!0}}function eu(i,e,t,n,s){let r=parseInt(i.font.match(/(\d+)px/)[1],10);for(;i.measureText(e).width>s&&r>18;)r-=2,i.font=i.font.replace(/\d+px/,r+"px");i.fillText(e,t,n)}function lp(i,e,t=!1){const{c:n,ctx:s}=Cs(512,192),r={gold:["#f0c860","#b8862c"],green:["#2fbf6a","#15703a"],red:["#e0504a","#8c1f1c"],dark:["#2c3140","#14171f"],chip:["#f4f1ea","#cfc8b8"]},[a,o]=r[e],l=s.createLinearGradient(0,0,0,192);return l.addColorStop(0,a),l.addColorStop(1,o),s.fillStyle=t?"#ffe28a":l,En(s,6,6,500,180,40),s.fill(),s.lineWidth=t?14:8,s.strokeStyle=t?"#ffffff":e==="chip"?"#8a1c1c":"#f8e7b0",En(s,6,6,500,180,40),s.stroke(),s.fillStyle=t||e==="gold"||e==="chip"?"#1a1206":"#ffffff",s.textAlign="center",s.textBaseline="middle",s.font="bold 84px Arial, sans-serif",eu(s,i,256,100,450),Ls(n)}function wb(){const{c:i,ctx:e}=Cs(256,256),t=e.createRadialGradient(128,128,20,128,128,126);return t.addColorStop(0,"rgba(255,255,255,0.85)"),t.addColorStop(.55,"rgba(255,255,255,0.45)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,256,256),Ls(i,!1)}function Ab(){const i=new Af,e=new at(new Tn(20,10,20),new kt({color:new Fe(.16,.08,.1),side:1}));i.add(e);const t=(n,s,r,a,o)=>{const l=new at(new vn(n,s),new kt({color:new Fe(...r).multiplyScalar(a),side:2}));l.position.set(...o),l.lookAt(0,0,0),i.add(l)};return t(6,6,[1,.74,.42],8,[0,4.9,0]),t(18,4,[1,.52,.22],3.2,[0,.6,-9.8]),t(18,5,[.42,.3,.72],1.8,[0,4.5,-9.8]),t(18,4,[.36,.34,.8],1.4,[-9.8,2,0]),t(18,4,[1,.62,.34],1.4,[9.8,1.5,0]),t(18,3,[.95,.55,.32],1,[0,1,9.8]),i}function Rb(){const{c:i,ctx:e}=Cs(512,512);let t=23;const n=()=>(t=t*1664525+1013904223>>>0,t/4294967296);e.fillStyle="#8c847c",e.fillRect(0,0,512,512);for(let r=0;r<260;r++){const a=n()*512,o=n()*512,l=10+n()*60,c=e.createRadialGradient(a,o,0,a,o,l),u=n()>.6;c.addColorStop(0,u?"rgba(214,150,100,0.10)":n()>.5?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.10)"),c.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=c,e.fillRect(a-l,o-l,l*2,l*2)}e.strokeStyle="rgba(0,0,0,0.38)",e.lineWidth=3;for(let r=0;r<=2;r++){const a=r*256+.5;e.beginPath(),e.moveTo(a,0),e.lineTo(a,512),e.stroke(),e.beginPath(),e.moveTo(0,a),e.lineTo(512,a),e.stroke()}const s=Ls(i);return s.wrapS=s.wrapT=1e3,s.repeat.set(4,4),s}function Cb(){const{c:t,ctx:n}=Cs(4096,512);n.clearRect(0,0,4096,512);let s=99;const r=()=>(s=s*1664525+1013904223>>>0,s/4294967296),a=508,o=(d,h,f,g,v)=>{n.fillStyle=d,n.beginPath(),n.moveTo(0,a);let m=0;for(n.lineTo(0,h+r()*f);m<4096;){const p=g*(.6+r()*.9),x=h+r()*f;v?(n.lineTo(m+p*.15,x),n.lineTo(m+p*.85,x),n.lineTo(m+p,x+f*.5)):(n.lineTo(m+p*.5,x),n.lineTo(m+p,x+f*(.3+r()*.5))),m+=p}n.lineTo(4096,a),n.closePath(),n.fill()};o("rgba(92, 52, 78, 0.92)",250,70,260,!1),o("rgba(70, 34, 52, 0.96)",300,60,340,!0);const l=(d,h,f,g)=>{n.fillStyle=g,n.beginPath(),n.moveTo(d-h*.7,a),n.lineTo(d-h*.5,a-f*.55),n.lineTo(d-h*.36,a-f),n.lineTo(d+h*.34,a-f),n.lineTo(d+h*.5,a-f*.5),n.lineTo(d+h*.72,a),n.closePath(),n.fill()};l(620,360,250,"#3e1f2e"),l(2150,460,290,"#3a1c2b"),l(3300,300,220,"#3e1f2e"),o("rgba(40, 18, 28, 1)",380,40,300,!1);const c=(d,h)=>{n.fillStyle="#1c0f16";const f=16*h,g=150*h,v=(m,p,x,E,b)=>{En(n,m,p,x,E,b),n.fill()};v(d-f/2,a-g,f,g,f/2),v(d-f*2.1,a-g*.72,f*.7,g*.34,f*.35),v(d-f*2.1,a-g*.46,f*1.8,f*.7,f*.3),v(d+f*1.4,a-g*.84,f*.7,g*.36,f*.35),v(d+f*.3,a-g*.56,f*1.8,f*.7,f*.3)};for(let d=0;d<26;d++){const h=60+d*157.53846153846155+r()*60;c(h,.55+r()*.75)}const u=Ls(t);return u.wrapS=1e3,u}const gn=[{title:"Show Me on the Floor",file:"audio/show-me-on-the-floor.mp3",genre:"Late-Night R&B",album:"2AM On Main Street"},{title:"Barbie Is a Bitch",file:"audio/barbie-is-a-bitch.mp3",genre:"Dance / Club",album:"Mesa Nights Singles"},{title:"Choosin' Arizona",file:"audio/choosin-arizona.mp3",genre:"Late-Night R&B",album:"2AM On Main Street"},{title:"Monsoon Heat",file:"audio/monsoon-heat.mp3",genre:"Late-Night R&B",album:"2AM On Main Street"},{title:"Desert Heat",file:"audio/desert-heat.mp3",genre:"Conscious Hip-Hop",album:"The People's Receipt"},{title:"Say It Anyway",file:"audio/say-it-anyway.mp3",genre:"Political Hip-Hop",album:"Say It Anyway"},{title:"No Snow in Phoenix",file:"audio/no-snow-in-phoenix.mp3",genre:"Holiday",album:"Mesa Nights Holiday Album"}],cp=[...new Set(gn.map(i=>i.genre))],Lb=.28;class Pb{constructor(e){we(this,"el");we(this,"index",0);we(this,"enabled",!1);we(this,"onChange",()=>{});we(this,"loaded",-1);this.base=e,this.el=new Audio,this.el.preload="none",this.el.volume=Lb,this.el.addEventListener("ended",()=>{this.index=(this.index+1)%gn.length,this.start()}),this.el.addEventListener("play",()=>this.onChange()),this.el.addEventListener("pause",()=>this.onChange()),this.el.addEventListener("error",()=>this.onChange()),this.el.addEventListener("volumechange",()=>this.onChange())}get track(){return gn[this.index]}get playing(){return this.enabled&&!this.el.paused}load(){this.loaded!==this.index&&(this.loaded=this.index,this.el.src=this.base+this.track.file)}start(){this.load(),this.enabled=!0;try{const e=this.el.play();e&&typeof e.catch=="function"&&e.catch(()=>{this.onChange()})}catch{}this.onChange()}play(){this.start()}pause(){this.enabled=!1,this.el.pause(),this.onChange()}toggle(){this.enabled?this.pause():this.play()}playIndex(e){e<0||e>=gn.length||(this.index=e,this.start())}next(){this.index=(this.index+1)%gn.length,this.enabled?this.start():(this.load(),this.onChange())}prev(){this.el.currentTime<=3&&(this.index=(this.index-1+gn.length)%gn.length),this.enabled?this.start():(this.load(),this.onChange())}setVolume(e){this.el.volume=Math.min(1,Math.max(0,e)),this.onChange()}state(){return{enabled:this.enabled,playing:this.playing,paused:this.el.paused,index:this.index,title:this.track.title,genre:this.track.genre,file:this.track.file,volume:this.el.volume,currentTime:this.el.currentTime,tracks:gn.map(e=>e.title),catalog:gn.map(e=>({title:e.title,genre:e.genre,album:e.album,file:e.file}))}}}class Db{constructor(){we(this,"ctx",null);we(this,"muted",!1);try{this.muted=localStorage.getItem("lir-muted")==="1"}catch{}}unlock(){if(!this.ctx)try{this.ctx=new AudioContext}catch{return}this.ctx.state==="suspended"&&this.ctx.resume()}toggle(){this.muted=!this.muted;try{localStorage.setItem("lir-muted",this.muted?"1":"0")}catch{}return this.muted}noise(e,t,n,s=0){const r=this.ctx;if(!r||this.muted)return;const a=Math.floor(r.sampleRate*e),o=r.createBuffer(1,a,r.sampleRate),l=o.getChannelData(0);for(let h=0;h<a;h++)l[h]=(Math.random()*2-1)*(1-h/a);const c=r.createBufferSource();c.buffer=o;const u=r.createBiquadFilter();u.type="bandpass",u.frequency.value=t,u.Q.value=.9;const d=r.createGain();d.gain.value=n,c.connect(u).connect(d).connect(r.destination),c.start(r.currentTime+s)}tone(e,t,n,s=0,r="sine"){const a=this.ctx;if(!a||this.muted)return;const o=a.createOscillator();o.type=r,o.frequency.value=e;const l=a.createGain(),c=a.currentTime+s;l.gain.setValueAtTime(1e-4,c),l.gain.exponentialRampToValueAtTime(n,c+.012),l.gain.exponentialRampToValueAtTime(1e-4,c+t),o.connect(l).connect(a.destination),o.start(c),o.stop(c+t+.02)}card(){this.noise(.09,2600,.35)}flip(){this.noise(.06,3800,.3)}chip(){this.tone(3200,.08,.12,0,"triangle"),this.tone(4700,.06,.08,.015,"sine"),this.noise(.04,5200,.12)}click(){this.tone(900,.05,.08,0,"square")}win(e=!1){(e?[523,659,784,1047,1319]:[659,784,988]).forEach((n,s)=>this.tone(n,.45,.12,s*.09))}lose(){this.tone(220,.25,.08,0,"sine"),this.tone(175,.35,.07,.12,"sine")}pull(){this.chip()}}const up=["wrist","thumb-metacarpal","thumb-phalanx-proximal","thumb-phalanx-distal","thumb-tip","index-finger-metacarpal","index-finger-phalanx-proximal","index-finger-phalanx-intermediate","index-finger-phalanx-distal","index-finger-tip","middle-finger-metacarpal","middle-finger-phalanx-proximal","middle-finger-phalanx-intermediate","middle-finger-phalanx-distal","middle-finger-tip","ring-finger-metacarpal","ring-finger-phalanx-proximal","ring-finger-phalanx-intermediate","ring-finger-phalanx-distal","ring-finger-tip","pinky-finger-metacarpal","pinky-finger-phalanx-proximal","pinky-finger-phalanx-intermediate","pinky-finger-phalanx-distal","pinky-finger-tip"],Ib={thumbsUp:400,thumbsDown:400,palmUp:400,ok:400},Nb=900,Ub=.028,dp=["index-finger","middle-finger","ring-finger","pinky-finger"],Na=(i,e)=>({x:i.x-e.x,y:i.y-e.y,z:i.z-e.z}),hp=i=>Math.hypot(i.x,i.y,i.z),Ua=(i,e)=>hp(Na(i,e)),Fb=(i,e)=>({x:i.y*e.z-i.z*e.y,y:i.z*e.x-i.x*e.z,z:i.x*e.y-i.y*e.x});function tu(i){const e=hp(i)||1;return{x:i.x/e,y:i.y/e,z:i.z/e}}function Ob(i){if(!i)return!1;for(const e of up){const t=i[e];if(!t||!Number.isFinite(t.x)||!Number.isFinite(t.y)||!Number.isFinite(t.z))return!1}return!0}function Bb(i,e){const t=[i[e+"-metacarpal"],i[e+"-phalanx-proximal"],i[e+"-phalanx-intermediate"],i[e+"-phalanx-distal"],i[e+"-tip"]];let n=0;for(let s=1;s<t.length;s++)n+=Ua(t[s-1],t[s]);return n>0?Ua(t[0],t[4])/n:0}function kb(i){const e=[i["thumb-metacarpal"],i["thumb-phalanx-proximal"],i["thumb-phalanx-distal"],i["thumb-tip"]];let t=0;for(let n=1;n<e.length;n++)t+=Ua(e[n-1],e[n]);return t>0?Ua(e[0],e[3])/t:0}const Oo=.86,Hb=.68;function Gb(i,e){const t=Na(i["middle-finger-phalanx-proximal"],i.wrist),n=Na(i["index-finger-phalanx-proximal"],i["pinky-finger-phalanx-proximal"]),s=tu(Fb(n,t));return e==="right"?s:{x:-s.x,y:-s.y,z:-s.z}}function fp(i,e){const t={pose:null,straight:[],thumbStraight:0,thumbTipIndexTip:0,thumbDirY:0,palmUp:0};if(!Ob(i))return t;const n=dp.map(f=>Bb(i,f)),s=kb(i),r=Ua(i["thumb-tip"],i["index-finger-tip"]),a=tu(Na(i["thumb-tip"],i["thumb-phalanx-proximal"])).y,o=Gb(i,e).y,l={pose:null,straight:n,thumbStraight:s,thumbTipIndexTip:r,thumbDirY:a,palmUp:o},c=n.every(f=>f<Hb),u=n[1]>Oo&&n[2]>Oo&&n[3]>Oo,d=n[0]>Oo&&u,h=r<Ub;return c&&s>.85&&!h?(a>.7?l.pose="thumbsUp":a<-.7&&(l.pose="thumbsDown"),l):h&&u&&n[0]<.9?(l.pose="ok",l):h?(l.pose="pinch",l):(e==="left"&&d&&o>.7&&Math.abs(tu(Na(i["middle-finger-tip"],i.wrist)).y)<.6&&(l.pose="palmUp"),l)}function zb(i,e){return fp(i,e).pose}function Vb(i,e){return i==="thumbsUp"||i==="thumbsDown"?e==="decision1"||e==="decision2":i==="ok"?e==="betting":!0}class Wb{constructor(){we(this,"enabled",!0);we(this,"cooldownUntil",-1/0);we(this,"lastFired",null);we(this,"firedCount",0);we(this,"hands",{left:{cand:null,since:0,fired:!1,pinchLatched:!1,touching:!1,lastSeen:-1/0},right:{cand:null,since:0,fired:!1,pinchLatched:!1,touching:!1,lastSeen:-1/0}})}reset(){for(const e of["left","right"])this.hands[e]={cand:null,since:0,fired:!1,pinchLatched:!1,touching:!1,lastSeen:-1/0};this.cooldownUntil=-1/0}notePinchSelect(e){this.hands[e].pinchLatched=!0}update(e,t,n,s){const r=this.hands[e];if(n-r.lastSeen>250&&(r.cand=null,r.fired=!1,r.pinchLatched=!1,r.touching=!1),r.lastSeen=n,!t)return r.cand=null,r.fired=!1,r.pinchLatched=!1,r.touching=!1,null;const a=zb(t,e),o=a==="ok"||a==="pinch";o||(r.pinchLatched=!1),r.touching=o;const l=a==="thumbsUp"||a==="thumbsDown"||a==="palmUp"||a==="ok"?a:null;return l?(l!==r.cand&&(r.cand=l,r.since=n,r.fired=!1),!this.enabled||r.fired||l==="ok"&&r.pinchLatched?null:Vb(l,s)?n-r.since<Ib[l]||n<this.cooldownUntil?null:(r.fired=!0,this.cooldownUntil=n+Nb,this.firedCount++,this.lastFired={gesture:l,hand:e,at:n},this.lastFired):(r.since=n,null)):(r.cand=null,r.fired=!1,null)}debug(){const e=t=>({cand:this.hands[t].cand,fired:this.hands[t].fired,pinchLatched:this.hands[t].pinchLatched});return{enabled:this.enabled,cooldownUntil:this.cooldownUntil,firedCount:this.firedCount,lastFired:this.lastFired,left:e("left"),right:e("right")}}}function Xb(i,e){const t=Math.cos(e),n=Math.sin(e);return{x:i.x,y:i.y*t-i.z*n,z:i.y*n+i.z*t}}function qb(i,e){const t=Math.cos(e),n=Math.sin(e);return{x:i.x*t-i.y*n,y:i.x*n+i.y*t,z:i.z}}function Kb(i,e,t,n){const s=[{x:i,y:e-.03,z:0}];let r={x:i,y:e,z:0};s.push(r);const a=[n*1.35,n*1.75,n*1.6];let o=0;for(let l=0;l<3;l++)o+=a[l],r={x:i,y:r.y+t[l]*Math.cos(o),z:r.z-t[l]*Math.sin(o)},s.push(r);return s}function Yb(i,e="right",t={}){const n={};n.wrist={x:0,y:0,z:0};const s=.04,r=.95,a=.42;let o=[s,s,s,s],l="out";switch(i){case"thumbsUp":o=[r,r,r,r],l="up";break;case"thumbsDown":o=[r,r,r,r],l="down";break;case"fist":o=[r,r,r,r],l="relaxed";break;case"relaxed":o=[a,a,a,a],l="relaxed";break;case"point":o=[s,r,r,r],l="relaxed";break;case"ok":o=[.62,s,s,s],l="touch";break;case"pinch":o=[.62,.5,.5,.5],l="touch";break;case"palmUp":case"open":default:o=[s,s,s,s],l="out";break}const c=[-.03,-.01,.012,.032],u=[[.04,.025,.02],[.045,.028,.02],[.04,.026,.019],[.032,.02,.017]];dp.forEach((E,b)=>{const w=Kb(c[b],.07,u[b],o[b]);["-metacarpal","-phalanx-proximal","-phalanx-intermediate","-phalanx-distal","-tip"].forEach((T,_)=>{n[E+T]=w[_]})});const d={x:-.035,y:.02,z:.005};let h,f,g;l==="up"?(h={x:-.045,y:.06,z:.012},f={x:-.045,y:.095,z:.012},g={x:-.045,y:.125,z:.012}):l==="down"?(h={x:-.045,y:-.02,z:.012},f={x:-.045,y:-.055,z:.012},g={x:-.045,y:-.085,z:.012}):l==="touch"?(g={...n["index-finger-tip"]},g.x-=.012,f={x:g.x-.012,y:g.y-.026,z:g.z+.004},h={x:-.05,y:.045,z:.012}):l==="relaxed"?(h={x:-.055,y:.045,z:.012},f={x:-.048,y:.07,z:0},g={x:-.035,y:.085,z:-.012}):(h={x:-.06,y:.045,z:.005},f={x:-.08,y:.065,z:.005},g={x:-.098,y:.085,z:.005}),n["thumb-metacarpal"]=d,n["thumb-phalanx-proximal"]=h,n["thumb-phalanx-distal"]=f,n["thumb-tip"]=g;let v=n;if(i==="palmUp"){v={};for(const E of Object.keys(n))v[E]=Xb(n[E],Math.PI/2)}const m=t.rotZ??0,p=t.offset??{x:e==="left"?-.2:.2,y:1.1,z:-.35},x={};for(const E of Object.keys(v)){let b=v[E];e==="left"&&(b={x:-b.x,y:b.y,z:b.z}),m&&(b=qb(b,m)),x[E]={x:b.x+p.x,y:b.y+p.y,z:b.z+p.z}}return x}function Tr(i,e,t=0,n=0){return i<<12|e<<8|t<<4|n}function Ts(i){if(i.length!==3)throw new Error("need 3 cards");const e=i.map(o=>o.rank).sort((o,l)=>l-o),t=i[0].suit===i[1].suit&&i[1].suit===i[2].suit,n=e[0]===e[1]&&e[1]===e[2];let s=0;e[0]!==e[1]&&e[1]!==e[2]&&(e[0]-e[2]===2?s=e[0]:e[0]===14&&e[1]===3&&e[2]===2&&(s=3));const r=s>0,a=e[0]===e[1]?e[0]:e[1]===e[2]?e[1]:0;if(r&&t)return{category:5,name:"Straight Flush"+(s===3?" (A-2-3)":""),keys:[s],score:Tr(5,s)};if(n)return{category:4,name:"Three of a Kind, "+Zh(e[0]),keys:[e[0]],score:Tr(4,e[0])};if(r)return{category:3,name:"Straight"+(s===3?" (A-2-3)":", "+wn(s)+" high"),keys:[s],score:Tr(3,s)};if(t)return{category:2,name:"Flush, "+wn(e[0])+" high",keys:[e[0],e[1],e[2]],score:Tr(2,e[0],e[1],e[2])};if(a){const o=e[0]===a&&e[1]===a?e[2]:e[0];return{category:1,name:"Pair of "+Zh(a),keys:[a,o],score:Tr(1,a,o)}}return{category:0,name:wn(e[0])+" high",keys:[e[0],e[1],e[2]],score:Tr(0,e[0],e[1],e[2])}}function Zh(i){return i===6?"6s":wn(i)+"s"}function $b(i,e){return i.score-e.score}function pp(i){return i.category>=1||i.keys[0]>=12}const Zb={5:5,4:4,3:1},Jb={5:40,4:30,3:6,2:3,1:1},mp=i=>Zb[i.category]??0,Qb=i=>Jb[i.category]??0;function jb(i,e,t,n,s,r){const a=Ts(i),o=Ts(e),l=pp(o);let c,u=0,d=0,h=0,f=0,g=0,v=0;if(r)c="fold";else if(h=mp(a),f=h*t,s>0&&(g=Qb(a),v=g>0?s*(g+1):0),!l)c="dealer-no-qualify",u=t*2,d=n;else{const x=$b(a,o);x>0?(c="player-wins",u=t*2,d=n*2):x===0?(c="tie",u=t,d=n):c="dealer-wins"}const m=u+d+f+v,p={outcome:c,playerHand:a,dealerHand:o,dealerQualified:l,anteReturned:u,playReturned:d,bonusOdds:h,bonusWon:f,cactusOdds:g,cactusReturned:v,returned:m,text:""};return p.text=eM(p,t,n,s),p}function eM(i,e,t,n){if(i.outcome==="fold")return"folded · ante −"+re(e)+(n>0?" · cactus pair −"+re(n):"");const s=[],r=i.outcome==="dealer-no-qualify"?"dealer does not qualify ("+i.dealerHand.name.toLowerCase()+")":i.outcome==="player-wins"?"you win":i.outcome==="tie"?"tie, push":"dealer wins";return s.push(r),s.push("you: "+i.playerHand.name.toLowerCase()),s.push("dealer: "+i.dealerHand.name.toLowerCase()),i.outcome==="dealer-no-qualify"?s.push("ante +"+re(i.anteReturned)+", play push"):i.outcome==="player-wins"?s.push("ante + play +"+re(i.anteReturned+i.playReturned)):i.outcome==="tie"?s.push("ante + play returned"):s.push("ante + play −"+re(e+t)),i.bonusOdds>0&&s.push("ante bonus "+i.bonusOdds+":1 +"+re(i.bonusWon)),n>0&&s.push(i.cactusOdds>0?"cactus pair "+i.cactusOdds+":1 +"+re(i.cactusReturned):"cactus pair −"+re(n)),s.join(" · ")}class tM{constructor(){we(this,"bankroll",wi);we(this,"unit",25);we(this,"cactusOn",!1);we(this,"phase","betting");we(this,"player",[]);we(this,"dealer",[]);we(this,"ante",0);we(this,"play",0);we(this,"cactus",0);we(this,"folded",!1);we(this,"result",null);we(this,"rigged",null);we(this,"message","pick a chip for your ante and press deal");we(this,"roundStart",wi);we(this,"roundCost",0)}get cactusWager(){return this.cactusOn?this.unit:0}get dealCost(){return this.unit*2+this.cactusWager}get postedCost(){return this.unit+this.cactusWager}get canDeal(){return this.phase==="betting"&&this.bankroll>=this.dealCost}get needsRebuy(){return this.phase!=="decision"&&this.bankroll<5}get canPlay(){return this.phase==="decision"&&this.bankroll>=this.ante}get activeStake(){return this.phase!=="decision"?0:this.ante+this.cactus}get roundNet(){return this.bankroll-this.roundStart}setUnit(e){return this.phase!=="betting"||![5,25,100].includes(e)?!1:(this.unit=e,this.message=this.bettingMessage(),!0)}setCactus(e){return this.phase!=="betting"?!1:(this.cactusOn=e,this.message=this.bettingMessage(),!0)}toggleCactus(){return this.setCactus(!this.cactusOn)}bettingMessage(){return this.needsRebuy?"out of chips: rebuy":this.bankroll<this.dealCost?"not enough chips for a "+re(this.unit)+" ante + play"+(this.cactusOn?" + cactus pair":"")+": lower the ante or reset chips":"ante "+re(this.unit)+(this.cactusOn?" + cactus pair "+re(this.unit):"")+" · press deal"}riggedFrom(e){const t=new Set(e.map(n=>n.rank+n.suit));return[...e,...Nr(Zi().filter(n=>!t.has(n.rank+n.suit)))]}deal(){if(this.phase==="showdown"&&this.nextHand(),this.phase!=="betting")return!1;if(this.bankroll<this.dealCost)return this.message=this.bettingMessage(),!1;this.roundStart=this.bankroll,this.ante=this.unit,this.cactus=this.cactusWager,this.play=0,this.folded=!1,this.result=null,this.roundCost=this.ante+this.cactus,this.bankroll-=this.roundCost;const e=this.rigged?this.riggedFrom(this.rigged):Nr(Zi());return this.rigged=null,this.player=e.slice(0,3),this.dealer=e.slice(3,6),this.phase="decision",this.message="play "+re(this.ante)+" or fold",!0}playBet(){return this.canPlay?(this.play=this.ante,this.bankroll-=this.play,this.showdown(!1),!0):!1}fold(){return this.phase!=="decision"?!1:(this.folded=!0,this.play=0,this.showdown(!0),!0)}showdown(e){this.phase="showdown";const t=jb(this.player,this.dealer,this.ante,this.play,this.cactus,e);this.result=t,this.bankroll+=t.returned;const n=this.roundNet;this.message=t.text+" · net "+(n>=0?"+":"−")+re(Math.abs(n))}abandonRefund(){return this.phase==="decision"?this.ante+this.cactus:0}nextHand(){return this.phase!=="showdown"?!1:(this.resetRound(),!0)}resetRound(){this.phase="betting",this.player=[],this.dealer=[],this.ante=0,this.play=0,this.cactus=0,this.folded=!1,this.result=null,this.message=this.bettingMessage()}rebuy(e=wi){this.bankroll=e,this.phase==="showdown"&&this.nextHand(),this.message=this.bettingMessage()}snapshot(){const e=t=>ii(t.rank)+t.suit;return{mode:"desert-3card",bankroll:this.bankroll,unit:this.unit,phase:this.phase,cactusOn:this.cactusOn,ante:this.ante,play:this.play,cactus:this.cactus,folded:this.folded,player:this.player.map(e),dealer:this.dealer.map(e),playerHand:this.player.length===3?Ts(this.player).name:null,dealerHand:this.dealer.length===3?Ts(this.dealer).name:null,result:this.result?{...this.result}:null,message:this.message,needsRebuy:this.needsRebuy,canDeal:this.canDeal,canPlay:this.canPlay,dealCost:this.dealCost,postedCost:this.postedCost,activeStake:this.activeStake,roundNet:this.phase==="showdown"?this.roundNet:0}}}const Jh=1e-9,Qh=i=>i.rank+i.suit;function nM(i,e=[],t=1){if(i.length!==3)throw new Error("need 3 player cards");const n=typeof performance<"u"?performance.now():Date.now(),s=Ts(i),r=mp(s),a=new Set([...i,...e].map(Qh)),o=Zi().filter(p=>!a.has(Qh(p))),l=o.length;let c=0,u=0;for(let p=0;p<l;p++)for(let x=p+1;x<l;x++)for(let E=x+1;E<l;E++){const b=Ts([o[p],o[x],o[E]]);let w;if(!pp(b))w=1;else{const T=s.score-b.score;w=T>0?2:T===0?0:-2}c+=w+r,u++}const d=c/u,h=-1,f=Math.abs(d-h)<Jh,g=d>h+Jh?"play":"fold",v=typeof performance<"u"?performance.now():Date.now(),m=Math.abs(d-h);return{playEV:d,foldEV:h,optimal:g,tie:f,edgeUnits:m,edgeDollars:m*t,hands:u,ms:v-n,reason:iM(s.name,g,f),playerHand:s.name}}function iM(i,e,t){return t?i+" — break-even, either choice is fine":e==="play"?i+" — Q-6-4 or better, play":i+" — worse than Q-6-4, fold"}function bi(i,e){let t=i;for(let n=0;n<5;n++)t=t*16+(e[n]??0);return t}const Rn=i=>i===6?"6s":wn(i)+"s";function nu(i){for(let t=14;t>=6;t--){const n=31<<t-4;if((i&n)===n)return t}const e=16444;return(i&e)===e?5:0}function sM(i){let e=0;for(const t of i)e|=1<<t;return nu(e)}function jh(i){if(i.length!==5)throw new Error("need 5 cards");const e=i.map(o=>o.rank).sort((o,l)=>l-o),t=i.every(o=>o.suit===i[0].suit),n=new Map;for(const o of e)n.set(o,(n.get(o)??0)+1);const s=[...n.entries()].sort((o,l)=>l[1]-o[1]||l[0]-o[0]),r=n.size===5?sM(new Set(e)):0,a=(o,l,c)=>({category:o,name:c,keys:l,score:bi(o,l),cards:[...i]});return t&&r?r===14?a(9,[14],"Royal Flush"):a(8,[r],"Straight Flush, "+wn(r)+" high"+(r===5?" (A-5)":"")):s[0][1]===4?a(7,[s[0][0],s[1][0]],"Four of a Kind, "+Rn(s[0][0])):s[0][1]===3&&s[1][1]===2?a(6,[s[0][0],s[1][0]],"Full House, "+Rn(s[0][0])+" over "+Rn(s[1][0])):t?a(5,e,"Flush, "+wn(e[0])+" high"):r?a(4,[r],"Straight, "+wn(r)+" high"+(r===5?" (A-5)":"")):s[0][1]===3?a(3,[s[0][0],s[1][0],s[2][0]],"Three of a Kind, "+Rn(s[0][0])):s[0][1]===2&&s[1][1]===2?a(2,[s[0][0],s[1][0],s[2][0]],"Two Pair, "+Rn(s[0][0])+" and "+Rn(s[1][0])):s[0][1]===2?a(1,[s[0][0],s[1][0],s[2][0],s[3][0]],"Pair of "+Rn(s[0][0])):a(0,e,wn(e[0])+" high")}const Bo=new Int8Array(15),ko=new Int32Array(4),Hc=new Int8Array(4),rM={S:0,H:1,D:2,C:3};function aM(i){Bo.fill(0),ko.fill(0),Hc.fill(0);let e=0;for(let u=0;u<i.length;u++){const d=i[u],h=rM[d.suit];Bo[d.rank]++,ko[h]|=1<<d.rank,Hc[h]++,e|=1<<d.rank}let t=-1;for(let u=0;u<4;u++)Hc[u]>=5&&(t=u);if(t>=0){const u=nu(ko[t]);if(u)return bi(u===14?9:8,[u])}let n=0,s=0,r=0,a=0,o=0;for(let u=14;u>=2;u--){const d=Bo[u];d===4?n||(n=u):d===3?s?r||(r=u):s=u:d===2&&(a?o||(o=u):a=u)}const l=(u,d)=>{const h=[];for(let f=14;f>=2&&h.length<d;f--)Bo[f]>0&&!u.includes(f)&&h.push(f);return h};if(n)return bi(7,[n,l([n],1)[0]]);if(s&&(r||a))return bi(6,[s,Math.max(r,a)]);if(t>=0){const u=[];for(let d=14;d>=2&&u.length<5;d--)ko[t]&1<<d&&u.push(d);return bi(5,u)}const c=nu(e);return c?bi(4,[c]):s?bi(3,[s,...l([s],2)]):a&&o?bi(2,[a,o,l([a,o],1)[0]]):a?bi(1,[a,...l([a],3)]):bi(0,l([],5))}function oM(i,e){switch(i){case 9:return"Royal Flush";case 8:return"Straight Flush, "+wn(e[0])+" high"+(e[0]===5?" (A-5)":"");case 7:return"Four of a Kind, "+Rn(e[0]);case 6:return"Full House, "+Rn(e[0])+" over "+Rn(e[1]);case 5:return"Flush, "+wn(e[0])+" high";case 4:return"Straight, "+wn(e[0])+" high"+(e[0]===5?" (A-5)":"");case 3:return"Three of a Kind, "+Rn(e[0]);case 2:return"Two Pair, "+Rn(e[0])+" and "+Rn(e[1]);case 1:return"Pair of "+Rn(e[0]);default:return wn(e[0])+" high"}}function Ji(i){if(i.length===5)return jh(i);if(i.length<5||i.length>7)throw new Error("need 5 to 7 cards");const e=aM(i);let t=[];const n=i.length;e:for(let o=0;o<n;o++)for(let l=o+1;l<n;l++)for(let c=l+1;c<n;c++)for(let u=c+1;u<n;u++)for(let d=u+1;d<n;d++){const h=[i[o],i[l],i[c],i[u],i[d]];if(jh(h).score===e){t=h;break e}}const s=Math.floor(e/1048576),r=[];let a=e%1048576;for(let o=0;o<5;o++)r.unshift(a%16),a=Math.floor(a/16);for(;r.length>1&&r[r.length-1]===0;)r.pop();return{category:s,name:oM(s,r),keys:r,score:e,cards:t}}function gp(i,e){return i.score-e.score}const _p=i=>i.category>=1;function xp(i){switch(i.category){case 9:return 500;case 8:return 50;case 7:return 10;case 6:return 3;case 5:return 1.5;case 4:return 1;default:return 0}}function lM(i){switch(i.category){case 9:return 50;case 8:return 40;case 7:return 30;case 6:return 8;case 5:return 6;case 4:return 5;case 3:return 3;default:return 0}}function cM(i,e,t,n,s,r,a,o){const l=Ji([...i,...t]),c=Ji([...e,...t]),u=_p(c);let d,h=0,f=0,g=0,v=0,m=0,p=0;if(a>0&&(m=lM(l),p=m>0?a*(m+1):0),o)d="fold";else{const b=gp(l,c);b>0?(d="player-wins",h=u?n*2:n,g=r*2,v=xp(l),f=v>0?s*(v+1):s):b===0?(d="tie",h=n,f=s,g=r):(d="dealer-wins",h=u?0:n)}const x=h+f+g+p,E={outcome:d,playerHand:l,dealerHand:c,dealerQualified:u,anteReturned:h,blindReturned:f,playReturned:g,blindOdds:v,tripsOdds:m,tripsReturned:p,returned:x,text:""};return E.text=dM(E,n,s,r,a),E}const uM=i=>i===1.5?"3:2":i+":1";function dM(i,e,t,n,s){const r=[];return i.outcome==="fold"?r.push("folded · ante + blind −"+re(e+t)):(r.push(i.outcome==="player-wins"?"you win":i.outcome==="tie"?"tie, push":"dealer wins"),i.dealerQualified||r.push("dealer does not qualify ("+i.dealerHand.name.toLowerCase()+"), ante push"),r.push("you: "+i.playerHand.name.toLowerCase()),r.push("dealer: "+i.dealerHand.name.toLowerCase()),i.outcome==="player-wins"&&r.push(i.blindOdds>0?"blind "+uM(i.blindOdds):"blind push")),s>0&&r.push(i.tripsOdds>0?"mesa trips "+i.tripsOdds+":1 +"+re(i.tripsReturned):"mesa trips −"+re(s)),r.join(" · ")}class hM{constructor(){we(this,"bankroll",wi);we(this,"unit",25);we(this,"tripsOn",!1);we(this,"phase","betting");we(this,"player",[]);we(this,"dealer",[]);we(this,"board",[]);we(this,"revealed",0);we(this,"ante",0);we(this,"blind",0);we(this,"play",0);we(this,"playMult",0);we(this,"trips",0);we(this,"folded",!1);we(this,"result",null);we(this,"rigged",null);we(this,"message","pick a chip and press deal");we(this,"roundStart",wi)}get tripsWager(){return this.tripsOn?this.unit:0}get postedCost(){return this.unit*2+this.tripsWager}get dealCost(){return this.postedCost+this.unit*4}get canDeal(){return this.phase==="betting"&&this.bankroll>=this.dealCost}get needsRebuy(){return(this.phase==="betting"||this.phase==="showdown")&&this.bankroll<5}get deciding(){return this.phase==="preflop"||this.phase==="flop"||this.phase==="river"}get roundNet(){return this.bankroll-this.roundStart}get inPlay(){return this.ante+this.blind+this.play+this.trips}betOptions(){return this.phase==="preflop"?[4,3]:this.phase==="flop"?[2]:this.phase==="river"?[1]:[]}canBet(e){return this.betOptions().includes(e)&&this.bankroll>=this.ante*e}setUnit(e){return this.phase!=="betting"||![5,25,100].includes(e)?!1:(this.unit=e,this.message=this.bettingMessage(),!0)}setTrips(e){return this.phase!=="betting"?!1:(this.tripsOn=e,this.message=this.bettingMessage(),!0)}toggleTrips(){return this.setTrips(!this.tripsOn)}bettingMessage(){return this.needsRebuy?"out of chips: rebuy":this.bankroll<this.dealCost?"not enough chips for ante + blind + 4× play"+(this.tripsOn?" + mesa trips":"")+": lower the chip or reset chips":"ante "+re(this.unit)+" + blind "+re(this.unit)+(this.tripsOn?" + mesa trips "+re(this.unit):"")+" · press deal"}riggedFrom(e){const t=new Set(e.map(n=>n.rank+n.suit));return[...e,...Nr(Zi().filter(n=>!t.has(n.rank+n.suit)))]}deal(){if(this.phase==="showdown"&&this.nextHand(),this.phase!=="betting")return!1;if(this.bankroll<this.dealCost)return this.message=this.bettingMessage(),!1;this.roundStart=this.bankroll,this.ante=this.unit,this.blind=this.unit,this.trips=this.tripsWager,this.play=0,this.playMult=0,this.folded=!1,this.result=null,this.bankroll-=this.ante+this.blind+this.trips;const e=this.rigged?this.riggedFrom(this.rigged):Nr(Zi());return this.rigged=null,this.player=e.slice(0,2),this.dealer=e.slice(2,4),this.board=e.slice(4,9),this.revealed=0,this.phase="preflop",this.message="preflop: bet 4×, bet 3× or check",!0}bet(e){return this.canBet(e)?(this.playMult=e,this.play=this.ante*e,this.bankroll-=this.play,this.revealed=5,this.showdown(!1),!0):!1}check(){return this.phase==="preflop"?(this.revealed=3,this.phase="flop",this.message="flop: bet 2× or check",!0):this.phase==="flop"?(this.revealed=5,this.phase="river",this.message="river: bet 1× or fold",!0):!1}fold(){return this.phase!=="river"?!1:(this.folded=!0,this.play=0,this.showdown(!0),!0)}showdown(e){this.phase="showdown",this.revealed=5;const t=cM(this.player,this.dealer,this.board,this.ante,this.blind,this.play,this.trips,e);this.result=t,this.bankroll+=t.returned;const n=this.roundNet;this.message=t.text+" · net "+(n>=0?"+":"−")+re(Math.abs(n))}abandonRefund(){return this.deciding?this.ante+this.blind+this.trips:0}nextHand(){return this.phase!=="showdown"?!1:(this.resetRound(),!0)}resetRound(){this.phase="betting",this.player=[],this.dealer=[],this.board=[],this.revealed=0,this.ante=0,this.blind=0,this.play=0,this.playMult=0,this.trips=0,this.folded=!1,this.result=null,this.message=this.bettingMessage()}rebuy(e=wi){this.bankroll=e,this.phase==="showdown"&&this.nextHand(),this.message=this.bettingMessage()}snapshot(){const e=n=>ii(n.rank)+n.suit,t=this.phase==="showdown";return{mode:"desert-holdem",bankroll:this.bankroll,unit:this.unit,phase:this.phase,tripsOn:this.tripsOn,ante:this.ante,blind:this.blind,play:this.play,playMult:this.playMult,trips:this.trips,folded:this.folded,player:this.player.map(e),dealer:this.dealer.map(e),board:this.board.map(e),revealed:this.revealed,playerHand:t?Ji([...this.player,...this.board]).name:null,dealerHand:t?Ji([...this.dealer,...this.board]).name:null,result:this.result?{...this.result,playerHand:{...this.result.playerHand,cards:this.result.playerHand.cards.map(e)},dealerHand:{...this.result.dealerHand,cards:this.result.dealerHand.cards.map(e)}}:null,message:this.message,needsRebuy:this.needsRebuy,canDeal:this.canDeal,dealCost:this.dealCost,postedCost:this.postedCost,betOptions:this.betOptions(),roundNet:t?this.roundNet:0}}}const ef=1e-9,tf=i=>i.rank+i.suit,fM={S:"♠",H:"♥",D:"♦",C:"♣"},ul=i=>ii(i.rank)+fM[i.suit];function pM(i,e){const t=Math.max(i.rank,e.rank),n=Math.min(i.rank,e.rank),s=i.suit===e.suit,r=ul(i)+" "+ul(e);return t===n?t>=3?{bet:!0,why:r+" — pair of "+ii(t)+"s, bet 4×"}:{bet:!1,why:r+" — small pair, check"}:t===14?{bet:!0,why:r+" — any ace bets 4×"}:t===13?s?{bet:!0,why:r+" — suited king (K-2s or better), bet 4×"}:n>=5?{bet:!0,why:r+" — king with a 5 or better, bet 4×"}:{bet:!1,why:r+" — offsuit king below K-5, check"}:t===12?s?n>=6?{bet:!0,why:r+" — suited queen, Q-6s or better, bet 4×"}:{bet:!1,why:r+" — suited queen below Q-6s, check"}:n>=8?{bet:!0,why:r+" — queen with an 8 or better, bet 4×"}:{bet:!1,why:r+" — offsuit queen below Q-8, check"}:t===11?s?n>=8?{bet:!0,why:r+" — suited jack, J-8s or better, bet 4×"}:{bet:!1,why:r+" — suited jack below J-8s, check"}:n===10?{bet:!0,why:r+" — J-10 offsuit, bet 4×"}:{bet:!1,why:r+" — offsuit jack, only J-10 bets, check"}:{bet:!1,why:r+" — no ace, king, queen or jack, check"}}function mM(i,e){const t=[...i,...e],n=Ji(t);if(n.category>=2)return{bet:!0,why:n.name.toLowerCase()+" on the flop, bet 2×"};const s=i.map(r=>r.rank);if(s[0]===s[1]&&s[0]>=3)return{bet:!0,why:"pocket pair of "+ii(s[0])+"s, bet 2×"};for(const r of i)if(r.rank>=3&&e.some(a=>a.rank===r.rank))return{bet:!0,why:"hidden pair of "+ii(r.rank)+"s with your "+ul(r)+", bet 2×"};for(const r of["S","H","D","C"])if(t.filter(o=>o.suit===r).length===4&&i.some(o=>o.suit===r&&o.rank>=10))return{bet:!0,why:"4 to a flush with your "+i.filter(o=>o.suit===r).map(ul).join(" ")+", bet 2×"};return s[0]===s[1]?{bet:!1,why:"pocket 2s only, check"}:{bet:!1,why:n.name.toLowerCase()+", no hidden pair or flush draw, check"}}function gM(i,e){const t=_p(e),n=gp(i,e);if(n>0){const s=xp(i);return(t?1:0)+1+s}return n===0?0:(t?-1:0)-1-1}function _M(i,e,t=1){const n=typeof performance<"u"?performance.now():Date.now(),s=Ji([...i,...e]),r=new Set([...i,...e].map(tf)),a=Zi().filter(p=>!r.has(tf(p)));let o=0,l=0;for(let p=0;p<a.length;p++)for(let x=p+1;x<a.length;x++)o+=gM(s,Ji([a[p],a[x],...e])),l++;const c=o/l,u=-2,d=Math.abs(c-u)<ef,h=c>u+ef?"bet1":"fold",f=typeof performance<"u"?performance.now():Date.now(),g=Math.abs(c-u),v=p=>(p>=0?"+":"−")+Math.abs(p).toFixed(2),m=d?s.name.toLowerCase()+" — break-even, either choice":h==="bet1"?s.name.toLowerCase()+" — bet 1× EV "+v(c)+" beats fold −2.00":s.name.toLowerCase()+" — bet 1× EV "+v(c)+" is worse than fold −2.00";return{street:"river",optimal:h,tie:d,betEV:c,foldEV:u,edgeUnits:g,edgeDollars:g*t,hands:l,ms:f-n,reason:m}}function xM(i,e,t,n=1){if(e.length!==2)throw new Error("need 2 hole cards");if(i==="river")return _M(e,t.slice(0,5),n);const s=typeof performance<"u"?performance.now():Date.now(),r=i==="preflop"?pM(e[0],e[1]):mM(e,t.slice(0,3)),a=i==="preflop"?r.bet?"bet4":"check":r.bet?"bet2":"check",o=typeof performance<"u"?performance.now():Date.now();return{street:i,optimal:a,tie:!1,betEV:null,foldEV:null,edgeUnits:0,edgeDollars:0,hands:0,ms:o-s,reason:r.why}}const vM=i=>({bet4:"BET 4×",bet3:"BET 3×",check:"CHECK",bet2:"BET 2×",bet1:"BET 1×",fold:"FOLD"})[i],Ou="mnp-game-mode-v1",SM="hold-pull",dl=[{id:"hold-pull",name:"Hold & Pull",short:"HOLD & PULL",ready:!0},{id:"desert-3card",name:"Desert 3-Card",short:"DESERT 3-CARD",ready:!0},{id:"desert-holdem",name:"Desert Hold'em",short:"DESERT HOLD'EM",ready:!0},{id:"desert-5stud",name:"Desert 5-Card Stud",short:"5-CARD STUD",ready:!1},{id:"jacks-or-better",name:"Jacks or Better",short:"JACKS OR BETTER",ready:!1}],yM=()=>dl.filter(i=>i.ready),bM=i=>dl.find(e=>e.id===i)??dl[0];function nf(i){const e=dl.find(t=>t.id===i&&t.ready);return e?e.id:SM}const hl={active:!0,tier:"default",brandName:"Mesa Nights Poker"},Bu="https://poker.mesanights.vip",MM=/^[a-z0-9-]{1,64}$/,TM=/^#[0-9a-fA-F]{6}$/;function iu(i){if(typeof i!="string")return null;const e=i.trim();return MM.test(e)?e:null}function EM(i,e){try{const n=new URLSearchParams(i).get("table");if(n!==null)return iu(n)}catch{}const t=/(?:^|\/)t\/([^/?#]+)\/?$/.exec(e||"");if(!t)return null;try{return iu(decodeURIComponent(t[1]))}catch{return null}}function wM(i){return typeof i=="string"&&TM.test(i.trim())?i.trim().toLowerCase():void 0}function Ko(i){if(typeof i!="string")return;const e=i.trim();if(!(!/^https:\/\//i.test(e)||e.length>2048))try{const t=new URL(e);return t.protocol!=="https:"||t.username||t.password?void 0:t.href}catch{return}}const Gc=(i,e)=>typeof i!="string"?void 0:i.replace(/[\u0000-\u001f\u007f]/g,"").trim().slice(0,e)||void 0;function AM(i,e){if(!i||typeof i!="object"||Array.isArray(i))return{...hl,slug:e};const t=i,n={active:t.active!==!1};if(e)n.slug=e;else{const d=iu(t.slug);d&&(n.slug=d)}(t.tier==="default"||t.tier==="party"||t.tier==="whitelabel")&&(n.tier=t.tier);const s=Gc(t.brandName,60);s&&(n.brandName=s);const r=wM(t.feltColor);r&&(n.feltColor=r);const a=Ko(t.feltLogoUrl);a&&(n.feltLogoUrl=a);const o=Ko(t.cardBackUrl);o&&(n.cardBackUrl=o);const l=Gc(t.ctaLabel,40);l&&(n.ctaLabel=l);const c=Ko(t.ctaUrl);c&&(n.ctaUrl=c);const u=Gc(t.paytablePreset,40);if(u&&(n.paytablePreset=u),typeof t.allowEmbed=="boolean"&&(n.allowEmbed=t.allowEmbed),Array.isArray(t.allowedModes)){const d=t.allowedModes.filter(h=>typeof h=="string").map(h=>h.trim()).slice(0,16);d.length&&(n.allowedModes=d)}return n}function RM(i,e){if(!e||!e.length)return i;const t=i.filter(n=>e.includes(n.id));return t.length?t:i}function CM(i,e){return i.replace(/\/+$/,"")+"/tables/"+encodeURIComponent(e)+"/config.json"}async function LM(i,e=Bu,t=3e3,n=fetch){const s=new AbortController,r=setTimeout(()=>s.abort(),t);try{const a=await n(CM(e,i),{cache:"no-store",signal:s.signal,credentials:"omit"});return a.ok?AM(await a.json(),i):{...hl}}catch{return{...hl}}finally{clearTimeout(r)}}async function PM(i=location,e){const t=EM(i.search,i.pathname);return t?LM(t,e||Bu):{...hl}}function sf(i,e=6e3){const t=Ko(i);return!t||typeof Image>"u"?Promise.resolve(null):new Promise(n=>{const s=new Image;s.crossOrigin="anonymous";const r=o=>{clearTimeout(a),n(o)},a=setTimeout(()=>r(null),e);s.onload=()=>r(s),s.onerror=()=>r(null),s.src=t})}const DM={BASE_URL:"/mesa-nights-poker/",DEV:!1,MODE:"production",PROD:!0,SSR:!1},Ho="mnp-license-v1",IM=i=>{try{const e=DM?.[i];return typeof e=="string"?e.trim():""}catch{return""}},vp=()=>IM("VITE_LICENSE_PUBLIC_KEY"),Sp=()=>vp()!=="";function Yo(i){const e=i.replace(/-/g,"+").replace(/_/g,"/").replace(/\s+/g,""),t=e+"=".repeat((4-e.length%4)%4),n=atob(t),s=new Uint8Array(n.length);for(let r=0;r<n.length;r++)s[r]=n.charCodeAt(r);return s}async function Er(i,e){try{return{key:await i(),alg:e}}catch{return null}}async function NM(i){const e=i.trim();if(!e)return null;if(e.startsWith("{")){try{const s=JSON.parse(e);if(s.kty==="OKP")return Er(()=>crypto.subtle.importKey("jwk",{kty:"OKP",crv:"Ed25519",x:s.x,ext:!0},{name:"Ed25519"},!1,["verify"]),"EdDSA");if(s.kty==="EC")return Er(()=>crypto.subtle.importKey("jwk",{kty:"EC",crv:"P-256",x:s.x,y:s.y,ext:!0},{name:"ECDSA",namedCurve:"P-256"},!1,["verify"]),"ES256")}catch{}return null}let t;try{t=Yo(e.replace(/-----[^-]+-----/g,""))}catch{return null}const n=t;if(t.length===32){const s=await Er(()=>crypto.subtle.importKey("raw",n,{name:"Ed25519"},!1,["verify"]),"EdDSA");if(s)return s}if(t.length===65&&t[0]===4){const s=await Er(()=>crypto.subtle.importKey("raw",n,{name:"ECDSA",namedCurve:"P-256"},!1,["verify"]),"ES256");if(s)return s}return await Er(()=>crypto.subtle.importKey("spki",n,{name:"Ed25519"},!1,["verify"]),"EdDSA")??await Er(()=>crypto.subtle.importKey("spki",n,{name:"ECDSA",namedCurve:"P-256"},!1,["verify"]),"ES256")}async function zc(i,e=vp(),t=Date.now()){if(typeof i!="string"||!i||i.length>4096)return{ok:!1,reason:"malformed"};const n=i.split(".");if(n.length!==3)return{ok:!1,reason:"malformed"};const[s,r,a]=n;let o,l,c;try{const f=new TextDecoder;o=JSON.parse(f.decode(Yo(s))),l=JSON.parse(f.decode(Yo(r))),c=Yo(a)}catch{return{ok:!1,reason:"malformed"}}if(!o||typeof o!="object"||o.alg!=="EdDSA"&&o.alg!=="ES256")return{ok:!1,reason:"bad_header"};if(!l||typeof l!="object")return{ok:!1,reason:"bad_claims"};const u=await NM(e);if(!u)return{ok:!1,reason:"no_public_key"};if(u.alg!==o.alg)return{ok:!1,reason:"alg_mismatch"};const d=new TextEncoder().encode(s+"."+r);let h=!1;try{const f=o.alg==="EdDSA"?{name:"Ed25519"}:{name:"ECDSA",hash:"SHA-256"};h=await crypto.subtle.verify(f,u.key,c,d)}catch{h=!1}return h?l.exp!==void 0&&(typeof l.exp!="number"||l.exp*1e3<=t)?{ok:!1,reason:"expired"}:typeof l.nbf=="number"&&l.nbf*1e3>t+6e4?{ok:!1,reason:"not_yet_valid"}:l.pro===!0||l.tier==="pro"?{ok:!0,claims:l}:{ok:!1,reason:"not_pro"}:{ok:!1,reason:"bad_signature"}}const rf=i=>{try{return localStorage.getItem(i)}catch{return null}},UM=(i,e)=>{try{localStorage.setItem(i,e)}catch{}},FM=i=>{try{localStorage.removeItem(i)}catch{}};async function OM(i=location,e=history){const t=new URL(i.href),n=t.searchParams.get("license");if(n!==null){t.searchParams.delete("license");try{e.replaceState(e.state,"",t.pathname+t.search+t.hash)}catch{}}if(!Sp())return{licensed:!1,reason:"not_enforced"};if(n){const a=await zc(n);if(a.ok)return UM(Ho,n),{licensed:!0};const o=rf(Ho);return o&&(await zc(o)).ok?{licensed:!0}:{licensed:!1,reason:a.reason}}const s=rf(Ho);if(!s)return{licensed:!1,reason:"none"};const r=await zc(s);return!r.ok&&r.reason!=="no_public_key"&&FM(Ho),{licensed:r.ok,reason:r.reason}}const af=1e-9,of=i=>i.rank+i.suit,yp=i=>{const e=Uu(i).odds;return e>0?e:-1};function bp(i){const e=new Set(i.map(of));return Zi().filter(t=>!e.has(of(t)))}function Mp(i,e,t,n,s){const r=e/t,a=Math.abs(r)<af,o=r>af?"hold":"pull";return{bet:i,holdEV:r,pullEV:0,optimal:o,tie:a,edgeUnits:Math.abs(r),edgeDollars:Math.abs(r)*n,boards:t,reason:s(o,a)}}function Tp(i){const e=new Map;for(const s of i)e.set(s.rank,(e.get(s.rank)??0)+1);const t=[...e.entries()].filter(([,s])=>s===2).map(([s])=>s),n=Math.max(...e.values());return{counts:e,pairRank:t.length?Math.max(...t):0,trips:n===3,quads:n===4,twoPair:t.length===2,flush:i.length>=4&&i.every(s=>s.suit===i[0].suit),suited3:i.length===3&&i.every(s=>s.suit===i[0].suit)}}const ba=i=>i===6?"6s":wn(i)+"s",ku=[];for(let i=1;i<=10;i++)ku.push([0,1,2,3,4].map(e=>i+e===1?14:i+e));function lf(i){const e=[...new Set(i)];return e.length!==i.length?[]:ku.filter(t=>e.every(n=>t.includes(n)))}const BM=i=>i[0]===10;function kM(i){const e=i.map(n=>n.rank);if(new Set(e).size!==4)return{kind:null,outs:[]};const t=new Set;for(const n of ku){const s=n.filter(r=>!e.includes(r));s.length===1&&t.add(s[0])}return t.size?{kind:t.size>=2?"outside":"inside",outs:[...t]}:{kind:null,outs:[]}}const Ma=i=>i.filter(e=>e.rank>=10).length;function HM(i,e=[],t=1){if(i.length!==3)throw new Error("need 3 player cards");const n=bp([...i,...e]);let s=0,r=0;for(let a=0;a<n.length;a++)for(let o=a+1;o<n.length;o++)s+=yp([i[0],i[1],i[2],n[a],n[o]]),r++;return Mp(1,s,r,t,(a,o)=>GM(i,a,o))}function GM(i,e,t){const n=Tp(i),s=t?" — break-even, either choice is fine":e==="hold"?" — positive EV hold":" — negative EV, pull bet 1";if(n.trips)return"Made paying hand (Three "+ba(i[0].rank)+") — always hold";if(n.pairRank>=10)return"Made paying hand (Pair of "+ba(n.pairRank)+") — always hold";if(n.pairRank>0)return"Pair of "+ba(n.pairRank)+" does not pay by itself"+s;if(n.suited3){const r=lf(i.map(a=>a.rank));if(r.some(BM))return"3-card Royal Flush draw"+s;if(r.length){const a=zM(i);return"3-card Straight Flush draw ("+(a===0?"no gap":a===1?"1 gap":a+" gaps")+", "+Ma(i)+" high card"+(Ma(i)===1?"":"s")+")"+s}return"3 suited cards, no straight-flush draw"+s}return lf(i.map(r=>r.rank)).length?"3-card straight (not suited)"+s:(e==="hold"&&!t?"Positive EV hold":"No paying hand or straight-flush draw")+(t?" — break-even, either choice is fine":e==="hold"?"":" — pulling saves EV")}function zM(i){const e=i.map(s=>s.rank),t=[e,e.map(s=>s===14?1:s)];let n=9;for(const s of t){const r=[...new Set(s)];if(r.length!==3)continue;const a=Math.max(...r)-Math.min(...r)+1;a<=5&&(n=Math.min(n,a-3))}return n===9?2:n}function VM(i,e,t=[],n=1){if(i.length!==3)throw new Error("need 3 player cards");const s=[...i,e],r=bp([...s,...t]);let a=0;for(const o of r)a+=yp([...s,o]);return Mp(2,a,r.length,n,(o,l)=>WM(s,o,l))}function WM(i,e,t){const n=Tp(i),s=" — break-even (holding and pulling have the same EV)",r=t?s:e==="hold"?" — positive EV hold":" — negative EV, pull bet 2";if(n.quads)return"Made paying hand (Four of a Kind) — always hold";if(n.trips&&n.pairRank)return"Made paying hand (Full House) — always hold";if(n.trips)return"Made paying hand (Three of a Kind) — always hold";if(n.twoPair)return"Made paying hand (Two Pair) — always hold";if(n.pairRank>=10)return"Made paying hand (Pair of "+ba(n.pairRank)+") — always hold";const a=kM(i);return n.flush?"4-card Flush draw"+r:a.kind==="outside"?"4-card Outside Straight draw"+r:a.kind==="inside"?"4-card Inside Straight ("+Ma(i)+" high card"+(Ma(i)===1?"":"s")+")"+r:Ma(i)===4?"4 high cards (10+)"+r:n.pairRank>0?"Pair of "+ba(n.pairRank)+" does not pay by itself"+r:(e==="hold"&&!t?"Positive EV hold":"No paying hand or 4-card draw")+(t?s:e==="hold"?"":" — pulling saves EV")}const Ai=i=>ii(i.rank)+i.suit;function XM(i,e,t){const n=i.tie||e===i.optimal,s=n?0:Math.abs(i.holdEV);return{t:t.t??new Date().toISOString(),spot:t.spot,bet:i.bet,cards:t.cards,choice:e,optimal:i.optimal,tie:i.tie,grade:n?"optimal":"mistake",evLostUnits:s,evLostDollars:s*t.unit,holdEV:i.holdEV,unit:t.unit,reason:i.reason}}const Hu=()=>({graded:0,optimal:0,mistakes:0,streak:0,bestStreak:0,evLostDollars:0,log:[]}),cf=200;function Gu(i,e){return i.graded++,e.grade==="optimal"?(i.optimal++,i.streak++,i.bestStreak=Math.max(i.bestStreak,i.streak)):(i.mistakes++,i.streak=0,i.evLostDollars+=e.evLostDollars),i.log.push(e),i.log.length>cf&&i.log.splice(0,i.log.length-cf),i}function Ep(i){return i.graded?100*i.optimal/i.graded:null}const qM=i=>{const e=String(i);return/[",\n]/.test(e)?'"'+e.replace(/"/g,'""')+'"':e},KM=["timestamp","hand spot","bet","cards","player choice","optimal choice","ev delta ($)","grade","reason"];function YM(i){const e=i.map(t=>[t.t,t.spot,"bet "+t.bet,t.cards,t.choice,t.tie?t.optimal+" (tie)":t.optimal,t.evLostDollars.toFixed(2),t.grade,t.reason].map(qM).join(","));return[KM.join(","),...e].join(`
`)+`
`}function Qi(i){return"$"+i.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2})}const Fa="/mesa-nights-poker/",U=i=>document.getElementById(i),su="lir-bankroll-v1",wp=.766,Ur=[.71,.75,.766],Es=["LOW","MID","HIGH"];let Ft=1,ct=Ur[Ft],Ln=wp-ct,Ws=Ln;const Ap=.95,Rp=Qs.degToRad(16),Bn=.019,Ul=[{x:-.19,z:.29,label:"1"},{x:0,z:.29,label:"2"},{x:.19,z:.29,label:"$"}],ws=.088,As=.123,fl=[-.125,0,.125].map(i=>({x:i,z:.105})),ru=[-.064,.064].map(i=>({x:i,z:-.04})),Oa=new D(.5,ct+.06,-.1);function Fr(i){if(i===1)return[{spot:"center",x:0,z:0,rot:0,scale:1.15}];const e=(t,n)=>({spot:t,x:n*.5,z:.035,rot:-n*.2,scale:.76});return i===2?[e("left",-1),e("right",1)]:[e("left",-1),{spot:"center",x:0,z:-.005,rot:0,scale:.76},e("right",1)]}function ji(i,e,t){const n=e*i.scale,s=t*i.scale,r=Math.cos(i.rot),a=Math.sin(i.rot);return{x:i.x+n*r+s*a,z:i.z-n*a+s*r}}function zu(i){return Fr(R.handCount).find(e=>e.spot===i)??Fr(R.handCount)[0]}const es=U("scene"),ze=new My({canvas:es,antialias:!0,alpha:!0,powerPreference:"high-performance"});ze.setPixelRatio(Math.min(devicePixelRatio,2));ze.setSize(innerWidth,innerHeight);ze.toneMapping=4;ze.toneMappingExposure=1;ze.xr.enabled=!0;ze.setClearAlpha(1);const ut=new Af;ut.background=new Fe(2757680);const Cp=new Ia(ze);ut.environment=Cp.fromScene(Ab(),.04).texture;ut.environmentIntensity=.9;Cp.dispose();const Tt=new Cn(50,innerWidth/innerHeight,.05,40),ti=new ei;ti.add(Tt);ut.add(ti);const Ba=new D(0,.8-Ws,.04),Lp=new D(0,.85-Ws,0),Pp=1.68,$o=new D(0,Pp,2.35),Go=4.4,Vu=-.42,Wu=1.1,uf=1.7,$M=450;let sn="sit",Pi="center",Zn=0,vs=-.42,Ys=0,$s=-.42,Xs=0,Zs=0,ui=46,Ri=46;const zs=$o.clone(),Qn=new D;let nn=null;const ka=()=>innerHeight>innerWidth,Ss=()=>ka()?64:46,Vi=Qs.clamp,Xu=i=>Math.atan2(Math.sin(i),Math.cos(i)),ZM=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;function Dp(i,e){const t=e.x-i.x,n=e.y-i.y,s=e.z-i.z;return{yaw:Math.atan2(-t,-s),pitch:Math.atan2(n,Math.hypot(t,s))}}function JM(i){const e=ka(),t=R.handCount>1,n=t?.42:.7,s=i==="left"?-n:i==="right"?n:0,r=e&&t&&i==="center"?.8:0,a=e&&t&&i!=="center"?.32:0;return new D(s,1.5+r*.25-a*.3-Ws,1.5+r-a)}function qu(i,e){const n=JM(i).clone().sub(Ba),s=n.length(),r=Vi(s+e,s+Vu,s+Wu),a=Ba.clone().add(n.multiplyScalar(r/s));return a.y=Math.max(a.y,1.08),a.z<.8&&(a.z=.8),a}function QM(i){if(R.handCount===1||i==="center")return Ba;const e=Fr(R.handCount).find(t=>t.spot===i);return e?new D(e.x*.8,.8-Ws,.02):Ba}function Ip(i){const e=qu(i,0),t=Dp(e,QM(i));return ka()&&(t.pitch-=.005),ka()&&R.handCount>1&&Pi!=="center"?t.pitch+=.2:t.pitch+=.035,t}function Ku(){ti.position.copy(Qn),ti.rotation.set(0,Zn,0),Tt.rotation.set(vs,0,0),Tt.fov!==ui&&(Tt.fov=ui,Tt.updateProjectionMatrix())}function Np(i,e,t){nn={t0:performance.now(),fromPos:Qn.clone(),toPos:i.clone(),fromYaw:Zn,toYaw:Zn+Xu(e-Zn),fromPitch:vs,toPitch:t},Ys=e,$s=t}function Yu(){for(const i of document.querySelectorAll("#viewbar [data-seat]")){const e=sn==="sit"&&i.dataset.seat===Pi;i.classList.toggle("sel",e),i.setAttribute("aria-pressed",String(e))}U("stand").hidden=sn==="walk",U("sit").hidden=sn!=="walk",U("stick").hidden=sn!=="walk"||ze.xr.isPresenting,document.body.classList.toggle("walk",sn==="walk")}function Ha(i,e=!1){sn="sit",Pi=i,Xs=Zs=0,ui=Ri=Ss();const t=Ip(i),n=qu(i,0);e?(nn=null,Qn.copy(n),Zn=Ys=t.yaw,vs=$s=t.pitch,Ku()):Np(n,t.yaw,t.pitch),Yu()}function jM(){if(sn==="walk")return;sn="walk",Xs=Zs=0,ui=Ri=Ss(),zs.copy($o);const i=Dp($o,Lp);Np($o,i.yaw,i.pitch),Yu()}function eT(i){i.x=Vi(i.x,-Go,Go),i.z=Vi(i.z,-Go,Go);const e=-.02,t=1.42,n=.92,s=i.x/t,r=(i.z-e)/n,a=Math.hypot(s,r);if(a<1){if(a<1e-4){i.z=e+n;return}i.x=s/a*t,i.z=e+r/a*n}}const Yn=new Set,Or={x:0,y:0};function tT(){let i=Or.y,e=Or.x;(Yn.has("w")||Yn.has("arrowup"))&&(i+=1),(Yn.has("s")||Yn.has("arrowdown"))&&(i-=1),(Yn.has("d")||Yn.has("arrowright"))&&(e+=1),(Yn.has("a")||Yn.has("arrowleft"))&&(e-=1);const t=Math.hypot(i,e);return t>1&&(i/=t,e/=t),{f:i,s:e}}function nT(i){if(ze.xr.isPresenting||nr)return;const e=performance.now();if(nn){const t=Math.min(1,(e-nn.t0)/$M),n=ZM(t);Qn.lerpVectors(nn.fromPos,nn.toPos,n),Zn=nn.fromYaw+(nn.toYaw-nn.fromYaw)*n,vs=nn.fromPitch+(nn.toPitch-nn.fromPitch)*n,t>=1&&(nn=null,Zn=Ys,vs=$s)}else{const t=1-Math.exp(-i*16);if(Zn+=Xu(Ys-Zn)*t,vs+=($s-vs)*t,sn==="walk"){const{f:n,s}=tT();if(n||s){const r=Math.sin(Zn),a=Math.cos(Zn);zs.x+=(-r*n+a*s)*uf*i,zs.z+=(-a*n-r*s)*uf*i,eT(zs)}zs.y=Pp,Qn.copy(zs)}else Xs+=(Zs-Xs)*t,Qn.copy(qu(Pi,Xs))}ui+=(Ri-ui)*(1-Math.exp(-i*12)),Math.abs(Ri-ui)<.01&&(ui=Ri),Qn.y=Math.max(Qn.y,.6),Ku()}function pl(){if(ze.xr.isPresenting||sn!=="sit"||!ka())return;if((R.phase==="decision1"||R.phase==="decision2")&&R.current&&!Ja){const e=R.current.spot;(Pi!==e||Xs!==0)&&Ha(e)}else R.phase==="showdown"&&R.spots.length>1&&Pi!=="center"&&Ha("center")}function Ya(){if(Tt.aspect=innerWidth/innerHeight,ze.xr.isPresenting){Tt.updateProjectionMatrix();return}ui=Ri=Ss(),Tt.updateProjectionMatrix(),sn==="sit"?Ha(Pi,!0):(nn=null,Qn.copy(zs),Ku())}ut.add(new h0(16769728,1709072,.55));const Up=new Pu(16767400,1.6);Up.position.set(.6,3,1.2);ut.add(Up);const Fp=new Pu(9414911,.35);Fp.position.set(-2,2,-2);ut.add(Fp);const Op={uTime:{value:0}};let ml=null,gl=null;function iT(){const i=new bs({side:1,depthWrite:!1,uniforms:Op,vertexShader:"varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
      }`}),e=new at(new Cr(36,40,24),i);ml=e,e.renderOrder=-10,e.frustumCulled=!1,ut.add(e)}function sT(){iT();const i=new ei;gl=i;const e=new at(new al(35,48),new Bt({color:3809820,roughness:1}));e.rotation.x=-Math.PI/2,e.position.y=-.04,i.add(e);const t=new at(new vn(12.4,12.4),new Bt({map:Rb(),color:3814450,roughness:.5,metalness:.05}));t.rotation.x=-Math.PI/2,i.add(t);const n=new at(new tn(27,27,7,72,1,!0),new kt({map:Cb(),transparent:!0,depthWrite:!1,side:1}));n.position.y=2.9,i.add(n);const s=new Bt({color:11561541,roughness:.92}),r=new Bt({color:9063987,roughness:.92}),a=new Bt({color:12876357,metalness:.85,roughness:.34}),o=new kt({color:new Fe(1,.66,.32).multiplyScalar(2.4)}),l=new Bt({color:4860956,roughness:.7}),c=(ue,k)=>{ue.length&&i.add(new at(Ty(ue),k))},u=[],d=[],h=[],f=.72,g=6,v=(ue,k,j,de)=>{const ye=new Tn(de?ue:.32,f,de?.32:ue);ye.translate(k,f/2,j),u.push(ye);const _e=new Tn(de?ue+.06:.42,.07,de?.42:ue+.06);_e.translate(k,f+.035,j),d.push(_e);const Oe=new vn(ue,.05);de?(j>0&&Oe.rotateY(Math.PI),Oe.translate(k,.035,j+(j<0?.17:-.17))):(Oe.rotateY(k<0?Math.PI/2:-Math.PI/2),Oe.translate(k+(k<0?.17:-.17),.035,j)),h.push(Oe)};v(12.3,0,-g,!0),v(12.3,0,g,!0),v(12.3,-g,0,!1),v(12.3,g,0,!1),c(u,s),c(d,a),c(h,new kt({color:new Fe(1,.55,.28).multiplyScalar(1.6),side:2}));const m=[],p=[],x=[],E=(ue,k)=>{const j=new Tn(.46,2.9,.46);j.translate(ue,1.45,k),m.push(j);const de=new Tn(.54,.09,.54);de.translate(ue,2.55,k),p.push(de);const ye=new Tn(.56,.12,.56);ye.translate(ue,.06,k),p.push(ye)};for(const ue of[-5.6,5.6])for(const k of[-4.2,-1,2.2])E(ue,k);for(const ue of[-2.8,2.8])E(ue,-5.6);const b=(ue,k,j)=>{const de=(j-k)/2,ye=new Ru(de,.13,8,24,Math.PI);ye.rotateY(Math.PI/2),ye.translate(ue,2.9,(k+j)/2),x.push(ye)};for(const ue of[-5.6,5.6])b(ue,-4.2,-1),b(ue,-1,2.2);c(m,r),c(x,r),c(p,a);const w=[],T=[],_=[],M=[];for(const ue of[-4.2,-1,2.2]){const k=new Tn(11.7,.16,.2);k.translate(0,2.98,ue),w.push(k)}const O=(ue,k,j,de)=>{const ye=new tn(.11,.15,.3,8);ye.translate(ue,k,j),T.push(ye);const _e=new ol(.17,.1,8);_e.translate(ue,k+.2,j),T.push(_e);const Oe=new tn(.085,.11,.2,8);Oe.translate(ue,k-.02,j),_.push(Oe);const bt=new tn(.006,.006,Math.max(.05,de-k-.25),5);bt.translate(ue,(de+k+.25)/2,j),M.push(bt)};O(-2.4,2.35,-1,2.98),O(2.4,2.35,-1,2.98),O(-3.6,2.3,2.2,2.98),O(3.6,2.3,2.2,2.98),c(w,l),c(T,a),c(M,new Bt({color:1708044})),c(_,o);const L=new at(new tn(.2,.34,.18,32,1,!0),new Bt({color:11889724,metalness:.8,roughness:.36,side:2}));L.position.set(0,2.55,-.05),i.add(L);const N=new at(new tn(.006,.006,.45,6),new Bt({color:1708044}));N.position.set(0,2.86,-.05),i.add(N);const B=new at(new Tn(.2,.16,3.4),l);B.position.set(0,2.98,-1.6),i.add(B);const K=new at(new al(.3,24),new kt({color:new Fe(1,.78,.48).multiplyScalar(2)}));K.rotation.x=Math.PI/2,K.position.set(0,2.47,-.05),i.add(K);const I=[],X=[],Q=[],W=[],oe=[],Y=(ue,k,j=.34)=>{const de=new tn(j,j*.72,.62,14);de.translate(ue,.31,k),I.push(de);const ye=new tn(j*1.08,j*1.08,.08,14);ye.translate(ue,.6,k),I.push(ye)},se=(ue,k,j=1)=>{Y(ue,k);const de=new tn(.11*j,.13*j,1.7*j,10);de.translate(ue,.6+.85*j,k),X.push(de);const ye=new Cr(.11*j,10,6);ye.translate(ue,.6+1.7*j,k),X.push(ye);const _e=(Oe,bt,ke)=>{const ot=new tn(.07*j,.07*j,.34*j,8);ot.rotateZ(Math.PI/2),ot.translate(ue+Oe*.26*j,.6+bt*j,k),X.push(ot);const ht=new tn(.065*j,.075*j,ke*j,8);ht.translate(ue+Oe*.4*j,.6+(bt+ke/2)*j,k),X.push(ht);const Qe=new Cr(.065*j,8,5);Qe.translate(ue+Oe*.4*j,.6+(bt+ke)*j,k),X.push(Qe)};_e(-1,.62,.5),_e(1,.9,.42)},ae=(ue,k)=>{Y(ue,k,.3);for(let j=0;j<9;j++){const de=j/9*Math.PI*2,ye=new ol(.07,.62,5);ye.translate(0,.31,0),ye.rotateZ(.75),ye.rotateY(de),ye.translate(ue,.62,k),Q.push(ye)}},Ce=(ue,k)=>{const j=new tn(.08,.2,.7,10);j.translate(ue,.35,k),W.push(j);const de=new tn(.42,.22,.22,18,1,!0);de.translate(ue,.8,k),W.push(de);const ye=new Cr(.3,14,8,0,Math.PI*2,0,Math.PI/2);ye.scale(1,.55,1),ye.translate(ue,.86,k),oe.push(ye)};se(-4.3,-3.9,1),se(4.3,-3.9,.9),ae(-4.6,2.6),ae(4.6,2.6),Ce(-3,-4.6),Ce(3,-4.6),c(I,new Bt({color:11886906,roughness:.85})),c(X,new Bt({color:4160074,roughness:.8})),c(Q,new Bt({color:7314058,roughness:.75,side:2})),c(W,a),c(oe,new kt({color:new Fe(1,.55,.18).multiplyScalar(2.6)})),ut.add(i)}sT();const Fl=new at(new vn(1.7,1.7),new kt({color:0,alphaMap:wb(),transparent:!0,opacity:.7,depthWrite:!1}));Fl.rotation.x=-Math.PI/2;Fl.position.set(0,.003,.05);ut.add(Fl);const rT=new wy,df=i=>new Promise((e,t)=>rT.load(i,n=>e(n.scene),void 0,t)),au={};function hf(i){i.traverse(e=>{const t=e;if(!t.isMesh)return;const n=t.material;n.name==="felt"&&(n.roughness=.95,n.envMapIntensity=.35,n.color.set("#0f5959")),n.name==="brass"&&(n.color.set("#c8804a"),n.roughness=.36),n.name==="walnut"&&n.color.set("#4a2416"),n.name==="leather"&&n.color.set("#2a1a14"),n.name==="cards"&&n.color.set("#b8502f"),n.name==="leather"&&(n.roughness=.5),n.name==="shade"&&(n.emissiveIntensity=1.4)})}let ma=null,ou=null,lu=null,Gs=null;function aT(i){ma=i;const e=i.getObjectByName("column");if(e){const t=new gi().setFromObject(e);Gs={bottom:t.min.y,h:t.max.y-t.min.y,scaleY:e.scale.y,posY:e.position.y}}Bp()}function Bp(){if(!ma)return;for(const e of["felt","rail","body","band","cups","collar"]){const t=ma.getObjectByName(e);t&&(t.position.y=-Ln)}const i=ma.getObjectByName("column");if(i&&Gs){const e=(Gs.h-Ln)/Gs.h;i.scale.y=Gs.scaleY*e,i.position.y=Gs.posY+Gs.bottom*(1-e)}ma.updateMatrixWorld(!0)}async function oT(){const[i,e]=await Promise.all([df(Fa+"models/poker-table.glb"),df(Fa+"models/casino-props.glb")]);au["poker-table.glb"]=!0,au["casino-props.glb"]=!0,hf(i),hf(e),i.rotation.y=Math.PI,aT(i),ut.add(i);const t=e.getObjectByName("tray"),n=e.getObjectByName("shoe");ou=t,lu=n;const s=e.getObjectByName("lamp");t.position.set(-.5,ct,-.06),t.rotation.y=.35,t.scale.setScalar(.62),n.position.set(.37,ct,-.24),n.rotation.y=Math.PI+.3,ut.add(t,n);for(const r of[-2.3,2.3]){const a=s.clone(!0);a.position.set(r+1.2,0,-1.9),ut.add(a)}}const Ps=new at(new vn(1.8,.92),new kt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));Ps.rotation.x=-Math.PI/2;Ps.position.set(0,ct+.0012,0);Ps.renderOrder=1;ut.add(Ps);let Br=0;function ts(i){if(xt()&&(i=100),vt()&&(i=101),Br===i)return;if(Br=i,i===100){bT();return}if(i===101){XT();return}const e=[],t=[];for(const r of Fr(i)){for(const a of Ul)e.push({...ji(r,a.x,a.z),label:a.label});for(const a of fl)t.push({...ji(r,a.x,a.z),w:(ws+.012)*r.scale,h:(As+.012)*r.scale})}const n=i===1?1.1:.95;for(const r of ru)t.push({x:r.x*n,z:r.z,w:(ws+.012)*n,h:(As+.012)*n});const s=Ps.material;s.map?.dispose(),s.map=Fu(e,t),s.needsUpdate=!0}const kp=bb(),Hp=Tb(),lT=new Bt({map:kp.texture,roughness:.55}),cT=new Bt({map:Hp,roughness:.55}),uT=new Bt({color:16052714,roughness:.6});class cn{constructor(){we(this,"root",new ei);we(this,"flip",new ei);we(this,"front");we(this,"lift",0);we(this,"faceUp",!1);we(this,"card",null);const e=new vn(ws,As);this.front=new at(e,lT),this.front.rotation.x=-Math.PI/2,this.front.position.y=8e-4;const t=new at(e,cT);t.rotation.x=Math.PI/2,t.position.y=-8e-4;const n=new at(new Tn(ws-.001,.0012,As-.001),uT);this.flip.add(this.front,t,n),this.flip.rotation.x=Rp,this.root.add(this.flip),this.root.visible=!1,ut.add(this.root)}setCard(e){this.card=e;const[t,n]=kp.uv(e),s=this.front.geometry;s.userData.own||(this.front.geometry=s.clone(),this.front.geometry.userData.own=!0);const r=this.front.geometry.attributes.uv;[[0,1],[1,1],[0,0],[1,0]].forEach(([o,l],c)=>r.setXY(c,t+o/13,n+l/4)),r.needsUpdate=!0}setFaceUp(e){this.faceUp=e,this.flip.rotation.z=e?0:Math.PI}}const $u={5:13115434,25:2068302,100:1776416},Gp=40,Ut=new wu(new tn(.02,.02,.0034,24),new Bt({roughness:.4}),Gp),ni=new wu(new tn(.0205,.0205,.0012,24),new Bt({color:15986660,roughness:.5}),Gp);Ut.instanceMatrix.setUsage(35048);ni.instanceMatrix.setUsage(35048);Ut.frustumCulled=!1;ni.frustumCulled=!1;ut.add(Ut,ni);const kr=[];function zp(i=128,e=64){const t=document.createElement("canvas");t.width=i,t.height=e;const n=new Dg(new Pf({map:new js(t),transparent:!0,depthTest:!1}));return n.scale.set(.06,.03,1),n.userData.canvas=t,n.renderOrder=5,ut.add(n),n}function Zu(i,e){const t=i.userData.canvas;if(i.userData.text===e)return;i.userData.text=e;const n=t.getContext("2d");n.clearRect(0,0,128,64),n.fillStyle="rgba(10,8,6,0.85)",n.beginPath(),n.roundRect(2,2,124,60,14),n.fill(),n.fillStyle="#ffe9b0",n.font="bold 40px Arial",n.textAlign="center",n.textBaseline="middle",n.fillText(e,64,34),i.material.map.needsUpdate=!0}const si=["left","center","right"];for(let i=0;i<9;i++)kr.push(zp());const ga={left:[0,0,0],center:[0,0,0],right:[0,0,0]},Ol={left:[0,0,0],center:[0,0,0],right:[0,0,0]};function dT(){const i=new Xe,e=new ri,t=new D(1,1,1),n=new D,s=new Fe;let r=0;const a=J.unit===5?2:J.unit===25?3:4,o=Ju(),l=J.phase==="decision"||J.phase==="showdown"&&!J.folded,c=J.phase==="showdown"&&!J.folded&&J.play>0,u=J.cactus>0&&(J.phase==="decision"||J.phase==="showdown"&&!J.folded),d=[l,c,u];for(let h=0;h<9;h++)kr[h].visible=!1;for(let h=0;h<3;h++){const f=kr[h];if(!d[h]){f.visible=!1;continue}const g=Ul[h],v=ji(o,g.x,g.z);e.identity();for(let m=0;m<a;m++){const p=ct+.0018+m*.0036;i.compose(n.set(v.x,p,v.z),e,t),Ut.setMatrixAt(r,i),Ut.setColorAt(r,s.setHex($u[J.unit]??2068302)),i.compose(n.set(v.x,p+6e-4,v.z),e,t),ni.setMatrixAt(r,i),r++}f.visible=!0,f.scale.set(.06,.03,1),f.position.set(v.x,ct+.035+a*.0036,v.z),Zu(f,re(J.unit))}Ut.count=r,ni.count=r,Ut.instanceMatrix.needsUpdate=!0,ni.instanceMatrix.needsUpdate=!0,Ut.instanceColor&&(Ut.instanceColor.needsUpdate=!0)}function hT(){if(vt()){qT();return}if(xt()){dT();return}const i=new Xe,e=new ri,t=new D,n=new D,s=new Fe;let r=0;const a=R.unit===5?2:R.unit===25?3:4;let o=0;for(const l of si){const c=R.spots.find(d=>d.spot===l),u=zu(l);for(let d=0;d<3;d++){const h=kr[o++],f=ga[l][d];if(f<=.001||!c){h.visible=!1;continue}const g=R.phase!=="betting"&&!c.bets[d],v=Ul[d],m=ji(u,v.x,v.z+(g?(1-f)*.25:0));e.setFromAxisAngle(new D(0,1,0),u.rot),t.setScalar(u.scale);for(let p=0;p<a;p++){const x=ct+.0018+p*.0036*u.scale;i.compose(n.set(m.x,x,m.z),e,t),Ut.setMatrixAt(r,i),Ut.setColorAt(r,s.setHex($u[R.unit])),i.compose(n.set(m.x,x+6e-4,m.z),e,t),ni.setMatrixAt(r,i),r++}h.visible=!0,h.scale.set(.06*u.scale,.03*u.scale,1),h.position.set(m.x,ct+(.035+a*.0036)*u.scale,m.z),Zu(h,g?"back":re(R.unit))}}Ut.count=r,ni.count=r,Ut.instanceMatrix.needsUpdate=!0,ni.instanceMatrix.needsUpdate=!0,Ut.instanceColor&&(Ut.instanceColor.needsUpdate=!0)}function fT(){const i=document.createElement("canvas");i.width=i.height=256;const e=i.getContext("2d");e.strokeStyle="rgba(255, 214, 110, 0.95)",e.lineWidth=12,e.shadowColor="#ffcf5a",e.shadowBlur=22,e.beginPath(),e.roundRect(18,18,220,220,40),e.stroke(),e.stroke();const t=new js(i);return t.colorSpace=Dt,t}const _l={},pT=fT();for(const i of si){const e=new at(new vn(.62,.56),new kt({map:pT,transparent:!0,depthWrite:!1}));e.rotation.x=-Math.PI/2,e.visible=!1,e.renderOrder=2,ut.add(e),_l[i]=e}const Ga={};function mT(i,e,t){const n=i.userData.canvas,s=e+t;if(i.userData.key===s)return;i.userData.key=s;const r=n.getContext("2d");r.clearRect(0,0,n.width,n.height),r.fillStyle=t?"rgba(18, 70, 36, 0.92)":"rgba(60, 18, 16, 0.92)",r.beginPath(),r.roundRect(4,4,n.width-8,n.height-8,26),r.fill(),r.strokeStyle=t?"#ffe08a":"#d98a80",r.lineWidth=6,r.stroke(),r.fillStyle="#fff8e6",r.font="bold 44px Arial",r.textAlign="center",r.textBaseline="middle",r.fillText(e,n.width/2,n.height/2+2,n.width-30),i.material.map.needsUpdate=!0}for(const i of si){const e=zp(512,96);e.scale.set(.34,.064,1),e.visible=!1,Ga[i]=e}function gT(){if(xt()){for(const t of si)_l[t].visible=!1,Ga[t].visible=!1;return}const i=(R.phase==="decision1"||R.phase==="decision2")&&!ne,e=R.phase==="showdown"&&!ne;for(const t of si){const n=Fr(R.handCount).find(l=>l.spot===t),s=R.spots.find(l=>l.spot===t),r=_l[t],a=Ga[t];if(!n){r.visible=!1,a.visible=!1;continue}const o=ji(n,0,.19);if(r.visible=!!(i&&s&&R.current?.spot===t),r.position.set(o.x,ct+.0025,o.z),r.rotation.set(-Math.PI/2,0,-n.rot),r.scale.setScalar(n.scale*(R.handCount===1?1.15:1)),r.visible&&(r.material.opacity=.75+.25*Math.sin(performance.now()/220)),a.visible=!!(e&&s?.result),a.visible&&s?.result){const l=ji(n,0,-.1);a.position.set(l.x,ct+.15,l.z-.02);const c=R.handCount===1?1.25:.95;a.scale.set(.34*c,.064*c,1),mT(a,s.result.text,s.result.hand.odds>0)}}}const Bl=new Eb,kl=new at(new vn(1.28,.8),new kt({map:Bl.texture}));kl.position.set(0,.95-Ln,-1.25);kl.scale.setScalar(.74);ut.add(kl);const $a=new at(new Tn(1.36,.88,.03),new Bt({color:2759184,roughness:.45}));$a.position.set(0,.95-Ln,-1.27);$a.scale.setScalar(.74);$a.material.color.set("#6e3a22");ut.add($a);const mi=[],Za=new ei;Za.position.y=-Ln;ut.add(Za);function Ot(i,e,t,n,s,r,a=.2,o=.075){const l=new at(new vn(a,o),new kt({map:lp(e,t),transparent:!0}));l.position.set(n,s,r),l.rotation.x=-.62,l.userData.button=!0,Za.add(l);const c={action:i,mesh:l,label:e,style:t,active:!1,enabled:!0};return mi.push(c),c}Ot("unit5","$5","chip",-.66,1.02,.02,.12,.07);Ot("unit25","$25","chip",-.66,.93,.02,.12,.07);Ot("unit100","$100","chip",-.66,.84,.02,.12,.07);Ot("mute","SFX","dark",.585,1.02,.02,.085,.065);Ot("music","MUSIC","dark",.68,1.02,.02,.085,.065);Ot("musicNext","NEXT ♫","dark",.775,1.02,.02,.085,.065);Ot("hands1","1H","dark",.585,.92,.02,.085,.065);Ot("hands2","2H","dark",.68,.92,.02,.085,.065);Ot("hands3","3H","dark",.775,.92,.02,.085,.065);Ot("deal","DEAL","gold",0,.99,.2,.24,.08);Ot("pull","PULL BET","red",-.8,.93,.2,.22,.075);Ot("ride","HOLD BET","green",.8,.93,.2,.22,.075);Ot("bet3","BET 3×","gold",0,.99,.2,.22,.075);Ot("next","NEXT HAND","gold",0,.99,.2,.24,.08);Ot("rebuy","REBUY $1,000","gold",0,.99,.2,.28,.08);Ot("tableDown","TABLE −","dark",-.2,.8,-.2,.15,.06);Ot("tableUp","TABLE +","dark",0,.8,-.2,.15,.06);Ot("reset","RESET $1K","dark",.22,.8,-.2,.17,.06);function Ge(i,e,t,n=!0,s=!1){if(i.mesh.visible=t,i.enabled=n&&t,i.label!==e||i.active!==s){const r=i.mesh.material;r.map?.dispose(),r.map=lp(e,i.style,s),r.needsUpdate=!0,i.label=e,i.active=s}i.mesh.material.opacity=n?1:.45,i.mesh.material.color.setScalar(Gr===i?1:.92)}const R=new Sb,J=new tM,V=new hM;let zt="hold-pull";const xt=()=>zt==="desert-3card",vt=()=>zt==="desert-holdem";try{const i=Number(localStorage.getItem(su));Number.isFinite(i)&&i>=0&&localStorage.getItem(su)!==null&&(R.bankroll=i)}catch{}const Vp="mnp-sidebets-v1";try{const i=JSON.parse(localStorage.getItem(Vp)??"null");if(i&&typeof i=="object")for(const e of $n)typeof i[e]=="boolean"&&(R.sideActive[e]=i[e])}catch{}function Wp(){try{localStorage.setItem(Vp,JSON.stringify(R.sideActive))}catch{}}ts(R.handCount);const Me=new Db,et=new Pb(Fa);et.onChange=()=>{er()};function er(){const i=U("music");i.textContent=et.enabled?"pause":"play",i.classList.toggle("sel",et.enabled),i.setAttribute("aria-pressed",String(et.enabled)),U("track").textContent="♫ "+et.track.title,fE()}const Ds={left:[new cn,new cn,new cn],center:[new cn,new cn,new cn],right:[new cn,new cn,new cn]},tr=[new cn,new cn],ns=[new cn,new cn,new cn],cu=[-.125,0,.125].map(i=>({x:i,z:-.055}));let Ja=!1,Ta=[],ne=!1;function hi(i,e,t=0,n){const s=In?.5:1;Ta.push({start:performance.now()/1e3,t:0,dur:i*s,delay:t*s,update:e,done:n})}const Rs=i=>1-Math.pow(1-i,3);function Dn(){try{localStorage.setItem(su,String(R.bankroll))}catch{}}function Hn(){ns.forEach(i=>{i.root.visible=!1,i.lift=0}),nd();for(const i of si){Ds[i].forEach(e=>{e.root.visible=!1,e.lift=0});for(let e=0;e<3;e++)Ol[i][e]=0}tr.forEach(i=>{i.root.visible=!1,i.lift=0})}function Xp(i,e){const t=ji(i,fl[e].x,fl[e].z);return{x:t.x,z:t.z,rot:i.rot,scale:i.scale}}function _T(i){const e=R.handCount===1?1.1:.95;return{x:ru[i].x*e,z:ru[i].z,rot:0,scale:e}}function qp(){if(vt()){KT();return}if(xt()){TT();return}if(ne)return;if(R.phase==="showdown"&&R.nextHand(),!R.deal()){De();return}Me.chip(),ne=!0,xn=null,Dn(),Hn(),ts(R.handCount);let i=0;const e=(s,r,a,o,l)=>{s.setCard(r),s.setFaceUp(!1),s.lift=0,s.root.visible=!0,s.root.position.copy(Oa),s.root.rotation.y=.4,s.root.scale.setScalar(a.scale);const c=Oa.clone(),u=i*.11;hi(.36,d=>{const h=Rs(d);s.root.position.lerpVectors(c,new D(a.x,ct+.002+Bn,a.z),h),s.root.position.y+=Math.sin(h*Math.PI)*.08,s.root.rotation.y=.4+(a.rot-.4)*h},u,()=>Me.card()),o&&hi(.28,d=>{s.flip.rotation.z=Math.PI*(1-Rs(d))},u+.38,()=>{s.faceUp=!0,l&&Me.flip()}),i++},t=R.spots.length*3;let n=0;for(const s of R.spots){const r=zu(s.spot);s.cards.forEach((a,o)=>{n++,e(Ds[s.spot][o],a,Xp(r,o),!0,n===t)});for(let a=0;a<3;a++)Ol[s.spot][a]=1}R.community.forEach((s,r)=>e(tr[r],s,_T(r),!1,!1)),hi(.01,()=>{},i*.11+.75,()=>{ne=!1,R.desertTrioWon&&Me.win(R.sideResults.some(s=>s.id==="desertTrio"&&s.odds>=30)),De(),pl()}),De()}function ff(i,e){const t=tr[i];ne=!0,hi(.45,n=>{t.flip.rotation.z=Math.PI*(1-Rs(n)),t.root.position.y=ct+.002+Bn+Math.sin(n*Math.PI)*.05},0,()=>{t.faceUp=!0,t.root.position.y=ct+.002+Bn,Me.flip(),e()})}const xT=300;let xl=0,Hl=0;function vl(i){if(vt()){om(i?"pass":"primary");return}if(xt()){wT(i);return}if(ne||R.phase!=="decision1"&&R.phase!=="decision2")return;if(performance.now()<xl){Hl++;return}const t=R.phase==="decision1"?0:1,n=R.current?.spot;if(!n)return;PT(i),i?R.pullBack():R.letItRide();const s=R.decideKind;i?(Ol[n][t]=0,Me.pull()):Me.click(),Dn(),Ja=!1,De(),s==="flip1"?ff(0,()=>{ne=!1,De(),pl()}):s==="flip2"?ff(1,()=>{ne=!1,vT()}):(R.handCount>1&&s==="next"&&(xl=performance.now()+xT),pl())}function vT(){if(R.phase!=="showdown")return;Dn();let i=!1,e=!1;for(const n of R.spots){const s=n.result;if(!(!s||s.hand.odds<=0)){i=!0,s.hand.odds>=11&&(e=!0),zu(n.spot);for(const r of s.hand.winning){const a=r<3?Ds[n.spot][r]:tr[r-3];a.root.scale.x,hi(.35,o=>{a.lift=Rs(o)*.012,a.root.position.y=ct+.002+Bn+a.lift})}}}const t=R.sideResults.some(n=>n.when==="showdown"&&n.odds>0);R.sideResults.some(n=>n.when==="showdown"&&n.odds>=25)&&(e=!0),i||t?Me.win(e):Me.lose(),De(),pl()}function ST(){if(vt()){ZT();return}if(xt()){AT();return}ne||R.phase!=="showdown"||(R.nextHand(),Hn(),Ja=!1,Me.click(),De())}function yT(){if(vt()){V.rebuy(yt),R.bankroll=V.bankroll,Hn(),Dn(),Me.chip(),De();return}if(xt()){J.rebuy(yt),R.bankroll=J.bankroll,Hn(),Dn(),Me.chip(),De();return}R.rebuy(),R.bankroll=yt,Hn(),Dn(),Me.chip(),De()}function fi(){return!ne}function $r(){if(fi()){if(vt()){V.bankroll=yt,V.resetRound(),R.bankroll=V.bankroll,Hn(),Dn(),De();return}if(xt()){J.bankroll=yt,J.resetRound(),R.bankroll=J.bankroll,Hn(),Dn(),De();return}R.bankroll=yt,R.phase==="showdown"?R.nextHand():(R.phase==="decision1"||R.phase==="decision2")&&(R.phase="betting",R.spots=[],R.community=[],R.revealed=[!1,!1],R.activeIndex=0,R.sideResults=[],R.sidePlaced=[],R.message=R.bettingMessage()),Hn();for(const i of si)Ga[i].visible=!1;Ja=!1,Dn(),De()}}function uu(i){const e=Math.max(0,Math.min(Ur.length-1,i));if(e!==Ft){Ft=e,ct=Ur[Ft],Ln=wp-ct,Ws=Ln,Bp(),ou&&(ou.position.y=ct),lu&&(lu.position.y=ct),Ps.position.y=ct+.0012,Oa.y=ct+.06,Za.position.y=-Ln,kl.position.y=.95-Ln,$a.position.y=.95-Ln,ir.position.y=.95-.4*.74-.115*.74-.01-Ln;for(const t of si)for(const n of Ds[t])n.root.visible&&(n.root.position.y=ct+.002+Bn+n.lift);for(const t of tr)t.root.visible&&(t.root.position.y=ct+.002+Bn+t.lift);for(const t of ns)t.root.visible&&(t.root.position.y=ct+.002+Bn+t.lift);for(const t of td)t.root.visible&&(t.root.position.y=ct+.002+Bn+t.lift);Ba.y=.8-Ws,Lp.y=.85-Ws,!ze.xr.isPresenting&&!nr&&Ya(),Me.click(),De()}}function Zo(i){if(vt()){!ne&&V.setUnit(i)&&(R.unit=V.unit,Me.chip(),De());return}if(xt()){!ne&&J.setUnit(i)&&(R.unit=J.unit,Me.chip(),De());return}ne||R.setUnit(i)&&(Me.chip(),De())}function Jo(i){xt()||vt()||ne||R.setHandCount(i)&&(Me.chip(),ts(R.handCount),De())}function Un(i){if(!sc)switch(Me.unlock(),i){case"deal":qp();break;case"pull":vl(!0);break;case"ride":vl(!1);break;case"next":ST();break;case"rebuy":yT();break;case"unit5":Zo(5);break;case"unit25":Zo(25);break;case"unit100":Zo(100);break;case"hands1":Jo(1);break;case"hands2":Jo(2);break;case"hands3":Jo(3);break;case"mute":Me.toggle(),De();break;case"music":et.toggle(),De();break;case"musicNext":et.next(),De();break;case"tableDown":uu(Ft-1);break;case"tableUp":uu(Ft+1);break;case"reset":$r();break;case"vrSettings":rn&&Pn==="settings"?as():gu("settings"),De();break;case"bet3":vt()&&om("bet3");break;case"vrSideBets":if(vt()){lm();break}if(xt()){Kp();break}rn&&Pn==="side"?as():gu("side"),De();break;case"vrCoach":vE();break;default:if(i.startsWith("side:")){const e=i.slice(5);!ne&&R.cycleSideBet(e)&&(Me.chip(),De())}}}const Ju=()=>Fr(1)[0];function bT(){const i=Ju(),e=Ul.map((s,r)=>({...ji(i,s.x,s.z),label:["A","P","C"][r],caption:["ANTE","PLAY","CACTUS"][r]})),t=[];for(const s of fl)t.push({...ji(i,s.x,s.z),w:(ws+.012)*i.scale,h:(As+.012)*i.scale});for(const s of cu)t.push({x:s.x,z:s.z,w:ws+.012,h:As+.012});const n=Ps.material;n.map?.dispose(),n.map=Fu(e,t),n.needsUpdate=!0}function MT(i){return{x:cu[i].x,z:cu[i].z,rot:0,scale:1}}function Ea(i,e,t,n,s){i.setCard(e),i.setFaceUp(!1),i.lift=0,i.root.visible=!0,i.root.position.copy(Oa),i.root.rotation.y=.4,i.root.scale.setScalar(t.scale);const r=Oa.clone();hi(.36,a=>{const o=Rs(a);i.root.position.lerpVectors(r,new D(t.x,ct+.002+Bn,t.z),o),i.root.position.y+=Math.sin(o*Math.PI)*.08,i.root.rotation.y=.4+(t.rot-.4)*o},s,()=>Me.card()),n&&hi(.28,a=>{i.flip.rotation.z=Math.PI*(1-Rs(a))},s+.38,()=>{i.faceUp=!0})}function TT(){if(ne)return;if(J.phase==="showdown"&&J.nextHand(),!J.deal()){De();return}R.bankroll=J.bankroll,Me.chip(),ne=!0,xn=null,Ci=null,Dn(),Hn(),ts(R.handCount);const i=Ju();J.player.forEach((e,t)=>Ea(Ds.center[t],e,Xp(i,t),!0,t*.11)),J.dealer.forEach((e,t)=>Ea(ns[t],e,MT(t),!1,(3+t)*.11)),hi(.01,()=>{},6*.11+.75,()=>{ne=!1,De()}),De()}function ET(i){ne=!0,ns.forEach((e,t)=>{hi(.42,n=>{e.flip.rotation.z=Math.PI*(1-Rs(n)),e.root.position.y=ct+.002+Bn+Math.sin(n*Math.PI)*.05},t*.12,()=>{e.faceUp=!0,e.root.position.y=ct+.002+Bn,t===ns.length-1&&(Me.flip(),i())})})}function wT(i){if(ne||J.phase!=="decision")return;if(performance.now()<xl){Hl++;return}if(!i&&!J.canPlay){De();return}NT(i),(i?J.fold():J.playBet())&&(R.bankroll=J.bankroll,i?Me.pull():Me.chip(),Dn(),De(),ET(()=>{ne=!1,J.roundNet>0?Me.win((J.result?.bonusOdds??0)>=4||(J.result?.cactusOdds??0)>=30):i||Me.lose(),De()}))}function AT(){ne||J.phase!=="showdown"||(J.nextHand(),Hn(),Me.click(),De())}function Kp(){!xt()||ne||J.toggleCactus()&&(Me.chip(),De())}function RT(){let i=0;if(vt())i=V.abandonRefund(),V.bankroll+=i,V.resetRound(),R.bankroll=V.bankroll;else if(xt())i=J.abandonRefund(),J.bankroll+=i,J.resetRound(),R.bankroll=J.bankroll;else if(R.phase==="decision1"||R.phase==="decision2"){i=R.activeStake;for(const e of R.sidePlaced)R.sideResults.some(t=>t.id===e.id)||(i+=Ms(e.id).perHand?e.wager*e.hands:e.wager);R.bankroll+=i,R.phase="betting",R.spots=[],R.community=[],R.revealed=[!1,!1],R.activeIndex=0,R.sideResults=[],R.sidePlaced=[],R.message=R.bettingMessage()}else R.phase==="showdown"&&R.nextHand();return i}function Gl(i,e=!0){if(!bM(i).ready||!to().some(s=>s.id===i)||ne)return;if(i===zt){De();return}const t=RT();zt==="desert-3card"&&(R.bankroll=J.bankroll),zt==="desert-holdem"&&(R.bankroll=V.bankroll);const n=zt==="desert-3card"?J.unit:zt==="desert-holdem"?V.unit:R.unit;zt=i,xt()?(J.bankroll=R.bankroll,J.unit=R.unit,J.resetRound()):vt()?(V.bankroll=R.bankroll,V.unit=n,R.unit=n,V.resetRound()):(R.unit=n,R.phase!=="betting"&&(R.phase="betting",R.spots=[],R.community=[]),R.message=R.bettingMessage()),is(Ou,zt),Ta=[],ne=!1,Hn();for(const s of si)Ga[s].visible=!1,_l[s].visible=!1;Br=-1,ts(R.handCount),xn=null,Ci=null,Dn(),e&&Me.click(),t>0&&(vt()?V.message="switched to Desert Hold'em · "+re(t)+" in-play chips returned":xt()?J.message="switched to Desert 3-Card · "+re(t)+" in-play chips returned":R.message="switched to Hold & Pull · "+re(t)+" in-play chips returned"),Li=null,De(),Qa(),Qu()}function Qa(){const i=U("mode-picker");if(!i)return;const e=zt+(ne?"1":"0");if(i.dataset.sig!==e){i.dataset.sig=e,i.innerHTML="";for(const t of to()){const n=document.createElement("button");n.type="button",n.dataset.mode=t.id,n.textContent=t.name,n.className=t.id===zt?"sel":"",n.setAttribute("aria-pressed",String(t.id===zt)),n.disabled=ne,n.addEventListener("click",()=>{Me.unlock(),Gl(t.id)}),i.appendChild(n)}}}const CT=[["Ante bonus: Straight Flush","5 : 1"],["Ante bonus: Three of a Kind","4 : 1"],["Ante bonus: Straight","1 : 1"],["Dealer qualifies","Queen high"],["Cactus: Straight Flush","40 : 1"],["Cactus: Three of a Kind","30 : 1"],["Cactus: Straight","6 : 1"],["Cactus: Flush","3 : 1"],["Cactus: Pair","1 : 1"]];function Qu(){const i=U("paytable").querySelector(".sheet");if(!i)return;let e=document.getElementById("paytable-d3"),t=document.getElementById("paytable-dh");const n=[...i.children].filter(s=>s.id!=="paytable-d3"&&s.id!=="paytable-dh"&&s.id!=="paytable-close");if(t&&(t.hidden=!0),vt()){for(const s of n)s.hidden=!0;e&&(e.hidden=!0),t||(t=document.createElement("div"),t.id="paytable-dh",i.insertBefore(t,U("paytable-close"))),t.hidden=!1,t.innerHTML=`<h2>Desert Hold'em</h2><p>Heads-up Hold'em against the dealer. Post equal Ante and Blind bets, plus the optional Mesa Trips side bet. You get 2 cards face up, the dealer 2 face down, and 5 community cards go in the middle.</p><table><tr><td>Preflop (no community cards)</td><td>Bet 4× · Bet 3× · Check</td></tr><tr><td>Flop (3 community cards)</td><td>Bet 2× · Check</td></tr><tr><td>River (all 5 community cards)</td><td>Bet 1× · Fold</td></tr><tr><td>You beat the dealer</td><td>Play 1:1 · Ante 1:1 · Blind per paytable</td></tr><tr><td>Tie</td><td>Ante, Blind &amp; Play push</td></tr><tr><td>Dealer beats you</td><td>Ante, Blind &amp; Play lose</td></tr><tr><td>Dealer does not qualify (no pair)</td><td>Ante push · Play &amp; Blind still settle</td></tr><tr><td>Fold on the river</td><td>Ante &amp; Blind lose · Mesa Trips still pays</td></tr></table><h3 class="sbpt">Blind paytable (when you win)</h3><table><tr><td>Royal Flush</td><td>500 : 1</td></tr><tr><td>Straight Flush</td><td>50 : 1</td></tr><tr><td>Four of a Kind</td><td>10 : 1</td></tr><tr><td>Full House</td><td>3 : 1</td></tr><tr><td>Flush</td><td>3 : 2</td></tr><tr><td>Straight</td><td>1 : 1</td></tr><tr><td>Three of a Kind or less</td><td>Push</td></tr></table><h3 class="sbpt">Mesa Trips</h3><p>Optional side bet on your best 5-card hand. Pays on Three of a Kind or better, win or lose, and even if you fold.</p><table><tr><td>Royal Flush</td><td>50 : 1</td></tr><tr><td>Straight Flush</td><td>40 : 1</td></tr><tr><td>Four of a Kind</td><td>30 : 1</td></tr><tr><td>Full House</td><td>8 : 1</td></tr><tr><td>Flush</td><td>6 : 1</td></tr><tr><td>Straight</td><td>5 : 1</td></tr><tr><td>Three of a Kind</td><td>3 : 1</td></tr></table><p>Best 5 of 7 cards. A-2-3-4-5 is the lowest straight. The Play bet is a multiple of the Ante.</p>`;return}if(!xt()){e&&(e.hidden=!0);for(const s of n)s.hidden=!1;return}for(const s of n)s.hidden=!0;e||(e=document.createElement("div"),e.id="paytable-d3",i.insertBefore(e,U("paytable-close"))),e.hidden=!1,e.innerHTML='<h2>Desert 3-Card</h2><p>Post an Ante, then PLAY (match the Ante) or FOLD. Dealer qualifies with Queen-high or better.</p><table><tr><td>Player beats dealer</td><td>Ante 1:1 · Play 1:1</td></tr><tr><td>Tie</td><td>Ante push · Play push</td></tr><tr><td>Dealer beats player</td><td>Ante &amp; Play lose</td></tr><tr><td>Dealer does not qualify</td><td>Ante 1:1 · Play push</td></tr><tr><td>Ante bonus · Straight Flush</td><td>5 : 1</td></tr><tr><td>Ante bonus · Three of a Kind</td><td>4 : 1</td></tr><tr><td>Ante bonus · Straight</td><td>1 : 1</td></tr></table><h3 class="sbpt">Cactus Pair</h3><p>Optional side bet on your 3 cards. Pays on a Pair or better when you PLAY. Folding forfeits the Ante and Cactus Pair.</p><table><tr><td>Straight Flush</td><td>40 : 1</td></tr><tr><td>Three of a Kind</td><td>30 : 1</td></tr><tr><td>Straight</td><td>6 : 1</td></tr><tr><td>Flush</td><td>3 : 1</td></tr><tr><td>Pair</td><td>1 : 1</td></tr></table><p>3-card ranking: Straight Flush, Three of a Kind, Straight, Flush, Pair, High Card. A-2-3 is a straight, and a straight beats a flush.</p>'}const Yp="mnp-coach-mode-v1",$p="mnp-trainer-stats-v1",Zp="mnp-pro-preview-v1",ju="mnp-turbo-v1",Jp="mnp-start-bankroll-v1",ed=[1e3,2500,5e3];let zl=!0,pt="off",In=!1,yt=wi,_n=Hu(),xn=null;const Vs=i=>{try{return localStorage.getItem(i)}catch{return null}},is=(i,e)=>{try{localStorage.setItem(i,e)}catch{}};{Vs(Zp)==="0"&&(zl=!1);const e=Vs(Yp);(e==="learn"||e==="quiz")&&(pt=e),In=Vs(ju)==="1";const t=Number(Vs(Jp));ed.includes(t)&&(yt=t);try{const n=JSON.parse(Vs($p)??"null");n&&typeof n.graded=="number"&&Array.isArray(n.log)&&(_n={...Hu(),...n})}catch{}}const za=Sp();let Sl=!1;const Nn=()=>za?Sl:zl,Sn=()=>Nn()&&pt!=="off";function Vl(){is($p,JSON.stringify(_n))}function LT(i){return R.spots.filter(e=>e.spot!==i).flatMap(e=>e.cards)}let zo=null;function Wl(){const i=R.current;if(!i||ne)return null;const e=R.phase==="decision2";if(e&&!R.revealed[0])return null;const t=LT(i.spot),n=R.phase+"|"+i.cards.map(Ai).join("")+"|"+(e?Ai(R.community[0]):"")+"|"+t.map(Ai).join("")+"|"+R.unit;if(zo&&zo.sig===n)return zo.ev;const s=e?VM(i.cards,R.community[0],t,R.unit):HM(i.cards,t,R.unit);return zo={sig:n,ev:s},s}const Qp=(i,e)=>e==="hold"?"HOLD BET":"PULL BET "+i;function jp(i){const e="Coach: "+Qp(i.bet,i.optimal),t=i.tie?" (break-even)":i.optimal==="hold"?" (+"+Qi(i.edgeDollars)+" EV)":" (saves "+Qi(i.edgeDollars)+" EV)";return e+t+" · "+i.reason}function em(i){return i.grade==="optimal"?"✓ Optimal"+(i.tie?" · break-even, either choice":" · "+Qp(i.bet,i.choice)):"✗ Mistake · optimal was "+(i.optimal==="hold"?"HOLD":"PULL BET "+i.bet)+" · −"+Qi(i.evLostDollars)+" EV"}function PT(i){if(!Sn()||pt!=="quiz")return;const e=R.current,t=Wl();if(!e||!t)return;const n=R.phase==="decision2",s=e.cards.map(Ai).join(" ")+(n?" + "+Ai(R.community[0]):"");xn=XM(t,i?"pull":"hold",{spot:e.spot,cards:s,unit:R.unit}),Gu(_n,xn),Vl()}function DT(){const i=U("coach"),e=U("pull"),t=U("ride");e.classList.remove("coach-hint"),t.classList.remove("coach-hint");const n=(R.phase==="decision1"||R.phase==="decision2")&&!ne;let s="",r="";if(Sn()&&pt==="learn"&&n){const a=Wl();a&&(s=jp(a),r=a.tie?"tie":"",(a.optimal==="hold"?t:e).classList.add("coach-hint"))}else Sn()&&pt==="quiz"&&(xn&&(n||R.phase==="showdown"||ne)?(s=em(xn),r="quiz "+(xn.grade==="optimal"?"good":"bad")):n&&(s="Quiz: hold or pull? the grade shows after you choose",r="quiz"));i.hidden=!s,i.textContent!==s&&(i.textContent=s),i.className="coachbar"+(r?" "+r:""),i.dataset.coach=pt}function IT(){if(!Sn()||!os())return"";const i=(R.phase==="decision1"||R.phase==="decision2")&&!ne;if(pt==="learn"&&i){const e=Wl();return e?jp(e).toUpperCase():""}if(pt==="quiz"){if(xn&&(i||R.phase==="showdown"))return("QUIZ "+em(xn)).toUpperCase();if(i)return"QUIZ: HOLD OR PULL? GRADE SHOWS AFTER YOU CHOOSE"}return""}let Ci=null,Vo=null;function Xl(){if(!xt()||J.phase!=="decision"||ne||J.player.length!==3)return null;const i=J.player.map(Ai).join("")+"|"+J.ante;if(Vo&&Vo.sig===i)return Vo.ev;const e=nM(J.player,[],J.ante);return Vo={sig:i,ev:e},e}function NT(i){if(!Sn()||pt!=="quiz")return;const e=Xl();if(!e)return;const t=i?"fold":"play",n=e.tie||t===e.optimal,s=n?0:e.edgeUnits;Ci={t:new Date().toISOString(),spot:"center",bet:1,cards:J.player.map(Ai).join(" "),choice:t,optimal:e.optimal,tie:e.tie,grade:n?"optimal":"mistake",evLostUnits:s,evLostDollars:s*J.ante,holdEV:e.playEV,unit:J.ante,reason:"Desert 3-Card · "+e.reason},xn=Ci,Gu(_n,Ci),Vl()}function tm(i){const e="Coach: "+i.optimal.toUpperCase(),t=i.tie?" (break-even)":" ("+(i.optimal==="play"?"+":"saves ")+Qi(i.edgeDollars)+" EV)";return e+t+" · "+i.reason}function nm(i){return i.grade==="optimal"?"✓ Optimal"+(i.tie?" · break-even, either choice":" · "+i.choice.toUpperCase()):"✗ Mistake · optimal was "+i.optimal.toUpperCase()+" · −"+Qi(i.evLostDollars)+" EV"}const UT={S:"♠",H:"♥",D:"♦",C:"♣"};function Wi(i,e=!1){if(!i)return'<div class="pc back" data-card="back" aria-label="face-down card"></div>';const t=i.slice(-1),n=i.slice(0,-1);return'<div class="pc'+(t==="H"||t==="D"?" red":"")+(e?" win":"")+'" data-card="'+i+'"><b>'+n+"</b><i>"+UT[t]+"</i></div>"}let Yi="";function FT(){const i=U("tray"),e=R.phase,t=!ne&&R.spots.length>0&&(e==="decision1"||e==="decision2"||e==="showdown");if(i.hidden=!t,!t){Yi="",Hr();return}const n=R.community.map((a,o)=>R.revealed[o]?$i(a):null);let s="";if(e==="showdown"){s='<div class="traybox show"><div class="srow comm"><span class="sname">SHARED</span><div class="grp">'+n.map(a=>Wi(a)).join("")+"</div></div>";for(const a of R.spots){const o=a.result,l=!!(o&&o.hand.odds>0),c=new Set(l&&o?o.hand.winning:[]),u=a.cards.map((h,f)=>Wi($i(h),c.has(f))).join(""),d=l&&o?o.hand.name+" +"+re(o.returned):"No win";s+='<div class="srow" data-spot="'+a.spot+'"><span class="sname">'+a.spot.toUpperCase()+'</span><div class="grp">'+u+'</div><span class="badge '+(l?"win":"lose")+'">'+d+"</span></div>"}s+=pf()+"</div>"}else{const a=R.current??R.spots[0],o=R.spots.indexOf(a),l=R.spots.length>1?a.spot.toUpperCase()+"<small>HAND "+(o+1)+"/"+R.spots.length+"</small>":"YOUR<small>CARDS</small>";s='<div class="traybox"><div class="tlabel" data-spot="'+a.spot+'">'+l+'</div><div class="grp">'+a.cards.map(c=>Wi($i(c))).join("")+'</div><div class="div"></div><div class="col"><div class="grp">'+n.map(c=>Wi(c)).join("")+'</div><div class="clbl">SHARED</div></div>'+pf()+"</div>"}const r=e+s;r!==Yi&&(Yi=r,i.innerHTML=s),i.classList.toggle("show",e==="showdown"),Hr()}const OT=i=>i.replace("Straight Flush","Str. Flush").replace("Three of a Kind","Trips").replace("Four of a Kind","Quads").replace("Suited Connectors","Suited Conn.").replace("All Court / Ace Cards","All Court/Ace").replace("All Same Suit","Same Suit").replace(/^All 3 win, (\d) Two Pair\+$/,"all 3 win, $1 strong").replace("All 3 hands win","all 3 win");function BT(){const i=R.sideResults.filter(n=>n.when==="deal"),e=i.reduce((n,s)=>n+s.returned,0),t=i.filter(n=>n.odds>0).map(n=>(n.spot?n.spot.toUpperCase()+" ":"")+n.hit.toUpperCase()+" "+n.odds+":1");return t.length?"DESERT TRIO: "+t.join(" · ")+"  ·  PAID +"+re(e):"DESERT TRIO: NO WIN"}function pf(){const i=R.sideResults.filter(e=>R.phase==="showdown"||e.when==="deal");return i.length?'<div class="sbread" data-side-results="'+i.length+'">'+i.map(e=>{const t=e.odds>0,n=e.name+(e.spot&&R.spots.length>2?" "+e.spot[0].toUpperCase():e.spot?" "+e.spot:""),s=t?n+" · "+OT(e.hit)+" "+e.odds+":1 +"+re(e.returned):n+" · no win";return'<span class="sbb '+(t?"win":"lose")+'" data-side="'+e.id+'">'+s+"</span>"}).join("")+"</div>":""}function Hr(){const i=U("bottom").getBoundingClientRect();document.documentElement.style.setProperty("--tray-bottom",Math.round(innerHeight-i.top+6)+"px")}function $i(i){return ii(i.rank)+i.suit}const wr=U("banner");function kT(){const i=J.phase,e=i==="betting",t=i==="decision",n=i==="showdown",s=J.needsRebuy,r=os();R.bankroll=J.bankroll,U("bankroll").textContent=re(J.bankroll);const a=t?J.ante+J.cactus:n&&!J.folded?J.ante+J.play+J.cactus:0;U("stake").textContent=re(a),HT(e&&!s);let o=J.message;ne&&t&&(o="dealing…"),ne&&n&&(o="dealer flips…"),U("status").textContent=o;for(const p of document.querySelectorAll("#chips .chip")){const x=Number(p.dataset.unit);p.classList.toggle("sel",x===J.unit),p.disabled=!e||ne}const l=U("deal");l.hidden=!e||s,l.textContent="deal "+re(J.postedCost),l.disabled=ne||!J.canDeal;const c=U("pull"),u=U("ride");c.hidden=!t,u.hidden=!t,c.disabled=ne,u.disabled=ne||!J.canPlay,c.textContent="fold",u.textContent="play "+re(J.ante);const d=U("next"),h=U("rebuy");d.hidden=!n||s||ne,h.hidden=!(s&&!ne),U("mute").textContent=Me.muted?"sfx off":"sfx on",U("reset-settings").disabled=!fi();const f=re(yt);U("reset").textContent!=="reset "+f&&(U("reset").textContent="reset "+f,U("reset-settings").textContent="reset chips ("+f+")",U("rebuy").textContent="rebuy "+f),U("reset").disabled=!fi(),er(),U("hands").hidden=!0;for(const p of mi)switch(p.action){case"unit5":case"unit25":case"unit100":{const x=Number(p.action.slice(4));Ge(p,"$"+x,!0,e&&!ne,x===J.unit);break}case"mute":Ge(p,Me.muted?"SFX OFF":"SFX",!0,!0);break;case"music":Ge(p,et.enabled?"MUSIC ON":"MUSIC",!0,!0,et.enabled);break;case"musicNext":Ge(p,"NEXT ♫",!0,!0);break;case"tableDown":Ge(p,"TABLE − "+Es[Ft],ze.xr.isPresenting,Ft>0);break;case"tableUp":Ge(p,"TABLE + "+Es[Ft],ze.xr.isPresenting,Ft<Ur.length-1);break;case"reset":Ge(p,"RESET "+(yt>=1e3?"$"+yt/1e3+"K":re(yt)),ze.xr.isPresenting,fi());break;case"hands1":case"hands2":case"hands3":Ge(p,p.action.slice(5)+"H",!1);break;case"deal":Ge(p,"DEAL "+re(J.postedCost),e&&!s,J.canDeal);break;case"pull":Ge(p,"FOLD",t,!ne);break;case"ride":Ge(p,"PLAY "+re(J.ante),t,!ne&&J.canPlay);break;case"next":Ge(p,"NEXT HAND",n&&!s&&!ne);break;case"rebuy":Ge(p,"REBUY "+re(yt),s&&!ne);break;case"vrSettings":Ge(p,"SETTINGS",r,!0,rn&&Pn==="settings");break;case"vrSideBets":Ge(p,"CACTUS",r,e&&!ne,J.cactusOn);break;case"vrCoach":Ge(p,"COACH "+(Nn()?pt.toUpperCase():"OFF"),r,!0,Sn());break;default:String(p.action).startsWith("side:")&&Ge(p,p.label,!1)}rn&&!r&&as(),qt.visible=rn&&r,rs();let g="DESERT 3-CARD · POST ANTE, THEN DEAL",v="ante "+re(J.unit)+(J.cactusOn?"  ·  cactus pair "+re(J.unit):"")+"  ·  bankroll "+re(J.bankroll),m=null;if(t&&!ne&&(g="YOUR 3 CARDS: PLAY OR FOLD",v=Ts(J.player).name+"  ·  ante "+re(J.ante)+(J.cactus?"  ·  cactus "+re(J.cactus):"")),n&&!ne&&J.result){g=J.result.text.toUpperCase(),m=J.folded?null:J.result.playerHand.name;const p=J.roundNet;v="net "+(p>=0?"+":"−")+re(Math.abs(p))+"  ·  bankroll "+re(J.bankroll)}s&&e?(g="OUT OF CHIPS",v="press rebuy"):e&&!J.canDeal&&(g="NOT ENOUGH CHIPS FOR ANTE + PLAY",v="lower the ante or reset chips"),Bl.draw(g,v,m,"DESERT 3-CARD  ·  ANTE / PLAY VS DEALER",CT),ad(zT()),GT(),wr.hidden=!0,VT(),Qa()}let wa="";function HT(i){const e=U("sidebets");if(e.hidden=!i,!i){wa="",qs="",e.innerHTML="";return}const t="cactus:"+(J.cactusOn?1:0)+":"+J.unit+":"+(ne?1:0);if(t===wa)return;wa=t,qs="",e.innerHTML="";const n=document.createElement("button");n.className="sbpill"+(J.cactusOn?" on":""),n.dataset.side="cactusPair",n.disabled=ne,n.setAttribute("aria-label","Cactus Pair side bet "+(J.cactusOn?re(J.unit):"off")),n.innerHTML='<span class="sn"></span><span class="sv"></span>',n.querySelector(".sn").textContent="Cactus Pair",n.querySelector(".sv").textContent=J.cactusOn?re(J.unit):"off",n.addEventListener("click",()=>{Me.unlock(),Kp()}),e.appendChild(n)}function GT(){const i=U("coach"),e=U("pull"),t=U("ride");e.classList.remove("coach-hint"),t.classList.remove("coach-hint");const n=J.phase==="decision"&&!ne;let s="",r="";if(Sn()&&pt==="learn"&&n){const a=Xl();a&&(s=tm(a),r=a.tie?"tie":"",(a.optimal==="play"?t:e).classList.add("coach-hint"))}else Sn()&&pt==="quiz"&&(Ci&&(n||J.phase==="showdown"||ne)?(s=nm(Ci),r="quiz "+(Ci.grade==="optimal"?"good":"bad")):n&&(s="Quiz: play or fold? the grade shows after you choose",r="quiz"));i.hidden=!s,i.textContent!==s&&(i.textContent=s),i.className="coachbar"+(r?" "+r:""),i.dataset.coach=pt}function zT(){if(!Sn()||!os())return"";const i=J.phase==="decision"&&!ne;if(pt==="learn"&&i){const e=Xl();return e?tm(e).toUpperCase():""}if(pt==="quiz"){if(Ci&&(i||J.phase==="showdown"))return("QUIZ "+nm(Ci)).toUpperCase();if(i)return"QUIZ: PLAY OR FOLD? GRADE SHOWS AFTER YOU CHOOSE"}return""}function VT(){const i=U("tray"),e=J.phase,t=!ne&&J.player.length===3&&(e==="decision"||e==="showdown");if(i.hidden=!t,!t){Yi="",Hr();return}const n=e==="showdown",s=J.dealer.map(l=>Wi(n?$i(l):null)).join(""),r=J.player.map(l=>Wi($i(l))).join("");let a='<div class="traybox'+(e==="showdown"?" show":"")+'"><div class="tlabel">YOU<small>'+(J.player.length===3?Ts(J.player).name.toUpperCase():"")+'</small></div><div class="grp">'+r+'</div><div class="div"></div><div class="col"><div class="grp">'+s+'</div><div class="clbl">DEALER</div></div>';if(e==="showdown"&&J.result){const l=J.roundNet>0;a+='<span class="badge '+(l?"win":"lose")+'">'+(J.folded?"Folded":J.result.playerHand.name)+"</span>"}a+="</div>";const o="d3"+e+a;o!==Yi&&(Yi=o,i.innerHTML=a),i.classList.toggle("show",e==="showdown"),Hr()}let du="betting";function WT(i){return i==="preflop"?{ride:"BET 4×"}:i==="flop"?{ride:"BET 2×"}:{ride:"BET 1×"}}function mf(){for(const i of mi)i.action==="bet3"&&(i.mesh.visible=!1)}const td=[new cn,new cn,new cn],im=[-.052,.052].map(i=>({x:i,z:.15})),sm=[-.052,.052].map(i=>({x:i,z:-.27})),rm=[-.2,-.1,0,.1,.2].map(i=>({x:i,z:-.035})),am=[{x:-.285,z:.345,label:"A",caption:"ANTE",captionAbove:!0,captionDx:-.045},{x:-.095,z:.345,label:"B",caption:"BLIND",captionAbove:!0,captionDx:-.03},{x:.095,z:.345,label:"P",caption:"PLAY",captionAbove:!0,captionDx:.03},{x:.285,z:.345,label:"T",caption:"TRIPS",captionAbove:!0,captionDx:.045}],yl=i=>i<2?tr[i]:td[i-2];function XT(){const i=[];for(const t of[...im,...sm,...rm])i.push({x:t.x,z:t.z,w:ws+.012,h:As+.012});const e=Ps.material;e.map?.dispose(),e.map=Fu(am,i),e.needsUpdate=!0}function nd(){for(const i of td)i.root.visible=!1,i.lift=0}function qT(){const i=new Xe,e=new ri,t=new D(1,1,1),n=new D,s=new Fe;let r=0;const a=V.unit===5?2:V.unit===25?3:4,o=V.phase!=="betting",l=V.phase==="showdown",c=[o&&V.ante>0,o&&V.blind>0,l&&!V.folded&&V.play>0,o&&V.trips>0],u=[V.ante||V.unit,V.blind||V.unit,V.play,V.trips||V.unit];for(let d=0;d<9;d++)kr[d].visible=!1;for(let d=0;d<4;d++){if(!c[d])continue;const h=am[d];for(let g=0;g<a;g++){const v=ct+.0018+g*.0036;i.compose(n.set(h.x,v,h.z),e,t),Ut.setMatrixAt(r,i),Ut.setColorAt(r,s.setHex($u[V.unit]??2068302)),i.compose(n.set(h.x,v+6e-4,h.z),e,t),ni.setMatrixAt(r,i),r++}const f=kr[d];f.visible=!0,f.scale.set(.06,.03,1),f.position.set(h.x,ct+.03+a*.0036,h.z+.062),Zu(f,re(u[d]))}Ut.count=r,ni.count=r,Ut.instanceMatrix.needsUpdate=!0,ni.instanceMatrix.needsUpdate=!0,Ut.instanceColor&&(Ut.instanceColor.needsUpdate=!0)}function KT(){if(!ne){if(V.phase==="showdown"&&V.nextHand(),!V.deal()){De();return}R.bankroll=V.bankroll,Me.chip(),ne=!0,xn=null,Li=null,Dn(),Hn(),nd(),ts(R.handCount),V.player.forEach((i,e)=>Ea(Ds.center[e],i,{...im[e],rot:0,scale:1},!0,e*.1)),V.dealer.forEach((i,e)=>Ea(ns[e],i,{...sm[e],rot:0,scale:1},!1,(2+e)*.1)),V.board.forEach((i,e)=>Ea(yl(e),i,{...rm[e],rot:0,scale:1},!1,(4+e)*.1)),hi(.01,()=>{},9*.1+.75,()=>{ne=!1,De()}),De()}}function YT(i,e){const t=i.filter(n=>!n.faceUp);if(!t.length){e();return}ne=!0,t.forEach((n,s)=>{hi(.42,r=>{n.flip.rotation.z=Math.PI*(1-Rs(r)),n.root.position.y=ct+.002+Bn+Math.sin(r*Math.PI)*.05},s*.1,()=>{n.faceUp=!0,n.root.position.y=ct+.002+Bn,s===t.length-1&&(Me.flip(),e())})})}function $T(){if(ne=!1,V.phase==="showdown"){const i=V.roundNet;i>0?Me.win((V.result?.blindOdds??0)>=10||(V.result?.tripsOdds??0)>=30):!V.folded&&i<0&&Me.lose()}De()}function om(i){if(ne||!V.deciding)return;if(performance.now()<xl){Hl++;return}const e=V.phase;let t,n=!1;const s=V.revealed;if(i==="pass")t=e==="river"?"fold":"check",gf(t),n=e==="river"?V.fold():V.check();else{const a=i==="bet3"?3:e==="preflop"?4:e==="flop"?2:1;if(t="bet"+a,!V.canBet(a)){De();return}gf(t),n=V.bet(a)}if(!n)return;R.bankroll=V.bankroll,i==="pass"?Me.pull():Me.chip(),Dn(),De();const r=[];for(let a=s;a<V.revealed;a++)r.push(yl(a));V.phase==="showdown"&&!V.folded&&r.push(ns[0],ns[1]),YT(r,$T)}function ZT(){ne||V.phase!=="showdown"||(V.nextHand(),Hn(),nd(),Me.click(),De())}function lm(){!vt()||ne||V.toggleTrips()&&(Me.chip(),De())}let Li=null,Wo=null;function ql(){if(!vt()||!V.deciding||ne||V.player.length!==2)return null;const i=V.phase,e=i+"|"+V.player.map(Ai).join("")+"|"+V.board.slice(0,V.revealed).map(Ai).join("")+"|"+V.ante;if(Wo&&Wo.sig===e)return Wo.ev;const t=xM(i,V.player,V.board.slice(0,V.revealed),V.ante);return Wo={sig:e,ev:t},t}function gf(i){if(!Sn()||pt!=="quiz")return;const e=ql();if(!e)return;const t=e.tie||i===e.optimal;let n=0;t||(n=e.street==="river"?e.edgeUnits:i==="bet3"&&e.optimal==="bet4"?.5:1);const s=[...V.player,...V.board.slice(0,V.revealed)].map(Ai).join(" ");Li={t:new Date().toISOString(),spot:"center",bet:e.street==="preflop"?1:2,cards:s,choice:i,optimal:e.optimal,tie:e.tie,grade:t?"optimal":"mistake",evLostUnits:n,evLostDollars:n*V.ante,holdEV:e.betEV??0,unit:V.ante,reason:"Desert Hold'em "+e.street+" · "+e.reason},xn=Li,Gu(_n,Li),Vl()}const hu=i=>vM(i);function cm(i){let e="";return i.street==="river"&&i.betEV!==null&&(e=i.tie?" (break-even)":" ("+(i.optimal==="bet1"?"+":"saves ")+Qi(i.edgeDollars)+" EV)"),"Coach: "+hu(i.optimal)+e+" · "+i.reason}function um(i){return i.grade==="optimal"?"✓ Optimal"+(i.tie?" · break-even, either choice":" · "+hu(i.choice)):"✗ Mistake · optimal was "+hu(i.optimal)+(i.evLostDollars>0?" · −"+Qi(i.evLostDollars)+" EV":"")}function JT(i){return i.optimal==="bet3"?"bet3":i.optimal==="check"||i.optimal==="fold"?"pull":"ride"}function QT(){const i=U("coach"),e=U("pull"),t=U("ride"),n=U("bet3");e.classList.remove("coach-hint"),t.classList.remove("coach-hint"),n.classList.remove("coach-hint");const s=V.deciding&&!ne;let r="",a="";if(Sn()&&pt==="learn"&&s){const o=ql();o&&(r=cm(o),a=o.tie?"tie":"",U(JT(o)).classList.add("coach-hint"))}else Sn()&&pt==="quiz"&&(Li&&(s||V.phase==="showdown"||ne)?(r=um(Li),a="quiz "+(Li.grade==="optimal"?"good":"bad")):s&&(r="Quiz: choose your play, the grade shows after you choose",a="quiz"));i.hidden=!r,i.textContent!==r&&(i.textContent=r),i.className="coachbar"+(a?" "+a:""),i.dataset.coach=pt}function jT(){if(!Sn()||!os())return"";const i=V.deciding&&!ne;if(pt==="learn"&&i){const e=ql();return e?cm(e).toUpperCase():""}if(pt==="quiz"){if(Li&&(i||V.phase==="showdown"))return("QUIZ "+um(Li)).toUpperCase();if(i)return"QUIZ: CHOOSE YOUR PLAY, GRADE SHOWS AFTER YOU CHOOSE"}return""}function eE(){const i=U("tray"),e=V.phase,t=!ne&&V.player.length===2&&e!=="betting";if(i.hidden=!t,!t){Yi="",Hr();return}const n=e==="showdown",s=n&&!V.folded,r=V.dealer.map(d=>Wi(s?$i(d):null)).join(""),a=V.board.map((d,h)=>Wi(h<V.revealed?$i(d):null)).join(""),o=V.player.map(d=>Wi($i(d))).join(""),l=n?Ji([...V.player,...V.board]).name.toUpperCase():"";let c='<div class="traybox dh'+(n?" show":"")+'"><div class="srow comm"><span class="sname">DEALER</span><div class="grp">'+r+'</div></div><div class="srow comm"><span class="sname">BOARD</span><div class="grp">'+a+'</div></div><div class="srow"><span class="sname">YOU</span><div class="grp">'+o+"</div>"+(n&&V.result?'<span class="badge '+(V.roundNet>0?"win":"lose")+'">'+(V.folded?"Folded":l)+"</span>":"")+"</div></div>";c=c.replace("traybox dh","traybox dh show");const u="dh"+e+c;u!==Yi&&(Yi=u,i.innerHTML=c),i.classList.toggle("show",!0),Hr()}let Vc="";function tE(i){const e=U("sidebets");if(e.hidden=!i,!i){Vc="",wa="",qs="",e.innerHTML="";return}const t="trips:"+(V.tripsOn?1:0)+":"+V.unit+":"+(ne?1:0);if(t===Vc)return;Vc=t,wa="",qs="",e.innerHTML="";const n=document.createElement("button");n.className="sbpill"+(V.tripsOn?" on":""),n.dataset.side="mesaTrips",n.disabled=ne,n.setAttribute("aria-label","Mesa Trips side bet "+(V.tripsOn?re(V.unit):"off")),n.innerHTML='<span class="sn"></span><span class="sv"></span>',n.querySelector(".sn").textContent="Mesa Trips",n.querySelector(".sv").textContent=V.tripsOn?re(V.unit):"off",n.addEventListener("click",()=>{Me.unlock(),lm()}),e.appendChild(n)}function nE(){return V.phase==="preflop"?{ride:"BET 4× "+re(V.ante*4),bet3:!0,pull:"CHECK"}:V.phase==="flop"?{ride:"BET 2× "+re(V.ante*2),bet3:!1,pull:"CHECK"}:{ride:"BET 1× "+re(V.ante),bet3:!1,pull:"FOLD"}}function iE(){const i=V.phase,e=i==="betting",t=V.deciding,n=i==="showdown",s=V.needsRebuy,r=os();R.bankroll=V.bankroll,U("bankroll").textContent=re(V.bankroll),U("stake").textContent=re(e?0:V.inPlay),tE(e&&!s);let a=V.message;ne&&i!=="betting"&&i!=="showdown"&&V.revealed===0&&V.player.length===2&&!yl(0).root.visible&&(a="dealing…"),ne&&n&&(a="cards flip…"),ne&&t&&yl(0).root.visible&&(a="cards flip…"),U("status").textContent=a;for(const x of document.querySelectorAll("#chips .chip")){const E=Number(x.dataset.unit);x.classList.toggle("sel",E===V.unit),x.disabled=!e||ne}const o=U("deal");o.hidden=!e||s,o.textContent="deal "+re(V.postedCost),o.disabled=ne||!V.canDeal;const l=U("pull"),c=U("ride"),u=U("bet3"),d=nE();l.hidden=!t,c.hidden=!t,u.hidden=!(t&&d.bet3),l.disabled=ne,c.disabled=ne,u.disabled=ne,l.textContent=d.pull.toLowerCase(),c.textContent=d.ride.toLowerCase().replace("×","×"),u.textContent="bet 3× "+re(V.ante*3);const h=U("next"),f=U("rebuy");h.hidden=!n||s||ne,f.hidden=!(s&&!ne),U("mute").textContent=Me.muted?"sfx off":"sfx on",U("reset-settings").disabled=!fi();const g=re(yt);U("reset").textContent!=="reset "+g&&(U("reset").textContent="reset "+g,U("reset-settings").textContent="reset chips ("+g+")",U("rebuy").textContent="rebuy "+g),U("reset").disabled=!fi(),er(),U("hands").hidden=!0;for(const x of mi)switch(x.action){case"unit5":case"unit25":case"unit100":{const E=Number(x.action.slice(4));Ge(x,"$"+E,!0,e&&!ne,E===V.unit);break}case"mute":Ge(x,Me.muted?"SFX OFF":"SFX",!0,!0);break;case"music":Ge(x,et.enabled?"MUSIC ON":"MUSIC",!0,!0,et.enabled);break;case"musicNext":Ge(x,"NEXT ♫",!0,!0);break;case"tableDown":Ge(x,"TABLE − "+Es[Ft],ze.xr.isPresenting,Ft>0);break;case"tableUp":Ge(x,"TABLE + "+Es[Ft],ze.xr.isPresenting,Ft<Ur.length-1);break;case"reset":Ge(x,"RESET "+(yt>=1e3?"$"+yt/1e3+"K":re(yt)),ze.xr.isPresenting,fi());break;case"hands1":case"hands2":case"hands3":Ge(x,x.action.slice(5)+"H",!1);break;case"deal":Ge(x,"DEAL "+re(V.postedCost),e&&!s,V.canDeal);break;case"pull":Ge(x,d.pull,t,!ne);break;case"ride":Ge(x,d.ride,t,!ne);break;case"bet3":Ge(x,"BET 3× "+re(V.ante*3),t&&d.bet3,!ne);break;case"next":Ge(x,"NEXT HAND",n&&!s&&!ne);break;case"rebuy":Ge(x,"REBUY "+re(yt),s&&!ne);break;case"vrSettings":Ge(x,"SETTINGS",r,!0,rn&&Pn==="settings");break;case"vrSideBets":Ge(x,"TRIPS",r,e&&!ne,V.tripsOn);break;case"vrCoach":Ge(x,"COACH "+(Nn()?pt.toUpperCase():"OFF"),r,!0,Sn());break;default:String(x.action).startsWith("side:")&&Ge(x,x.label,!1)}for(const x of $n)wm(Vr.get(x),x,!1);rn&&!r&&as(),qt.visible=rn&&r,rs();let v="DESERT HOLD'EM · POST ANTE + BLIND, THEN DEAL",m="ante "+re(V.unit)+" + blind "+re(V.unit)+(V.tripsOn?"  ·  mesa trips "+re(V.unit):"")+"  ·  bankroll "+re(V.bankroll),p=null;if(t&&!ne){v=i==="preflop"?"PREFLOP: BET 4×, BET 3× OR CHECK":i==="flop"?"FLOP: BET 2× OR CHECK":"RIVER: BET 1× OR FOLD";const x=V.board.slice(0,V.revealed);m=(x.length>=3?Ji([...V.player,...x]).name:V.player[0].rank===V.player[1].rank?"pocket "+ii(V.player[0].rank)+ii(V.player[1].rank):V.player.map($i).join(" "))+"  ·  ante + blind "+re(V.ante+V.blind)+(V.trips?"  ·  mesa trips "+re(V.trips):"")}if(n&&!ne&&V.result){v=V.result.text.toUpperCase(),p=V.folded?null:V.result.playerHand.name;const x=V.roundNet;m="net "+(x>=0?"+":"−")+re(Math.abs(x))+"  ·  bankroll "+re(V.bankroll)}s&&e?(v="OUT OF CHIPS",m="press rebuy"):e&&!V.canDeal&&(v="NOT ENOUGH CHIPS FOR ANTE + BLIND + 4× PLAY",m="lower the chip or reset chips"),Bl.draw(v,m,p,"DESERT HOLD'EM  ·  HEADS-UP VS DEALER",sE),ad(jT()),QT(),wr.hidden=!0,eE(),Qa()}const sE=[["Blind: Royal Flush","500 : 1"],["Blind: Straight Flush","50 : 1"],["Blind: Four of a Kind","10 : 1"],["Blind: Full House","3 : 1"],["Blind: Flush","3 : 2"],["Blind: Straight","1 : 1"],["Dealer qualifies","Pair or better"],["Mesa Trips: Royal Flush","50 : 1"],["Mesa Trips: Straight Flush","40 : 1"],["Mesa Trips: Four of a Kind","30 : 1"]];function De(){if(vt()){iE();return}if(xt()){kT(),U("bet3").hidden=!0,mf();return}U("bet3").hidden=!0,mf();const i=R.phase,e=i==="betting",t=i==="decision1"||i==="decision2",n=i==="showdown",s=R.needsRebuy,r=R.dealCost,a=os();U("bankroll").textContent=re(R.bankroll);const o=R.sidePlaced.reduce((T,_)=>T+(Ms(_.id).perHand?_.wager*_.hands:_.wager),0)-R.sideResults.reduce((T,_)=>T+_.wager,0);U("stake").textContent=re(e?0:R.activeStake+Math.max(0,o)),rE(e&&!s);let l=R.message;ne&&i==="decision1"&&si.some(T=>Ds[T][0].root.visible)&&(l="dealing…"),ne&&i==="showdown"&&(l="flipping the last card…"),U("status").textContent=l;for(const T of document.querySelectorAll("#chips .chip")){const _=Number(T.dataset.unit);T.classList.toggle("sel",_===R.unit),T.disabled=!e||ne}const c=U("deal");c.hidden=!e||s,c.textContent="deal "+re(r),c.disabled=ne||!R.canDeal;const u=U("pull"),d=U("ride");u.hidden=!t,d.hidden=!t,u.disabled=ne,d.disabled=ne,u.textContent=i==="decision2"?"pull bet 2":"pull bet 1",d.textContent="hold bet";const h=U("next"),f=U("rebuy");h.hidden=!n||s||ne,f.hidden=!(s&&!ne),U("mute").textContent=Me.muted?"sfx off":"sfx on",U("reset-settings").disabled=!fi();const g=re(yt);U("reset").textContent!=="reset "+g&&(U("reset").textContent="reset "+g,U("reset-settings").textContent="reset chips ("+g+")",U("rebuy").textContent="rebuy "+g),U("reset").disabled=!fi(),er();for(const T of document.querySelectorAll("#hands button")){const _=Number(T.dataset.hands);T.classList.toggle("sel",_===R.handCount),T.disabled=!e||ne,T.hidden=!e}U("hands").hidden=!e;for(const T of mi)switch(T.action){case"unit5":case"unit25":case"unit100":{const _=Number(T.action.slice(4));Ge(T,"$"+_,!0,e&&!ne,_===R.unit);break}case"mute":Ge(T,Me.muted?"SFX OFF":"SFX",!0,!0);break;case"music":Ge(T,et.enabled?"MUSIC ON":"MUSIC",!0,!0,et.enabled);break;case"musicNext":Ge(T,"NEXT ♫",!0,!0);break;case"tableDown":Ge(T,"TABLE − "+Es[Ft],ze.xr.isPresenting,Ft>0);break;case"tableUp":Ge(T,"TABLE + "+Es[Ft],ze.xr.isPresenting,Ft<Ur.length-1);break;case"reset":Ge(T,"RESET "+(yt>=1e3?"$"+yt/1e3+"K":re(yt)),ze.xr.isPresenting,fi());break;case"hands1":case"hands2":case"hands3":{const _=Number(T.action.slice(5));Ge(T,_+"H",e,!ne,_===R.handCount);break}case"deal":Ge(T,"DEAL "+re(r),e&&!s,R.canDeal);break;case"pull":Ge(T,i==="decision2"?"PULL BET 2":"PULL BET 1",t,!ne);break;case"ride":Ge(T,"HOLD BET",t,!ne);break;case"next":Ge(T,"NEXT HAND",n&&!s&&!ne);break;case"rebuy":Ge(T,"REBUY "+re(yt),s&&!ne);break;case"vrSettings":Ge(T,"SETTINGS",a,!0,rn&&Pn==="settings");break;case"vrSideBets":Ge(T,"SIDE BETS",a,!0,rn&&Pn==="side");break;case"vrCoach":Ge(T,"COACH "+(Nn()?pt.toUpperCase():"OFF"),a,!0,Sn());break}{const T=R.liveSideBets;_E(T);for(const _ of $n)wm(Vr.get(_),_,a&&T.includes(_)&&e&&!s);rn&&!a&&as(),qt.visible=rn&&a,rs()}let v="PLACE 3 EQUAL BETS, THEN DEAL",m="bankroll "+re(R.bankroll)+"  ·  "+re(R.unit)+" per circle",p=null;const x=R.spots.length>1,E=R.current,b=x&&E?"HAND "+(R.activeIndex+1)+"/"+R.spots.length+" ("+E.spot.toUpperCase()+"): ":"";if(i==="decision1"&&(v=b+(x?"":"YOUR 3 CARDS: ")+"PULL BET 1 OR HOLD BET",m="on table "+re(R.activeStake)+"  ·  bankroll "+re(R.bankroll)),i==="decision1"&&R.sideResults.length&&(m=BT()),i==="decision2"&&(v=b+(x?"":"FIRST COMMUNITY CARD: ")+"PULL BET 2 OR HOLD BET",m="on table "+re(R.activeStake)+"  ·  bankroll "+re(R.bankroll)),n&&!ne&&R.spots.length){!x&&R.spots[0].result?(v=R.spots[0].result.text.toUpperCase(),p=R.spots[0].result.hand.name):v=R.spots.map(_=>_.spot.toUpperCase()+": "+(_.result&&_.result.hand.odds>0?_.result.hand.name.toUpperCase()+" +"+re(_.result.returned):"NO WIN")).join("  ·  ");const T=R.roundNet;m="paid "+re(R.roundReturned)+"  ·  round net "+(T>=0?"+":"−")+re(Math.abs(T))+"  ·  bankroll "+re(R.bankroll)+(s?"  ·  rebuy $1,000":"")}s&&e?(v="OUT OF CHIPS",m="press rebuy $1,000"):e&&!R.canDeal?(v="NOT ENOUGH CHIPS FOR "+R.handCount+(R.handCount===1?" HAND":" HANDS"),m="lower the bet, pick fewer hands, or reset $1,000"):e&&(m=R.handCount+(R.handCount===1?" hand":" hands")+"  ·  "+re(R.unit)+" per circle  ·  deal "+re(R.dealCost));const w=IT();Bl.draw(v,m,p),ad(w),DT(),n&&R.result&&!ne?(wr.hidden=!0,wr.textContent=R.result.text,wr.classList.toggle("lose",R.result.hand.odds===0)):wr.hidden=!0,FT()}let qs="";function rE(i){const e=U("sidebets"),t=R.liveSideBets,n=i&&t.length>0;if(e.hidden=!n,!n){qs="",e.innerHTML="";return}const s=t.map(r=>r+":"+R.sideWager[r]+":"+R.handCount+":"+(ne?1:0)).join("|");if(s!==qs){qs=s,e.innerHTML="";for(const r of t){const a=Ms(r),o=R.sideWager[r],l=document.createElement("button");l.className="sbpill"+(o>0?" on":""),l.dataset.side=r,l.disabled=ne,l.setAttribute("aria-label",a.name+" side bet "+(o>0?re(o):"off"));const c=a.perHand&&R.handCount>1?" ×"+R.handCount:"";l.innerHTML='<span class="sn"></span><span class="sv"></span>',l.querySelector(".sn").textContent=a.name,l.querySelector(".sv").textContent=o>0?re(o)+c:"off",l.title=a.perHand&&R.handCount>1&&o>0?a.name+" "+re(o)+" per hand = "+re(o*R.handCount):a.desc,l.addEventListener("click",()=>{Me.unlock(),!ne&&R.cycleSideBet(r)&&(Me.chip(),De())}),e.appendChild(l)}}}function Kl(){const i=U("sidebet-toggles");i.innerHTML="";for(const e of Nl){const t=R.sideActive[e.id],n=document.createElement("div");n.className="sbrow",n.dataset.side=e.id,n.innerHTML='<div class="sbtxt"><b></b><small></small></div><button class="sbtoggle"></button>',n.querySelector("b").textContent=e.name,n.querySelector("small").textContent=e.desc+(e.id==="tripleMesa"?" · 3-hand mode only":e.perHand?" · per hand":" · once per deal");const s=n.querySelector("button");s.dataset.side=e.id,s.textContent=t?"on":"off",s.setAttribute("aria-pressed",String(t)),s.setAttribute("aria-label",e.name+" side bet "+(t?"on":"off")),s.addEventListener("click",()=>{Me.unlock(),R.setSideActive(e.id,!R.sideActive[e.id]),Wp(),Me.click(),Kl(),Yl(),De()}),i.appendChild(n)}}function Yl(){const i=U("paytable-sidebets");i.innerHTML="";for(const e of Nl){const t=R.sideActive[e.id],n=document.createElement("div");n.className="sbpay",n.dataset.side=e.id;const s=e.id==="tripleMesa"?"3-hand mode only":e.perHand?"per hand":"once per deal";n.innerHTML='<div class="sbpn"><span></span><span class="'+(t?"on":"off")+'">'+(t?"● active":"○ off")+"</span></div><table></table>",n.querySelector(".sbpn span").textContent=e.name+" ("+s+")",n.querySelector("table").innerHTML=e.pays.map(([r,a])=>"<tr><td>"+r+"</td><td>"+a+" : 1</td></tr>").join(""),i.appendChild(n)}}const bl=new Vf,Ml=new We;let Gr=null;function aE(i,e){if(!qt.visible)return;Ml.set(i/innerWidth*2-1,-(e/innerHeight)*2+1),bl.setFromCamera(Ml,Tt);const t=Om(bl);return t.panelHit?t.panel:void 0}function dm(i,e){Ml.set(i/innerWidth*2-1,-(e/innerHeight)*2+1),bl.setFromCamera(Ml,Tt);const t=bl.intersectObjects(mi.filter(s=>s.mesh.visible).map(s=>s.mesh),!1);if(!t.length)return null;const n=mi.find(s=>s.mesh===t[0].object)??null;return n&&n.enabled?n:null}const oE=10,jn=new Map;let Pt=null,Gi=null;function hm(){const[i,e]=[...jn.values()];return Math.hypot(i.x-e.x,i.y-e.y)}function lE(i){Pt={x:i.x,y:i.y,yaw:Ys,pitch:$s,moved:Pt?.moved??!1,multi:Pt?.multi??!1}}function cE(i){sn==="sit"?Zs=Vi(Zs+i,Vu,Wu):Ri=Vi(Ri+i*22,Ss()*.62,Ss()*1.2)}es.addEventListener("pointerdown",i=>{if(Me.unlock(),!ze.xr.isPresenting&&!(i.pointerType==="mouse"&&i.button!==0)){jn.set(i.pointerId,{x:i.clientX,y:i.clientY});try{es.setPointerCapture(i.pointerId)}catch{}jn.size===1?(Pt={x:i.clientX,y:i.clientY,yaw:Ys,pitch:$s,moved:!1,multi:!1},Gi=null):jn.size===2&&(Pt&&(Pt.multi=!0),Gi={dist:hm(),zoom:Zs,fov:Ri})}});es.addEventListener("pointermove",i=>{if(ze.xr.isPresenting)return;const e=jn.get(i.pointerId);if(!e){if(i.pointerType==="mouse"){const s=dm(i.clientX,i.clientY);s!==Gr&&(Gr=s,es.style.cursor=s?"pointer":"grab",De())}return}if(e.x=i.clientX,e.y=i.clientY,jn.size>=2&&Gi){const s=hm();sn==="sit"?Zs=Vi(Gi.zoom+(Gi.dist-s)*.004,Vu,Wu):Ri=Vi(Gi.fov*(Gi.dist/Math.max(1,s)),Ss()*.62,Ss()*1.2);return}if(!Pt||jn.size!==1)return;const t=i.clientX-Pt.x,n=i.clientY-Pt.y;if(!Pt.moved&&Math.hypot(t,n)>oE&&(Pt.moved=!0),Pt.moved&&!Pt.multi&&!nn){const s=.0042*(ui/Ss()),r=sn==="walk"?Math.PI:1.35;let a=Pt.yaw+t*s;if(sn==="sit"){const c=Ip(Pi).yaw;a=c+Vi(Xu(a-c),-r,r)}Ys=a;const[o,l]=sn==="walk"?[-1.2,.55]:[-1.15,.2];$s=Vi(Pt.pitch-n*s*.8,o,l)}});function fm(i,e){if(!jn.has(i.pointerId))return;const t=jn.size===1;if(jn.delete(i.pointerId),t){if(!e&&Pt&&!Pt.moved&&!Pt.multi&&!ze.xr.isPresenting){const n=nr?aE(i.clientX,i.clientY):void 0;if(n){Am(n);return}if(n===null)return;const s=dm(i.clientX,i.clientY);s&&(Rm(s),Un(s.action))}Pt=null,Gi=null}else if(jn.size===1){Gi=null;const n=[...jn.values()][0];Pt&&(Pt.multi=!0),lE(n),Pt&&(Pt.multi=!0)}}es.addEventListener("pointerup",i=>fm(i,!1));es.addEventListener("pointercancel",i=>fm(i,!0));es.addEventListener("wheel",i=>{ze.xr.isPresenting||(i.preventDefault(),cE(Math.sign(i.deltaY)*Math.min(.12,Math.abs(i.deltaY)*.0012)))},{passive:!1});es.addEventListener("contextmenu",i=>i.preventDefault());for(const i of document.querySelectorAll("#viewbar [data-seat]"))i.addEventListener("click",()=>{Me.unlock(),Ja=!0,Ha(i.dataset.seat)});U("stand").addEventListener("click",()=>{Me.unlock(),jM()});U("sit").addEventListener("click",()=>{Me.unlock(),Ha(Pi)});const zr=U("stick"),pm=U("knob");let ja=null;function mm(i){const e=zr.getBoundingClientRect(),t=e.width*.34;let n=i.clientX-(e.left+e.width/2),s=i.clientY-(e.top+e.height/2);const r=Math.hypot(n,s);r>t&&(n=n/r*t,s=s/r*t),pm.style.transform="translate("+n+"px,"+s+"px)";const a=Math.min(1,r/t),o=.12,l=a<o?0:(a-o)/(1-o);Or.x=r?n/r*l:0,Or.y=r?-(s/r)*l:0}function $l(){ja=null,Or.x=Or.y=0,pm.style.transform=""}zr.addEventListener("pointerdown",i=>{i.preventDefault(),ja=i.pointerId;try{zr.setPointerCapture(i.pointerId)}catch{}mm(i)});zr.addEventListener("pointermove",i=>{i.pointerId===ja&&mm(i)});zr.addEventListener("pointerup",i=>{i.pointerId===ja&&$l()});zr.addEventListener("pointercancel",i=>{i.pointerId===ja&&$l()});const uE=["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"];addEventListener("keydown",i=>{if(sn!=="walk"||ze.xr.isPresenting)return;const e=i.key.toLowerCase();uE.includes(e)&&i.target?.tagName!=="INPUT"&&(i.preventDefault(),Yn.add(e))});addEventListener("keyup",i=>Yn.delete(i.key.toLowerCase()));addEventListener("blur",()=>{Yn.clear(),$l()});U("deal").addEventListener("click",()=>Un("deal"));U("pull").addEventListener("click",()=>Un("pull"));U("ride").addEventListener("click",()=>Un("ride"));U("bet3").addEventListener("click",()=>Un("bet3"));U("next").addEventListener("click",()=>Un("next"));U("rebuy").addEventListener("click",()=>Un("rebuy"));U("reset").addEventListener("click",()=>{Me.unlock(),$r()});U("reset-settings").addEventListener("click",()=>{Me.unlock(),$r(),De()});U("mute").addEventListener("click",()=>Un("mute"));U("music").addEventListener("click",()=>Un("music"));U("music-next").addEventListener("click",()=>Un("musicNext"));for(const i of document.querySelectorAll("#chips .chip"))i.addEventListener("click",()=>Zo(Number(i.dataset.unit)));for(const i of document.querySelectorAll("#hands button"))i.addEventListener("click",()=>{Me.unlock(),Jo(Number(i.dataset.hands))});U("paytable-btn").addEventListener("click",()=>{Yl(),Qu(),U("paytable").hidden=!1});U("paytable-close").addEventListener("click",()=>{U("paytable").hidden=!0});U("paytable").addEventListener("click",i=>{i.target===U("paytable")&&(U("paytable").hidden=!0)});let un="All",gm="";function _m(){U("player").hidden=!0,U("settings").hidden=!1,Kl(),er()}function dE(){U("settings").hidden=!0,U("player").hidden=!1,eo(),er()}function Zr(){U("settings").hidden=!0,U("player").hidden=!0,U("trainer").hidden=!0,U("upgrade").hidden=!0,U("terms").hidden=!0}function hE(i){const e=gn[i];if(un!=="All"&&e.genre!==un)return!1;const t=gm.trim().toLowerCase();return t?(e.title+" "+e.genre+" "+e.album).toLowerCase().includes(t):!0}function id(){const i=U("genres");i.innerHTML="";for(const e of["All",...cp]){const t=document.createElement("button");t.className="gpill"+(e===un?" sel":""),t.dataset.genre=e,t.textContent=e,t.setAttribute("aria-pressed",String(e===un)),t.addEventListener("click",()=>{un=e,id(),eo()}),i.appendChild(t)}}function eo(){const i=U("tracklist");i.innerHTML="";let e=0;gn.forEach((t,n)=>{if(!hE(n))return;e++;const s=document.createElement("button");s.dataset.index=String(n),s.setAttribute("role","listitem");const r=n===et.index;s.className=r?"active":"",s.innerHTML='<span class="tt"></span><span class="genre"></span>';const a=s.querySelector(".tt");a.textContent=t.title;const o=document.createElement("small");o.textContent=t.album,a.appendChild(o),s.querySelector(".genre").textContent=t.genre,s.addEventListener("click",()=>{et.playIndex(n)}),i.appendChild(s)}),U("noresults").hidden=e>0}function fE(){const i=et.track;U("np-title").textContent=i.title,U("np-genre").textContent=i.genre;const e=U("np-play");e.textContent=et.enabled?"pause":"play",e.classList.toggle("on",et.enabled);const t=U("np-vol"),n=String(Math.round(et.el.volume*100));t.value!==n&&(t.value=n);for(const s of document.querySelectorAll("#tracklist button"))s.classList.toggle("active",Number(s.dataset.index)===et.index)}U("settings-btn").addEventListener("click",()=>{Me.unlock(),_m()});U("settings-close").addEventListener("click",Zr);U("settings").addEventListener("click",i=>{i.target===U("settings")&&Zr()});U("open-player").addEventListener("click",dE);U("player-close").addEventListener("click",Zr);U("player").addEventListener("click",i=>{i.target===U("player")&&Zr()});U("np-play").addEventListener("click",()=>Un("music"));U("np-next").addEventListener("click",()=>Un("musicNext"));U("np-prev").addEventListener("click",()=>{et.prev()});U("np-vol").addEventListener("input",i=>{et.setVolume(Number(i.target.value)/100)});U("search").addEventListener("input",i=>{gm=i.target.value,eo()});addEventListener("keydown",i=>{i.key==="Escape"&&Zr()});id();eo();Kl();Yl();let fu=null;function Zl(i){return Nn()?!0:(U("upgrade").hidden=!1,!1)}function xm(i){zl=i,is(Zp,i?"1":"0"),!i&&In&&(In=!1,is(ju,"0")),ss(),De()}function sd(i){i!=="off"&&!Zl()||(pt=i,xn=null,is(Yp,i),ss(),De())}function vm(i){i&&!Zl()||(In=i,is(ju,i?"1":"0"),ss())}function Sm(i){ed.includes(i)&&(yt=i,is(Jp,String(i)),ne||$r(),ss(),De())}function ym(){fu=U("settings").hidden?null:"settings",Zr(),U("trainer").hidden=!1,ss()}function bm(){U("trainer").hidden=!0,fu==="settings"&&_m(),fu=null}function ss(){const i=!Nn();U("pro-status").textContent=i?"free view":"pro preview active",U("pro-status").classList.toggle("free",i),U("pro-toggle").textContent=i?"preview pro (test unlock)":"switch to free view";const e=i?"off":pt;for(const s of document.querySelectorAll("button[data-coach]")){const r=s.dataset.coach;s.classList.toggle("sel",r===e),s.classList.toggle("locked",i&&r!=="off"),s.setAttribute("aria-pressed",String(r===e))}for(const s of["turbo","turbo-trainer"]){const r=U(s);r.textContent=In&&!i?"on":"off",r.setAttribute("aria-pressed",String(In&&!i)),r.classList.toggle("sel",In&&!i)}for(const s of document.querySelectorAll("button[data-bank]")){const r=Number(s.dataset.bank)===yt;s.classList.toggle("sel",r),s.setAttribute("aria-pressed",String(r))}const t=Ep(_n);U("st-acc").textContent=t===null?"—":Math.round(t)+"%",U("st-graded").textContent=String(_n.graded),U("st-streak").textContent=String(_n.streak),U("st-mistakes").textContent=String(_n.mistakes),U("st-evlost").textContent=Qi(_n.evLostDollars);const n=U("decision-log");if(n.innerHTML="",!_n.log.length){const s=document.createElement("div");s.className="dempty",s.textContent="no graded decisions yet · set coach mode to quiz and play a hand",n.appendChild(s)}for(const s of[..._n.log].reverse()){const r=document.createElement("div");r.className="drow "+s.grade,r.dataset.grade=s.grade;const a=document.createElement("b");a.textContent=(s.grade==="optimal"?"✓ ":"✗ ")+s.spot+" · bet "+s.bet+" · "+s.cards+" · you: "+s.choice;const o=document.createElement("small");o.textContent=(s.grade==="optimal"?"optimal":"optimal was "+s.optimal+" · −"+Qi(s.evLostDollars)+" EV")+" · "+s.reason,r.append(a,o),n.appendChild(r)}U("mr-state").textContent=Wa?"passthrough available":"quest 3 / 3s in the headset browser"}function pE(){if(!Zl())return;const i=new Blob([YM(_n.log)],{type:"text/csv;charset=utf-8"}),e=document.createElement("a");e.href=URL.createObjectURL(i),e.download="mesa-nights-poker-hand-history.csv",document.body.appendChild(e),e.click(),setTimeout(()=>{URL.revokeObjectURL(e.href),e.remove()},1e3)}for(const i of document.querySelectorAll("button[data-coach]"))i.addEventListener("click",()=>{Me.unlock(),sd(i.dataset.coach)});for(const i of document.querySelectorAll("button[data-bank]"))i.addEventListener("click",()=>{Me.unlock(),Sm(Number(i.dataset.bank))});for(const i of["turbo","turbo-trainer"])U(i).addEventListener("click",()=>{Me.unlock(),vm(!(In&&Nn()))});U("pro-toggle").addEventListener("click",()=>{Me.unlock(),xm(!zl)});U("open-trainer").addEventListener("click",()=>{Me.unlock(),ym()});U("coach").addEventListener("click",()=>{Me.unlock(),ym()});U("trainer-close").addEventListener("click",bm);U("trainer").addEventListener("click",i=>{i.target===U("trainer")&&bm()});U("reset-stats").addEventListener("click",()=>{_n=Hu(),xn=null,Vl(),ss(),De()});U("export-csv").addEventListener("click",pE);U("upgrade-close").addEventListener("click",()=>{U("upgrade").hidden=!0});U("upgrade").addEventListener("click",i=>{i.target===U("upgrade")&&(U("upgrade").hidden=!0)});U("preview-pro").addEventListener("click",()=>{za||(xm(!0),U("upgrade").hidden=!0)});U("open-terms").addEventListener("click",()=>{U("terms").hidden=!1});U("terms-close").addEventListener("click",()=>{U("terms").hidden=!0});U("terms-ok").addEventListener("click",()=>{U("terms").hidden=!0});U("terms").addEventListener("click",i=>{i.target===U("terms")&&(U("terms").hidden=!0)});let nr=!1;const os=()=>ze.xr.isPresenting||nr,mE=-(Math.PI/2-Qs.degToRad(18)),Vr=new Map;for(const i of $n){const e=Ot("side:"+i,Ms(i).name.toUpperCase(),"dark",0,.8,.43,.25,.125);e.mesh.rotation.x=mE,e.mesh.position.y=.9,e.mesh.visible=!1,Vr.set(i,e)}const Mm=Ot("vrSettings","SETTINGS","gold",.56,.86,.3,.2,.08),Tm=Ot("vrSideBets","SIDE BETS","gold",-.56,.86,.3,.2,.08),Em=Ot("vrCoach","COACH OFF","dark",.46,.8,-.2,.2,.06);for(const i of[Mm,Tm,Em])i.mesh.visible=!1;const Tl=new Map;function gE(i,e,t,n,s){const r=document.createElement("canvas");r.width=512,r.height=256;const a=r.getContext("2d");a.fillStyle=s?"#ffe28a":t?"#1f7a45":"#10131c",a.beginPath(),a.roundRect(6,6,500,244,36),a.fill(),a.lineWidth=n||s?18:10,a.strokeStyle=n||s?"#ffffff":t?"#ffe28a":"#f3d58a",a.beginPath(),a.roundRect(6,6,500,244,36),a.stroke(),a.textAlign="center",a.textBaseline="middle",a.fillStyle=s?"#1a1206":"#ffffff",a.font="bold 64px Arial, sans-serif";let o=64;for(;a.measureText(i).width>460&&o>36;)o-=2,a.font="bold "+o+"px Arial, sans-serif";a.fillText(i,256,84),a.fillStyle=s?"#1a1206":t?"#ffe28a":"#cfd6e6",a.font="bold 78px Arial, sans-serif",a.fillText(e,256,180);const l=new js(r);return l.colorSpace=Dt,l.anisotropy=4,l}let pu=null;function wm(i,e,t){if(i.mesh.visible=t,i.enabled=t&&R.phase==="betting"&&!ne,!t)return;const n=R.sideWager[e],s=n>0?"$"+n:"OFF",r=Gr===i,a=pu===i,o=[s,r,a,i.enabled].join("|");if(Tl.get(i)!==o){Tl.set(i,o);const l=i.mesh.material;l.map?.dispose(),l.map=gE(Ms(e).name.toUpperCase(),s,n>0,r,a),l.needsUpdate=!0,i.label=Ms(e).name.toUpperCase()+" "+s}i.mesh.material.opacity=i.enabled?1:.5}function _E(i){const e=i.length;if(!e)return;const t=Math.min(.27,1.3/e),n=Math.min(.25,t-.02);i.forEach((s,r)=>{const a=Vr.get(s);a.mesh.position.x=(r-(e-1)/2)*t,a.mesh.scale.set(n/.25,1,1)})}let rn=!1,Pn="music";const ln=1280,Ks=860,Jl=document.createElement("canvas");Jl.width=ln;Jl.height=Ks;const Ql=new js(Jl);Ql.colorSpace=Dt;Ql.anisotropy=4;const qt=new at(new vn(.78,.78*Ks/ln),new kt({map:Ql,transparent:!0}));qt.position.set(0,1.06,.1);qt.rotation.x=-Qs.degToRad(14);qt.visible=!1;qt.renderOrder=6;qt.material.depthTest=!1;Za.add(qt);let jl=[],Va=null,El=null,mu="";function mn(i,e,t,n,s,r,a,o={}){jl.push({id:e,x:t,y:n,w:s,h:r});const l=!!o.active,c=Va===e,u=El===e,d=o.style??"dark";i.fillStyle=u?"#ffe28a":l?"#f0c860":d==="gold"?"#b8862c":d==="green"?"#1f8f4e":d==="red"?"#a8322c":"#262c3c",i.beginPath(),i.roundRect(t,n,s,r,22),i.fill(),i.lineWidth=c||u?10:5,i.strokeStyle=c||u||l?"#ffffff":"#f3d58a",i.beginPath(),i.roundRect(t,n,s,r,22),i.stroke(),i.fillStyle=u||l?"#1a1206":"#ffffff",i.globalAlpha=o.disabled?.45:1,i.font="bold "+(o.font??46)+"px Arial, sans-serif",i.textAlign="center",i.textBaseline="middle";let h=o.font??46;for(;i.measureText(a).width>s-28&&h>26;)h-=2,i.font="bold "+h+"px Arial, sans-serif";i.fillText(a,t+s/2,n+r/2+2),i.globalAlpha=1}function rs(i=!1){if(!rn)return;const e=et.state(),t=JSON.stringify([Pn,Va,El,e.enabled,e.index,e.volume,un,R.sideActive,pt,Nn(),In,Ft,yt,R.phase,ne,pi,zt,J.phase,J.cactusOn,V.phase,V.tripsOn]);if(!i&&t===mu)return;mu=t,jl=[];const n=Jl.getContext("2d");if(n.clearRect(0,0,ln,Ks),n.fillStyle="rgba(8, 14, 20, 0.96)",n.beginPath(),n.roundRect(4,4,ln-8,Ks-8,40),n.fill(),n.lineWidth=10,n.strokeStyle="#c8824f",n.beginPath(),n.roundRect(8,8,ln-16,Ks-16,38),n.stroke(),n.textAlign="left",n.textBaseline="middle",n.fillStyle="#f3d58a",n.font="bold 50px Georgia, serif",n.fillText("MESA NIGHTS CONTROLS",44,66),mn(n,"close",ln-230,26,190,80,"CLOSE",{style:"red",font:44}),[["music","MUSIC"],["side","SIDE BETS"],["settings","SETTINGS"]].forEach(([r,a],o)=>mn(n,"tab:"+r,44+o*400,126,380,86,a,{active:Pn===r,font:48})),Pn==="music"){n.fillStyle="#0b2a2b",n.beginPath(),n.roundRect(44,236,ln-88,190,24),n.fill(),n.strokeStyle="#d8b25e",n.lineWidth=4,n.beginPath(),n.roundRect(44,236,ln-88,190,24),n.stroke(),n.textAlign="center",n.fillStyle="#f3d58a",n.font="bold 36px Arial, sans-serif",n.fillText(e.enabled?"NOW PLAYING":"PAUSED  ·  NOW SELECTED",ln/2,276),n.fillStyle="#ffffff",n.font="bold 68px Arial, sans-serif";let r=68;for(;n.measureText(e.title).width>ln-140&&r>40;)r-=2,n.font="bold "+r+"px Arial, sans-serif";n.fillText(e.title,ln/2,342),n.fillStyle="#cfe8e0",n.font="bold 40px Arial, sans-serif",n.fillText(e.genre+"  ·  "+et.track.album,ln/2,398),mn(n,"prev",44,452,370,110,"◀ PREV",{font:52}),mn(n,"play",454,452,372,110,e.enabled?"❚❚ PAUSE":"▶ PLAY",{style:e.enabled?"green":"gold",active:!1,font:52}),mn(n,"next",866,452,370,110,"NEXT ▶",{font:52}),n.textAlign="left",n.fillStyle="#f3d58a",n.font="bold 44px Arial, sans-serif",n.fillText("VOLUME",60,640),mn(n,"volDown",300,586,170,108,"−",{font:72}),n.textAlign="center",n.fillStyle="#ffffff",n.font="bold 56px Arial, sans-serif",n.fillText(Math.round(e.volume*100)+"%",600,640),mn(n,"volUp",730,586,170,108,"+",{font:72}),n.textAlign="left",n.fillStyle="#f3d58a",n.font="bold 44px Arial, sans-serif",n.fillText("GENRE",60,770),mn(n,"genre",300,716,936,108,un.toUpperCase()+"   ▸",{font:48})}else if(Pn==="side")n.textAlign="left",n.fillStyle="#cfe8e0",n.font="bold 34px Arial, sans-serif",n.fillText("turn each desert side bet on or off · saved on this headset",50,244),Nl.forEach((r,a)=>{const o=272+a*112,l=R.sideActive[r.id];n.fillStyle="#ffffff",n.font="bold 50px Arial, sans-serif",n.textAlign="left",n.fillText(r.name.toUpperCase(),60,o+46),n.fillStyle="#b9c2d4",n.font="32px Arial, sans-serif",n.fillText(r.id==="tripleMesa"?"3-hand mode only":r.perHand?"per hand":"once per deal",62,o+88),mn(n,"side:"+r.id,880,o+8,356,96,l?"ON":"OFF",{active:l,font:52})});else{const r=!Nn();n.textAlign="left",n.fillStyle="#f3d58a",n.font="bold 32px Arial, sans-serif",n.fillText("GAME MODE",50,246);{const a=to(),o=250,l=ln-44-o,c=20,u=Math.min(470,(l-c*(a.length-1))/a.length),d=a.length>2?u+c:490;a.forEach((h,f)=>mn(n,"mode:"+h.id,o+f*d,222,a.length>2?u:470,58,h.short,{active:zt===h.id,font:a.length>2?30:34,disabled:ne}))}n.textAlign="left",n.fillStyle="#f3d58a",n.font="bold 38px Arial, sans-serif",n.fillText("COACH"+(r?" (PRO)":""),50,318),["off","learn","quiz"].forEach((a,o)=>mn(n,"coach:"+a,290+o*170,282,160,72,a.toUpperCase(),{active:(r?"off":pt)===a,font:38})),n.textAlign="left",n.fillStyle="#f3d58a",n.font="bold 38px Arial, sans-serif",n.fillText("TURBO"+(r?" (PRO)":""),830,318),mn(n,"turbo",990,282,246,72,In&&!r?"ON":"OFF",{active:In&&!r,font:38}),n.textAlign="left",n.fillStyle="#f3d58a",n.font="bold 38px Arial, sans-serif",n.fillText("TABLE HEIGHT",50,392),Es.forEach((a,o)=>mn(n,"table:"+o,356+o*160,356,150,72,a,{active:Ft===o,font:38})),n.textAlign="left",n.fillStyle="#f3d58a",n.font="bold 38px Arial, sans-serif",n.fillText("STARTING CHIPS",50,466),ed.forEach((a,o)=>mn(n,"bank:"+a,380+o*164,430,154,72,"$"+a.toLocaleString("en-US"),{active:yt===a,font:36})),mn(n,"reset",880,430,356,72,"RESET $"+yt/1e3+"K",{style:"gold",font:38,disabled:!fi()}),n.textAlign="left",n.fillStyle="#f3d58a",n.font="bold 38px Arial, sans-serif",n.fillText("HAND GESTURES",50,540),mn(n,"gestures",380,504,350,72,pi?"ON":"OFF",{active:pi,font:38}),n.strokeStyle="rgba(243, 213, 138, 0.35)",n.lineWidth=3,n.beginPath(),n.moveTo(50,586),n.lineTo(ln-50,586),n.stroke(),n.textAlign="left",n.fillStyle="#ffe9c2",n.font="bold 36px Arial, sans-serif",wE().forEach((a,o)=>n.fillText(a,60,618+o*44)),n.textAlign="center",n.fillStyle="#b9c2d4",n.font="28px Arial, sans-serif",n.fillText("hold a gesture about half a second · play chips only",ln/2,826)}Ql.needsUpdate=!0}function gu(i){rn=!0,Pn=i,qt.visible=os(),mu="",rs(!0)}function as(){rn=!1,qt.visible=!1,Va=null}function _u(i){et.enabled?et.playIndex(i):(et.index=(i-1+gn.length)%gn.length,et.next())}function _f(i){const e=gn.length;for(let t=1;t<=e;t++){const n=(et.index+i*t+e*2)%e;if(un==="All"||gn[n].genre===un)return n}return et.index}function xE(){const i=["All",...cp];if(un=i[(i.indexOf(un)+1)%i.length],id(),eo(),un!=="All"&&et.track.genre!==un){const e=gn.findIndex(t=>t.genre===un);e>=0&&_u(e)}er()}function Am(i){if(Me.unlock(),i==="close"){as(),Me.click(),De();return}if(i.startsWith("tab:"))Pn=i.slice(4),Me.click();else if(i==="play")et.toggle();else if(i==="next"){const e=_f(1);un==="All"?et.next():_u(e)}else if(i==="prev"){const e=_f(-1);un==="All"?et.prev():_u(e)}else if(i==="volDown")et.setVolume(Math.round((et.el.volume-.1)*10)/10);else if(i==="volUp")et.setVolume(Math.round((et.el.volume+.1)*10)/10);else if(i==="genre")xE();else if(i.startsWith("side:")){const e=i.slice(5);R.setSideActive(e,!R.sideActive[e]),Wp(),Kl(),Yl(),Me.click()}else if(i.startsWith("coach:")){const e=i.slice(6);(e==="off"||Nn())&&sd(e)}else i==="turbo"?Nn()&&vm(!In):i.startsWith("table:")?uu(Number(i.slice(6))):i.startsWith("bank:")?Sm(Number(i.slice(5))):i==="reset"?$r():i==="gestures"?tc(!pi):i.startsWith("mode:")&&Gl(i.slice(5));De(),rs()}function vE(){const i=["off","learn","quiz"];if(!Nn()){pt="off",De();return}sd(i[(i.indexOf(pt)+1)%i.length])}function SE(i){if(!i.uv)return null;const e=i.uv.x*ln,t=(1-i.uv.y)*Ks,n=jl.find(s=>e>=s.x&&e<=s.x+s.w&&t>=s.y&&t<=s.y+s.h);return n?n.id:null}function Rm(i){i&&(pu=i,i.mesh.scale.y*=.92,setTimeout(()=>{pu=null,i.mesh.scale.y/=.92,Tl.delete(i),De()},140),Tl.delete(i))}const yE=40;let Cm=0;const ec=document.createElement("canvas");ec.width=1280;ec.height=220;const rd=new js(ec);rd.colorSpace=Dt;const ir=new at(new vn(1.28,.22),new kt({map:rd,transparent:!0}));ir.scale.setScalar(.74);ir.position.set(0,.95-.4*.74-.115*.74-.01-Ln,-1.24);ir.visible=!1;ut.add(ir);let Qo="";function bE(i,e,t){const n=e.split(" "),s=[];let r="";for(const a of n){const o=r?r+" "+a:a;i.measureText(o).width>t&&r?(s.push(r),r=a):r=o}return r&&s.push(r),s}function ad(i){const e=!!i&&os();if(ir.visible=e,!e){Qo="";return}if(i===Qo)return;Qo=i;const t=ec.getContext("2d");t.clearRect(0,0,1280,220);const n=/OPTIMAL/.test(i),s=/MISTAKE/.test(i);t.fillStyle=s?"rgba(90, 18, 16, 0.96)":n?"rgba(14, 70, 36, 0.96)":"rgba(6, 25, 26, 0.96)",t.beginPath(),t.roundRect(4,4,1272,212,28),t.fill(),t.lineWidth=6,t.strokeStyle="#f3d58a",t.beginPath(),t.roundRect(6,6,1268,208,26),t.stroke(),t.textAlign="center",t.textBaseline="middle",t.fillStyle="#ffffff";let r=yE,a=[];for(;t.font="bold "+r+"px Arial, sans-serif",a=bE(t,i,1210),!(a.length<=3||r<=32);)r-=2;Cm=r;const o=r*1.2,l=110-(a.length-1)*o/2;a.slice(0,3).forEach((c,u)=>t.fillText(c,640,l+u*o)),rd.needsUpdate=!0}const Lm="mnp-hand-gestures-v1";let pi=Vs(Lm)!=="0";const sr=new Wb;sr.enabled=pi;const wl=["left","right"],ME=["THUMBS UP  (decision):  HOLD BET","THUMBS DOWN  (decision):  PULL BET","OK SIGN  (betting):  DEAL","LEFT PALM UP  (look at wrist):  MENU"],Wc={thumbsUp:"THUMBS UP  ·  HOLD BET",thumbsDown:"THUMBS DOWN  ·  PULL BET",ok:"OK  ·  DEAL",palmUp:"PALM UP  ·  MENU"},Xi=[];function tc(i){pi=i,sr.enabled=i,is(Lm,i?"1":"0");const e=U("gestures");e&&(e.textContent=i?"on":"off",e.setAttribute("aria-pressed",String(i)),e.classList.toggle("sel",i)),rs()}U("gestures").addEventListener("click",()=>{Me.unlock(),tc(!pi)});tc(pi);const nc=document.createElement("canvas");nc.width=1024;nc.height=192;const od=new js(nc);od.colorSpace=Dt;const qi=new at(new vn(.64,.12),new kt({map:od,transparent:!0,depthTest:!1}));qi.renderOrder=8;qi.visible=!1;ut.add(qi);let Pm=0,Dm="";function TE(i){Dm=i;const e=nc.getContext("2d");e.clearRect(0,0,1024,192),e.fillStyle="rgba(10, 30, 32, 0.94)",e.beginPath(),e.roundRect(4,4,1016,184,40),e.fill(),e.lineWidth=8,e.strokeStyle="#f3d58a",e.beginPath(),e.roundRect(8,8,1008,176,36),e.stroke(),e.fillStyle="#ffffff",e.textAlign="center",e.textBaseline="middle";let t=76;for(e.font="bold "+t+"px Arial, sans-serif";e.measureText(i).width>940&&t>40;)t-=2,e.font="bold "+t+"px Arial, sans-serif";e.fillText(i,512,100),od.needsUpdate=!0,Pm=performance.now()+1800,qi.visible=!0}const xf=new D;function EE(){if(qi.visible){if(performance.now()>Pm){qi.visible=!1;return}qi.position.set(0,.95-.4*.74-.115*.74-.13-Ln,-1.2),Tt.getWorldPosition(xf),qi.lookAt(xf)}}function ld(){return vt()?V.deciding?"decision1":V.phase==="showdown"?"showdown":"betting":xt()?J.phase==="decision"?"decision1":J.phase:R.phase}function wE(){return vt()?["THUMBS UP  (decision):  BET 4× / 2× / 1×","THUMBS DOWN  (decision):  CHECK / FOLD","OK SIGN  (betting):  DEAL","LEFT PALM UP  (look at wrist):  MENU"]:xt()?["THUMBS UP  (decision):  PLAY","THUMBS DOWN  (decision):  FOLD","OK SIGN  (betting):  DEAL","LEFT PALM UP  (look at wrist):  MENU"]:ME}function AE(i){return vt()?i==="thumbsUp"?"THUMBS UP  ·  "+WT(du).ride:i==="thumbsDown"?"THUMBS DOWN  ·  "+(du==="river"?"FOLD":"CHECK"):Wc[i]:xt()?i==="thumbsUp"?"THUMBS UP  ·  PLAY":i==="thumbsDown"?"THUMBS DOWN  ·  FOLD":Wc[i]:Wc[i]}function Im(i){if(sc)return;const e=ld();du=V.phase;let t=!1;pi&&!ne&&(i.gesture==="thumbsUp"&&(e==="decision1"||e==="decision2")?(vl(!1),t=!0):i.gesture==="thumbsDown"&&(e==="decision1"||e==="decision2")?(vl(!0),t=!0):i.gesture==="ok"&&e==="betting"&&(vt()?V.canDeal&&!V.needsRebuy:xt()?J.canDeal&&!J.needsRebuy:R.canDeal&&!R.needsRebuy)?(qp(),t=!0):i.gesture==="palmUp"&&i.hand==="left"&&(rn?as():gu("settings"),De(),t=!0)),t&&(Me.click(),TE(AE(i.gesture))),Xi.push({gesture:i.gesture,hand:i.hand,acted:t,phase:e,at:Math.round(i.at)}),Xi.length>40&&Xi.shift()}const Xo=new D;function RE(i){const e=ze.xr.getHand(i);if(!e||!e.joints)return null;const t={};for(const n of up){const s=e.joints[n];if(!s||!s.visible)return null;s.getWorldPosition(Xo),t[n]={x:Xo.x,y:Xo.y,z:Xo.z}}return t}function CE(i){if(pi)for(let e=0;e<2;e++){const t=sr.update(wl[e],RE(e),i,ld());t&&Im(t)}}function LE(i,e,t,n={}){const s=typeof t=="number"?t:performance.now(),r=e==="none"?null:typeof e=="string"?Yb(e,i,n):e,a=Xi.length,o=sr.update(i,r,s,ld());return o&&Im(o),{fired:o?o.gesture:null,logged:Xi.length>a?Xi[Xi.length-1]:null,detected:r?fp(r,i).pose:null,phase:R.phase}}function PE(){return{enabled:pi,tracker:sr.debug(),log:Xi.slice(),toast:{visible:qi.visible,text:Dm},panelOpen:rn,panelTab:Pn,phase:R.phase,busy:ne,handSides:[...wl],settingsToggle:U("gestures")?.textContent??null}}let _a="unregistered";"serviceWorker"in navigator&&window.isSecureContext&&addEventListener("load",()=>{navigator.serviceWorker.register(Fa+"sw.js",{scope:Fa}).then(i=>{_a=i.active?"active":i.installing?"installing":i.waiting?"waiting":"registered",i.addEventListener("updatefound",()=>{_a="installing"}),navigator.serviceWorker.ready.then(()=>{_a="active"}).catch(()=>{})}).catch(()=>{_a="failed"})});const xs=U("vr-btn");let Nm=!1,Wa=!1,cd=!1,Al=!1;const ud=U("mr-btn");navigator.xr?(navigator.xr.isSessionSupported("immersive-ar").then(i=>{Wa=i,ud.hidden=!i,ss()}).catch(()=>{Wa=!1}),navigator.xr.isSessionSupported("immersive-vr").then(i=>{Nm=i,xs.textContent=i?"enter VR":"VR not available on this device",xs.disabled=!i}).catch(()=>{xs.textContent="VR not available",xs.disabled=!0})):(xs.textContent="VR not available on this device",xs.disabled=!0);xs.addEventListener("click",async()=>{if(Me.unlock(),!(!navigator.xr||!Nm))try{const i=await navigator.xr.requestSession("immersive-vr",{optionalFeatures:["local-floor","bounded-floor","hand-tracking"]});await ze.xr.setSession(i)}catch(i){xs.textContent="could not start VR, try again",console.warn(i)}});const DE=ut.background;function ic(i){cd=i,gl&&(gl.visible=!i),ml&&(ml.visible=!i),Fl.visible=!i,i?(ut.background=null,ze.setClearColor(0,0),ze.setClearAlpha(0)):(ut.background=DE,ze.setClearColor(0,1),ze.setClearAlpha(1)),document.body.classList.toggle("mr-preview",i)}async function Um(){if(Me.unlock(),!!Zl()){if(!navigator.xr||!Wa){U("mr-state").textContent="mixed reality needs the Quest 3 / 3S browser";return}try{Al=!0;const i=await navigator.xr.requestSession("immersive-ar",{optionalFeatures:["local-floor","bounded-floor","hand-tracking"]});await ze.xr.setSession(i)}catch(i){Al=!1,ud.textContent="could not start MR, try again",console.warn(i)}}}ud.addEventListener("click",Um);U("mr-trainer").addEventListener("click",Um);const Fm=[],xa=[null,null];for(let i=0;i<2;i++){const e=ze.xr.getController(i),t=new Yt().setFromPoints([new D(0,0,0),new D(0,0,-1)]),n=new La(t,new il({color:16767370,transparent:!0,opacity:.8}));n.scale.z=2,e.add(n),Fm.push(n),e.addEventListener("selectstart",()=>vf(i)),ti.add(e);const s=ze.xr.getHand(i),r=new Yt().setFromPoints([new D(0,0,0),new D(0,0,-1)]),a=new La(r,new il({color:10477823,transparent:!0,opacity:.7}));a.scale.z=2,s.add(a),s.addEventListener("selectstart",()=>{sr.notePinchSelect(wl[i]),vf(i)}),s.addEventListener("connected",o=>{const l=o?.data?.handedness;(l==="left"||l==="right")&&(wl[i]=l)}),ti.add(s)}const da=new Xe,Xc=new Vf,jo=[null,null];function vf(i){Me.unlock();const e=jo[i];if(e){El=e,Am(e),setTimeout(()=>{El=null,rs()},140),rs();return}const t=xa[i];t&&t.enabled&&(Rm(t),Un(t.action))}function Om(i){const e=i.intersectObjects(mi.filter(s=>s.mesh.visible).map(s=>s.mesh),!1),t=qt.visible?i.intersectObject(qt,!1):[];if(t.length)return{button:null,panel:SE(t[0]),panelHit:!0,distance:t[0].distance};const n=e.length?mi.find(s=>s.mesh===e[0].object)??null:null;return{button:n&&n.enabled?n:null,panel:null,panelHit:!1,distance:e.length?e[0].distance:2}}function IE(){for(let t=0;t<2;t++){const n=ze.xr.getController(t),s=ze.xr.getHand(t);let r=null,a=null;if(s.visible&&s.joints["index-finger-tip"]){const l=s.joints["index-finger-tip"],c=s.joints.wrist;r=l,a=s.children.find(h=>h.isLine),da.copy(l.matrixWorld);const u=new D().setFromMatrixPosition(da),d=c?u.clone().sub(new D().setFromMatrixPosition(c.matrixWorld)).normalize():new D(0,0,-1).transformDirection(da);Xc.set(u,d)}else(n.visible||n.targetRayVisible!==!1)&&(r=n,a=Fm[t],da.identity().extractRotation(n.matrixWorld),Xc.set(new D().setFromMatrixPosition(n.matrixWorld),new D(0,0,-1).applyMatrix4(da)));if(!r){xa[t]=null;continue}const o=Om(Xc);xa[t]=o.button,jo[t]=o.panel,a&&(a.scale.z=o.distance,a.material.color.setHex(o.button||o.panel?8257434:16767370))}const i=xa[0]??xa[1],e=jo[0]??jo[1];e!==Va&&(Va=e,rs()),i!==Gr&&(Gr=i,De())}ze.xr.addEventListener("sessionstart",()=>{document.body.classList.add("xr"),nn=null,Yn.clear(),$l(),U("stick").hidden=!0,ti.position.set(0,0,Ap),ti.rotation.set(0,0,0),Tt.rotation.set(0,0,0),Al&&ic(!0),De()});ze.xr.addEventListener("sessionend",()=>{document.body.classList.remove("xr"),Al=!1,cd&&ic(!1),as(),Ya(),Yu(),De()});addEventListener("resize",()=>{ze.setSize(innerWidth,innerHeight),!ze.xr.isPresenting&&!nr&&Ya()});Ya();const NE=new C0;ze.setAnimationLoop(()=>{const i=Math.min(NE.getDelta(),.1);if(Ta.length){const e=[],t=performance.now()/1e3;for(const n of Ta){const s=Math.min(1,Math.max(0,(t-n.start-n.delay)/n.dur));if(t-n.start<n.delay){e.push(n);continue}n.update(s),s<1?e.push(n):n.done?.()}Ta=e}for(const e of si)for(let t=0;t<3;t++){const n=Ol[e][t];ga[e][t]+=(n-ga[e][t])*Math.min(1,i*8),Math.abs(n-ga[e][t])<.002&&(ga[e][t]=n)}hT(),gT(),nT(i),ze.xr.isPresenting&&(IE(),CE(performance.now())),EE(),Op.uTime.value=performance.now()/1e3,ze.render(ut,Tt)});function UE(i,e=!1){nr=i,document.body.classList.toggle("xr",i),i?(nn=null,ti.position.set(0,0,Ap),ti.rotation.set(0,0,0),Tt.position.set(0,1.2,0),Tt.rotation.set(-.42,0,0),Tt.fov=60,Tt.aspect=innerWidth/innerHeight,Tt.updateProjectionMatrix()):(as(),Tt.position.set(0,0,0),Tt.rotation.set(0,0,0),ti.position.set(0,0,0),Ya()),ic(i&&e),De()}function Sf(){ut.updateMatrixWorld(!0),Tt.updateMatrixWorld(!0);const i=r=>{const a=r.getWorldPosition(new D).project(Tt);return{x:(a.x+1)/2*innerWidth,y:(1-a.y)/2*innerHeight}},e=$n.filter(r=>Vr.get(r).mesh.visible).map(r=>{const a=Vr.get(r),o=90+Qs.radToDeg(a.mesh.rotation.x),l=a.mesh.geometry;return{id:r,label:a.label,wager:R.sideWager[r],tiltDeg:+o.toFixed(1),w:+(l.parameters.width*a.mesh.scale.x).toFixed(3),h:l.parameters.height,...i(a.mesh)}}),t=qt.getWorldPosition(new D),n=Tt.getWorldPosition(new D),s=qt.geometry;return{vr:os(),preview:nr,panelOpen:rn,panelVisible:qt.visible,panelTab:Pn,panelDistance:+t.distanceTo(n).toFixed(3),panelY:+t.y.toFixed(3),regions:qt.visible?jl.map(r=>{const a=(r.x+r.w/2)/ln-.5,o=.5-(r.y+r.h/2)/Ks,l=qt.localToWorld(new D(a*s.parameters.width,o*s.parameters.height,0)).project(Tt);return{id:r.id,x:(l.x+1)/2*innerWidth,y:(1-l.y)/2*innerHeight}}):[],pads:e,vrButtons:[Mm,Tm,Em].filter(r=>r.mesh.visible).map(r=>({action:r.action,label:r.label,...i(r.mesh)})),coachStrip:{visible:ir.visible,fontPx:Cm,text:Qo},genre:un,sideActive:{...R.sideActive},decisionLocks:Hl,drawCalls:ze.info.render.calls}}const Bm=Bu.replace(/\/+$/,""),FE=!1;let Rl={active:!0,tier:"default"},sc=!1,xu=!1;const to=()=>RM(yM(),Rl.allowedModes);function OE(i){let e=document.getElementById("brand-cta");if(!i.ctaLabel||!i.ctaUrl){e&&e.remove();return}e||(e=document.createElement("a"),e.id="brand-cta",e.target="_blank",e.rel="noopener noreferrer",e.style.cssText="position:fixed;right:10px;bottom:150px;z-index:7;max-width:46vw;padding:5px 11px;border-radius:999px;background:rgba(20,10,20,0.72);border:1px solid rgba(240,204,128,0.55);color:#f3d58a;font:600 13px Arial,sans-serif;text-decoration:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;",document.body.appendChild(e)),e.textContent=i.ctaLabel,e.href=i.ctaUrl}function BE(i){let e=document.getElementById("table-paused");if(!e){e=document.createElement("div"),e.id="table-paused",e.setAttribute("role","alertdialog"),e.style.cssText="position:fixed;inset:0;z-index:40;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;background:#1c0f1c;color:#f6ecd8;font-family:Arial,sans-serif;text-align:center;padding:24px;";const n=document.createElement("h1");n.id="table-paused-title",n.style.cssText="margin:0;font-size:30px;color:#f3d58a;",n.textContent="Table Paused — Contact Host";const s=document.createElement("p");s.id="table-paused-brand",s.style.cssText="margin:0;font-size:18px;",e.append(n,s),document.body.appendChild(e)}const t=document.getElementById("table-paused-brand");t.textContent=i.brandName??"",t.hidden=!i.brandName}function yf(){Br=-1,ts(R.handCount)}async function kE(i){if(Rl=i,xu=!0,i.active===!1){sc=!0,BE(i);return}const e=i.brandName&&i.brandName!=="Mesa Nights Poker"?i.brandName:void 0;if((i.feltColor||e)&&(Yh({color:i.feltColor,title:e}),yf()),i.feltLogoUrl){const s=await sf(i.feltLogoUrl);s&&(Yh({color:i.feltColor,title:e,logo:s}),yf())}if(i.cardBackUrl){const s=await sf(i.cardBackUrl);s&&Mb(Hp,s)}OE(i),i.brandName&&e&&(document.title=i.brandName+" · 3D/VR Poker Strategy Trainer & Table Simulator");const t=to();if(!t.some(s=>s.id===zt)){const s=t[0].id;ne?(zt=s,is(Ou,zt)):Gl(s,!1)}const n=U("mode-picker");n&&delete n.dataset.sig,Qa(),De()}function bf(){if(!za)return;const i=U("preview-pro"),e=i.nextElementSibling,t=U("pro-toggle");if(t.hidden=!0,Sl){i.textContent="pro unlocked",i.disabled=!0,e&&(e.textContent="pro license active on this device");return}i.textContent="unlock pro",e&&(e.textContent="one-time unlock · opens secure checkout"),i.onclick=()=>{window.location.href=Bm+"/api/checkout/pro"}}const HE=PM(location,Bm),GE=OM();oT().then(()=>{ss(),zt=nf(Vs(Ou)),GE.then(e=>{za&&(Sl=e.licensed,bf(),ss(),De())}).catch(()=>{}),bf(),HE.then(e=>kE(e)).catch(()=>{xu=!0}),xt()&&(J.bankroll=R.bankroll,J.unit=R.unit,J.resetRound(),Br=-1,ts(R.handCount)),vt()&&(V.bankroll=R.bankroll,V.unit=R.unit,V.resetRound(),Br=-1,ts(R.handCount)),Qa(),Qu(),De(),U("loading").hidden=!0;const i={state:()=>({...vt()?V.snapshot():xt()?J.snapshot():R.snapshot(),gameMode:zt,busy:ne,drawCalls:ze.info.render.calls,triangles:ze.info.render.triangles,models:{...au},muted:Me.muted,music:et.state(),sideDefaults:{...sp},chipsVisible:Ut.count}),rig:e=>{vt()?V.rigged=e.map(Bc):xt()?J.rigged=e.map(Bc):R.rigged=e.map(Bc)},setMode:e=>(Gl(nf(e)),zt),act:Un,reset:$r,buttonLabels:()=>Object.fromEntries(mi.map(e=>[e.action,e.label])),buttons:()=>mi.filter(e=>e.mesh.visible).map(e=>{const t=e.mesh.getWorldPosition(new D).project(Tt);return{action:e.action,enabled:e.enabled,x:(t.x+1)/2*innerWidth,y:(1-t.y)/2*innerHeight}}),xrPresenting:()=>ze.xr.isPresenting,ergo:()=>{ut.updateMatrixWorld(!0),Tt.updateMatrixWorld(!0),ut.getObjectByName("felt")?.parent;const e=r=>{const a=ut.getObjectByName(r);if(!a)return null;const o=new gi().setFromObject(a);return{min:+o.min.y.toFixed(4),max:+o.max.y.toFixed(4)}},t=[],n=r=>{const a=r.clone().project(Tt);return{x:(a.x+1)/2*innerWidth,y:(1-a.y)/2*innerHeight,z:a.z}},s=(r,a)=>{if(!r.root.visible)return;r.root.updateMatrixWorld(!0);const o=[];for(const u of[-1,1])for(const d of[-1,1])o.push(n(r.front.localToWorld(new D(u*ws/2,d*As/2,0))));const l=o.map(u=>u.y),c=o.map(u=>u.x);t.push({label:a,faceUp:r.faceUp,top:Math.min(...l),bottom:Math.max(...l),left:Math.min(...c),right:Math.max(...c),behind:o.some(u=>u.z>1)})};for(const r of si)Ds[r].forEach((a,o)=>s(a,r+o));return tr.forEach((r,a)=>s(r,"comm"+a)),ns.forEach((r,a)=>s(r,"dealer"+a)),{feltY:ct,tableLevel:Ft,tableLevelName:Es[Ft],rigZ:ti.position.z,cardPitchDeg:Qs.radToDeg(Rp),felt:e("felt"),rail:e("rail"),column:e("column"),foot:e("foot"),base:e("base"),cards:t,vw:innerWidth,vh:innerHeight}},mr:e=>(typeof e=="boolean"&&ic(e),{mrSupported:Wa,mrActive:cd,roomVisible:!!gl?.visible&&!!ml?.visible,clearAlpha:ze.getClearAlpha(),background:ut.background!==null}),vrUi:Sf,gestures:PE,gesturePose:LE,gestureReset:()=>{sr.reset(),Xi.length=0},setGestures:tc,pwa:()=>({swSupported:"serviceWorker"in navigator,secure:window.isSecureContext,swState:_a}),vrPreview:(e,t=!1)=>(UE(e,t),Sf()),branding:()=>({ready:xu,paused:sc,slug:Rl.slug??null,config:{...Rl},modes:to().map(e=>e.id),cta:document.getElementById("brand-cta")?.textContent??null}),license:()=>({enforced:za,licensed:Sl,proUnlocked:Nn(),metaBuild:FE}),trainer:()=>({proPreview:Nn(),coachMode:pt,coachOn:Sn(),turbo:In,startBankroll:yt,stats:{..._n,accuracy:Ep(_n)},lastGrade:xn,coachText:U("coach").hidden?"":U("coach").textContent,hint:U("ride").classList.contains("coach-hint")?vt()?"bet":xt()?"play":"hold":U("bet3").classList.contains("coach-hint")?"bet3":U("pull").classList.contains("coach-hint")?vt()?"pass":xt()?"fold":"pull":null,evalNow:vt()?ql():xt()?Xl():Wl()}),view:()=>({mode:sn,seat:Pi,moving:!!nn,x:Qn.x,y:Qn.y,z:Qn.z,yaw:Zn,pitch:vs,zoom:Xs,fov:ui,stickVisible:!U("stick").hidden,viewbarVisible:getComputedStyle(U("viewbar")).display!=="none"})};window.__LIR__=i,window.__LMRI__=i,window.__MNP__=i}).catch(i=>{console.error("failed to load models",i),U("loading").textContent="could not load the table: "+(i?.message??i)});
