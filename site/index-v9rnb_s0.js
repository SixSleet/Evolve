const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./micro-view-6ufMew0E.js","./puffs-83lxAZDV.js","./macro-view-_71kW87N.js"])))=>i.map(i=>d[i]);
(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,ee=1033,j=33776,M=33777,N=33778,te=33779,P=35840,ne=35841,F=35842,re=35843,ie=36196,ae=37492,oe=37496,se=37488,I=37489,ce=37490,le=37491,ue=37808,de=37809,fe=37810,pe=37811,me=37812,he=37813,ge=37814,_e=37815,ve=37816,ye=37817,be=37818,xe=37819,Se=37820,Ce=37821,we=36492,Te=36494,Ee=36495,et=36283,tt=36284,nt=36285,rt=36286,it=2300,at=2301,L=2302,ot=2303,st=2400,ct=2401,R=2402,lt=3200,ut=`srgb`,z=`srgb-linear`,B=`linear`,dt=`srgb`,ft=7680,pt=35044,mt=35048,ht=2e3;function gt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function _t(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function vt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function yt(){let e=vt(`canvas`);return e.style.display=`block`,e}var bt={};function xt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function St(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function V(...e){e=St(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function H(...e){e=St(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Ct(...e){let t=e.join(` `);t in bt||(bt[t]=!0,V(...e))}function wt(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var Tt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Et=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},en=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),tn=1234567,nn=Math.PI/180,rn=180/Math.PI;function an(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(en[e&255]+en[e>>8&255]+en[e>>16&255]+en[e>>24&255]+`-`+en[t&255]+en[t>>8&255]+`-`+en[t>>16&15|64]+en[t>>24&255]+`-`+en[n&63|128]+en[n>>8&255]+`-`+en[n>>16&255]+en[n>>24&255]+en[r&255]+en[r>>8&255]+en[r>>16&255]+en[r>>24&255]).toLowerCase()}function U(e,t,n){return Math.max(t,Math.min(n,e))}function on(e,t){return(e%t+t)%t}function sn(e,t,n){return(1-n)*e+n*t}function cn(e){return 2**Math.floor(Math.log2(e))}function ln(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function un(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ln(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function dn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ln(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var fn={DEG2RAD:nn,RAD2DEG:rn,generateUUID:an,clamp:U,euclideanModulo:on,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:sn,damp:function(e,t,n,r){return sn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(on(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(tn=e);let t=tn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*nn},radToDeg:function(e){return e*rn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:cn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:V(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:dn,denormalize:un},W=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(U(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:V(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(U(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this.z=U(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this.z=U(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mn.copy(this).projectOnVector(e),this.sub(mn)}reflect(e){return this.sub(mn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(U(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mn=new G,hn=new pn,K=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Ct(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(gn.makeScale(e,t)),this}rotate(e){return Ct(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(gn.makeRotation(-e)),this}translate(e,t){return Ct(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(gn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gn=new K,_n=new K().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vn=new K().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),q=function(){let e={enabled:!0,workingColorSpace:z,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=yn(e.r),e.g=yn(e.g),e.b=yn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=bn(e.r),e.g=bn(e.g),e.b=bn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?B:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[z]:{primaries:t,whitePoint:r,transfer:B,toXYZ:_n,fromXYZ:vn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ut},outputColorSpaceConfig:{drawingBufferColorSpace:ut}},[ut]:{primaries:t,whitePoint:r,transfer:dt,toXYZ:_n,fromXYZ:vn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ut}}}),e}();function yn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function bn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var xn,Sn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xn===void 0&&(xn=vt(`canvas`)),xn.width=e.width,xn.height=e.height;let t=xn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=xn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=vt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=yn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(yn(t[e]/255)*255):t[e]=yn(t[e]);return{data:t,width:e.width,height:e.height}}return V(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Cn=0,wn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cn++}),this.uuid=an(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Tn(r[t].image)):e.push(Tn(r[t]))}else e=Tn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Tn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Sn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(V(`Texture: Unable to serialize Texture.`),{})}var En=0,er=new G,tr=class r extends Et{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:En++}),this.uuid=an(),this.name=``,this.source=new wn(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new W(0,0),this.repeat=new W(1,1),this.center=new W(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new K,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(er).x}get height(){return this.source.getSize(er).y}get depth(){return this.source.getSize(er).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){V(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};tr.DEFAULT_IMAGE=null,tr.DEFAULT_MAPPING=300,tr.DEFAULT_ANISOTROPY=1;var nr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=U(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this.z=U(this.z,e.z,t.z),this.w=U(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this.z=U(this.z,e,t),this.w=U(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rr=class extends Et{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new nr(0,0,e,t),this.scissorTest=!1,this.viewport=new nr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new tr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new wn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ir=class extends rr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ar=class extends tr{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},or=class extends tr{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},sr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/cr.setFromMatrixColumn(e,0).length(),i=1/cr.setFromMatrixColumn(e,1).length(),a=1/cr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ur,e,dr)}lookAt(e,t,n){let r=this.elements;return mr.subVectors(e,t),mr.lengthSq()===0&&(mr.z=1),mr.normalize(),fr.crossVectors(n,mr),fr.lengthSq()===0&&(Math.abs(n.z)===1?mr.x+=1e-4:mr.z+=1e-4,mr.normalize(),fr.crossVectors(n,mr)),fr.normalize(),pr.crossVectors(mr,fr),r[0]=fr.x,r[4]=pr.x,r[8]=mr.x,r[1]=fr.y,r[5]=pr.y,r[9]=mr.y,r[2]=fr.z,r[6]=pr.z,r[10]=mr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],j=r[14],M=r[3],N=r[7],te=r[11],P=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*ee+c*te,i[12]=a*w+o*O+s*j+c*P,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*ee+f*te,i[13]=l*w+u*O+d*j+f*P,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*ee+g*te,i[14]=p*w+m*O+h*j+g*P,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*ee+b*te,i[15]=_*w+v*O+y*j+b*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=cr.set(r[0],r[1],r[2]).length(),o=cr.set(r[4],r[5],r[6]).length(),s=cr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),lr.copy(this);let c=1/a,l=1/o,u=1/s;return lr.elements[0]*=c,lr.elements[1]*=c,lr.elements[2]*=c,lr.elements[4]*=l,lr.elements[5]*=l,lr.elements[6]*=l,lr.elements[8]*=u,lr.elements[9]*=u,lr.elements[10]*=u,t.setFromRotationMatrix(lr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ht,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ht,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},cr=new G,lr=new sr,ur=new G(0,0,0),dr=new G(1,1,1),fr=new G,pr=new G,mr=new G,hr=new sr,gr=new pn,_r=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(U(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-U(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(U(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-U(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(U(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-U(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:V(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gr.setFromEuler(this),this.setFromQuaternion(gr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_r.DEFAULT_ORDER=`XYZ`;var vr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},yr=0,br=new G,xr=new pn,Sr=new sr,Cr=new G,wr=new G,Tr=new G,Er=new pn,ei=new G(1,0,0),ti=new G(0,1,0),ni=new G(0,0,1),ri={type:`added`},ii={type:`removed`},ai={type:`childadded`,child:null},oi={type:`childremoved`,child:null},si=!0,ci=!0,li=class e extends Et{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yr++}),this.uuid=an(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new G,n=new _r,r=new pn,i=new G(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new sr},normalMatrix:{value:new K}}),this.matrix=new sr,this.matrixWorld=new sr,this.matrixAutoUpdate=si,this.matrixWorldAutoUpdate=ci,this.matrixWorldNeedsUpdate=!1,this.layers=new vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.multiply(xr),this}rotateOnWorldAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.premultiply(xr),this}rotateX(e){return this.rotateOnAxis(ei,e)}rotateY(e){return this.rotateOnAxis(ti,e)}rotateZ(e){return this.rotateOnAxis(ni,e)}translateOnAxis(e,t){return br.copy(e).applyQuaternion(this.quaternion),this.position.add(br.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ei,e)}translateY(e){return this.translateOnAxis(ti,e)}translateZ(e){return this.translateOnAxis(ni,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Sr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Cr.copy(e):Cr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sr.lookAt(wr,Cr,this.up):Sr.lookAt(Cr,wr,this.up),this.quaternion.setFromRotationMatrix(Sr),r&&(Sr.extractRotation(r.matrixWorld),xr.setFromRotationMatrix(Sr),this.quaternion.premultiply(xr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(H(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ri),ai.child=e,this.dispatchEvent(ai),ai.child=null):H(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ii),oi.child=e,this.dispatchEvent(oi),oi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Sr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Sr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Sr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ri),ai.child=e,this.dispatchEvent(ai),ai.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,e,Tr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,Er,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ct(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),si}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ct(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),si=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ct(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ci}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ct(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ci=e}};li.DEFAULT_UP=new G(0,1,0);var ui=class extends li{constructor(){super(),this.isGroup=!0,this.type=`Group`}},di={type:`move`},fi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(di)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ui;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},pi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},mi={h:0,s:0,l:0},hi={h:0,s:0,l:0};function gi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var J=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,q.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=q.workingColorSpace){return this.r=e,this.g=t,this.b=n,q.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=q.workingColorSpace){if(e=on(e,1),t=U(t,0,1),n=U(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=gi(i,r,e+1/3),this.g=gi(i,r,e),this.b=gi(i,r,e-1/3)}return q.colorSpaceToWorking(this,r),this}setStyle(e,t=ut){function n(t){t!==void 0&&parseFloat(t)<1&&V(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:V(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);V(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ut){let n=pi[e.toLowerCase()];return n===void 0?V(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yn(e.r),this.g=yn(e.g),this.b=yn(e.b),this}copyLinearToSRGB(e){return this.r=bn(e.r),this.g=bn(e.g),this.b=bn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ut){return q.workingToColorSpace(_i.copy(this),e),Math.round(U(_i.r*255,0,255))*65536+Math.round(U(_i.g*255,0,255))*256+Math.round(U(_i.b*255,0,255))}getHexString(e=ut){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=q.workingColorSpace){q.workingToColorSpace(_i.copy(this),t);let n=_i.r,r=_i.g,i=_i.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=q.workingColorSpace){return q.workingToColorSpace(_i.copy(this),t),e.r=_i.r,e.g=_i.g,e.b=_i.b,e}getStyle(e=ut){q.workingToColorSpace(_i.copy(this),e);let t=_i.r,n=_i.g,r=_i.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(mi),this.setHSL(mi.h+e,mi.s+t,mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(mi),e.getHSL(hi),mi.s===0&&(mi.h=hi.h),hi.s===0&&(hi.h=mi.h);let n=sn(mi.h,hi.h,t),r=sn(mi.s,hi.s,t),i=sn(mi.l,hi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_i=new J;J.NAMES=pi;var vi=class extends li{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _r,this.environmentIntensity=1,this.environmentRotation=new _r,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},yi=new G,bi=new G,xi=new G,Si=new G,Ci=new G,wi=new G,Ti=new G,Ei=new G,ea=new G,ta=new G,na=new nr,ra=new nr,ia=new nr,aa=class e{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),yi.subVectors(e,t),r.cross(yi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){yi.subVectors(r,t),bi.subVectors(n,t),xi.subVectors(e,t);let a=yi.dot(yi),o=yi.dot(bi),s=yi.dot(xi),c=bi.dot(bi),l=bi.dot(xi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Si)!==null&&Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Si)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Si.x),s.addScaledVector(a,Si.y),s.addScaledVector(o,Si.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return na.setScalar(0),ra.setScalar(0),ia.setScalar(0),na.fromBufferAttribute(e,t),ra.fromBufferAttribute(e,n),ia.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(na,i.x),a.addScaledVector(ra,i.y),a.addScaledVector(ia,i.z),a}static isFrontFacing(e,t,n,r){return yi.subVectors(n,t),bi.subVectors(e,t),yi.cross(bi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),yi.cross(bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ci.subVectors(r,n),wi.subVectors(i,n),Ei.subVectors(e,n);let s=Ci.dot(Ei),c=wi.dot(Ei);if(s<=0&&c<=0)return t.copy(n);ea.subVectors(e,r);let l=Ci.dot(ea),u=wi.dot(ea);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Ci,a);ta.subVectors(e,i);let f=Ci.dot(ta),p=wi.dot(ta);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(wi,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Ti.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Ti,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ci,a).addScaledVector(wi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},oa=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ca.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ca.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ca.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ca):ca.fromBufferAttribute(r,t),ca.applyMatrix4(e.matrixWorld),this.expandByPoint(ca);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),la.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),la.copy(e.boundingBox)),la.applyMatrix4(e.matrixWorld),this.union(la)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ca),ca.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ga),_a.subVectors(this.max,ga),ua.subVectors(e.a,ga),da.subVectors(e.b,ga),fa.subVectors(e.c,ga),!xa(ba,ua,da,fa,_a)))return!1;pa.subVectors(da,ua),ma.subVectors(fa,da),ha.subVectors(ua,fa);let t=[0,-pa.z,pa.y,0,-ma.z,ma.y,0,-ha.z,ha.y,pa.z,0,-pa.x,ma.z,0,-ma.x,ha.z,0,-ha.x,-pa.y,pa.x,0,-ma.y,ma.x,0,-ha.y,ha.x,0];return xa(t,ua,da,fa,_a)?(va.crossVectors(pa,ma),t=[va.x,va.y,va.z],xa(t,ua,da,fa,_a)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ca).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ca).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(sa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),sa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),sa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),sa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),sa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),sa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),sa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),sa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(sa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},sa=[new G,new G,new G,new G,new G,new G,new G,new G],ca=new G,la=new oa,ua=new G,da=new G,fa=new G,pa=new G,ma=new G,ha=new G,ga=new G,_a=new G,va=new G,ya=new G,ba=[1,0,0,0,1,0,0,0,1];function xa(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ya.fromArray(e,a);let o=i.x*Math.abs(ya.x)+i.y*Math.abs(ya.y)+i.z*Math.abs(ya.z),s=t.dot(ya),c=n.dot(ya),l=r.dot(ya);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Sa=new G,Ca=new W,wa=0,Ta=class extends Et{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wa++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=pt,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:ln(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.applyMatrix3(e),this.setXY(t,Ca.x,Ca.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.applyMatrix3(e),this.setXYZ(t,Sa.x,Sa.y,Sa.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.applyMatrix4(e),this.setXYZ(t,Sa.x,Sa.y,Sa.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.applyNormalMatrix(e),this.setXYZ(t,Sa.x,Sa.y,Sa.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.transformDirection(e),this.setXYZ(t,Sa.x,Sa.y,Sa.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?un(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?dn(e,this.array):Math.round(e*t)}},Ea=class extends Ta{constructor(e,t,n){super(new Uint16Array(e),t,n)}},eo=class extends Ta{constructor(e,t,n){super(new Uint32Array(e),t,n)}},to=class extends Ta{constructor(e,t,n){super(new Float32Array(e),t,n)}},no=new oa,ro=new G,io=new G,ao=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?no.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ro.subVectors(e,this.center);let t=ro.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ro,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(io.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ro.copy(e.center).add(io)),this.expandByPoint(ro.copy(e.center).sub(io))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},oo=0,so=new sr,co=new li,lo=new G,uo=new oa,fo=new oa,po=new G,mo=new G,ho=new G,go=class e extends Et{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:oo++}),this.uuid=an(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(gt(e)?eo:Ea)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new K().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return so.makeRotationFromQuaternion(e),this.applyMatrix4(so),this}rotateX(e){return so.makeRotationX(e),this.applyMatrix4(so),this}rotateY(e){return so.makeRotationY(e),this.applyMatrix4(so),this}rotateZ(e){return so.makeRotationZ(e),this.applyMatrix4(so),this}translate(e,t,n){return so.makeTranslation(e,t,n),this.applyMatrix4(so),this}scale(e,t,n){return so.makeScale(e,t,n),this.applyMatrix4(so),this}lookAt(e){return co.lookAt(e),co.updateMatrix(),this.applyMatrix4(co.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lo).negate(),this.translate(lo.x,lo.y,lo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new to(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&V(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];uo.setFromBufferAttribute(n),this.morphTargetsRelative?(mo.addVectors(this.boundingBox.min,uo.min),ho.addVectors(this.boundingBox.max,uo.max),this.boundingBox.expandByPoint(mo),this.boundingBox.expandByPoint(ho)):(this.boundingBox.expandByPoint(uo.min),this.boundingBox.expandByPoint(uo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&H(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ao);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new G,1/0);else if(e){let n=this.boundingSphere.center;if(uo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];fo.setFromBufferAttribute(n),this.morphTargetsRelative?(mo.addVectors(uo.min,fo.min),ho.addVectors(uo.max,fo.max),uo.expandByPoint(mo),uo.expandByPoint(ho)):(uo.expandByPoint(fo.min),uo.expandByPoint(fo.max))}uo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)po.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(po));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)po.fromBufferAttribute(a,t),o&&(lo.fromBufferAttribute(e,t),po.add(lo)),r=Math.max(r,n.distanceToSquared(po))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&H(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){H(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Ta(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new G,s[e]=new G;let l=new G,u=new G,d=new G,f=new W,p=new W,m=new W,h=new G,g=new G;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new G,b=new G,x=new G,S=new G;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Ta(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new G,i=new G,a=new G,o=new G,s=new G,c=new G,l=new G,u=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)po.fromBufferAttribute(e,t),po.normalize(),e.setXYZ(t,po.x,po.y,po.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Ta(a,r,i)}if(this.index===null)return V(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},_o=new G,vo=new G,yo=new K,bo=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=_o.subVectors(n,t).cross(vo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(_o),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||yo.getNormalMatrix(e),r=this.coplanarPoint(_o).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},xo=0,So=class extends Et{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xo++}),this.uuid=an(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new J(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ft,this.stencilZFail=ft,this.stencilZPass=ft,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){V(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new J().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new bo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new W().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new W().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Co=new G,wo=new G,To=new G,Eo=new G,es=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Co)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Co.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Co.copy(this.origin).addScaledVector(this.direction,t),Co.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){wo.copy(e).add(t).multiplyScalar(.5),To.copy(t).sub(e).normalize(),Eo.copy(this.origin).sub(wo);let i=e.distanceTo(t)*.5,a=-this.direction.dot(To),o=Eo.dot(this.direction),s=-Eo.dot(To),c=Eo.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(wo).addScaledVector(To,d),f}intersectSphere(e,t){if(e.radius<0)return null;Co.subVectors(e.center,this.origin);let n=Co.dot(this.direction),r=Co.dot(Co)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Co)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,j,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,j=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,j=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,j=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,j=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,j=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,j=g)),w===0)return null;let N=S/w,te=C/w,P=1/w,ne=T-N*D,F=E-te*D,re=O-N*A,ie=k-te*A,ae=ee-N*M,oe=j-te*M,se=ae*ie-oe*re,I=ne*oe-F*ae,ce=re*F-ie*ne;if(r){if(se<0||I<0||ce<0)return null}else if((se<0||I<0||ce<0)&&(se>0||I>0||ce>0))return null;let le=se+I+ce;if(le===0)return null;let ue=P*(se*D+I*A+ce*M);return(le>0?ue<0:ue>0)?null:this.at(ue/le,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ts=class extends So{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _r,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ns=new sr,rs=new es,is=new ao,as=new G,os=new G,ss=new G,cs=new G,ls=new G,us=new G,ds=new G,fs=new W,ps=new W,ms=new W,hs=new nr,gs=new nr,_s=new G,vs=new G,ys=class extends li{constructor(e=new go,t=new ts){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){gs.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(hs.fromBufferAttribute(a[e],t),o?gs.addScaledVector(hs,r):gs.addScaledVector(hs.sub(n),r))}n.add(gs)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),is.copy(n.boundingSphere),is.applyMatrix4(i),rs.copy(e.ray).recast(e.near),is.containsPoint(rs.origin)===!1&&(rs.intersectSphere(is,as)===null||rs.origin.distanceToSquared(as)>(e.far-e.near)**2)||(ns.copy(i).invert(),rs.copy(e.ray).applyMatrix4(ns),(n.boundingBox===null||rs.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,rs)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=xs(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=xs(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=xs(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=xs(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function bs(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;vs.copy(s),vs.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(vs);return c<n.near||c>n.far?null:{distance:c,point:vs.clone(),object:e}}function xs(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,os),e.getVertexAttribute(`position`,c,ss),e.getVertexAttribute(`position`,l,cs);let u=bs(e,t,n,r,os,ss,cs,_s);if(u){let t=new G;aa.getBarycoord(_s,os,ss,cs,t),i&&(e.getVertexAttribute(`uv`,s,fs),e.getVertexAttribute(`uv`,c,ps),e.getVertexAttribute(`uv`,l,ms),u.uv=new W().addScaledVector(fs,t.x).addScaledVector(ps,t.y).addScaledVector(ms,t.z)),a&&(e.getVertexAttribute(`uv1`,s,fs),e.getVertexAttribute(`uv1`,c,ps),e.getVertexAttribute(`uv1`,l,ms),u.uv1=new W().addScaledVector(fs,t.x).addScaledVector(ps,t.y).addScaledVector(ms,t.z)),o&&(e.getVertexAttribute(`normal`,s,ls),e.getVertexAttribute(`normal`,c,us),e.getVertexAttribute(`normal`,l,ds),u.normal=new G().addScaledVector(ls,t.x).addScaledVector(us,t.y).addScaledVector(ds,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new G,materialIndex:0};aa.getNormal(os,ss,cs,n.normal),u.face=n,u.barycoord=t}return u}var Ss=class extends tr{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cs=class extends Ta{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ws=new sr,Ts=new sr,Es=[],ec=new oa,tc=new sr,nc=new ys,rc=new ao,ic=class extends ys{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Cs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,tc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new oa),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ws),ec.copy(e.boundingBox).applyMatrix4(ws),this.boundingBox.union(ec)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ao),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ws),rc.copy(e.boundingSphere).applyMatrix4(ws),this.boundingSphere.union(rc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(nc.geometry=this.geometry,nc.material=this.material,nc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rc.copy(this.boundingSphere),rc.applyMatrix4(n),e.ray.intersectsSphere(rc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ws),Ts.multiplyMatrices(n,ws),nc.matrixWorld=Ts,nc.raycast(e,Es);for(let e=0,n=Es.length;e<n;e++){let n=Es[e];n.instanceId=i,n.object=this,t.push(n)}Es.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Cs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ss(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ac=new ao,oc=new W(.5,.5),sc=new G,cc=class{constructor(e=new bo,t=new bo,n=new bo,r=new bo,i=new bo,a=new bo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ht,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ac.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ac.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ac)}intersectsSprite(e){return ac.center.set(0,0,0),ac.radius=.7071067811865476+oc.distanceTo(e.center),ac.applyMatrix4(e.matrixWorld),this.intersectsSphere(ac)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(sc.x=r.normal.x>0?e.max.x:e.min.x,sc.y=r.normal.y>0?e.max.y:e.min.y,sc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(sc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},lc=new sr,uc=class e{constructor(){this.coordinateSystem=ht,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];lc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new cc),n[e].setFromProjectionMatrix(lc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new cc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},dc=class extends tr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fc=class extends tr{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},pc=class extends fc{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},mc=class extends tr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},hc=class e extends go{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new to(c,3)),this.setAttribute(`normal`,new to(l,3)),this.setAttribute(`uv`,new to(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new G;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},gc=class e extends go{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new G,l=new W;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new to(a,3)),this.setAttribute(`normal`,new to(o,3)),this.setAttribute(`uv`,new to(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},_c=class e extends go{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new G,_=new G,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new to(u,3)),this.setAttribute(`normal`,new to(d,3)),this.setAttribute(`uv`,new to(f,2));function _(n){let i=p,a=new W,m=new G,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vc=class e extends _c{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},yc=class e extends go{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new G,r=new G,i=new G;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new G;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new G;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new to(i,3)),this.setAttribute(`normal`,new to(i.slice(),3)),this.setAttribute(`uv`,new to(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new G,t=new G,n=new G,r=new G,o=new W,s=new W,c=new W;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},bc=class e extends yc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},xc=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){V(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new W:new G);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,r=[],i=[],a=[],o=new G,s=new sr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new G)}i[0]=new G,a[0]=new G;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(U(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(U(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Sc=class extends xc{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new W){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Cc=class extends Sc{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function wc(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Tc=new G,Ec=new G,el=new wc,tl=new wc,nl=new wc,rl=class extends xc{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new G){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(Ec.subVectors(r[0],r[1]).add(r[0]),c=Ec);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Tc.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Tc),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),el.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),tl.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),nl.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(el.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),tl.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),nl.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(el.calc(s),tl.calc(s),nl.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new G().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function il(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function al(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function ol(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var sl=class extends xc{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ol(e,r.x,i.x,a.x,o.x),ol(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},cl=class extends xc{constructor(e=new G,t=new G,n=new G,r=new G){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new G){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ol(e,r.x,i.x,a.x,o.x),ol(e,r.y,i.y,a.y,o.y),ol(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ll=class extends xc{constructor(e=new W,t=new W){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ul=class extends xc{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dl=class extends xc{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(al(e,r.x,i.x,a.x),al(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fl=class extends xc{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(al(e,r.x,i.x,a.x),al(e,r.y,i.y,a.y),al(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pl=Object.freeze({__proto__:null,ArcCurve:Cc,CatmullRomCurve3:rl,CubicBezierCurve:sl,CubicBezierCurve3:cl,EllipseCurve:Sc,LineCurve:ll,LineCurve3:ul,QuadraticBezierCurve:dl,QuadraticBezierCurve3:fl,SplineCurve:class extends xc{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new W){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(il(o,s.x,c.x,l.x,u.x),il(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new W().fromArray(n))}return this}}}),ml=class e extends yc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},hl=class e extends yc{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},gl=class e extends go{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new to(p,3)),this.setAttribute(`normal`,new to(m,3)),this.setAttribute(`uv`,new to(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},_l=class e extends go{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new G,d=new G,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new to(p,3)),this.setAttribute(`normal`,new to(m,3)),this.setAttribute(`uv`,new to(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},vl=class e extends go{constructor(e=new fl(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new G,s=new G,c=new W,l=new G,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),h()})(),this.setIndex(p),this.setAttribute(`position`,new to(u,3)),this.setAttribute(`normal`,new to(d,3)),this.setAttribute(`uv`,new to(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function h(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new pl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function yl(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(xl(i))i.isRenderTargetTexture?(V(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(xl(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function bl(e){let t={};for(let n=0;n<e.length;n++){let r=yl(e[n]);for(let e in r)t[e]=r[e]}return t}function xl(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Sl(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Cl(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:q.workingColorSpace}var wl={clone:yl,merge:bl},Tl=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,El=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,eu=class extends So{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tl,this.fragmentShader=El,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yl(e.uniforms),this.uniformsGroups=Sl(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new J().setHex(r.value);break;case`v2`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new nr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new sr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},tu=class extends eu{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},nu=class extends So{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new J(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _r,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ru=class extends So{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=lt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},iu=class extends So{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function au(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function ou(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var su=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},cu=class extends su{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:st,endingEnd:st}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ct:i=e,o=2*t-n;break;case R:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ct:a=e,s=2*n-t;break;case R:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},lu=class extends su{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},uu=class extends su{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},du=class extends su{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=mu(n,t,g,y,r);i[p]=fu(x,o,_,b,m)}return i}};function fu(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function pu(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function mu(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=fu(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=pu(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var hu=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=au(t,this.TimeBufferType),this.values=au(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:au(e.times,Array),values:au(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),ou(e.settings)&&(n.settings={inTangents:au(e.settings.inTangents,Array),outTangents:au(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new uu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new du(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case it:t=this.InterpolantFactoryMethodDiscrete;break;case at:t=this.InterpolantFactoryMethodLinear;break;case L:t=this.InterpolantFactoryMethodSmooth;break;case ot:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return V(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return it;case this.InterpolantFactoryMethodLinear:return at;case this.InterpolantFactoryMethodSmooth:return L;case this.InterpolantFactoryMethodBezier:return ot}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ou(this.settings)&&(gu(this.settings.inTangents,e),gu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ou(this.settings)&&(_u(this.settings.inTangents,e),_u(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(H(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(H(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){H(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){H(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&_t(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){H(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===L,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,ou(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function gu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function _u(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}hu.prototype.ValueTypeName=``,hu.prototype.TimeBufferType=Float32Array,hu.prototype.ValueBufferType=Float32Array,hu.prototype.DefaultInterpolation=at;var vu=class extends hu{constructor(e,t,n){super(e,t,n)}};vu.prototype.ValueTypeName=`bool`,vu.prototype.ValueBufferType=Array,vu.prototype.DefaultInterpolation=it,vu.prototype.InterpolantFactoryMethodLinear=void 0,vu.prototype.InterpolantFactoryMethodSmooth=void 0;var yu=class extends hu{constructor(e,t,n,r){super(e,t,n,r)}};yu.prototype.ValueTypeName=`color`;var bu=class extends hu{constructor(e,t,n,r){super(e,t,n,r)}};bu.prototype.ValueTypeName=`number`;var xu=class extends su{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)pn.slerpFlat(i,0,a,c-o,a,c,s);return i}},Su=class extends hu{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new xu(this.times,this.values,this.getValueSize(),e)}};Su.prototype.ValueTypeName=`quaternion`,Su.prototype.InterpolantFactoryMethodSmooth=void 0;var Cu=class extends hu{constructor(e,t,n){super(e,t,n)}};Cu.prototype.ValueTypeName=`string`,Cu.prototype.ValueBufferType=Array,Cu.prototype.DefaultInterpolation=it,Cu.prototype.InterpolantFactoryMethodLinear=void 0,Cu.prototype.InterpolantFactoryMethodSmooth=void 0;var wu=class extends hu{constructor(e,t,n,r){super(e,t,n,r)}};wu.prototype.ValueTypeName=`vector`;var Tu={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Eu(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Eu(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Eu(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var ed=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},td=class{constructor(e){this.manager=e===void 0?ed:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};td.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var nd=new WeakMap,rd=class extends td{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Tu.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=nd.get(a);e===void 0&&(e=[],nd.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=vt(`img`);function s(){l(),t&&t(this);let n=nd.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}nd.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),Tu.remove(`image:${e}`);let n=nd.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}nd.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Tu.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},id=class extends td{constructor(e){super(e)}load(e,t,n,r){let i=new tr,a=new rd(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},ad=class extends li{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new J(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},od=class extends ad{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(li.DEFAULT_UP),this.updateMatrix(),this.groundColor=new J(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},sd=new sr,cd=new G,ld=new G,ud=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new W(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new sr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cc,this._frameExtents=new W(1,1),this._viewportCount=1,this._viewports=[new nr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;cd.setFromMatrixPosition(e.matrixWorld),t.position.copy(cd),ld.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ld),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){sd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(sd,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(sd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},dd=new G,fd=new pn,pd=new G,md=class extends li{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new sr,this.projectionMatrix=new sr,this.projectionMatrixInverse=new sr,this.coordinateSystem=ht,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(dd,fd,pd),pd.x===1&&pd.y===1&&pd.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dd,fd,pd.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(dd,fd,pd),pd.x===1&&pd.y===1&&pd.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dd,fd,pd.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},hd=new G,gd=new W,_d=new W,vd=class extends md{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=rn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(nn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rn*2*Math.atan(Math.tan(nn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hd.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hd.x,hd.y).multiplyScalar(-e/hd.z),hd.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hd.x,hd.y).multiplyScalar(-e/hd.z)}getViewSize(e,t){return this.getViewBounds(e,gd,_d),t.subVectors(_d,gd)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(nn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},yd=class extends md{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bd=class extends ud{constructor(){super(new yd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xd=class extends ad{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(li.DEFAULT_UP),this.updateMatrix(),this.target=new li,this.shadow=new bd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Sd=class extends go{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Cd=-90,wd=1,Td=class extends li{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new vd(Cd,wd,e,t);r.layers=this.layers,this.add(r);let i=new vd(Cd,wd,e,t);i.layers=this.layers,this.add(i);let a=new vd(Cd,wd,e,t);a.layers=this.layers,this.add(a);let o=new vd(Cd,wd,e,t);o.layers=this.layers,this.add(o);let s=new vd(Cd,wd,e,t);s.layers=this.layers,this.add(s);let c=new vd(Cd,wd,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ed=class extends vd{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ef=RegExp(`[\\[\\]\\.:\\/]`,`g`),tf=`[^\\[\\]\\.:\\/]`,nf=`((?:WC+[\\/:])*)`.replace(`WC`,tf),rf=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,tf),af=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,tf),of=RegExp(`^`+nf+`([^\\[\\]:\\/]+)?`+rf+af+`$`),sf=[`material`,`materials`,`bones`,`map`],cf=[`__proto__`,`constructor`,`prototype`],lf=class{constructor(e,t,n){let r=n||uf.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},uf=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ef,``)}static parseTrackName(e){let t=of.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);sf.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){V(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(cf.includes(r)||cf.includes(n.objectIndex)||cf.includes(i)||cf.includes(a)){H(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){H(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){H(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){H(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){H(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){H(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){H(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){H(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};uf.Composite=lf,uf.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},uf.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},uf.prototype.GetterByBindingType=[uf.prototype._getValue_direct,uf.prototype._getValue_array,uf.prototype._getValue_arrayElement,uf.prototype._getValue_toArray],uf.prototype.SetterByBindingTypeAndVersioning=[[uf.prototype._setValue_direct,uf.prototype._setValue_direct_setNeedsUpdate,uf.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[uf.prototype._setValue_array,uf.prototype._setValue_array_setNeedsUpdate,uf.prototype._setValue_array_setMatrixWorldNeedsUpdate],[uf.prototype._setValue_arrayElement,uf.prototype._setValue_arrayElement_setNeedsUpdate,uf.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[uf.prototype._setValue_fromArray,uf.prototype._setValue_fromArray_setNeedsUpdate,uf.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};var df=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}();function ff(e){Math.abs(e)>65504&&V(`DataUtils.toHalfFloat(): Value out of range.`),e=U(e,-65504,65504),df.floatView[0]=e;let t=df.uint32View[0],n=t>>23&511;return df.baseTable[n]+((t&8388607)>>df.shiftTable[n])}function pf(e){let t=e>>10;return df.uint32View[0]=df.mantissaTable[df.offsetTable[t]+(e&1023)]+df.exponentTable[t],df.floatView[0]}var mf=class{static toHalfFloat(e){return ff(e)}static fromHalfFloat(e){return pf(e)}};function hf(e,t,n,r){let i=gf(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case ee:return e*t*4/i.components*i.byteLength;case j:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case N:case te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ne:case re:return Math.max(e,16)*Math.max(t,8)/4;case P:case F:return Math.max(e,8)*Math.max(t,8)/2;case ie:case ae:case se:case I:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case oe:case ce:case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case de:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case fe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case pe:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case me:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case he:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ve:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Se:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ce:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case we:case Te:case Ee:return Math.ceil(e/4)*Math.ceil(t/4)*16;case et:case tt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case nt:case rt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function gf(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?V(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function _f(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function vf(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var Y={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},yf=class extends ir{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new dc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new hc(5,5,5),i=new eu({name:`CubemapFromEquirect`,uniforms:yl(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ys(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new Td(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},bf=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Td(1,10,null),this._boxMesh=new ys(new hc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=wf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function xf(e,t,n){return new yf(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:z,depthBuffer:n})}function Sf(e,t,n){return new eu({name:e,uniforms:t,vertexShader:Y.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Cf(e){return Sf(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function wf(e){return Sf(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Tf=256,Ef=256,ep=512,tp=class{constructor(e){this._cubeMapGenerator=new bf(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(cn(6/i),16),Tf),s=Math.min(2*a,Ef),c=2/s,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=xf(a,!1,!1),n.texture.minFilter=o);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=np());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(cn(n),Ef),ep);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=xf(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function np(){return Sf(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var X={common:{diffuse:{value:new J(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new K}},envmap:{envMap:{value:null},envMapRotation:{value:new K},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new K}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new K}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new K},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new K},normalScale:{value:new W(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new K},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new K}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new K}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new K}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new J(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new J(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0},uvTransform:{value:new K}},sprite:{diffuse:{value:new J(0xffffff)},opacity:{value:1},center:{value:new W(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}}},rp={basic:{uniforms:bl([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:Y.meshbasic_vert,fragmentShader:Y.meshbasic_frag},lambert:{uniforms:bl([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new J(0)},envMapIntensity:{value:1}}]),vertexShader:Y.meshlambert_vert,fragmentShader:Y.meshlambert_frag},phong:{uniforms:bl([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new J(0)},specular:{value:new J(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Y.meshphong_vert,fragmentShader:Y.meshphong_frag},standard:{uniforms:bl([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new J(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag},toon:{uniforms:bl([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new J(0)}}]),vertexShader:Y.meshtoon_vert,fragmentShader:Y.meshtoon_frag},matcap:{uniforms:bl([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:Y.meshmatcap_vert,fragmentShader:Y.meshmatcap_frag},points:{uniforms:bl([X.points,X.fog]),vertexShader:Y.points_vert,fragmentShader:Y.points_frag},dashed:{uniforms:bl([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Y.linedashed_vert,fragmentShader:Y.linedashed_frag},depth:{uniforms:bl([X.common,X.displacementmap]),vertexShader:Y.depth_vert,fragmentShader:Y.depth_frag},normal:{uniforms:bl([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:Y.meshnormal_vert,fragmentShader:Y.meshnormal_frag},sprite:{uniforms:bl([X.sprite,X.fog]),vertexShader:Y.sprite_vert,fragmentShader:Y.sprite_frag},background:{uniforms:{uvTransform:{value:new K},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Y.background_vert,fragmentShader:Y.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new K}},vertexShader:Y.backgroundCube_vert,fragmentShader:Y.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Y.cube_vert,fragmentShader:Y.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Y.equirect_vert,fragmentShader:Y.equirect_frag},distance:{uniforms:bl([X.common,X.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Y.distance_vert,fragmentShader:Y.distance_frag},shadow:{uniforms:bl([X.lights,X.fog,{color:{value:new J(0)},opacity:{value:1}}]),vertexShader:Y.shadow_vert,fragmentShader:Y.shadow_frag}};rp.physical={uniforms:bl([rp.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new K},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new K},clearcoatNormalScale:{value:new W(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new K},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new K},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new K},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new K},sheen:{value:0},sheenColor:{value:new J(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new K},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new K},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new K},transmissionSamplerSize:{value:new W},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new K},attenuationDistance:{value:0},attenuationColor:{value:new J(0)},specularColor:{value:new J(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new K},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new K},anisotropyVector:{value:new W},anisotropyMap:{value:null},anisotropyMapTransform:{value:new K}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag};var ip={r:0,b:0,g:0},ap=new sr,op=new K;op.set(-1,0,0,0,1,0,0,0,1);function sp(e,t,n,r,i,a){let o=new J(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new tp(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(ip,Cl(e)),n.buffers.color.setClear(ip.r,ip.g,ip.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new ys(new hc(1,1,1),new eu({name:`BackgroundCubeMaterial`,uniforms:yl(rp.backgroundCube.uniforms),vertexShader:rp.backgroundCube.vertexShader,fragmentShader:rp.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ap.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(op),l.material.toneMapped=q.getTransfer(i.colorSpace)!==dt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ys(new gl(2,2),new eu({name:`BackgroundMaterial`,uniforms:yl(rp.background.uniforms),vertexShader:rp.background.vertexShader,fragmentShader:rp.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=q.getTransfer(i.colorSpace)!==dt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function cp(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function lp(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function up(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(V(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&V(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&V(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function dp(e){let t=this,n=null,r=0,i=!1,a=!1,o=new bo,s=new K,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var fp=256,pp=3,mp=20,hp=256,gp=16,_p=3,vp=new G,yp=new J,bp=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new bf(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=vp}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(yp));let h=new Td(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(fp,cn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?fp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=xf(e,!1,!1),n=Math.log2(e)-pp;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xf(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=xp(),this._integrationMaterial=Sp());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/gp);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-_p)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(hp*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Cp());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function xp(){return Sf(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hp}u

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
	`)}function Sp(){return Sf(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gp}},`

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
	`)}function Cp(){return Sf(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${mp}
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
	`)}function wp(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new yf(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new bp(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new bp(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function Tp(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Ct(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Ep(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?eo:Ea)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function em(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function tm(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:H(`WebGLInfo: Unknown draw mode:`,r)}}}}function nm(e,t,n){let r=new WeakMap,i=new nr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new ar(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new W(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function rm(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var im={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function am(e,t,n,r,i,a){let o=new ir(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new go;u.setAttribute(`position`,new to([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new to([0,2,0,0,2,0],2));let d=new tu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ys(u,d),p=new yd(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new ir(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new ir(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new fc(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},q.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=im[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var om=new tr,sm=new fc(1,1),cm=new pc(1),lm=new ar,um=new or,dm=new dc,fm=[],pm=[],mm=new Float32Array(16),hm=new Float32Array(9),gm=new Float32Array(4);function _m(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=fm[i];if(a===void 0&&(a=new Float32Array(i),fm[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function vm(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ym(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function bm(e,t){let n=pm[t];n===void 0&&(n=new Int32Array(t),pm[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function xm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Sm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(vm(n,t))return;e.uniform2fv(this.addr,t),ym(n,t)}}function Cm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(vm(n,t))return;e.uniform3fv(this.addr,t),ym(n,t)}}function wm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(vm(n,t))return;e.uniform4fv(this.addr,t),ym(n,t)}}function Tm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(vm(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ym(n,t)}else{if(vm(n,r))return;gm.set(r),e.uniformMatrix2fv(this.addr,!1,gm),ym(n,r)}}function Em(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(vm(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ym(n,t)}else{if(vm(n,r))return;hm.set(r),e.uniformMatrix3fv(this.addr,!1,hm),ym(n,r)}}function eh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(vm(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ym(n,t)}else{if(vm(n,r))return;mm.set(r),e.uniformMatrix4fv(this.addr,!1,mm),ym(n,r)}}function th(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function nh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(vm(n,t))return;e.uniform2iv(this.addr,t),ym(n,t)}}function rh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(vm(n,t))return;e.uniform3iv(this.addr,t),ym(n,t)}}function ih(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(vm(n,t))return;e.uniform4iv(this.addr,t),ym(n,t)}}function ah(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function oh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(vm(n,t))return;e.uniform2uiv(this.addr,t),ym(n,t)}}function sh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(vm(n,t))return;e.uniform3uiv(this.addr,t),ym(n,t)}}function ch(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(vm(n,t))return;e.uniform4uiv(this.addr,t),ym(n,t)}}function lh(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function uh(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?lh(sm):om,n.setTexture2D(t||a,i)}function dh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||um,i)}function fh(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?lh(cm):dm,n.setTextureCube(t||a,i)}function ph(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||lm,i)}function mh(e){switch(e){case 5126:return xm;case 35664:return Sm;case 35665:return Cm;case 35666:return wm;case 35674:return Tm;case 35675:return Em;case 35676:return eh;case 5124:case 35670:return th;case 35667:case 35671:return nh;case 35668:case 35672:return rh;case 35669:case 35673:return ih;case 5125:return ah;case 36294:return oh;case 36295:return sh;case 36296:return ch;case 35678:case 36198:case 36298:case 36306:case 35682:return uh;case 35679:case 36299:case 36307:return dh;case 35680:case 36300:case 36308:case 36293:return fh;case 36289:case 36303:case 36311:case 36292:return ph}}function hh(e,t){e.uniform1fv(this.addr,t)}function gh(e,t){let n=_m(t,this.size,2);e.uniform2fv(this.addr,n)}function _h(e,t){let n=_m(t,this.size,3);e.uniform3fv(this.addr,n)}function vh(e,t){let n=_m(t,this.size,4);e.uniform4fv(this.addr,n)}function yh(e,t){let n=_m(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function bh(e,t){let n=_m(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function xh(e,t){let n=_m(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Sh(e,t){e.uniform1iv(this.addr,t)}function Ch(e,t){e.uniform2iv(this.addr,t)}function wh(e,t){e.uniform3iv(this.addr,t)}function Th(e,t){e.uniform4iv(this.addr,t)}function Eh(e,t){e.uniform1uiv(this.addr,t)}function eg(e,t){e.uniform2uiv(this.addr,t)}function tg(e,t){e.uniform3uiv(this.addr,t)}function ng(e,t){e.uniform4uiv(this.addr,t)}function rg(e,t,n){let r=this.cache,i=t.length,a=bm(n,i),o;vm(r,a)||(e.uniform1iv(this.addr,a),ym(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?lh(sm):om;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function ig(e,t,n){let r=this.cache,i=t.length,a=bm(n,i);vm(r,a)||(e.uniform1iv(this.addr,a),ym(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||um,a[e])}function ag(e,t,n){let r=this.cache,i=t.length,a=bm(n,i),o;vm(r,a)||(e.uniform1iv(this.addr,a),ym(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?lh(cm):dm;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function og(e,t,n){let r=this.cache,i=t.length,a=bm(n,i);vm(r,a)||(e.uniform1iv(this.addr,a),ym(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||lm,a[e])}function sg(e){switch(e){case 5126:return hh;case 35664:return gh;case 35665:return _h;case 35666:return vh;case 35674:return yh;case 35675:return bh;case 35676:return xh;case 5124:case 35670:return Sh;case 35667:case 35671:return Ch;case 35668:case 35672:return wh;case 35669:case 35673:return Th;case 5125:return Eh;case 36294:return eg;case 36295:return tg;case 36296:return ng;case 35678:case 36198:case 36298:case 36306:case 35682:return rg;case 35679:case 36299:case 36307:return ig;case 35680:case 36300:case 36308:case 36293:return ag;case 36289:case 36303:case 36311:case 36292:return og}}var cg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=mh(t.type)}},lg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sg(t.type)}},ug=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},dg=/(\w+)(\])?(\[|\.)?/g;function fg(e,t){e.seq.push(t),e.map[t.id]=t}function pg(e,t,n){let r=e.name,i=r.length;for(dg.lastIndex=0;;){let a=dg.exec(r),o=dg.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){fg(n,l===void 0?new cg(s,e,t):new lg(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new ug(s),fg(n,e)),n=e}}}var mg=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);pg(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function hg(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var gg=37297,_g=0;function vg(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var yg=new K;function bg(e){q._getMatrix(yg,q.workingColorSpace,e);let t=`mat3( ${yg.elements.map(e=>e.toFixed(4))} )`;switch(q.getTransfer(e)){case B:return[t,`LinearTransferOETF`];case dt:return[t,`sRGBTransferOETF`];default:return V(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function xg(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+vg(e.getShaderSource(t),r)}return i}var Sg={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},Cg=new G;function wg(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Tg(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Eg(e){return e!==``}function e_(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function t_(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var n_=/^[ \t]*#include +<([\w\d./]+)>/gm;function r_(e){return e.replace(n_,i_)}function i_(e,t){let n=Y[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return r_(n)}var a_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function o_(e){return e.replace(a_,s_)}function s_(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function c_(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var l_={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},u_={302:`ENVMAP_MODE_REFRACTION`},d_={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function f_(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return l_[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:u_[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:d_[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Eg).join(`
`),p=wg(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Eg).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Eg).join(`
`)).length>0&&(g+=`
`)):(h=[c_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Eg).join(`
`),g=[c_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Y.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=Sg[t];return n===void 0?(V(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Y.colorspace_pars_fragment,function(e,t){let n=bg(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(q.getLuminanceCoefficients(Cg),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Cg.x.toFixed(4)}, ${Cg.y.toFixed(4)}, ${Cg.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Eg).join(`
`)),o=r_(o),o=e_(o,n),o=t_(o,n),s=r_(s),s=e_(s,n),s=t_(s,n),o=o_(o),s=o_(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=hg(i,i.VERTEX_SHADER,v),x=hg(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=xg(i,b,`vertex`),n=xg(i,x,`fragment`);H(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):V(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new mg(i,m),w=Tg(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,gg)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=_g++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var p_=0,m_=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new h_(e),t.set(e,n)),n}},h_=class{constructor(e){this.id=p_++,this.code=e,this.usedTimes=0}};function g_(e,t,n,r,i,a){let o=new vr,s=new m_,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&V(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=rp[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let ee=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,te=!!i.map,P=!!i.matcap,ne=!!x,F=ne&&x.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,I=!!i.emissiveMap,ce=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=ue&&!!i.anisotropyMap,ye=de&&!!i.clearcoatMap,be=de&&!!i.clearcoatNormalMap,xe=de&&!!i.clearcoatRoughnessMap,Se=fe&&!!i.diffuseRoughnessMap,Ce=he&&!!i.iridescenceMap,we=he&&!!i.iridescenceThicknessMap,Te=ge&&!!i.sheenColorMap,Ee=ge&&!!i.sheenRoughnessMap,et=!!i.specularMap,tt=!!i.specularColorMap,nt=!!i.specularIntensityMap,rt=_e&&!!i.transmissionMap,it=_e&&!!i.thicknessMap,at=!!i.gradientMap,L=!!i.alphaMap,ot=i.alphaTest>0,st=!!i.alphaHash,ct=!!i.extensions,R=0;i.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(R=e.toneMapping);let lt=F?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ut={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:q.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:P,envMap:ne,envMapMode:ne&&x.mapping,envMapPMREM:F,envMapMaxLod:F?lt.length-1:null,envMapSize:F?lt[0].width:null,aoMap:re,lightMap:ie,bumpMap:ae,normalMap:oe,displacementMap:se,emissiveMap:I,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ce,roughnessMap:le,anisotropy:ue,anisotropyMap:ve,clearcoat:de,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:fe,diffuseRoughnessMap:Se,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:ge,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:et,specularColorMap:tt,specularIntensityMap:nt,transmission:_e,transmissionMap:rt,thicknessMap:it,gradientMap:at,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:L,alphaTest:ot,alphaHash:st,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:I&&p(i.emissiveMap.channel),metalnessMapUv:ce&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(i.sheenRoughnessMap.channel),specularMapUv:et&&p(i.specularMap.channel),specularColorMapUv:tt&&p(i.specularColorMap.channel),specularIntensityMapUv:nt&&p(i.specularIntensityMap.channel),transmissionMapUv:rt&&p(i.transmissionMap.channel),thicknessMapUv:it&&p(i.thicknessMap.channel),alphaMapUv:L&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(oe||ue),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(te||L),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:R,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&q.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:I&&i.emissiveMap.isVideoTexture===!0&&q.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ct&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ct&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ut.vertexUv1s=c.has(1),ut.vertexUv2s=c.has(2),ut.vertexUv3s=c.has(3),c.clear(),ut},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=rp[t];n=wl.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new f_(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function __(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function v_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function y_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function b_(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||v_),r.length>1&&r.sort(t||y_),i.length>1&&i.sort(t||y_)}}}function x_(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new b_,e.set(t,[i])):n>=r.length?(i=new b_,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function S_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new G,color:new J};break;case`SpotLight`:n={position:new G,direction:new G,color:new J,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new J,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new J,groundColor:new J};break;case`RectAreaLight`:n={color:new J,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}function C_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var w_=0;function T_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function E_(e){let t=new S_,n=C_(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new G,a=new sr,o=new sr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(T_);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=w_++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function e1(e){let t=new E_(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function t1(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new e1(e),t.set(n,[a])):r>=i.length?(a=new e1(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var n1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,r1=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,i1=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],a1=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],o1=new sr,s1=new G,c1=new G;function l1(e,t,n){let i=new cc,a=new W,s=new W,c=new nr,l=new ru,u=new iu,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new eu({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new W},radius:{value:4}},vertexShader:n1,fragmentShader:r1}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new go;y.setAttribute(`position`,new Ta(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ys(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(V(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){V(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){V(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new ir(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new fc(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new yf(a.x),p.map.depthTexture=new pc(a.x,m)):(p.map=new ir(a.x,a.y),p.map.depthTexture=new fc(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),s1.setFromMatrixPosition(d.matrixWorld),e.position.copy(s1),c1.copy(e.position),c1.add(i1[t]),e.up.copy(a1[t]),e.lookAt(c1),e.updateMatrixWorld(),n.makeTranslation(-s1.x,-s1.y,-s1.z),o1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(o1,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new ir(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function u1(e,t){let n=new function(){let t=!1,n=new nr,r=null,i=new nr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ae(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Tt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ae(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new J(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,ee=0,j=e.getParameter(e.VERSION);j.indexOf(`WebGL`)===-1?j.indexOf(`OpenGL ES`)!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),A=ee>=2):(ee=parseFloat(/^WebGL (\d)/.exec(j)[1]),A=ee>=1);let M=null,N={},te=e.getParameter(e.SCISSOR_BOX),P=e.getParameter(e.VIEWPORT),ne=new nr().fromArray(te),F=new nr().fromArray(P);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ae(e.DEPTH_TEST),r.setFunc(3),le(!1),ue(1),ae(e.CULL_FACE),ce(0);function ae(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function oe(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let se={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};se[103]=e.MIN,se[104]=e.MAX;let I={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ce(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(oe(e.BLEND),p=!1);else if(p===!1&&(ae(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:H(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:H(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:H(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:H(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(se[n],se[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(I[r],I[i],I[o],I[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function le(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ue(t){t===0?oe(e.CULL_FACE):(ae(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function de(t,n,i){t?(ae(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):oe(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ae,disable:oe,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ce,setMaterial:function(t,a){t.side===2?oe(e.CULL_FACE):ae(e.CULL_FACE);let o=t.side===1;a&&(o=!o),le(o),t.blending===1&&t.transparent===!1?ce(0):ce(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),de(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:le,setCullFace:ue,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:de,setScissorTest:function(t){t?ae(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},scissor:function(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))},viewport:function(t){F.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),F.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,N={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new J(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ne.set(0,0,e.canvas.width,e.canvas.height),F.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function d1(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new W,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):vt(`canvas`)}function O(e,t,n){let r=1,i=tt(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),V(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&V(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.type===1015&&(u.has(`OES_texture_float_linear`)===!1||u.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function A(e){l.generateMipmap(e)}function ee(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function j(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];V(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&((o=u.get(`EXT_texture_norm16`))||V(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?B:q.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function M(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,V(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function N(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function P(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ne(e){re(e.target)}function F(e){ie(e.target)}function re(e){e.removeEventListener(`dispose`,ne),P(e),ae(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ie(e){e.removeEventListener(`dispose`,F),P(e),se(e)}function ae(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&oe(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function oe(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function se(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&re(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let I=0;function ce(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function le(e,t){let n=f.get(e);if(e.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)V(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)V(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ve(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function ue(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?ye(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let de={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},fe={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},pe={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function me(e,t){let n=t.magFilter,a=t.minFilter;if(t.type===1015&&t.format!==1026&&t.format!==1027&&u.has(`OES_texture_float_linear`)===!1&&((n!==1003||a!==1003&&a!==1004)&&Ct(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),n=r,a=a!==1003&&a!==1006&&t.mipmaps.length>0?i:r),l.texParameteri(e,l.TEXTURE_WRAP_S,de[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,de[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,de[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,fe[n]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,fe[a]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,pe[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function he(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,ne),te(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=ce(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&oe(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function ge(e,t,n){return Math.floor(Math.floor(e/n)/t)}function _e(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=ge(r.start,t.width,4),c=ge(n.start,t.width,4);r.start<=o+1&&s===c&&ge(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function ve(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=he(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=q.getPrimaries(q.workingColorSpace),n=t.colorSpace===``?null:q.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let s=O(t.image,!1,p.maxTextureSize);s=et(t,s);let c=m.convert(t.format,t.colorSpace),u=m.convert(t.type),f=j(t.internalFormat,c,u,t.normalized,t.colorSpace,t.isVideoTexture);me(r,t);let h,g=t.mipmaps,_=t.isVideoTexture!==!0,v=o.__version===void 0||i===!0,y=a.dataReady,x=N(t,s);if(t.isDepthTexture)f=M(t.format===E,t.type),v&&(_?d.texStorage2D(l.TEXTURE_2D,1,f,s.width,s.height):d.texImage2D(l.TEXTURE_2D,0,f,s.width,s.height,0,c,u,null));else if(t.isDataTexture){if(g.length>0){_&&v&&d.texStorage2D(l.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let e=0,t=g.length;e<t;e++)h=g[e],_?y&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,h.width,h.height,c,u,h.data):d.texImage2D(l.TEXTURE_2D,e,f,h.width,h.height,0,c,u,h.data);t.generateMipmaps=!1}else _?(v&&d.texStorage2D(l.TEXTURE_2D,x,f,s.width,s.height),y&&_e(t,s,c,u)):d.texImage2D(l.TEXTURE_2D,0,f,s.width,s.height,0,c,u,s.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){_&&v&&d.texStorage3D(l.TEXTURE_2D_ARRAY,x,f,g[0].width,g[0].height,s.depth);for(let e=0,n=g.length;e<n;e++)if(h=g[e],t.format!==1023){if(c!==null){if(_){if(y){if(t.layerUpdates.size>0){let n=hf(h.width,h.height,t.format,t.type);for(let r of t.layerUpdates){let t=h.data.subarray(r*n/h.data.BYTES_PER_ELEMENT,(r+1)*n/h.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,r,h.width,h.height,1,c,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,0,h.width,h.height,s.depth,c,h.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,e,f,h.width,h.height,s.depth,0,h.data,0,0)}else V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,0,h.width,h.height,s.depth,c,u,h.data):d.texImage3D(l.TEXTURE_2D_ARRAY,e,f,h.width,h.height,s.depth,0,c,u,h.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{_&&v&&d.texStorage2D(l.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let e=0,n=g.length;e<n;e++)h=g[e],t.format===1023?_?y&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,h.width,h.height,c,u,h.data):d.texImage2D(l.TEXTURE_2D,e,f,h.width,h.height,0,c,u,h.data):c===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,h.width,h.height,c,h.data):d.compressedTexImage2D(l.TEXTURE_2D,e,f,h.width,h.height,0,h.data)}}else if(t.isDataArrayTexture){if(_){if(v&&d.texStorage3D(l.TEXTURE_2D_ARRAY,x,f,s.width,s.height,s.depth),y){if(t.layerUpdates.size>0){let e=hf(s.width,s.height,t.format,t.type);for(let n of t.layerUpdates){let t=s.data.subarray(n*e/s.data.BYTES_PER_ELEMENT,(n+1)*e/s.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,n,s.width,s.height,1,c,u,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,s.width,s.height,s.depth,c,u,s.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,f,s.width,s.height,s.depth,0,c,u,s.data)}else if(t.isData3DTexture)_?(v&&d.texStorage3D(l.TEXTURE_3D,x,f,s.width,s.height,s.depth),y&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,s.width,s.height,s.depth,c,u,s.data)):d.texImage3D(l.TEXTURE_3D,0,f,s.width,s.height,s.depth,0,c,u,s.data);else if(t.isFramebufferTexture){if(v){if(_)d.texStorage2D(l.TEXTURE_2D,x,f,s.width,s.height);else{let e=s.width,t=s.height;for(let n=0;n<x;n++)d.texImage2D(l.TEXTURE_2D,n,f,e,t,0,c,u,null),e>>=1,t>>=1}}}else if(t.isHTMLTexture){if(typeof l.texElementSubImage2D==`function`){let n=l.canvas,r;if(n.getAttribute(`content`)!==`drawable`&&n.setAttribute(`content`,`drawable`),s.hasAttribute(`drawable`)||s.setAttribute(`drawable`,``),s.parentNode!==n){n.appendChild(s),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}try{r=n.getElementImageDefaultSize(s)}catch(e){if(e.name!==`InvalidStateError`)throw e;n.requestPaint();return}let i=Math.ceil(r.width),a=Math.ceil(r.height);if(i===0||a===0)return;(v||e.__width!==i||e.__height!==a)&&(d.texImage2D(l.TEXTURE_2D,0,l.RGBA8,i,a,0,l.RGBA,l.UNSIGNED_BYTE,null),e.__width=i,e.__height=a),l.texElementSubImage2D(l.TEXTURE_2D,0,0,0,s,{width:i,height:a}),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let e=tt(g[0]);d.texStorage2D(l.TEXTURE_2D,x,f,e.width,e.height)}for(let e=0,t=g.length;e<t;e++)h=g[e],_?y&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,c,u,h):d.texImage2D(l.TEXTURE_2D,e,f,c,u,h);t.generateMipmaps=!1}else if(_){if(v){let e=tt(s);d.texStorage2D(l.TEXTURE_2D,x,f,e.width,e.height)}y&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,c,u,s)}else d.texImage2D(l.TEXTURE_2D,0,f,c,u,s);k(t)&&t.mipmapsAutoUpdate===!0&&A(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function ye(e,t,n){if(t.image.length!==6)return;let r=he(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=q.getPrimaries(q.workingColorSpace),o=t.colorSpace===``?null:q.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=O(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=et(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=j(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=N(t,h),C;if(me(l.TEXTURE_CUBE_MAP,t),t.isDepthTexture){if(v=M(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=tt(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}k(t)&&t.mipmapsAutoUpdate===!0&&A(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function be(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=j(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),Ee(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,Te(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function xe(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=M(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;Ee(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Te(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Te(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=j(i.internalFormat,a,o,i.normalized,i.colorSpace);Ee(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Te(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Te(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function Se(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?ue(t.depthTexture,0):le(t.depthTexture,0);let o=i.__webglTexture,s=Te(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)Ee(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)Ee(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ce(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)Se(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?Se(t.__webglFramebuffer[0],e,0):Se(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),xe(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),xe(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}let we=[];function Te(e){return Math.min(p.maxSamples,e.samples)}function Ee(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function et(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(q.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&V(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):H(`WebGLTextures: Unsupported texture color space:`,n)),t}function tt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=I;return e>=p.maxTextures&&V(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),I+=1,e},this.resetTextureUnits=function(){I=0},this.getTextureUnits=function(){return I},this.setTextureUnits=function(e){I=e},this.setTexture2D=le,this.setTexture2DArray=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?ve(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?ve(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)},this.setTextureCube=ue,this.rebindTextures=function(e,t,n){let r=f.get(e);t!==void 0&&be(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&Ce(e)},this.setupRenderTarget=function(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,F),te(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&Ee(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=j(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=Te(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),xe(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),me(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)be(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else be(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t)?A(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),me(o,r),be(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),k(r)&&A(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),me(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)be(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else be(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t)?A(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&Ce(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(Ee(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(we.length=0,we.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&we.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,we))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Ee,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):re(t))}C.clear(),b.clear()}}function f1(e,t){return{convert:function(n,r=``){let i,a=q.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var p1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m1=`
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

}`,h1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new mc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new eu({vertexShader:p1,fragmentShader:m1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ys(new gl(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},g1=class extends Et{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new h1,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new W,k=null,A=null,ee=new vd;ee.viewport=new nr;let j=new vd;j.viewport=new nr;let M=[ee,j],N=new Ed,te=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new fi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new fi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new fi,C[e]=t),t.getHandSpace()};function ne(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function F(){r.removeEventListener(`select`,ne),r.removeEventListener(`selectstart`,ne),r.removeEventListener(`selectend`,ne),r.removeEventListener(`squeeze`,ne),r.removeEventListener(`squeezestart`,ne),r.removeEventListener(`squeezeend`,ne),r.removeEventListener(`end`,F),r.removeEventListener(`inputsourceschange`,re);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}te=null,P=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ne),r.addEventListener(`selectstart`,ne),r.addEventListener(`selectend`,ne),r.addEventListener(`squeeze`,ne),r.addEventListener(`squeezestart`,ne),r.addEventListener(`squeezeend`,ne),r.addEventListener(`end`,F),r.addEventListener(`inputsourceschange`,re),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new ir(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new fc(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new ir(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),se.setContext(r),se.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ie(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),N.near=j.near=ee.near=t,N.far=j.far=ee.far=n,(te!==N.near||P!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),te=N.near,P=N.far),N.layers.mask=e.layers.mask|6,ee.layers.mask=N.layers.mask&-5,j.layers.mask=N.layers.mask&-3;let i=e.parent,a=N.cameras;ie(N,i);for(let e=0;e<a.length;e++)ie(a[e],i);N.projectionMatrix.copy(ee.projectionMatrix),N.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),ae(e,N,i)};function ae(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=rn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(N)},this.getCameraTexture=function(e){return v[e]};let oe=null,se=new _f;se.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==N.cameras.length&&(N.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=M[n];o===void 0&&(o=new vd,o.layers.enable(n),o.viewport=new nr,M[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),i===!0&&N.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new mc,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}oe&&oe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){oe=e},this.dispose=function(){}}},_1=new sr,v1=new K;v1.set(-1,0,0,0,1,0,0,0,1);function y1(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(_1.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(v1),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,Cl(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function b1(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?V(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):V(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var x1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),S1=null;function C1(){return S1===null&&(S1=new Ss(x1,16,16,k,g),S1.name=`DFG_LUT`,S1.minFilter=o,S1.magFilter=o,S1.wrapS=t,S1.wrapT=t,S1.generateMipmaps=!1,S1.needsUpdate=!0),S1}var w1=class{constructor(e={}){let{canvas:t=yt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([ee,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]},k=null,j=null,M=[],N=[],te=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,ne=!1,F=null,re=null,ie=null,ae=null;this._outputColorSpace=ut;let oe=0,se=0,I=null,ce=-1,le=null,ue=new nr,de=new nr,fe=null,pe=new J(0),me=0,he=t.width,ge=t.height,_e=1,ve=null,ye=null,be=new nr(0,0,he,ge),xe=new nr(0,0,he,ge),Se=!1,Ce=new cc,we=new uc,Te=!1,Ee=!1,et=new sr,tt=new G,nt=new nr,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function at(){return I===null?_e:1}let L=n;function ot(e,n){return t.getContext(e,n)}let st,ct,R,lt,z,B,dt,ft,pt,mt,gt,_t,vt,bt,St,Ct,Tt,Et,en,tn,nn,rn,an;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,sn,!1),t.addEventListener(`webglcontextrestored`,cn,!1),t.addEventListener(`webglcontextcreationerror`,ln,!1),L===null){let t=`webgl2`;if((L=ot(t,e))===null)throw ot(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}U()}catch(e){throw t.removeEventListener(`webglcontextlost`,sn,!1),t.removeEventListener(`webglcontextrestored`,cn,!1),t.removeEventListener(`webglcontextcreationerror`,ln,!1),H(`WebGLRenderer: `+e.message),e}function U(){st=new Tp(L),st.init(),nn=new f1(L,st),ct=new up(L,st,e,nn),R=new u1(L,st),ct.reversedDepthBuffer&&h&&R.buffers.depth.setReversed(!0),re=L.createFramebuffer(),ie=L.createFramebuffer(),ae=L.createFramebuffer(),lt=new tm(L),z=new __,B=new d1(L,st,R,z,ct,nn,lt),dt=new wp(P),ft=new vf(L),rn=new cp(L,ft),pt=new Ep(L,ft,lt,rn),mt=new rm(L,pt,ft,rn,lt),Et=new nm(L,ct,B),St=new dp(z),gt=new g_(P,dt,st,ct,rn,St),_t=new y1(P,z),vt=new x_,bt=new t1(st),Tt=new sp(P,dt,R,mt,x,s),Ct=new l1(P,mt,ct),an=new b1(L,lt,ct,R),en=new lp(L,st,lt),tn=new em(L,st,lt),lt.programs=gt.programs,P.capabilities=ct,P.extensions=st,P.properties=z,P.renderLists=vt,P.shadowMap=Ct,P.state=R,P.info=lt}S!==1009&&(te=new am(S,t.width,t.height,o,r,i));let on=new g1(P,L);this.xr=on,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=st.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=st.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(e){e!==void 0&&e!==_e&&(_e=e,this.setSize(he,ge,!1))},this.getSize=function(e){return e.set(he,ge)},this.setSize=function(e,n,r=!0){on.isPresenting?V(`WebGLRenderer: Can't change size while VR device is presenting.`):(he=e,ge=n,t.width=Math.floor(e*_e),t.height=Math.floor(n*_e),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),te!==null&&te.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(he*_e,ge*_e).floor()},this.setDrawingBufferSize=function(e,n,r){he=e,ge=n,_e=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),te!==null&&te.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)H(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){V(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}te.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ue)},this.getViewport=function(e){return e.copy(be)},this.setViewport=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),R.viewport(ue.copy(be).multiplyScalar(at()).round())},this.getScissor=function(e){return e.copy(xe)},this.setScissor=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),R.scissor(de.copy(xe).multiplyScalar(at()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(e){R.setScissorTest(Se=e)},this.setOpaqueSort=function(e){ve=e},this.setTransparentSort=function(e){ye=e},this.getClearColor=function(e){return e.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(I!==null){let t=I.texture.format;e=C.has(t)}if(e){let e=I.texture.type,t=w.has(e),n=Tt.getClearColor(),r=Tt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,L.clearBufferuiv(L.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,L.clearBufferiv(L.COLOR,0,E))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),F=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,sn,!1),t.removeEventListener(`webglcontextrestored`,cn,!1),t.removeEventListener(`webglcontextcreationerror`,ln,!1),te!==null&&te.dispose(),Tt.dispose(),vt.dispose(),bt.dispose(),B.dispose(),z.dispose(),dt.dispose(),mt.dispose(),pt.dispose(),rn.dispose(),an.dispose(),gt.dispose(),on.dispose(),on.removeEventListener(`sessionstart`,W),on.removeEventListener(`sessionend`,pn),mn.stop()};function sn(e){e.preventDefault(),xt(`WebGLRenderer: Context Lost.`),ne=!0}function cn(){xt(`WebGLRenderer: Context Restored.`),ne=!1;let e=lt.autoReset,t=Ct.enabled,n=Ct.autoUpdate,r=Ct.needsUpdate,i=Ct.type;U(),lt.autoReset=e,Ct.enabled=t,Ct.autoUpdate=n,Ct.needsUpdate=r,Ct.type=i}function ln(e){H(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function un(e){let t=e.target;t.removeEventListener(`dispose`,un),function(e){(function(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){gt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&gt.releaseShaderCache(e)})(e),z.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=rt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=wn(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=pt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;rn.setup(i,r,s,n,c);let h,g=en;if(c!==null&&(h=ft.get(c),(g=tn).setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*at()),g.setMode(L.LINES)):g.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*at()),i.isLineSegments?g.setMode(L.LINES):i.isLineLoop?g.setMode(L.LINE_LOOP):g.setMode(L.LINE_STRIP)}else i.isPoints?g.setMode(L.POINTS):i.isSprite&&g.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(st.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ft.get(c).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function dn(e,t,n,r){F!==null&&e.isNodeMaterial&&F.setObject(r,e),Te===!0&&St.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,bn(e,t,r),e.side=0,e.needsUpdate=!0,bn(e,t,r),e.side=2):bn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),F!==null&&F.renderStart(e,t,n),j=bt.get(n),j.init(t),N.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),F!==null&&F.updateLights(j.state.lightsArray),Ee=this.localClippingEnabled,(Te=St.init(this.clippingPlanes,Ee))===!0&&St.setGlobalState(this.clippingPlanes,t),F!==null&&Ct.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];dn(o,n,t,e),r.add(o)}else dn(i,n,t,e),r.add(i)}}),j=N.pop(),F!==null&&F.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=z.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}st.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let fn=null;function W(){mn.stop()}function pn(){mn.start()}let mn=new _f;mn.setAnimationLoop(function(e){fn&&fn(e)}),typeof self<`u`&&mn.setContext(self),this.setAnimationLoop=function(e){fn=e,on.setAnimationLoop(e),e===null?mn.stop():mn.start()},on.addEventListener(`sessionstart`,W),on.addEventListener(`sessionend`,pn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){H(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ne===!0)return;F!==null&&F.renderStart(e,t);let n=on.enabled===!0&&on.isPresenting===!0,r=te!==null&&(I===null||n)&&te.begin(P,I);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),on.enabled===!0&&on.isPresenting===!0&&(te===null||te.isCompositing()===!1)&&(on.cameraAutoUpdate===!0&&on.updateCamera(t),t=on.getCamera()),e.isScene===!0&&e.onBeforeRender(P,e,t,I),j=bt.get(e,N.length),j.init(t),j.state.textureUnits=B.getTextureUnits(),N.push(j),et.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?we.setFromArrayCamera(t):Ce.setFromProjectionMatrix(et,ht,t.reversedDepth),Ee=this.localClippingEnabled,Te=St.init(this.clippingPlanes,Ee),k=vt.get(e,M.length),k.init(),M.push(k),this.info.render.frame++,on.enabled===!0&&on.isPresenting===!0){let e=P.xr.getDepthSensingMesh();e!==null&&hn(e,t,-1/0,P.sortObjects)}hn(e,t,0,P.sortObjects),k.finish(),F!==null&&F.updateLights(j.state.lightsArray),P.sortObjects===!0&&k.sort(ve,ye),(it=on.enabled===!1||on.isPresenting===!1||on.hasDepthSensing()===!1)&&Tt.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),Te===!0&&St.beginShadows();let i=j.state.shadowsArray;if(Ct.render(i,e,t),Te===!0&&St.endShadows(),(r&&te.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)gn(n,r,e,i[t]);it&&Tt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];K(k,e,n,n.viewport)}}else r.length>0&&gn(n,r,e,t),it&&Tt.render(e),K(k,e,t)}I!==null&&se===0&&(B.updateMultisampleRenderTarget(I),B.updateRenderTargetMipmap(I)),r&&te.end(P),e.isScene===!0&&e.onAfterRender(P,e,t),rn.resetDefaultState(),ce=-1,le=null,N.pop(),N.length>0?(j=N[N.length-1],B.setTextureUnits(j.state.textureUnits),Te===!0&&St.setGlobalState(P.clippingPlanes,j.state.camera)):j=null,M.pop(),k=M.length>0?M[M.length-1]:null,F!==null&&F.renderEnd()};function hn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?we:Ce;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&nt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(et);let i=mt.update(e),a=e.material;a.visible&&k.push(e,i,a,n,nt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?we:Ce;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=mt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),nt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),nt.copy(e.boundingSphere.center)),nt.applyMatrix4(e.matrixWorld).applyMatrix4(et)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,nt.z,s,t)}}else a.visible&&k.push(e,i,a,n,nt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)hn(i[e],t,n,r)}function K(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),Te===!0&&St.setGlobalState(P.clippingPlanes,n),r&&R.viewport(ue.copy(r)),i.length>0&&_n(i,t,n),a.length>0&&_n(a,t,n),o.length>0&&_n(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function gn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=st.has(`EXT_color_buffer_half_float`)||st.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new ir(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,ct.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:q.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||ue;a.setSize(o.z*P.transmissionResolutionScale,o.w*P.transmissionResolutionScale);let s=P.getRenderTarget(),u=P.getActiveCubeFace(),d=P.getActiveMipmapLevel();P.setRenderTarget(a),P.getClearColor(pe),(me=P.getClearAlpha())<1&&P.setClearColor(0xffffff,.5),P.clear(),it&&Tt.render(n);let f=P.toneMapping;P.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),Te===!0&&St.setGlobalState(P.clippingPlanes,r),_n(e,n,r),B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a),st.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,vn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a))}P.setRenderTarget(s,u,d),P.setClearColor(pe,me),p!==void 0&&(r.viewport=p),P.toneMapping=f}function _n(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&vn(o,t,n,s,l,c)}}function vn(e,t,n,r,i,a){F!==null&&i.isNodeMaterial&&F.setObject(e,i),e.onBeforeRender(P,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(P,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=2):P.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(P,t,n,r,i,a)}function yn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function bn(e,t,n){t.isScene!==!0&&(t=rt);let r=z.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=gt.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=gt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=dt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,un),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Cn(e,s),d}else s.uniforms=gt.getUniforms(e),F!==null&&e.isNodeMaterial&&F.build(e,n,s),e.onBeforeCompile(s,P),d=gt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=St.uniform),Cn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=yn(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function xn(e,t,n,r,i){let a=z.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=bn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Sn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=mg.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Cn(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function wn(e,t,n,r,i){t.isScene!==!0&&(t=rt),B.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=I===null?P.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:q.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=dt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(h=P.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=z.get(r),y=j.state.lights;if(Te===!0&&(Ee===!0||e!==le)){let t=e===le&&r.id===ce;St.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==St.numPlanes||v.numIntersection!==St.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===yn(j.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?xn(r,t,i,s,h):bn(r,t,i),F&&r.isNodeMaterial&&F.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(R.useProgram(S.program)&&(T=w=C=!0),r.id!==ce&&(ce=r.id,w=!0),C||le!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(L,`projectionMatrix`,e.projectionMatrix),E.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(L,tt.setFromMatrixPosition(e.matrixWorld)),ct.logarithmicDepthBuffer&&E.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),le!==e&&(le=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(L,`sunShadowMap`,y.state.sunShadowMap,B),y.state.directionalShadowMap.length>0&&E.setValue(L,`directionalShadowMap`,y.state.directionalShadowMap,B),y.state.spotShadowMap.length>0&&E.setValue(L,`spotShadowMap`,y.state.spotShadowMap,B),y.state.pointShadowMap.length>0&&E.setValue(L,`pointShadowMap`,y.state.pointShadowMap,B)),i.isSkinnedMesh){E.setOptional(L,i,`bindMatrix`),E.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(L,`boneTexture`,e.boneTexture,B))}i.isBatchedMesh&&(E.setOptional(L,i,`batchingTexture`),E.setValue(L,`batchingTexture`,i._matricesTexture,B),E.setOptional(L,i,`batchingIdTexture`),E.setValue(L,`batchingIdTexture`,i._indirectTexture,B),E.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(L,`batchingColorTexture`,i._colorsTexture,B));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&Et.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=C1()),w){if(E.setValue(L,`toneMappingExposure`,P.toneMappingExposure),v.needsLights&&Tn(O,T),a&&r.fog===!0&&_t.refreshFogUniforms(O,a),_t.refreshMaterialUniforms(O,r,_e,ge,j.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution,O.probesIntensity.value=e.intensity}mg.upload(L,Sn(v),O,B)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(mg.upload(L,Sn(v),O,B),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(L,`center`,i.center),E.setValue(L,`modelViewMatrix`,i.modelViewMatrix),E.setValue(L,`normalMatrix`,i.normalMatrix),E.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];an.update(n,S),an.bind(n,S)}}return S}function Tn(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(e,t,n){let r=z.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){I=e,oe=t,se=n;let r=null,i=!1,a=!1;if(e){let o=z.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest,R.viewport(ue),R.scissor(de),R.setScissorTest(fe),ce=-1;return}if(o.__webglFramebuffer===void 0)B.setupRenderTarget(e);else if(o.__hasExternalTextures)B.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);B.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&B.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest}else ue.copy(be).multiplyScalar(_e).round(),de.copy(xe).multiplyScalar(_e).round(),fe=Se;if(n!==0&&(r=re),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(ue),R.scissor(de),R.setScissorTest(fe),i){let r=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=z.get(e.textures[t]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}ce=-1};function En(e){let t=z.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ct.textureFormatReadable(e.format),t.__typeReadable=ct.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=En(o);if(u.__formatReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,nn.convert(c),nn.convert(l),a)}finally{R.bindFramebuffer(L.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let f=En(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,nn.convert(u),nn.convert(d),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),R.bindFramebuffer(L.READ_FRAMEBUFFER,o);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await wt(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(p),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;B.setTexture2D(e,0),R.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=nn.convert(t.format),_=nn.convert(t.type),v;t.isData3DTexture?(B.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(B.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(B.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=z.get(e),r=z.get(t),h=z.get(n.__renderTarget),g=z.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||z.has(e)){let n=z.get(e),r=z.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,ie),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,ae);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){z.get(e).__webglFramebuffer===void 0&&B.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?B.setTextureCube(e,0):e.isData3DTexture?B.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?B.setTexture2DArray(e,0):B.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){oe=0,se=0,I=null,R.reset(),rn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ht}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=q._getDrawingBufferColorSpace(e),t.unpackColorSpace=q._getUnpackColorSpace()}},T1=class{volume=.7;ctx=null;out;wet;noise;bed=null;place=``;wake(){if(!this.ctx){try{this.ctx=new AudioContext}catch{return}let e=this.ctx;this.out=e.createGain(),this.out.gain.value=this.volume;let t=e.createDynamicsCompressor();this.out.connect(t).connect(e.destination),this.noise=e.createBuffer(1,e.sampleRate*4,e.sampleRate);let n=this.noise.getChannelData(0),r=0;for(let e=0;e<n.length;e++)r=r*.985+(Math.random()*2-1)*.12,n[e]=r;let i=e.createConvolver(),a=e.createBuffer(2,e.sampleRate*1.8,e.sampleRate);for(let e=0;e<2;e++){let t=a.getChannelData(e),n=0;for(let e=0;e<t.length;e++)n+=(Math.random()*2-1-n)*.25,t[e]=n*(1-e/t.length)**3}i.buffer=a,this.wet=e.createGain(),this.wet.gain.value=.5,this.wet.connect(i).connect(this.out),this.place&&this.ambience(this.place)}this.ctx.resume()}setVolume(e){this.volume=e,this.ctx&&this.out.gain.setTargetAtTime(e,this.ctx.currentTime,.05)}sleep(){this.ctx?.suspend()}ambience(e){this.place=e;let t=this.ctx;if(!t)return;let n=this.bed;n&&(n.gain.gain.setTargetAtTime(0,t.currentTime,.8),setTimeout(n.stop,4e3));let r={vent:[180,.5,[41,61.5,82.4]],mat:[420,.28,[55,82.5,110.3]],sand:[520,.3,[49,73.5,98.2]],seafloor:[340,.3,[46.2,69.3,92.8]],cambrian:[460,.3,[51.9,77.8,103.8]],reef:[620,.32,[58.3,87.3,116.5]],delta:[900,.34,[65.4,98,130.8]]},[i,a,o]=r[e]??r.vent,s=t.createGain();s.gain.value=0,s.gain.setTargetAtTime(1,t.currentTime,1.5),s.connect(this.out);let c=t.createBufferSource();c.buffer=this.noise,c.loop=!0;let l=t.createBiquadFilter();l.type=`lowpass`,l.frequency.value=i;let u=t.createGain();u.gain.value=a,c.connect(l).connect(u).connect(s),c.start();let d=t.createOscillator(),f=t.createGain();d.frequency.value=.09,f.gain.value=i*.4,d.connect(f).connect(l.frequency),d.start();let p=o.map((e,n)=>{let r=t.createOscillator(),i=t.createGain(),a=t.createOscillator(),o=t.createGain();return r.frequency.value=e,i.gain.value=.045/(1+n*.5),a.frequency.value=.05+n*.031,o.gain.value=.02/(1+n),a.connect(o).connect(i.gain),r.connect(i).connect(s),r.start(),a.start(),[r,a]});this.bed={gain:s,stop:()=>{for(let e of[c,d,...p.flat()])e.stop();s.disconnect()}}}tone(e,t,n,r,i=`sine`,a=0){let o=this.ctx;if(!o||o.state!==`running`)return;let s=o.currentTime+a,c=o.createOscillator(),l=o.createGain();c.type=i,c.frequency.setValueAtTime(e,s),c.frequency.exponentialRampToValueAtTime(Math.max(20,t),s+n),l.gain.setValueAtTime(0,s),l.gain.linearRampToValueAtTime(r,s+Math.min(.02,n*.2)),l.gain.exponentialRampToValueAtTime(8e-4,s+n),c.connect(l),l.connect(this.out),l.connect(this.wet),c.start(s),c.stop(s+n+.05)}hiss(e,t,n,r,i=0){let a=this.ctx;if(!a||a.state!==`running`)return;let o=a.currentTime+i,s=a.createBufferSource(),c=a.createBiquadFilter(),l=a.createGain();s.buffer=this.noise,s.loop=!0,c.type=`bandpass`,c.frequency.setValueAtTime(e,o),c.frequency.exponentialRampToValueAtTime(e*.5,o+n),c.Q.value=t,l.gain.setValueAtTime(0,o),l.gain.linearRampToValueAtTime(r,o+.015),l.gain.exponentialRampToValueAtTime(8e-4,o+n),s.connect(c).connect(l),l.connect(this.out),l.connect(this.wet),s.start(o,Math.random()*3),s.stop(o+n+.05)}use(e){e===`stun`?(this.hiss(3200,1.4,.1,.5),this.tone(420,90,.16,.12,`triangle`)):e===`pull`?(this.hiss(700,.9,.16,.7),this.tone(170,60,.2,.16)):e===`cloud`?(this.hiss(900,.5,1.3,.55),this.tone(120,70,.9,.08)):e===`reel`?this.hiss(1500,2.4,.7,.35):(this.hiss(520,.7,.32,.9),this.tone(95,50,.22,.16))}lastEat=0;eat(e){let t=performance.now();!e&&t-this.lastEat<70||(this.lastEat=t,e?(this.tone(210,70,.32,.3),this.hiss(500,1.5,.22,.6)):this.tone(420+Math.random()*260,760+Math.random()*300,.09,.06))}hurt(e){this.tone(130,48,.35,.18+.25*e),this.hiss(260,.8,.25,.7*e)}warn(){this.tone(78,74,.9,.3),this.tone(82.5,78,.9,.3)}bite(){this.hiss(1500,2,.09,.9),this.tone(170,60,.13,.35)}ready(){[220,330,440].forEach((e,t)=>this.tone(e,e*1.003,1.4,.1,`sine`,t*.11))}mutate(){[196,246.9,293.7,392].forEach((e,t)=>this.tone(e,e*1.002,1.7,.09,`sine`,t*.09)),this.hiss(900,1.2,.8,.25)}divide(){this.tone(95,190,.9,.24),this.hiss(320,1,.8,.5)}death(){[146.8,138.6,110].forEach((e,t)=>this.tone(e,e*.94,2.6,.14,`sine`,t*.28))}cross(){[98,146.8,196,293.7,392,587.3].forEach((e,t)=>this.tone(e,e*1.004,4.2,.08,`sine`,t*.26))}tick(){this.tone(900,700,.04,.05)}heart(){this.tone(58,40,.16,.3),this.tone(50,36,.18,.22,`sine`,.19)}},E1={uTime:{value:0},uEye:{value:new G},uTile:{value:240},uCut:{value:new nr},uBlur:{value:1}},e0=new go;e0.setAttribute(`position`,new Ta(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),e0.setAttribute(`uv`,new Ta(new Float32Array([0,0,2,0,0,2]),2));var t0=new yd(-1,1,1,-1,0,1),n0=new ys(e0);n0.frustumCulled=!1;var r0=new vi;r0.matrixAutoUpdate=!1,r0.add(n0);var i0=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`;function a0(e,t,n={}){return new eu({vertexShader:i0,fragmentShader:e,uniforms:t,defines:n,depthTest:!1,depthWrite:!1,toneMapped:!1})}function o0(e,t,n,r=!1){n0.material=t;let i=e.autoClear;e.autoClear=r,e.setRenderTarget(n),e.render(r0,t0),e.autoClear=i}var s0=`
uniform vec4 uDof; // focus distance, aperture, max blur (all blur in image heights), aspect
float cocAt(float z) {
  return clamp(uDof.y * (1.0 - uDof.x / max(z, 1e-3)), -uDof.z, uDof.z);
}`,c0=`
uniform sampler2D tScene;
uniform vec2 uTexel;
varying vec2 vUv;
${s0}
void main() {
  vec3 acc = vec3(0.0);
  float wsum = 0.0;
  float nearest = 1.0;
  float farthest = -1.0;
  for (int i = 0; i < 4; i++) {
    vec2 o = vec2(i == 0 || i == 2 ? -0.5 : 0.5, i < 2 ? -0.5 : 0.5);
    vec4 s = texture2D(tScene, vUv + o * uTexel);
    float c = cocAt(s.a);
    // Karis weight: stops single hot pixels from becoming flickering discs.
    float w = 1.0 / (1.0 + max(max(s.r, s.g), s.b));
    acc += s.rgb * w;
    wsum += w;
    nearest = min(nearest, c);
    farthest = max(farthest, c);
  }
  float coc = abs(nearest) > abs(farthest) ? nearest : farthest;
  gl_FragColor = vec4(acc / wsum, coc / uDof.z);
}`,l0=`
uniform sampler2D tHalf;
uniform vec2 uTexel;
uniform float uRadius;
varying vec2 vUv;
void main() {
  vec4 c = texture2D(tHalf, vUv);
  float centre = c.a;
  vec3 acc = c.rgb;
  float total = 1.0;
  float nearCover = 0.0;
  for (int i = 0; i < TAPS; i++) {
    float r = sqrt((float(i) + 0.5) / float(TAPS));
    float a = float(i) * 2.39996323;
    vec4 s = texture2D(tHalf, vUv + vec2(cos(a), sin(a)) * r * uRadius * uTexel);
    float sc = abs(s.a);
    // Background may not bleed over something sharper in front of it.
    if (s.a > centre) sc = min(sc, abs(centre) * 1.6);
    float m = smoothstep(r - 0.12, r + 0.02, sc);
    acc += mix(acc / total, s.rgb, m);
    total += 1.0;
    if (s.a < -0.03) nearCover += m;
  }
  gl_FragColor = vec4(acc / total, clamp(nearCover / float(TAPS) * 2.6, 0.0, 1.0));
}`,u0=`
uniform sampler2D tHalf;
uniform sampler2D tCoc;
uniform vec2 uTexel;
uniform float uRadius;
varying vec2 vUv;
void main() {
  vec4 acc = texture2D(tHalf, vUv);
  float blur = max(abs(texture2D(tCoc, vUv).a), acc.a);
  float r = blur * uRadius / sqrt(float(TAPS)) * 1.5;
  float w = 1.0;
  if (r > 0.4) {
    for (int i = 0; i < 8; i++) {
      float a = float(i) * 0.7853982 + 0.39;
      float d = i % 2 == 0 ? 1.0 : 0.55;
      acc += texture2D(tHalf, vUv + vec2(cos(a), sin(a)) * r * d * uTexel);
      w += 1.0;
    }
  }
  gl_FragColor = acc / w;
}`,d0=`
uniform sampler2D tScene;
uniform sampler2D tBlur;
uniform float uHeight;
varying vec2 vUv;
${s0}
void main() {
  vec4 s = texture2D(tScene, vUv);
  vec4 b = texture2D(tBlur, vUv);
  float px = abs(cocAt(s.a)) * uHeight;
  float k = max(smoothstep(1.0, 3.2, px), b.a);
  gl_FragColor = vec4(mix(s.rgb, b.rgb, k), s.a);
}`,f0={opaque:0,translucent:1,particles:2},p0=()=>({exposure:1,bloom:.08,bloomKnee:0,aperture:.012,maxBlur:.02,slope:new G(1,1,1),offset:new G(0,0,0),power:new G(1.3,1.3,1.3),saturation:1.3,vignette:.35,grain:.02,aberration:6e-4}),m0=6,h0=class{renderer;quality;width=1;height=1;backdrop={value:null};resolution={value:new W(1,1)};scene;backdropRT;medium;shafts;shaftsBlur;dofA;dofB;dofC;lit;bloomDown=[];bloomUp=[];ldr;edges;copy=a0(`
uniform sampler2D tMap;
varying vec2 vUv;
void main() { gl_FragColor = texture2D(tMap, vUv); }`,{tMap:{value:null}});blur=a0(`
uniform sampler2D tMap;
uniform vec2 uDir;
varying vec2 vUv;
void main() {
  vec4 c = texture2D(tMap, vUv);
  vec4 acc = c * 0.2;
  float w = 0.2;
  for (int i = 1; i <= 4; i++) {
    float fi = float(i);
    float g = exp(-fi * fi * 0.09) * 0.2;
    for (int s = -1; s <= 1; s += 2) {
      vec4 t = texture2D(tMap, vUv + uDir * fi * float(s) * 1.35);
      // Bilateral on the depth stored in alpha keeps shafts from leaking over silhouettes.
      float k = g * exp(-abs(t.a - c.a) / (0.08 * c.a + 0.2));
      acc += t * k;
      w += k;
    }
  }
  gl_FragColor = vec4(acc.rgb / w, c.a);
}`,{tMap:{value:null},uDir:{value:new W}});dofPre=a0(c0,{tScene:{value:null},uTexel:{value:new W},uDof:{value:new nr}});dofGather=this.makeGather(36);dofFill=this.makeFill(36);dofMix=a0(d0,{tScene:{value:null},tBlur:{value:null},uDof:{value:new nr},uHeight:{value:1}});down=a0(`
uniform sampler2D tMap;
uniform vec2 uTexel;
uniform float uFirst;
uniform float uKnee;
varying vec2 vUv;
vec3 fetch(vec2 o) { return min(texture2D(tMap, vUv + o * uTexel).rgb, vec3(64.0)); }
float karis(vec3 c) { return 1.0 / (1.0 + dot(c, vec3(0.2126, 0.7152, 0.0722))); }
void main() {
  vec3 a = fetch(vec2(-2, 2)), b = fetch(vec2(0, 2)), c = fetch(vec2(2, 2));
  vec3 d = fetch(vec2(-2, 0)), e = fetch(vec2(0, 0)), f = fetch(vec2(2, 0));
  vec3 g = fetch(vec2(-2, -2)), h = fetch(vec2(0, -2)), i = fetch(vec2(2, -2));
  vec3 j = fetch(vec2(-1, 1)), k = fetch(vec2(1, 1)), l = fetch(vec2(-1, -1)), m = fetch(vec2(1, -1));
  vec3 g0 = (j + k + l + m) * 0.25;
  vec3 g1 = (a + b + d + e) * 0.25;
  vec3 g2 = (b + c + e + f) * 0.25;
  vec3 g3 = (d + e + g + h) * 0.25;
  vec3 g4 = (e + f + h + i) * 0.25;
  vec3 col;
  if (uFirst > 0.5) {
    float w0 = 0.5 * karis(g0), w1 = 0.125 * karis(g1), w2 = 0.125 * karis(g2), w3 = 0.125 * karis(g3), w4 = 0.125 * karis(g4);
    col = (g0 * w0 + g1 * w1 + g2 * w2 + g3 * w3 + g4 * w4) / (w0 + w1 + w2 + w3 + w4);
    float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
    col *= uKnee > 0.0 ? smoothstep(uKnee * 0.5, uKnee * 1.5, l) : 1.0;
  } else {
    col = g0 * 0.5 + (g1 + g2 + g3 + g4) * 0.125;
  }
  gl_FragColor = vec4(max(col, 0.0), 1.0);
}`,{tMap:{value:null},uTexel:{value:new W},uFirst:{value:0},uKnee:{value:0}});up=a0(`
uniform sampler2D tMap;
uniform sampler2D tBase;
uniform vec2 uTexel;
uniform float uMix;
varying vec2 vUv;
void main() {
  vec3 s = vec3(0.0);
  for (int y = -1; y <= 1; y++)
    for (int x = -1; x <= 1; x++) {
      float w = (x == 0 ? 2.0 : 1.0) * (y == 0 ? 2.0 : 1.0);
      s += texture2D(tMap, vUv + vec2(float(x), float(y)) * uTexel).rgb * w;
    }
  gl_FragColor = vec4(mix(texture2D(tBase, vUv).rgb, s / 16.0, uMix), 1.0);
}`,{tMap:{value:null},tBase:{value:null},uTexel:{value:new W},uMix:{value:.6}});grade=a0(`
uniform sampler2D tMap;
uniform sampler2D tBloom;
uniform float uExposure, uBloom, uSaturation, uVignette, uAberration, uAspect, uFade;
uniform vec3 uSlope, uOffset, uPower;
varying vec2 vUv;

vec3 agxCurve(vec3 x) {
  vec3 x2 = x * x;
  vec3 x4 = x2 * x2;
  return 15.5 * x4 * x2 - 40.14 * x4 * x + 31.96 * x4 - 6.868 * x2 * x + 0.4298 * x2 + 0.1191 * x - 0.00232;
}
vec3 agx(vec3 v) {
  const mat3 m = mat3(
    0.842479062253094, 0.0423282422610123, 0.0423756549057051,
    0.0784335999999992, 0.878468636469772, 0.0784336,
    0.0792237451477643, 0.0791661274605434, 0.879142973793104);
  const float lo = -12.47393, hi = 4.026069;
  v = m * v;
  v = clamp(log2(max(v, 1e-10)), lo, hi);
  return agxCurve((v - lo) / (hi - lo));
}
vec3 agxInverse(vec3 v) {
  const mat3 m = mat3(
    1.19687900512017, -0.0528968517574562, -0.0529716355144438,
    -0.0980208811401368, 1.15190312990417, -0.0980434501171241,
    -0.0990297440797205, -0.0989611768448433, 1.15107367264116);
  return m * v;
}
void main() {
  vec2 d = vUv - 0.5;
  float r2 = dot(d * vec2(uAspect, 1.0), d * vec2(uAspect, 1.0));
  vec2 shift = d * r2 * uAberration * 8.0;
  vec3 c;
  c.r = texture2D(tMap, vUv + shift).r;
  c.g = texture2D(tMap, vUv).g;
  c.b = texture2D(tMap, vUv - shift).b;
  c = mix(c, texture2D(tBloom, vUv).rgb, uBloom);
  c *= uExposure;
  // Natural cos^4 falloff rather than a painted-on dark ring.
  float cosT = 1.0 / sqrt(1.0 + r2 * uVignette * 3.0);
  c *= cosT * cosT * cosT * cosT;
  c = agx(max(c, 0.0));
  c = pow(max(c * uSlope + uOffset, 0.0), uPower);
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  c = l + (c - l) * uSaturation;
  c = agxInverse(c);
  gl_FragColor = vec4(clamp(c, 0.0, 1.0) * (1.0 - uFade), 1.0);
}`,{tMap:{value:null},tBloom:{value:null},uExposure:{value:1},uBloom:{value:.05},uSlope:{value:new G(1,1,1)},uOffset:{value:new G},uPower:{value:new G(1,1,1)},uSaturation:{value:1},uVignette:{value:.3},uAberration:{value:.001},uAspect:{value:1},uFade:{value:0}});smooth=a0(`
uniform sampler2D tMap;
uniform vec2 uTexel;
varying vec2 vUv;
float luma(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }
void main() {
  vec3 m = texture2D(tMap, vUv).rgb;
  float lM = luma(m);
  float lNW = luma(texture2D(tMap, vUv + vec2(-1, -1) * uTexel).rgb);
  float lNE = luma(texture2D(tMap, vUv + vec2(1, -1) * uTexel).rgb);
  float lSW = luma(texture2D(tMap, vUv + vec2(-1, 1) * uTexel).rgb);
  float lSE = luma(texture2D(tMap, vUv + vec2(1, 1) * uTexel).rgb);
  float lo = min(lM, min(min(lNW, lNE), min(lSW, lSE)));
  float hi = max(lM, max(max(lNW, lNE), max(lSW, lSE)));
  vec3 c = m;
  // Fine texture stays as it is: only real edges are smoothed.
  if (hi - lo > max(0.06, hi * 0.14)) {
    vec2 dir = vec2(-((lNW + lNE) - (lSW + lSE)), (lNW + lSW) - (lNE + lSE));
    float reduce = max((lNW + lNE + lSW + lSE) * 0.03125, 0.0078125);
    float inv = 1.0 / (min(abs(dir.x), abs(dir.y)) + reduce);
    dir = clamp(dir * inv, -8.0, 8.0) * uTexel;
    vec3 a = 0.5 * (texture2D(tMap, vUv + dir * (1.0 / 3.0 - 0.5)).rgb + texture2D(tMap, vUv + dir * (2.0 / 3.0 - 0.5)).rgb);
    vec3 b = a * 0.5 + 0.25 * (texture2D(tMap, vUv - dir * 0.5).rgb + texture2D(tMap, vUv + dir * 0.5).rgb);
    float lB = luma(b);
    c = (lB < lo || lB > hi) ? a : b;
  }
  gl_FragColor = vec4(c, 1.0);
}`,{tMap:{value:null},uTexel:{value:new W}});finish=a0(`
uniform sampler2D tMap;
uniform vec2 uTexel;
uniform float uGrain, uTime, uSharp, uEnlarge;
varying vec2 vUv;
float luma(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }
float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * vec3(443.897, 441.423, 437.195));
  q += dot(q, q.yzx + 19.19);
  return fract((q.x + q.y) * q.z);
}
/** Catmull-Rom in five bilinear fetches (Jimenez 2016). */
vec3 enlarge(vec2 uv) {
  vec2 p = uv / uTexel, c = floor(p - 0.5) + 0.5, f = p - c;
  vec2 w0 = f * (-0.5 + f * (1.0 - 0.5 * f)), w1 = 1.0 + f * f * (-2.5 + 1.5 * f), w2 = f * (0.5 + f * (2.0 - 1.5 * f)), w3 = f * f * (-0.5 + 0.5 * f);
  vec2 w12 = w1 + w2, a = (c - 1.0) * uTexel, b = (c + w2 / w12) * uTexel, d = (c + 2.0) * uTexel;
  vec4 s = vec4(texture2D(tMap, vec2(b.x, a.y)).rgb, 1.0) * (w12.x * w0.y) + vec4(texture2D(tMap, vec2(a.x, b.y)).rgb, 1.0) * (w0.x * w12.y)
    + vec4(texture2D(tMap, b).rgb, 1.0) * (w12.x * w12.y) + vec4(texture2D(tMap, vec2(d.x, b.y)).rgb, 1.0) * (w3.x * w12.y) + vec4(texture2D(tMap, vec2(b.x, d.y)).rgb, 1.0) * (w12.x * w3.y);
  return max(s.rgb / s.a, 0.0);
}
void main() {
  vec3 c = uEnlarge > 0.5 ? enlarge(vUv) : texture2D(tMap, vUv).rgb;
  vec3 n = texture2D(tMap, vUv - vec2(0.0, uTexel.y)).rgb, s = texture2D(tMap, vUv + vec2(0.0, uTexel.y)).rgb;
  vec3 e = texture2D(tMap, vUv + vec2(uTexel.x, 0.0)).rgb, w = texture2D(tMap, vUv - vec2(uTexel.x, 0.0)).rgb;
  float lC = luma(c), lN = luma(n), lS = luma(s), lE = luma(e), lW = luma(w);
  float lo = min(lC, min(min(lN, lS), min(lE, lW))), hi = max(lC, max(max(lN, lS), max(lE, lW)));
  float k = -sqrt(clamp(min(lo, 1.0 - hi) / max(hi, 1e-3), 0.0, 1.0)) * uSharp;
  c = clamp((c + (n + s + e + w) * k) / (1.0 + 4.0 * k), 0.0, 1.0);
  float l = luma(c);
  float g = hash(gl_FragCoord.xy + fract(uTime * 7.13) * 311.7) + hash(gl_FragCoord.xy * 1.37 + fract(uTime * 3.71) * 173.3) - 1.0;
  c += g * uGrain * (0.35 + 0.65 * (1.0 - l)) * sqrt(max(l, 0.004));
  gl_FragColor = vec4(c, 1.0);
}`,{tMap:{value:null},uTexel:{value:new W},uSharp:{value:.14},uEnlarge:{value:0},uGrain:{value:.03},uTime:{value:0}});taste={bright:1,sharp:.5,grain:.4};constructor(e,t){this.renderer=new w1({canvas:e,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:`high-performance`}),this.renderer.autoClear=!1,this.renderer.toneMapping=0,this.renderer.outputColorSpace=z,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1,this.renderer.shadowMap.autoUpdate=!1,this.renderer.info.autoReset=!1,this.quality=t,this.allocate()}makeGather(e){return a0(l0,{tHalf:{value:null},uTexel:{value:new W},uRadius:{value:1}},{TAPS:Math.max(8,e)})}makeFill(e){return a0(u0,{tHalf:{value:null},tCoc:{value:null},uTexel:{value:new W},uRadius:{value:1}},{TAPS:Math.max(8,e)})}target(e,t,n={}){return new ir(Math.max(1,Math.round(e)),Math.max(1,Math.round(t)),{type:g,format:w,minFilter:o,magFilter:o,depthBuffer:!1,generateMipmaps:!1,...n})}allocate(){this.dispose();let{width:e,height:t,quality:n}=this;this.scene=this.target(e,t,{depthBuffer:!0,samples:n.msaa}),this.backdropRT=this.target(e/2,t/2,{generateMipmaps:!0,minFilter:c}),this.medium=this.target(e,t),this.shafts=this.target(e/3,t/3),this.shaftsBlur=this.target(e/3,t/3),this.dofA=this.target(e/2,t/2),this.dofB=this.target(e/2,t/2),this.dofC=this.target(e/2,t/2),this.lit=this.target(e,t),this.ldr=this.target(e,t,{type:l}),this.edges=this.target(e,t,{type:l}),this.bloomDown=[],this.bloomUp=[];for(let n=0;n<m0;n++){let r=2**(n+1);this.bloomDown.push(this.target(e/r,t/r)),n<5&&this.bloomUp.push(this.target(e/r,t/r))}this.backdrop.value=this.backdropRT.texture,this.resolution.value.set(e,t)}dispose(){for(let e of[this.scene,this.backdropRT,this.medium,this.shafts,this.shaftsBlur,this.dofA,this.dofB,this.dofC,this.lit,this.ldr,this.edges])e?.dispose();for(let e of[...this.bloomDown,...this.bloomUp])e.dispose()}setQuality(e){e.dofTaps>0&&e.dofTaps!==this.quality.dofTaps&&(this.dofGather.dispose(),this.dofGather=this.makeGather(e.dofTaps),this.dofFill.dispose(),this.dofFill=this.makeFill(e.dofTaps)),this.quality=e,this.allocate()}resize(e,t,n,r=n*this.quality.scale){let i=n=>[Math.max(16,Math.round(e*n)),Math.max(16,Math.round(t*n))],[a,o]=i(n),[s,c]=i(r),l=this.renderer.domElement;(l.width!==a||l.height!==o)&&this.renderer.setSize(a,o,!1),this.finish.uniforms.uEnlarge.value=+(s<a),(s!==this.width||c!==this.height)&&(this.width=s,this.height=c,this.allocate())}render(e){let t=this.renderer,{camera:n,scene:r,look:i}=e,a=this.width,o=this.height;t.info.reset(),t.shadowMap.needsUpdate=!0,t.setRenderTarget(this.scene),t.setClearColor(0,1),t.clear(!0,!0,!1),e.background&&o0(t,e.background,this.scene),n.layers.set(f0.opaque),t.setRenderTarget(this.scene),t.render(r,n),this.copy.uniforms.tMap.value=this.scene.texture,o0(t,this.copy,this.backdropRT),n.layers.set(f0.translucent),t.setRenderTarget(this.scene),t.render(r,n);let s=this.scene.texture;e.medium&&(e.medium.uniforms.tShafts&&(e.medium.uniforms.tShafts.value=null),e.shafts&&this.quality.shaftSteps>0&&(e.shafts.uniforms.tScene.value=s,o0(t,e.shafts,this.shafts),this.blur.uniforms.tMap.value=this.shafts.texture,this.blur.uniforms.uDir.value.set(1/this.shafts.width,0),o0(t,this.blur,this.shaftsBlur),this.blur.uniforms.tMap.value=this.shaftsBlur.texture,this.blur.uniforms.uDir.value.set(0,1/this.shafts.height),o0(t,this.blur,this.shafts),e.medium.uniforms.tShafts.value=this.shafts.texture),e.medium.uniforms.tScene.value=s,o0(t,e.medium,this.medium),s=this.medium.texture);let c=this.dofPre.uniforms.uDof.value;if(c.set(e.focus,i.aperture,i.maxBlur,a/o),this.dofMix.uniforms.uDof.value.copy(c),this.quality.dofTaps>0&&i.aperture>0){this.dofPre.uniforms.tScene.value=s,this.dofPre.uniforms.uTexel.value.set(1/a,1/o),o0(t,this.dofPre,this.dofA),this.dofGather.uniforms.tHalf.value=this.dofA.texture,this.dofGather.uniforms.uTexel.value.set(1/this.dofA.width,1/this.dofA.height),this.dofGather.uniforms.uRadius.value=i.maxBlur*this.dofA.height,o0(t,this.dofGather,this.dofB);let e=this.dofFill.uniforms;e.tHalf.value=this.dofB.texture,e.tCoc.value=this.dofA.texture,e.uTexel.value.set(1/this.dofA.width,1/this.dofA.height),e.uRadius.value=i.maxBlur*this.dofA.height,o0(t,this.dofFill,this.dofC),this.dofMix.uniforms.tScene.value=s,this.dofMix.uniforms.tBlur.value=this.dofC.texture,this.dofMix.uniforms.uHeight.value=o,o0(t,this.dofMix,this.lit)}else this.copy.uniforms.tMap.value=s,o0(t,this.copy,this.lit);n.layers.set(f0.particles),t.setRenderTarget(this.lit),t.render(r,n);let l=this.lit.texture,u=a,d=o;for(let e=0;e<m0;e++){let n=this.down.uniforms;n.tMap.value=l,n.uTexel.value.set(1/u,1/d),n.uFirst.value=+(e===0),n.uKnee.value=i.bloomKnee;let r=this.bloomDown[e];o0(t,this.down,r),l=r.texture,u=r.width,d=r.height}for(let e=4;e>=0;e--){let n=this.up.uniforms;n.tMap.value=l,n.tBase.value=this.bloomDown[e].texture,n.uTexel.value.set(1/u,1/d);let r=this.bloomUp[e];o0(t,this.up,r),l=r.texture,u=r.width,d=r.height}let f=this.grade.uniforms;f.tMap.value=this.lit.texture,f.tBloom.value=l,f.uExposure.value=i.exposure*this.taste.bright,f.uBloom.value=i.bloom,f.uSlope.value.copy(i.slope),f.uOffset.value.copy(i.offset),f.uPower.value.copy(i.power),f.uSaturation.value=i.saturation,f.uVignette.value=i.vignette,f.uAberration.value=i.aberration,f.uAspect.value=Math.min(a/o,16/9),f.uFade.value=e.fade??0,o0(t,this.grade,this.ldr),this.smooth.uniforms.tMap.value=this.ldr.texture,this.smooth.uniforms.uTexel.value.set(1/a,1/o),o0(t,this.smooth,this.edges),this.finish.uniforms.tMap.value=this.edges.texture,this.finish.uniforms.uTexel.value.set(1/a,1/o),this.finish.uniforms.uGrain.value=i.grain*this.taste.grain*2.5,this.finish.uniforms.uSharp.value=.2*this.taste.sharp**.6,this.finish.uniforms.uTime.value=e.time,o0(t,this.finish,null)}get unaided(){let e=this.renderer.getContext(),t=e.getExtension(`WEBGL_debug_renderer_info`);return/swiftshader|llvmpipe|basic render|software/i.test(String(e.getParameter(t?t.UNMASKED_RENDERER_WEBGL:e.RENDERER)))}get sceneTexture(){return this.scene.texture}},g0=(e,t)=>e.includes(t);function _0(e,t,n){for(let r of t){let t=e.nodes.find(e=>e.id===r);if(t&&(t.excludes?.includes(n.id)||n.excludes?.includes(r)))return t}return null}function v0(e,t,n){let r=_0(e,t,n);if(r)return r;for(let r of n.needs??[]){if(g0(t,r))continue;let n=e.nodes.find(e=>e.id===r),i=n&&v0(e,t,n);if(i)return i}return null}function y0(e,t){return e.nodes.filter(n=>!g0(t,n.id)&&(n.needs??[]).every(e=>g0(t,e))&&!_0(e,t,n))}function b0(e,t,n,r,i,a){let o=y0(e,t).map(e=>e.id),s=function(e,t){return Math.max(2,Math.round((1.2+e/11)*t))}(r,i);if(o.length<=s)return o;let c=o.slice(),l=[],u=c.filter(e=>n.includes(e));if(u.length){let e=a.pick(u);l.push(e),c.splice(c.indexOf(e),1)}for(;l.length<s&&c.length;)l.push(...c.splice(a.int(c.length),1));return o.filter(e=>l.includes(e))}function x0(e,t){let n=new Set,r=t=>{if(n.has(t))return;let i=e.nodes.find(e=>e.id===t);if(!i)throw Error(`unknown mutation ${t}`);i.needs?.forEach(r),n.add(t)};return t.forEach(r),[...n]}var S0=class{s;constructor(e=1){this.s=e>>>0}next(){this.s=this.s+0x6d2b79f5>>>0;let e=this.s;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}range(e,t){return e+(t-e)*this.next()}int(e){return Math.floor(this.next()*e)}sign(){return this.next()<.5?-1:1}chance(e){return this.next()<e}pick(e){return e[this.int(e.length)]}gauss(){return Math.sqrt(-2*Math.log(1-this.next()))*Math.cos(6.283185307*this.next())}get state(){return this.s}set state(e){this.s=e>>>0}},C0=(e=1.9)=>({time:.5,sense:e}),w0={luca:[{id:`pili`,label:`Reel in`,icon:`reel`,doing:`Reeling in`,text:`Throws out threads and pulls in every bit of food around you.`,strike:{kind:`reel`,wait:6,energy:2.5,reach:8}},{id:`chemo`,label:`Taste the water`,icon:`sense`,doing:`Tasting the water`,text:`Holds still and smells twice as far. You cannot swim meanwhile.`,posture:C0(2)}],archaeon:[{id:`arms`,label:`Reach out`,icon:`reel`,doing:`Reaching out`,text:`Stretches every arm and draws in the food around you.`,strike:{kind:`reel`,wait:5,energy:2.5,reach:9}},{id:`slow`,label:`Go dormant`,icon:`shut`,doing:`Dormant`,text:`Almost everything stops. You need a fifth of the energy, and you neither feed nor grow.`,posture:{time:2,thrift:.8,closed:!0},reflex:`hunger`},{id:`aerophobe`,label:`Feel for oxygen`,icon:`sense`,doing:`Feeling for oxygen`,text:`Holds still and senses twice as far.`,posture:C0(2)}],cyano:[{id:`vesicles`,label:`Float up`,icon:`float`,doing:`Floating up`,text:`Fills its gas vesicles and rises without any effort.`,posture:{time:1,rise:3,thrift:.1}},{id:`toxin`,label:`Release poison`,icon:`cloud`,doing:`Releasing poison`,text:`A cloud that every hunting cell near you turns away from. It takes a while to make more.`,strike:{kind:`cloud`,wait:22,energy:12,reach:8},reflex:`danger`}],protist:[{id:`harpoons`,label:`Fire harpoons`,icon:`dart`,doing:`Taking aim`,text:`Fires a volley at one cell within four body lengths. Small ones are paralysed, large ones let go of you.`,strike:{kind:`stun`,wait:7,energy:6,reach:7},reflex:`danger`},{id:`cyst`,label:`Form a cyst`,icon:`shut`,doing:`Sealed in its cyst`,text:`A hard wall, and almost no upkeep. Most hunters cannot digest it. Building it takes three seconds, and so does getting out.`,posture:{time:3,thrift:.88,guard:.82,hide:.3,seal:.85,closed:!0},reflex:`hunger`},{id:`shell`,label:`Withdraw`,icon:`curl`,doing:`Withdrawn into its shell`,text:`Pulls everything into the shell. Hardly anything gets through, and you cannot eat or move.`,posture:{time:.6,guard:.92,closed:!0},reflex:`danger`},{id:`collar`,label:`Sit and strain`,icon:`strain`,doing:`Straining the water`,text:`Stays put and lets the whip draw water through the collar. The bacteria come to you.`,posture:{time:1,thrift:.25,draw:4}},{id:`signals`,label:`Listen in`,icon:`sense`,doing:`Listening in`,text:`Holds still and reads the signals of others from twice as far.`,posture:C0(2)},{id:`cilia`,label:`Back off`,icon:`dash`,doing:`Backing off`,text:`Every cilium reverses its stroke, and you shoot backwards.`,strike:{kind:`dash`,wait:3.5,energy:2,reach:0,back:!0},reflex:`danger`}],alga:[{id:`bitter`,label:`Release bitters`,icon:`cloud`,doing:`Releasing bitters`,text:`Grazers near you taste it and turn away. It takes a while to make more.`,strike:{kind:`cloud`,wait:22,energy:12,reach:8},reflex:`danger`},{id:`zygote`,label:`Armour up`,icon:`shut`,doing:`Sealed in its armour`,text:`Wraps up in the toughest stuff a cell can make. Hunters give up on it, and you do not feed or grow.`,posture:{time:3,thrift:.88,guard:.85,seal:.92,closed:!0},reflex:`hunger`},{id:`twin`,label:`Shock stroke`,icon:`dash`,doing:`Shooting backwards`,text:`Throws both whips forward at once, and you shoot backwards.`,strike:{kind:`dash`,wait:3.5,energy:2,reach:0,back:!0},reflex:`danger`}],animal:[{id:`stingers`,label:`Sting`,icon:`dart`,doing:`Closing in to sting`,text:`Fires its stinging cells into one animal within reach. Small prey is paralysed, hunters let go.`,strike:{kind:`stun`,wait:6,energy:5,reach:.9},reflex:`danger`},{id:`burrow`,label:`Dig in`,icon:`dig`,doing:`Dug in`,text:`Pushes under the mat and out of sight. There is less oxygen down there, so you cannot stay for ever.`,posture:{time:1.8,hide:.95,stifle:.55,ground:!0,closed:!0},reflex:`danger`},{id:`muscle`,label:`Dash`,icon:`dash`,doing:`Dashing`,text:`One hard pull of every muscle. It takes breath to do it again.`,strike:{kind:`dash`,wait:4,energy:3,reach:0},reflex:`danger`},{id:`nerves`,label:`Feel around`,icon:`sense`,doing:`Feeling around`,text:`Holds still and feels twice as far.`,posture:C0()}],chordate:[{id:`filter`,label:`Bury and filter`,icon:`strain`,doing:`Filtering the current`,text:`Buries its tail in the sand and lets the current bring plankton. Hard to see, and slow to leave.`,posture:{time:1.8,hide:.8,thrift:.2,draw:3.3,ground:!0}},{id:`mucus`,label:`Slime`,icon:`cloud`,doing:`Giving off slime`,text:`Clogs the gills of every hunter close to you. The glands need a while to fill again.`,strike:{kind:`cloud`,wait:24,energy:12,reach:3.4},reflex:`danger`},{id:`shoal`,label:`Join a shoal`,icon:`shoal`,doing:`Swimming with the shoal`,text:`Swims with its own kind. A hunter finds it hard to pick one out of many.`,shoal:`haikouichthys`},{id:`tailfin`,label:`Fast start`,icon:`dash`,doing:`Fast start`,text:`Bends into a C and snaps straight. Gone in a blink, and out of breath soon after.`,strike:{kind:`dash`,wait:4,energy:3,reach:0},reflex:`danger`},{id:`ear`,label:`Listen`,icon:`sense`,doing:`Listening`,text:`Holds still and hears movement from twice as far.`,posture:C0()}],arthropod:[{id:`enroll`,label:`Roll up`,icon:`curl`,doing:`Rolled up`,text:`Nothing but shell on the outside. You cannot see, run or breathe well while you are rolled up.`,posture:{time:.7,guard:.94,stifle:.6,closed:!0},reflex:`danger`},{id:`plough`,label:`Dig in`,icon:`dig`,doing:`Dug in`,text:`Pulls the mud over its back. Hardly anything finds you, and there is less oxygen.`,posture:{time:1.6,hide:.95,stifle:.45,ground:!0,closed:!0},reflex:`danger`},{id:`graspers`,label:`Grab`,icon:`grab`,doing:`Reaching for prey`,text:`Snatches prey from in front of you and brings it to your mouth.`,strike:{kind:`pull`,wait:2.6,energy:2,reach:.75}},{id:`antennae`,label:`Taste the water`,icon:`sense`,doing:`Tasting the water`,text:`Holds still and spreads its feelers. You sense twice as far.`,posture:C0(2)}],fish:[{id:`suction`,label:`Suck in`,icon:`grab`,doing:`Lining up`,text:`Opens its mouth so fast that the water carries the prey in with it.`,strike:{kind:`pull`,wait:2.4,energy:2,reach:.7}},{id:`electro`,label:`Feel for nerves`,icon:`sense`,doing:`Feeling for nerves`,text:`Holds still and senses the faint current of living muscle, even behind rocks.`,posture:C0(2)},{id:`myelin`,label:`Fast start`,icon:`dash`,doing:`Fast start`,text:`Bends into a C and snaps straight before the hunter has closed its mouth.`,strike:{kind:`dash`,wait:3.2,energy:4,reach:0},reflex:`danger`}],scorpion:[{id:`pincers`,label:`Grab`,icon:`grab`,doing:`Reaching for prey`,text:`Shoots out both claws and drags the prey to its mouth.`,strike:{kind:`pull`,wait:2.6,energy:2.5,reach:.9}},{id:`telson`,label:`Swing the tail`,icon:`tail`,doing:`Swinging its tail`,text:`Slashes at whatever is close. Even large hunters let go. With venom, small prey is paralysed.`,strike:{kind:`stun`,wait:6,energy:5,reach:.9,venom:`venom`},reflex:`danger`},{id:`mottled`,label:`Freeze`,icon:`freeze`,doing:`Frozen`,text:`Does not move a leg and looks like the reef. It works for as long as you keep still.`,posture:{time:.3,hide:.86}},{id:`slits`,label:`Feel the ground`,icon:`sense`,doing:`Feeling the ground`,text:`Holds still and feels footsteps from twice as far.`,posture:C0()}],tetrapod:[{id:`hips`,label:`Kick off`,icon:`dash`,doing:`Kicking off`,text:`One hard kick of the hind limbs.`,strike:{kind:`dash`,wait:4,energy:4,reach:0},reflex:`danger`},{id:`neck`,label:`Snap`,icon:`grab`,doing:`Lining up`,text:`Whips its head sideways at anything close, without turning the body.`,strike:{kind:`pull`,wait:2.4,energy:2,reach:.6}},{id:`stapes`,label:`Listen`,icon:`sense`,doing:`Listening`,text:`Holds still, with its jaw on the ground, and hears twice as far.`,posture:C0()}],arachnid:[{id:`silk`,label:`Spin a retreat`,icon:`dig`,doing:`In its silk retreat`,text:`Lines a hollow with silk and waits. Hard to find, and every step nearby pulls a thread.`,posture:{time:3,hide:.9,sense:1.6,ground:!0}},{id:`stinger`,label:`Sting`,icon:`tail`,doing:`Closing in to sting`,text:`Strikes over its back. Small prey is paralysed. The bulb needs time to refill.`,strike:{kind:`stun`,wait:7,energy:5,reach:.8},reflex:`danger`},{id:`hydraulic`,label:`Dash`,icon:`dash`,doing:`Dashing`,text:`Blood pressure snaps all eight legs straight.`,strike:{kind:`dash`,wait:3.5,energy:3,reach:0},reflex:`danger`},{id:`hairs`,label:`Feel the air`,icon:`sense`,doing:`Feeling the air`,text:`Holds still and feels the faintest draught from twice as far.`,posture:C0(2)}]},T0=w0;function E0(e,t){return t.map(t=>w0[e].find(e=>e.id===t)).filter(e=>e!==void 0)}var ev=class{size;res;data;constructor(e,t,n){this.size=e,this.res=t,this.data=new Float32Array(t*t);for(let e=0;e<t;e++)for(let r=0;r<t;r++)this.data[e*t+r]=n(r/t,e/t)}at(e,t){let n=this.res;return this.data[(t%n+n)%n*n+(e%n+n)%n]}height(e,t){let n=e/this.size*this.res,r=t/this.size*this.res,i=Math.floor(n),a=Math.floor(r),o=n-i,s=r-a;return(this.at(i,a)*(1-o)+this.at(i+1,a)*o)*(1-s)+(this.at(i,a+1)*(1-o)+this.at(i+1,a+1)*o)*s}normal(e,t,n){let r=this.size/this.res,i=(this.height(e+r,t)-this.height(e-r,t))/(2*r),a=(this.height(e,t+r)-this.height(e,t-r))/(2*r),o=1/Math.hypot(i,1,a);n.x=-i*o,n.y=o,n.z=-a*o}};function tv(e,t,n){let r=Math.imul(e,374761393)^Math.imul(t,668265263)^Math.imul(n,0x4bf19f61);return(((r=Math.imul(r^r>>>13,0x4bf19f61))^r>>>16)>>>0)/0xffffffff}var nv=(e,t)=>(e%t+t)%t,rv=e=>e*e*e*(e*(e*6-15)+10);function iv(e,t,n,r){let i=e*n,a=t*n,o=Math.floor(i),s=Math.floor(a),c=i-o,l=a-s,u=(e,t)=>{let i=tv(nv(o+e,n),nv(s+t,n),r)*6.283185307;return Math.cos(i)*(c-e)+Math.sin(i)*(l-t)},d=rv(c),f=rv(l),p=u(0,0)*(1-d)+u(1,0)*d,m=u(0,1)*(1-d)+u(1,1)*d;return(p*(1-f)+m*f)*1.5}function av(e,t,n,r,i,a=.5){let o=0,s=1,c=0,l=n;for(let n=0;n<r;n++)o+=iv(e,t,l,i+n*17)*s,c+=s,s*=a,l*=2;return o/c}function ov(e,t,n,r,i,a=.5){let o=0,s=1,c=0,l=n;for(let n=0;n<r;n++){let r=1-Math.abs(iv(e,t,l,i+n*29));o+=r*r*s,c+=s,s*=a,l*=2}return o/c}function sv(e,t,n,r){let i=e*n,a=t*n,o=Math.floor(i),s=Math.floor(a),c=9;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let l=nv(o+t,n),u=nv(s+e,n),d=o+t+tv(l,u,r)-i,f=s+e+tv(l,u,r+1)-a;c=Math.min(c,d*d+f*f)}return Math.sqrt(c)}var cv=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},lv=Object.fromEntries([{id:`vent`,index:1,title:`First cells`,place:`Alkaline hydrothermal vent, ocean floor`,from:4200,to:3500,micro:!0,day:0,dayHours:0,ceiling:78,crisis:`Hydrogen from the vent is the only fuel there is. The plumes wander, the fluid scalds, and there are viruses.`,field:function(){return new ev(240,512,(e,t)=>{let n=e+av(e,t,4,2,5)*.03,r=t+av(e,t,4,2,6)*.03,i=av(n,r,3,3,1)*13,a=sv(n,r,4,9),o=Math.max(0,1-a*1.75)**2.1*46,s=(e,t)=>Math.sqrt(Math.max(0,1-Math.min(1,sv(n,r,e,t)**2*1.3))),c=s(17,21)*3.4+s(41,31)*1.25,l=(1-Math.abs(iv(n,r,7,41)))**9*-4.5;return i+o+c*(.6+.4*cv(-6,14,i))+l+ov(e,t,30,2,51)*.7})}},{id:`mat`,index:2,title:`The great poisoning`,place:`Sunlit microbial mat, shallow sea`,from:2450,to:1900,micro:!0,day:110,dayHours:19,ceiling:66,crisis:`Some microbes have learned to split water. Their waste is oxygen, and there is more of it every day.`,field:function(){return new ev(240,512,(e,t)=>{let n=e+av(e,t,4,2,105)*.04,r=t+av(e,t,4,2,106)*.04,i=av(n,r,3,3,101)*11,a=sv(n,r,5,109),o=Math.max(0,1-a*1.5)**1.7*26,s=cv(.42,.12,sv(n,r,3,110))*-13,c=Math.abs(iv(n,r,31,107))*1.7+Math.abs(iv(n,r,67,108))*.8;return i+o+s+c})}},{id:`sand`,index:3,title:`Hunters`,place:`Between sand grains, shallow seabed`,from:1600,to:750,micro:!0,day:130,dayHours:20,ceiling:74,crisis:`Cells have begun to swallow other cells. Everything here is food for something larger.`,field:function(){return new ev(250,512,(e,t)=>{let n=av(e,t,3,3,121)*7,r=sv(e,t,9,122);return n+Math.sqrt(Math.max(0,1-Math.min(1,r*r*1.15)))*9+av(e,t,24,3,123)*1.2})}},{id:`seafloor`,index:4,title:`First animals`,place:`Ediacaran sea floor, South Australia`,from:635,to:550,micro:!1,day:160,dayHours:22,ceiling:60,crisis:`The water holds little oxygen, and it seeps only a millimetre or two into a body.`,field:function(){return new ev(260,512,(e,t)=>{let n=e+av(e,t,3,2,141)*.05,r=t+av(e,t,3,2,142)*.05,i=av(n,r,2,3,143)*5,a=Math.sin((r*9+av(e,t,4,2,144)*.9)*Math.PI*2)*1.5,o=(1-Math.abs(iv(n,r,46,145)))**5*.55+(1-Math.abs(iv(n,r,23,146)))**6*.7;return i+a+o})}},{id:`cambrian`,index:5,title:`The arms race`,place:`Cambrian shelf, Chengjiang, China`,from:530,to:500,micro:!1,day:160,dayHours:22,ceiling:56,crisis:`Something can see you.`,field:function(){return new ev(260,512,(e,t)=>{let n=e+av(e,t,3,2,161)*.05,r=t+av(e,t,3,2,162)*.05,i=av(n,r,2,3,163)*9,a=(1-Math.abs(iv(n,r,3,164)))**6*-8,o=av(e,t,17,3,165)*1.1,s=cv(.35,.1,sv(e,t,21,166))*-.5;return i+a+o+s})}},{id:`reef`,index:6,title:`Giants`,place:`Devonian reef`,from:425,to:385,micro:!1,day:170,dayHours:22,ceiling:46,crisis:`Armoured hunters rule the reef, and water without oxygen creeps up from the deep.`,field:function(e=260){return new ev(e,512,(t,n)=>{let r=e/260,i=t+av(t,n,3,2,61)*.05,a=n+av(t,n,3,2,62)*.05,o=av(i,a,2,3,63)*9,s=cv(.62,.12,sv(i,a,3,64))*(9+5*av(t,n,5,3,65)),c=Math.max(0,av(t,n,14,3,66))*3.4*cv(1,6,s),l=(a*34+av(t,n,5,2,67)*1.3)*Math.PI*2,u=(1-Math.abs(Math.sin(l)))**1.4*.42*cv(3.5,.5,s);return(o+s+c+u)*r})}},{id:`delta`,index:7,title:`Landfall`,place:`River delta, Laurussia`,from:410,to:365,micro:!1,day:180,dayHours:22,ceiling:40,crisis:`Warm shallow water runs out of oxygen. Above it is air with nobody in it.`,field:function(e=300){return new ev(e,512,(e,t)=>{let n=Math.sin(t*Math.PI*2)*.05+av(e,t,3,2,181)*.05,r=Math.abs(((e+n+.5)%1+1)%1-.5)*2,i=-13*cv(.42,.08,r),a=2.6*cv(.3,.62,r)+6.5*cv(.6,.95,r),o=(1-Math.abs(iv(e+n,t,5,183)))**7*-3.4*cv(.2,.45,r)*cv(.86,.66,r),s=cv(.34,.12,sv(e,t,7,184))*-2.2*cv(.3,.45,r)*cv(.8,.62,r),c=av(e,t,12,3,185)*(.5+.9*cv(.5,.9,r));return-1.6+i+a+o+s+c})}}].map(e=>[e.id,e])),uv=new Map,dv={sand:[[`grain`,30,[15,34],.16,.44]],cambrian:[[`sponge`,26,[5,14],.02,.12],[`rock`,14,[3,8],.2,.36],[`tube`,30,[3,7],.02,0]],reef:[[`rock`,26,[5,15],.2,.38],[`dome`,26,[4,13],.02,.42],[`stromatoporoid`,18,[6,17],.03,.44],[`horn`,40,[1.8,4],.02,.1],[`crinoid`,34,[5,13],.01,0],[`sponge`,14,[3,7],.02,.12]],delta:[[`boulder`,16,[2.5,7],.25,.36,[-14,3]],[`log`,12,[16,30],.06,.05,[-9,2.5]],[`trunk`,36,[30,54],.02,.028,[2.6,20]]]};function fv(e){let t=uv.get(e);if(t)return t;let n=lv[e].field(),r=new S0(1e3+lv[e].index*17),i=n.size/2,a=[];for(let[t,o,s,c,l,u]of dv[e]??[])for(let e=0;e<o;e++){let e=0,o=0,d=0;for(let t=0;t<40&&(e=r.range(-i,i),o=r.range(-i,i),d=n.height(e,o),!(Math.hypot(e,o)>s[1]*.6+9&&(!u||d>=u[0]&&d<=u[1])));t++);let f=s[0]+(s[1]-s[0])*r.next()**1.6;a.push({kind:t,x:e,y:d-c*f,z:o,size:f,r:l*f,spin:r.range(0,Math.PI*2),variant:r.int(1e3)})}let o=[];if(e===`vent`)for(let e=0;e<6;e++){let t=null,a=-1e9;for(let s=0;s<60;s++){let s=e===0?r.range(-26,26):r.range(-i,i),c=e===0?r.range(-26,26):r.range(-i,i),l=Math.min(120,...o.map(e=>Math.hypot(Z(s-e.x,n.size),Z(c-e.z,n.size)))),u=(e===0?0:l)-n.height(s,c)*1.5;u>a&&([t,a]=[{x:s,z:c,width:r.range(5.5,8.5),phase:e===0?0:r.range(0,6.28),period:r.range(70,120)},u])}o.push(t)}let s={field:n,rocks:a,plumes:o};return uv.set(e,s),s}function Z(e,t){return e-t*Math.round(e/t)}var pv=()=>({temperature:20,fuel:0,light:1,uv:0,oxygen:1,flowX:0,flowY:0,flowZ:0,water:1});function mv(e,t,n,r=.3){let i=e.day?(t/e.day+r)%1:.5;return{t,day:i,sun:e.day?-Math.cos(i*Math.PI*2):1,age:n}}function hv(e,t){let n=Math.max(0,Math.sin(e*.052-.9))*(.25+.75*t);return{line:-6+40*n,pulse:n}}function gv(e,t,n){let r=Math.sin(t/e.period*Math.PI*2+e.phase+1.2);return Math.min(1,Math.max(.12,.72+.55*r))*(1-.3*n)}function _v(e,t,n){let r=Math.max(0,t)*.16;return[e.x+r*Math.sin(n*.11+e.phase+t*.045),e.z+r*Math.cos(n*.09+e.phase*1.7+t*.038)]}var vv=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function yv(e,t,n,r,i,a,o){let s=t.field,c=s.height(r,a),l=i-c,u=Math.max(0,n.sun);switch(o.water=1,o.flowX=o.flowY=o.flowZ=0,o.fuel=0,o.uv=0,e.id){case`vent`:{let e=.012,c=0,l=0;for(let o of t.plumes){let t=s.height(o.x,o.z),u=Math.max(0,i-t),[d,f]=_v(o,u,n.t),p=Z(r-d,s.size),m=Z(a-f,s.size),h=o.width*(1+.022*u),g=(p*p+m*m)/(h*h);if(g>14)continue;let _=gv(o,n.t,n.age),v=1/(1+u*.012);e+=_*v*Math.exp(-g*.62),c+=_*Math.exp(-g*2.6)/(1+u*.03),l+=_*Math.exp(-g)}o.fuel=Math.min(1,e),o.temperature=34+92*Math.min(1.15,c)+12*o.fuel,o.flowY=l*1.7,o.light=.05+.13*Math.min(1,c),o.oxygen=0,o.fuel*=1-vv(46,66,i);break}case`mat`:{let t=vv(-12,30,i);o.light=u*(.12+.88*Math.exp(-(e.ceiling-i)*.021))*vv(-14,3,i),o.uv=Math.max(0,n.sun)*vv(24,58,i);let r=Math.max(0,Math.sin((n.day-.3)*Math.PI*2))*.75+u*.5,a=Math.exp(-Math.max(0,l)*.035);o.oxygen=(.1+(.5+.75*n.age)*r*a)*(.12+.88*vv(-12,4,i))+.16*n.age*t,o.fuel=.5*vv(2,-9,i)+.1*Math.exp(-l*.2),o.temperature=24,o.flowX=.5*Math.sin(n.t*.5)*t;break}case`sand`:o.light=u*(.1+.9*Math.exp(-(e.ceiling-i)*.019)),o.uv=u*vv(48,72,i)*.6,o.oxygen=.8,o.temperature=18,o.flowX=1.5*(Math.sin(n.t*.75)*(.25+.75*vv(4,50,i))),o.flowY=.25*Math.cos(n.t*.75)*vv(4,50,i),i>e.ceiling-1.6&&(o.water=0);break;case`seafloor`:o.light=u*.8,o.oxygen=.46-.05*n.age+.06*vv(4,40,l),o.temperature=12,o.flowX=.5*Math.sin(n.t*.4);break;case`cambrian`:o.light=.12+.88*u,o.oxygen=.82+.1*vv(0,30,l),o.temperature=20,o.flowX=.35*Math.sin(n.t*.35);break;case`reef`:{o.light=.1+.9*u;let{line:e,pulse:t}=hv(n.t,n.age);o.oxygen=1-.8*vv(e+6,e-8,i)*vv(0,.12,t),o.temperature=25,o.flowX=.5*Math.sin(n.t*.45);break}case`delta`:o.water=+(i<.05),o.light=.08+.92*u,o.oxygen=.66-.2*u+.16*vv(-2,-10,c),o.temperature=24+11*u,o.flowZ=o.water?.8*vv(-3,-11,c):0}return o}var Q=(e,t,n,r,i,a)=>({road:e,name:t,becomes:n,sign:r,steps:i.split(` `),text:a}),bv={luca:[Q(`toArchaeon`,`Archaeon`,`Asgard archaea`,`etherLipids`,`etherLipids tetraether sLayer skeleton archaellum`,`A tough membrane, a flexible skeleton and a slow life in the mud. This road leads to every cell with a nucleus.`),Q(`toCyano`,`Light eater`,`Cyanobacteria`,`esterLipids`,`esterLipids murein photosystem flagellum lamp`,`A soft membrane behind a firm wall, and pigments that turn light into food. This road leads to green plants.`),Q(`toVents`,`Heat lover`,`The life of hot springs`,`gyrase`,`gyrase hydFast hydScarce sulfur clasps`,`You stay where life began and master it. Nothing else can stand the heat you live in.`)],archaeon:[Q(`toProtist`,`Embracer`,`Cells with a nucleus`,`arms`,`arms escrt tubulin hoard`,`Long arms that reach around others. One day you take somebody in and do not digest it.`),Q(`toMud`,`Slow liver`,`Archaea of the deep sea floor`,`coat`,`coat slow syntrophy dormant`,`A hard coat, a neighbour to trade with, and all the time in the world.`),Q(`toSalt`,`Oxygen breather`,`The archaea of salt lakes`,`breathe`,`breathe saltIn purple`,`You learn to burn the new poison yourself, and move to brine where nobody follows.`)],cyano:[Q(`toAlga`,`Guest`,`Chloroplasts`,`survive`,`survive leaky handOver`,`You let yourself be swallowed, pay rent in sugar, and never leave.`),Q(`toDrifters`,`Drifter`,`The smallest cells that live on light`,`tiny`,`tiny blueLight thrifty`,`You throw out every gene you can spare and fill the open ocean.`),Q(`toMats`,`Mat builder`,`Stromatolites`,`filament`,`filament slime glide heterocyst`,`Threads, slime and sand, layer on layer, until you are a rock that lives.`)],protist:[Q(`toAnimal`,`Colony builder`,`Animals`,`glue`,`glue matrix collar signals kinase`,`Cells that hold on to each other, talk, and share the work.`),Q(`toCiliates`,`Ciliate`,`Paramecium and its kin`,`cilia`,`cilia mouth harpoons twoNuclei`,`One cell with thousands of oars, a throat and weapons. As complex as a single cell gets.`),Q(`toDiatoms`,`Sun thief`,`Diatoms and kelp`,`stolen`,`stolen shell glass oil`,`You keep the chloroplasts of your prey and stop hunting.`)],alga:[Q(`toPlants`,`Shore plant`,`Land plants`,`joined`,`joined apical zygote cutin fungus`,`Cells joined by doors, growing from the tip, sealed against the dry air.`),Q(`toVolvox`,`Rolling colony`,`Volvox`,`rolling`,`rolling clump soma inversion`,`A hollow ball of swimmers that rolls through ponds towards the light.`),Q(`toLichens`,`Fungus partner`,`Lichens`,`lichen`,`lichen screen ribitol dryOut`,`A fungus builds the house, you do the cooking. Together you can live on bare rock.`)],animal:[Q(`toChordate`,`Swimmer`,`Animals with a backbone`,`notochord`,`notochord blocks nerveCord gillSlits`,`A springy rod to bend against. This road leads to fish, and to you.`),Q(`toArthropod`,`Walker`,`Arthropods`,`cuticle`,`cuticle segments legs hox`,`A skin that hardens, a body in segments, and a pair of legs for each.`),Q(`toJellies`,`Stinger`,`Jellyfish and corals`,`radial`,`radial stingers medusa balance guests`,`No front, no back, no brain, and harpoons on every side.`)],chordate:[Q(`toFish`,`Jawed hunter`,`Jawed fish`,`jaws`,`arches jaws pairedFins bone`,`A gill arch folds forward and bites. Nearly everything with a backbone comes from here.`),Q(`toSquirts`,`Settler`,`Sea squirts`,`filter`,`filter tunic settle`,`You swim as a child, choose a rock, and never move again.`),Q(`toLampreys`,`Sucker`,`Lampreys and hagfish`,`sucker`,`sucker mucus toothTongue`,`No jaws, and no need for them. You hold on and rasp.`)],arthropod:[Q(`toScorpion`,`Claw hunter`,`Sea scorpions`,`graspers`,`graspers legbases bookGills giant`,`Front limbs that seize. This road leads to sea scorpions and spiders.`),Q(`toInsects`,`Jaw maker`,`Crabs, shrimps and insects`,`mandibles`,`mandibles antennae flaps larva gillLobes`,`A pair of legs becomes jaws. More animal species take this road than all others together.`),Q(`toTrilobites`,`Stone back`,`Trilobites`,`calcite`,`calcite enroll spines stoneEyes`,`You wear a shell of rock, see through crystal, and roll up when it gets dangerous.`)],fish:[Q(`toTetrapod`,`Air breather`,`The first four-legged animals`,`lobeFins`,`lobeFins lungs armBones splitHeart`,`Fins with bones in them, and lungs that work. This road leads out of the water.`),Q(`toSharks`,`Shark`,`Sharks and rays`,`cartilage`,`cartilage toothRows denticles electro crescent liver`,`Light, fast and never short of teeth. You outlive the dinosaurs without changing much.`),Q(`toRayfins`,`Ray-finned fish`,`Nearly every fish there is`,`rayFins`,`rayFins swimBladder shootJaws thinScales`,`Fins like fans, a float, and jaws that shoot forward.`)],scorpion:[Q(`toArachnid`,`Shore walker`,`Arachnids`,`walkers`,`walkers bookLungs chamber waxy compact toeClaws`,`Strong legs, small bodies, and gills folded away from the dry air.`),Q(`toGiants`,`Giant hunter`,`The largest arthropods that ever lived`,`pincers`,`pincers colossus paddles sharpEyes clawTeeth`,`Two and a half metres of armour, with claws longer than a human arm.`),Q(`toSweepers`,`Mud sweeper`,`Hibbertopterus`,`spinyArms`,`spinyArms thick combs river`,`You comb the river bed for small things, and carry your weight from pool to pool.`)],tetrapod:[Q(`toLand`,`Dry walker`,`Reptiles, birds and mammals`,`keratin`,`keratin neck stapes urea amnion`,`Horny skin and an egg that holds its own pond. You no longer need the water.`),Q(`toAmphibians`,`Amphibian`,`Frogs, newts and salamanders`,`moistSkin`,`moistSkin topEyes metamorph tongue`,`Born in the water, grown up on land, breathing through the skin in both.`),Q(`toRivers`,`River lurker`,`Lungfish`,`eel`,`eel finTail snout cocoon toothPlates`,`You keep your lungs and give up on walking. When the river dries, you sleep.`)],arachnid:[Q(`toLandArthropods`,`Weaver`,`Spiders`,`silk`,`silk fangs claws web`,`Silk for the eggs, for the house, and at last for the trap.`),Q(`toScorpions`,`Tail fighter`,`Scorpions`,`stinger`,`stinger brood tough pedipalps glow`,`Claws in front, poison behind, and the young on your back.`),Q(`toHarvestmen`,`Long-legged walker`,`Harvestmen`,`oneBody`,`oneBody dropLeg stink`,`One round body on stilts. You walk away from trouble and leave a leg behind.`)]},xv=(e,t)=>bv[e]?.find(e=>t.includes(e.sign))??null,Sv=(e,t)=>bv[e]?.find(e=>e.road===t)??null,Cv={armour:[0,.85],stealth:[0,.85],immunity:[0,.98],shade:[0,.95],support:[0,1],skin:[0,.95],swim:[0,1],gape:[.05,1.2]};function wv(e,t){let n={...e};for(let e of[`*`,`+`])for(let r of t)for(let[t,i]of Object.entries(r??{})){if(!t.endsWith(e))continue;let r=t.slice(0,-1);e===`*`?n[r]*=i:n[r]+=i}for(let[e,[t,r]]of Object.entries(Cv))n[e]=Math.min(r,Math.max(t,n[e]));return n}var Tv={size:1,speed:3,burst:1.8,turn:2.6,swim:1,yield:1,uptake:1,affinity:1,upkeep:1,storage:100,light:0,growth:.02,sense:14,vision:0,gape:.3,bite:0,digest:1,reach:.25,armour:0,stealth:0,sting:0,immunity:.1,repair:1.2,heat:60,oxygen:.2,gills:1,lungs:0,shade:0,support:0,skin:0,mutation:1},Ev={size:[`body size`,`more`],speed:[`speed`,`more`],burst:[`sprint`,`more`],turn:[`agility`,`more`],swim:[`swimming`,`more`],yield:[`energy per meal`,`more`],uptake:[`fuel uptake`,`more`],affinity:[`uptake when fuel is scarce`,`more`],upkeep:[`upkeep`,`less`],storage:[`energy reserve`,`more`],light:[`energy from light`,`more`],growth:[`growth`,`more`],sense:[`smell and touch range`,`more`],vision:[`sight`,`more`],gape:[`largest prey`,`more`],bite:[`bite`,`more`],digest:[`digestion`,`more`],reach:[`reach`,`more`],armour:[`armour`,`more`],stealth:[`stealth`,`more`],sting:[`sting`,`more`],immunity:[`virus defence`,`more`],repair:[`healing`,`more`],heat:[`heat limit`,`more`],oxygen:[`oxygen tolerance`,`more`],gills:[`oxygen from water`,`more`],lungs:[`oxygen from air`,`more`],shade:[`sunburn protection`,`more`],support:[`weight support`,`more`],skin:[`drying resistance`,`more`],mutation:[`new mutants per generation`,`more`]},ey=e=>({...Tv,...e}),ty=[{id:`luca`,stage:`vent`,name:`LUCA`,unit:1e-6,scaling:1.1,what:`You are the last universal common ancestor: one of many cells at this vent, and the only one whose descendants are still here. All of them are.`,base:ey({size:1,speed:5,burst:1.6,turn:5,heat:74,uptake:1,sense:16,immunity:.14,growth:.021,repair:2}),fuel:`hydrogen`,particles:[{id:`organic`,name:`Building blocks`,count:170,energy:0,matter:6,radius:[.1,.2],band:[.4,20],plume:!0}],oxygen:`none`,goal:`Stay where the plume is warm but not scalding, and collect building blocks.`,transitions:[{id:`toArchaeon`,needs:[`etherLipids`,`skeleton`,`granules`],name:`Leave the vent`,to:`archaeon`,deed:{kind:`rise`,height:52,seconds:4},how:`Swim up out of the pore, away from the plumes, and into the open ocean.`,story:`Currents carry you far from the vent. Over a billion years your line spreads through mud and sea floor, living off the leftovers of others. Then the air begins to change.`},{id:`toCyano`,needs:[`esterLipids`,`photosystem`,`granules`],name:`Rise to the light`,to:`cyano`,deed:{kind:`rise`,height:60,seconds:4},how:`Swim up out of the pore and keep going. There is light at the top of the ocean.`,story:`At the surface light is everywhere and hydrogen is not. Your line links two reaction centres together and learns to tear electrons from water. The waste is oxygen.`}]},{id:`archaeon`,stage:`mat`,name:`Asgard archaeon`,unit:1e-6,scaling:1.1,what:`You live off the scraps of a microbial mat. Oxygen burns you, and by day the green cells above you make more of it than ever before.`,base:ey({size:1,speed:4.4,burst:1.6,turn:4.5,heat:200,oxygen:.26,uptake:.85,sense:17,immunity:.2,growth:.021,repair:2.2,gape:.1}),fuel:`hydrogen and formate`,particles:[{id:`organic`,name:`Scraps of protein`,count:150,energy:5,matter:6,radius:[.1,.2],band:[.4,18]}],oxygen:`poison`,goal:`Feed at night. When the sun comes up, hide in the dark hollows of the mat.`,transitions:[{id:`toProtist`,needs:[`arms`,`escrt`,`catalase`],name:`Take in a partner`,to:`protist`,deed:{kind:`engulf`,species:`aerobe`,seconds:6},how:`Find an oxygen breather, a quick copper-coloured cell near the surface. Wrap your arms around it, hold on, and do not digest it.`,story:`It does not die. It divides inside you, burns oxygen for you, and hands over the energy: about thirty ATP from a sugar that used to give you two. It becomes the mitochondrion. Every animal, plant and fungus descends from this one merger.`}]},{id:`cyano`,stage:`mat`,name:`Cyanobacterium`,unit:1e-6,scaling:1.1,what:`You eat light and breathe out poison. The rust-red sea and the orange sky are about to change colour because of you.`,base:ey({size:1,speed:3.4,burst:1.5,turn:4,heat:200,oxygen:2,light:3.4,sense:16,immunity:.2,growth:.021,repair:2,shade:.1}),light:!0,particles:[{id:`mineral`,name:`Phosphate and iron`,count:230,energy:0,matter:6,radius:[.1,.19],band:[.4,34]}],oxygen:`none`,goal:`Climb towards the light by day, but not too far: there is no ozone layer. Collect minerals.`,transitions:[{id:`toAlga`,needs:[`clock`,`leaky`,`survive`],name:`Be swallowed, and live`,to:`alga`,deed:{kind:`swallowed`,species:`host`},how:`Let one of the large hunting cells swallow you.`,story:`It swallows you and nothing happens. You leak sugar, it keeps you. After a few thousand generations neither of you can live alone. You are the chloroplast now, and the two of you are one green cell.`}]},{id:`protist`,stage:`sand`,name:`Hunting protist`,unit:1e-5,scaling:1,what:`You are a thousand times larger than a bacterium and you can swallow one whole. You are not the largest thing between these grains.`,base:ey({size:1,speed:5,burst:1.7,turn:3.6,heat:200,oxygen:3,gape:.42,sense:18,immunity:.4,growth:.021,repair:2.4,storage:100}),particles:[],oxygen:`none`,goal:`Swallow bacteria. Keep away from anything larger than you.`,transitions:[{id:`toAnimal`,needs:[`glue`,`matrix`],name:`Stay together`,to:`animal`,deed:{kind:`cells`,count:16},how:`Keep feeding. From now on every division adds a cell to your body instead of sending it away. Reach 16 cells.`,story:`Sixteen cells, then hundreds. Some take over eating, some moving, some nothing but making eggs. Most of them will never have descendants of their own. That deal is what an animal is.`}]},{id:`alga`,stage:`sand`,name:`Green alga`,unit:1e-5,scaling:1,what:`A cell within a cell. You carry the sun’s work inside you, and everything around you would like a share of it.`,base:ey({size:1,speed:4.6,burst:1.6,turn:3.6,heat:200,oxygen:3,light:3.6,sense:17,immunity:.4,growth:.021,repair:2.2,shade:.4,skin:.05}),light:!0,particles:[{id:`mineral`,name:`Phosphate and nitrate`,count:240,energy:0,matter:6,radius:[.1,.2],band:[.4,40]}],oxygen:`none`,goal:`Stay in the light, collect minerals, and keep out of reach of hunters.`,transitions:[{id:`toPlants`,needs:[`apical`,`zygote`],name:`Survive on the shore`,ending:`plants`,deed:{kind:`strand`,seconds:24},how:`Rise to the very surface and let the tide leave you behind. Hold on in the dry air.`,story:`The tide leaves, and you do not die. Your armoured spores wait for rain.`}]},{id:`animal`,stage:`seafloor`,name:`First animal`,unit:.002,scaling:.75,what:`You are as long as a grain of rice, and one of the first bodies on Earth that can go somewhere on purpose. The giants around you graze or stand still.`,base:ey({size:2.6,speed:3,burst:1.7,turn:2.6,swim:0,heat:200,oxygen:3,gills:.72,sense:16,vision:3,gape:.3,growth:.02,repair:2,immunity:1}),graze:!0,particles:[],oxygen:`need`,goal:`Graze fresh mat and keep moving. By day the greenest mat gives off oxygen.`,transitions:[{id:`toChordate`,needs:[`notochord`,`blocks`],name:`Swim`,to:`chordate`,deed:{kind:`float`,seconds:25},how:`Push off from the sea floor and stay in open water.`,story:`A rod down the back, a nerve cord above it, muscle in blocks on either side. Everything with a backbone starts from this plan, and so did you.`},{id:`toArthropod`,needs:[`cuticle`,`legs`],name:`Walk out of the mats`,to:`arthropod`,deed:{kind:`walk`,distance:150},how:`Leave on foot. Cover 150 body lengths of sea floor.`,story:`The legs harden and grow joints. Joints turn out to be good for everything: walking, breathing, chewing, killing. More than four in five animal species will be built like you.`},{id:`toJellies`,needs:[`stingers`,`medusa`],name:`Let go of the sea floor`,ending:`jellies`,deed:{kind:`float`,seconds:30},how:`Turn over, pulse, and stay in open water.`,story:`You drift up into water that nobody has claimed yet, trailing harpoons.`}]},{id:`chordate`,stage:`cambrian`,name:`Early chordate`,unit:.01,scaling:.75,what:`Two centimetres of muscle around a flexible rod. No bones, no jaws, no weapons. Your one talent is leaving.`,base:ey({size:2.5,speed:6.4,burst:2,turn:3,heat:200,oxygen:3,gills:1,sense:18,vision:16,gape:.34,digest:1,growth:.02,repair:2,immunity:1}),particles:[{id:`plankton`,name:`Plankton`,count:320,energy:5.5,matter:5,radius:[.06,.14],band:[.6,30]}],oxygen:`need`,goal:`Filter plankton from the water. When something large turns towards you, leave.`,transitions:[{id:`toFish`,needs:[`jaws`],name:`Become the hunter`,to:`fish`,deed:{kind:`hunt`,count:3,ratio:.45},how:`Use your jaws: catch three animals at least half your size.`,story:`Half a billion years of being eaten, and now you bite back. Nearly every backboned animal alive descends from the few that had jaws.`}]},{id:`arthropod`,stage:`cambrian`,name:`Early arthropod`,unit:.01,scaling:.75,what:`You wear your skeleton on the outside, and every one of your legs is a tool waiting for a job.`,base:ey({size:3.4,speed:5,burst:1.7,turn:2.6,swim:.55,heat:200,oxygen:3,gills:.95,sense:17,vision:14,gape:.42,bite:9,armour:.18,growth:.02,repair:2,immunity:1}),particles:[{id:`detritus`,name:`Detritus`,count:200,energy:6,matter:5.5,radius:[.08,.17],band:[.05,.4]}],oxygen:`need`,goal:`Search the mud for scraps and worms. Watch the water above you.`,transitions:[{id:`toScorpion`,needs:[`graspers`,`bookGills`],name:`Hunt with your claws`,to:`scorpion`,deed:{kind:`hunt`,count:3,ratio:.6},how:`Catch three animals at least 60% of your own size.`,story:`Your line grows claws, gills like pages, and an appetite. For a hundred million years it will be the largest thing on legs in the sea.`}]},{id:`fish`,stage:`reef`,name:`Jawed fish`,unit:.1,scaling:.75,what:`Jaws, paired fins, a body the length of your forearm. In this sea that makes you medium-sized.`,base:ey({size:4,speed:8.6,burst:1.95,turn:2.7,heat:200,oxygen:3,gills:1.05,sense:26,vision:24,gape:.42,bite:17,armour:.12,growth:.02,repair:2.2,immunity:1}),particles:[],oxygen:`need`,goal:`Hunt what fits in your mouth. Avoid Dunkleosteus and stay out of the dead water below.`,transitions:[{id:`toTetrapod`,needs:[`lobeFins`,`lungs`],name:`Follow the fresh water`,to:`tetrapod`,deed:{kind:`gulp`,count:4},how:`Water is running out of oxygen. Rise to the surface and breathe air four times.`,story:`You push up warm, weedy rivers that no reef hunter can breathe in. The water is shallow, and full of branches. Strong fins help.`},{id:`toSharks`,needs:[`cartilage`,`toothRows`],name:`Rule the open water`,ending:`sharks`,deed:{kind:`hunt`,count:3,ratio:.45},how:`Take three animals at least 45% of your own size.`,story:`No bone, no brakes, and a new tooth for every one you lose.`},{id:`toRayfins`,needs:[`rayFins`,`swimBladder`],name:`Outswim them all`,ending:`rayfins`,deed:{kind:`evade`,seconds:14},how:`Let hunters chase you, and stay ahead of them for 14 seconds in all.`,story:`You are small and light, and you can stop, hover and turn in your own length. That turns out to be the best idea any backboned animal has had.`}]},{id:`scorpion`,stage:`reef`,name:`Sea scorpion`,unit:.1,scaling:.75,what:`A eurypterid: claws in front, a spike behind, and gills hidden under your belly plates.`,base:ey({size:4.4,speed:6.6,burst:1.8,turn:2.4,swim:.75,heat:200,oxygen:3,gills:1.05,sense:24,vision:20,gape:.5,bite:20,reach:.45,armour:.3,growth:.02,repair:2.2,immunity:1,support:.1,skin:.15}),particles:[],oxygen:`need`,goal:`Ambush fish and trilobites. You are armoured, but Dunkleosteus bites through armour.`,transitions:[{id:`toArachnid`,needs:[`walkers`,`bookLungs`],name:`Breathe at the shore`,to:`arachnid`,deed:{kind:`gulp`,count:4},how:`Climb or swim to the surface and breathe air four times.`,story:`Each generation goes a little further up the beach: to mate, to escape, to eat what the tide leaves. Smaller bodies last longer out there. In the end one of them does not go back.`}]},{id:`tetrapod`,stage:`delta`,name:`Lobe-finned fish`,unit:.2,scaling:.75,what:`A flat-headed fish, over a metre long, with lungs, and with bones in its fins like the bones in your arms.`,base:ey({size:6,speed:8,burst:1.8,turn:2.3,heat:200,oxygen:3,gills:.95,lungs:.7,sense:22,vision:20,gape:.42,bite:22,armour:.14,support:.22,skin:.12,growth:.02,repair:2.2,immunity:1}),particles:[],oxygen:`need`,goal:`Hunt in the shallows and breathe at the surface. On the mud nothing can follow you, but you dry out.`,transitions:[{id:`toLand`,needs:[`digits`,`throatPump`],name:`Walk to the trees`,ending:`tetrapods`,deed:{kind:`walk`,distance:9},how:`Leave the water and cross the mudflat to the forest.`,story:`You reach the shade of the first trees. Nothing here has ever seen anything like you.`}]},{id:`arachnid`,stage:`delta`,name:`Shore arachnid`,unit:.02,scaling:.75,what:`A small armoured hunter at the water’s edge, with one set of organs that breathes water and another that is learning to breathe air.`,base:ey({size:4,speed:6.4,burst:1.8,turn:3,swim:.4,heat:200,oxygen:3,gills:.85,lungs:.7,sense:22,vision:14,gape:.5,bite:18,armour:.26,support:.3,skin:.3,growth:.02,repair:2.2,immunity:1}),particles:[],oxygen:`need`,goal:`Hunt millipedes and springtails on the mud. Go back to the water before you dry out.`,transitions:[{id:`toLandArthropods`,needs:[`stance`,`sealedLungs`],name:`Stay on land`,ending:`landArthropods`,deed:{kind:`walk`,distance:20},how:`Leave the water behind and walk inland, where the plants are.`,story:`You do not go back.`}]}],ny=(e,t,n,r,i,a,o)=>({id:e,ending:t,name:n,needs:r.split(` `),deed:i,how:a,story:o}),ry={luca:[ny(`toVents`,`vents`,`Stay where it is hot`,`sulfur`,{kind:`settle`,seconds:40},`Go down to the floor of the vent and stay there, among the plumes.`,`Others leave for the open sea. You stay in the oldest home there is.`)],archaeon:[ny(`toMud`,`mud`,`Sink into the mud`,`syntrophy`,{kind:`settle`,seconds:40},`Sink to the sea floor, stay down and let the mud cover you.`,`Mud settles on you, a millimetre in a thousand years. You are in no hurry.`),ny(`toSalt`,`salt`,`Dry up with the lagoon`,`purple`,{kind:`float`,seconds:30},`Leave the mud and stay in open water while the sun turns it into brine.`,`The lagoon shrinks, salt falls out of the water, and everything around you dies. You turn it pink.`)],cyano:[ny(`toDrifters`,`drifters`,`Drift out to sea`,`thrifty`,{kind:`float`,seconds:30},`Leave the mat behind and stay in open water.`,`The current takes you out to where there is almost nothing to live on. Almost nothing is enough.`),ny(`toMats`,`mats`,`Build a reef`,`slime`,{kind:`settle`,seconds:40},`Sink to the mat, stay down and let sand and slime build up around you.`,`Sand sticks to your slime. You climb through it to the light, and the next layer begins.`)],protist:[ny(`toCiliates`,`ciliates`,`Hunt as one cell`,`mouth`,{kind:`hunt`,count:3,ratio:.3},`Swallow three others at least a third of your size.`,`Others join up into bodies. You stay one cell and become as good as a cell can be.`),ny(`toDiatoms`,`diatoms`,`Live on light alone`,`glass`,{kind:`float`,seconds:30},`Leave the sand and stay in open water, in the light.`,`You close your glass box and stop hunting. From now on the sun comes to you.`)],alga:[ny(`toVolvox`,`volvox`,`Roll into open water`,`inversion`,{kind:`float`,seconds:30},`Leave the ground and stay in open water.`,`You turn, and turn, and steer towards the light: one body made of many.`),ny(`toLichens`,`lichens`,`Settle on bare rock`,`dryOut`,{kind:`strand`,seconds:24},`Rise to the very surface and let the tide leave you behind on the rock.`,`The rock is bare, dry and hot. The two of you take it anyway.`)],animal:[],chordate:[ny(`toSquirts`,`squirts`,`Choose a rock`,`settle`,{kind:`settle`,seconds:30},`Swim down to the sea floor and stay on it.`,`You glue your head to the rock. The tail goes first, then most of the brain. You will not need them.`),ny(`toLampreys`,`lampreys`,`Hold on and rasp`,`toothTongue`,{kind:`hunt`,count:3,ratio:.3},`Catch three animals at least a third of your size.`,`The others grow jaws. You hold on with your lips and take what you need.`)],arthropod:[ny(`toInsects`,`insects`,`Eat everything`,`larva`,{kind:`walk`,distance:150},`Set out on foot. Cover 150 body lengths of sea floor.`,`Leaf, wood, blood, dust: there is a pair of jaws for everything, and they are all made of legs.`),ny(`toTrilobites`,`trilobites`,`Outlast the hunters`,`enroll`,{kind:`settle`,seconds:40},`Stay down on the sea floor and trust your shell.`,`Something large turns you over, finds only stone, and gives up.`)],fish:[],scorpion:[ny(`toGiants`,`giants`,`Rule the lagoon`,`colossus`,{kind:`hunt`,count:3,ratio:.4},`Take three animals at least 40% of your own size.`,`You are longer than a human is tall. Nothing on legs in the sea will ever be larger.`),ny(`toSweepers`,`sweepers`,`Go up the river`,`combs`,{kind:`walk`,distance:120},`Walk. Cover 120 body lengths of ground.`,`You leave the reef to the hunters and comb your way up the river, one slow step after the other.`)],tetrapod:[ny(`toAmphibians`,`amphibians`,`Climb out, and come back`,`digits metamorph`,{kind:`walk`,distance:8},`Leave the water and walk over the mud on your own legs.`,`You sit in the wet grass and breathe through your skin. In spring you will go back to lay your eggs.`),ny(`toRivers`,`rivers`,`Breathe, and stay`,`cocoon`,{kind:`gulp`,count:4},`Rise to the surface and breathe air four times.`,`The river falls. The others lie on their sides and gasp. You take a breath and dig in.`)],arachnid:[ny(`toScorpions`,`scorpions`,`Hunt at night`,`stance sealedLungs`,{kind:`walk`,distance:20},`Leave the water behind and walk inland, tail over your back.`,`You go from stone to stone in the dark. Whatever you touch stops moving.`),ny(`toHarvestmen`,`harvestmen`,`Stride away`,`stance dropLeg`,{kind:`walk`,distance:20},`Leave the water behind and walk inland, high above the ground.`,`Eight long legs carry you over moss and mud. You will never need another plan.`)]},iy=Object.fromEntries(ty.map(e=>[e.id,{...e,transitions:bv[e.id].map(t=>{let n=[...e.transitions,...ry[e.id]].find(e=>e.id===t.road);return{...n,needs:[...new Set([t.sign,...n.needs])]}})}])),ay={plants:{id:`plants`,title:`You became every green thing`,text:`About 470 million years ago your descendants cover wet rock at the edge of the water. Then come stems, roots, wood, seeds, flowers. They pull so much carbon out of the air that the planet cools, and they build the soil that everything else will walk on.`,living:`Mosses, ferns, conifers, grasses, orchids and oaks. About four fifths of the living mass on Earth.`},jellies:{id:`jellies`,title:`You became jellyfish and corals`,text:`No brain, no blood, no bones, and none of the five great extinctions could finish you off. Some of your line settle down, build stone houses, and invite algae to live in their skin.`,living:`Jellyfish, sea anemones, corals and the reefs that a quarter of all sea species depend on.`},sharks:{id:`sharks`,title:`You became sharks`,text:`Dunkleosteus and all its kind are gone 359 million years ago. You are not. You outlast the first forests, the dinosaurs and the asteroid, and you hardly change, because hardly anything needs changing.`,living:`Sharks, rays and chimaeras: more than 1,200 species.`},rayfins:{id:`rayfins`,title:`You became nearly every fish there is`,text:`Light fins, a float instead of lungs, and jaws that shoot forward. Your line fills every water there is, from desert springs to the deepest trenches.`,living:`Salmon, eels, seahorses, tuna, goldfish. More than 30,000 species, about half of all animals with backbones.`},tetrapods:{id:`tetrapods`,title:`You walked out of the water`,text:`It is 365 million years ago. In your body are the bones of every arm, wing, hoof and hand to come. The neck you use to look around, the lungs you breathe with, the ear that hears the wind: all of it was made by a fish that needed it for something else.`,living:`Turtles, lizards, birds, whales, and the one animal that would work out this story and tell it.`},landArthropods:{id:`landArthropods`,title:`You were first on land`,text:`Your line hunts among plants no taller than a finger, long before any fish looks over the edge of the water. Whatever comes ashore later will find you already there.`,living:`Spiders: over 50,000 named species, and one within a few metres of you right now.`},vents:{id:`vents`,title:`You never left home`,text:`The air fills with oxygen, ice covers the seas, animals come and go, and none of it reaches you. Four billion years later you still live on hydrogen and sulphur in the hottest water there is.`,living:`Aquifex, Thermotoga, Pyrolobus and the other heat lovers of hot springs and black smokers.`},mud:{id:`mud`,title:`You became the quiet half of life`,text:`Far below the sea floor your descendants wait in the mud. They live so slowly that a cell may divide only once in centuries. Nothing on the surface matters down there.`,living:`The archaea of deep sediment, among them Lokiarchaeota. A large share of all microbes on Earth lives below the sea floor.`},salt:{id:`salt`,title:`You turned the lakes pink`,text:`Where sea water dries up everything else dies, and you begin. Your purple membrane turns sunlight into energy without chlorophyll, using the same pigment as your eyes, the ones reading this.`,living:`Halobacterium and its kin, in the Dead Sea, in salt pans and now and then in a grain of salt.`},drifters:{id:`drifters`,title:`You became the most common cell that lives on light`,text:`Too small to see and too many to count: some three octillion of you drift in the warm oceans. Every breath anyone takes holds oxygen that you made.`,living:`Prochlorococcus and Synechococcus. They do about a quarter of all photosynthesis in the sea.`},mats:{id:`mats`,title:`You became stone`,text:`Layer by layer you build reefs before there are animals to live in them. For two billion years nothing alive on Earth is larger than what you build.`,living:`Stromatolites. They still grow in Shark Bay in Australia, where the water is too salty for the snails that would eat them.`},ciliates:{id:`ciliates`,title:`You stayed one cell, and became a masterpiece`,text:`You have a mouth, a throat, thousands of oars that beat in waves, and harpoons under the skin. No single cell is more complicated.`,living:`Paramecium, Stentor, Vorticella: about 8,000 named species. Some live in the stomachs of cows.`},diatoms:{id:`diatoms`,title:`You became the glass forests of the sea`,text:`You live on light inside a box of glass. When you die you sink, and in millions of years your oil and your glass turn into rock.`,living:`Diatoms, which make about a fifth of the oxygen you breathe, and their cousins the brown algae, giant kelp among them.`},volvox:{id:`volvox`,title:`You became a ball of light`,text:`Hundreds of cells in one hollow sphere. Most of them swim and then die, a few make the next generation. You invented the body, and dying of old age, all on your own.`,living:`Volvox, in ponds and ditches all over the world, every spring.`},lichens:{id:`lichens`,title:`You became two lives in one`,text:`Bare rock, desert, ice, gravestones: where neither of you could live alone, the two of you can. Slowly you turn the stone into soil.`,living:`Lichens, about 20,000 species. They cover some 7% of the land.`},squirts:{id:`squirts`,title:`You became sea squirts`,text:`As a child you have a rod along the back, a nerve cord and a tail, like every fish. Then you glue your head to a rock, digest most of your brain and filter water for the rest of your life.`,living:`Sea squirts and salps, about 3,000 species. No other animals without a backbone are closer relatives of people.`},lampreys:{id:`lampreys`,title:`You became lampreys and hagfish`,text:`Jaws have been in fashion for 420 million years, and you never followed. You watch the armoured fish go, and the dinosaurs, holding on with your lips.`,living:`About 40 species of lamprey and 80 of hagfish, in rivers and on the deep sea floor.`},insects:{id:`insects`,title:`You became most of the animals there are`,text:`Some of you stay in the sea as crabs, shrimps and krill. Others go ashore, keep only six legs, and become the first animals ever to fly.`,living:`Crabs, barnacles, beetles, bees, butterflies: over a million named species, and many more without a name.`},trilobites:{id:`trilobites`,title:`You became trilobites`,text:`For 270 million years there is no sea without you. You come in more than 20,000 kinds, from the size of a grain of rice to longer than an arm. Then, 252 million years ago, comes the greatest extinction of all.`,living:`None. But your shells lie in rock on every continent, and people have worn them as jewellery since the Stone Age.`},giants:{id:`giants`,title:`You became the largest arthropod of the sea`,text:`Two and a half metres long, with claws to match. For a while nothing with a backbone dares to pass. Then the fish grow larger and faster, and you are too big to hide.`,living:`None. A single claw found in Germany, 46 centimetres long, tells how large you were.`},sweepers:{id:`sweepers`,title:`You became the last of the sea scorpions`,text:`The giants are gone, and you are still combing the mud of rivers and swamps, over a hundred million years later. The greatest extinction of all ends it, 252 million years ago.`,living:`None. A track in Scotland, six metres long and almost a metre wide, shows where one of you hauled itself across wet sand.`},amphibians:{id:`amphibians`,title:`You became frogs, newts and salamanders`,text:`Half your life in water, half on land, and you breathe through your skin in both. You see the dinosaurs come, and you see them go.`,living:`Frogs, toads, newts, salamanders and caecilians: more than 8,000 species. No other animals with backbones are in greater danger today.`},rivers:{id:`rivers`,title:`You became lungfish`,text:`The river dries up, and you sleep. The rain comes back, and so do you. In 400 million years you never see a reason to walk.`,living:`Six species of lungfish, in Africa, South America and Australia. No fish is a closer relative of people.`},scorpions:{id:`scorpions`,title:`You became scorpions`,text:`Claws in front, a sting behind, the young on your back. The plan is ready more than 430 million years ago, and hardly anything about it ever has to change.`,living:`More than 2,500 species, on every continent except Antarctica.`},harvestmen:{id:`harvestmen`,title:`You became harvestmen`,text:`Spiders spin and scorpions sting. You walk, on eight long legs, and look the same today as 400 million years ago.`,living:`More than 6,500 species, in almost every garden and forest. Many people know them as daddy longlegs.`}},oy={way:`tumble`,turn:3,gape:0,bite:0,health:10,sense:0},sy={vent:[{...oy,id:`rod`,name:`Rod-shaped cell`,crowd:!0,count:34,size:[.3,.5],speed:3,burst:1,band:[.8,22],energy:0,matter:0},{...oy,id:`coccus`,name:`Round cell`,crowd:!0,count:24,size:[.45,.75],speed:.8,burst:1,band:[.6,14],energy:0,matter:0},{...oy,id:`phage`,name:`Virus`,crowd:!0,count:34,size:[.09,.11],speed:1.1,burst:1,band:[.5,26],energy:0,matter:0,way:`drift`}],mat:[{...oy,id:`chain`,name:`Cyanobacterium`,count:30,size:[.9,1.3],speed:.5,burst:1,band:[0,3],energy:0,matter:0,way:`crawl`,likes:`light`},{...oy,id:`partner`,name:`Hydrogen eater`,crowd:!0,count:26,size:[.35,.55],speed:1.2,burst:1,band:[.5,8],energy:0,matter:0,likes:`dark`,only:[`archaeon`]},{...oy,id:`aerobe`,name:`Oxygen breather`,count:16,size:[.42,.55],speed:4,burst:1.4,band:[3,22],energy:6,matter:6,wary:5,likes:`oxygen`,only:[`archaeon`]},{...oy,id:`rod`,name:`Rod-shaped cell`,crowd:!0,count:22,size:[.3,.5],speed:3,burst:1,band:[.8,24],energy:0,matter:0},{...oy,id:`phage`,name:`Virus`,crowd:!0,count:34,size:[.09,.11],speed:1.1,burst:1,band:[.5,26],energy:0,matter:0,way:`drift`},{id:`host`,name:`Early complex cell`,count:5,size:[4.4,6],way:`swim`,speed:2.6,burst:1.5,turn:1.4,band:[3,34],hunts:[`you`,`rod`],gape:.5,bite:34,health:200,sense:17,energy:0,matter:0,digest:14,only:[`cyano`]}],sand:[{...oy,id:`bacterium`,name:`Bacterium`,crowd:!0,count:96,size:[.16,.26],speed:1.8,burst:1.5,band:[.6,20],energy:9,matter:7.5,wary:2.2,only:[`protist`]},{...oy,id:`bacterium`,name:`Bacterium`,crowd:!0,count:40,size:[.16,.26],speed:1.8,burst:1.5,band:[.6,30],energy:0,matter:0,only:[`alga`]},{id:`greenAlga`,name:`Green alga`,crowd:!0,count:16,size:[.4,.62],way:`swim`,speed:2.4,burst:1.3,turn:2,band:[6,44],gape:0,bite:0,health:14,sense:5,wary:4,energy:20,matter:17,likes:`light`},{id:`flagellate`,name:`Flagellate`,count:11,size:[.8,1.2],way:`swim`,speed:5,burst:1.5,turn:2.4,band:[3,40],hunts:[`bacterium`,`greenAlga`,`you`],gape:.72,bite:22,health:50,sense:13,wary:6,energy:42,matter:34,digest:9},{id:`amoeba`,name:`Giant amoeba`,count:5,size:[5,7.5],way:`crawl`,speed:2.1,burst:1.7,turn:1,band:[0,0],hunts:[`you`,`flagellate`,`greenAlga`,`bacterium`],gape:.5,bite:44,health:400,sense:15,energy:0,matter:0,digest:12},{id:`ciliate`,name:`Ciliate`,count:4,size:[3.2,4.4],way:`swim`,speed:6.4,burst:1.5,turn:1.7,band:[5,46],hunts:[`you`,`flagellate`,`greenAlga`],gape:.5,bite:34,health:180,sense:19,energy:0,matter:0,digest:11,after:.25}],seafloor:[{id:`dickinsonia`,name:`Dickinsonia`,latin:!0,count:12,size:[9,30],way:`crawl`,speed:.12,burst:1,turn:.1,band:[0,0],gape:0,bite:0,health:400,sense:0,energy:0,matter:0},{id:`kimberella`,name:`Kimberella`,latin:!0,count:9,size:[6,13],way:`crawl`,speed:.8,burst:1,turn:.4,band:[0,0],gape:0,bite:0,health:200,armour:.5,sense:0,energy:0,matter:0},{id:`spriggina`,name:`Spriggina`,latin:!0,count:11,size:[6,11],way:`crawl`,speed:2.2,burst:1.4,turn:.9,band:[0,0],gape:0,bite:0,health:90,sense:5,wary:5,energy:0,matter:0},{id:`tribrachidium`,name:`Tribrachidium`,latin:!0,count:16,size:[5,11],way:`fixed`,speed:0,burst:1,turn:0,band:[0,0],gape:0,bite:0,health:300,sense:0,energy:0,matter:0},{id:`frond`,name:`Arborea`,latin:!0,count:24,size:[16,46],way:`fixed`,speed:0,burst:1,turn:0,band:[0,0],gape:0,bite:0,health:500,sense:0,energy:0,matter:0},{id:`auroralumina`,name:`Auroralumina`,latin:!0,count:9,size:[15,26],way:`fixed`,speed:0,burst:1,turn:0,band:[0,0],hunts:[`you`],gape:.4,bite:15,health:500,sting:16,sense:7,energy:0,matter:0,digest:4},{id:`worm`,name:`Small bilaterian`,count:26,size:[1.4,2.4],way:`crawl`,speed:1.4,burst:1.8,turn:1.6,band:[0,0],gape:0,bite:0,health:12,sense:4,wary:5,energy:16,matter:14},{id:`hunterWorm`,name:`Hunting worm`,count:5,size:[6,9],way:`crawl`,speed:3.2,burst:1.5,turn:1.3,band:[0,0],hunts:[`you`,`worm`],gape:.5,bite:24,health:120,sense:15,energy:0,matter:0,digest:14,after:.3}],cambrian:[{id:`anomalocaris`,name:`Anomalocaris`,latin:!0,count:2,size:[30,42],way:`swim`,speed:7.6,burst:1.7,turn:.95,band:[5,34],hunts:[`you`,`haikouichthys`,`marrella`,`trilobite`,`opabinia`],gape:.24,bite:44,health:900,sense:36,energy:0,matter:0,digest:26},{id:`haikouichthys`,name:`Haikouichthys`,latin:!0,count:44,size:[2.2,3],way:`swim`,speed:5,burst:2,turn:3,band:[3,24],gape:.2,bite:0,health:14,sense:12,wary:9,shoal:1,energy:34,matter:22},{id:`marrella`,name:`Marrella`,latin:!0,count:30,size:[1.4,2.2],way:`swim`,speed:2.6,burst:2,turn:2.2,band:[.6,9],gape:0,bite:0,health:13,sense:6,wary:6,energy:26,matter:18},{id:`trilobite`,name:`Trilobite`,count:22,size:[2.6,5.4],way:`crawl`,speed:1.7,burst:1.7,turn:1.4,band:[0,0],gape:0,bite:0,health:46,armour:.45,sense:6,wary:6,energy:48,matter:38},{id:`opabinia`,name:`Opabinia`,latin:!0,count:8,size:[5,7],way:`swim`,speed:5.4,burst:1.6,turn:1.6,band:[1.5,12],hunts:[`you`,`worm`,`marrella`],gape:.42,bite:20,health:70,sense:16,energy:40,matter:34,digest:14},{id:`worm`,name:`Burrowing worm`,count:34,size:[1.2,2.2],way:`crawl`,speed:.9,burst:1.8,turn:1.6,band:[0,0],gape:0,bite:0,health:8,sense:4,wary:4,energy:20,matter:15},{id:`jelly`,name:`Comb jelly and medusa`,count:9,size:[3,6],way:`drift`,speed:.9,burst:1,turn:.4,band:[12,40],gape:0,bite:0,health:60,sting:6,sense:0,energy:0,matter:0}],reef:[{id:`dunkleosteus`,name:`Dunkleosteus`,latin:!0,count:2,size:[30,36],way:`swim`,speed:8.6,burst:1.7,turn:.8,band:[5,28],hunts:[`you`,`cladoselache`,`acanthodian`,`bothriolepis`,`rayfin`,`ammonoid`],gape:.4,bite:60,health:1800,armour:.6,sense:38,energy:0,matter:0,digest:30},{id:`cladoselache`,name:`Cladoselache`,latin:!0,count:4,size:[10,14],way:`swim`,speed:10,burst:1.7,turn:1.3,band:[4,34],hunts:[`you`,`acanthodian`,`rayfin`],gape:.42,bite:28,health:240,sense:30,energy:90,matter:80,digest:22},{id:`acanthodian`,name:`Spiny shark`,count:30,size:[1.4,2.3],way:`swim`,speed:7,burst:1.9,turn:3,band:[2.5,26],gape:.2,bite:0,health:14,sting:3,sense:14,wary:10,shoal:1,energy:38,matter:26},{id:`rayfin`,name:`Early ray-finned fish`,count:34,size:[.9,1.6],way:`swim`,speed:6,burst:2,turn:3.4,band:[2,30],gape:.2,bite:0,health:10,sense:13,wary:8.5,shoal:1,energy:28,matter:19},{id:`bothriolepis`,name:`Bothriolepis`,latin:!0,count:10,size:[2.4,3.6],way:`crawl`,speed:2.4,burst:1.8,turn:1.4,band:[.3,1.2],gape:0,bite:0,health:60,armour:.55,sense:8,wary:7,energy:56,matter:46},{id:`trilobite`,name:`Trilobite`,count:14,size:[.7,1.3],way:`crawl`,speed:1.2,burst:1.6,turn:1.4,band:[0,0],gape:0,bite:0,health:14,armour:.3,sense:5,wary:4,energy:22,matter:19},{id:`ammonoid`,name:`Early ammonoid`,count:12,size:[1.2,2.4],way:`swim`,speed:1.8,burst:2.2,turn:1.2,band:[4,30],gape:0,bite:0,health:30,armour:.35,sense:8,wary:7,energy:40,matter:28},{id:`eurypterid`,name:`Eurypterid`,count:4,size:[6,9],way:`crawl`,speed:5,burst:1.7,turn:1.4,band:[0,0],hunts:[`you`,`trilobite`,`bothriolepis`],gape:.5,bite:26,health:160,armour:.35,sense:18,energy:70,matter:70,digest:14,only:[`fish`]}],delta:[{id:`hyneria`,name:`Hyneria`,latin:!0,count:4,size:[13,17],way:`swim`,speed:9.5,burst:1.7,turn:1.05,band:[1.5,9],hunts:[`you`,`smallfish`],gape:.6,bite:52,health:700,armour:.2,sense:30,energy:0,matter:0,digest:26},{id:`smallfish`,name:`Juvenile lobe-finned fish`,count:40,size:[1.2,2.3],way:`swim`,speed:5.6,burst:1.9,turn:3,band:[.8,9],gape:.2,bite:0,health:12,sense:11,wary:8,shoal:1,energy:32,matter:20,crowd:!0},{id:`millipede`,name:`Millipede`,count:22,size:[1.3,2.4],way:`crawl`,speed:.8,burst:1.4,turn:1,band:[0,0],gape:0,bite:0,health:12,armour:.15,sense:3,wary:3,energy:34,matter:26,land:!0,crowd:!0},{id:`trigonotarbid`,name:`Trigonotarbid`,count:16,size:[.9,1.7],way:`crawl`,speed:3,burst:1.8,turn:2.4,band:[0,0],hunts:[`mite`],gape:.5,bite:6,health:10,sense:7,wary:6,energy:30,matter:22,land:!0,crowd:!0},{id:`mite`,name:`Springtail`,count:46,size:[.4,.8],way:`crawl`,speed:1.6,burst:2.6,turn:3,band:[0,0],gape:0,bite:0,health:4,sense:4,wary:4,energy:18,matter:13,land:!0,only:[`arachnid`],crowd:!0},{id:`landScorpion`,name:`Early scorpion`,count:4,size:[5,7],way:`crawl`,speed:4.4,burst:1.6,turn:1.6,band:[0,0],hunts:[`you`,`millipede`,`trigonotarbid`,`mite`],gape:.55,bite:26,health:110,armour:.3,sting:8,sense:15,energy:60,matter:60,digest:16,land:!0,only:[`arachnid`]}]},cy={id:`chordate`,branches:[{id:`swim`,name:`Swimming`},{id:`sense`,name:`Senses`},{id:`head`,name:`Head and gills`},{id:`body`,name:`Genome and skin`}],nodes:[{id:`tailfin`,branch:`swim`,kind:`regulatory`,name:`Tail fin`,gene:`fin-fold genes (Tbx18, Hoxd)`,gain:`A broad blade at the end of the wave. More push from every beat.`,cost:`A bigger target for whatever is behind you.`,evidence:`Fins along the midline came first. Their genes were reused later to make paired fins, and then legs.`,fx:{"speed*":1.25,"burst*":1.08,"upkeep*":1.05}},{id:`keel`,branch:`swim`,kind:`regulatory`,name:`Fin along the back`,gene:`fin-fold genes (Fgf8)`,gain:`A keel that stops you rolling. You turn on the spot.`,cost:`A little more drag.`,evidence:`Haikouichthys, 518 million years old, already carried a fin along its back.`,fx:{"turn*":1.4,"speed*":.97}},{id:`shoal`,branch:`swim`,kind:`regulatory`,name:`Swim in a shoal`,gene:`social hormones (oxytocin family)`,gain:`A hunter faced with hundreds of moving targets struggles to pick one.`,cost:`You share every meal.`,evidence:`More than 500 Haikouichthys were found together in one place.`,fx:{"stealth+":.28,"digest*":.92}},{id:`heart`,branch:`swim`,kind:`duplication`,name:`Chambered heart`,gene:`tinman (Nkx2-5)`,gain:`A pump with chambers pushes blood hard enough to feed a sprint.`,cost:`It never gets to rest.`,evidence:`Fruit flies without the gene have no heart at all, so it was named tinman.`,fx:{"burst*":1.25,"gills*":1.2,"upkeep*":1.06},legacy:{"burst*":1.04}},{id:`lensEye`,branch:`sense`,kind:`duplication`,name:`Camera eyes`,gene:`crystallin`,gain:`A lens turns light and shadow into a picture.`,cost:`The retina is among the hungriest tissues there are.`,evidence:`The lens is made from a heat-shock protein that found a second job.`,fx:{"vision*":2,"upkeep*":1.08},legacy:{"vision*":1.06}},{id:`ear`,branch:`sense`,kind:`regulatory`,name:`Inner ear`,gene:`hair-cell genes (Atoh1)`,gain:`Hair cells in fluid feel turns, and the pressure wave of something coming.`,cost:`Constantly on.`,evidence:`Lampreys balance with two loops in each ear. You have three.`,fx:{"sense*":1.7,"turn*":1.1,"upkeep*":1.04}},{id:`brain`,branch:`sense`,kind:`regulatory`,name:`Bigger brain`,gene:`Otx and Notch`,gain:`Combines what you see, smell and feel.`,cost:`Thinking is expensive.`,evidence:`Your brain is 2% of your weight and uses about 20% of your energy.`,fx:{"vision*":1.2,"sense*":1.2,"turn*":1.15,"upkeep*":1.12}},{id:`crest`,branch:`head`,kind:`regulatory`,name:`Neural crest`,gene:`FoxD3 and Sox10`,excludes:[`filter`],gain:`Cells that leave the spinal cord, wander through the embryo and build what is missing.`,cost:`Wandering cells sometimes go wrong.`,evidence:`Your skull, jaw, teeth and skin colour all come from these cells. Only vertebrates have them.`,fx:{"repair*":1.35,"sense*":1.1,"growth*":.96}},{id:`arches`,branch:`head`,kind:`regulatory`,name:`Pumping gill arches`,gene:`pharyngeal arch genes (Tbx1)`,needs:[`crest`],gain:`Springy bars open and close the gills, so water flows even when you rest.`,cost:`More moving parts in the throat.`,evidence:`The same arches form in a human embryo. They become jaw, ear bones and throat.`,fx:{"gills*":1.6,"upkeep*":1.05}},{id:`jaws`,branch:`head`,kind:`regulatory`,name:`The first gill arch bites`,gene:`Dlx5 and Dlx6`,needs:[`arches`,`doubling`],gain:`The front arch hinges forward and closes on things. You can bite.`,cost:`Jaws need muscle, and muscle needs meat.`,closes:`Lampreys and hagfish split off just before this step.`,evidence:`Switch off two Dlx genes in a mouse embryo and its lower jaw grows as a second upper jaw.`,fx:{"gape+":.35,"bite+":24,"upkeep*":1.08}},{id:`filter`,branch:`head`,kind:`regulatory`,name:`Sit and filter`,gene:`mucus-net genes`,excludes:[`crest`],gain:`Bury the tail, open the mouth and let the current bring food.`,cost:`You stop going anywhere.`,closes:`No wandering cells, so no skull and no jaws.`,becomes:`the lancelets, which still live this way in warm sand`,evidence:`Lancelets are fished and eaten in southern China. They have no skull, no jaws and no real eyes.`,fx:{"digest*":1.5,"stealth+":.28,"upkeep*":.8,"speed*":.8}},{id:`doubling`,branch:`body`,kind:`genome`,name:`The whole genome doubles`,gene:`every gene at once`,gain:`A second copy of everything. Spare genes are free to try new jobs.`,cost:`Twice the DNA to copy, and larger, slower cells.`,evidence:`A lancelet has one set of Hox genes and you have four. They are the scars of two doublings.`,fx:{"mutation*":1.5,"size*":1.12,"growth*":.93,"upkeep*":1.06},legacy:{"mutation*":1.1}},{id:`bone`,branch:`body`,kind:`duplication`,name:`Bone in the skin`,gene:`SPARC and SCPP`,gain:`Plates of mineral under the skin. Teeth slide off.`,cost:`Heavy, and you swim like it.`,evidence:`Fish wore bone on the outside for a long time before any had a bony spine.`,fx:{"armour+":.35,"speed*":.88,"upkeep*":1.03}},{id:`mucus`,branch:`body`,kind:`duplication`,name:`Choking slime`,gene:`mucins and thread keratins`,gain:`Bite you and the attacker’s gills clog with slime.`,cost:`Refilling the glands takes weeks.`,evidence:`Sharks that bite hagfish let go at once and swim off gagging.`,fx:{"sting+":16,"speed*":.96,"growth*":.96}},{id:`countershade`,branch:`body`,kind:`regulatory`,name:`Dark back, pale belly`,gene:`agouti`,gain:`Light from above cancels your own shadow. You are harder to see.`,cost:`It only works the right way up and in the open.`,evidence:`One gene, agouti, paints this pattern on zebrafish and on mice.`,fx:{"stealth+":.3,"turn*":.96}}]},ly={id:`arthropod`,branches:[{id:`limbs`,name:`Limbs`},{id:`armour`,name:`Armour`},{id:`sense`,name:`Senses`},{id:`body`,name:`Body and breath`}],nodes:[{id:`biramous`,branch:`limbs`,kind:`regulatory`,name:`Legs that breathe`,gene:`limb-branch genes (Distal-less)`,gain:`Every leg splits in two: one branch walks, the other is a gill.`,cost:`Twice as many parts to moult out of.`,evidence:`Trilobite legs, preserved in fool’s gold, show a walking branch and a feathery gill.`,fx:{"gills*":1.5,"speed*":1.12,"growth*":.95}},{id:`graspers`,branch:`limbs`,kind:`regulatory`,name:`Grasping front limbs`,gene:`dachshund and Distal-less`,excludes:[`mandibles`],gain:`The first pair of legs folds forward into claws. You catch what you can reach.`,cost:`Two legs fewer for walking.`,closes:`Rules out chewing mandibles, the mouth of crabs and insects.`,evidence:`The great front limbs of Cambrian hunters probably became the fangs of spiders and scorpions.`,fx:{"reach+":.5,"bite+":18,"speed*":.95}},{id:`mandibles`,branch:`limbs`,kind:`regulatory`,name:`Chewing mandibles`,gene:`cap’n’collar`,excludes:[`graspers`],gain:`A pair of legs beside the mouth turns into crushing jaws. You can eat almost anything.`,cost:`You chew at close range instead of catching from afar.`,closes:`Rules out the claws of sea scorpions and spiders.`,becomes:`the crabs, shrimps, centipedes and insects: most animal species alive today`,evidence:`Insects, crabs and centipedes all chew with the same pair of limbs.`,fx:{"digest*":1.4,"bite+":10,"gape+":.1,"reach+":-.08}},{id:`legbases`,branch:`limbs`,kind:`regulatory`,name:`Spiny leg bases`,gene:`limb-base genes`,gain:`Leg bases grind food as you walk and pass it forward to the mouth.`,cost:`You have to keep walking to eat.`,evidence:`A horseshoe crab has no jaws. It chews with its legs.`,fx:{"digest*":1.35,"bite+":5,"burst*":.95}},{id:`flaps`,branch:`limbs`,kind:`regulatory`,name:`Swimming flaps`,gene:`body-wall outgrowth genes`,gain:`Overlapping flaps along both sides row you through open water.`,cost:`Thin flaps are easy to bite.`,evidence:`Anomalocaris swam this way and was the largest hunter of its time.`,fx:{"swim+":1,"speed*":1.25,"armour+":-.08,"upkeep*":1.05}},{id:`calcite`,branch:`armour`,kind:`regulatory`,name:`Mineral shell`,gene:`calcification proteins`,gain:`Calcite hardens the outer skin into real armour.`,cost:`Heavy, and every moult throws the mineral away.`,evidence:`Trilobites did this about 521 million years ago. It is why we find so many of them.`,fx:{"armour+":.36,"speed*":.86,"growth*":.9}},{id:`enroll`,branch:`armour`,kind:`regulatory`,name:`Roll into a ball`,gene:`joint and muscle genes`,needs:[`calcite`],gain:`Tuck in the soft belly and present nothing but shell.`,cost:`You cannot run while you are rolled up.`,evidence:`Many trilobite fossils are rolled up, exactly as a woodlouse does it.`,fx:{"armour+":.2,"burst*":.9}},{id:`spines`,branch:`armour`,kind:`regulatory`,name:`Long spines`,gene:`epidermal spine genes`,gain:`Whatever swallows you swallows needles.`,cost:`They catch the current and make you clumsy.`,evidence:`Trilobites with healed bite marks show how hard they were hunted.`,fx:{"sting+":18,"turn*":.92}},{id:`moult`,branch:`armour`,kind:`regulatory`,name:`Quick moult`,gene:`ecdysone receptor`,gain:`Shed and harden again in hours instead of days. You grow much faster.`,cost:`You are soft more often.`,evidence:`One hormone, ecdysone, runs the moult in every arthropod.`,fx:{"growth*":1.32,"armour+":-.08}},{id:`compound`,branch:`sense`,kind:`duplication`,name:`Compound eyes`,gene:`opsin`,gain:`Thousands of lenses, and nothing that moves escapes them.`,cost:`Large eyes need a large supply of energy.`,evidence:`Each eye of Anomalocaris had at least 16,000 lenses. Among living animals only insects such as dragonflies have more.`,fx:{"vision*":2.1,"upkeep*":1.08},legacy:{"vision*":1.06}},{id:`antennae`,branch:`sense`,kind:`duplication`,name:`Tasting feelers`,gene:`ionotropic receptors`,gain:`Long feelers taste the water and find food in the dark.`,cost:`They are the first thing to be bitten off.`,evidence:`A lobster flicks its feelers through the water the way you sniff.`,fx:{"sense*":1.75,"upkeep*":1.04}},{id:`headshield`,branch:`sense`,kind:`regulatory`,name:`Fused head`,gene:`Hox boundary shift`,gain:`The front segments fuse into one head that puts eyes, brain and mouth together.`,cost:`Fewer separate segments left to walk with.`,evidence:`How many segments an arthropod head contains was argued over for more than a century.`,fx:{"armour+":.1,"turn*":1.2,"speed*":.97}},{id:`plough`,branch:`body`,kind:`regulatory`,name:`Plough the mud`,gene:`behaviour genes`,gain:`Dig in and pull the seabed over you.`,cost:`Digging is slow work.`,evidence:`Fossil trackways called Cruziana show trilobites ploughing the sea floor for worms.`,fx:{"stealth+":.32,"speed*":.94}},{id:`giant`,branch:`body`,kind:`regulatory`,name:`Giant size`,gene:`growth hormone pathway`,gain:`Bigger than most of what hunts you.`,cost:`You need far more food, and longer to grow up.`,evidence:`Aegirocassis, a relative of Anomalocaris, reached two metres.`,fx:{"size*":1.32,"growth*":.88}},{id:`blueBlood`,branch:`body`,kind:`duplication`,name:`Copper blood`,gene:`haemocyanin`,gain:`Blue blood that carries oxygen even in cold, poor water.`,cost:`Less oxygen per drop than red blood.`,evidence:`Haemocyanin began as an enzyme that hardens cuticle. Horseshoe crabs still bleed blue.`,fx:{"gills*":1.3,"repair*":1.15,"upkeep*":1.04}},{id:`bookGills`,branch:`body`,kind:`regulatory`,name:`Gills like pages`,gene:`limb-to-gill switch (pdm)`,needs:[`biramous`],gain:`The hind limbs flatten into stacks of thin plates, under a cover that shields them.`,cost:`Those limbs no longer walk.`,evidence:`Horseshoe crabs still breathe with gills stacked like the pages of a book.`,fx:{"gills*":1.45,"speed*":.97}}]},uy={id:`tetrapod`,branches:[{id:`limbs`,name:`Limbs`},{id:`breath`,name:`Breathing`},{id:`head`,name:`Head and senses`},{id:`skin`,name:`Skin and water`}],nodes:[{id:`wrist`,branch:`limbs`,kind:`regulatory`,name:`A wrist`,gene:`hoxa13 and hoxd13`,gain:`Small bones let the end of the fin bend flat against the ground.`,cost:`A stiffer paddle in open water.`,evidence:`Tiktaalik had a wrist, inside a fin that still ended in fin rays. It could do a push-up.`,fx:{"support+":.18,"speed*":.96}},{id:`digits`,branch:`limbs`,kind:`loss`,name:`Fingers instead of fin rays`,gene:`actinodin lost, hoxa13 turned up`,needs:[`wrist`],excludes:[`eel`],gain:`Fin rays give way to jointed fingers that spread your weight on mud.`,cost:`You lose the sail of the fin and swim worse.`,evidence:`Zebrafish without hox13 genes lose their fin rays and grow extra bones instead. Acanthostega had eight fingers.`,fx:{"support+":.24,"speed*":.92}},{id:`hips`,branch:`limbs`,kind:`regulatory`,name:`Strong hips`,gene:`pelvis genes (Pitx1, Tbx4)`,gain:`A large pelvis lets the hind limbs push.`,cost:`More bone to carry through the water.`,evidence:`Tiktaalik’s pelvis was as wide as its shoulders. Four-wheel drive began in the water.`,fx:{"support+":.18,"burst*":1.15,"upkeep*":1.04}},{id:`eel`,branch:`limbs`,kind:`loss`,name:`Back to open water`,gene:`limb enhancer of Shh (ZRS)`,excludes:[`digits`],gain:`Limbs shrink back to paddles, and you are the fastest thing in the river.`,cost:`What does not carry weight cannot carry you.`,closes:`The shore is closed to you.`,becomes:`the lobe-finned hunters of Devonian rivers, whose last living cousins are coelacanths and lungfish`,evidence:`Qikiqtania, a close relative of Tiktaalik, went back to open water. Snakes later lost legs through the same switch.`,fx:{"speed*":1.4,"turn*":1.15,"support+":-.3}},{id:`finTail`,branch:`limbs`,kind:`regulatory`,name:`Keep the tail fin`,gene:`caudal-fin genes`,gain:`You stay a strong swimmer while the limbs change.`,cost:`It drags behind you on land.`,evidence:`Acanthostega and Ichthyostega had legs, and still had a finned tail.`,fx:{"speed*":1.22,"support+":-.06}},{id:`ribs`,branch:`breath`,kind:`regulatory`,name:`Broad ribs`,gene:`hox6 and Myf5`,gain:`Overlapping ribs stop your lungs from being crushed when you lie on land.`,cost:`The trunk no longer bends freely.`,evidence:`Stranded whales suffocate under their own weight. Ribs are how you avoid it.`,fx:{"support+":.18,"lungs+":.12,"turn*":.92}},{id:`throatPump`,branch:`breath`,kind:`regulatory`,name:`Throat pump`,gene:`hindbrain rhythm genes`,gain:`The floor of the mouth pumps air down into the lungs, breath after breath.`,cost:`You cannot breathe and swallow at the same time.`,evidence:`Watch a frog’s throat. It still breathes this way.`,fx:{"lungs+":.45,"bite+":-3,"upkeep*":1.03}},{id:`spiracles`,branch:`breath`,kind:`regulatory`,name:`Breathe through the top of the head`,gene:`first gill-pouch genes`,gain:`Two openings behind the eyes take in air while the rest of you stays under.`,cost:`Mud gets in.`,evidence:`That opening is still with you: it became the passage to your middle ear.`,fx:{"lungs+":.25,"stealth+":.18,"immunity+":-.03,"repair*":.96}},{id:`noGills`,branch:`breath`,kind:`loss`,name:`Lose the gills`,gene:`Gcm2 and gill-arch genes`,needs:[`throatPump`],gain:`Blood no longer leaks its oxygen back into stale water. All of it goes through the lungs.`,cost:`Stay under too long and you drown.`,closes:`There is no way back to breathing water.`,evidence:`Acanthostega had fingers and gills together: legs first, land later. In you the gill gene builds the parathyroid glands.`,fx:{"lungs+":.35,"speed*":1.05,"gills*":.35}},{id:`neck`,branch:`head`,kind:`loss`,name:`A neck`,gene:`gill-cover bone genes`,gain:`The bones that tied skull to shoulder are gone. You can look around and snap sideways.`,cost:`A neck can be broken.`,evidence:`Tiktaalik is the first fish known with a neck.`,fx:{"turn*":1.35,"reach+":.3,"armour+":-.05}},{id:`topEyes`,branch:`head`,kind:`regulatory`,name:`Eyes on top`,gene:`eye-field genes (Six3)`,gain:`Large eyes that look out over the surface, where you can see a hundred times further.`,cost:`You see less of what is below.`,evidence:`In this lineage eyes roughly tripled in size before legs appeared.`,fx:{"vision*":1.8,"sense*":.92,"upkeep*":1.04}},{id:`snout`,branch:`head`,kind:`regulatory`,name:`Long flat snout`,gene:`skull-growth genes (Bmp4)`,gain:`A long row of teeth that snaps shut like a trap.`,cost:`Too flat to suck prey in with water.`,evidence:`Crocodiles arrived at the same skull, for the same way of hunting.`,fx:{"bite+":16,"reach+":.15,"digest*":.94}},{id:`stapes`,branch:`head`,kind:`regulatory`,name:`A bone that hears`,gene:`hyoid arch genes (hoxa2)`,gain:`A bone that once held the jaw now carries vibrations to the ear.`,cost:`The jaw needs a new joint.`,evidence:`It is the stapes, the smallest bone in your body.`,fx:{"sense*":1.45,"bite+":-2}},{id:`keratin`,branch:`skin`,kind:`duplication`,name:`Horny skin`,gene:`keratin`,gain:`Layers of dead, keratin-filled cells slow water loss.`,cost:`Such skin does not breathe.`,evidence:`Hair, claws, feathers and calluses are the same family of proteins.`,fx:{"skin+":.36,"armour+":.06,"gills*":.88}},{id:`moistSkin`,branch:`skin`,kind:`regulatory`,name:`Skin that breathes`,gene:`mucus glands and capillaries`,gain:`Thin wet skin takes up oxygen in air and in water.`,cost:`It dries out quickly.`,evidence:`The largest family of salamanders has no lungs at all. Skin does the whole job.`,fx:{"gills*":1.25,"lungs+":.18,"skin+":-.12}},{id:`urea`,branch:`skin`,kind:`regulatory`,name:`Hold on to water`,gene:`urea cycle (cps1)`,gain:`Waste leaves as urea, which needs far less water than ammonia.`,cost:`Making urea burns ATP.`,evidence:`African lungfish switch to urea when their pond dries up.`,fx:{"skin+":.26,"upkeep*":1.05}}]},dy={id:`arachnid`,branches:[{id:`legs`,name:`Legs`},{id:`breath`,name:`Air and water`},{id:`hunt`,name:`Hunting`},{id:`life`,name:`Life on land`}],nodes:[{id:`stance`,branch:`legs`,kind:`regulatory`,name:`Hang between your legs`,gene:`leg-segment genes (Notch)`,gain:`Knees up, belly low. The legs carry you like a bridge.`,cost:`You walk well and swim badly.`,evidence:`Every land arthropod with long legs stands this way. It is hard to tip over.`,fx:{"support+":.4,"speed*":.94}},{id:`hydraulic`,branch:`legs`,kind:`regulatory`,name:`Hydraulic sprint`,gene:`blood-pressure genes`,gain:`Blood pressure snaps the legs straight. A short, explosive dash.`,cost:`Sprinting starves the legs of blood, so you tire fast.`,evidence:`Spiders have no muscle to straighten two of their leg joints. They pump them open.`,fx:{"burst*":1.4,"storage*":.92}},{id:`claws`,branch:`legs`,kind:`regulatory`,name:`Gripping feet`,gene:`foot genes (Distal-less)`,gain:`Small claws grip mud, bark and stone.`,cost:`They wear down and slip on wet rock.`,evidence:`The feet of trigonotarbids in the Rhynie chert look much like a spider’s.`,fx:{"speed*":1.2,"support+":.08,"burst*":.96}},{id:`sealedLungs`,branch:`breath`,kind:`regulatory`,name:`Sealed book lungs`,gene:`limb-to-lung switch (pdm)`,gain:`Lung pages sit in a pocket with one small opening. Air comes in, water stays in.`,cost:`Useless under water.`,closes:`There is no way back to breathing water.`,evidence:`Chert from Rhynie in Scotland, about 410 million years old, preserves book lungs down to single pages.`,fx:{"lungs+":.6,"skin+":.16,"gills*":.4}},{id:`tubes`,branch:`breath`,kind:`regulatory`,name:`Air tubes`,gene:`trachealess`,gain:`Fine tubes carry air straight to the muscles.`,cost:`Every tube is also a leak for water.`,evidence:`Tracheae evolved several times: in insects, in centipedes and in small spiders.`,fx:{"lungs+":.35,"burst*":1.15,"skin+":-.06}},{id:`wax`,branch:`breath`,kind:`duplication`,name:`Thick wax`,gene:`wax synthesis (elongase)`,gain:`Several layers of wax. You can stay out all day.`,cost:`Costly fat on the outside.`,evidence:`Desert scorpions lose less water than almost any other animal of their size.`,fx:{"skin+":.4,"growth*":.95}},{id:`dryWaste`,branch:`breath`,kind:`regulatory`,name:`Dry waste`,gene:`guanine synthesis`,gain:`Waste leaves as crystals, almost without water.`,cost:`Crystals cost more energy to make than urea.`,evidence:`The white mark of a garden spider is stored guanine, its own waste.`,fx:{"skin+":.26,"upkeep*":1.05}},{id:`hairs`,branch:`hunt`,kind:`regulatory`,name:`Hairs that hear`,gene:`mechanoreceptor (nompC)`,gain:`Hairs so fine that they move with a breath of air.`,cost:`They break, and grow back only when you moult.`,evidence:`A hunting spider can snatch a fly from the air by feeling its wingbeat.`,fx:{"sense*":1.9,"upkeep*":1.03}},{id:`soup`,branch:`hunt`,kind:`duplication`,name:`Digest it outside`,gene:`digestive enzymes (astacins)`,gain:`Pour enzymes over the prey and drink the result. Size no longer matters.`,cost:`A long meal in the open.`,evidence:`Spiders and scorpions can only take in liquid food.`,fx:{"digest*":1.35,"gape+":.3,"stealth+":-.05}},{id:`fangs`,branch:`hunt`,kind:`regulatory`,name:`Folding fangs`,gene:`chelicera genes (dachshund)`,gain:`The front claws become fangs that fold like a pocket knife.`,cost:`They only work at arm’s length.`,evidence:`Trigonotarbids already had fangs, but no silk and no venom.`,fx:{"bite+":22,"reach+":-.05}},{id:`stinger`,branch:`hunt`,kind:`duplication`,name:`Sting in the tail`,gene:`toxin gene family`,excludes:[`silk`],gain:`A narrow tail with a bulb of venom, held over your back.`,cost:`You wait a week for a refill.`,closes:`Rules out silk.`,evidence:`Scorpions are among the oldest land hunters. Their shape has hardly changed.`,fx:{"sting+":26,"bite+":8,"upkeep*":1.05}},{id:`silk`,branch:`hunt`,kind:`duplication`,name:`Silk`,gene:`spidroin`,excludes:[`stinger`],gain:`Protein thread for lining burrows and for trip lines that tell you something is coming.`,cost:`Every thread is protein you do not keep.`,closes:`Rules out the scorpion’s tail.`,evidence:`Silk spigots about 385 million years old were found in New York. The first silk was not for webs.`,fx:{"sense*":1.3,"stealth+":.22,"growth*":.95}},{id:`packets`,branch:`life`,kind:`regulatory`,name:`Sperm packets`,gene:`courtship behaviour`,gain:`A sealed packet left on the ground. You no longer need water to breed.`,cost:`You must dance your partner over it.`,evidence:`Scorpions still take each other by the claws and dance until the packet is found.`,fx:{"growth*":1.18,"stealth+":-.05}},{id:`brood`,branch:`life`,kind:`regulatory`,name:`Carry the young`,gene:`brood-care behaviour`,gain:`Young hatch inside you or ride on your back.`,cost:`Fewer young, and they weigh you down.`,evidence:`Scorpions give birth to live young that ride on the mother until their first moult.`,fx:{"repair*":1.2,"growth*":1.1,"mutation*":.88}},{id:`tough`,branch:`life`,kind:`regulatory`,name:`Hardened back`,gene:`cuticle-hardening genes (laccase)`,gain:`Plates across the back that jaws slip off.`,cost:`Heavier to lift.`,evidence:`Trigonotarbids carried plated armour on their backs. It did not save them: they died out in the Permian.`,fx:{"armour+":.32,"speed*":.93}},{id:`big`,branch:`life`,kind:`regulatory`,name:`Grow large on land`,gene:`growth hormone pathway`,gain:`Hardly anything on land is your size.`,cost:`Air does not carry you. Weight grows faster than legs do.`,evidence:`A scorpion from Scottish rocks 340 million years old was about 70 centimetres long.`,fx:{"size*":1.3,"support+":-.15,"growth*":.9}}]},fy={id:`archaeon`,branches:[{id:`shape`,name:`Shape`},{id:`food`,name:`Food and partners`},{id:`oxygen`,name:`Oxygen`},{id:`genome`,name:`Genome`}],nodes:[{id:`actin`,branch:`shape`,kind:`duplication`,name:`True actin`,gene:`actin and profilin`,gain:`Filaments that grow on command and push the membrane outward.`,cost:`Actin turns over constantly and burns ATP.`,evidence:`Profilin from Asgard archaea can control actin taken from a rabbit.`,fx:{"speed*":1.2,"turn*":1.15,"upkeep*":1.06}},{id:`arms`,branch:`shape`,kind:`regulatory`,name:`Long arms`,gene:`actin regulators (gelsolin-like)`,needs:[`actin`],excludes:[`coat`],gain:`Branching arms reach around other cells. More surface, more food.`,cost:`More surface for viruses to land on.`,evidence:`The first Asgard archaeon grown in a lab has long branching arms. It took twelve years to culture.`,fx:{"reach+":.6,"uptake*":1.15,"immunity+":-.06,"upkeep*":1.05}},{id:`escrt`,branch:`shape`,kind:`duplication`,name:`Membrane scissors`,gene:`ESCRT-III and Vps4`,needs:[`actin`],excludes:[`breathe`],gain:`Pinches off pieces of membrane. You can close a pocket around something.`,cost:`Cutting your own membrane is risky and slows division.`,evidence:`The same proteins pinch archaeal cells in two, and seal wounds in yours.`,fx:{"gape+":.25,"repair*":1.25,"growth*":.95},legacy:{"repair*":1.08}},{id:`coat`,branch:`shape`,kind:`regulatory`,name:`Rigid coat`,gene:`S-layer protein`,excludes:[`arms`],gain:`A stiff protein shell. Few viruses get through it, and few enemies either.`,cost:`You keep the shape you have.`,closes:`A stiff coat can never wrap around another cell.`,becomes:`the archaea of hot springs, salt lakes and cattle stomachs`,evidence:`Nearly every archaeon ever cultured wears an S-layer.`,fx:{"armour+":.32,"immunity+":.2,"reach+":-.1}},{id:`tubulin`,branch:`shape`,kind:`duplication`,name:`Tubulin tracks`,gene:`tubulin`,needs:[`actin`],gain:`Stiff tubes carry cargo across the cell, so it can grow much larger.`,cost:`A larger cell needs more food before it can divide.`,evidence:`A tubulin gene from an Asgard archaeon still assembles into tubes in the lab.`,fx:{"size*":1.2,"speed*":1.1,"upkeep*":1.05}},{id:`syntrophy`,branch:`food`,kind:`regulatory`,name:`Hydrogen partnership`,gene:`formate dehydrogenase and hydrogenase`,gain:`Neighbours take away your waste hydrogen, which lets you squeeze more out of every meal.`,cost:`You are tied to your partners and range less widely.`,evidence:`Cultured Asgard archaea only grow beside partners that use up their hydrogen.`,fx:{"yield*":1.35,"speed*":.94}},{id:`peptides`,branch:`food`,kind:`duplication`,name:`Amino-acid diet`,gene:`peptidases and transporters`,gain:`Breaks down stray protein and keeps more of the pieces.`,cost:`More pumps in the membrane to maintain.`,evidence:`The cultured Asgard archaeon MK-D1 lives by degrading amino acids.`,fx:{"digest*":1.35,"upkeep*":1.05}},{id:`sugars`,branch:`food`,kind:`transfer`,name:`Borrowed sugar pathway`,gene:`glycolysis enzymes from bacteria`,gain:`Genes picked up from bacteria let you burn and store sugar.`,cost:`Fermentation leaves acid behind.`,evidence:`Most metabolic genes in complex cells today look bacterial rather than archaeal.`,fx:{"yield*":1.15,"storage*":1.35,"repair*":.92}},{id:`slow`,branch:`food`,kind:`regulatory`,name:`Live slowly`,gene:`growth regulators`,gain:`Everything idles. You starve far more slowly.`,cost:`You also grow far more slowly.`,evidence:`Cultured Asgard cells need two to three weeks to divide once.`,fx:{"upkeep*":.62,"growth*":.78}},{id:`sod`,branch:`oxygen`,kind:`transfer`,name:`Radical catcher`,gene:`superoxide dismutase (sodA)`,gain:`Disarms superoxide, the first poison that oxygen makes inside a cell.`,cost:`It turns the poison into peroxide, which still has to go somewhere.`,evidence:`Almost everything that meets oxygen carries one of these enzymes.`,fx:{"oxygen+":.26,"upkeep*":1.04}},{id:`catalase`,branch:`oxygen`,kind:`transfer`,name:`Peroxide breaker`,gene:`catalase (katE)`,needs:[`sod`],gain:`Splits peroxide into water and oxygen. You can survive midday in the mat.`,cost:`One more iron-rich enzyme to build.`,evidence:`Peroxide foams on a cut because of the catalase in your blood.`,fx:{"oxygen+":.36,"upkeep*":1.05},legacy:{"repair*":1.05}},{id:`aerophobe`,branch:`oxygen`,kind:`duplication`,name:`Oxygen sensor`,gene:`sensor globin (hemAT)`,gain:`Feels oxygen from a distance and turns away sooner.`,cost:`You are easily scared away from good food.`,evidence:`Archaea in salt lakes steer with a globin, a cousin of the haemoglobin in your blood.`,fx:{"sense*":1.6,"turn*":1.15,"uptake*":.96}},{id:`breathe`,branch:`oxygen`,kind:`transfer`,name:`Breathe it yourself`,gene:`cytochrome c oxidase`,needs:[`catalase`],excludes:[`escrt`],gain:`A respiratory chain borrowed from bacteria. The poison becomes your fuel.`,cost:`The chain fills your membrane and needs copper and iron.`,closes:`With oxygen solved, nothing pushes you to take in a partner.`,becomes:`the salt-loving archaea that turn salt lakes pink`,evidence:`Haloarchaea acquired around a thousand bacterial genes and learned to breathe oxygen.`,fx:{"oxygen+":.5,"yield*":1.7,"upkeep*":1.14}},{id:`histones`,branch:`genome`,kind:`duplication`,name:`DNA on spools`,gene:`histone (hmfB)`,gain:`Wrapping DNA on spools makes room for a larger genome.`,cost:`Wrapped DNA is slower to read.`,evidence:`Archaeal histones wind DNA into almost the same coil as yours.`,fx:{"mutation*":1.2,"size*":1.08,"growth*":.95},legacy:{"mutation*":1.05}},{id:`hoard`,branch:`genome`,kind:`transfer`,name:`Gene hoarding`,gene:`integrated foreign genes`,gain:`Keeps DNA from dead neighbours. More raw material for change.`,cost:`A bigger genome takes longer to copy.`,evidence:`Asgard genomes hold many genes that were thought to exist only in complex cells.`,fx:{"mutation*":1.4,"growth*":.93}},{id:`antiviral`,branch:`genome`,kind:`transfer`,name:`Virus cutters`,gene:`viperin and argonaute`,gain:`Two proteins that shred viral messages.`,cost:`Always on guard, always paying for it.`,evidence:`Both proteins defend human cells today. Their Asgard versions still work against viruses.`,fx:{"immunity+":.42,"upkeep*":1.05},legacy:{"immunity+":.06}}]},py={id:`cyano`,branches:[{id:`light`,name:`Light`},{id:`shape`,name:`Shape`},{id:`guard`,name:`Protection`},{id:`genome`,name:`Genome and trade`}],nodes:[{id:`antenna`,branch:`light`,kind:`duplication`,name:`Light antenna`,gene:`phycocyanin (cpcBA)`,gain:`Blue antenna proteins catch the colours that chlorophyll misses.`,cost:`Antennas can take up half of your soluble protein.`,evidence:`These proteins give cyanobacteria the blue in blue-green.`,fx:{"light*":1.5,"growth*":.93}},{id:`carboxysome`,branch:`light`,kind:`transfer`,name:`Carbon dioxide trap`,gene:`carboxysome shell (ccmK)`,gain:`A protein shell keeps carbon dioxide in and oxygen out. Growth speeds up.`,cost:`Pumping bicarbonate into the shell costs energy.`,evidence:`Rubisco, the enzyme that fixes carbon, still confuses oxygen with carbon dioxide.`,fx:{"growth*":1.32,"upkeep*":1.07}},{id:`clock`,branch:`light`,kind:`duplication`,name:`Body clock`,gene:`kaiABC`,gain:`You prepare for dusk before it comes, store sugar for the night, and divide on time.`,cost:`A clock set to the wrong day length is worse than none.`,evidence:`Three clock proteins in a test tube keep daily time with no cell around them.`,fx:{"storage*":1.45,"upkeep*":.93,"turn*":.94}},{id:`lens`,branch:`light`,kind:`regulatory`,name:`Steer by light`,gene:`photoreceptor and pili (pixJ)`,gain:`Your round body focuses light on its far side, and pili pull you towards it.`,cost:`Pili and sensors must be kept up.`,evidence:`Synechocystis cells work as microscopic lenses to find the sun.`,fx:{"speed*":1.5,"sense*":1.3,"upkeep*":1.05}},{id:`filament`,branch:`shape`,kind:`regulatory`,name:`Stay in chains`,gene:`septal junction protein (sepJ)`,excludes:[`tiny`,`survive`],gain:`Daughter cells stay joined in a long thread that few hunters can swallow.`,cost:`A chain turns slowly.`,closes:`A chain is too long to be swallowed whole, so it cannot become a chloroplast.`,becomes:`the thread-forming cyanobacteria that still slick ponds and build stromatolites`,evidence:`Fossil threads much like living Oscillatoria are common in rocks of this age.`,fx:{"armour+":.35,"speed*":.85,"turn*":.8}},{id:`tiny`,branch:`shape`,kind:`loss`,name:`Streamlined genome`,gene:`many genes at once`,excludes:[`filament`],gain:`Drops every gene it can do without. Small, cheap, and good at catching scarce nutrients.`,cost:`Fewer genes to work with later, and weaker defences.`,evidence:`Prochlorococcus, the most abundant photosynthetic cell on Earth, gets by with about 2,000 genes.`,fx:{"size*":.82,"affinity*":1.6,"upkeep*":.78,"mutation*":.8,"immunity+":-.08}},{id:`vesicles`,branch:`shape`,kind:`transfer`,name:`Gas vesicles`,gene:`gas vesicle protein (gvpA)`,gain:`Hollow protein tubes let you float up to the light.`,cost:`They take up space and collapse under pressure.`,evidence:`On calm days whole blooms rise to the surface of lakes this way.`,fx:{"speed*":1.18,"light*":1.15,"armour+":-.05}},{id:`sunscreen`,branch:`guard`,kind:`duplication`,name:`Sunscreen`,gene:`scytonemin synthesis (scy)`,gain:`A brown pigment in the sheath stops most ultraviolet light.`,cost:`It shades you as well.`,evidence:`There is no ozone layer yet. Scytonemin still protects crusts in deserts today.`,fx:{"shade+":.5,"light*":.93}},{id:`carotenoids`,branch:`guard`,kind:`duplication`,name:`Orange pigments`,gene:`carotenoid synthesis (crt)`,gain:`Carotenoids soak up radicals before they do damage.`,cost:`More pigment to make.`,evidence:`The same pigments protect leaves, and colour carrots and autumn.`,fx:{"shade+":.2,"oxygen+":.3,"upkeep*":1.04}},{id:`slime`,branch:`guard`,kind:`transfer`,name:`Slime sheath`,gene:`polysaccharide export (wza)`,gain:`A coat of slime shields you and glues you to your neighbours.`,cost:`It slows you down.`,evidence:`Slime trapping sediment layer by layer built stromatolites, the oldest fossils you can see with the naked eye.`,fx:{"armour+":.22,"shade+":.1,"speed*":.88}},{id:`toxin`,branch:`guard`,kind:`transfer`,name:`Poison`,gene:`microcystin synthetase (mcyE)`,excludes:[`survive`],gain:`Whatever swallows you regrets it.`,cost:`The enzyme that makes it is enormous.`,closes:`Nothing swallows you any more. That includes the host you would need to become a chloroplast.`,becomes:`the toxic blooms that close bathing lakes in summer`,evidence:`The genes for microcystin are older than the animals it poisons today.`,fx:{"sting+":18,"upkeep*":1.1}},{id:`nitrogen`,branch:`genome`,kind:`transfer`,name:`Fix nitrogen`,gene:`nitrogenase (nifHDK)`,gain:`Makes fertiliser out of thin air. More building blocks from every catch.`,cost:`Sixteen ATP for every molecule, and oxygen ruins the enzyme.`,evidence:`No plant or animal can do this. All of them depend on microbes that can.`,fx:{"digest*":1.45,"upkeep*":1.12,"oxygen+":-.08}},{id:`copies`,branch:`genome`,kind:`genome`,name:`Many genome copies`,gene:`whole chromosome`,gain:`Damage in one copy is repaired from another.`,cost:`Every copy has to be copied.`,evidence:`A single Synechocystis cell carries ten or more copies of its chromosome.`,fx:{"repair*":1.6,"shade+":.1,"growth*":.94}},{id:`leaky`,branch:`genome`,kind:`point`,name:`Leaky sugar pump`,gene:`sugar-phosphate exporter`,gain:`Surplus sugar leaks out. A host that keeps you alive gets paid.`,cost:`You lose part of what you make.`,evidence:`Reef corals live mostly on sugar leaked by the algae in their skin.`,fx:{"storage*":.9,"light*":.94,"stealth+":.1}},{id:`survive`,branch:`genome`,kind:`regulatory`,name:`Survive being swallowed`,gene:`outer-membrane proteins`,excludes:[`toxin`,`filament`],gain:`Your outer membrane resists digestive enzymes.`,cost:`A tougher membrane slows growth.`,evidence:`It happened again: an amoeba called Paulinella turned a swallowed cyanobacterium into its own chloroplast about 100 million years ago.`,fx:{"armour+":.18,"immunity+":.1,"growth*":.95}}]},my={id:`fish`,branches:[{id:`frame`,name:`Skeleton and blood`},{id:`fins`,name:`Fins and speed`},{id:`breath`,name:`Breathing`},{id:`hunt`,name:`Hunting`}],nodes:[{id:`innerBone`,branch:`frame`,kind:`regulatory`,name:`Bone on the inside`,gene:`Runx2 and osterix`,excludes:[`cartilage`],gain:`Bone replaces cartilage deep in the body. A frame that can bear weight.`,cost:`Heavier than cartilage, and slower to grow.`,closes:`Rules out the light skeleton of sharks.`,evidence:`Minjinia, an armoured fish 410 million years old, shows that inner bone came before sharks lost it.`,fx:{"support+":.3,"armour+":.08,"speed*":.96}},{id:`cartilage`,branch:`frame`,kind:`loss`,name:`Lose the bone`,gene:`SCPP bone genes`,excludes:[`innerBone`],gain:`A skeleton of light, springy cartilage. Faster, cheaper and more agile.`,cost:`Softer, and it will never carry you on land.`,closes:`Rules out legs.`,evidence:`Sharks descend from fish with bone. The gene family that builds it is missing from their genomes.`,fx:{"speed*":1.2,"turn*":1.12,"upkeep*":.88,"armour+":-.1}},{id:`denticles`,branch:`frame`,kind:`regulatory`,name:`Skin of tiny teeth`,gene:`tooth genes in the skin (shh)`,gain:`Ridged scales smooth the water flowing past.`,cost:`They are replaced all your life.`,evidence:`Shark skin feels like sandpaper from tail to head and smooth the other way.`,fx:{"speed*":1.13,"armour+":.08,"growth*":.96}},{id:`plates`,branch:`frame`,kind:`regulatory`,name:`Armoured head`,gene:`dermal bone genes`,gain:`Thick plates over head and shoulders.`,cost:`You steer like a barrel.`,evidence:`Dunkleosteus wore plates up to five centimetres thick. All armoured fish were gone by 359 million years ago.`,fx:{"armour+":.36,"speed*":.86,"turn*":.92}},{id:`antibodies`,branch:`frame`,kind:`transfer`,name:`Adaptive immunity`,gene:`RAG1 and RAG2`,gain:`Shuffles gene pieces into millions of antibodies. You heal faster and resist disease.`,cost:`Sometimes it attacks you.`,evidence:`The enzyme that does the shuffling was once a jumping gene.`,fx:{"immunity+":.5,"repair*":1.5,"upkeep*":1.06},legacy:{"repair*":1.08}},{id:`rayFins`,branch:`fins`,kind:`regulatory`,name:`Fins on fine rays`,gene:`actinodin and hoxa13`,excludes:[`lobeFins`],gain:`Thin fins that fan out, fold away and flick. You can hover, brake and turn on the spot.`,cost:`Nothing in them could ever hold you up.`,closes:`Rules out arms and legs.`,evidence:`About half of all vertebrate species are ray-finned fish.`,fx:{"turn*":1.45,"speed*":1.1,"support+":-.2}},{id:`lobeFins`,branch:`fins`,kind:`regulatory`,name:`Fleshy fins with bones`,gene:`hoxa and hoxd enhancers`,needs:[`innerBone`],excludes:[`rayFins`],gain:`Fins with bones and muscle inside. You can push off the bottom through weeds and shallows.`,cost:`Slower in open water.`,closes:`Rules out the light fins of most living fish.`,evidence:`One bone, then two, then many: the fin of Eusthenopteron follows the plan of your arm.`,fx:{"support+":.35,"burst*":1.2,"speed*":.95}},{id:`crescent`,branch:`fins`,kind:`regulatory`,name:`Crescent tail`,gene:`caudal-fin genes`,gain:`A tall, narrow tail for long chases.`,cost:`It is a poor rudder.`,evidence:`Fast swimmers from sharks to tuna to ichthyosaurs all arrived at this tail.`,fx:{"speed*":1.25,"turn*":.9}},{id:`myelin`,branch:`fins`,kind:`transfer`,name:`Insulated nerves`,gene:`RetroMyelin (from a virus)`,gain:`Fatty wrapping makes nerves carry signals many times faster.`,cost:`Wrapping takes a lot of fat.`,evidence:`Making myelin needs a scrap of ancient virus in the genome. Jawless lampreys have no myelin.`,fx:{"burst*":1.25,"turn*":1.2,"upkeep*":1.05},legacy:{"burst*":1.05}},{id:`airSac`,branch:`breath`,kind:`regulatory`,name:`Gulp air`,gene:`Nkx2-1 and Wnt2b`,gain:`A pouch off the throat holds swallowed air. Bad water no longer kills you.`,cost:`You have to surface, and hunters know it.`,evidence:`Bichirs, gars and lungfish still rise to gulp air.`,fx:{"lungs+":.6,"stealth+":-.05}},{id:`lungs`,branch:`breath`,kind:`duplication`,name:`Real lungs`,gene:`surfactant protein (sftpc)`,needs:[`airSac`],excludes:[`swimBladder`],gain:`The pouch divides, folds and stops sticking shut.`,cost:`Less blood flows to the gills.`,closes:`Rules out turning the pouch into a float.`,evidence:`Lungs came first. Most fish later turned theirs into a swim bladder, not the other way round.`,fx:{"lungs+":.6,"gills*":.88}},{id:`swimBladder`,branch:`breath`,kind:`regulatory`,name:`The air sac becomes a float`,gene:`tbx4 enhancer loss`,needs:[`airSac`],excludes:[`lungs`],gain:`A gas-filled float cancels your weight. You hang in the water without effort.`,cost:`It no longer breathes.`,closes:`Without lungs the shore is out of reach.`,evidence:`Most bony fish have one. Darwin noticed that it matches our lungs.`,fx:{"upkeep*":.84,"speed*":1.1,"lungs+":-.5}},{id:`bigGills`,branch:`breath`,kind:`regulatory`,name:`Deeper gills`,gene:`gill-growth genes (fgf10)`,gain:`More surface for oxygen to cross.`,cost:`More surface for salt and parasites too.`,evidence:`The gills of a tuna have about as much surface as your lungs do for its weight.`,fx:{"gills*":1.4,"immunity+":-.05,"upkeep*":1.03}},{id:`toothRows`,branch:`hunt`,kind:`regulatory`,name:`Teeth without end`,gene:`dental stem cells (sox2)`,gain:`Rows of teeth move forward like a conveyor belt. Your bite never goes blunt.`,cost:`You build teeth all your life.`,evidence:`A shark can go through tens of thousands of teeth.`,fx:{"bite+":22,"upkeep*":1.04}},{id:`electro`,branch:`hunt`,kind:`duplication`,name:`Feel electric fields`,gene:`calcium channel (Cav1.3)`,gain:`Jelly-filled pores sense the nerves of hidden prey.`,cost:`It only works up close, and it never switches off.`,evidence:`Sharks can sense fields of a few billionths of a volt per centimetre.`,fx:{"sense*":1.75,"upkeep*":1.04}},{id:`suction`,branch:`hunt`,kind:`regulatory`,name:`Fast-opening jaw`,gene:`jaw-joint genes (nkx3.2)`,gain:`The mouth opens so fast that water pulls the prey in.`,cost:`A jaw built for speed bites less hard.`,evidence:`Dunkleosteus could open its mouth in about a fiftieth of a second.`,fx:{"reach+":.35,"gape+":.15,"bite+":-4}}]},hy={id:`scorpion`,branches:[{id:`claws`,name:`Claws and sting`},{id:`legs`,name:`Legs and senses`},{id:`breath`,name:`Breathing`},{id:`shell`,name:`Shell and size`}],nodes:[{id:`pincers`,branch:`claws`,kind:`regulatory`,name:`Long pincers`,gene:`limb-length genes (dachshund)`,excludes:[`walkers`],gain:`Toothed claws half as long as your body.`,cost:`Too long to walk with. You live by swimming.`,closes:`Rules out a life on legs.`,becomes:`the giant sea scorpions, the largest arthropods that ever lived, gone before the Permian`,evidence:`One claw of Jaekelopterus measures 46 centimetres. Its owner was about two and a half metres long.`,fx:{"reach+":.65,"bite+":24,"turn*":.92}},{id:`spinyArms`,branch:`claws`,kind:`regulatory`,name:`Basket of spines`,gene:`limb-spine genes`,gain:`Spined front legs close around prey like a cage.`,cost:`Spines snag in weeds.`,evidence:`Mixopterus carried its front legs like a folded basket.`,fx:{"reach+":.25,"digest*":1.2,"speed*":.96}},{id:`telson`,branch:`claws`,kind:`regulatory`,name:`Tail spike`,gene:`tail-spine genes`,gain:`A saw-edged spike to swing at whatever grabs you.`,cost:`A spiked tail steers less well.`,evidence:`Slimonia had a flat, serrated tail that may have been used to strike.`,fx:{"sting+":22,"turn*":.94}},{id:`venom`,branch:`claws`,kind:`loss`,name:`Venom`,gene:`defensin`,needs:[`telson`],gain:`An immune protein loses a loop and becomes a nerve poison.`,cost:`Refilling the gland costs days of food.`,evidence:`In the lab, deleting one small loop turns a harmless defensin into a scorpion toxin.`,fx:{"sting+":14,"bite+":12,"upkeep*":1.07}},{id:`paddles`,branch:`legs`,kind:`regulatory`,name:`Swimming paddles`,gene:`last-leg genes`,gain:`The last legs flatten into oars.`,cost:`Two legs fewer on the ground.`,evidence:`Eurypterus rowed with paddles. It is the state fossil of New York.`,fx:{"swim+":1,"speed*":1.4,"support+":-.05}},{id:`walkers`,branch:`legs`,kind:`regulatory`,name:`Stout walking legs`,gene:`leg-joint genes (Notch)`,excludes:[`pincers`],gain:`Thick, jointed legs that can lift you out of the water.`,cost:`Heavier and slower to swim with.`,closes:`Rules out the long claws of the open-water giants.`,evidence:`A trackway in Scotland shows a sea scorpion 1.6 metres long dragging itself across wet sand.`,fx:{"support+":.42,"speed*":.95}},{id:`slits`,branch:`legs`,kind:`regulatory`,name:`Strain gauges`,gene:`mechanoreceptor (nompC)`,gain:`Slits in the legs feel the ground shiver under a footstep.`,cost:`Your own steps are noise.`,evidence:`Spiders and scorpions still find prey through slits in their legs.`,fx:{"sense*":1.7,"upkeep*":1.03}},{id:`sharpEyes`,branch:`legs`,kind:`regulatory`,name:`Sharper eyes`,gene:`lens-number genes`,gain:`More lenses, looking forward together.`,cost:`More brain to read them with.`,evidence:`The eyes of the giant Jaekelopterus were as sharp as those of hunting insects today.`,fx:{"vision*":1.6,"upkeep*":1.06}},{id:`gillTracts`,branch:`breath`,kind:`regulatory`,name:`Spongy gill patches`,gene:`gill-surface genes`,gain:`A second breathing surface on the roof of the gill chamber.`,cost:`More delicate skin to keep clean.`,evidence:`Sea scorpion fossils show these patches. They may have worked in damp air.`,fx:{"gills*":1.35,"lungs+":.2,"immunity+":-.03,"upkeep*":1.03}},{id:`bookLungs`,branch:`breath`,kind:`regulatory`,name:`Gills folded into lungs`,gene:`limb-to-lung switch (pdm, apterous)`,needs:[`gillTracts`],gain:`Small pillars hold the gill plates apart, so they no longer stick together in air.`,cost:`Less surface left for breathing water.`,evidence:`A sea scorpion 340 million years old was found with its gill plates propped open like this.`,fx:{"lungs+":.7,"gills*":.75}},{id:`chamber`,branch:`breath`,kind:`regulatory`,name:`Sealed gill chamber`,gene:`body-plate fusion genes`,gain:`Plates close over the gills and keep them wet.`,cost:`Less fresh water gets in.`,evidence:`Woodlice breathe on land today with gills kept in damp chambers.`,fx:{"skin+":.3,"lungs+":.1,"gills*":.92}},{id:`waxy`,branch:`shell`,kind:`duplication`,name:`Waxy shell`,gene:`wax synthesis (elongase)`,gain:`A film of wax keeps water in.`,cost:`Wax is pure stored energy, spread on the outside.`,evidence:`Rub the wax off an insect with fine dust and it dries out within hours.`,fx:{"skin+":.42,"growth*":.95}},{id:`colossus`,branch:`shell`,kind:`regulatory`,name:`Colossal size`,gene:`growth hormone pathway`,excludes:[`compact`],gain:`Few things on the reef can still bite you.`,cost:`Enormous appetite, and too heavy without water to hold you up.`,evidence:`Sea scorpions grew longer than a person before large jawed fish took over.`,fx:{"size*":1.38,"support+":-.2,"growth*":.88}},{id:`compact`,branch:`shell`,kind:`regulatory`,name:`Smaller body`,gene:`growth hormone pathway`,excludes:[`colossus`],gain:`Half the length, an eighth of the weight. Legs and gills keep up easily.`,cost:`More things can swallow you.`,evidence:`The first arthropods on land were small enough to sit on your fingertip.`,fx:{"size*":.76,"support+":.2,"growth*":1.2,"upkeep*":.95}},{id:`mottled`,branch:`shell`,kind:`regulatory`,name:`Mottled shell`,gene:`cuticle pigment genes (ebony, yellow)`,gain:`You look like the reef.`,cost:`It only works while you hold still.`,evidence:`Young shore crabs still grow up in the colours of the seabed around them.`,fx:{"stealth+":.32,"burst*":.95}},{id:`thick`,branch:`shell`,kind:`regulatory`,name:`Thicker shell`,gene:`cuticle-hardening genes (laccase)`,gain:`Armour that holds against a fish’s bite.`,cost:`More weight, and harder to climb out of.`,evidence:`Arthropods harden their cuticle with the same chemistry that tans leather.`,fx:{"armour+":.28,"speed*":.92,"growth*":.95}}]},gy={luca:[{id:`gyrase`,kind:`duplication`,name:`Overwound DNA`,gene:`reverse gyrase (rgy)`,gain:`Coils your DNA tighter, so that heat cannot pull the strands apart.`,cost:`The extra turns make every copy slower.`,evidence:`Reverse gyrase is found in practically every microbe that lives above 80 °C, and in almost nothing else.`,fx:{"heat+":14,"growth*":.95}},{id:`sulfur`,kind:`transfer`,name:`Breathe sulphur`,gene:`polysulphide reductase (psrA)`,gain:`Hydrogen plus sulphur releases far more energy than hydrogen alone.`,cost:`One more enzyme to build, and the waste is toxic hydrogen sulphide.`,evidence:`Many microbes of black smokers live on hydrogen and sulphur, and smell of rotten eggs.`,fx:{"yield*":1.24,"upkeep*":1.07}},{id:`clasps`,kind:`point`,name:`Proteins with clasps`,gene:`thousands of surface amino acids`,gain:`Opposite charges clasp your proteins shut, and boiling water leaves them alone.`,cost:`In cooler water they are stiff and slow.`,evidence:`Enzymes of heat-loving microbes carry more of these salt bridges. The record holder grows at 122 °C.`,fx:{"heat+":12,"repair*":1.15,"speed*":.94}},{id:`lamp`,kind:`duplication`,name:`Catch the glow`,gene:`bacteriochlorophyll synthase`,gain:`A pigment for light too red to see, even the faint glow of the vent.`,cost:`Dim light pays badly, and pigments are expensive.`,evidence:`A green sulphur bacterium lives off the glow of a black smoker, 2,400 metres below the last sunlight.`,fx:{"light+":.5,"upkeep*":1.05}}],archaeon:[{id:`dormant`,kind:`regulatory`,name:`Divide once a century`,gene:`toxin and antitoxin pairs`,gain:`You shut down almost everything and wait.`,cost:`Growth nearly stops.`,evidence:`Cells deep under the sea floor get so little energy that they may divide only once in centuries.`,fx:{"upkeep*":.7,"storage*":1.2,"growth*":.88}},{id:`saltIn`,kind:`point`,name:`Salt inside and out`,gene:`acidic surfaces on every protein`,gain:`Your proteins work in brine. Nobody follows you there.`,cost:`In ordinary sea water they fall apart.`,evidence:`Halobacterium keeps its inside as salty as the Dead Sea, and bursts in fresh water.`,fx:{"armour+":.15,"stealth+":.15,"speed*":.95}},{id:`purple`,kind:`transfer`,name:`Purple membrane`,gene:`bacteriorhodopsin (bop)`,gain:`One protein turns sunlight straight into energy, and red pigments keep it from burning you.`,cost:`It pays only near the light, and pigments are expensive.`,evidence:`It colours salt lakes pink. The pigment it uses is the one in your own eyes, retinal.`,fx:{"light+":1.4,"upkeep*":1.05,"shade+":.45}}],cyano:[{id:`handOver`,kind:`loss`,name:`Hand over your genes`,gene:`nine in ten genes`,gain:`The host keeps your genes and builds your proteins for you.`,cost:`You can never live alone again.`,evidence:`Chloroplasts hold about 100 genes, free cyanobacteria several thousand. Most moved to the nucleus.`,fx:{"upkeep*":.84,"growth*":1.08,"immunity+":-.05}},{id:`blueLight`,kind:`loss`,name:`Pigment for blue light`,gene:`divinyl reductase (dvr)`,gain:`One lost gene shifts your chlorophyll to the blue light that reaches deep water.`,cost:`Bright surface light now bleaches you.`,evidence:`Only Prochlorococcus uses this form of chlorophyll. It lives down to 200 metres.`,fx:{"light*":1.22,"shade+":-.05}},{id:`thrifty`,kind:`point`,name:`Thrifty DNA`,gene:`fewer G and C letters`,gain:`Letters that need less nitrogen. You grow where others starve.`,cost:`Copying errors tend to pile up.`,evidence:`Prochlorococcus has one of the smallest genomes of any cell that lives on light, about 1,700 genes.`,fx:{"digest*":1.25,"upkeep*":.93,"mutation*":1.1}},{id:`glide`,kind:`regulatory`,name:`Glide`,gene:`type IV pili and slime jets`,gain:`Threads creep through the mat, always back to the light.`,cost:`You leave a trail of expensive slime.`,evidence:`Gliding threads bind sand grains into layers. That is how stromatolites grow, in Shark Bay to this day.`,fx:{"speed*":1.2,"turn*":1.15,"upkeep*":1.05}},{id:`heterocyst`,kind:`regulatory`,name:`A cell that keeps oxygen out`,gene:`hetR`,needs:[`nitrogen`],gain:`About one cell in ten gives up photosynthesis and makes nitrogen for the rest.`,cost:`That cell can never divide again.`,evidence:`Fossils show such cells before animals existed. It is one of the oldest divisions of labour.`,fx:{"digest*":1.3,"growth*":1.06,"upkeep*":1.06}}],protist:[{id:`kinase`,kind:`duplication`,name:`Cells that take orders`,gene:`receptor tyrosine kinases`,gain:`Your cells react to signals from each other within seconds.`,cost:`A cell that misreads the signal can grow without end.`,evidence:`Choanoflagellates have over a hundred of these switches. When they fail in animals, the result is often cancer.`,fx:{"sense*":1.25,"growth*":1.07,"upkeep*":1.05}},{id:`twoNuclei`,kind:`genome`,name:`One nucleus to use, one to keep`,gene:`macronucleus and micronucleus`,gain:`Thousands of working copies for daily life, and one clean copy for sex.`,cost:`The working nucleus is thrown away and rebuilt each time.`,evidence:`All ciliates do this. Some cut their working DNA into thousands of tiny chromosomes.`,fx:{"growth*":1.16,"repair*":1.2,"upkeep*":1.08}},{id:`glass`,kind:`transfer`,name:`A house of glass`,gene:`silicon transporters (SIT)`,gain:`Two glass halves that fit like a box and its lid. Hard to crack.`,cost:`Glass is heavy, and every division makes one daughter smaller.`,evidence:`Diatoms make about a fifth of the oxygen you breathe. Their glass is mined as polishing powder.`,fx:{"armour+":.26,"speed*":.88}},{id:`oil`,kind:`regulatory`,name:`Droplets of oil`,gene:`fat synthesis (DGAT)`,gain:`You store the sun as oil. It keeps longer than starch, and it floats.`,cost:`You look like a good meal.`,evidence:`Much of the oil under the sea began as dead diatoms.`,fx:{"storage*":1.35,"stealth+":-.05}}],alga:[{id:`cutin`,kind:`regulatory`,name:`Waxy skin`,gene:`cutin synthesis (GPAT)`,gain:`A thin layer of wax keeps the water in.`,cost:`It keeps carbon dioxide out as well.`,evidence:`Every land plant has one. Relatives of theirs among the algae make the first ingredients.`,fx:{"skin+":.25,"light*":.95}},{id:`fungus`,kind:`symbiosis`,name:`Trade with fungi`,gene:`SYMRK and CCaMK`,gain:`Threads of fungus bring you minerals from the mud. You pay in sugar.`,cost:`Some guests only take.`,evidence:`The oldest land plants, 407 million years old, already have fungi in their cells. Most plants still do.`,fx:{"digest*":1.35,"upkeep*":1.06}},{id:`inversion`,kind:`point`,name:`Turn yourself inside out`,gene:`the kinesin invA`,gain:`Your young ball turns inside out, so that all whips point outwards.`,cost:`If it goes wrong, the young cannot swim.`,evidence:`Volvox embryos do this in under an hour. Without this one motor protein they get stuck half way.`,fx:{"speed*":1.25,"turn*":1.1,"growth*":.95}},{id:`lichen`,kind:`symbiosis`,name:`Move in with a fungus`,gene:`lectins on the cell wall`,gain:`Threads of fungus grow around you, hold water and keep off the sun.`,cost:`The fungus decides when you may divide.`,evidence:`About one fungus species in five lives with an alga or a cyanobacterium. Lichens cover some 7% of the land.`,fx:{"armour+":.18,"skin+":.3,"speed*":.7}},{id:`ribitol`,kind:`regulatory`,name:`Pay in sugar alcohol`,gene:`ribitol synthesis`,gain:`You hand the fungus a sugar that only it can use, and get minerals back.`,cost:`Much of what you make goes to the landlord.`,evidence:`The alga in most lichens passes on more than half of what it makes from light.`,fx:{"digest*":1.4,"light*":.92}},{id:`dryOut`,kind:`regulatory`,name:`Dry out and come back`,gene:`LEA proteins`,gain:`You lose nearly all your water, stop, and start again with the next rain.`,cost:`You grow only while you are wet.`,evidence:`Lichens have survived two weeks in open space, outside a satellite.`,fx:{"skin+":.4,"growth*":.93}}],animal:[{id:`nerveCord`,kind:`regulatory`,name:`Nerve cord along the back`,gene:`chordin and BMP`,gain:`One thick cable instead of a net. Orders reach the tail at once.`,cost:`Cut it, and everything behind it is lost.`,evidence:`The same two genes put the cord on the back in you and on the belly in insects. One of us is upside down.`,fx:{"turn*":1.2,"burst*":1.1,"upkeep*":1.05}},{id:`gillSlits`,kind:`regulatory`,name:`Slits in the throat`,gene:`pax1/9`,gain:`Water goes in at the mouth and out at the sides, and food stays behind.`,cost:`More doors for parasites.`,evidence:`You had the pouches for them as an embryo. They became part of your ear, tonsils and thymus.`,fx:{"digest*":1.15,"gills*":1.2,"immunity+":-.03}},{id:`hox`,kind:`duplication`,name:`Give each segment a job`,gene:`Hox genes`,gain:`Switches along the body tell every segment what to grow.`,cost:`One wrong switch puts a leg where a feeler should be.`,evidence:`It happens: flies with a broken Antennapedia gene grow legs on their heads.`,fx:{"speed*":1.1,"reach+":.12,"upkeep*":1.04}},{id:`balance`,kind:`regulatory`,name:`Stones that feel up and down`,gene:`statocysts`,gain:`A grain that rolls on fine hairs tells you which way is up.`,cost:`More nerves to feed.`,evidence:`Jellyfish have them around the rim. Those hatched in space could not swim straight on Earth.`,fx:{"turn*":1.25,"sense*":1.1,"upkeep*":1.03}},{id:`guests`,kind:`symbiosis`,name:`Algae under the skin`,gene:`lectins that recognise algae`,gain:`Algae live in your cells and pay you in sugar.`,cost:`Too much heat, and they leave. You bleach and starve.`,evidence:`Reef corals get up to 90% of their energy this way.`,fx:{"light+":1.1,"upkeep*":.95,"heat+":-3}}],chordate:[{id:`pairedFins`,kind:`duplication`,name:`Fins in pairs`,gene:`tbx5 and tbx4`,gain:`Two fins left and right. You climb, brake and stop rolling over.`,cost:`More surface to drag through the water.`,evidence:`The same genes start your arms and your legs.`,fx:{"turn*":1.28,"burst*":1.05,"upkeep*":1.04}},{id:`tunic`,kind:`transfer`,name:`A coat of plant fibre`,gene:`cellulose synthase from a bacterium`,gain:`You wrap yourself in cellulose, tough as leather.`,cost:`It is stiff, and it slows you down.`,evidence:`Sea squirts are the only animals that make cellulose. The gene came from a bacterium.`,fx:{"armour+":.28,"speed*":.85}},{id:`settle`,kind:`regulatory`,name:`Lose the tail, keep the throat`,gene:`thyroid hormone switches`,gain:`Glue your head to a rock, digest your tail, and filter for the rest of your life.`,cost:`You cannot run from anything.`,evidence:`A sea squirt larva does this within days, and absorbs most of its brain.`,fx:{"digest*":1.4,"upkeep*":.75,"speed*":.72}},{id:`sucker`,kind:`regulatory`,name:`A mouth that holds on`,gene:`Dlx in the first gill arch`,needs:[`crest`],gain:`A round mouth that sticks to rock and to other animals.`,cost:`It can hold, but it cannot chew.`,closes:`Rules out jaws.`,evidence:`A lamprey from 360 million years ago has the same mouth as those of today.`,fx:{"bite+":5,"reach+":.12,"gape+":.12,"speed*":.97}},{id:`toothTongue`,kind:`regulatory`,name:`Teeth on the tongue`,gene:`keratin genes`,gain:`Horny teeth rasp flesh from animals far larger than you.`,cost:`They wear down and have to be regrown.`,evidence:`Hagfish tie themselves in a knot to pull harder. Their teeth are made of the same stuff as your nails.`,fx:{"bite+":6,"gape+":.15,"upkeep*":1.05}}],arthropod:[{id:`larva`,kind:`regulatory`,name:`A childhood in the plankton`,gene:`ecdysone timing`,gain:`Your young drift away and eat what you do not. Most find new ground.`,cost:`Almost all of them are eaten.`,evidence:`Barnacles, crabs and shrimps all begin as the same one-eyed swimming larva.`,fx:{"growth*":1.15,"mutation*":1.15,"armour+":-.04}},{id:`gillLobes`,kind:`regulatory`,name:`Plates on the legs`,gene:`vestigial and nubbin`,gain:`Flat plates on the upper legs breathe and steer.`,cost:`They tear easily.`,evidence:`Genes that shape these plates in crustaceans also shape the wings of insects.`,fx:{"gills*":1.3,"swim+":.12,"turn*":1.08,"armour+":-.03}},{id:`stoneEyes`,kind:`regulatory`,name:`Eyes of crystal`,gene:`biomineral proteins in the lens`,needs:[`compound`],gain:`Lenses of clear calcite, the same mineral as your shell. They never cloud over.`,cost:`You grow new ones with every moult.`,evidence:`Trilobites are known for lenses of rock. Some had hundreds, each a single crystal.`,fx:{"vision*":1.35,"armour+":.05,"growth*":.96}}],fish:[{id:`armBones`,kind:`regulatory`,name:`One bone, two bones, many`,gene:`HoxD switches`,gain:`Your fin gets an upper arm, a forearm and a wrist. You can push off the bottom.`,cost:`A heavy fin steers badly at speed.`,evidence:`Every limb has this pattern: bat, whale, horse and you. Tiktaalik already had it inside a fin.`,fx:{"support+":.22,"burst*":1.1,"speed*":.96}},{id:`splitHeart`,kind:`regulatory`,name:`A heart with two sides`,gene:`tbx5 in the heart`,gain:`Blood from the lungs stays apart from blood from the body.`,cost:`A more complicated heart fails in more ways.`,evidence:`Lungfish hearts are partly divided. Yours is divided completely.`,fx:{"lungs*":1.3,"burst*":1.08,"upkeep*":1.05}},{id:`liver`,kind:`regulatory`,name:`A liver full of oil`,gene:`squalene synthesis`,gain:`Light oil holds you up without a float, at any depth.`,cost:`It takes years to fill.`,evidence:`The liver of a basking shark can be a quarter of its weight.`,fx:{"storage*":1.4,"upkeep*":.94,"growth*":.95}},{id:`shootJaws`,kind:`regulatory`,name:`Jaws that shoot forward`,gene:`upper jaw growth (bmp4)`,gain:`Your mouth leaps at the prey while your body stays behind.`,cost:`Thin jaws bite with less force.`,evidence:`More than half of all backboned species are fish with such jaws, or descend from them.`,fx:{"reach+":.3,"gape+":.08,"bite*":.95}},{id:`thinScales`,kind:`loss`,name:`Thin, light scales`,gene:`enamel genes of the skin`,gain:`You trade heavy plates for scales as thin as paper, and accelerate.`,cost:`A bite that would have slipped now goes through.`,evidence:`Early ray-finned fish were cased in shiny armour. In living ones the scales bend.`,fx:{"speed*":1.12,"turn*":1.1,"armour+":-.08}}],scorpion:[{id:`toeClaws`,kind:`regulatory`,name:`Claws on the feet`,gene:`Distal-less and bric-à-brac`,gain:`Each leg ends in hooks that hold on wet rock.`,cost:`You swim worse.`,evidence:`Tracks on beaches 430 million years old show sea scorpions walking about on wet sand.`,fx:{"support+":.14,"speed*":1.05,"swim+":-.1}},{id:`clawTeeth`,kind:`regulatory`,name:`Teeth along the claws`,gene:`cuticle hardening`,gain:`Slanted spikes on both fingers. What you grab does not slip.`,cost:`They break, and grow back only with the next moult.`,evidence:`A single claw of Jaekelopterus from Germany is 46 centimetres long, with teeth to match.`,fx:{"bite+":9,"gape+":.12,"upkeep*":1.05}},{id:`combs`,kind:`regulatory`,name:`Combs on the front legs`,gene:`bristle genes`,gain:`Blades with fine bristles sweep small animals out of the mud.`,cost:`Useless against anything large.`,evidence:`Hibbertopterus had them on its first three pairs of legs. It weighed as much as a big dog.`,fx:{"digest*":1.3,"reach+":.2,"bite*":.9}},{id:`river`,kind:`point`,name:`Live in rivers`,gene:`salt pumps in the gills`,gain:`You keep your salt in fresh water, where few hunters are your size.`,cost:`The pumps run day and night.`,evidence:`The last sea scorpions lived in rivers and swamps, and died out 252 million years ago.`,fx:{"stealth+":.15,"oxygen+":.05,"upkeep*":1.06}}],tetrapod:[{id:`amnion`,kind:`regulatory`,name:`An egg with its own pond`,gene:`membranes around the embryo`,gain:`The young grow in water of their own, inside a shell, far from any river.`,cost:`Few eggs, and each is expensive.`,evidence:`Reptiles, birds and mammals all have this membrane. You did, until your mother's waters broke.`,fx:{"skin+":.2,"growth*":1.08,"storage*":1.1,"upkeep*":1.04}},{id:`metamorph`,kind:`regulatory`,name:`Change your body half way`,gene:`thyroid hormone receptors`,gain:`A tadpole for the water, then a new body for the land. Parent and child never compete.`,cost:`While you change you can neither swim nor jump.`,evidence:`Fossils of early amphibians show larvae with feathery gills. One hormone starts the change to this day.`,fx:{"growth*":1.2,"gills*":1.1,"armour+":-.05}},{id:`tongue`,kind:`regulatory`,name:`A tongue that flies`,gene:`tongue muscle and mucus genes`,gain:`It reaches the prey before the prey sees you.`,cost:`Only good for small animals.`,evidence:`A frog catches an insect in under a tenth of a second. Some salamanders are faster still.`,fx:{"reach+":.35,"digest*":1.1,"bite*":.94}},{id:`cocoon`,kind:`regulatory`,name:`Sleep through the drought`,gene:`mucus glands and urea cycle`,gain:`You dig in, wrap yourself in dried slime, and wait for the rain.`,cost:`You live off your own muscles.`,evidence:`African lungfish have stayed alive this way for more than three years.`,fx:{"skin+":.35,"upkeep*":.85,"speed*":.95}},{id:`toothPlates`,kind:`regulatory`,name:`Teeth fused to plates`,gene:`tooth spacing (shh and eda)`,gain:`Four ridged plates crack shells that others spit out.`,cost:`You can no longer hold a slippery fish.`,evidence:`Lungfish have crushed their food like this for 400 million years.`,fx:{"bite+":8,"digest*":1.15,"gape+":-.03}}],arachnid:[{id:`web`,kind:`duplication`,name:`Weave a trap`,gene:`spidroin genes`,gain:`Threads tougher than steel of the same weight. The prey comes to you.`,cost:`A new web costs a lot of protein, so you eat the old one.`,evidence:`Spiders spun for over 100 million years before the first round webs, which follow the insects into the air.`,fx:{"reach+":.4,"sense*":1.2,"upkeep*":1.05}},{id:`pedipalps`,kind:`regulatory`,name:`Feelers become claws`,gene:`Hox gene labial`,gain:`You hold the prey still with two claws while the tail does its work.`,cost:`Heavy hands make you slow.`,evidence:`The claws of a scorpion are the feelers of a spider. Thick claws mostly come with weak poison.`,fx:{"bite+":6,"gape+":.12,"speed*":.95}},{id:`glow`,kind:`point`,name:`A shell that glows`,gene:`beta-carboline in the cuticle`,gain:`Your shell glows in ultraviolet light, and may tell you when you are out in the open.`,cost:`The substance is one more thing to make at every moult.`,evidence:`All scorpions glow blue-green under ultraviolet light, even after centuries in a museum. Nobody is sure why.`,fx:{"stealth+":.1,"shade+":.15,"upkeep*":1.02}},{id:`oneBody`,kind:`regulatory`,name:`A body without a waist`,gene:`segment fusion`,gain:`Front and back join into one round body, carried between long legs.`,cost:`No room for a sting or for silk.`,closes:`Rules out silk and sting.`,evidence:`Harvestmen looked exactly like this 400 million years ago, in the Rhynie chert.`,fx:{"speed*":1.12,"turn*":1.12,"bite*":.94}},{id:`dropLeg`,kind:`regulatory`,name:`Leave a leg behind`,gene:`a joint made to break`,gain:`You shed the leg that was caught. It keeps twitching while you run.`,cost:`It never grows back.`,evidence:`In some places every second harvestman is missing a leg.`,fx:{"armour+":.18,"burst*":1.1,"support+":-.04}},{id:`stink`,kind:`duplication`,name:`A smell nobody likes`,gene:`quinone synthesis`,gain:`Two glands beside the eyes give off a smell that sends ants and spiders away.`,cost:`You carry poison for yourself as well.`,evidence:`All harvestmen have these glands. No other arachnid does.`,fx:{"sting+":7,"stealth+":.08,"upkeep*":1.04}}]},_y={luca:{id:`luca`,branches:[{id:`energy`,name:`Energy`},{id:`membrane`,name:`Membrane`},{id:`motion`,name:`Movement and senses`},{id:`genome`,name:`Copying and defence`}],nodes:[{id:`hyd2`,branch:`energy`,kind:`duplication`,name:`Second hydrogenase`,gene:`[NiFe]-hydrogenase`,gain:`Two copies of the enzyme that splits hydrogen. Fuel goes in faster.`,cost:`Every copy needs nickel, iron and a lot of protein.`,evidence:`Hydrogenases form large gene families that grew by duplication, in both bacteria and archaea.`,fx:{"uptake*":1.35,"upkeep*":1.08}},{id:`hydFast`,branch:`energy`,kind:`point`,name:`Fast hydrogenase`,gene:`[NiFe]-hydrogenase`,needs:[`hyd2`],excludes:[`hydScarce`],gain:`Lets go of hydrogen sooner, so it turns over faster. Best inside dense plumes.`,cost:`Runs badly where fuel is thin.`,evidence:`Enzymes trade grip against speed. Both kinds of hydrogenase exist today.`,fx:{"uptake*":1.45,"affinity*":.7}},{id:`hydScarce`,branch:`energy`,kind:`point`,name:`High-grip hydrogenase`,gene:`[NiFe]-hydrogenase`,needs:[`hyd2`],excludes:[`hydFast`],gain:`Holds on to hydrogen even at trace levels. You can feed far from the plume.`,cost:`Lower top speed in rich fluid.`,evidence:`Some soil bacteria live on the half part per million of hydrogen in ordinary air.`,fx:{"affinity*":2.4,"uptake*":.9}},{id:`carbon`,branch:`energy`,kind:`duplication`,name:`Faster carbon fixation`,gene:`acetyl-CoA synthase (acsB)`,gain:`Turns carbon dioxide into building blocks more quickly.`,cost:`The enzyme is one of the largest and most metal-hungry you make.`,evidence:`The acetyl-CoA pathway is the only carbon-fixing route that bacteria and archaea share.`,fx:{"growth*":1.3,"upkeep*":1.08}},{id:`granules`,branch:`energy`,kind:`transfer`,name:`Storage granules`,gene:`polyphosphate kinase (ppk)`,gain:`Banks spare energy inside the cell. Without reserves nobody survives far from the vent.`,cost:`Granules are dense. You swim more slowly.`,evidence:`Polyphosphate granules are found in bacteria, archaea and your own cells.`,fx:{"storage*":1.6,"speed*":.93}},{id:`photosystem`,branch:`energy`,kind:`duplication`,name:`Light-catching reaction centre`,gene:`reaction-centre protein (pufL)`,needs:[`esterLipids`],gain:`Pigments turn light into energy. A vent glows faintly, and far above there is a sun.`,cost:`Pigment is costly, and pigment in light makes toxic radicals.`,closes:`No archaeon ever evolved chlorophyll.`,evidence:`A green sulfur bacterium from a deep-sea vent lives on the dim glow of the vent itself.`,fx:{"light+":2.6,"upkeep*":1.1},legacy:{"light*":1.05}},{id:`etherLipids`,branch:`membrane`,kind:`point`,name:`Ether-lipid membrane`,gene:`glycerol-1-phosphate dehydrogenase`,excludes:[`esterLipids`],gain:`Lipids joined by ether bonds. The membrane stays tight in scalding fluid.`,cost:`Slower to build, so you grow more slowly.`,closes:`Rules out the bacterial membrane. Bacteria go their own way from here.`,evidence:`Every archaeon alive today builds its membrane this way, in mirror image to bacteria.`,fx:{"heat+":18,"growth*":.93}},{id:`esterLipids`,branch:`membrane`,kind:`point`,name:`Ester-lipid membrane`,gene:`glycerol-3-phosphate acyltransferase (plsC)`,excludes:[`etherLipids`],gain:`A cheap, fluid membrane. Nutrients cross easily and growth speeds up.`,cost:`It leaks when it gets hot.`,closes:`Rules out the archaeal membrane, and with it the cell that animals descend from.`,evidence:`All bacteria use ester lipids. So do your cells, and how that switch happened is still debated.`,fx:{"growth*":1.2,"uptake*":1.08,"heat+":-8}},{id:`tetraether`,branch:`membrane`,kind:`transfer`,name:`Riveted membrane`,gene:`tetraether synthase (tes)`,needs:[`etherLipids`],gain:`Lipids that span the whole membrane, like rivets. You can feed in the hottest, richest fluid.`,cost:`A stiff membrane lets less fuel through.`,evidence:`Archaea in acid springs above 75 °C have membranes made almost entirely of tetraethers.`,fx:{"heat+":20,"uptake*":.92}},{id:`sLayer`,branch:`membrane`,kind:`duplication`,name:`Crystal coat`,gene:`S-layer protein (slaA)`,needs:[`etherLipids`],gain:`A lattice of protein locks around the cell. Viruses find fewer places to land.`,cost:`A tenth or more of your protein goes into the coat.`,evidence:`Most archaea wear an S-layer. Under an electron microscope it looks like knitted mail.`,fx:{"armour+":.2,"immunity+":.12,"growth*":.92}},{id:`murein`,branch:`membrane`,kind:`duplication`,name:`Murein wall`,gene:`murein ligases (murC-F)`,needs:[`esterLipids`],gain:`A mesh of sugars and peptides holds the pressure in, so you can grow larger.`,cost:`It has to be cut open and rebuilt at every division.`,evidence:`Penicillin kills bacteria by blocking this wall. Archaea never had one, so it does not touch them.`,fx:{"armour+":.22,"size*":1.12,"growth*":.94}},{id:`pili`,branch:`motion`,kind:`duplication`,name:`Grappling threads`,gene:`type IV pilin (pilA)`,gain:`Threads that stick to things and reel in. You reach more food.`,cost:`Viruses use them as handles.`,evidence:`The same family of machines pulls bacteria across surfaces and spins the tail of archaea.`,fx:{"speed*":1.15,"reach+":.25,"immunity+":-.05}},{id:`archaellum`,branch:`motion`,kind:`duplication`,name:`Spinning archaellum`,gene:`archaellin (arlB)`,needs:[`pili`,`etherLipids`],gain:`A pilus that rotates instead of pulling. You can chase drifting plumes.`,cost:`The motor burns ATP directly.`,evidence:`It looks like a bacterial flagellum but is built from pilus parts. Rotary swimming evolved twice.`,fx:{"speed*":1.6,"upkeep*":1.08}},{id:`flagellum`,branch:`motion`,kind:`duplication`,name:`Rotary flagellum`,gene:`flagellin (fliC)`,needs:[`esterLipids`],gain:`A corkscrew on a rotary motor. The fastest way for a small cell to travel.`,cost:`Dozens of genes to copy, and a surface that viruses recognise.`,evidence:`Ions flowing into the cell turn the motor hundreds of times per second.`,fx:{"speed*":1.75,"upkeep*":1.09,"immunity+":-.04}},{id:`chemo`,branch:`motion`,kind:`duplication`,name:`Chemoreceptor array`,gene:`chemoreceptor (mcp)`,gain:`Compares now with a moment ago. You smell plumes and food from further away.`,cost:`Thousands of receptors to keep in repair.`,evidence:`E. coli packs thousands of these receptors at one end of the cell, in a honeycomb.`,fx:{"sense*":1.7,"turn*":1.25,"upkeep*":1.04}},{id:`skeleton`,branch:`motion`,kind:`duplication`,name:`Inner skeleton`,gene:`actin-like protein (crenactin)`,needs:[`etherLipids`],gain:`Protein filaments brace the cell from inside. It can grow larger and change shape.`,cost:`Filaments are built and torn down all the time.`,evidence:`Crenactin, found in archaea, winds into the same double helix as the actin in your muscles.`,fx:{"size*":1.14,"turn*":1.1,"upkeep*":1.08}},{id:`crispr`,branch:`genome`,kind:`transfer`,name:`Virus memory`,gene:`CRISPR-cas`,gain:`Files away snippets of past viruses and cuts up anything that matches.`,cost:`The archive is copied at every division, and it can block useful foreign genes.`,evidence:`Found in about 40% of known bacteria and most archaea. LUCA already seems to have had some defence.`,fx:{"immunity+":.45,"mutation*":.92,"growth*":.96},legacy:{"immunity+":.06}},{id:`repair`,branch:`genome`,kind:`point`,name:`Better DNA repair`,gene:`recombinase (recA/radA)`,excludes:[`mutator`],gain:`Broken DNA is stitched back together. You recover faster.`,cost:`Fewer copying errors also means fewer new variants to choose from.`,evidence:`Every living thing carries a version of this enzyme. Yours is called RAD51.`,fx:{"repair*":1.7,"mutation*":.78}},{id:`mutator`,branch:`genome`,kind:`loss`,name:`Broken proofreading`,gene:`mismatch repair (mutS)`,excludes:[`repair`],gain:`Copying errors pile up, so every generation offers more mutations.`,cost:`Most errors do harm. You heal and grow more slowly.`,evidence:`In an experiment that has run since 1988, several of twelve E. coli populations turned into mutators.`,fx:{"mutation*":1.7,"repair*":.7,"growth*":.94}},{id:`ribosomes`,branch:`genome`,kind:`duplication`,name:`More ribosome genes`,gene:`ribosomal RNA operon (rrn)`,gain:`More protein factories. You grow much faster when well fed.`,cost:`Factories cost energy whether or not they are busy.`,evidence:`E. coli has seven copies and can divide every 20 minutes. Slow microbes often have one.`,fx:{"growth*":1.35,"upkeep*":1.12}}]},archaeon:fy,cyano:py,protist:{id:`protist`,branches:[{id:`move`,name:`Movement`},{id:`feed`,name:`Feeding`},{id:`guard`,name:`Defence`},{id:`together`,name:`Sex and company`}],nodes:[{id:`whip`,branch:`move`,kind:`duplication`,name:`Beating flagellum`,gene:`axonemal dynein`,gain:`A whip that bends along its whole length. You swim much faster.`,cost:`Thousands of motors burn ATP all day.`,evidence:`The same engine, nine pairs of tubes around two, drives sperm and the hairs in your airways.`,fx:{"speed*":1.5,"upkeep*":1.06}},{id:`pseudopods`,branch:`move`,kind:`regulatory`,name:`Flowing feet`,gene:`Arp2/3 and SCAR`,gain:`The body flows into broad lobes that wrap around prey.`,cost:`A soft shape is a slower one.`,evidence:`Your white blood cells still hunt bacteria this way.`,fx:{"reach+":.4,"gape+":.2,"speed*":.93},legacy:{"immunity+":.03}},{id:`cilia`,branch:`move`,kind:`duplication`,name:`Coat of cilia`,gene:`tubulin and dynein families`,needs:[`whip`],excludes:[`glue`],gain:`Thousands of short whips beat in waves. Fast, and able to stop and reverse.`,cost:`Expensive to run, and it covers the whole surface.`,closes:`A surface covered in cilia cannot be glued to a neighbour.`,becomes:`the ciliates, such as Paramecium, still the fastest hunters in a drop of pond water`,evidence:`Paramecium swims by some five thousand cilia beating in rippling waves.`,fx:{"speed*":1.5,"turn*":1.35,"upkeep*":1.18}},{id:`collar`,branch:`feed`,kind:`regulatory`,name:`Collar of fine hairs`,gene:`microvillus proteins (villin, fascin)`,needs:[`whip`],excludes:[`stolen`],gain:`The whip drives water through a collar that strains out bacteria.`,cost:`The collar drags in the water.`,evidence:`Choanoflagellates, our closest single-celled relatives, and sponges both catch bacteria with this collar.`,fx:{"reach+":.7,"digest*":1.2,"speed*":.88}},{id:`mouth`,branch:`feed`,kind:`regulatory`,name:`Wide cell mouth`,gene:`cytoskeleton regulators`,gain:`You can swallow much larger prey.`,cost:`A weak spot in the cell surface.`,evidence:`Some single-celled hunters swallow prey larger than themselves.`,fx:{"gape+":.3,"armour+":-.05}},{id:`lysosome`,branch:`feed`,kind:`duplication`,name:`Acid stomachs`,gene:`proton pump (V-ATPase)`,gain:`Prey dissolves faster and less is wasted.`,cost:`Pumping acid takes energy.`,evidence:`Your cells recycle their own waste in the same acid sacs.`,fx:{"digest*":1.4,"upkeep*":1.06}},{id:`mitochondria`,branch:`feed`,kind:`duplication`,name:`More mitochondria`,gene:`mitochondrial division genes`,gain:`More power stations wring more energy from each meal.`,cost:`Each one must be fed, copied and replaced.`,evidence:`About a third of a human heart-muscle cell is mitochondria.`,fx:{"yield*":1.35,"upkeep*":1.07},legacy:{"yield*":1.05}},{id:`stolen`,branch:`feed`,kind:`symbiosis`,name:`Stolen chloroplasts`,gene:`a second genome, borrowed`,excludes:[`collar`],gain:`Keep the chloroplasts of swallowed algae and let them feed you in the sun.`,cost:`They wear out, and they make you glow green to other hunters.`,evidence:`Some plankton, and even a sea slug, run on stolen chloroplasts for weeks.`,fx:{"light+":1.8,"stealth+":-.1,"upkeep*":1.06}},{id:`shell`,branch:`guard`,kind:`regulatory`,name:`Shell of scales`,gene:`scale-forming proteins`,excludes:[`glue`],gain:`A hard case with one opening. Most hunters give up.`,cost:`Heavy, slow, and the opening limits what you can eat.`,closes:`A shell keeps cells apart. There is no body to build out of sealed boxes.`,becomes:`the shelled amoebae and foraminifera whose shells make up the limestone of the pyramids`,evidence:`Vase-shaped amoeba shells appear in rocks about 750 million years old.`,fx:{"armour+":.42,"speed*":.82,"gape+":-.05}},{id:`harpoons`,branch:`guard`,kind:`duplication`,name:`Harpoons`,gene:`trichocyst matrix proteins`,gain:`Spring-loaded darts under the surface. Whatever bites you gets a faceful.`,cost:`Each shot has to be rebuilt.`,evidence:`Paramecium fires its darts within a few thousandths of a second.`,fx:{"sting+":18,"reach+":.15,"upkeep*":1.07}},{id:`sterols`,branch:`guard`,kind:`duplication`,name:`Sterols in the membrane`,gene:`squalene cyclase (osc)`,gain:`A membrane that is both tough and flexible. It heals quickly and stretches around prey.`,cost:`Making sterols uses up oxygen and energy.`,evidence:`Fossil sterol-like molecules show that complex cells were common 1.6 billion years ago.`,fx:{"repair*":1.4,"gape+":.1,"upkeep*":1.05}},{id:`cyst`,branch:`guard`,kind:`regulatory`,name:`Resting cyst`,gene:`cyst-wall proteins`,gain:`Packs away reserves and shuts down when food runs out.`,cost:`Reserves are not spent on growing.`,evidence:`Soil amoebae sit out droughts for years as cysts.`,fx:{"storage*":1.6,"growth*":.93}},{id:`sex`,branch:`together`,kind:`duplication`,name:`Sex`,gene:`meiosis genes (spo11, dmc1)`,gain:`Offspring mix genes from two parents. More variety, and parasites lose track.`,cost:`You pass on only half of your genes, and finding a partner takes time.`,evidence:`Bangiomorpha, a red alga just over a billion years old, is the oldest fossil that shows sex.`,fx:{"mutation*":1.5,"immunity+":.15,"growth*":.88},legacy:{"mutation*":1.15}},{id:`signals`,branch:`together`,kind:`duplication`,name:`Chemical conversation`,gene:`receptor tyrosine kinases`,gain:`Reads the signals of other cells. You notice prey and danger sooner.`,cost:`A hundred switches that can get stuck.`,evidence:`A single-celled choanoflagellate has over a hundred of these switches. In animals, broken ones cause cancer.`,fx:{"sense*":1.5,"turn*":1.12,"upkeep*":1.05}},{id:`glue`,branch:`together`,kind:`duplication`,name:`Cell glue`,gene:`cadherin`,excludes:[`shell`,`cilia`],gain:`Sticky proteins on the surface. Daughters can stay instead of leaving.`,cost:`You stick to everything else as well.`,evidence:`Choanoflagellates carry over twenty cadherin genes. They had the glue before there were animals to hold together.`,fx:{"armour+":.1,"speed*":.95}},{id:`matrix`,branch:`together`,kind:`regulatory`,name:`Shared matrix`,gene:`collagen and rosetteless`,needs:[`glue`],gain:`Cells build a common scaffold and live around it.`,cost:`The scaffold is built with food you could have used to divide.`,evidence:`In one choanoflagellate, breaking the gene called rosetteless stops its cells from forming colonies.`,fx:{"armour+":.12,"size*":1.06,"upkeep*":1.06}}]},alga:{id:`alga`,branches:[{id:`light`,name:`Light and carbon`},{id:`body`,name:`Body`},{id:`guard`,name:`Protection`},{id:`spread`,name:`Reproduction`}],nodes:[{id:`chlB`,branch:`light`,kind:`transfer`,name:`Second chlorophyll`,gene:`chlorophyll b synthase (CAO)`,gain:`Catches blue and orange light that the first pigment lets through.`,cost:`A larger antenna burns more easily at noon.`,evidence:`Chlorophyll b is what turns blue-green into leaf green.`,fx:{"light*":1.38,"shade+":-.05}},{id:`pyrenoid`,branch:`light`,kind:`regulatory`,name:`Carbon pump`,gene:`rubisco linker (EPYC1)`,gain:`Packs the carbon-fixing enzyme into one spot and floods it with carbon dioxide.`,cost:`The pumps run on ATP.`,evidence:`About a third of all carbon fixed on Earth passes through droplets like this one.`,fx:{"growth*":1.32,"upkeep*":1.08}},{id:`eyespot`,branch:`light`,kind:`duplication`,name:`Eyespot`,gene:`channelrhodopsin`,gain:`An orange spot shades a light sensor, so you know where the sun is.`,cost:`You always swim to where grazers expect you.`,evidence:`Doctors now use this very protein to switch nerve cells on with light.`,fx:{"sense*":1.4,"speed*":1.15,"stealth+":-.05}},{id:`starch`,branch:`light`,kind:`duplication`,name:`Starch grains`,gene:`starch synthase`,gain:`Stores sugar as dense grains for the night.`,cost:`Starch is heavy.`,evidence:`Bread, rice and potatoes are other plants’ night reserves.`,fx:{"storage*":1.6,"speed*":.95}},{id:`twin`,branch:`body`,kind:`duplication`,name:`Twin whips`,gene:`axonemal dynein`,gain:`Two flagella pull you along in a breaststroke.`,cost:`Two motors to feed.`,evidence:`Chlamydomonas covers about ten times its own length every second.`,fx:{"speed*":1.5,"upkeep*":1.06}},{id:`cellulose`,branch:`body`,kind:`transfer`,name:`Cellulose wall`,gene:`cellulose synthase (cesA)`,gain:`A tough woven wall around every cell.`,cost:`Stiff and heavy.`,evidence:`Cellulose is the most common polymer on Earth. The gene probably came in with the chloroplast.`,fx:{"armour+":.3,"speed*":.85}},{id:`clump`,branch:`body`,kind:`regulatory`,name:`Daughters stay home`,gene:`cell-cycle switch (RB)`,gain:`Daughter cells stay in the mother’s wall as a clump that is hard to swallow.`,cost:`Cells in the middle get less light and food.`,evidence:`Hunted by a small predator in the lab, single-celled algae became eight-celled clumps within a hundred generations.`,fx:{"armour+":.25,"affinity*":.85,"light*":.95}},{id:`joined`,branch:`body`,kind:`regulatory`,name:`Cells with doors`,gene:`plasmodesmata proteins`,needs:[`cellulose`],excludes:[`rolling`],gain:`Channels through the walls join cells into one plumbed body.`,cost:`A body of boxes cannot swim well.`,closes:`You give up a life of swimming.`,evidence:`Every living cell in a leaf is connected to its neighbours this way.`,fx:{"size*":1.2,"armour+":.08,"speed*":.72}},{id:`apical`,branch:`body`,kind:`regulatory`,name:`Grow from the tip`,gene:`growth-point regulators`,needs:[`joined`],gain:`One cell at the tip keeps dividing. You can grow towards the light.`,cost:`Lose the tip and growth stops.`,evidence:`Stoneworts, close relatives of land plants, still grow from a single cell at the tip.`,fx:{"light*":1.25,"growth*":1.15,"repair*":.85}},{id:`rolling`,branch:`body`,kind:`duplication`,name:`Hollow rolling ball`,gene:`pherophorin matrix`,needs:[`twin`],excludes:[`joined`],gain:`Hundreds of cells on a jelly ball, all beating together.`,cost:`The ball breaks if it dries even for a moment.`,closes:`A ball of jelly never leaves the water.`,becomes:`Volvox, still rolling through ponds as a green globe you can see with the naked eye`,evidence:`Volvox and its single-celled cousin Chlamydomonas have almost the same number of genes.`,fx:{"size*":1.35,"armour+":.25,"speed*":1.1,"upkeep*":1.08}},{id:`soma`,branch:`spread`,kind:`regulatory`,name:`Cells that give up children`,gene:`regA`,needs:[`clump`],gain:`Some cells only work, others only reproduce. Each does its job better.`,cost:`The working cells die with the body. You just invented old age.`,evidence:`In Volvox, one gene decides which cells stay mortal.`,fx:{"growth*":1.12,"speed*":1.15,"repair*":.88}},{id:`screen`,branch:`guard`,kind:`duplication`,name:`Ultraviolet screen`,gene:`phenolic synthesis (PAL)`,gain:`Clear compounds in the wall stop ultraviolet but let the rest through.`,cost:`Carbon spent on sunscreen is not spent on growth.`,evidence:`Land plants later built wood, scent and flower colour from the same chemistry.`,fx:{"shade+":.5,"growth*":.96}},{id:`bitter`,branch:`guard`,kind:`duplication`,name:`Bitter cells`,gene:`terpene synthase`,gain:`Grazers spit you out.`,cost:`The poisons cost energy, and you must not poison yourself.`,evidence:`Mustard, coffee and mint taste the way they do because plants kept at this.`,fx:{"sting+":12,"upkeep*":1.07}},{id:`scavenge`,branch:`guard`,kind:`duplication`,name:`Phosphate scavenger`,gene:`phosphate transporter (PHT1)`,gain:`Pulls phosphate out of nearly empty water.`,cost:`More pumps in the membrane.`,evidence:`Phosphate limits life in lakes and seas to this day, which is why detergent run-off causes blooms.`,fx:{"affinity*":1.6,"upkeep*":1.04}},{id:`eggs`,branch:`spread`,kind:`duplication`,name:`Eggs and sperm`,gene:`mating-type gene (MID)`,gain:`One large cell with supplies, many small ones that travel. More variety in every brood.`,cost:`Half of the effort goes into cells that never grow.`,evidence:`The gene that sets mating type in Chlamydomonas makes sperm in Volvox.`,fx:{"mutation*":1.45,"growth*":.92}},{id:`zygote`,branch:`spread`,kind:`duplication`,name:`Armoured zygote`,gene:`sporopollenin synthesis (PKS)`,gain:`The fertilised cell wraps itself in the toughest material life has made. It can dry out and live.`,cost:`It is costly to build and slow to open.`,evidence:`The same polymer coats pollen, and survives in rock for hundreds of millions of years.`,fx:{"skin+":.6,"shade+":.12,"growth*":.94}}]},animal:{id:`animal`,branches:[{id:`plan`,name:`Body plan`},{id:`food`,name:`Feeding`},{id:`nerve`,name:`Nerves and muscle`},{id:`breath`,name:`Breathing`}],nodes:[{id:`bilateral`,branch:`plan`,kind:`regulatory`,name:`A front and a back`,gene:`Hox and BMP`,excludes:[`radial`],gain:`One end meets the world first. You move with purpose, in one direction.`,cost:`You are blind and helpless on every other side.`,closes:`Rules out a round body.`,evidence:`The same Hox genes lay out a fly and a human, in the same order along the body.`,fx:{"speed*":1.4,"sense*":1.15,"reach+":-.05}},{id:`radial`,branch:`plan`,kind:`regulatory`,name:`The same on every side`,gene:`Wnt`,excludes:[`bilateral`],gain:`Food can come from any direction and you will be ready for it.`,cost:`No front means no head, and no hurry.`,closes:`No front, so no head: no fish, no insects, no worms.`,evidence:`Auroralumina, a relative of jellyfish, was already hunting 560 million years ago.`,fx:{"reach+":.8,"turn*":1.3,"speed*":.8}},{id:`stingers`,branch:`plan`,kind:`transfer`,name:`Stinging cells`,gene:`minicollagen and pgsA`,needs:[`radial`],gain:`Coiled harpoons under pressure. Prey is paralysed on touch.`,cost:`Each one fires once and must be replaced.`,evidence:`They discharge in under a millionth of a second. One of the genes needed came from a bacterium.`,fx:{"sting+":26,"bite+":14,"upkeep*":1.08}},{id:`medusa`,branch:`plan`,kind:`regulatory`,name:`Swimming bell`,gene:`life-cycle switch (CL390)`,needs:[`radial`],gain:`Let go of the seabed, turn over, and pulse.`,cost:`Out in the open there is nowhere to hide.`,evidence:`Moon jellies spend less energy per distance than any other swimmer measured.`,fx:{"swim+":1,"speed*":1.5,"stealth+":-.05}},{id:`cuticle`,branch:`plan`,kind:`duplication`,name:`Skin that is shed`,gene:`chitin synthase`,needs:[`bilateral`],excludes:[`notochord`],gain:`A tough outer skin that works as armour and gives muscles something to pull on.`,cost:`To grow you must climb out of it, soft and defenceless.`,closes:`With the skeleton on the outside, you will never have a backbone.`,evidence:`Insects, crabs, spiders and roundworms all moult. They inherited it from one ancestor.`,fx:{"armour+":.32,"growth*":.86}},{id:`segments`,branch:`plan`,kind:`regulatory`,name:`Repeated segments`,gene:`engrailed`,needs:[`bilateral`],gain:`The same unit again and again. Each one can be changed without breaking the rest.`,cost:`More borders to build between them.`,evidence:`Spriggina, 550 million years old, already shows a body made of repeats.`,fx:{"turn*":1.25,"speed*":1.12,"growth*":.95}},{id:`legs`,branch:`plan`,kind:`regulatory`,name:`Stubby legs`,gene:`Distal-less`,needs:[`cuticle`,`segments`],gain:`Pairs of soft legs lift you off the mud. You walk instead of creep.`,cost:`Legs must be fed, and they stick out.`,evidence:`One gene, Distal-less, starts almost every leg, antenna and fin bud there is.`,fx:{"speed*":1.35,"support+":.15,"upkeep*":1.06}},{id:`notochord`,branch:`plan`,kind:`regulatory`,name:`Stiff rod in the back`,gene:`brachyury`,needs:[`bilateral`,`muscle`],excludes:[`cuticle`],gain:`A springy rod keeps the body from shortening, so bending it pushes water back. You can swim.`,cost:`You give up hard skin for it.`,closes:`Rules out a skeleton on the outside: no insects, no crabs.`,evidence:`You had one as an embryo. What is left of it cushions the discs of your spine.`,fx:{"swim+":1,"speed*":1.12,"armour+":-.05}},{id:`rasp`,branch:`food`,kind:`regulatory`,name:`Rasping mouth`,gene:`tooth-forming genes`,gain:`Scrapes the mat instead of licking it.`,cost:`Teeth wear down and are replaced all your life.`,evidence:`Fans of scratches beside Kimberella fossils show how it raked its food in.`,fx:{"digest*":1.2,"reach+":.25,"bite+":6,"upkeep*":1.04}},{id:`gut`,branch:`food`,kind:`regulatory`,name:`A gut with an exit`,gene:`foxA and cdx`,needs:[`bilateral`],gain:`Food goes in at one end while waste leaves at the other. You can eat without stopping.`,cost:`A gut is hungry tissue.`,evidence:`Ikaria, no bigger than a grain of rice, is one of the first animals with a gut from end to end.`,fx:{"digest*":1.45,"upkeep*":1.06}},{id:`nerves`,branch:`nerve`,kind:`regulatory`,name:`Nerve net`,gene:`synapse proteins`,gain:`Signals cross the body in a moment. You feel more and answer faster.`,cost:`Nerves are never switched off.`,evidence:`Sponges have most of the genes for a synapse, but no nerves.`,fx:{"sense*":1.5,"turn*":1.25,"upkeep*":1.07}},{id:`eyespots`,branch:`nerve`,kind:`duplication`,name:`Light-sensing spots`,gene:`opsin and Pax6`,needs:[`nerves`],gain:`You see shadows, and a shadow is often a hunter.`,cost:`Seeing takes energy even in the dark.`,evidence:`All animal eyes, from jellyfish to eagles, use the same family of light sensors.`,fx:{"vision+":14,"upkeep*":1.03},legacy:{"vision*":1.08}},{id:`muscle`,branch:`nerve`,kind:`duplication`,name:`Fast muscle`,gene:`myosin heavy chain II`,gain:`Bundles of fibres that pull together. You get speed and a sprint.`,cost:`Muscle eats even at rest.`,evidence:`The gene was duplicated before animals existed. Muscle found a use for the spare copy.`,fx:{"speed*":1.35,"burst*":1.12,"upkeep*":1.1}},{id:`blocks`,branch:`nerve`,kind:`regulatory`,name:`Muscle in blocks`,gene:`segmentation clock (Notch, hes7)`,needs:[`notochord`],gain:`Muscle blocks fire one after another from head to tail. A wave runs through you and you shoot forward.`,cost:`Half of your body is now engine.`,evidence:`Cooked fish falls apart along these blocks.`,fx:{"speed*":1.45,"burst*":1.2,"upkeep*":1.1}},{id:`burrow`,branch:`breath`,kind:`regulatory`,name:`Fluid-filled body`,gene:`mesoderm genes (tinman, twist)`,excludes:[`flat`],gain:`A cavity full of fluid works as a skeleton. You can push under the mat and out of sight.`,cost:`A thicker body gets less oxygen to its middle.`,evidence:`Tunnels under the mats are the first sign that animals could push through mud.`,fx:{"stealth+":.32,"speed*":1.08,"gills*":.88}},{id:`flat`,branch:`breath`,kind:`regulatory`,name:`Thin as a sheet`,gene:`growth-axis genes`,excludes:[`burrow`],gain:`No part of you is far from the water, so oxygen reaches every cell.`,cost:`Easy to tear, and easy to see.`,evidence:`Dickinsonia grew to 1.4 metres across and stayed a few millimetres thick.`,fx:{"gills*":1.55,"size*":1.12,"armour+":-.08}},{id:`blood`,branch:`breath`,kind:`duplication`,name:`Oxygen-carrying blood`,gene:`globin`,gain:`A pigment that picks up oxygen at the skin and lets go of it deep inside.`,cost:`Blood has to be made and moved.`,evidence:`Animals arrived at this more than once: red blood with iron, blue blood with copper.`,fx:{"gills*":1.45,"upkeep*":1.05},legacy:{"gills*":1.06}}]},chordate:cy,arthropod:ly,fish:my,scorpion:hy,tetrapod:uy,arachnid:dy},vy=(e,t)=>[...new Set([...e??[],...t])];function yy(e){let t=bv[e],n=t.map(e=>e.sign),r=[..._y[e].nodes,...(gy[e]??[]).map(e=>({...e,branch:``}))].map(e=>{let r=t.find(t=>t.steps.includes(e.id));if(!r)return{...e,branch:`every`};let i={...e,branch:r.road};return e.id===r.sign?i.excludes=vy(e.excludes,n.filter(t=>t!==e.id)):r.steps.indexOf(e.id)>r.steps.indexOf(r.sign)&&(i.needs=vy(e.needs,[r.sign])),i}),i=e=>t.findIndex(t=>t.road===e.branch)*100+(t.find(t=>t.road===e.branch)?.steps.indexOf(e.id)??0);return{id:e,branches:[{id:`every`,name:`For every class`},...t.map(e=>({id:e.road,name:e.name}))],nodes:r.map((e,t)=>({m:e,i:t})).sort((e,t)=>i(e.m)-i(t.m)||e.i-t.i).map(e=>e.m)}}var by=Object.fromEntries(Object.keys(_y).map(e=>[e,yy(e)])),xy=1/60,Sy=()=>({mx:0,my:0,mz:0,burst:!1,act:!1,hold:null,use:null,target:-2,link:-2}),Cy=.18,wy=54,Ty=(e,t=0,n=1)=>e<t?t:e>n?n:e,Ey=(e,t,n)=>{let r=Ty((n-e)/(t-e));return r*r*(3-2*r)},e2=.4,t2=.012,n2=new Set([`luca`,`archaeon`,`cyano`]),r2=new Set([`rod`,`coccus`,`chain`,`partner`,`aerobe`]),i2=class{opts;lineage;stage;layout;tile;rng;traits;body;time=0;clock;here=pv();you;creatures=[];particles=[];events=[];scents=[];mat;matRes=64;matVersion=0;deeds;met=new Set;held=null;abilities;cool=new Map;posture=null;fold=0;traces=[];borrowed=0;linked=0;partner=null;company=0;mixed=new Set;rush={t:0,x:0,y:0,z:0};reeling={t:0,r:0};tug=null;stir=0;together=!1;nextId=1;tmp=pv();grid=new Map;think=0;scentTimer=0;hurtTally=new Map;start;harm;readyTold=!1;gulpTimer=0;lastWater=1;constructor(e){this.opts=e,this.lineage=iy[e.lineage],this.stage=lv[this.lineage.stage],this.layout=fv(this.stage.id),this.tile=this.layout.field.size,this.rng=new S0(e.seed),this.start=e.start??.3,this.harm=e.harm??1,this.traits=this.phenotype(e.genome),this.abilities=E0(e.lineage,e.genome),this.body=this.measure(this.traits),this.clock=mv(this.stage,0,e.age,this.start),this.deeds=this.lineage.transitions.filter(t=>t.needs.every(t=>e.genome.includes(t))).map(e=>({t:e,progress:0}));for(let e of this.layout.rocks)this.index(e);if(this.mat=new Float32Array(this.matRes*this.matRes),this.lineage.graze)for(let e=0;e<this.mat.length;e++)this.mat[e]=.35+.65*this.rng.next();this.you=this.birth();for(let t of sy[this.stage.id])if((!t.only||t.only.includes(this.lineage.id))&&!(t.after!==void 0&&e.age<t.after))for(let e=0;e<t.count;e++)this.creatures.push(this.spawn(t,e,null,24));for(let e of this.lineage.particles)for(let t=0;t<e.count;t++)this.particles.push(this.scatter(e,0));yv(this.stage,this.layout,this.clock,this.you.x,this.you.y,this.you.z,this.here),this.smell()}phenotype(e){let t=by[this.lineage.id].nodes;return wv(this.lineage.base,[...this.opts.legacy??[],...e.map(e=>t.find(t=>t.id===e)?.fx)])}measure(e){let t=e.size/this.lineage.base.size;return{scale:t,maxHealth:100*t**.8,storage:e.storage*t**1.2,upkeep:e.upkeep*t**(3*this.lineage.scaling*.62),matter:100*t**1.1,radius:this.stage.micro?e.size:e.size*.17}}birth(){let{stage:e,layout:t,rng:n,traits:r}=this,i=0,a=0;if(t.plumes.length){let e=t.plumes[0],r=n.range(0,6.28);i=e.x+Math.cos(r)*e.width*1.7,a=e.z+Math.sin(r)*e.width*1.7}else for(let o=0;o<160;o++){let s=30+Math.max(0,o-20);i=n.range(-s,s),a=n.range(-s,s);let c=t.field.height(i,a);if(e.id===`delta`?r.swim>.5?c<-3.5&&c>-9:c>-.4&&c<.5:this.free(i,c+r.size,a,r.size))break}let o=t.field.height(i,a),s=r.swim>.5?e.micro?6:r.size*1.1:0,c=this.lineage.light?Math.max(o+6,e.ceiling*.45):o+this.clearance()+s,l=n.range(0,6.28);return{x:i,y:e.id===`delta`&&r.swim>.5?Math.min(c,-r.size*.3):c,z:a,vx:0,vy:0,vz:0,hx:Math.cos(l),hy:0,hz:Math.sin(l),bend:0,pitch:0,energy:this.body.storage*.7,pool:0,biomass:.12,health:this.body.maxHealth,oxygen:1,moisture:1,stamina:1,virus:0,handling:0,prey:0,preyKind:``,phase:0,jaw:0,bite:0,grace:5,cover:0,cells:1,onLand:!1,effort:0,alive:!0}}cellKey(e,t){let n=this.tile/14,r=(Math.floor(e/n)%14+14)%14;return(Math.floor(t/n)%14+14)%14*14+r}index(e){let t=this.tile/14,n=e.r+3,r=new Set;for(let i=-n;i<=n+t;i+=t)for(let a=-n;a<=n+t;a+=t)r.add(this.cellKey(e.x+Math.min(i,n),e.z+Math.min(a,n)));for(let t of r){let n=this.grid.get(t);n?n.push(e):this.grid.set(t,[e])}}free(e,t,n,r){for(let i of this.layout.rocks)if(Math.hypot(Z(e-i.x,this.tile),t-i.y,Z(n-i.z,this.tile))<i.r+r)return!1;return!0}collide(e,t){let n=0,r=this.grid.get(this.cellKey(e.x,e.z));if(!r)return 0;for(let i of r){if(i.r<=0)continue;let r=Z(e.x-i.x,this.tile),a=e.y-(i.y+i.r*.5),o=Z(e.z-i.z,this.tile),s=Math.hypot(r,a,o)||.001,c=s-i.r-t;if(n=Math.max(n,1-Ty(c/(t*2+2))),c>=0)continue;let l=r/s,u=a/s,d=o/s;e.x-=l*c,e.y-=u*c,e.z-=d*c;let f=e.vx*l+e.vy*u+e.vz*d;f<0&&(e.vx-=f*l,e.vy-=f*u,e.vz-=f*d)}return n}clearance(){return this.stage.micro?this.traits.size*1.02:this.traits.size*(this.traits.swim>.5?.2:.1)}dist(e,t){return Math.hypot(Z(e.x-t.x,this.tile),e.y-t.y,Z(e.z-t.z,this.tile))}at(e,t,n){return yv(this.stage,this.layout,this.clock,e,t,n,this.tmp)}bearing(e){return(this.posture?.posture?.[e]??0)*this.fold}get open(){return this.posture?.posture?.closed?1-this.fold:1}get guard(){return Math.max(this.traits.armour,this.bearing(`guard`))}get senses(){return 1+((this.posture?.posture?.sense??1)-1)*this.fold}trace(e,t,n,r,i){this.traces.length>40&&this.traces.shift(),this.traces.push({kind:e,x:t.x,y:t.y,z:t.z,age:0,life:r,r:n,seed:this.rng.next(),of:t.sp?.id??`you`,...i?{to:i}:{}})}fade(e){for(let t of this.traces)t.age+=e;for(;this.traces.length&&this.traces[0].age>this.traces[0].life;)this.traces.shift();for(let[t,n]of this.cool)this.cool.set(t,Math.max(0,n-e))}postures(e,t){let n=e.hold&&this.abilities.includes(e.hold)?e.hold:null;n&&!this.posture&&(this.posture=n);let r=this.posture?.posture;if(!r)return;let i=n===this.posture;if(this.fold=Ty(this.fold+(i?t:-t)/r.time),r.ground&&this.fold>.03&&this.fold<.97&&(this.stir-=t)<=0){this.stir=.16;let e=this.you,t=this.traits.size,n=this.layout.field.height(e.x,e.z);this.trace(`dust`,{x:e.x+this.rng.range(-.3,.3)*t,y:n+.05*t,z:e.z+this.rng.range(-.3,.3)*t},t*this.rng.range(.16,.3),2.6)}!i&&this.fold===0&&(this.posture=null)}between(e){let t=this.you,n=this.radius(e),r=this.dist(e,t)||1,i=n;if(!this.stage.micro&&e.sp.way!==`fixed`){let a=Math.max(n,e.size*.45),o=Math.abs(Z(t.x-e.x,this.tile)*e.hx+(t.y-e.y)*e.hy+Z(t.z-e.z,this.tile)*e.hz)/r;i=n*a/Math.hypot(n*o,a*Math.sqrt(Math.max(0,1-o*o)))}return r-i-this.body.radius}gap(e,t){return this.between(t)-(e.strike?.reach??0)*this.traits.size}refusal(e){let t=e.strike,n=this.you;return t?(this.cool.get(e.id)??0)>0?`Not ready yet`:n.energy<t.energy+1?`Too little energy`:t.kind===`dash`&&n.stamina<.22?`Out of breath`:null:null}perform(e,t,n){let r=e.strike;if(!r||!this.abilities.includes(e)||this.refusal(e)||this.fold>.5)return;let i=this.you,a=this.traits,o=this.stage.micro,s=this.creatures.find(e=>e.id===t)??null;if((r.kind===`stun`||r.kind===`pull`)&&(!s||s.state===`held`||this.gap(e,s)>0))return;i.energy-=r.energy,this.cool.set(e.id,r.wait);let c=0;switch(r.kind){case`stun`:{c=1;let e=r.power??a.sting,t=!r.venom||this.opts.genome.includes(r.venom);this.trace(`dart`,i,a.size*.1,o?.5:.35,s),o||this.trace(`blood`,s,Math.min(s.size,a.size)*.1,1.2),s.numb=Ty(9*e*(t?1:.3)/s.sp.health,.45,9),s.health-=e*.6*(1-(s.sp.armour??0)),s.notice=0,s.full=Math.max(s.full,7+e*.25),this.scare(s,i.x,i.z,s.numb+2),s.health<=0&&(this.edible(s)?Object.assign(s,{health:1,numb:14}):this.replace(s)),i.grace=Math.max(i.grace,.8);break}case`pull`:c=1,i.jaw=1,i.bite=.5,this.edible(s)&&this.fits(s)&&this.partnerDeed()!==s.sp.id?this.tug={c:s,t:.5}:this.edible(s)&&(s.health-=(a.bite*1.5+4)*(1-(s.sp.armour??0)),this.trace(`blood`,s,Math.min(s.size,a.size)*.16,1.5),s.health<=0?this.swallow(s):this.scare(s,i.x,i.z,1.5));break;case`cloud`:{let e=r.reach*a.size;this.trace(`cloud`,i,e,6);for(let t of this.creatures)!t.sp.hunts?.includes(`you`)||this.dist(t,i)-this.radius(t)>e||(c++,t.notice=0,t.full=Math.max(t.full,13),t.health-=a.sting*.3,t.sp.way!==`fixed`&&this.scare(t,i.x,i.z,3));i.grace=Math.max(i.grace,2);break}case`reel`:this.reeling.t=1.4,this.reeling.r=r.reach*a.size;for(let e of this.particles)c<14&&this.dist(e,i)<this.reeling.r&&(c++,this.trace(`reel`,i,a.size*.05,1.2,e));break;case`dash`:{c=1;let e=n.mx,t=i.onLand||a.swim<.3?0:n.my,s=n.mz,l=Math.hypot(e,t,s);l<.1&&([e,t,s,l]=r.back?[-i.hx,-i.hy,-i.hz,1]:[i.hx,i.hy,i.hz,1]);let u=a.speed*(o?2.7:2.6)*(i.onLand?.3+.7*a.support:1)/l;if(!r.back){let n=i.hx*s-i.hz*e;i.bend=Math.sign(n||1)*9,Object.assign(i,{hx:e/l,hy:t/l,hz:s/l})}Object.assign(this.rush,{t:o?.55:.34,x:e*u,y:t*u,z:s*u}),i.stamina=Math.max(0,i.stamina-.22),this.trace(`swirl`,i,a.size*(o?1.4:.3),.9)}}this.events.push({type:`use`,id:e.id,hits:c})}shares(e){return r2.has(e.sp.id)&&n2.has(this.lineage.id)&&e.sp.id!==this.partnerDeed()}mixedWith(e){return this.mixed.has(e.id)}touching(e){return this.dist(e,this.you)<e.size+this.traits.size*(1.35+2*this.traits.reach)}swap(e,t){let n=e<0?null:this.creatures.find(t=>t.id===e);!n||!this.shares(n)||this.mixed.has(e)||!this.touching(n)?(this.linked=Math.max(0,this.linked-t),this.partner=null):(this.partner=n,n.numb=Math.max(n.numb,.3),this.linked+=t/2.4,this.linked<1||(this.linked=0,this.partner=null,this.mixed.add(e),this.borrowed=Math.min(3,this.borrowed+1),this.you.energy=Math.max(1,this.you.energy-6),this.events.push({type:`swap`,species:n.sp.id}),this.you.virus<=0&&this.rng.chance(.12*(1-this.traits.immunity))&&(this.you.virus=.01,this.events.push({type:`infected`}))))}get variety(){return this.traits.mutation*(1+.2*this.borrowed)}spawn(e,t,n,r){let{rng:i,layout:a}=this,o=this.tile/2,s=0,c=0,l=0;for(let t=0;t<50&&(s=i.range(-o,o),c=i.range(-o,o),l=a.field.height(s,c),!(!(Math.hypot(Z(s-this.you.x,this.tile),Z(c-this.you.z,this.tile))<r+e.size[1]*(e.hunts?1.2:.6))&&this.suits(e,l)&&this.free(s,l+1,c,this.stage.micro?e.size[1]:e.size[1]*.2)));t++);let u=e.shoal?Math.floor(t/15):t;if(e.shoal){let t=this.creatures.find(t=>t.sp===e&&t.shoal===u&&t.state!==`dead`);t&&this.dist(t,this.you)>r&&(s=t.x+i.gauss()*4,c=t.z+i.gauss()*4,l=a.field.height(s,c))}let d=i.range(...e.size),f=e.band[0],p=e.band[1],m=l+(e.way===`crawl`||e.way===`fixed`?0:i.range(f,p))+(this.stage.micro?d:0),h=i.range(0,Math.PI*2),g=(e,t)=>Ty((e??1)*Math.exp(i.gauss()*t),.7,1.6);return{id:this.nextId++,sp:e,x:s,y:this.stage.id===`delta`&&!e.land?Math.min(m,-.4):Math.min(m,this.stage.ceiling-1),z:c,vx:0,vy:0,vz:0,hx:Math.cos(h),hy:0,hz:Math.sin(h),bend:0,size:d,health:e.health,gSpeed:g(n?.gSpeed,n?.05:.07),gWary:g(n?.gWary,n?.06:.1),hue:i.next(),state:`roam`,target:-2,timer:i.range(0,4),full:i.range(0,(e.digest??0)*.6),notice:0,stamina:1,gx:Math.cos(h),gy:0,gz:Math.sin(h),phase:i.range(0,6.28),jaw:0,age:0,shoal:u,numb:0}}replace(e){let t=this.creatures.filter(t=>t.sp===e.sp&&t!==e&&t.state!==`dead`),n=null;if(t.length){let e=this.rng.pick(t),r=this.rng.pick(t),i=e=>(e.gSpeed-1)*.7+(e.gWary-1)*.35;n=this.rng.chance(Ty(.5+(i(r)-i(e))*1.5))?e:r}Object.assign(e,this.spawn(e.sp,e.shoal*(e.sp.shoal?15:1),n,62));let r=this.posture?.posture?.draw;r&&this.fold>.5&&e.sp.crowd&&e.sp.energy>0&&this.rng.chance(e2)&&this.bring(e,r*this.traits.size)}genes(e){let t=this.creatures.filter(t=>t.sp.id===e);return t.length?{speed:t.reduce((e,t)=>e+t.gSpeed,0)/t.length,wary:t.reduce((e,t)=>e+t.gWary,0)/t.length}:null}setGenes(e,t){for(let n of this.creatures)n.sp.id===e&&(n.gSpeed=Ty(n.gSpeed*t.speed,.7,1.6),n.gWary=Ty(n.gWary*t.wary,.7,1.6))}scatter(e,t){let{rng:n,layout:r}=this,i=this.you?.x??0,a=this.you?.z??0,o=0,s=0;for(let c=0;c<8;c++){let c=n.range(0,6.28),l=Math.sqrt(n.range((t/wy)**2,.98))*wy;if(o=i+Math.cos(c)*l,s=a+Math.sin(c)*l,!e.plume)break;let u=Math.max(...r.plumes.map(e=>Math.exp(-(((Math.hypot(Z(o-e.x,this.tile),Z(s-e.z,this.tile))/e.width-2)/1.6)**2))));if(n.chance(.22+.78*u))break}o=Z(o,this.tile),s=Z(s,this.tile);let c=r.field.height(o,s)+e.band[0]+(e.band[1]-e.band[0])*n.next()**1.5;return{x:o,y:Math.min(c,this.stage.ceiling-1),z:s,r:n.range(...e.radius),seed:n.next()}}particleKind(e){for(let t of this.lineage.particles){if(e<t.count)return t;e-=t.count}return this.lineage.particles[0]}step(e){if(this.fade(xy),!this.you.alive){this.time+=xy,this.others(xy);return}let t=xy;this.time+=t,this.clock=mv(this.stage,this.time,this.opts.age,this.start),yv(this.stage,this.layout,this.clock,this.you.x,this.you.y,this.you.z,this.here),this.postures(e,t),e.use&&this.perform(e.use,e.target,e),this.swap(e.link,t),this.move(e,t),this.feed(e,t),this.live(t),this.others(t),this.advance(t),this.scentTimer-=t,this.scentTimer<=0&&(this.scentTimer=.25,this.smell())}move(e,t){let n=this.you,r=this.traits,i=this.stage.micro,{mx:a,my:o,mz:s}=e,c=Math.hypot(a,o,s);c>1&&(a/=c,o/=c,s/=c,c=1),this.posture&&(c*=1-this.fold);let l=this.layout.field.height(n.x,n.z)+this.clearance(),u=this.here.water===0;n.onLand=this.stage.id===`delta`&&l>-r.size*.12;let d=r.swim<.3||n.onLand;if(d&&(o=0),c>.05){let e=Math.hypot(a,o,s)||1,c=a/e,l=o/e,u=s/e,d=r.turn*(n.onLand?.6:1)*t*(i?2.2:1.5),f=Math.atan2(n.hz,n.hx),p=Ty(d/(Math.acos(Ty(n.hx*c+n.hy*l+n.hz*u,-1,1))+1e-4));n.hx+=(c-n.hx)*p+(p<1?-n.hz*.001:0),n.hy+=(l-n.hy)*p,n.hz+=(u-n.hz)*p;let m=Math.hypot(n.hx,n.hy,n.hz)||1;n.hx/=m,n.hy/=m,n.hz/=m;let h=Math.atan2(n.hz,n.hx)-f;h>Math.PI&&(h-=Math.PI*2),h<-Math.PI&&(h+=Math.PI*2),n.bend+=(h/t-n.bend)*Math.min(1,t*7)}else n.bend*=1-Math.min(1,t*5);let f=e.burst&&c>.1&&n.stamina>.02&&n.energy>0;n.stamina=Ty(n.stamina+(f?-t/4.2:t/9*(1.6-.6*Ty(n.effort*1.5))));let p=r.speed*(f?r.burst:1);n.energy<=0&&(p*=.5),n.handling>0&&i&&(p*=.75),n.onLand&&(p*=.1+.62*r.support);let m=!d&&r.swim<.7?1-Ty((n.y-l)/(r.size*(1+5*r.swim))):1,h=p*c,g=i?14:n.onLand?9:f?3.4:2.1,_=n.hx*h,v=(d?0:n.hy*h)*(n.hy>0?m:1),y=n.hz*h,b=this.rush;if(b.t>0){b.t-=t;let e=Math.min(1,t*26);n.vx+=(b.x-n.vx)*e,n.vy+=(b.y-n.vy)*e,n.vz+=(b.z-n.vz)*e}else n.vx+=(_-n.vx)*Math.min(1,g*t),n.vy+=(v-n.vy)*Math.min(1,g*t),n.vz+=(y-n.vz)*Math.min(1,g*t);!i&&(d||r.swim<1)&&!(e.my>.2&&m>.2)&&(n.vy-=t*(u?22:7)),n.effort=Math.hypot(n.vx,n.vy,n.vz)/Math.max(.1,r.speed);let x=this.posture?.posture,S=x?.ground?this.fold:0;!i&&x?.closed&&(n.vy-=t*6*this.fold);let C=(i?1:.6)*(1-S);if(n.x+=(n.vx+this.here.flowX*C)*t,n.y+=(n.vy+this.here.flowY*C*+!d+(x?.rise??0)*this.fold)*t,n.z+=(n.vz+this.here.flowZ*C)*t,i){let e=.16/Math.sqrt(r.size)*Math.sqrt(t);n.x+=this.rng.gauss()*e,n.y+=this.rng.gauss()*e,n.z+=this.rng.gauss()*e}let w=this.collide(n,this.body.radius),T=this.layout.field.height(n.x,n.z)+this.clearance();S&&(n.y+=(T-n.y)*Math.min(1,t*4)*S),n.y<T&&(n.y=T,n.vy=Math.max(0,n.vy)),d&&n.y>T&&(n.y=Math.max(T,n.y-t*(u?30:r.speed*1.4)));let E=this.stage.id===`delta`?Math.max(T,-r.size*.1):this.stage.ceiling-(i?.2:r.size*.1);n.y>E&&(n.y=E,n.vy=Math.min(0,n.vy)),n.x=Z(n.x,this.tile),n.z=Z(n.z,this.tile);let D=1-Ty(n.effort*1.4);n.cover=Ty(Math.max(w*.8,Ey(3.5,.3,(n.y-T)/r.size)*.35)+D*.2*(w>0?1:.4)),n.pitch+=(Math.asin(Ty(n.hy,-1,1))-n.pitch)*Math.min(1,t*5);let O=Math.hypot(n.vx,n.vy,n.vz);n.phase+=t*Math.PI*2*(i?.5+.35*O:.35+1.5*O/r.size);let k=this.here.water;k!==this.lastWater&&this.stage.id===`delta`&&this.events.push({type:`splash`,out:k===0}),this.lastWater=k}feed(e,t){let n=this.you,r=this.traits,i=this.lineage,a=this.here,o=this.open;if(i.fuel){let e=a.fuel;n.energy+=5.4*r.uptake*r.yield*(e/(.26/r.affinity+e))*o*t}(i.light||r.light>0)&&(n.energy+=r.light*r.yield*(a.light/(.22+a.light))*o*t),i.graze&&o>.5&&this.grazeMat(t),n.handling=Math.max(0,n.handling-t),n.handling===0&&n.prey>0&&(n.prey=Math.max(0,n.prey-t*1.5)),n.bite=Math.max(0,n.bite-t),n.jaw+=(+(n.bite>.32)-n.jaw)*Math.min(1,t*18);let s=this.body.radius*(this.stage.micro?1+r.reach:1.8+r.reach*2.4),c=this.time*.35,l=this.reeling,u=(this.posture?.posture?.draw??0)*r.size;l.t=Math.max(0,l.t-t);let d=Math.max(l.t>0?l.r:0,u*this.fold),f=l.t>0?9:4.5*this.fold,p=l.t>0?d:d*1.6,m=Math.max(6,p+1);for(let e=0;e<this.particles.length;e++){let i=this.particles[e],l=i.seed*40;i.x+=(Math.sin(c+l)*.35+a.flowX*.5)*t,i.y+=Math.cos(c*1.3+l*1.7)*.22*t,i.z+=Math.sin(c*.8+l*2.3)*.35*t;let u=Z(i.x-n.x,this.tile),h=Z(i.z-n.z,this.tile);if(u>m||u<-m||h>m||h<-m){u*u+h*h>2916&&(this.particles[e]=this.scatter(this.particleKind(e),34));continue}let g=i.y-n.y,_=u*u+g*g+h*h;if(d>0&&_<p*p){let e=Math.max(t2,Math.min(1,1.5-Math.sqrt(_)/d))*f*t/(Math.sqrt(_)||1);i.x-=u*e,i.y-=g*e,i.z-=h*e}if(o<.5||_>(s+i.r)**2)continue;let v=this.particleKind(e),y=v.id===`mineral`?Ty(.55+.45*r.affinity,.4,1.35):1;this.gain(v.energy,v.matter*y),this.events.push({type:`eat`,what:v.id,x:i.x,y:i.y,z:i.z,big:!1}),this.particles[e]=this.scatter(v,26)}u&&this.sift(u,t),this.tug&&this.drag(t),o>.5&&this.catch_(e,t),n.energy=Math.min(n.energy,this.body.storage),n.pool=Math.min(n.pool,60*this.body.scale)}bring(e,t){let n=this.rng.range(0,6.28),r=t*this.rng.range(1.05,1.9),i=this.you;return e.x=Z(i.x+Math.cos(n)*r,this.tile),e.z=Z(i.z+Math.sin(n)*r,this.tile),e.y=Math.max(this.layout.field.height(e.x,e.z)+.3,i.y+this.rng.range(-.3,.5)*t),e}sift(e,t){let n=this.you;for(let r of this.creatures){if(!r.sp.crowd||!this.edible(r)||!this.fits(r))continue;let i=Z(r.x-n.x,this.tile),a=r.y-n.y,o=Z(r.z-n.z,this.tile),s=Math.hypot(i,a,o)||1;if(s>e*1.9)continue;let c=5.5*this.fold*Math.min(1,1.6-s/(e*1.4))*t/s;c<=0||(r.x-=i*c,r.y-=a*c,r.z-=o*c)}}drag(e){let{c:t}=this.tug,[n,r,i]=this.mouth(),a=Math.min(1,e*14);t.x=Z(t.x+Z(n-t.x,this.tile)*a,this.tile),t.y+=(r-t.y)*a,t.z=Z(t.z+Z(i-t.z,this.tile)*a,this.tile),t.numb=Math.max(t.numb,.2),((this.tug.t-=e)<=0||!this.edible(t))&&(this.tug=null)}gain(e,t){let n=this.you,r=this.traits;n.energy=Math.min(this.body.storage,n.energy+e*r.yield*(.6+.4*r.digest)),n.pool+=t*r.digest}grazeMat(e){let t=this.you;this.matRes;let n=this.traits;if(!(this.matVersion++&31)){let e=32*xy*.006*(.4+this.here.light);for(let t=0;t<this.mat.length;t++)this.mat[t]=Math.min(1,this.mat[t]+e*(.15+this.mat[t]))}if(t.y>this.layout.field.height(t.x,t.z)+this.clearance()*2.5)return;let r=this.matCell(t.x,t.z),i=this.mat[r],a=Math.min(i,.2*(.5+.5*Ty(t.effort*2))*(1+.5*n.reach)*e);i<.06||(this.mat[r]=i-a,this.gain(a*44,a*38))}matCell(e,t){let n=this.matRes,r=Math.floor((e/this.tile%1+1)%1*n);return Math.floor((t/this.tile%1+1)%1*n)*n+r}mouth(){let e=this.you,t=this.stage.micro?.35:.42;return[e.x+e.hx*this.traits.size*t,e.y+e.hy*this.traits.size*t,e.z+e.hz*this.traits.size*t]}radius(e){return this.stage.micro?e.size:e.size*.17}edible(e){return e.sp.energy>0&&e.state!==`held`&&e.state!==`dead`}fits(e){return e.size<=this.traits.size*this.traits.gape*(this.stage.micro?1.25:1.05)}catch_(e,t){let n=this.you,r=this.traits,i=this.stage.micro,[a,o,s]=this.mouth(),c=i?r.size*(.75+r.reach):r.size*(.13+.2*r.reach),l=e.act&&n.bite<=0;if(l&&(n.bite=.62,!i)){let e=r.speed*(n.onLand?.25:.75);n.vx+=n.hx*e,n.vy+=n.onLand?0:n.hy*e,n.vz+=n.hz*e}let u=null,d=1e9;for(let e of this.creatures){if(!this.edible(e))continue;let t=Math.hypot(Z(e.x-a,this.tile),e.y-o,Z(e.z-s,this.tile))-this.radius(e)-c;t<d&&(d=t,u=e)}if(!u){l&&this.events.push({type:`bite`,hit:!1});return}let f=this.partnerDeed();if(f&&u.sp.id===f){d<0&&!this.held&&(this.held=u,u.state=`held`);return}let p=l?r.size*.22:0;if(d<p&&this.fits(u)&&n.handling<=0)this.swallow(u);else if(l){if(d<p&&r.bite>0){let e=r.bite*(1-(u.sp.armour??0))*(.85+.3*this.rng.next());u.health-=e,u.stamina=Math.max(u.stamina,.5),this.events.push({type:`bite`,hit:!0,what:u.sp.id}),this.trace(`blood`,u,Math.min(u.size,r.size)*(i?.5:.16),1.5),u.sp.sting&&this.hurt(u.sp.sting*.5,`stung`,u.sp.id),u.health<=0?this.swallow(u):this.scare(u,n.x,n.z,2.5)}else this.events.push({type:`bite`,hit:!1})}}swallow(e){let t=this.you,n=(e.size/((e.sp.size[0]+e.sp.size[1])/2))**2;this.gain(e.sp.energy*n,e.sp.matter*n),t.handling=this.stage.micro?.5+1.1*(e.size/this.traits.size/Math.max(.1,this.traits.gape))/this.traits.digest:.4,t.prey=Ty(e.size/this.traits.size,.12,.6),t.preyKind=e.sp.id,t.jaw=1;let r=e.size/this.traits.size;r>.3&&!this.stage.micro&&this.trace(`blood`,e,e.size*.18,1.6),this.events.push({type:`eat`,what:e.sp.id,x:e.x,y:e.y,z:e.z,big:!0},{type:`kill`,what:e.sp.id,ratio:r});for(let e of this.deeds)e.t.deed.kind===`hunt`&&r>=e.t.deed.ratio&&(e.progress+=1/e.t.deed.count);this.replace(e)}hurt(e,t,n){let r=this.you;if(!r.alive||e<=0)return;let i=e*this.harm;r.health-=i;let a=t+(n??``),o=(this.hurtTally.get(a)??0)+i;o>5||i>3?(this.events.push({type:`hurt`,cause:t,amount:o,...n?{by:n}:{}}),this.hurtTally.set(a,0)):this.hurtTally.set(a,o),r.health<=0&&(r.health=0,r.alive=!1,this.events.push({type:`death`,cause:t,...n?{by:n}:{}}))}live(e){let t=this.you,n=this.traits,r=this.lineage,i=this.here,a=this.body;t.grace=Math.max(0,t.grace-e);let o=this.open,s=1-this.bearing(`seal`),c=r.light&&i.light<.1?.75:1,l=this.stage.micro?.35*t.effort:.4*t.effort+.28*t.effort**3,u=t.onLand?1+1.4*(1-n.support):1;if(t.energy-=(.95*a.upkeep*c*(1-this.bearing(`thrift`))+l*a.scale**1.2*u)*e,t.energy<=0)t.energy=0,this.hurt(3.2*e,`starved`);else if(t.health<a.maxHealth&&t.virus<=0){let r=Math.min(a.maxHealth-t.health,n.repair*e*(t.energy>a.storage*.25?1:.35));t.health+=r,t.energy-=r*.12}if(t.biomass<1&&t.pool>0&&t.energy>a.storage*.18){let r=this.together?2.3:1,i=a.matter*(this.together?.55:1),s=n.growth*r*Ty(.35+t.pool/(22*a.scale)),c=Math.min(s*o*e,t.pool/i,1-t.biomass);t.biomass+=c,t.pool-=c*i,t.energy-=c*42*a.scale}if(t.biomass>=1&&!this.readyTold&&(this.together?this.addCells():(this.readyTold=!0,this.events.push({type:`ready`}))),i.temperature>n.heat&&this.hurt((i.temperature-n.heat)*1.1*s*e,`heat`),r.oxygen===`poison`&&i.oxygen>n.oxygen&&this.hurt((i.oxygen-n.oxygen)*26*s*e,`oxygen`),i.uv>.02&&this.stage.micro&&this.hurt(Math.max(0,i.uv*15-1.4)*(1-n.shade)*s*e,`uv`),r.oxygen===`need`){let o=.042*(.6+.65*Math.min(1.2,t.effort)+1.1*Math.max(0,t.effort-1.05))*a.scale**.35,s=r.graze?.42*i.light*this.mat[this.matCell(t.x,t.z)]*Ey(6,0,t.y-this.layout.field.height(t.x,t.z)):0,c=i.water?.098*n.gills*(i.oxygen+s):0,l=i.water?0:.066*n.lungs*(.45+.55*n.support);t.oxygen=Ty(t.oxygen+((c+l)*(1-this.bearing(`stifle`))-o)*e),t.oxygen<=0&&this.hurt(7*e,`suffocated`),this.gulpTimer-=e;let u=this.stage.id===`reef`?this.stage.ceiling:this.stage.id===`delta`?0:1e9;if(i.water&&n.lungs>.15&&t.y>u-n.size*.32&&this.gulpTimer<=0){this.gulpTimer=2.6,t.oxygen=Ty(t.oxygen+.55*n.lungs),this.events.push({type:`gulp`});for(let e of this.deeds)e.t.deed.kind===`gulp`&&(e.progress+=1/e.t.deed.count)}}i.water===0?(t.moisture=Ty(t.moisture-.03*(1-n.skin)*(.55+.75*i.light)*s*e),t.moisture<=0&&this.hurt(6*e,`dried`)):t.moisture=Ty(t.moisture+e*.22),t.virus>0&&(t.virus+=e,this.hurt(6.5*e,`virus`),this.rng.chance((.05+.62*n.immunity)*e)&&(t.virus=0,this.events.push({type:`cured`})))}addCells(){let e=this.you;e.cells*=2,e.biomass=.12,this.events.push({type:`cells`,count:e.cells});let t=this.traits;this.traits={...t,size:t.size*1.17,gape:t.gape/1.1,speed:t.speed*.96,reach:t.reach+.12,digest:t.digest*1.2},this.body={...this.body,radius:this.traits.size};for(let t of this.deeds)t.t.deed.kind===`cells`&&(t.progress=Math.log2(e.cells)/Math.log2(t.t.deed.count))}stayTogether(){!this.together&&this.deeds.some(e=>e.t.deed.kind===`cells`)&&(this.together=!0,this.readyTold=!1,this.you.biomass>=1&&this.addCells())}get colony(){return this.together}partnerDeed(){for(let e of this.deeds)if(e.t.deed.kind===`engulf`&&e.progress<1)return e.t.deed.species;return null}advance(e){let t=this.you,n=this.traits;if(this.held){let r=this.held,i=Math.min(1,e*3);r.x=Z(r.x+Z(t.x+t.hx*n.size*.3-r.x,this.tile)*i,this.tile),r.y+=(t.y+t.hy*n.size*.3-r.y)*i,r.z=Z(r.z+Z(t.z+t.hz*n.size*.3-r.z,this.tile)*i,this.tile),t.preyKind=r.sp.id,t.prey=Math.min(.45,t.prey+e)}for(let r of this.deeds){if(r.progress>=1)continue;let i=r.t.deed,a=r.progress,o=this.layout.field.height(t.x,t.z);switch(i.kind){case`rise`:t.y>=i.height?r.progress+=e/i.seconds:r.progress=Math.max(0,r.progress-e/i.seconds/2);break;case`engulf`:this.held&&(r.progress+=e/i.seconds);break;case`strand`:t.y>this.stage.ceiling-1.7&&(r.progress+=e/i.seconds);break;case`float`:t.y>o+n.size*3&&(r.progress+=e/i.seconds);break;case`settle`:t.y<o+n.size*2.4+.5?r.progress+=e/i.seconds:r.progress=Math.max(0,r.progress-e/i.seconds/3);break;case`walk`:{let a=Math.hypot(t.vx,t.vz),s=this.stage.id===`delta`;(s?this.here.water===0:t.y<o+n.size*.7)?r.progress+=a*e/n.size/i.distance:s&&(r.progress=Math.max(0,r.progress-e*.05));break}case`evade`:this.creatures.some(e=>e.state===`hunt`&&e.target===-1&&this.dist(e,t)<34+e.size)&&(r.progress+=e/i.seconds)}r.progress=Math.min(1,r.progress),a<1&&r.progress>=1&&this.events.push({type:`deed`,id:r.t.id})}for(let e of this.deeds)e.progress>1&&(e.progress=1)}get done(){return this.deeds.filter(e=>e.progress>=1-1e-6).map(e=>e.t)}scare(e,t,n,r){let i=Z(e.x-t,this.tile),a=Z(e.z-n,this.tile),o=Math.hypot(i,a)||1,s=this.rng.range(-.7,.7);e.state=`flee`,e.timer=r,e.gx=i/o-a/o*s,e.gz=a/o+i/o*s,e.gy=e.sp.way===`swim`||e.sp.way===`tumble`?this.rng.range(-.25,.4):0}visibility(){let e=this.you;return(.42+.58*Ty(e.effort)+.25*Ty(e.effort-1))*(1-this.traits.stealth)*(1-.6*e.cover)*(.75+.25*Math.min(1.6,this.body.scale))*(1-this.bearing(`hide`))*(1-.45*Math.min(1,this.company/6))}decide(e,t){let n=e.sp,r=this.you,i=this.rng,a=this.dist(e,r);if(a<26+e.size&&!this.met.has(n.id)&&(this.met.add(n.id),this.events.push({type:`met`,species:n.id})),n.wary){let t=null,o=1e9,s=n.wary*e.gWary;if(r.alive&&this.edible(e)&&(this.traits.bite>0||e.size<=this.traits.size*this.traits.gape*1.25)){let n=a-this.body.radius-this.radius(e);n<s*(.55+.6*Ty(r.effort,0,1.4))*(1-this.traits.stealth*.8)*(1-.9*this.bearing(`hide`))&&(t=r,o=n)}for(let r of this.creatures){if(r.state!==`hunt`||!r.sp.hunts?.includes(n.id))continue;let i=this.dist(r,e)-r.size*(this.stage.micro?1:.4);i<s*1.5&&i<o&&(t=r,o=i)}if(t){this.scare(e,t.x,t.z,i.range(.9,1.7));return}}if(n.hunts&&e.full<=0){let i=n.sense*(.55+.45*this.here.light),o=-2,s=0;if(r.alive&&n.hunts.includes(`you`)&&r.grace<=0&&(this.stage.id!==`delta`||n.land||this.here.water!==0)){let c=this.traits.size<=e.size*n.gape*1.25||n.bite>0,l=i*this.visibility()*(e.state===`hunt`?1.7:1),u=Math.max(0,a-e.size*(this.stage.micro?1:.42)),d=.45+.55*Ey(-.5,.35,(Z(r.x-e.x,this.tile)*e.hx+(r.y-e.y)*e.hy+Z(r.z-e.z,this.tile)*e.hz)/(a||1)),f=this.traits.size>e.size*n.gape*1.6&&this.stage.micro;e.notice=c&&!f&&u<l*d?Math.min(1.2,e.notice+(.5+2*(1-u/(l*d)))*t):Math.max(0,e.notice-(.4+1.8*this.bearing(`hide`))*t),(e.notice>=1||e.state===`hunt`&&e.target===-1&&e.notice>.35)&&(o=-1,s=1.4/(4+u))}else e.notice=Math.max(0,e.notice-.8*t);for(let t of this.creatures){if(t===e||t.state===`dead`||t.state===`held`||!n.hunts.includes(t.sp.id)||t.size>e.size*n.gape*1.5)continue;let r=this.dist(e,t);if(r>i*.62)continue;let a=1/(6+r);a>s&&(s=a,o=t.id)}if(o!==-2&&e.stamina>(e.state===`hunt`?.05:.55)){o===-1&&(e.state!==`hunt`||e.target!==-1)&&this.events.push({type:`noticed`,by:n.id}),e.state=`hunt`,e.target=o;return}}if((e.state===`hunt`||e.state===`flee`&&e.timer<=0||e.state===`rest`&&e.timer<=0)&&(e.state=`roam`,e.target=-2,e.timer=0),e.state===`roam`){if(e.timer<=0){e.timer=i.range(1.5,6);let t=i.range(-1.3,1.3),r=Math.cos(t),a=Math.sin(t),o=Math.hypot(e.hx,e.hz)||1;if(e.gx=(e.hx*r-e.hz*a)/o,e.gz=(e.hx*a+e.hz*r)/o,e.gy=i.range(-.28,.28),i.chance(.18)&&!n.shoal&&(e.state=`rest`,e.timer=i.range(.8,3)),n.likes){let t=-1e9;for(let r=0;r<4;r++){let r=i.range(0,6.28),a=i.range(-.7,.7),o=this.at(e.x+Math.cos(r)*7,e.y+a*7,e.z+Math.sin(r)*7),s=n.likes===`oxygen`?-Math.abs(o.oxygen-.6):n.likes===`light`?o.light-o.uv:-o.light-o.oxygen*.5;s>t&&(t=s,e.gx=Math.cos(r),e.gz=Math.sin(r),e.gy=a)}}}n.shoal&&this.school(e)}}school(e){let t=0,n=0,r=0,i=0,a=0,o=0,s=0,c=0,l=0,u=0;for(let d of this.creatures){if(d===e||d.sp!==e.sp||d.shoal!==e.shoal)continue;let f=Z(d.x-e.x,this.tile),p=d.y-e.y,m=Z(d.z-e.z,this.tile),h=Math.hypot(f,p,m)+.001;if(h>34)continue;u++,t+=f,n+=p,r+=m,i+=d.hx,a+=d.hy,o+=d.hz;let g=e.size*1.5;if(h<g){let e=(g-h)/g/h;s-=f*e,c-=p*e,l-=m*e}}u&&(e.gx=e.gx*.5+i/u*.9+t/u*.075+s*2.4,e.gy=e.gy*.4+a/u*.4+n/u*.06+c*2.2,e.gz=e.gz*.5+o/u*.9+r/u*.075+l*2.4)}others(e){this.think+=e;let t=this.think>=Cy;t&&(this.think=0);let n=this.you,r=this.stage.micro,i=this.layout.field;for(let a of this.creatures){if(a.state===`held`)continue;let o=a.sp;if(a.age+=e,a.timer-=e,a.full=Math.max(0,a.full-e),a.jaw=Math.max(0,a.jaw-e*1.6),a.numb>0){a.numb-=e;let t=1-Math.min(1,e*(r?9:2.5));a.vx*=t,a.vy=a.vy*t-(r?0:e*1.5),a.vz*=t,a.x=Z(a.x+a.vx*e,this.tile),a.y=Math.max(i.height(a.x,a.z)+(o.way===`fixed`?0:this.radius(a)),a.y+a.vy*e),a.z=Z(a.z+a.vz*e,this.tile),a.notice=0;continue}if(o.id===`phage`){this.virusDrift(a,e);continue}t&&(o.crowd&&this.dist(a,n)>66&&this.recall(a),this.decide(a,Cy));let s=o.speed*a.gSpeed,c=a.gx,l=a.gy,u=a.gz;if(a.state===`rest`&&(s*=.12),a.state===`flee`)s*=o.burst*(.6+.4*a.stamina),a.stamina=Math.max(0,a.stamina-e/5);else if(a.state===`hunt`){let t=a.target===-1?n:this.creatures.find(e=>e.id===a.target);if(!t)a.state=`roam`;else{let i=r?0:a.size*.4,d=Z(t.x-a.x,this.tile),f=t.y-a.y,p=Z(t.z-a.z,this.tile),m=Math.hypot(d,f,p)||1,h=Math.min(.6,m/30);d+=t.vx*h,f+=t.vy*h,p+=t.vz*h,c=d/m,l=f/m,u=p/m,s*=1+(o.burst-1)*Ey(0,.25,a.stamina)*Ey(o.sense,o.sense*.5,m),a.stamina=Math.max(0,a.stamina-e/8),m<a.size*.9+i&&(a.jaw=Math.min(1,a.jaw+e*4.5)),this.strike(a,t===n?null:t),a.stamina<=0&&(a.state=`rest`,a.timer=2,a.full=Math.max(a.full,7),a.notice=0)}}else a.stamina=Math.min(1,a.stamina+e/7);if(a.state===`dead`)continue;if(o.way===`fixed`){this.tentacles(a,e);continue}let d=Math.hypot(c,l,u)||1,f=o.way===`crawl`,p=f?0:l/d,m=o.turn*e*(a.state===`flee`?1.5:1),h=Math.atan2(a.hz,a.hx),g=Ty(a.hx*(c/d)+a.hy*p+a.hz*(u/d),-1,1),_=Ty(m/(Math.acos(g)+.001));a.hx+=(c/d-a.hx)*_,a.hy+=(p-a.hy)*_,a.hz+=(u/d-a.hz)*_;let v=Math.hypot(a.hx,a.hy,a.hz)||1;a.hx/=v,a.hy/=v,a.hz/=v;let y=Math.atan2(a.hz,a.hx)-h;y>Math.PI&&(y-=Math.PI*2),y<-Math.PI&&(y+=Math.PI*2),a.bend+=(y/e-a.bend)*Math.min(1,e*5);let b=Math.min(1,e*(r?9:2.4));if(a.vx+=(a.hx*s-a.vx)*b,a.vy+=(a.hy*s-a.vy)*b,a.vz+=(a.hz*s-a.vz)*b,a.x+=a.vx*e,a.y+=a.vy*e,a.z+=a.vz*e,r&&a.size<1.4){let t=.2*Math.sqrt(e/a.size);a.x+=this.rng.gauss()*t,a.y+=this.rng.gauss()*t,a.z+=this.rng.gauss()*t}this.collide(a,this.radius(a));let x=i.height(a.x,a.z);if(f)a.y=x+(r?a.size*.72:0);else{let t=x+(r?a.size:0)+Math.max(o.band[0],r?0:a.size*.16),n=Math.min(x+o.band[1],this.stage.ceiling-(r?a.size:1),this.stage.id===`delta`?-a.size*.12:1e9);a.y<t&&(a.y+=(t-a.y)*Math.min(1,e*5),a.gy=Math.abs(a.gy)+.05),a.y>n&&a.state!==`hunt`?(a.y+=(n-a.y)*Math.min(1,e*1.5),a.gy=-Math.abs(a.gy)-.05):a.y>n+6&&(a.y=n+6),this.stage.id===`delta`&&(a.y=Math.min(a.y,-a.size*.1))}this.stage.id===`delta`&&this.shore(a,x,e),a.x=Z(a.x,this.tile),a.z=Z(a.z,this.tile);let S=Math.hypot(a.vx,a.vy,a.vz);a.phase+=e*Math.PI*2*(r?.6+.3*S:.3+1.5*S/a.size)}}shore(e,t,n){if(!(e.sp.land?t<.25:t>-.55-e.size*.16))return;let r=this.layout.field,i=r.height(e.x+3,e.z)-r.height(e.x-3,e.z),a=r.height(e.x,e.z+3)-r.height(e.x,e.z-3),o=Math.hypot(i,a)||1,s=e.sp.land?1:-1;e.gx=s*i/o,e.gz=s*a/o,e.x+=e.gx*n*7,e.z+=e.gz*n*7,e.state===`hunt`&&(e.state=`roam`,e.notice=0,e.full=Math.max(e.full,3)),e.timer=2}strike(e,t){let n=this.stage.micro,r=this.you,i=e.sp,a=n?0:.42,o=e.x+e.hx*e.size*a,s=e.y+e.hy*e.size*a,c=e.z+e.hz*e.size*a;if(t){if(Math.hypot(Z(t.x-o,this.tile),t.y-s,Z(t.z-c,this.tile))>(n?e.size+t.size*.5:e.size*.1+this.radius(t)))return;e.full=(i.digest??8)*this.rng.range(.8,1.3),e.state=`rest`,e.timer=1.5,e.jaw=1,this.replace(t);return}if(this.posture?.posture?.ground&&this.bearing(`hide`)>.7||Math.hypot(Z(r.x-o,this.tile),r.y-s,Z(r.z-c,this.tile))>(n?e.size*.95+this.traits.size*.6:e.size*.09+this.body.radius*1.1)||r.grace>0)return;e.jaw=1;let l=this.deeds.find(e=>e.t.deed.kind===`swallowed`&&e.t.deed.species===i.id);if(l){l.progress=1,this.events.push({type:`deed`,id:l.t.id}),e.full=30,e.state=`rest`,e.timer=3,r.grace=30;return}let u=this.bearing(`guard`)>.7;this.hurt(i.bite*(1-this.guard)*this.rng.range(.85,1.15),n?`digested`:`eaten`,i.id),!n&&!u&&this.trace(`blood`,r,this.traits.size*.2,1.8);let d=(this.stage.micro?9:7+this.traits.speed)*(u?.3:1);r.vx+=e.hz*d*(this.rng.chance(.5)?1:-1)+e.hx*d*.4,r.vz+=-e.hx*d*.4+e.hz*d*.4,r.grace=1.3,r.stamina=Math.max(r.stamina,.55),u?(this.events.push({type:`spared`,by:i.id}),e.full=16,e.state=`rest`,e.timer=1.6,e.notice=0,r.grace=2.5):this.traits.sting>0?(e.health-=this.traits.sting,e.full=5+this.traits.sting*.35,e.notice=0,this.scare(e,r.x,r.z,1.5+this.traits.sting*.08),e.health<=0&&this.replace(e)):(e.full=n?3:5.5,e.state=`rest`,e.timer=1.4,e.notice=.5)}tentacles(e,t){let n=this.you;if(e.phase+=t,!e.sp.sting||!n.alive)return;let r=Math.hypot(Z(n.x-e.x,this.tile),Z(n.z-e.z,this.tile))<e.size*.36+this.body.radius&&n.y<e.y+e.size*1.25;e.notice+=(+!!r-e.notice)*Math.min(1,t*3),e.jaw=e.notice,r&&n.grace<=0&&(this.hurt(e.sp.sting*(1-this.guard),`stung`,e.sp.id),n.grace=1.1,n.vx*=.35,n.vz*=.35)}suits(e,t){return this.stage.id===`delta`?e.land?t>=.3:t<-1.2-(e.way===`swim`?e.size[0]*.35:0):!0}recall(e){let{rng:t,you:n,tile:r}=this,{field:i}=this.layout,a=e.sp.shoal?this.creatures.find(t=>t!==e&&t.sp===e.sp&&t.shoal===e.shoal&&t.state!==`dead`&&Math.abs(this.dist(t,n)-54)<12):void 0;for(let o=0;o<12;o++){let o=t.range(0,6.28),s=t.range(46,62),c=Z(a?a.x+t.gauss()*3:n.x+Math.cos(o)*s,r),l=Z(a?a.z+t.gauss()*3:n.z+Math.sin(o)*s,r),u=i.height(c,l);if(this.suits(e.sp,u)){Object.assign(e,{x:c,z:l,y:e.sp.way===`crawl`&&!this.stage.micro?u:Math.min(this.stage.ceiling-1,u+e.size+t.range(e.sp.band[0],e.sp.band[1]))}),this.stage.id===`delta`&&!e.sp.land&&(e.y=Math.min(e.y,-e.size*.15));return}}}virusDrift(e,t){let n=this.you,r=1.5*Math.sqrt(t);e.x+=this.rng.gauss()*r,e.y+=this.rng.gauss()*r*.7,e.z+=this.rng.gauss()*r;let i=this.layout.field.height(e.x,e.z);e.y<i+.4&&(e.y=i+.4),e.y>i+e.sp.band[1]&&(e.y-=t);let a=this.dist(e,n);if(a<12&&this.met.add(`phage`),a<this.traits.size+.25&&n.alive&&n.grace<=0){let t=.75*(1-.55*this.traits.armour)*(1-this.bearing(`seal`));n.virus<=0&&this.rng.chance(t)&&(this.rng.chance(this.traits.immunity*.75)?this.events.push({type:`cured`}):(n.virus=.01,this.events.push({type:`infected`}))),this.replace(e)}else a>66&&(this.recall(e),e.y=Math.max(this.layout.field.height(e.x,e.z)+1,n.y+this.rng.range(-12,12))),e.x=Z(e.x,this.tile),e.z=Z(e.z,this.tile),e.phase+=t}smell(){let e=this.you,t=this.traits,n=[],r=t.sense*this.senses,i=this.abilities.find(e=>e.shoal)?.shoal;if(this.company=i?this.creatures.filter(t=>t.sp.id===i&&t.state!==`dead`&&this.dist(t,e)<11).length:0,this.lineage.fuel){let i=this.here.fuel,a=0,o=0,s=0;for(let n=0;n<26;n++){let c=n%8*.785,l=n<8?0:n<16?.6:n<24?-.6:n===24?1:-1,u=Math.cos(c)*(Math.abs(l)===1?0:1),d=Math.sin(c)*(Math.abs(l)===1?0:1);for(let n of[.35,.7,1]){let c=this.at(e.x+u*r*n,Math.max(this.layout.field.height(e.x+u*r*n,e.z+d*r*n)+1,e.y+l*r*n),e.z+d*r*n);if(c.temperature>t.heat-2||this.lineage.oxygen===`poison`&&c.oxygen>t.oxygen)continue;let f=c.fuel/(1+n*.25);f>i+.01&&(i=f,a=u*r*n,o=l*r*n,s=d*r*n)}}(a||o||s)&&n.push({kind:`fuel`,x:e.x+a,y:e.y+o,z:e.z+s,strength:Ty(i)})}let a=[];for(let t of this.particles){let n=this.dist(t,e);n<r&&a.push({kind:`food`,x:t.x,y:t.y,z:t.z,strength:1-n/r})}let o=this.partnerDeed()??this.deeds.map(e=>e.t.deed.kind===`swallowed`?e.t.deed.species:null).find(Boolean)??null,s=Math.max(r,t.vision),c=this.deeds.find(e=>e.t.deed.kind===`hunt`&&e.progress<1)?.t.deed;for(let r of this.creatures){let i=this.dist(r,e)-this.radius(r);if(o===r.sp.id||c?.kind===`hunt`&&this.edible(r)&&!r.sp.hunts?.includes(`you`)&&r.size>=c.ratio*t.size)i<s*2.4&&n.push({kind:`deed`,x:r.x,y:r.y,z:r.z,strength:Ty(1.2-i/(s*2.4))});else if(!(i>s)){if(r.sp.hunts?.includes(`you`)||r.sp.id===`phage`||r.sp.sting){let e=1-i/s;if(r.sp.id===`phage`&&i>s*.5)continue;n.push({kind:`danger`,x:r.x,y:r.y,z:r.z,strength:Ty(e*(r.state===`hunt`&&r.target===-1?1.6:.8))})}else if(this.edible(r)&&(r.size<=t.size*t.gape*1.1||t.bite>0)){if(r.sp.land&&t.support<.3&&this.layout.field.height(r.x,r.z)>.2)continue;a.push({kind:`food`,x:r.x,y:r.y,z:r.z,strength:1-i/s})}}}a.sort((e,t)=>t.strength-e.strength),n.push(...a.slice(0,this.senses>1.4?9:5)),this.scents=n}},a2=class{rnd;heading=0;rise=0;timer=0;input=Sy();goal=null;depth=null;constructor(e){this.rnd=e}act(e){let t=e.you,n=e.traits,r=e.lineage,i=e.here,a=this.input;if(a.act=!1,a.burst=!1,this.timer-=1/60,this.timer<=0){let t=!e.scents.some(e=>e.kind===`food`||e.kind===`fuel`);this.timer=(2+this.rnd()*4)*(t?2.5:1),this.heading+=(this.rnd()-.5)*(t?1.1:1.8),this.rise=(this.rnd()-.5)*.5}let o=Math.cos(this.heading)*.8,s=this.rise,c=Math.sin(this.heading)*.8,l=e.layout.field.height(t.x,t.z),u=t.y-l,d=e.stage.micro,f=e.deeds.find(e=>e.t.id===this.goal&&e.progress<1)?.t.deed,p=(n,r,i,a)=>{let l=Z(n-t.x,e.tile),u=r-t.y,d=Z(i-t.z,e.tile),f=Math.hypot(l,u,d)||1;return o+=l/f*a,s+=u/f*a,c+=d/f*a,f},m=t.energy/e.body.storage,h={food:t.pool<30?2.4:.9,fuel:m<.85?2.2:.6},g=!1;for(let r of e.scents)if(r.kind===`food`&&!g){g=!0;let e=p(r.x,r.y,r.z,h.food+(m<.4?1.5:0));!d&&e<n.size*1.1&&(a.act=t.bite<=0),!d&&e<n.size*6&&t.stamina>.5&&(a.burst=!0)}else if(r.kind===`fuel`)p(r.x,r.y,r.z,h.fuel);else if(r.kind===`deed`&&f&&(f.kind===`engulf`||f.kind===`swallowed`))p(r.x,r.y,r.z,4);else if(r.kind===`deed`&&f?.kind===`hunt`&&!g&&t.health>e.body.maxHealth*.35){g=!0;let e=p(r.x,r.y,r.z,4);e<n.size*1.2+1&&(a.act=t.bite<=0),e<n.size*6&&t.stamina>.4&&(a.burst=!0)}i.temperature>n.heat-6&&(s+=0,o=-o*.2,this.flee(e,a));let _=this.depth===null;if(!_)s+=Math.max(-2.5,Math.min(2.5,(this.depth-t.y)*.25));else if(r.light){let n=this.lightHeight(e);s+=Math.max(-1.6,Math.min(1.6,(n-t.y)*.12))}if(r.oxygen===`poison`){if(i.oxygen>n.oxygen*.85&&!(f?.kind===`engulf`&&t.health>50)){let n=e.layout.field,r=n.height(t.x+9,t.z)-n.height(t.x-9,t.z),i=n.height(t.x,t.z+9)-n.height(t.x,t.z-9),a=Math.hypot(r,i)||1;o-=r/a*2.6,c-=i/a*2.6,s-=1.6}}else d&&!r.light&&_&&u>16&&(s-=.7);r.graze&&_&&f?.kind!==`float`?s=-.8:!d&&!f&&_&&(u>n.size*5&&(s-=.5),u<n.size*.6&&n.swim>.5&&(s+=.4)),e.stage.id===`reef`&&(i.oxygen<.6&&(s+=1.8),n.lungs>.3&&(t.oxygen<.55||f?.kind===`gulp`)&&(s+=3)),e.stage.id===`delta`?this.delta(e,(e,t,n)=>{o+=e,s+=t,c+=n},f?.kind===`walk`):f?.kind===`walk`&&(o*=1.5,s=-1,c*=1.5),f?.kind===`rise`&&(s+=6),f?.kind===`strand`&&(s+=6),f?.kind===`settle`&&(s=u>n.size*1.6?-4:-.6),f?.kind===`float`&&(s+=u<n.size*4?3:.2);let v=!1;for(let r of e.scents){if(r.kind!==`danger`)continue;let i=Z(t.x-r.x,e.tile),l=t.y-r.y,u=Z(t.z-r.z,e.tile),p=Math.hypot(i,l,u)||1,m=r.strength>.5||p<n.size*3+3,h=m?7*r.strength:1.6*r.strength;if(f?.kind===`swallowed`||f?.kind===`evade`&&p>n.size*3)continue;let g=e.creatures.find(e=>e.x===r.x&&e.z===r.z),_=g&&g.hx*u-g.hz*i<0?-1:1,y=p<16?1.3:.4;o+=i/p*h-u/p*h*y*_,s+=l/p*h*.7,c+=u/p*h+i/p*h*y*_,p<26&&!d&&r.strength>.3&&(v=!0),m&&t.stamina>.1&&!(d&&r.strength<.7)&&(a.burst=!0)}if(v){let r=30,i=0,a=0;for(let o of e.layout.rocks){if(o.r<n.size*.3)continue;let s=Z(o.x-t.x,e.tile),c=Z(o.z-t.z,e.tile),l=Math.hypot(s,c);l<r&&([r,i,a]=[l,s,c])}r<30&&(o+=i/r*3,c+=a/r*3,--s)}let y=Math.hypot(o,s,c)||1;return a.mx=o/y,a.my=s/y,a.mz=c/y,a}flee(e,t){let n=1e9,r=0,i=0;for(let t of e.layout.plumes){let a=Z(e.you.x-t.x,e.tile),o=Z(e.you.z-t.z,e.tile),s=Math.hypot(a,o);s<n&&([n,r,i]=[s,a/(s||1),o/(s||1)])}this.heading=Math.atan2(i,r),this.timer=.6,t.burst=e.you.stamina>.2}lightHeight(e){let t=e.you,n=t.y,r=-1e9;for(let i=6;i<e.stage.ceiling-2.5;i+=4){let a=e.at(t.x,i,t.z),o=a.light*3-Math.max(0,a.uv*15-1.4)*(1-e.traits.shade)*1.2-Math.abs(i-t.y)*.004;o>r&&([r,n]=[o,i])}return e.clock.sun<0?Math.min(n,e.stage.ceiling*.35):n}delta(e,t,n){let r=e.you,i=e.layout.field,a=i.height(r.x+5,r.z)-i.height(r.x-5,r.z),o=i.height(r.x,r.z+5)-i.height(r.x,r.z-5),s=Math.hypot(a,o)||1,c=e.scents.some(e=>e.kind===`food`),l=e.lineage.id===`arachnid`,u=r.moisture<.45||e.here.water===0&&r.oxygen<.35,d=0;n?d=r.moisture>.25&&r.oxygen>.2?5:-5:u?d=-6:l&&!c?d=r.moisture>.8?2.2:0:!l&&(e.here.water===0||r.onLand&&e.traits.support<.3&&!c)&&(d=-3),t(a/s*d,e.here.water&&r.oxygen<.6?2.5:e.here.water&&e.layout.field.height(r.x,r.z)<-3?-.2:0,o/s*d)}choose(e,t,n,r){let i=by[e.lineage.id],a=x0(i,r.needs),o=n.filter(e=>a.includes(e)),s=e=>{let n=i.nodes.find(t=>t.id===e);return a.some(r=>!t.includes(r)&&(n.excludes?.includes(r)||i.nodes.find(e=>e.id===r).excludes?.includes(e)))};return o.length?o[0]:n.filter(e=>!s(e))[0]??null}},o2=new Set([`feed`,`rest`,`follow`,`level`,`take`,`swap`]),s2=e=>o2.has(e.kind)||e.kind===`use`&&!e.ability.strike&&!e.ability.posture?.guard&&!((e.ability.posture?.hide??0)>.8),c2=e=>!!e.strike&&e.strike.kind!==`stun`&&e.strike.kind!==`pull`,l2=(e,t)=>!!e&&!!t&&e.kind===t.kind&&(e.kind!==`use`||t.kind!==`use`||e.ability===t.ability);function u2(e,t){let n=Math.max(e.traits.sense*e.senses,e.traits.vision)+e.traits.size,r=null,i=1e9;for(let a of e.creatures){if(a.state===`dead`||a.state===`held`||a.numb>1||a.sp.id===e.partnerDeed())continue;let o=!!a.sp.hunts?.includes(`you`);if(!(e.edible(a)&&(e.fits(a)||e.traits.bite>0)||o&&t.strike?.kind===`stun`))continue;let s=e.dist(a,e.you)-e.radius(a);if(s>n)continue;let c=s-(o&&a.state===`hunt`&&a.target===-1?1e3:0);c<i&&([i,r]=[c,a])}return r}var d2=.72,f2=.15,p2=(e,t,n)=>e<t?t:e>n?n:e,m2=[0,.35,-.35,.75,-.75,1.2,-1.2,1.7,-1.7,2.3,-2.3],h2=class{queue=[];hand=null;home=null;park=!1;starving=!1;instinct=!0;depth=null;doing={what:`wait`,by:`instinct`};bot;out=Sy();t=0;best=1e9;stall=0;patience=0;alarm=0;fear=null;look=0;turn=0;lift=0;spot=null;constructor(e){this.bot=new a2(e)}get order(){return this.queue[0]??null}lead(e){e&&!this.hand&&(this.queue.length=0,this.shelter=this.depth=null,this.begin()),!e&&this.hand&&(this.begin(),this.park=!0,this.patience=.6),this.hand=e}give(e,t=!1){if(e.kind===`use`&&c2(e.ability)&&!t)this.snap=e.ability;else{if(this.shelter=this.home=null,this.park=!1,!t)this.queue.length=0;else if(this.queue.length>=6)return;this.queue.push(e),this.queue.length===1&&this.begin()}}drop(e){this.queue.splice(e,1),e===0&&this.begin(),this.park=!this.queue.length,this.patience=1}clear(){this.queue.length=0,this.shelter=null,this.park=!0,this.begin()}begin(){this.t=this.stall=this.look=this.turn=this.lift=0,this.best=1e9,this.spot=this.mate=null}act(e){let t=this.decide(e);if(this.snap){t.use=this.snap,this.snap=null;let n=this.threat(e);n&&t.use.strike.kind===`dash`&&this.away(e,n,t)}return t}snap=null;shelter=null;safe=0;away(e,t,n){let r=e.you,i=Z(r.x-t.x,e.tile),a=r.y-t.y,o=Z(r.z-t.z,e.tile),s=Math.hypot(i,a,o)||1,c=t.hx*o-t.hz*i<0?-.6:.6;n.mx=(i-o*c)/s,n.my=Math.max(-.2,a/s*.6),n.mz=(o+i*c)/s}reflex(e,t,n){let r=e.you,i=e.traits,a=e.between(t),o=e.stage.micro?1.5+t.sp.speed*.3:i.size+t.sp.speed*.45;if(a>o*1.7)return!1;for(let s of e.abilities)if(s.reflex===`danger`){if(s.posture){if(t.sp.speed<i.speed*.85||s.posture.stifle&&r.oxygen<.4||s.posture.ground&&r.y>e.layout.field.height(r.x,r.z)+e.clearance()+i.size)continue;return this.shelter=s,this.safe=0,!0}a>o||n.use||e.refusal(s)||s.strike.kind===`stun`&&e.gap(s,t)>0||(n.use=s,n.target=t.id,s.strike.kind===`dash`&&this.away(e,t,n))}return!1}decide(e){let t=this.out,n=e.you;t.mx=t.my=t.mz=0,t.burst=t.act=!1,t.hold=t.use=null,t.target=t.link=-2,this.bot.depth=this.depth,this.bot.goal=null;let r=this.queue[0];if(this.hand)return this.alarm=0,this.doing={what:`steer`,by:`order`},this.follow(e,this.hand,t),t;if(this.instinct){let i=this.threat(e);if(i?(this.fear=i,this.alarm=1.3):this.alarm=Math.max(0,this.alarm-xy),this.shelter){if(this.safe=i&&e.dist(i,n)-e.radius(i)<e.traits.size*6+6?0:this.safe+xy,this.safe>3.5||n.oxygen<.22&&this.shelter.posture.stifle)this.shelter=null;else return this.doing={what:`use`,ability:this.shelter,by:`instinct`},t.hold=this.shelter,t}if(this.alarm>0&&this.fear&&(!r||s2(r)))return this.home&&(this.park=!0),this.doing={what:`flee`,of:this.fear.sp.id,by:`instinct`},this.copy(this.bot.act(e),1,!0),i&&this.reflex(e,i,t)&&(t.mx=t.my=t.mz=0,t.hold=this.shelter),t}else this.alarm=0,this.shelter=null;if(r)return this.t+=xy,this.doing={what:r.kind,by:`order`},this.carry(e,r,t)&&(this.queue.shift(),this.begin(),this.park=!this.queue.length,this.park&&r.kind===`go`&&([this.park,this.home]=[!1,{x:r.x,y:r.y,z:r.z}]),this.patience=1),t;if(this.park&&(this.park=!1,this.home={x:n.x,y:this.depth??n.y,z:n.z}),this.doing={what:`wait`,by:this.instinct?`instinct`:`order`},this.patience-=xy,!this.instinct||this.patience>0)return this.hold(e,t),t;if(this.dormant(e))return this.doing={what:`use`,ability:this.asleep,by:`instinct`},t.hold=this.asleep,t;if((this.sniff-=.016666666666666666)<=0&&(this.sniff=.25,this.harm=this.risk(e,n.x,n.y,n.z,!1)-this.risk(e,n.x,n.y,n.z,!0)),this.harm>.05)return this.doing.what=`leave`,this.home&&(this.park=!0),this.escape(e,t);let i=e.here.water?.098*e.traits.gills*e.here.oxygen>.0265*e.body.scale**.35:!1;this.winded=e.lineage.oxygen===`need`&&i&&n.oxygen<(this.winded?.55:.25);let a=n.energy<e.body.storage*.4||n.moisture<.4||!i&&n.oxygen<.4;return n.pool>this.pool+.5&&(this.nap=5.5),this.pool=n.pool,this.nap-=xy,this.winded||this.nap>0&&!a?(this.doing.what=n.handling>.05&&n.preyKind?`digest`:this.winded?`rest`:`wait`,this.doing.what===`digest`&&(this.doing.of=n.preyKind),this.hold(e,t),t):(this.starving=n.energy<e.body.storage*(this.starving?.5:f2),this.home&&!this.starving?(this.doing.what=`stay`,this.nibble(e,t,this.home),t):(this.doing.what=`feed`,this.copy(this.bot.act(e),a?1:d2,a)))}nibble(e,t,n){let r=e.you,i=e.traits,a=e.stage.micro,o=a?4+i.size*2.5:i.size*2,s=null,c=1e9;for(let t of e.scents){if(t.kind!==`food`||e.dist(t,n)>o)continue;let i=e.dist(t,r);i<c&&([c,s]=[i,t])}s&&r.handling<=.05?(this.steer(e,t,s.x,s.y,s.z,{k:d2}),t.act=!a&&c<i.size*1.1&&r.bite<=0):e.dist(r,n)>Math.max(1.2,i.size*.9)&&this.steer(e,t,n.x,n.y,n.z,{k:.6,slow:i.size*1.5})}follow(e,t,n){let r=e.you,i=e.traits,a=e.stage.micro,o=t.id===void 0?void 0:e.creatures.find(e=>e.id===t.id&&e.state!==`dead`&&e.state!==`held`),s=a?.35:.42,c=t=>Math.hypot(Z(t.x-r.x-r.hx*i.size*s,e.tile),t.y-r.y-r.hy*i.size*s,Z(t.z-r.z-r.hz*i.size*s,e.tile))-e.radius(t);if(o?this.chase(e,o,n,!e.edible(o)):this.steer(e,n,t.x,t.y,t.z,{slow:i.size*(a?1.2:.9),brave:!0,hurry:!!t.hurry}),t.hurry&&(n.burst=!0),a||r.bite>0||r.handling>0)return;let l=i.size*(.3+.2*i.reach);n.act=o&&e.edible(o)?c(o)<l:e.creatures.some(t=>e.edible(t)&&e.fits(t)&&!t.sp.sting&&c(t)<l*.8)}dormant(e){let t=e.you.energy/e.body.storage,n=e.scents.some(e=>e.kind===`food`||e.kind===`fuel`);if(this.asleep)(e.lineage.light?e.clock.sun>.08:n||t<.03)&&(this.asleep=null);else{let r=e.abilities.find(e=>e.reflex===`hunger`);r&&(e.lineage.light?e.clock.sun<-.05&&t<.35:t<.14&&!n)&&(this.asleep=r)}return!!this.asleep}asleep=null;sniff=0;harm=0;winded=!1;nap=0;pool=0;escape(e,t){let n=e.you,r=e.traits,i=e.layout.field,a=r.swim<.3||n.onLand;if(this.way<=0||!this.refuge){this.way=.6;let t=1e9;for(let r=0;r<16;r++)for(let o of[4,10,20,34])for(let s of a?[0]:[-.6,0,.6,-9]){let a=r/16*Math.PI*2,c=n.x+Math.cos(a)*o,l=n.z+Math.sin(a)*o,u=p2(s===-9?0:n.y+s*o,i.height(c,l)+e.clearance()+.5,e.stage.ceiling-1),d=this.risk(e,c,u,l,!1)+this.risk(e,(c+n.x)/2,(u+n.y)/2,(l+n.z)/2,!1)*.5+o*.02;d<t&&([t,this.refuge]=[d,{x:c,y:u,z:l}])}}this.way-=xy;let o=this.refuge;return this.steer(e,t,o.x,o.y,o.z,{hurry:this.harm>.8,brave:!0}),t}way=0;refuge=null;copy(e,t,n){let r=this.out;return r.mx=e.mx*t,r.my=e.my*t,r.mz=e.mz*t,r.act=e.act,r.burst=e.burst&&n,r}threat(e){let t=Math.max(e.traits.sense,e.traits.vision)*1.3,n=null,r=t;for(let t of e.creatures){if(t.state!==`hunt`||t.target!==-1)continue;let i=e.dist(t,e.you)-t.size*(e.stage.micro?1:.42);i<r&&([r,n]=[i,t])}return n}hold(e,t){if(this.depth===null)return;let n=this.depth-e.you.y;Math.abs(n)>e.traits.size*.6&&this.climb(e,t,Math.sign(n),.6)}climb(e,t,n,r){let i=Math.atan2(e.you.hz,e.you.hx)+.5;t.mx=Math.cos(i)*.55*r,t.mz=Math.sin(i)*.55*r,t.my=n*.83*r}steer(e,t,n,r,i,a={}){let o=e.you,s=e.traits,c=s.swim<.3||o.onLand,l=Z(n-o.x,e.tile),u=c?0:r-o.y,d=Z(i-o.z,e.tile),f=Math.hypot(l,u,d);if(f<.001)return 0;this.look-=xy,this.look<=0&&(this.look=.12,this.around(e,l/f,u/f,d/f,f,!!a.brave||this.risk(e,n,r,i,!1)-this.risk(e,n,r,i,!0)>1.5,c));let p=Math.cos(this.turn),m=Math.sin(this.turn),h=(l*p-d*m)/f,g=(l*m+d*p)/f,_=c?0:p2(u/f+this.lift,-1,1),v=Math.hypot(h,_,g)||1,y=(a.k??1)*(a.slow?p2(f/a.slow,.18,1):1),b=(e.stage.micro?1:.6)/s.speed,x=e.here;return t.mx=h/v*y-x.flowX*b,t.my=c?0:_/v*y-x.flowY*b,t.mz=g/v*y-x.flowZ*b,t.burst=!!a.hurry&&y>.9,f}around(e,t,n,r,i,a,o){let s=e.you,c=e.body.radius,l=Math.min(i,c*1.6+e.traits.speed*.25),u=Math.min(i,c*3+e.traits.speed*.9),d=1e9,f=0,p=0;for(let i of o?[0]:[0,.7,-.7])for(let c of m2){let m=Math.abs(c)*.8+Math.abs(i)*.7-(c*this.turn>0?.25:0)-(i&&i===this.lift?.2:0);if(m>=d)continue;let h=Math.cos(c),g=Math.sin(c),_=t*h-r*g,v=t*g+r*h,y=o?0:n+i,b=Math.hypot(_,y,v)||1;for(let t of[l,u])m+=this.risk(e,s.x+_/b*t,s.y+y/b*t,s.z+v/b*t,a)*(t===l?1:.6);m<d&&([d,f,p]=[m,c,i])}this.turn=f,this.lift=p}risk(e,t,n,r,i){let a=e.traits,o=e.lineage,s=e.body.radius,c=0;for(let i of e.layout.rocks){if(i.r<=0)continue;let a=Z(t-i.x,e.tile),o=Z(r-i.z,e.tile),l=Math.hypot(a,n-(i.y+i.r*.5),o)-i.r-s;l<0&&(c+=Math.min(3,1.5-l/s))}if(i)return c;let l=e.at(t,n,r);l.temperature>a.heat-4&&(c+=1.6+(l.temperature-a.heat)*.12),o.oxygen===`poison`&&l.oxygen>a.oxygen&&(c+=(l.oxygen-a.oxygen)*5),e.stage.micro&&(c+=Math.max(0,l.uv*15-1.4)*(1-a.shade)*.35),o.oxygen===`need`&&l.water&&l.oxygen<.3&&(c+=(.3-l.oxygen)*5);for(let i of e.creatures){let a=i.sp.sting&&i.sp.way===`fixed`,o=i.sp.hunts?.includes(`you`);if(!a&&!o)continue;let l=Math.hypot(Z(t-i.x,e.tile),o&&!a?n-i.y:0,Z(r-i.z,e.tile)),u=a?i.size*.42+s*1.5:e.radius(i)*1.5+s+1.5;l<u&&(c+=2.5*(1.4-l/u))}return c}carry(e,t,n){let r=e.you,i=e.traits,a=e.stage.micro;switch(t.kind){case`go`:{this.t<.025&&this.settle(e,t);let r=this.steer(e,n,t.x,t.y,t.z,{...t.hurry?{hurry:!0}:{},slow:i.size*(a?1:.8)});return this.depth!==null&&(this.depth=null),r<i.size*(a?.55:.45)||this.stuck(r)}case`level`:{this.depth=t.y;let a=t.y-r.y;return Math.abs(a)<i.size*.8||i.swim<.3||r.onLand?!0:(this.climb(e,n,Math.sign(a),1),this.stuck(Math.abs(a)))}case`take`:{if(!e.particles.includes(t.grain))return!0;let r=this.steer(e,n,t.grain.x,t.grain.y,t.grain.z);return this.stuck(r)}case`eat`:case`meet`:{let o=e.creatures.find(e=>e.id===t.id);if(!o||o.state===`dead`||o.state===`held`)return!0;this.doing.of=o.sp.id;let s=this.chase(e,o,n,t.kind===`meet`);if(t.kind===`eat`){let t=a?.35:.42,s=Math.hypot(Z(o.x-r.x-r.hx*i.size*t,e.tile),o.y-r.y-r.hy*i.size*t,Z(o.z-r.z-r.hz*i.size*t,e.tile))-e.radius(o);n.act=!a&&r.bite<=0&&r.handling<=0&&s<i.size*(.3+.2*i.reach)}return s>Math.max(i.sense,i.vision)*2.5+20}case`follow`:{let r=e.creatures.find(e=>e.id===t.id);return!r||r.state===`dead`||this.along(e,r,n)>Math.max(i.sense,i.vision)*2.5+20}case`use`:return this.use(e,t,n);case`swap`:{let r=e.creatures.find(e=>e.id===t.id);return!r||r.state===`dead`||r.state===`held`||e.mixedWith(r)?!0:(this.doing.of=r.sp.id,n.link=r.id,!e.touching(r)&&this.chase(e,r,n,!0)>Math.max(i.sense,i.vision)*2.5+20)}case`avoid`:{let a=e.creatures.find(e=>e.id===t.id);if(!a||a.state===`dead`)return!0;this.doing.of=a.sp.id;let o=e.dist(a,r)-e.radius(a),s=a.state===`hunt`&&a.target===-1;if(s)this.copy(this.bot.act(e),1,!0);else{let t=12/Math.max(1,o);this.steer(e,n,r.x+Z(r.x-a.x,e.tile)*t,r.y+(r.y-a.y)*t*.4,r.z+Z(r.z-a.z,e.tile)*t)}return!s&&o>(a.sp.hunts?.includes(`you`)?a.sp.sense*1.15:14)+i.size}case`feed`:return this.copy(this.bot.act(e),1,!1),!1;case`hide`:return this.cover(e,t,n);case`rest`:return this.hold(e,n),r.stamina>.98&&r.health>e.body.maxHealth*.98&&this.t>6||this.t>45||r.energy<e.body.storage*.12;case`breathe`:{let t=e.stage.id===`delta`?0:e.stage.ceiling;if(i.lungs<=.15||e.here.water===0)return!0;let a=t-r.y;return a>i.size*.3?this.climb(e,n,1,1):this.steer(e,n,r.x+r.hx*6,t,r.z+r.hz*6,{k:.3}),r.oxygen>.97&&a<i.size*.35}case`deed`:{let n=e.deeds.find(e=>e.t.id===t.id);return!n||n.progress>=1||(this.bot.goal=t.id,this.bot.depth=null,this.copy(this.bot.act(e),1,!0),!1)}}}along(e,t,n){let r=e.you,i=e.traits;this.doing.of=t.sp.id;let a=i.size*1.3+t.size*(e.stage.micro?1.7:.8)+1,o=e.dist(t,r);if(o>a)this.steer(e,n,t.x-t.hx*a*.6,t.y,t.z-t.hz*a*.6,{slow:a*.7,hurry:o>a*4&&r.stamina>.6});else{let e=p2(Math.hypot(t.vx,t.vy,t.vz)/i.speed,0,1);n.mx=t.hx*e,n.my=t.hy*e,n.mz=t.hz*e}return o}use(e,t,n){let r=e.you,i=e.traits,a=t.ability,o=a.posture;if(this.doing.ability=a,a.shoal){if(!this.mate||this.mate.state===`dead`||this.look<=0&&e.dist(this.mate,r)>12){this.mate=null;for(let t of e.creatures)t.sp.id===a.shoal&&t.state!==`dead`&&(!this.mate||e.dist(t,r)<e.dist(this.mate,r))&&(this.mate=t)}return!this.mate||(this.along(e,this.mate,n),!1)}if(o){let t=e.layout.field.height(r.x,r.z)+e.clearance();return o.ground&&e.fold===0&&r.y>t+i.size*.5?(this.t=0,this.steer(e,n,r.x+r.hx*2,t,r.z+r.hz*2,{brave:!0}),this.stuck(r.y-t)):(n.hold=a,o.stifle&&r.oxygen<.18?!0:o.rise?r.y>e.stage.ceiling-2:o.draw||o.thrift?!1:o.sense&&!o.hide?this.t>10:(this.threat(e)&&(this.t=0),this.t>16))}if(c2(a))return n.use=a,!0;let s=t.id===void 0?u2(e,a):e.creatures.find(e=>e.id===t.id);if(!s||s.state===`dead`||s.state===`held`)return!0;t.id=s.id,this.doing.of=s.sp.id;let c=e.refusal(a);if(c&&(e.cool.get(a.id)??0)<=0)return!0;let l=Z(s.x-r.x,e.tile),u=s.y-r.y,d=Z(s.z-r.z,e.tile),f=Math.hypot(l,u,d)||1,p=a.strike.kind===`stun`||(l*r.hx+u*r.hy+d*r.hz)/f>.4;return!c&&p&&e.gap(a,s)<=0?(n.use=a,n.target=s.id,!e.edible(s)||!(e.fits(s)||i.bite>0)||(this.queue[0]={kind:`eat`,id:s.id},this.begin(),!1)):this.chase(e,s,n,!0)>Math.max(i.sense,i.vision)*2.5+20}mate=null;settle(e,t){let n=e.body.radius;for(let r of e.layout.rocks){if(r.r<=0)continue;let i=Z(t.x-r.x,e.tile),a=t.y-(r.y+r.r*.5),o=Z(t.z-r.z,e.tile),s=Math.hypot(i,a,o)||1,c=r.r+n*1.3;s>=c||(t.x=r.x+i/s*c,t.y=r.y+r.r*.5+a/s*c,t.z=r.z+o/s*c)}t.y=Math.max(t.y,e.layout.field.height(t.x,t.z)+e.clearance())}stuck(e){return e<this.best-.05?(this.best=e,this.stall=0):this.stall+=xy,this.stall>4.5}chase(e,t,n,r){let i=e.you,a=e.traits,o=e.dist(t,i),s=Math.min(.8,o/Math.max(1,a.speed*1.5));return this.steer(e,n,t.x+t.vx*s,t.y+t.vy*s,t.z+t.vz*s,{brave:r}),n.burst=o<a.size*5+t.size&&i.stamina>(this.sprint?.04:.45),this.sprint=n.burst,o}sprint=!1;cover(e,t,n){let r=e.you,i=e.traits,a=e.body.radius;if(!this.spot){let n=t.rock,o=60;if(!n)for(let t of e.layout.rocks){if(t.r<i.size*.3)continue;let a=Math.hypot(Z(t.x-r.x,e.tile),Z(t.z-r.z,e.tile))-t.r;a<o&&([o,n]=[a,t])}let s=this.threat(e)??e.creatures.filter(e=>e.sp.hunts?.includes(`you`)).sort((t,n)=>e.dist(t,r)-e.dist(n,r))[0];if(n){let t=s??{x:n.x*2-r.x,z:n.z*2-r.z},i=Math.atan2(Z(n.z-t.z,e.tile),Z(n.x-t.x,e.tile)),o=n.r*.92+a*1.1,c=n.x+Math.cos(i)*o,l=n.z+Math.sin(i)*o;this.spot={x:c,z:l,y:Math.max(n.y+n.r*.2,e.layout.field.height(c,l)+e.clearance())}}else{let t=1e9,n=r.x,i=r.z;for(let a=0;a<24;a++){let o=a*2.4,s=2+a*.5,c=e.layout.field.height(r.x+Math.cos(o)*s,r.z+Math.sin(o)*s)+s*.08;c<t&&([t,n,i]=[c,r.x+Math.cos(o)*s,r.z+Math.sin(o)*s])}this.spot={x:n,z:i,y:e.layout.field.height(n,i)+e.clearance()}}}let o=this.spot,s=Math.hypot(Z(o.x-r.x,e.tile),e.traits.swim<.3?0:o.y-r.y,Z(o.z-r.z,e.tile));return s>i.size*(g2(e)?.8:.5)&&this.stall<3?(this.steer(e,n,o.x,o.y,o.z,{slow:i.size,hurry:this.threat(e)!==null}),this.stuck(s),this.t=0,!1):(this.threat(e)&&(this.t=0),this.t>14)}},g2=e=>e.stage.micro,_2={rod:{role:`A neighbour`,text:`LUCA was not alone. Reconstructions of its genome point to a whole community around it, some living on what others gave off. None of these neighbours left descendants that we know of.`},coccus:{role:`A neighbour`,text:`The simplest shape a cell can have: a bag of membrane pulled round by its own surface tension. It has no skeleton and no motor, so it goes where the water goes.`},phage:{role:`Infects cells it bumps into`,text:`A virus has no energy of its own and cannot swim. It drifts until it touches a cell with the right surface, then injects its genes. In sea water today there are often ten viruses for every cell, and LUCA already carried genes to fight them.`},chain:{role:`Makes oxygen in sunlight`,text:`Cyanobacteria split water with light and throw the oxygen away. By about 2.4 billion years ago there was enough of it to rust the oceans and poison most of what lived without it.`},partner:{role:`Lives on your hydrogen`,text:`Prometheoarchaeum, an Asgard archaeon grown in a laboratory in 2020, only lives together with a microbe that takes away its hydrogen. Partnerships like that are thought to have come before the first complex cell.`},aerobe:{role:`Breathes oxygen`,text:`A relative of the bacteria that became mitochondria. It burns food with oxygen and gets many times more energy out of it than cells that ferment.`},host:{role:`Swallows cells`,text:`An early cell with a skeleton, able to wrap itself around others. One like it swallowed a cyanobacterium and did not digest it. Every chloroplast in every plant goes back to that meal.`},bacterium:{role:`A bacterium`,text:`Bacteria coat every grain of sand on the sea floor, up to hundreds of millions of them in a gram. They are the bottom of this food web.`},greenAlga:{role:`Lives on light`,text:`A cell with a chloroplast, two whips and a red eyespot that tells it where the light comes from. Green algae were common by about 1 billion years ago.`},flagellate:{role:`Swallows smaller cells`,text:`It beats a whip to drive water past its body, and swallows what the current brings. About half of the bacteria in the sea still end this way.`},amoeba:{role:`Flows around its prey`,text:`It has no fixed shape. Its skeleton melts behind and sets in front, so the whole cell flows, and closes around whatever does not get away. Shells of testate amoebae are known from rocks about 750 million years old.`},ciliate:{role:`A fast hunter`,text:`Thousands of short hairs beat in waves and make it one of the fastest single cells. It swallows prey whole through a permanent mouth.`},dickinsonia:{role:`Lies on the mat and digests it`,text:`It grew to 1.4 metres without a mouth or a gut, and probably took up the mat through its underside. Traces of cholesterol in its fossils, reported in 2018, show that it was an animal.`},kimberella:{role:`Scrapes the mat`,text:`Fans of scratch marks beside its fossils show how it fed: it reached out and raked the mat towards itself. It may be an early relative of snails and squid.`},spriggina:{role:`Harmless`,text:`Three to five centimetres long, with something like a head and rows of segments that do not quite match left to right. Nobody knows what it was related to.`},tribrachidium:{role:`Harmless`,text:`Three arms wound around each other: no animal alive has this symmetry. Models of the water flow over it suggest that it slowed the current and let food settle into its pits.`},frond:{role:`Harmless`,text:`Arborea looked like a leaf and was not a plant. A bulb in the mat held it upright in the current, where its branches caught food.`},auroralumina:{role:`Catches what brushes against it`,text:`Described in 2022 from Charnwood Forest in England and about 560 million years old. Two stiff cups with a crown of tentacles: a relative of jellyfish, and the oldest animal known that looks like a predator.`},worm:{role:`A small burrower`,text:`Ikaria, from South Australia, was the size of a grain of rice and is among the oldest animals with a front, a back and two sides alike. Burrows in the sand show it moving towards food.`},hunterWorm:{role:`Hunts by smell`,text:`No fossil shows the body of this animal. What shows that hunters were about is their work: neat holes drilled into the tubes of Cloudina, about 550 million years ago.`},anomalocaris:{role:`The largest hunter of its time`,text:`Two spiny arms swept prey to a round mouth. A related species had more than 16,000 lenses in each eye, so little on the shelf went unseen. The arms were too delicate for hard shells: it took soft, quick prey.`},haikouichthys:{role:`A relative, about your size`,text:`Two and a half centimetres long and 518 million years old, from Chengjiang in China. It had a notochord, gills and a small head with eyes: one of the oldest vertebrates known.`},marrella:{role:`Swims just above the mud`,text:`The most common animal in the Burgess Shale, with more than 25,000 specimens collected. Fine grooves on its horns look as if they split light, so it may have shimmered.`},trilobite:{role:`Armoured`,text:`Its shell and even the lenses of its eyes were calcite, the mineral of limestone. Trilobites lasted for 270 million years and left more than 20,000 species.`},opabinia:{role:`Hunts with a claw on a hose`,text:`Five eyes on stalks, and a flexible trunk with a claw that carried food to a mouth facing backwards. When it was first shown at a meeting in 1972, the audience laughed.`},jelly:{role:`Stings what touches it`,text:`Comb jellies row with plates of fused hairs that scatter light into rainbows. The Cambrian ones had more rows than any alive today.`},dunkleosteus:{role:`Bites through armour`,text:`Its jaws were self-sharpening blades of bone. They opened in a fiftieth of a second, which sucked prey in, and closed with one of the strongest bites of any fish. New estimates make it about 3.4 metres long.`},cladoselache:{role:`A fast hunter`,text:`One of the first sharks, up to about two metres long. Fossils from Ohio still hold its last meal, fish swallowed tail first, so it caught them from behind.`},acanthodian:{role:`Has a spine before every fin`,text:`Spiny sharks were not true sharks, though they lie on the way to them. A stout spine stood in front of every fin and made them a hard thing to swallow.`},rayfin:{role:`Quick and small`,text:`An early ray-finned fish. In the Devonian they were a minor group. Today they are half of all vertebrate species, from herring to seahorses.`},bothriolepis:{role:`Armoured, with jointed arms`,text:`A box of bone with a soft tail and two arms in armour. More than a hundred species are known, from every continent. It sifted the mud for food.`},ammonoid:{role:`Leaves with a jet of water`,text:`The first ammonoids appeared about 410 million years ago. Gas in the coiled shell kept them afloat, and water squeezed through a funnel drove them backwards.`},eurypterid:{role:`Seizes prey with its claws`,text:`A sea scorpion. The largest, Jaekelopterus, reached about 2.5 metres and is one of the largest arthropods that ever lived.`},hyneria:{role:`An ambush hunter`,text:`A lobe-finned fish of about three metres with fangs behind its teeth, from river deposits in Pennsylvania.`},smallfish:{role:`Food, if you can catch it`,text:`Young lobe-finned fish. Shallow water full of plants was the safest place for them, because the largest hunters could not follow.`},millipede:{role:`Eats rotting plants`,text:`Millipedes were among the first animals on land. Pneumodesmus, from Scotland, is 414 or 428 million years old, depending on who dates it, and has openings in its sides that only make sense for breathing air.`},trigonotarbid:{role:`A small hunter`,text:`It looked like a spider but could not spin silk. Specimens from the Rhynie chert in Scotland, about 410 million years old, are so well kept that the leaves of their book lungs can be counted.`},mite:{role:`Feeds on decay`,text:`A springtail. Rhyniella, from the Rhynie chert, is about 410 million years old and one of the oldest six-legged animals known.`},landScorpion:{role:`Stings and holds`,text:`Scorpions go back about 435 million years. Which of them lived in water, on land or in both is still argued over.`},grain:{role:`A grain of sand`,text:`Quartz, worn round by water. To a cell this is a hill. Its surface is coated with bacteria, and the gaps between grains are a world of their own that still teems today.`},rock:{role:`Good cover`,text:`Hard ground is rare on a muddy sea floor, so everything that has to hold on to something settles here.`},sponge:{role:`Filters the water`,text:`Sponges are among the oldest animals. Cells with tiny whips pump water through the body and keep what is edible.`},tube:{role:`A worm lives inside`,text:`Many Cambrian worms built tubes on the sea floor and stretched only a crown of tentacles into the water.`},dome:{role:`A colony of corals`,text:`Tabulate corals: thousands of small animals, each in its own limestone cup. The whole group died out 252 million years ago.`},stromatoporoid:{role:`A reef-building sponge`,text:`Sponges with limestone skeletons built the great reefs of the Devonian, in belts more than a thousand kilometres long.`},horn:{role:`A single coral`,text:`A horn coral: one animal in one cup. Fine daily growth lines on Devonian ones show about 400 days in a year, because the Earth turned faster.`},crinoid:{role:`An animal, not a plant`,text:`A sea lily is a relative of starfish on a stalk, with its arms spread to comb the current for food.`},boulder:{role:`Good cover`,text:`Carried here by a flood and left when the river changed its bed.`},trunk:{role:`Shade`,text:`Archaeopteris had wood like a conifer and leaves like a fern, on trunks more than twenty metres tall. Under the first forests the ground stays damp, and that is what a wet skin needs.`},column:{role:`The tallest thing on land`,text:`A trunk without leaves, up to eight metres tall, in a world where most plants reach no higher than your knee. It was long taken for a giant fungus. A study from 2026 found none of the chitin a fungus is built with, and suggests a branch of life that has died out.`},log:{role:`Good cover`,text:`A trunk of Archaeopteris, among the first real trees: wood like a conifer, leaves like a fern. Its forests changed the rivers, the soil and the air.`},plume:{role:`Hydrogen, and heat`,text:`Water reacts with rock below the sea floor and rises again, warm, alkaline and full of hydrogen. Vents of this kind, such as Lost City in the Atlantic, are a favourite candidate for the place where life began.`}},v2=e=>e[0].toLowerCase()+e.slice(1),y2=(e,t)=>{let n=e.creatures.find(e=>e.sp.id===t)?.sp;return n?n.latin?n.name:v2(n.name):`animal`},b2=e=>`${Math.round(e*100)}%`;function x2(e,t){if(t.sp.energy<=0)return null;if(e.fits(t))return{whole:!0,bites:0};let n=e.traits.bite*(1-(t.sp.armour??0));return{whole:!1,bites:n>0?Math.ceil(t.health/n):1/0}}var S2=(e,t)=>e.partnerDeed()===t.sp.id,C2=(e,t)=>e.deeds.some(e=>e.progress<1&&e.t.deed.kind===`swallowed`&&e.t.deed.species===t.sp.id),w2=e=>!!e.sp.hunts?.includes(`you`),T2=(e,t)=>e.deeds.some(n=>n.progress<1&&n.t.deed.kind===`hunt`&&t.size>=n.t.deed.ratio*e.traits.size);function E2(e,t){switch(t.kind){case`self`:return{name:`You`,latin:!1,text:e.lineage.name,tone:`plain`};case`grain`:return{name:t.what.name,latin:!1,text:t.what.energy>0?`Food`:`You need these to grow`,tone:`food`};case`rock`:{let n=e4(e,t.rock.kind);return{name:t4[n]??`Rock`,latin:n===`column`,text:_2[n]?.role??``,tone:`plain`}}case`plume`:return{name:`Warm plume`,latin:!1,text:_2.plume.role,tone:`food`};case`place`:{let n=n4(e,e.at(t.x,t.y,t.z),t.x,t.z);return{name:``,latin:!1,text:n?.text??``,tone:n?.bad?`danger`:`plain`}}case`creature`:{let{c:n}=t,r=n.sp.name,i=!!n.sp.latin,a=(e,t)=>({name:r,latin:i,text:e,tone:t});if(S2(e,n))return a(`Take it in, and it can live inside you`,`deed`);if(C2(e,n))return a(`Let it swallow you`,`deed`);let o=x2(e,n);if(w2(n))return n.state===`hunt`&&n.target===-1?a(`It is after you`,`danger`):a(n.full>1?`A hunter, busy with its last meal`:`It hunts animals like you`.replace(`animals`,e.stage.micro?`cells`:`animals`),`danger`);if(n.sp.id===`phage`)return a(_2.phage.role,`danger`);if(o){let t=n.sp.sting?`, with spines`:``;return o.whole?a(`Food, small enough to swallow whole${t}`,`food`):o.bites<1/0?a(`${T2(e,n)?`Counts for your next step`:`Prey`}, about ${o.bites} ${o.bites===1?`bite`:`bites`}${t}`,T2(e,n)?`deed`:`food`):a(`Too big for your mouth`,`plain`)}return n.sp.sting?a(_2[n.sp.id]?.role??`It stings`,`danger`):a(_2[n.sp.id]?.role??``,`plain`)}}}var e4=(e,t)=>t===`trunk`&&e.lineage.id===`arachnid`?`column`:t,t4={grain:`Grain of sand`,rock:`Rock`,sponge:`Sponge`,tube:`Worm tube`,dome:`Tabulate coral`,stromatoporoid:`Stromatoporoid`,horn:`Horn coral`,crinoid:`Sea lily`,boulder:`Boulder`,log:`Fallen trunk`,trunk:`Tree`,column:`Prototaxites`};function n4(e,t,n,r){let i=e.traits,a=e.lineage;if(e.stage.id===`vent`){let e=t.temperature>i.heat;return{text:`${Math.round(t.temperature)} °C${e?`, too hot for you`:t.fuel>.04?`, hydrogen ${b2(t.fuel)}`:`, hardly any hydrogen`}`,bad:e}}if(a.oxygen===`poison`)return{text:`Oxygen ${b2(t.oxygen)}${t.oxygen>i.oxygen?`, too much for you`:``}`,bad:t.oxygen>i.oxygen};if(a.light){let e=Math.max(0,t.uv*15-1.4)*(1-i.shade)>.4;return{text:`Light ${b2(t.light)}${e?`, ultraviolet that burns you`:``}`,bad:e}}if(a.graze){let t=e.mat[e.matCell(n,r)];return{text:t>.6?`Fresh mat`:t>.25?`Thin mat`:`Grazed bare`,bad:!1}}return e.stage.id===`reef`&&t.oxygen<.55?{text:`Stale water, oxygen ${b2(t.oxygen)}`,bad:t.oxygen<.4}:e.stage.id===`delta`&&!t.water?{text:`Dry land`,bad:!1}:null}function r4(e,t){let n=e.traits,r=[],i={id:`about`,label:`What is it?`,icon:`about`,act:`about`};switch(t.kind){case`self`:return[...i4(e).slice(0,5),...a4(e).filter(e=>e.id!==`feed`&&e.id!==`avoid`)].filter(e=>!e.why);case`grain`:return[{id:`take`,label:`Collect it`,icon:`eat`,order:{kind:`take`,grain:t.grain}}];case`plume`:return[{id:`feed`,label:`Feed in it`,icon:`feed`,order:{kind:`feed`}},{id:`go`,label:`Go here`,icon:`go`,order:{kind:`go`,x:t.x,y:t.y,z:t.z}},i];case`rock`:return r.push({id:`go`,label:n.swim>=.3&&!e.you.onLand?`Swim there`:`Go there`,icon:`go`,order:{kind:`go`,x:t.rock.x,y:t.rock.y+t.rock.r*1.4+n.size,z:t.rock.z}}),t.rock.r>=n.size*.3&&r.push({id:`hide`,label:`Hide behind it`,icon:`hide`,order:{kind:`hide`,rock:t.rock}}),r.push(i),r;case`place`:{let{x:i,y:a,z:o}=t,s=e.layout.field.height(i,o)+e.clearance(),c=n.swim>=.3&&!e.you.onLand;return r.push({id:`go`,label:c?`Swim here`:`Go here`,icon:`go`,order:{kind:`go`,x:i,y:a,z:o}}),r.push({id:`hurry`,label:`Hurry here`,icon:`hurry`,order:{kind:`go`,x:i,y:a,z:o,hurry:!0}}),c&&a>s+n.size&&r.push({id:`down`,label:`Down to the bottom`,icon:`down`,order:{kind:`go`,x:i,y:s,z:o}}),r}case`creature`:{let{c:a,id:o}=t,s=x2(e,a),c=!!a.sp.shoal,l=()=>{for(let t of e.abilities){let n=t.strike?.kind;if(n!==`stun`&&n!==`pull`||S2(e,a)||n===`pull`&&!(s&&(s.whole||s.bites<1/0)))continue;let i=e.refusal(t);r.push({id:t.id,label:t.label,icon:t.icon,ability:t,order:{kind:`use`,ability:t,id:o},...i?{why:i}:{}})}},u=()=>{s&&(s.whole?r.push({id:`eat`,label:`Eat it`,icon:`eat`,order:{kind:`eat`,id:o}}):s.bites<1/0?r.push({id:`eat`,label:`Attack it`,icon:`bite`,order:{kind:`eat`,id:o}}):r.push({id:`eat`,label:`Eat it`,icon:`eat`,why:n.gape<.15?`You have no mouth`:`Too big to swallow, and you cannot bite`}))};return S2(e,a)&&r.push({id:`meet`,label:`Take it in`,icon:`join`,order:{kind:`meet`,id:o}}),C2(e,a)&&r.push({id:`meet`,label:`Let it swallow you`,icon:`join`,order:{kind:`meet`,id:o}}),w2(a)?(r.push({id:`avoid`,label:`Get away from it`,icon:`away`,order:{kind:`avoid`,id:o}},{id:`hide`,label:`Hide`,icon:`hide`,order:{kind:`hide`}}),l(),u()):(S2(e,a)||u(),(s||a.sp.sting)&&l(),e.shares(a)&&r.push({id:`swap`,label:`Swap genes`,icon:`swap`,order:{kind:`swap`,id:o},...e.mixedWith(a)?{why:`You already have what it can give`}:{}}),a.sp.speed>.3&&a.sp.id!==`phage`&&r.push({id:`follow`,label:c?`Swim with them`:`Follow it`,icon:`follow`,order:{kind:`follow`,id:o}}),(a.sp.sting||a.sp.id===`phage`)&&r.push({id:`avoid`,label:`Keep away from it`,icon:`away`,order:{kind:`avoid`,id:o}})),r.push(i),r}}}function i4(e){return e.abilities.map(t=>{let n=t.strike,r=n?.kind===`stun`||n?.kind===`pull`,i=e.refusal(t);return!i&&r&&!u2(e,t)&&(i=n.kind===`pull`?`No prey near you`:`Nothing near you to aim at`),!i&&t.shoal&&!e.creatures.some(e=>e.sp.id===t.shoal&&e.state!==`dead`)&&(i=`None of your kind around`),{id:t.id,label:t.label,icon:t.icon,ability:t,order:{kind:`use`,ability:t},...i?{why:i}:{}}})}function a4(e,t){let n=e.you,r=e.traits,i=[],a=e.deeds.some(e=>e.t.deed.kind===`cells`)&&!e.colony,o=(t?t.threat(e):null)??s4(e);if(i.push({id:`feed`,label:e.lineage.light?`Find light`:`Feed`,icon:`feed`,order:{kind:`feed`}}),i.push({id:`hide`,label:`Hide`,icon:`hide`,order:{kind:`hide`}}),i.push({id:`rest`,label:`Rest`,icon:`rest`,order:{kind:`rest`}}),i.push(o?{id:`avoid`,label:`Get away`,icon:`away`,order:{kind:`avoid`,id:o.id}}:{id:`avoid`,label:`Get away`,icon:`away`,why:`Nothing dangerous near you`}),r.lungs>.15&&(e.stage.id===`reef`||e.stage.id===`delta`)&&i.push({id:`breathe`,label:`Get air`,icon:`air`,order:{kind:`breathe`},...e.here.water?{}:{why:`You are breathing air`}}),a)i.push({id:`divide`,label:`Stay together`,icon:`stay`,act:`together`});else{let t=e.stage.micro?`Divide`:`Reproduce`;i.push({id:`divide`,label:t,icon:`divide`,act:`divide`,...n.biomass>=1&&!e.colony?{}:{why:e.colony?`The next divisions add cells to your body`:`You have grown ${Math.floor(n.biomass*100)}% of what it takes`}})}return i.push({id:`genome`,label:`Genome`,icon:`genome`,act:`genome`}),i}function o4(e){let t=e.deeds.find(e=>e.progress<1),n=e.you,r=e.traits,i=e.layout.field;if(!t)return null;let a=i.height(n.x,n.z),o=e=>({x:n.x,y:e,z:n.z}),s=t.t.deed;switch(s.kind){case`rise`:return n.y<s.height?o(s.height+2):null;case`strand`:return n.y<e.stage.ceiling-1.7?o(e.stage.ceiling-.8):null;case`float`:return n.y<a+r.size*3?o(a+r.size*4.5):null;case`settle`:return n.y>a+r.size*2.4+.5?o(a+e.clearance()):null;case`gulp`:return e.here.water&&n.oxygen<.9?o(e.stage.id===`delta`?0:e.stage.ceiling):null;case`walk`:if(e.stage.id!==`delta`||!e.here.water)return null;for(let t=5;t<=60;t+=5)for(let r=0;r<16;r++){let a=n.x+Math.cos(r*.3927)*t,o=n.z+Math.sin(r*.3927)*t,s=i.height(a,o);if(s>.5&&s<5)return{x:a,y:s+e.clearance(),z:o}}return null;case`engulf`:case`swallowed`:case`hunt`:{let t=e.scents.filter(e=>e.kind===`deed`).sort((e,t)=>t.strength-e.strength)[0];return t?{x:t.x,y:t.y,z:t.z}:null}default:return null}}function s4(e){let t=Math.max(e.traits.sense,e.traits.vision),n=null,r=t;for(let t of e.creatures){if(!w2(t)&&!t.sp.sting)continue;let i=e.dist(t,e.you)-e.radius(t);i<r&&([r,n]=[i,t])}return n}function c4(e,t){let n=t.of?`the ${y2(e,t.of)}`:``;switch(t.what){case`go`:return e.traits.swim<.3||e.you.onLand?`Walking there`:`Swimming there`;case`steer`:return`Following your hand`;case`stay`:return`Staying here, eating what comes close`;case`level`:return`Changing depth`;case`eat`:return`Hunting ${n}`;case`take`:return`Collecting food`;case`meet`:return`Approaching ${n}`;case`follow`:return`Following ${n}`;case`avoid`:return`Keeping away from ${n}`;case`feed`:return t.by===`order`?`Feeding`:`Feeding by instinct`;case`hide`:return`Hiding`;case`rest`:return t.by===`order`?`Resting`:`Catching its breath`;case`breathe`:return`Going up for air`;case`deed`:return`Working on the next step`;case`use`:return t.ability.doing;case`swap`:return e.linked>0?`Swapping genes with ${n}`:`Approaching ${n}`;case`flee`:return`Fleeing from ${n}`;case`leave`:return`Leaving harmful water`;case`digest`:return`Digesting ${n}`;case`wait`:return t.by===`instinct`?`Resting between meals`:`Waiting for you`}}function l4(e,t){let n=`id`in t&&typeof t.id==`number`?y2(e,e.creatures.find(e=>e.id===t.id)?.sp.id??``):``;switch(t.kind){case`go`:return{text:`Go there`,icon:t.hurry?`hurry`:`go`};case`level`:return{text:`Change depth`,icon:t.y>e.you.y?`up`:`down`};case`eat`:return{text:`Eat ${n}`,icon:`eat`};case`take`:return{text:`Collect`,icon:`eat`};case`meet`:return{text:`Meet ${n}`,icon:`join`};case`follow`:return{text:`Follow ${n}`,icon:`follow`};case`avoid`:return{text:`Avoid ${n}`,icon:`away`};case`feed`:return{text:`Feed`,icon:`feed`};case`hide`:return{text:`Hide`,icon:`hide`};case`rest`:return{text:`Rest`,icon:`rest`};case`breathe`:return{text:`Get air`,icon:`air`};case`use`:return{text:t.ability.label,icon:t.ability.icon};case`swap`:return{text:`Swap genes with ${n}`,icon:`swap`};case`deed`:return{text:`Next step`,icon:`deed`}}}function u4(e){return{v:1,seed:e,lineage:`luca`,genome:[],population:60,generation:0,deaths:0,extinctions:0,offered:null,path:[],genes:{},ending:null,met:[],seconds:0}}var d4=e=>by[e].nodes,f4=(e,t)=>d4(e).find(e=>e.id===t);function p4(e){return e.path.flatMap(e=>e.genome.map(t=>f4(e.lineage,t).legacy).filter(e=>!!e))}var m4=e=>Math.min(1,e.genome.length/7);function h4(e){let t=lv[iy[e.lineage].stage];return t.from+(t.to-t.from)*m4(e)*.92}function g4(e){let t=by[e.lineage];return iy[e.lineage].transitions.filter(n=>n.needs.every(n=>e.genome.includes(n)||!v0(t,e.genome,t.nodes.find(e=>e.id===n))))}function _4(e,t){let n=g4({lineage:e.lineage,genome:[...e.genome,t]});return g4(e).filter(e=>!n.includes(e))}function v4(e){let t=g4(e),n=xv(e.lineage,e.genome)?.road,r=t.find(e=>e.id===n)??(t.length===1?t[0]:null),i=r?x0(by[e.lineage],r.needs).map(t=>({id:t,done:e.genome.includes(t)})):[];return{road:r,needs:i,ready:!!r&&i.every(e=>e.done)}}var y4=e=>!y0(by[e.lineage],e.genome).length;function b4(e,t){if(e.offered)return e.offered;let n=new S0(e.seed*7919+e.path.length*104729+e.generation*1299709+e.extinctions*0xec4ba7),r=by[e.lineage],i=b0(r,e.genome,function(e){let t=by[e.lineage];return[...new Set(g4(e).flatMap(e=>x0(t,e.needs)))]}(e),e.population,t,n),a=xv(e.lineage,e.genome)?[]:bv[e.lineage].map(e=>e.sign);return e.offered=y0(r,e.genome).map(e=>e.id).filter(e=>i.includes(e)||a.includes(e)),e.offered}function x4(e,t){if(t){if(!y0(by[e.lineage],e.genome).some(e=>e.id===t))throw Error(`${t} is not one step away`);e.genome.push(t)}e.offered=null,e.generation++,e.population=Math.min(100,e.population+12+(100-e.population)*.2)}function S4(e){if(e.deaths++,e.generation++,e.population-=22,e.population>0)return{extinct:!1,lost:[]};e.extinctions++;let t=Math.floor(e.genome.length/2),n=e.genome.splice(t);return e.population=48,e.offered=null,{extinct:!0,lost:n}}function C4(e,t){e.path.push({lineage:e.lineage,genome:e.genome.slice(),deaths:e.deaths}),e.deaths=0,e.offered=null,e.genes={},t.ending?e.ending=t.ending:(e.lineage=t.to,e.genome=[],e.generation=0,e.population=72)}function w4(e,t){let n=e.path[t];if(!n)throw Error(`no chapter ${t}`);e.path=e.path.slice(0,t),Object.assign(e,{lineage:n.lineage,genome:[],population:72,generation:0,deaths:0,offered:null,genes:{},ending:null})}function T4(e){e.path.push({lineage:e.lineage,genome:e.genome.slice(),deaths:e.deaths}),e.offered=null,e.ending=`stayed`}var E4={luca:`the bacteria and archaea, still the most numerous living things there are`,archaeon:`the Asgard archaea, still living slowly in the mud of the deep sea`,cyano:`the cyanobacteria, which still make a large share of the oxygen you breathe`,protist:`the choanoflagellates and other single-celled hunters in every drop of pond water`,alga:`the green algae, from pond scum to sea lettuce`,animal:`the simple bottom-dwelling animals, such as sponges and flatworms`,chordate:`the lampreys and hagfish, which have done without jaws for half a billion years`,arthropod:`the arthropods of the sea floor`,fish:`the armoured fish of the Devonian, which left many bones and no descendants`,scorpion:`the sea scorpions, which held on until the greatest extinction of all, 252 million years ago`,tetrapod:`the lobe-finned fish, with coelacanths and lungfish as the last of them`,arachnid:`the horseshoe crabs, which still come ashore only to breed`};function e3(e,t){for(let n of[...t].reverse()){let t=f4(e,n);if(t.becomes)return t.becomes}return E4[e]}var t3=`evolve.run.v1`;function n3(e,t){try{t.setItem(t3,JSON.stringify(e))}catch{}}function r3(e){let t=null;try{t=e.getItem(t3)}catch{return null}return t?i3(t):null}function i3(e){try{let t=JSON.parse(e);if(t?.v!==1||!(t.lineage in by)||!Array.isArray(t.genome)||!Array.isArray(t.path))return null;let n=(e,t)=>e in by&&Array.isArray(t)&&t.every(t=>d4(e).some(e=>e.id===t));if(!n(t.lineage,t.genome)||!t.path.every(e=>n(e.lineage,e.genome))||t.ending&&t.ending!==`stayed`&&!(t.ending in ay))return null;let r=[];for(let e=!0;e;){let n=t.genome.find(e=>!r.includes(e)&&y0(by[t.lineage],r).some(t=>t.id===e));e=n!==void 0,n&&r.push(n)}return r.length!==t.genome.length&&(t.offered=null),t.genome=r,{...u4(Number(t.seed)||1),...t,population:Math.min(100,Math.max(1,Number(t.population)||60)),met:Array.isArray(t.met)?t.met:[],genes:t.genes??{}}}catch{return null}}function a3(e){try{e.removeItem(t3)}catch{}}function o3(e,t){if(t!=null&&t!==!1){if(Array.isArray(t))for(let n of t)o3(e,n);else e.append(t instanceof Node?t:String(t))}}function s3(e,t){for(let[n,r]of Object.entries(t))if(r!=null&&r!==!1){if(n.startsWith(`on`))e.addEventListener(n.slice(2),r);else if(n===`style`&&typeof r==`object`)for(let[t,n]of Object.entries(r))e.style.setProperty(t,n);else e.setAttribute(n,r===!0?``:String(r))}}function $(e,t={},...n){let r=document.createElement(e);return s3(r,t),o3(r,n),r}function c3(e,t={},...n){let r=document.createElementNS(`http://www.w3.org/2000/svg`,e);return s3(r,t),o3(r,n),r}function l3(e,...t){e.replaceChildren(),o3(e,t)}var u3=()=>Number(document.getElementById(`app`)?.style.getPropertyValue(`--ui`))||1,d3=new URL(`glyphs-BaZY3vxZ.svg`,import.meta.url).href,f3={luca:{hyd2:`molecule`,hydFast:`power-lightning`,hydScarce:`magnet`,carbon:`nested-hexagons`,granules:`grouped-drops`,photosystem:`sunbeams`,etherLipids:`linked-rings`,esterLipids:`bubbles`,tetraether:`shieldcomb`,sLayer:`crystal-growth`,murein:`brick-wall`,pili:`floating-tentacles`,archaellum:`whiplash`,flagellum:`boat-propeller`,chemo:`echo-ripples`,skeleton:`circle-cage`,crispr:`virus`,repair:`dna1`,mutator:`breaking-chain`,ribosomes:`gears`,gyrase:`twirl-center`,sulfur:`gas-stove`,clasps:`padlock`,lamp:`candle-light`},archaeon:{actin:`rope-coil`,arms:`interlaced-tentacles`,escrt:`scissors`,coat:`honeycomb`,tubulin:`straight-pipe`,syntrophy:`divided-spiral`,peptides:`gooey-molecule`,sugars:`sugar-cane`,slow:`snail`,sod:`lightning-dome`,catalase:`boiling-bubbles`,aerophobe:`radar-sweep`,breathe:`bubbles`,histones:`wire-coil`,hoard:`dna2`,antiviral:`virus`,dormant:`night-sleep`,saltIn:`salt-shaker`,purple:`sunset`},cyano:{antenna:`sun-radiations`,carboxysome:`nested-hexagons`,clock:`solar-time`,lens:`microscope-lens`,filament:`pearl-necklace`,tiny:`scissors`,vesicles:`bubbles`,sunscreen:`eclipse-flare`,carotenoids:`carrot`,slime:`dripping-goo`,toxin:`poison-cloud`,nitrogen:`atom`,copies:`dna2`,leaky:`dripping-honey`,survive:`egg-defense`,handOver:`hand`,blueLight:`light-bulb`,thrifty:`feather`,glide:`trail`,heterocyst:`cage`},protist:{whip:`whiplash`,pseudopods:`slow-blob`,cilia:`eyelashes`,collar:`funnel`,mouth:`worm-mouth`,lysosome:`acid-blob`,mitochondria:`power-lightning`,stolen:`solid-leaf`,shell:`fish-scales`,harpoons:`harpoon-chain`,sterols:`shieldcomb`,cyst:`egg-pod`,sex:`hearts`,signals:`chat-bubble`,glue:`gooey-molecule`,matrix:`mesh-network`,kinase:`radio-tower`,twoNuclei:`eclipse`,glass:`glass-ball`,oil:`oil-drum`},alga:{chlB:`solid-leaf`,pyrenoid:`nested-hexagons`,eyespot:`eyeball`,starch:`wheat`,twin:`whiplash`,cellulose:`brick-wall`,clump:`raspberry`,joined:`honeycomb`,apical:`sprout`,rolling:`mesh-ball`,soma:`family-tree`,screen:`eclipse-flare`,bitter:`tongue`,scavenge:`magnet`,eggs:`egg-clutch`,zygote:`spiked-ball`,cutin:`drop`,fungus:`mushrooms`,inversion:`recycle`,lichen:`rock`,ribitol:`sugar-cane`,dryOut:`desert`},animal:{bilateral:`earth-worm`,radial:`sea-star`,stingers:`thorny-tentacle`,medusa:`jellyfish`,cuticle:`layered-armor`,segments:`caterpillar`,legs:`centipede`,notochord:`spinal-coil`,rasp:`lamprey-mouth`,gut:`stomach`,nerves:`lightning-branches`,eyespots:`eyeball`,muscle:`biceps`,blocks:`fishbone`,burrow:`dig-hole`,flat:`leaf-skeleton`,blood:`drop`,nerveCord:`spine-arrow`,gillSlits:`fish-scales`,hox:`dna1`,balance:`scales`,guests:`three-leaves`},chordate:{tailfin:`whale-tail@90`,keel:`shark-fin`,shoal:`school-of-fish`,heart:`heart-organ`,lensEye:`eyeball`,ear:`sound-waves`,brain:`brain`,crest:`lightning-tree`,arches:`ribcage`,jaws:`shark-jaws`,filter:`funnel`,doubling:`dna2`,bone:`fish-scales`,mucus:`gooey-impact`,countershade:`eclipse`,pairedFins:`manta-ray`,tunic:`cloak`,settle:`anchor`,sucker:`lamprey-mouth`,toothTongue:`tongue`},arthropod:{biramous:`feather`,graspers:`grasping-claws`,mandibles:`insect-jaws`,legbases:`spikes`,flaps:`paddles`,calcite:`trilobite`,enroll:`swirled-shell`,spines:`spiked-shell`,moult:`beetle-shell`,compound:`octogonal-eye`,antennae:`long-antennae-bug`,headshield:`bordered-shield`,plough:`dig-hole`,giant:`resize`,blueBlood:`drop`,bookGills:`open-book`,larva:`shrimp`,gillLobes:`feathered-wing`,stoneEyes:`cut-diamond`},fish:{innerBone:`fishbone`,cartilage:`broken-bone`,denticles:`fish-scales`,plates:`layered-armor`,antibodies:`healing-shield`,rayFins:`tropical-fish`,lobeFins:`skeletal-hand`,crescent:`whale-tail@90`,myelin:`lightning-arc`,airSac:`bubbles`,lungs:`lungs`,swimBladder:`life-buoy`,bigGills:`ribcage`,toothRows:`shark-jaws`,electro:`electric`,suction:`angler-fish`,armBones:`arm`,splitHeart:`heart-organ`,liver:`liver`,shootJaws:`shark-jaws`,thinScales:`fish-scales`},scorpion:{pincers:`crab-claw`,spinyArms:`spiked-tentacle`,telson:`spiked-tail`,venom:`scorpion-tail`,paddles:`paddles`,walkers:`crab`,slits:`static-waves`,sharpEyes:`hunter-eyes`,gillTracts:`bubbles`,bookLungs:`open-book`,chamber:`oyster`,waxy:`honeycomb`,colossus:`resize`,compact:`convergence-target`,mottled:`chameleon-glyph`,thick:`layered-armor`,toeClaws:`claws`,clawTeeth:`insect-jaws`,combs:`comb`,river:`river`},tetrapod:{wrist:`paw-print`,digits:`skeletal-hand`,hips:`pelvis-bone`,eel:`eel`,finTail:`whale-tail@90`,ribs:`ribcage`,throatPump:`frog`,spiracles:`wind-hole`,noGills:`lungs`,neck:`spinal-coil`,topEyes:`evil-eyes`,snout:`croc-jaws`,stapes:`sound-waves`,keratin:`dorsal-scales`,moistSkin:`salamander`,urea:`kidneys`,amnion:`big-egg`,metamorph:`transform`,tongue:`lizard-tongue`,cocoon:`sleeping-bag`,toothPlates:`tooth`},arachnid:{stance:`long-legged-spider`,hydraulic:`water-bolt`,claws:`claws`,sealedLungs:`open-book`,tubes:`lightning-branches`,wax:`honeycomb`,dryWaste:`crystal-cluster`,hairs:`hair-strands`,soup:`acid-blob`,fangs:`fangs`,stinger:`scorpion-tail`,silk:`spider-web`,packets:`grouped-drops`,brood:`egg-clutch`,tough:`beetle-shell`,big:`resize`,web:`angular-spider`,pedipalps:`crab-claw`,glow:`aura`,oneBody:`spider-alt`,dropLeg:`leg`,stink:`poison-gas`}};function p3(e,t){let[n,r]=(f3[e][t]??`dna1`).split(`@`);return c3(`svg`,{viewBox:`0 0 512 512`,class:`glyph`,"aria-hidden":`true`},c3(`use`,{href:`${d3}#${n}`,...r?{transform:`rotate(${r} 256 256)`}:{}}))}function m3(e,t){let n=e.nodes.filter(e=>e.branch===t),r=[],i=new Map,a=e=>n.filter(t=>e.needs?.includes(t.id)),o=e=>n.find(t=>t!==e&&(e.excludes?.includes(t.id)||t.excludes?.includes(e.id))),s=e=>Math.max(0,...a(e).map(e=>1+s(e))),c=e=>!a(e).length&&!o(e)&&!n.some(t=>t.needs?.includes(e.id)),l=e=>Math.max(0,...a(e).map(e=>i.get(e.id)[0]+1)),u=(e,t)=>{let n=e;for(;n<r.length&&!t(r[n]);)n++;return n},d=(e,t,n)=>{(r[t]??=[null,null])[n]=e,i.set(e.id,[t,n])},f=[...n].sort((e,t)=>Number(c(e))-Number(c(t))||s(e)-s(t)||Number(!o(e))-Number(!o(t)));for(let e of f){if(i.has(e.id))continue;let t=o(e),n=a(e)[0],r=n?i.get(n.id)[1]:0;if(t&&!i.has(t.id)&&s(t)===s(e)){let n=u(Math.max(l(e),l(t)),e=>!e[0]&&!e[1]);d(e,n,r),d(t,n,+!r);continue}let c=u(l(e),e=>!e[r]),f=u(l(e),e=>!e[+!r]);f<c?d(e,f,+!r):d(e,c,r)}return r}var h3=40,g3=.9;function _3(e,t,n){let r=e.branches.map(t=>({id:t.id,name:t.name,rungs:m3(e,t.id)})),i=r.reduce((e,t)=>e+t.rungs.length+g3,0),a=Math.min(76,Math.max(27,(n-80)/i)),o=Math.min(29,a*.4),s=Math.max(...r.map(e=>e.rungs.length+g3))*a*.52,c=Math.min(s,152,t*.2),l=Math.min(158,t/2-c-o-16),u=c+o+l+14,d=[],f=[],p=h3;for(let e of r){let t=(e.rungs.length+g3)*a,n={id:e.id,name:e.name,top:p,bottom:p+t,reach:c*t/(s/.52),rungs:e.rungs};f.push(n),e.rungs.forEach((e,r)=>{let i=p+(r+.95)*a,o=n.reach*Math.sin(Math.PI*(i-p)/t);e.forEach((e,t)=>e&&d.push({m:e,x:u+(t?o:-o),y:i,side:t?1:-1}))}),p+=t}return{seats:d,turns:f,width:u*2,height:p+h3,axis:u,row:a,r:o,label:l}}var v3=[[143,199,162],[221,157,146],[141,180,221],[227,201,131]],y3=[24,62,70],b3=[186,214,209],x3=[237,243,240],S3=[255,146,117],C3=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],w3=(e,t=1)=>`rgb(${e[0]|0} ${e[1]|0} ${e[2]|0} / ${t})`;function T3(e,t,n,r){let{turns:i,axis:a,row:o,seats:s}=t,c=i[0],l=i[i.length-1];e.clearRect(0,0,t.width,t.height),e.lineCap=`round`;let u=s.filter(e=>n.state(e.m)===`have`),d=e=>Math.min(1,Math.max(0,Math.min(e,t.height-e)/(h3*.9))),f=[],p=[],m=(i,s,c,l,m,h)=>{let g=Math.max(4,Math.round((h-m)*s/7));for(let _ of[-1,1]){let v=(l%2?1:-1)===_?0:1,y=e=>[a+_*c*Math.sin(Math.PI*e),i+e*s];for(let i=0;i<g;i++){let a=m+(h-m)*i/g,s=m+(h-m)*(i+1)/g,c=(a+s)/2,[l,b]=y(a),[x,S]=y(s),C=-_*Math.cos(Math.PI*c),w=(b+S)/2,T=(r*95+v*170)%(t.height+260)-130,E=v?T:t.height-T,D=Math.exp(-(((w-E)/34)**2)),O=0;for(let e of u)e.side===_&&(O=Math.max(O,1-Math.abs(e.y-w)/(o*.85)));let k=C3(C3(y3,b3,.36+.3*C+.34*D),n.own,O*.85),A=6.2+2.2*C;(C>0?p:f).push(()=>{let t=(t,n,r=0)=>{e.strokeStyle=n,e.lineWidth=t,e.beginPath(),e.moveTo(l+r,b),e.lineTo(x+r,S),e.stroke()};C>.55&&t(A+7,w3([9,26,30],.5*d(w))),t(A,w3(k,d(w))),t(A*.3,w3(C3(k,x3,.35+.4*D),(.35+.35*C)*d(w)),-A*.18)})}}};m(c.top-70,70,34,1,.45,1),i.forEach((e,t)=>m(e.top,e.bottom-e.top,e.reach,t,0,1)),m(l.bottom,70,34,i.length,0,.55);for(let e of f)e();let h=t.seats.length*7+3,g=()=>(h=h*0x41c64e6d+12345&0x7fffffff)>>16&3;for(let s of i){let i=s.bottom-s.top,c=Math.round(i/(o/4));for(let t=1;t<c;t++){let n=s.top+t*i/c,r=s.reach*Math.sin(Math.PI*(n-s.top)/i),l=g(),u=Math.min(...s.rungs.map((e,t)=>Math.abs(s.top+(t+.95)*o-n)));if(r<12||u<o*.13)continue;let d=(t,r,i)=>{e.strokeStyle=w3(i,.42),e.lineWidth=2.4,e.beginPath(),e.moveTo(a+t,n),e.lineTo(a+r,n),e.stroke()};d(-r+4,-2.5,v3[l]),d(2.5,r-4,v3[l^1])}s.rungs.forEach((c,l)=>{let u=s.top+(l+.95)*o,d=s.reach*Math.sin(Math.PI*(u-s.top)/i),f=g(),p=c[0]&&c[1]&&(c[0].excludes?.includes(c[1].id)||c[1].excludes?.includes(c[0].id));c.forEach((i,o)=>{let s=i?n.state(i):`none`,c=o?1:-1,l=.75+.25*Math.sin(r*2.6),m=s===`have`?n.own:s===`offer`?x3:v3[o?f^1:f],h=p?13:3;(s===`have`||s===`offer`)&&(e.shadowColor=w3(m,.9),e.shadowBlur=s===`have`?12:9*l),e.strokeStyle=w3(m,s===`have`?1:s===`offer`?l:s===`closed`?.16:.5),e.lineWidth=s===`have`?6:4.6,e.setLineDash(s===`closed`?[2,7]:[]),e.beginPath(),e.moveTo(a+c*h,u),e.lineTo(a+c*Math.max(h,d-t.r),u),e.stroke(),e.setLineDash([]),e.shadowBlur=0}),p&&(e.fillStyle=w3(S3),e.font=`640 13px 'Archivo Variable', sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`or`,a,u+.5))})}for(let e of p)e();let _=s.find(e=>e.m.id===n.picked);if(_)for(let t of s){let n=_.m.needs?.includes(t.m.id),i=t.m.needs?.includes(_.m.id),a=t.m.excludes?.includes(_.m.id)||_.m.excludes?.includes(t.m.id);if(!n&&!i&&!a||a&&Math.abs(t.y-_.y)<2)continue;let[o,s]=n?[t,_]:[_,t],c=s.y-o.y,l=o.side===s.side?-o.side*Math.min(90,20+Math.abs(c)*.22):0;e.strokeStyle=w3(a?S3:x3,.95),e.lineWidth=2.2,e.setLineDash(a?[3,6]:[9,6]),e.lineDashOffset=a?0:-r*26,e.beginPath(),e.moveTo(o.x,o.y),e.bezierCurveTo(o.x+l,o.y+c*.3,s.x+l,s.y-c*.3,s.x,s.y),e.stroke(),e.setLineDash([])}}var E3={go:`M12 3v13.5M8.6 13.2l3.4 3.4 3.4-3.4M5 17.6c0 1.9 3.1 3.4 7 3.4s7-1.5 7-3.4`,hurry:`M4.5 5.5 11 12l-6.5 6.5M12.5 5.5 19 12l-6.5 6.5`,eat:`M17.4 6.2A8.2 8.2 0 1 0 17.4 17.8L11.4 12zM20.4 12h.1`,bite:`M3.5 6.5c5 3.6 12 3.6 17 0M3.5 17.5c5-3.6 12-3.6 17 0M7.4 8.4l1.7 3 1.9-2.3M13 9.1l1.9 2.3 1.7-3M7.4 15.6l1.7-3 1.9 2.3M13 14.9l1.9-2.3 1.7 3`,join:`M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M10.5 14.2a3.4 3.4 0 1 0 6.8 0a3.4 3.4 0 1 0-6.8 0`,follow:`M2.5 12h9M8 7.8l4.2 4.2L8 16.2M15 12a3.2 3.2 0 1 0 6.4 0a3.2 3.2 0 1 0-6.4 0`,away:`M2.6 12a3.2 3.2 0 1 0 6.4 0a3.2 3.2 0 1 0-6.4 0M12 12h9M17.2 7.8 21.4 12l-4.2 4.2`,hide:`M3 20c.6-6.6 3.6-9.4 7.8-9.4s6.6 3.2 7.2 9.4zM13.2 8.4a4.3 4.3 0 1 1 5.5 6.2`,rest:`M19.6 14.6A8.2 8.2 0 1 1 9.4 4.4a6.6 6.6 0 0 0 10.2 10.2z`,feed:`M11.8 5.6A7.4 7.4 0 1 0 11.8 18.4M10.2 12h.1M14.6 9.2h.1M15.2 14.6h.1M19 11.6h.1M20.4 6.8h.1M20.6 16.6h.1`,air:`M8 14.5a5.4 5.4 0 1 0 10.8 0a5.4 5.4 0 1 0-10.8 0M4.4 6.4a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0-4.6 0M11 14a2.6 2.6 0 0 1 2.2-2.4M13.6 4.4h.1`,divide:`M12 10.1A5 5 0 1 0 12 13.9A5 5 0 1 0 12 10.1M7.4 12h.1M16.6 12h.1`,genome:`M7 2.8c0 5 10 4.6 10 9.2S7 16.2 7 21.2M17 2.8c0 5-10 4.6-10 9.2s10 4.2 10 9.2M8.3 6h7.4M8.3 18h7.4M10.4 12h3.2`,about:`M2.4 12S5.8 5.6 12 5.6 21.6 12 21.6 12 18.2 18.4 12 18.4 2.4 12 2.4 12zM9.3 12a2.7 2.7 0 1 0 5.4 0a2.7 2.7 0 1 0-5.4 0`,down:`M12 3v12.4M7 10.8l5 5 5-5M4 20.4c2.7-1.3 5.3-1.3 8 0s5.3 1.3 8 0`,up:`M12 21V8.6M7 13.2l5-5 5 5M4 3.8c2.7 1.3 5.3 1.3 8 0s5.3-1.3 8 0`,stay:`M4 8.6a3.9 3.9 0 1 0 7.8 0a3.9 3.9 0 1 0-7.8 0M12.2 8.6a3.9 3.9 0 1 0 7.8 0a3.9 3.9 0 1 0-7.8 0M8.1 15.6a3.9 3.9 0 1 0 7.8 0a3.9 3.9 0 1 0-7.8 0`,wait:`M3.6 12a8.4 8.4 0 1 0 16.8 0a8.4 8.4 0 1 0-16.8 0M12 7v5.2l3.6 2.2`,deed:`M12 21.2v-7.4M12 13.8c0-4.4-6.6-3.6-6.6-10.4M12 13.8c0-4.4 6.6-3.6 6.6-10.4`,instinct:`M12 21c-1-4.6-7.6-5.2-7.6-11.2A7.6 7.6 0 0 1 12 2.6a7.6 7.6 0 0 1 7.6 7.2c0 3-2.4 4.8-4.8 4.8s-4.2-1.6-4.2-3.8a2.7 2.7 0 0 1 2.7-2.7`,reel:`M2.8 12a4 4 0 1 0 8 0a4 4 0 1 0-8 0M10.8 12h5.4M9.9 9.2l5-3.8M9.9 14.8l5 3.8M19.6 12h.1M18 3.6h.1M18 20.4h.1`,sense:`M9.8 12a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0-4.4 0M7 7.2a7 7 0 0 0 0 9.6M17 7.2a7 7 0 0 1 0 9.6M4 4.6a10.8 10.8 0 0 0 0 14.8M20 4.6a10.8 10.8 0 0 1 0 14.8`,shut:`M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M6.5 12a5.5 5.5 0 1 0 11 0a5.5 5.5 0 1 0-11 0M12 12h.1`,float:`M7.6 7.6a4.4 4.4 0 1 0 8.8 0a4.4 4.4 0 1 0-8.8 0M12 21.4v-5.8M9.4 18.2l2.6-2.6 2.6 2.6M4.6 13.4h.1M19.4 13.4h.1`,cloud:`M7 18a4.1 4.1 0 0 1-.7-8.1A5.5 5.5 0 0 1 16.8 8.6 4.8 4.8 0 0 1 17.2 18zM9 13.4h.1M12.6 11.4h.1M15 14.6h.1`,dart:`M3.2 20.8 14.4 9.6M20.8 3.2l-8.2 2.6 5.6 5.6zM4 15.6l4.4 4.4`,curl:`M3.4 12a8.6 8.6 0 1 0 17.2 0a8.6 8.6 0 1 0-17.2 0M8.4 10.7 3.9 9.1M9.8 8.9 7.1 5M12 8.2V3.4M14.2 8.9 16.9 5M15.6 10.7l4.5-1.6M8.2 12a3.8 3.8 0 1 0 7.6 0`,strain:`M3.2 5.4c3.4 0 4.4 6.6 8.8 6.6s5.4-6.6 8.8-6.6M3.2 18.6c3.4 0 4.4-6.6 8.8-6.6s5.4 6.6 8.8 6.6M3 12h3M18 12h3`,dash:`M12.8 12a4.1 4.1 0 1 0 8.2 0a4.1 4.1 0 1 0-8.2 0M2.6 12h6.8M5 7.4h6.4M5 16.6h6.4`,dig:`M2.4 13.4h4.4M17.2 13.4h4.4M6.8 13.4a5.2 5.2 0 0 0 10.4 0M12 3v9.4M9 9.4l3 3 3-3`,shoal:`M3 8.8c2.3-2.7 5.5-2.7 7.8 0-2.3 2.7-5.5 2.7-7.8 0zM13.2 11.4c2.3-2.7 5.5-2.7 7.8 0-2.3 2.7-5.5 2.7-7.8 0zM6 16.4c2.3-2.7 5.5-2.7 7.8 0-2.3 2.7-5.5 2.7-7.8 0z`,grab:`M3.4 20.6c3-.8 5-3 5.6-6.2C6.4 10.2 8.2 5 13.6 3c-.8 2.6 0 4.6 1.5 6.1M9 14.4c3.6 2.5 8.6 1.5 11.6-3.4-2.4.8-4 .1-5.5-1.9`,tail:`M3.4 20.6h8.4a7.4 7.4 0 1 0-6.4-11M5.4 9.6 3 6.4M5.4 9.6l3.8-1.2`,freeze:`M12 3.4a8.6 8.6 0 0 1 4.2 1.1M18.8 6.7a8.6 8.6 0 0 1 1.7 4M20.4 13.9a8.6 8.6 0 0 1-2 4M15.6 19.8a8.6 8.6 0 0 1-4.4.8M8 19.6a8.6 8.6 0 0 1-3.3-3M3.4 13.4a8.6 8.6 0 0 1 .5-4.3M5.7 6.2A8.6 8.6 0 0 1 9 4M12 12h.1`,swap:`M2.4 12a3.7 3.7 0 1 0 7.4 0a3.7 3.7 0 1 0-7.4 0M14.2 12a3.7 3.7 0 1 0 7.4 0a3.7 3.7 0 1 0-7.4 0M8.4 6.6c2.2-1.7 5-1.7 7.2 0M8.4 17.4c2.2 1.7 5 1.7 7.2 0`,pause:`M8 5v14M16 5v14`,play:`M8 5.2v13.6L18.6 12z`,fast:`M4 6v12l8-6zM12.4 6v12l8-6z`,faster:`M2 7v10l6.4-5zM9 7v10l6.4-5zM16 7v10l6.4-5z`,menu:`M4 6.5h16M4 12h16M4 17.5h16`,close:`M6 6l12 12M18 6 6 18`,"follow-cam":`M8.6 12a3.4 3.4 0 1 0 6.8 0a3.4 3.4 0 1 0-6.8 0M3.4 8V3.4H8M16 3.4h4.6V8M20.6 16v4.6H16M8 20.6H3.4V16`,"behind-cam":`M8.8 9.6a3.2 3.2 0 1 0 6.4 0a3.2 3.2 0 1 0-6.4 0M12 6.2V2.4M9.8 4.3 12 2.1l2.2 2.2M4.6 21.4l4.6-8.2M19.4 21.4l-4.6-8.2`,"free-cam":`M12 2.6v18.8M2.6 12h18.8M9.4 5.2 12 2.6l2.6 2.6M9.4 18.8l2.6 2.6 2.6-2.6M5.2 9.4 2.6 12l2.6 2.6M18.8 9.4l2.6 2.6-2.6 2.6`},e6=new Set([`play`,`fast`,`faster`]);function t6(e){return c3(`svg`,{viewBox:`0 0 24 24`,class:e6.has(e)?`icon solid`:`icon`,"aria-hidden":`true`},c3(`path`,{d:E3[e]}))}var n6=[`Q`,`W`,`T`,`A`,`S`,`D`],r6=e=>`${e%1?e.toFixed(1):e} ${e===1?`second`:`seconds`}`;function i6(e){let t=e.strike,n=e.posture;return t?`Costs ${t.energy} energy and is ready again after ${r6(t.wait)}.`:n&&n.time>=1?`Takes ${r6(n.time)} to start, and as long to stop.`:``}var a6=class{choose;refuse;el=$(`div`,{class:`skills`,role:`group`,"aria-label":`What your mutations let you do`,hidden:!0});row=$(`div`,{class:`row`});says=$(`p`,{class:`says`,hidden:!0});list=[];now=[];constructor(e,t){this.choose=e,this.refuse=t,this.el.append(this.says,this.row)}begin(e){this.says.hidden=!0,this.list=e.abilities.slice(0,n6.length).map((e,t)=>{let n=$(`i`),r=$(`button`,{type:`button`,"data-id":e.id,"aria-pressed":`false`,"aria-keyshortcuts":n6[t],onclick:e=>this.press(t,e.shiftKey)},$(`span`,{class:`gene`},n,t6(e.icon)),$(`span`,{},e.label),$(`kbd`,{},n6[t])),i={a:e,el:r,level:n,why:`-`},a=()=>this.explain(i),o=()=>this.explain(null);return r.addEventListener(`pointerenter`,a),r.addEventListener(`pointerleave`,o),r.addEventListener(`focus`,()=>r.matches(`:focus-visible`)&&a()),r.addEventListener(`blur`,o),i}),l3(this.row,this.list.map(e=>e.el)),this.el.hidden=!this.list.length}press(e,t=!1){let n=this.now[e];!n||e>=this.list.length||(n.why?this.refuse(`${n.label}: ${n.why.toLowerCase()}.`):this.choose(n,t))}explain(e){this.says.hidden=!e,e&&l3(this.says,e.a.text,` `,$(`span`,{},i6(e.a)))}update(e,t){this.list.length&&(this.now=i4(e),this.list.forEach((n,r)=>{let i=this.now[r],a=i.why??``,o=n.a.strike,s=o?1-(e.cool.get(n.a.id)??0)/o.wait:e.posture===n.a?e.fold:1;n.level.style.transform=`scaleY(${s.toFixed(3)})`;let c=l2(t.order,i.order)||e.posture===n.a;n.el.getAttribute(`aria-pressed`)===`true`!==c&&n.el.setAttribute(`aria-pressed`,String(c)),a!==n.why&&(n.why=a,a?n.el.setAttribute(`aria-disabled`,`true`):n.el.removeAttribute(`aria-disabled`))}))}},o6={point:`Point mutation`,duplication:`Gene duplication`,regulatory:`Change in a gene switch`,loss:`Gene loss`,transfer:`Gene picked up from a neighbour`,symbiosis:`Living partner taken in`,genome:`Whole genome copied`},s6=new Set([`armour`,`stealth`,`immunity`,`shade`,`support`,`skin`,`swim`,`oxygen`]);function c6(e,t){let n=[];for(let[r,[i,a]]of Object.entries(Ev)){let o=e[r],s=t[r];if(Math.abs(o-s)<1e-6)continue;let c=e=>`${Math.round(e*100)}%`,l=r===`heat`?`${Math.round(o)} to ${Math.round(s)} °C`:s6.has(r)?`${c(o)} to ${c(s)}`:o<.02?`new`:`${s>o?`+`:`−`}${Math.max(1,Math.round(Math.abs(s/o-1)*100))}%`;n.push({label:i,text:l,good:s>o==(a===`more`)})}return n}function l6(e){let t=0;for(let n of e.id+e.gene)t=t*31+n.charCodeAt(0)>>>0;let n=()=>(t=t*1664525+0x3c6ef35f>>>0)/2**32,r=()=>`ACGT`[Math.floor(n()*4)],i=Array.from({length:30},()=>({b:r(),c:``}));switch(e.kind){case`point`:i[11].c=`new`,i[11].b=r();break;case`duplication`:for(let e=0;e<7;e++)i[11+e]={b:i[4+e].b,c:`new`},i[4+e].c=`src`;break;case`regulatory`:for(let e=1;e<6;e++)i[e].c=`new`;break;case`loss`:for(let e=0;e<9;e++)i[11+e].c=`cut`;break;case`transfer`:case`symbiosis`:for(let e=0;e<13;e++)i[11+e-2].c=`new`;break;case`genome`:for(let e=0;e<15;e++)i[15+e]={b:i[e].b,c:`new`}}return $(`div`,{class:`strand`,"aria-hidden":`true`},i.map((e,t)=>$(`i`,{class:`${e.b} ${e.c}`,style:{"--i":String(t)}},e.b)))}var u6=class{hooks;el;map=$(`div`,{class:`map`,tabindex:`-1`});side=$(`section`,{class:`side`});roads=$(`div`,{class:`roads`});picked=null;run;base;choosing=!0;gap=0;pheno;constructor(e){this.hooks=e,this.el=$(`div`,{class:`evolve`,role:`dialog`,"aria-modal":`true`,"aria-label":`Mutations`},$(`section`,{class:`tree`},this.roads,this.map),this.side)}open(e,t,n){this.run=e,this.pheno=t,this.base=t(e.genome),this.choosing=n,this.picked=null,this.drawRoads(),this.drawSide(),requestAnimationFrame(()=>{this.drawTree(),this.hooks.preview(e.genome),this.map.scrollTop=0;let t=this.map.querySelector(`.node.offer`);t?.scrollIntoView({block:`nearest`,inline:`center`}),(t??this.map).focus({preventScroll:!0})})}fit(){this.el.isConnected&&this.drawTree()}state(e,t){let n=this.run.genome;return n.includes(t.id)?`have`:v0(e,n,t)?`closed`:this.choosing&&this.run.offered?.includes(t.id)?`offer`:(t.needs??[]).every(e=>n.includes(e))?`near`:`far`}drawRoads(){let{lineage:e,genome:t}=this.run,n=iy[e],r=xv(e,t),i=g4(this.run),a=this.picked?_4(this.run,this.picked):[],o=e=>t.includes(e)||this.picked===e;l3(this.roads,$(`h2`,{},r?`Your class: ${r.name}`:`Three classes, and you can only be one`),n.transitions.map(t=>{let n=Sv(e,t.id),s=!i.includes(t),c=a.includes(t);return $(`button`,{type:`button`,class:`class ${s?`shut`:``} ${c?`risk`:``} ${r===n?`mine`:``}`,"data-class":n.road,"aria-label":`${n.name}, becomes ${n.becomes}${s?`, closed`:``}`,onclick:()=>this.pick(n.sign,!0)},$(`i`,{class:`bead`},p3(e,n.sign)),$(`span`,{},$(`b`,{},n.name),$(`span`,{class:`into`},n.becomes),s?$(`small`,{},`Closed for this line`):c?$(`small`,{},`This choice closes it`):$(`small`,{},`Needs `,t.needs.map(t=>$(`em`,{class:o(t)?`done`:``},f4(e,t).name)))))}))}drawTree(){let e=by[this.run.lineage],{lineage:t,genome:n}=this.run,r=this.map.clientWidth||innerWidth*.6/u3(),i=this.map.clientHeight||innerHeight*.85/u3(),a=_3(e,r-4,i-4);this.gap=(r-a.width)*u3(),this.el.classList.toggle(`wide`,this.gap>300),this.el.style.setProperty(`--tree`,`${a.width*u3()}px`);let o={have:`in your genome`,closed:`closed`,offer:`on offer now`,near:`did not occur this time`,far:`needs earlier mutations`},s=a.seats.map(r=>{let i=this.state(e,r.m),s=r.side<0,c=i===`far`?(r.m.needs??[]).filter(e=>!n.includes(e)).map(e=>f4(t,e).name):[];return $(`button`,{type:`button`,class:`node ${i} ${s?`left`:``} ${this.picked===r.m.id?`picked`:``}`,"data-id":r.m.id,"aria-label":`${r.m.name}, ${o[i]}`,"aria-pressed":this.picked===r.m.id?`true`:`false`,style:{top:`${r.y}px`,[s?`right`:`left`]:`${(s?a.width-r.x:r.x)-a.r}px`},onclick:()=>this.pick(r.m.id)},$(`i`,{class:`bead`},p3(t,r.m.id)),$(`span`,{},r.m.name,c.length?$(`small`,{},`needs ${c.join(` and `)}`):null))}),c=$(`canvas`,{"aria-hidden":`true`,style:{width:`${a.width}px`,height:`${a.height}px`}}),l=[`5′`,`3′`,...a.turns.length%2?[`3′`,`5′`]:[`5′`,`3′`]].map((e,t)=>$(`span`,{class:`end`,style:{left:`${a.axis+(t%2?44:-44)}px`,top:`${t<2?1:a.height-19}px`}},e));l3(this.map,$(`div`,{class:`sheet ${a.label<120||a.row<44?`tight`:``}`,style:{width:`${a.width}px`,height:`${a.height}px`,"--r":`${a.r}px`,"--label":`${a.label}px`}},c,a.turns.flatMap(r=>{let i=Sv(t,r.id),o=xv(t,n),s=i?o===i?`mine`:o||v0(e,n,f4(t,i.sign))?`shut`:``:``,c=`${r.top+a.row*.06}px`;return[$(`span`,{class:`branch ${s}`,style:{right:`${a.width-a.axis+62}px`,top:c}},r.name),i?$(`span`,{class:`branch into ${s}`,style:{left:`${a.axis+56}px`,top:c}},i.becomes):null]}),s,l)),this.animate(c,a,e)}animate(e,t,n){let r=e.getContext(`2d`),i=Math.min(3,(devicePixelRatio||1)*u3()),a=matchMedia(`(prefers-reduced-motion: reduce)`).matches;e.width=Math.round(t.width*i),e.height=Math.round(t.height*i);let o=-1e9,s=0,c=null,l=null,u=d=>{!e.isConnected&&++s>90||(requestAnimationFrame(u),!e.isConnected||d-o<(a&&l===this.picked?1/0:30)||(o=d,l=this.picked,c??=(getComputedStyle(e).color.match(/[\d.]+/g)??[`154`,`220`,`174`]).slice(0,3).map(Number),r.setTransform(i,0,0,i,0,0),T3(r,t,{state:e=>this.state(n,e),picked:this.picked,own:c},a?0:d/1e3)))};requestAnimationFrame(u)}pick(e,t=!1){this.hooks.tick(),this.picked=e,this.drawRoads();for(let n of Array.from(this.map.querySelectorAll(`.node`))){let r=n.dataset.id===e;n.classList.toggle(`picked`,r),n.setAttribute(`aria-pressed`,String(r)),r&&t&&n.scrollIntoView({block:`center`,behavior:matchMedia(`(prefers-reduced-motion: reduce)`).matches?`auto`:`smooth`})}this.drawSide();let n=this.state(by[this.run.lineage],f4(this.run.lineage,e));this.hooks.preview(n===`offer`?[...this.run.genome,e]:this.run.genome)}drawSide(){let e=by[this.run.lineage],t=this.run,n=t.offered?.length??0,{road:r,ready:i}=v4(t);if(!this.picked){let e=i&&r?$(`button`,{type:`button`,class:`go`,onclick:()=>this.hooks.leave()},`${r.name} now`):null,a=i&&r?$(`div`,{class:`decides`},$(`b`,{},`The way on is open: ${r.name.toLowerCase()}`),$(`p`,{},r.how)):null;l3(this.side,this.choosing?n?[$(`h1`,{},`Your offspring are not all alike`),$(`p`,{},`Copying DNA is never perfect. Among ${this.crowd()} daughters, ${n} ${n===1?`mutation`:`mutations`} turned up that ${n===1?`does`:`do`} something useful. Pick the one your line will carry.`),a,a?null:$(`p`,{},xv(t.lineage,t.genome)?`Your class decides what your line becomes. Its own mutations are on its part of the helix.`:`Three of them decide your class, and with it what you become: ${bv[t.lineage].map(e=>e.name.toLowerCase()).join(`, `)}. Taking one closes the other two.`),$(`p`,{class:`dim`},a?`You can also stay a while and take more mutations first.`:`Every choice has a price, and some rule out others for good.`)]:[$(`h1`,{},`Your line has learned all there is to learn here`),a,$(`p`,{},`None of your daughters differs in a way that would help.`)]:[$(`h1`,{},`Your genome so far`),a,$(`p`,{},t.genome.length?`${t.genome.length} ${t.genome.length===1?`mutation`:`mutations`} in this lineage. Select any of them to read what it does.`:`No mutations in this lineage yet. The first choice comes when you reproduce.`)],this.choosing?$(`div`,{class:`acts`},e,((e,t)=>$(`button`,{type:`button`,class:e,onclick:()=>this.hooks.choose(null)},t))(`quiet`,n||!e?`Pass on an unchanged genome`:`Divide without a change`)):$(`div`,{class:`acts`},$(`button`,{type:`button`,class:`go`,onclick:()=>this.hooks.choose(null)},`Back`),e&&$(`button`,{type:`button`,class:`quiet`,onclick:()=>this.hooks.leave()},`${r.name} now`)));return}let a=f4(t.lineage,this.picked),o=this.state(e,a),s=o===`have`?this.base:this.pheno([...t.genome,a.id]),c=o===`have`?this.pheno(t.genome.filter(e=>e!==a.id)):this.base,l=o===`have`||o===`closed`?[]:_4(t,a.id),u=o===`have`||o===`closed`?[]:e.nodes.filter(n=>(a.excludes?.includes(n.id)||n.excludes?.includes(a.id))&&!v0(e,t.genome,n)),d=_0(e,t.genome,a)??v0(e,t.genome,a),f=T0[t.lineage].find(e=>e.id===a.id),p=bv[t.lineage].find(e=>e.sign===a.id),m=bv[t.lineage].map(e=>e.sign),h=(a.needs??[]).filter(e=>!t.genome.includes(e)).map(e=>f4(t.lineage,e).name);l3(this.side,$(`div`,{class:`mutant ${o}`},$(`i`,{class:`bead`},p3(t.lineage,a.id)),$(`h1`,{},a.name)),$(`p`,{class:`gene`},`${o6[a.kind]} in ${a.gene}`),l6(a),p?$(`div`,{class:`decides`},$(`b`,{},`${o===`have`?`Your class`:`Decides your class`}: ${p.name}`),$(`p`,{},p.text),$(`p`,{},`You evolve into: ${p.becomes}.`)):null,$(`p`,{class:`gain`},a.gain),$(`p`,{class:`cost`},a.cost),f?$(`p`,{class:`able`},t6(f.icon),$(`span`,{},$(`b`,{},`${o===`have`?`Action`:`New action`}: ${f.label}`),f.text,` `,$(`span`,{},i6(f)))):null,$(`ul`,{class:`traits`},c6(c,s).map(e=>$(`li`,{class:e.good?`good`:`bad`},$(`span`,{},e.label),$(`b`,{},e.text)))),l.length||u.length||a.closes?$(`div`,{class:`closing`},a.closes?$(`p`,{},a.closes):null,(e=>e.length?$(`p`,{},`You can never take: ${e.map(e=>e.name).join(`, `)}.`):null)(u.filter(e=>!(p&&m.includes(e.id)))),l.length?$(`p`,{class:`shutting`},`Closes for good: ${l.map(e=>Sv(t.lineage,e.id).name).join(` and `)}.`):null,a.becomes&&!g4({lineage:t.lineage,genome:[...t.genome,a.id]}).length?$(`p`,{},`If you stop here, your descendants are ${a.becomes}.`):null):null,$(`p`,{class:`evidence`},a.evidence),o===`offer`?$(`button`,{type:`button`,class:`go`,onclick:()=>this.hooks.choose(a.id)},`Take this mutation`):$(`p`,{class:`why`},o===`have`?`Already in your genome.`:o===`closed`?`Closed: your line has ${d?.name.toLowerCase()??`taken another road`}.`:h.length?`Needs ${h.join(` and `)} first.`:this.choosing?`Possible, but it did not turn up this generation. A larger population finds more mutations.`:`One step away. It may turn up when you next reproduce.`),this.choosing?null:$(`button`,{type:`button`,class:`quiet`,onclick:()=>this.hooks.choose(null)},`Back`)),this.side.scrollTop=0}stage(){let e=this.side.getBoundingClientRect();return this.gap>300?{x:e.left-this.gap,y:0,w:this.gap,h:innerHeight}:{x:e.left,y:0,w:e.width,h:Math.max(120,e.top)}}crowd(){return(Math.round(this.run.population/100*90+10)*1e6).toLocaleString(`en-US`)}},d6=class{el=$(`div`,{class:`pie`,role:`menu`,hidden:!0});lines=c3(`svg`,{"aria-hidden":`true`});tags=$(`div`);head=$(`div`,{class:`head`});list=[];pick=()=>{};x=0;y=0;constructor(){this.el.append(this.lines,this.head,this.tags),this.el.addEventListener(`keydown`,e=>{let t=Array.from(this.tags.querySelectorAll(`button`)),n=t.indexOf(document.activeElement),r=e.key===`ArrowRight`||e.key===`ArrowDown`?1:e.key===`ArrowLeft`||e.key===`ArrowUp`?-1:0;r&&(e.preventDefault(),t[(n+r+t.length)%t.length]?.focus())})}get open(){return!this.el.hidden}get first(){return this.list.find(e=>!e.why)??null}show(e,t,n,r,i){this.list=r,this.pick=i,l3(this.head,$(`b`,{class:n.latin?`latin`:``},n.name),n.text?$(`span`,{class:n.tone},n.text):null);let a=r.length,o=Math.min(4.1,1.12*(a-1)),s=Array.from({length:a},(e,t)=>-Math.PI/2-o/2+(a>1?t*o/(a-1):o/2)).sort((e,t)=>Math.abs(e+Math.PI/2)-Math.abs(t+Math.PI/2)||t-e),c=r.map((e,t)=>({dx:Math.cos(s[t])*104,dy:Math.sin(s[t])*78}));l3(this.tags,r.map((e,t)=>{let{dx:n,dy:r}=c[t];return $(`button`,{type:`button`,role:`menuitem`,class:`${n>24?`right`:n<-24?`left`:`mid`}${e.why?` no`:``}`,"data-id":e.id,"aria-disabled":e.why?`true`:void 0,style:{left:`${n.toFixed(0)}px`,top:`${r.toFixed(0)}px`,"--i":String(t)},onclick:t=>{e.why||this.pick(e,t.shiftKey)}},t6(e.icon),$(`span`,{},e.label,e.why?$(`small`,{},e.why):null))})),l3(this.lines,c.map(({dx:e,dy:t})=>c3(`path`,{d:`M0 0Q${(e*.18).toFixed(1)} ${t.toFixed(1)} ${e.toFixed(1)} ${t.toFixed(1)}`})),c3(`circle`,{r:5})),this.el.hidden=!1,this.move(e,t),this.tags.getBoundingClientRect();let l=0,u=0,d=0,f=0;for(let e of this.tags.children){let t=e.getBoundingClientRect();l=Math.max(l,22-t.left),u=Math.max(u,t.right-innerWidth+34),d=Math.max(d,10-t.top),f=Math.max(f,t.bottom-innerHeight+130*u3())}this.shift=[l-u,d-f],this.move(e,t),this.tags.querySelector(`button:not(.no)`)?.focus({preventScroll:!0})}shift=[0,0];move(e,t){this.x=e,this.y=t,this.el.style.transform=`translate(${(e+this.shift[0]).toFixed(1)}px, ${(t+this.shift[1]).toFixed(1)}px)`}hide(){this.el.hidden||(this.el.hidden=!0,this.shift=[0,0],this.el.contains(document.activeElement)&&document.activeElement.blur())}},f6={heat:{title:`You cooked`,short:`Too hot`,tint:[1,.35,.08],helps:[`heat`,`repair`,`speed`]},starved:{title:`You starved`,short:`No energy left`,tint:[.6,.6,.65],helps:[`uptake`,`affinity`,`storage`,`yield`,`light`,`digest`,`sense`]},virus:{title:`A virus burst you`,short:`Infected`,tint:[1,.25,.75],helps:[`immunity`,`repair`]},oxygen:{title:`Oxygen burned you from the inside`,short:`Oxygen poisoning`,tint:[.4,.75,1],helps:[`oxygen`,`repair`,`speed`]},uv:{title:`Sunlight broke your DNA`,short:`Ultraviolet burn`,tint:[.75,.5,1],helps:[`shade`,`repair`]},eaten:{title:`You were eaten`,short:`Bitten`,tint:[1,.15,.1],helps:[`speed`,`burst`,`stealth`,`armour`,`sense`,`vision`,`size`]},stung:{title:`You were stung to death`,short:`Stung`,tint:[1,.3,.3],helps:[`armour`,`speed`,`sense`]},suffocated:{title:`You suffocated`,short:`No oxygen`,tint:[.35,.45,.8],helps:[`gills`,`lungs`,`upkeep`]},dried:{title:`You dried out`,short:`Drying out`,tint:[.95,.75,.4],helps:[`skin`,`support`,`speed`]},digested:{title:`You were digested`,short:`Being digested`,tint:[.9,.8,.3],helps:[`speed`,`burst`,`armour`]}};function p6(e,t,n){let r=e.traits,i=e.here,a=n?e.creatures.find(e=>e.sp.id===n)?.sp:void 0,o=a?`${/^[AEIOU]/.test(a.name)?`an`:`a`} ${a.latin?a.name:a.name.toLowerCase()}`:`something larger`;switch(t){case`heat`:return`The fluid around you reached ${Math.round(i.temperature)} °C. Your proteins and membrane hold up to ${Math.round(r.heat)} °C.`;case`starved`:return e.lineage.fuel?`You burned your last reserves. There was too little ${e.lineage.fuel} where you were.`:e.lineage.light?`You burned your last reserves. There was too little light where you were.`:`You burned your last reserves before you found another meal.`;case`virus`:return`It copied itself inside you until you broke open. Your defences stop about ${Math.round(r.immunity*100)} in 100 infections.`;case`oxygen`:return`Oxygen reached ${Math.round(i.oxygen*100)}% of a modern sunlit mat. Your enzymes tolerate ${Math.round(r.oxygen*100)}%.`;case`uv`:return`There is no ozone layer yet. Near the surface, ultraviolet light cuts DNA faster than you can mend it.`;case`eaten`:return`You were caught by ${o}.`;case`stung`:return`You touched ${o}.`;case`suffocated`:return`The water held ${Math.round(i.oxygen*100)}% of the oxygen it could, and your body needed more.`;case`dried`:return`Your skin lost water faster than you could replace it.`;case`digested`:return`You were swallowed by ${o}, and its enzymes did the rest.`}}function m6(e){let t=(e,t)=>`${e>=100?Math.round(e/10)*10:e>=10?Math.round(e):Math.round(e*10)/10} ${t}`;return e<1e-6?t(e*1e9,`nm`):e<.001?t(e*1e6,`µm`):e<.01?t(e*1e3,`mm`):e<1?t(e*100,`cm`):t(e,`m`)}var h6=[{name:`Hadean`,from:4400,to:4031,color:`#ae027e`},{name:`Archean`,from:4031,to:2500,color:`#f0047f`},{name:`Paleoproterozoic`,from:2500,to:1600,color:`#f74370`},{name:`Mesoproterozoic`,from:1600,to:1e3,color:`#fdb462`},{name:`Tonian`,from:1e3,to:720,color:`#febf4e`},{name:`Cryogenian`,from:720,to:635,color:`#fecc5c`},{name:`Ediacaran`,from:635,to:538.8,color:`#fed96a`},{name:`Cambrian`,from:538.8,to:486.9,color:`#7fa056`},{name:`Ordovician`,from:486.9,to:443.1,color:`#009270`},{name:`Silurian`,from:443.1,to:419.6,color:`#b3e1b6`},{name:`Devonian`,from:419.6,to:358.9,color:`#cb8c37`},{name:`Carboniferous`,from:358.9,to:298.9,color:`#67a599`},{name:`Permian`,from:298.9,to:251.9,color:`#f04028`},{name:`Triassic`,from:251.9,to:201.4,color:`#812b92`},{name:`Jurassic`,from:201.4,to:143.1,color:`#34b2c9`},{name:`Cretaceous`,from:143.1,to:66,color:`#7fc64e`},{name:`Paleogene`,from:66,to:23,color:`#fd9a52`},{name:`Neogene`,from:23,to:2.6,color:`#ffe619`},{name:`Quaternary`,from:2.6,to:0,color:`#f9f97f`}],g6=e=>h6.find(t=>e<=t.from&&e>=t.to)??h6[0],_6=h6[0].from,v6=e=>`${Math.round(e>=1e3?Math.round(e/10)*10:e).toLocaleString(`en-US`)} million years ago`,y6=class{el;mark;constructor(){this.mark=$(`i`,{class:`now`}),this.el=$(`div`,{class:`column`,"aria-hidden":`true`},[...h6].reverse().map(e=>$(`b`,{title:e.name,style:{flex:String(e.from-e.to),background:e.color}})),this.mark)}set(e){this.mark.style.bottom=`${(1-e/_6)*100}%`}};function b6(e){let{color:t}=g6(e),[n,r,i]=[1,3,5].map(e=>(parseInt(t.slice(e,e+2),16)/255)**2.2),a=document.documentElement.style;a.setProperty(`--era`,t),a.setProperty(`--on-era`,.2126*n+.7152*r+.0722*i>.22?`#0d2227`:`#fff`)}function x6(e){let t=$(`i`),n=$(`u`),r=$(`span`,{},e),i=$(`b`);return{bar:t,limit:n,label:r,value:i,row:$(`div`,{class:`gauge`},r,i,$(`div`,{class:`track`},t,n))}}var S6={luca:`heat`,archaeon:`oxygen`,cyano:`uv`,alga:`uv`},C6={feed:`F`,hide:`H`,rest:`R`,avoid:`X`,breathe:`B`,divide:`E`,genome:`G`},w6=new G,T6=new G,E6=new G,eb=[[`steer`,`Hold the left mouse button: it swims after the pointer`],[`go`,`Click a place to send it there`],[`thing`,`Click on something and choose what to do with it`],[`depth`,`Click the strip on the right edge to rise or dive`],[`turn`,`Hold the right mouse button to look around`],[`zoom`,`Turn the wheel to move closer or further away`],[`pause`,`Press Space to stop time while you think`]];function tb(e,t,n){let r=t=>m6(Math.max(0,t)*e.lineage.unit),i=e=>`${Math.ceil((1-n)*e)} s to go`;switch(t.kind){case`rise`:return e.you.y<t.height?`${r(t.height-e.you.y)} below the open water`:`Stay up here`;case`cells`:return`${e.you.cells} of ${t.count} cells`;case`hunt`:case`gulp`:return`${Math.floor(n*t.count+1e-6)} of ${t.count}`;case`walk`:return`${Math.floor(n*t.distance)} of ${t.distance} body lengths`;case`settle`:case`float`:case`evade`:case`strand`:return i(t.seconds);default:return n>0?`${Math.round(n*100)}%`:``}}var nb=class{el=$(`div`,{class:`depth`,title:``});band=$(`div`,{class:`band`});mark=$(`i`);goal=$(`u`);next=$(`b`,{class:`next`,hidden:!0});say=$(`span`,{hidden:!0});timer=0;low=0;top=1;w=null;constructor(e){this.el.append(this.band,this.goal,this.next,this.mark,this.say);let t=e=>{let t=this.el.getBoundingClientRect();return this.top-(e.clientY-t.top)/t.height*(this.top-this.low)};this.el.addEventListener(`click`,n=>e(t(n))),this.el.addEventListener(`mousemove`,e=>{let n=this.w;if(!n)return;let r=t(e),i=n4(n,n.at(n.you.x,r,n.you.z),n.you.x,n.you.z);this.say.hidden=!1,this.say.style.top=`${e.clientY-this.el.getBoundingClientRect().top}px`,this.say.classList.toggle(`danger`,!!i?.bad),l3(this.say,$(`b`,{},`Go to ${m6(Math.max(0,r-this.low)*n.lineage.unit)} above the bottom`),i?.text??``)}),this.el.addEventListener(`mouseleave`,()=>this.say.hidden=!0)}update(e,t,n,r){this.w=e;let i=e.you,a=e.traits.swim>=.3&&!i.onLand;if(this.el.hidden=!a,!a)return;let o=e.layout.field.height(i.x,i.z),s=e.stage.id===`delta`?0:e.stage.ceiling;this.low+=(o-this.low)*Math.min(1,r*3||1),this.top=s;let c=e=>`${(Math.min(1,Math.max(0,(e-this.low)/(s-this.low)))*100).toFixed(1)}%`;if(this.mark.style.bottom=c(i.y),this.goal.hidden=t===null,t!==null&&(this.goal.style.bottom=c(t)),this.next.hidden=n===null,n!==null&&(this.next.style.bottom=c(n)),this.timer-=r,this.timer>0)return;this.timer=.4;let l=[];for(let t=0;t<=22;t++)l.push(this.colour(e,this.low+.5+t/22*(s-this.low-1)));this.band.style.background=`linear-gradient(to top, ${l.join(`,`)})`}colour(e,t){let n=e.you,r=e.at(n.x,t,n.z),i=e.traits,a=(e,t,n)=>e.map((e,r)=>e+(t[r]-e)*Math.min(1,Math.max(0,n))),o=[22,58,66];return e.stage.id===`vent`?(o=a(o,[255,205,120],r.fuel**.7),r.temperature>i.heat&&(o=a([226,92,48],[255,60,30],(r.temperature-i.heat)/30))):e.lineage.oxygen===`poison`?(o=a(o,[196,226,240],r.oxygen),r.oxygen>i.oxygen&&(o=a(o,[255,96,64],.65))):(o=a([10,32,38],e.stage.micro?[255,243,196]:[126,196,206],r.light**1.3),e.stage.micro&&Math.max(0,r.uv*15-1.4)*(1-i.shade)>.4&&(o=a(o,[190,96,255],.55)),e.lineage.oxygen===`need`&&r.oxygen<.55&&(o=a(o,[92,84,48],(.55-r.oxygen)*3))),`rgb(${o.map(e=>Math.round(e)).join(` `)})`}},rb=class{hands;el;column=new y6;pie=new d6;skills;who=$(`h2`);when=$(`p`);aim=$(`section`,{class:`aim`,"aria-label":`Next step`});gone=$(`i`);reads=$(`span`);way=$(`div`,{class:`way`,hidden:!0});wayText=$(`span`);health=x6(`Health`);energy=x6(`Energy`);hazard=x6(``);food=x6(``);breath=x6(`Oxygen`);moist=x6(`Moisture`);stamina=x6(`Stamina`);virus=x6(`Virus copies`);growBar=$(`i`);grown=$(`span`);notes=$(`div`,{class:`notes`,role:`status`,"aria-live":`polite`});scale=$(`div`,{class:`scale`},$(`span`));flash=$(`div`,{class:`flash`});doing=$(`p`,{class:`doing`});queue=$(`ol`,{class:`queue`});bar=$(`div`,{class:`bar`});rates;instinct;cams;depth;tip=$(`div`,{class:`tip`,hidden:!0});about=$(`aside`,{class:`about`,hidden:!0});steps=$(`ol`,{class:`steps`,hidden:!0});over=c3(`svg`,{class:`over`,"aria-hidden":`true`});route=c3(`path`,{class:`route`});target=c3(`path`,{class:`target`});hover=c3(`path`,{class:`hover`});you=c3(`path`,{class:`you`});plumb=c3(`path`,{class:`plumb`});scents=[];shown=new Map;barKey=``;queueKey=``;tipKey=``;onTaught=()=>{};constructor(e){this.hands=e,this.depth=new nb(t=>e.depth(t)),this.skills=new a6((t,n)=>e.choose(t,n),e=>this.note(e,`plain`,3));let t=(t,n,r)=>$(`button`,{type:`button`,title:r,"aria-label":r,"aria-pressed":`false`,onclick:()=>e.rate(t)},t6(n));this.rates=[t(0,`pause`,`Stop time (Space)`),t(1,`play`,`Normal speed (1)`),t(2,`fast`,`Twice as fast (2)`),t(3,`faster`,`Three times as fast (3)`)],this.instinct=$(`button`,{type:`button`,class:`switch`,title:`It runs from hunters, leaves harmful water and eats what comes close, without being told (I)`,onclick:()=>e.instinct()},t6(`instinct`),$(`span`,{},`Instinct`));let n=(t,n,r)=>$(`button`,{type:`button`,title:r,"aria-pressed":`false`,onclick:()=>e.camera(t)},t6(`${t}-cam`),n);this.cams={follow:n(`follow`,`Follow`,`The camera stays on your body (V)`),behind:n(`behind`,`Behind`,`The camera stays on your body and turns with it`),free:n(`free`,`Free`,`The camera goes where you put it, with the arrow keys or the middle button (V)`)};for(let e=0;e<9;e++)this.scents.push(c3(`path`,{d:`M0 0`}));this.over.append(this.plumb,...this.scents,this.route,this.target,this.hover,this.you),this.el=$(`div`,{class:`hud`},this.flash,this.over,this.depth.el,$(`div`,{class:`top`},$(`div`,{class:`who`},this.who,this.when,this.steps,this.about),this.aim),this.way,this.notes,this.scale,$(`div`,{class:`cams`,role:`group`,"aria-label":`Camera`},Object.values(this.cams)),this.skills.el,this.tip,this.pie.el,$(`div`,{class:`tray`},$(`div`,{class:`growth`},this.growBar,this.grown),$(`div`,{class:`now`},$(`div`,{class:`clock`},$(`div`,{class:`rates`,role:`group`,"aria-label":`Speed of time`},this.rates),this.instinct,$(`button`,{type:`button`,class:`switch`,title:`Menu (P)`,"aria-label":`Menu`,onclick:()=>e.menu()},t6(`menu`))),$(`div`,{class:`orders`},this.doing,this.queue)),this.bar,$(`div`,{class:`needs`},this.health.row,this.energy.row,this.stamina.row,this.breath.row,this.moist.row,this.hazard.row,this.food.row,this.virus.row)))}begin(e,t,n,r,i){l3(this.who,t),l3(this.when,`Generation ${r+1}, ${v6(n)}`),this.column.set(n),b6(n);let a=e.deeds[0]?.t;if(this.aim.classList.toggle(`ready`,!!a),a)l3(this.aim,$(`h2`,{},`Next step: ${a.name.replace(/^./,e=>e.toLowerCase())}`),$(`p`,{},a.how),$(`div`,{class:`gone`},$(`div`,{class:`track`},this.gone),this.reads),a.deed.kind===`cells`?null:$(`button`,{type:`button`,class:`go`,onclick:()=>this.hands.choose({id:`deed`,label:`Do it`,icon:`deed`,order:{kind:`deed`,id:a.id}},!1)},`Do it for me`));else{let t=i.needs.filter(e=>!e.done).length;l3(this.aim,$(`h2`,{},i.title),$(`p`,{},i.text),i.needs.length?$(`ul`,{class:`needed`,"aria-label":`${t} still missing`},i.needs.map(t=>$(`li`,{class:t.done?`done`:``},$(`i`,{class:`bead`},p3(e.lineage.id,t.id)),t.name))):null)}l3(this.way,c3(`svg`,{viewBox:`-14 -14 28 28`,"aria-hidden":`true`},c3(`path`,{d:`M-9 6 0-7 9 6 0 1z`})),this.wayText),this.notes.replaceChildren(),this.barKey=this.queueKey=``,this.skills.begin(e),this.pie.hide()}teach(){l3(this.steps,eb.map(([e,t])=>$(`li`,{"data-id":e},t)),$(`button`,{type:`button`,class:`plainlink`,onclick:()=>this.taught()},`Hide this list`)),this.steps.hidden=!1}taught(){this.steps.hidden=!0,this.onTaught()}did(e){if(this.steps.hidden)return;let t=this.steps.querySelector(`[data-id="${e}"]`);t&&!t.classList.contains(`done`)&&(t.classList.add(`done`),this.steps.querySelector(`li:not(.done)`)||setTimeout(()=>this.taught(),1600))}explain(e,t,n,r){l3(this.about,$(`h3`,{class:t?`latin`:``},e),n?$(`p`,{class:`dim`},n):null,$(`p`,{},r),$(`button`,{type:`button`,class:`x`,"aria-label":`Close`,onclick:()=>this.forget()},t6(`close`))),this.about.hidden=!1}forget(){return!this.about.hidden&&(this.about.hidden=!0,!0)}show(e,t){this.shown.get(e.row)!==t&&(this.shown.set(e.row,t),e.row.hidden=!t)}set(e,t,n,r,i=!1){e.bar.style.transform=`scaleX(${Math.min(1,Math.max(0,t)).toFixed(3)})`,e.value.textContent!==n&&(e.value.textContent=n),e.limit.hidden=r===void 0,r!==void 0&&(e.limit.style.left=`${Math.min(100,r*100).toFixed(1)}%`),e.row.classList.toggle(`bad`,i)}gauges(e){let t=e.you,n=e.traits,r=e.here,i=e.lineage;this.set(this.health,t.health/e.body.maxHealth,`${Math.ceil(t.health)}`,void 0,t.health<e.body.maxHealth*.35),this.set(this.energy,t.energy/e.body.storage,`${Math.ceil(t.energy)}`,void 0,t.energy<e.body.storage*.18),this.growBar.style.transform=`scaleX(${t.biomass.toFixed(3)})`;let a=t.biomass>=1?e.stage.micro?`Fully grown, ready to divide`:`Fully grown, ready to reproduce`:`Grown ${Math.floor(t.biomass*100)}%${t.pool<1?`, needs food to go on`:``}`;this.grown.textContent!==a&&(this.grown.textContent=a),this.growBar.parentElement.classList.toggle(`full`,t.biomass>=1);let o=S6[i.id];this.show(this.hazard,!!o),o===`heat`?(this.hazard.label.textContent=`Temperature`,this.set(this.hazard,(r.temperature-20)/110,`${Math.round(r.temperature)} °C`,(n.heat-20)/110,r.temperature>n.heat)):o===`oxygen`?(this.hazard.label.textContent=`Oxygen here`,this.set(this.hazard,r.oxygen/1.4,`${Math.round(r.oxygen*100)}%`,n.oxygen/1.4,r.oxygen>n.oxygen)):o===`uv`&&(this.hazard.label.textContent=`Ultraviolet`,this.set(this.hazard,r.uv,r.uv<.02?`none`:`${Math.round(r.uv*100)}%`,.1,r.uv>.1)),this.show(this.food,!!i.fuel||!!i.light),i.fuel?(this.food.label.textContent=`Hydrogen`,this.set(this.food,r.fuel,r.fuel<.05?`trace`:`${Math.round(r.fuel*100)}%`)):i.light&&(this.food.label.textContent=e.clock.sun<0?`Light (night)`:`Light`,this.set(this.food,r.light,`${Math.round(r.light*100)}%`)),this.show(this.stamina,!e.stage.micro),this.set(this.stamina,t.stamina,`${Math.round(t.stamina*100)}%`,void 0,t.stamina<.15),this.show(this.breath,i.oxygen===`need`),i.oxygen===`need`&&this.set(this.breath,t.oxygen,`${Math.round(t.oxygen*100)}%`,void 0,t.oxygen<.25),this.show(this.moist,e.stage.id===`delta`),this.set(this.moist,t.moisture,`${Math.round(t.moisture*100)}%`,void 0,t.moisture<.25),this.show(this.virus,t.virus>0),t.virus>0&&this.set(this.virus,t.virus/4,`${Math.ceil(2**Math.min(8,t.virus*2))}`,void 0,!0);let s=e.deeds[0];if(!s)return;this.gone.style.transform=`scaleX(${Math.min(1,s.progress)})`;let c=tb(e,s.t.deed,s.progress);this.reads.textContent!==c&&(this.reads.textContent=c)}orders(e,t,n,r){let i=n>0?c4(e,t.doing):t.order?`Next: ${l4(e,t.order).text.replace(/^./,e=>e.toLowerCase())}`:`Time stands still`;this.doing.textContent!==i&&(this.doing.textContent=i),this.doing.classList.toggle(`alarm`,t.doing.what===`flee`||t.doing.what===`leave`);let a=t.queue.map(t=>l4(e,t).text).join(`|`);a!==this.queueKey&&(this.queueKey=a,l3(this.queue,t.queue.map((t,n)=>{let r=l4(e,t);return $(`li`,{},$(`button`,{type:`button`,title:`Cancel`,"aria-label":`Cancel: ${r.text}`,onclick:()=>this.hands.drop(n)},n?[t6(r.icon),$(`span`,{},r.text)]:null,t6(`close`)))}))),this.rates.forEach((e,t)=>e.setAttribute(`aria-pressed`,String(t===n))),this.instinct.setAttribute(`aria-pressed`,String(t.instinct));for(let[e,t]of Object.entries(this.cams))t.setAttribute(`aria-pressed`,String(e===r));let o=a4(e,t),s=t.order?.kind,c=o.map(e=>`${e.id}${e.label}${e.why?`-`:``}${e.order?.kind===s?`*`:``}`).join();if(c===this.barKey){let e=o.find(e=>e.id===`divide`)?.why;e&&(this.bar.querySelector(`[data-id="divide"]`).title=e)}else this.barKey=c,l3(this.bar,o.map(n=>$(`button`,{type:`button`,"data-id":n.id,class:`${n.id===`divide`?`main`:``}${n.id===`avoid`&&!n.why?` alarm`:``}`,"aria-disabled":n.why?`true`:void 0,title:n.why??``,"aria-pressed":n.order&&n.order.kind===s?`true`:void 0,onclick:r=>{let i=a4(e,t).find(e=>e.id===n.id);i&&!i.why?this.hands.choose(i,r.shiftKey):i?.why&&this.note(`${i.why}.`,`plain`,3)}},t6(n.icon),$(`span`,{},n.label),$(`kbd`,{},C6[n.id]??``))))}project(e,t){E6.copy(e).applyMatrix4(t.matrixWorldInverse);let n=-E6.z;return E6.applyMatrix4(t.projectionMatrix),E6.set((E6.x*.5+.5)*innerWidth,(-E6.y*.5+.5)*innerHeight,n)}flat(e,t,n,r){let i=``;for(let n=0;n<=28;n++){let a=n/28*Math.PI*2,o=this.project(w6.set(e.x+Math.cos(a)*t,e.y,e.z+Math.sin(a)*t),r);if(o.z<.1)return``;i+=`${n?`L`:`M`}${o.x.toFixed(1)} ${o.y.toFixed(1)}`}if(e.y-n>t*.8){let t=this.project(e,r).clone(),a=this.project(w6.set(e.x,n,e.z),r);a.z>.1&&(i+=`M${t.x.toFixed(1)} ${t.y.toFixed(1)}L${a.x.toFixed(1)} ${a.y.toFixed(1)}m-5 0h10`)}return i}circle(e,t,n,r=9){let i=this.project(e,n);if(i.z<.1)return``;let a=Math.max(r,t*innerHeight/(2*Math.tan(n.fov*Math.PI/360)*i.z));return`M${(i.x-a).toFixed(1)} ${i.y.toFixed(1)}a${a.toFixed(1)} ${a.toFixed(1)} 0 1 0 ${(a*2).toFixed(1)} 0a${a.toFixed(1)} ${a.toFixed(1)} 0 1 0 ${(-a*2).toFixed(1)} 0`}marks(e,t,n,r,i,a,o){let s=innerWidth-40,c=innerHeight-128*u3(),{micro:l}=e.stage,u=e=>e.z>.1&&e.x>24&&e.x<s&&e.y>12&&e.y<c,d=(e,t)=>{let n=innerWidth/2,r=innerHeight/2-40,i=t.x-n,a=t.y-r;t.z<.1&&([i,a]=[-i,-a]);let o=Math.min((i>0?s-14-n:n-42)/Math.max(1,Math.abs(i)),(a>0?c-14-r:r-26)/Math.max(1,Math.abs(a)));e.setAttribute(`transform`,`translate(${(n+i*o).toFixed(1)} ${(r+a*o).toFixed(1)}) rotate(${(Math.atan2(a,i)*180/Math.PI).toFixed(1)})`)};this.scents.forEach((t,r)=>{let a=e.scents[r];if(!a)return t.setAttribute(`d`,``);let o=this.project(i(a,w6),n);if(t.setAttribute(`class`,a.kind),t.style.opacity=Math.min(1,.3+a.strength*.7).toFixed(2),u(o))return t.setAttribute(`transform`,`translate(${o.x.toFixed(1)} ${o.y.toFixed(1)})`),t.setAttribute(`d`,a.kind===`fuel`||a.kind===`light`?`M-7 0h4M3 0h4M0-7v4M0 3v4`:`M-6.5 0a6.5 6.5 0 1 0 13 0a6.5 6.5 0 1 0-13 0`);d(t,o),t.setAttribute(`d`,`M-9-7 8 0-9 7-5 0z`)});let f=l?e.traits.size*1.1:e.traits.size*.2,p=this.project(w6.set(r.x,r.y+f,r.z),n),m=u(p);this.you.setAttribute(`d`,m?`M0 0-6.5-9.5 0-14 6.5-9.5z`:`M-12-10 11 0-12 10-6 0z`),m?this.you.setAttribute(`transform`,`translate(${p.x.toFixed(1)} ${(p.y-9).toFixed(1)})`):d(this.you,p);let h=``,g=``,_=l?e.traits.size*1.2:e.traits.size*.45,v=this.project(r,n).clone(),y=v.z>.1?v:null;for(let r of t.queue){let t=null,a=0;if(r.kind===`go`)t=r;else if(r.kind===`take`)t=r.grain;else if(`id`in r&&typeof r.id==`number`&&r.kind!==`avoid`){let n=e.creatures.find(e=>e.id===r.id);n&&([t,a]=[n,l?n.size*1.3:n.size*.56])}if(!t)continue;let o=i(t,new G);g+=r.kind===`go`?this.flat(o,_,e.layout.field.height(o.x,o.z),n):this.circle(o,Math.max(a,.2),n,8);let s=this.project(o,n).clone();y&&s.z>.1&&(h+=`M${y.x.toFixed(1)} ${y.y.toFixed(1)}L${s.x.toFixed(1)} ${s.y.toFixed(1)}`),y=s.z>.1?s:null}let b=e.layout.field.height(r.x,r.z),x=r.y-b;if(t.hand){let r=i(t.hand,new G),a=this.project(r,n).clone();g=this.flat(r,_,e.layout.field.height(r.x,r.z),n),v.z>.1&&a.z>.1&&(h=`M${v.x.toFixed(1)} ${v.y.toFixed(1)}L${a.x.toFixed(1)} ${a.y.toFixed(1)}`)}if(this.route.setAttribute(`d`,h),this.target.setAttribute(`d`,g),this.plumb.setAttribute(`d`,x>_*2&&x<40&&v.z>.1?this.flat(T6.set(r.x,b+.05,r.z),_*.7,b,n)+this.drop(r,b,n):``),this.lead(e,n,i,u,s,c),a&&!this.pie.open){let t=a.thing.kind===`place`;this.hover.setAttribute(`d`,t?this.flat(a.at,a.radius*.8,e.layout.field.height(a.at.x,a.at.z),n):this.circle(a.at,a.radius,n)),this.hover.setAttribute(`class`,`hover ${o?.tone??`plain`}${t?` place`:``}`)}else this.hover.setAttribute(`d`,``)}drop(e,t,n){let r=this.project(e,n).clone(),i=this.project(w6.set(e.x,t,e.z),n);return r.z>.1&&i.z>.1?`M${r.x.toFixed(1)} ${r.y.toFixed(1)}L${i.x.toFixed(1)} ${i.y.toFixed(1)}`:``}lead(e,t,n,r,i,a){let o=o4(e);if(this.way.hidden=!o,!o)return;let s=this.project(n(o,w6),t),c=innerWidth/2,l=innerHeight/2-40,u=s.x-c,d=s.y-l;s.z<.1&&([u,d]=[-u,-d]);let f=.13*innerHeight+76*u3(),p=r(s)&&s.y>f,m=p?1:Math.min((u>0?i-90-c:c-120)/Math.max(1,Math.abs(u)),(d>0?a-60-l:l-f)/Math.max(1,Math.abs(d)));this.way.style.transform=`translate(${(c+u*m).toFixed(0)}px, ${(l+d*m).toFixed(0)}px)`,this.way.classList.toggle(`there`,p),this.way.firstElementChild.style.transform=`rotate(${p?180:Math.atan2(d,u)*180/Math.PI+90}deg)`;let h=m6(e.dist(e.you,o)*e.lineage.unit);this.wayText.textContent!==h&&(this.wayText.textContent=h)}label(e,t,n){let r=!!e&&(!!e.name||!!e.text);if(this.tip.hidden=!r,!r)return;let i=`${e.name}|${e.text}|${e.tone}`;i!==this.tipKey&&(this.tipKey=i,l3(this.tip,e.name?$(`b`,{class:e.latin?`latin`:``},e.name):null,e.text?$(`span`,{class:e.tone},e.text):null));let a=t>innerWidth-270;this.tip.style.transform=`translate(${(t+(a?-16:18)).toFixed(0)}px, ${(n+16).toFixed(0)}px)${a?` translateX(-100%)`:``}`}update(e,t,n,r,i,a){this.el.classList.toggle(`asking`,this.pie.open),this.gauges(e),this.orders(e,t,a.rate,a.cam),this.skills.update(e,t);let o=e.deeds[0]?.t.deed;this.depth.update(e,t.hand?.y??t.depth??(t.order?.kind===`go`?t.order.y:null),o?.kind===`rise`?o.height:null,a.dt),this.marks(e,t,n,r,i,a.hit,a.label),this.label(a.label,a.x,a.y);let s=Math.max(.01,n.position.distanceTo(r)),c=e.lineage.unit*2*Math.tan(n.fov*Math.PI/360)*s/innerHeight,l=c*120,u=10**Math.floor(Math.log10(l)),d=[5,2,1].find(e=>e*u<=l)*u;this.scale.style.width=`${(d/c).toFixed(1)}px`,this.scale.firstElementChild.textContent=m6(d)}note(e,t=`plain`,n=5,r){for(let t of Array.from(this.notes.children))if(t.firstChild?.textContent===e)return;let i=$(`p`,{class:t},$(`span`,{},e),r?$(`button`,{type:`button`,onclick:()=>{r.run(),i.remove()}},r.label):null);for(this.notes.append(i);this.notes.children.length>4;)this.notes.firstElementChild.remove();setTimeout(()=>i.classList.add(`gone`),n*1e3),setTimeout(()=>i.remove(),n*1e3+500)}hit(e,t){this.flash.style.background=`radial-gradient(ellipse at center, transparent 45%, rgb(${Math.round(e.r*255)} ${Math.round(e.g*255)} ${Math.round(e.b*255)}) 140%)`,this.flash.style.opacity=Math.min(.85,t).toFixed(2)}},ib={low:{resolution:.75,smoothing:0,shadows:1024,rays:8,detail:12},medium:{resolution:1,smoothing:2,shadows:1536,rays:14,detail:18},high:{resolution:1,smoothing:4,shadows:2048,rays:20,detail:26},ultra:{resolution:1.25,smoothing:4,shadows:4096,rays:28,detail:34}},ab={...ib.high,blur:.5,sharp:.5,grain:.4,bright:1,limit:0,showRate:!1,size:1,middle:!0,volume:.7,sensitivity:1,gentle:!1,instinct:!0,free:!1,behind:!1};function ob(e){let t={};try{t=JSON.parse(e??`{}`)}catch{}let{quality:n,...r}=t,i={...ab,...n?ib[n]:void 0};for(let e of Object.keys(ab))typeof r[e]==typeof ab[e]&&Object.assign(i,{[e]:r[e]});return i}var sb={12:16,18:24,26:36,34:48},cb=e=>({scale:1,msaa:e.smoothing,dofTaps:e.blur>0?sb[e.detail]??36:0,shaftSteps:e.rays,shadowSize:e.shadows,cellSteps:e.detail}),lb=e=>[e.shadows,e.rays,e.detail].join(),ub=[`Low`,`Medium`,`High`,`Ultra`],db=[{key:`smoothing`,name:`Smooth edges`,of:[[0,`Off`],[2,`2 samples`],[4,`4 samples`]]},{key:`shadows`,name:`Shadows`,of:[1024,1536,2048,4096].map((e,t)=>[e,ub[t]])},{key:`rays`,name:`Rays of light`,of:[[0,`Off`],...[8,14,20,28].map((e,t)=>[e,ub[t]])]},{key:`detail`,name:`Detail of cells`,of:[12,18,26,34].map((e,t)=>[e,ub[t]])}];function fb(e){let t=e.settings,n=$(`div`,{class:`sheetpage`}),r=$(`p`,{class:`dim`}),i=()=>void(r.textContent=e.drawing()),a=(t=!1)=>{e.changed(),t&&d(),i()},o=(e,...t)=>$(`label`,{},$(`span`,{},e),...t),s=(e,t,n,r)=>{let i=$(`select`,{onchange:()=>{r(Number(i.value)),a(!0)}},n.map(([e,n])=>$(`option`,{value:e,selected:Math.abs(e-t)<1e-6},n)));return o(e,i)},c=(e,n,r,i)=>o(e,$(`input`,{type:`range`,min:r,max:i,step:.05,value:t[n],oninput:e=>{t[n]=Number(e.target.value),a()}})),l=(e,n)=>$(`label`,{class:`check`},$(`input`,{type:`checkbox`,checked:t[n],onchange:e=>{t[n]=e.target.checked,a()}}),$(`span`,{},e)),u=e=>Object.keys(e).every(n=>t[n]===e[n]);function d(){let i=n.scrollTop,o=innerWidth*(devicePixelRatio||1),d=innerHeight*(devicePixelRatio||1),f=[...new Set([.5,.6,.67,.75,.85,1,1.25,1.5,t.resolution])].sort((e,t)=>e-t).map(e=>[e,`${Math.round(e*100)}%, ${Math.round(o*e)} × ${Math.round(d*e)}`]);n.replaceChildren($(`div`,{class:`card choosing`},$(`h1`,{},`Settings`),r,$(`section`,{},$(`h2`,{},`Picture`),$(`div`,{class:`seg`,role:`group`,"aria-label":`Presets`},Object.keys(ib).map((e,n)=>$(`button`,{type:`button`,"aria-pressed":String(u(ib[e])),onclick:()=>{Object.assign(t,ib[e]),a(!0)}},ub[n]))),s(`Resolution`,t.resolution,f,e=>t.resolution=e),db.map(e=>s(e.name,t[e.key],e.of,n=>t[e.key]=n)),s(`Frame rate`,t.limit,[[0,`As fast as the screen`],[144,`Up to 144`],[120,`Up to 120`],[60,`Up to 60`],[30,`Up to 30`]],e=>t.limit=e),c(`Lens blur`,`blur`,0,1),c(`Sharpness`,`sharp`,0,1),c(`Film grain`,`grain`,0,1),c(`Brightness`,`bright`,.6,1.6),l(`Show the frame rate while playing`,`showRate`)),$(`section`,{},$(`h2`,{},`Text and buttons`),c(`Size`,`size`,.8,1.6),l(`Keep them in the middle of an ultrawide screen`,`middle`)),$(`section`,{},$(`h2`,{},`Sound and game`),c(`Volume`,`volume`,0,1),c(`Camera speed`,`sensitivity`,.1,2.5),l(`Gentler world: half the damage, from the next life on`,`gentle`)),$(`div`,{class:`choices`},$(`button`,{type:`button`,class:`go`,onclick:e.back},`Done`),$(`button`,{type:`button`,class:`quiet`,onclick:()=>{let{instinct:e,free:n,behind:r}=t;Object.assign(t,ab,{instinct:e,free:n,behind:r}),a(!0)}},`Back to the defaults`)))),n.scrollTop=i}return d(),i(),Object.assign(n,{tick:i})}var pb=class{rate=0;frames=0;sum=0;low=0;wait=6;settle(){this.wait=6,this.low=0}frame(e){return this.wait-=e/1e3,this.frames++,this.sum+=e,this.sum<1e3?!1:(this.rate=this.frames*1e3/this.sum,this.low=this.wait<0&&this.rate<24?this.low+1:0,this.frames=this.sum=0,!0)}get slow(){return this.low>=6}},mb=(e,t,n=``)=>$(`button`,{type:`button`,class:n,onclick:t},e),hb=[[`Click in the water`,`go there, double-click to hurry`],[`Click on something`,`choose what to do with it, double-click for the obvious`],[`Right-click`,`more choices, for any place`],[`Shift and click`,`do it after everything else`],[`Hold right button`,`turn the camera`],[`Wheel`,`closer or further away`],[`V`,`the camera follows you, or is free`],[`Arrows, middle button`,`move a free camera`],[`Space, 1, 2, 3`,`stop time, or let it run faster`],[`F, H, R, X, B`,`feed, hide, rest, get away, get air`],[`Q, W, T, A, S, D`,`what your mutations let you do`],[`E`,`divide or reproduce`],[`G`,`look at your genome`],[`O`,`settings`],[`I`,`instinct on or off`],[`P or Esc`,`menu`]],gb=()=>$(`details`,{},$(`summary`,{},`Controls`),$(`dl`,{},hb.map(([e,t])=>[$(`dt`,{},e),$(`dd`,{},t)])));function _b(){if(!document.fullscreenEnabled)return null;let e=()=>document.fullscreenElement?`Leave full screen`:`Full screen`,t=mb(e(),()=>void(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).then(()=>t.textContent=e(),()=>{}),`quiet`);return t}var vb=(e,t)=>$(`a`,{href:t,target:`_blank`,rel:`noopener`},e);function yb(e){let t=e.saved;return $(`div`,{class:`title`},$(`div`,{class:`lead`},$(`h1`,{},`Evolve`),$(`p`,{},`You begin as one cell, 4.2 billion years ago. Your DNA copies itself, and never perfectly. You decide which mistakes to keep, and live with what they cost.`),$(`div`,{class:`choices`},t?mb(t.ending?`See where your line ended`:`Continue as ${iy[t.lineage].name}`,e.play,`go`):mb(`Begin`,e.fresh,`go`),t?mb(`Start a new life`,e.fresh,`quiet`):null,mb(`Settings`,e.settings,`quiet`),_b()),t&&!t.ending?$(`p`,{class:`dim`},`${v6(h4(t))}, ${t.genome.length} ${t.genome.length===1?`mutation`:`mutations`} in this lineage`):null,e.warning?$(`p`,{class:`cost`},e.warning):null,gb(),$(`details`,{},$(`summary`,{},`Credits`),$(`p`,{class:`dim`},`Pictures of the mutations: Lorc, Delapouite and others at `,vb(`game-icons.net`,`https://game-icons.net`),`, `,vb(`CC BY 3.0`,`https://creativecommons.org/licenses/by/3.0/`),`. Surface scans and rocks: `,vb(`Poly Haven`,`https://polyhaven.com`),`. Typeface: `,vb(`Archivo`,`https://github.com/Omnibus-Type/Archivo`),`. Rendering: `,vb(`Three.js`,`https://threejs.org`),`.`))))}function bb(e){let t=iy[e.run.lineage],n=lv[t.stage];return $(`div`,{class:`sheetpage`},$(`div`,{class:`card`},$(`h1`,{},`Paused`),$(`p`,{},t.what),$(`p`,{class:`dim`},`${n.place}, ${v6(h4(e.run))}. ${n.crisis}`),$(`div`,{class:`choices`},mb(`Resume`,e.resume,`go`),mb(`Look at your genome`,e.genome,`quiet`),mb(`Settings`,e.settings,`quiet`),_b()),gb(),$(`details`,{},$(`summary`,{},`Stop evolving here`),$(`p`,{},`Your line stays as it is, for good, and you see what became of it.`),mb(`Stay as you are`,e.stay,`quiet`)),mb(`Save and go to the title`,e.quit,`quiet`)))}function xb(e){let{loss:t,run:n}=e;return $(`div`,{class:`sheetpage`},$(`div`,{class:`card`},$(`h1`,{},e.title),$(`p`,{},e.why),t.extinct?[$(`p`,{},`You were one of the last of your kind, and now your line has died out. A cousin that split off earlier carries on.`),t.lost.length?$(`p`,{class:`cost`},`Mutations lost with you: ${t.lost.map(e=>f4(n.lineage,e).name).join(`, `)}.`):null]:$(`p`,{},`You leave no offspring, but your siblings share your genome. ${Math.round(n.population)}% of the population is left. The smaller it gets, the fewer mutations turn up.`),e.helps.length?$(`p`,{class:`dim`},`Mutations that would have helped: ${e.helps.join(`, `)}.`):null,$(`div`,{class:`choices`},mb(t.extinct?`Carry on as a cousin`:`Carry on as a sibling`,e.again,`go`))))}function Sb(e,t,n){let r=iy[e.to],i=lv[r.stage],a=mb(`The world is forming`,n,`go`);a.disabled=!0;let o=$(`div`,{class:`sheetpage story`},$(`div`,{class:`card`},$(`h1`,{},e.name),$(`p`,{},e.story),$(`p`,{class:`jump`},$(`b`,{style:{color:g6(t).color}},v6(t)),` to `,$(`b`,{style:{color:g6(i.from).color}},v6(i.from))),$(`h2`,{},r.name),$(`p`,{},r.what),$(`p`,{class:`dim`},i.crisis),$(`div`,{class:`choices`},a)));return Object.assign(o,{ready:e=>{a.disabled=!e,a.textContent=`Live as ${r.name}`,e&&a.focus()}})}function Cb(e){return $(`ol`,{class:`trail`},e.path.map(e=>{let t=iy[e.lineage];return $(`li`,{style:{"--c":g6(lv[t.stage].from).color}},$(`b`,{},t.name),$(`span`,{},e.genome.map(t=>f4(e.lineage,t).name).join(`, `)||`no mutations`))}))}function wb(e,t){let n=e.path[e.path.length-1],r=e.ending&&e.ending!==`stayed`?ay[e.ending]:null;return $(`div`,{class:`sheetpage`},$(`div`,{class:`card wide`},$(`h1`,{},r?r.title:`Your line stopped here, and lived`),$(`p`,{},r?r.text:`Not everything has to become something else. Your descendants are ${e3(n.lineage,n.genome)}.`),r?$(`p`,{},$(`b`,{},`Alive today: `),r.living.replace(/^None\. But/,`none, but`).replace(/^None\./,`none.`)):null,$(`h2`,{},`How you got here`),Cb(e),$(`h2`,{},`Take another road`),$(`div`,{class:`choices`},e.path.map((e,n)=>mb(`From ${iy[e.lineage].name}`,()=>t.rewind(n),`quiet`)),mb(`Start a new life`,t.fresh,`go`))))}var Tb=42,Eb=62,e8=(e,t,n)=>e<t?t:e>n?n:e,t8=class{camera;yaw=0;pitch=-.16;zoom=1;aside=0;above=0;focus=5;free=!1;behind=!1;held=0;spot=new G;at=new G(NaN,0,0);origin=new G;dist=6;shift=0;rise=0;boom=new G;climb=0;shake=0;close=6;constructor(e){this.camera=e}along(e,t){let n=Math.max(-1.5,this.pitch-e),r=Math.cos(n);return t.set(Math.cos(this.yaw)*r,Math.sin(n),Math.sin(this.yaw)*r)}cut(){this.at.x=NaN,this.climb=NaN,this.shift=this.aside,this.rise=this.above}bump(e){this.shake=Math.min(1,this.shake+e)}turn(e,t){this.held=2.5,this.yaw+=e,this.pitch=e8(this.pitch-t,-1.45,1.2)}scale(e){this.zoom=e8(this.zoom*e,.7,Eb/this.close)}setFree(e){e&&!this.free&&this.spot.copy(Number.isNaN(this.at.x)?this.origin:this.at),this.free=e}move(e,t){this.setFree(!0);let n=Math.cos(this.yaw),r=Math.sin(this.yaw);this.spot.x+=n*t-r*e,this.spot.z+=r*t+n*e}lead(e,t,n,r){if(!this.behind||this.free)return e;let i=this.perPixel*1.5,a=(n-innerWidth/2)*i,o=(innerHeight*.47-r)*i,s=90*i,c=Math.cos(this.yaw),l=Math.sin(this.yaw),u=t.you;return{x:u.x+c*s-l*a,y:u.y+o,z:u.z+l*s+c*a}}get perPixel(){return 2*this.dist*Math.tan(this.camera.fov*Math.PI/360)/innerHeight}get depthOfField(){return Math.min(1,(this.close/Math.max(.1,this.dist))**1.35)}update(e,t,n,r,i){let{camera:a,origin:o}=this,s=e.traits.size,c=e.stage.micro,l=e.layout.field;this.close=n.distance*s;let u=Math.min(Eb,this.close*this.zoom);if(Number.isNaN(this.at.x)&&(this.at.copy(t),this.spot.copy(t),this.dist=u),this.held=Math.max(0,this.held-r),this.behind&&!this.free&&this.held===0){let t=e.you,n=e8(t.effort*1.6-.15,0,1)*Math.hypot(t.hx,t.hz),i=Math.atan2(t.hz,t.hx)-this.yaw;this.yaw+=Math.atan2(Math.sin(i),Math.cos(i))*(1-Math.exp(-r*1.1*n))}if(this.free){let n=this.spot.x-t.x,i=this.spot.z-t.z,a=Math.hypot(n,i);a>Tb&&(this.spot.x=t.x+n/a*Tb,this.spot.z=t.z+i/a*Tb),this.spot.y+=(e8(t.y,l.height(this.spot.x,this.spot.z)+s*.5,e.stage.ceiling)-this.spot.y)*(1-Math.exp(-r*2)),this.at.lerp(this.spot,1-Math.exp(-r*14)),o.copy(this.at)}else{this.at.lerp(t,1-Math.exp(-r*(this.zoom>1.5?4.5:12)));let e=u*.16,n=this.at.distanceTo(t);n>e&&this.at.lerp(t,1-e/n),o.copy(this.at)}o.y+=n.lift*s;let d=this.boom,f=n.tilt??0,p=s*(c?.3:.16),m=f;for(;m<1.3;m+=.07){this.along(m,d);let e=!0;for(let t=2;t<=9&&e;t++){let n=u*t/9;e=o.y-d.y*n>l.height(o.x-d.x*n,o.z-d.z*n)+p*Math.min(1,t/5)}if(e)break}Number.isNaN(this.climb)&&(this.climb=m),this.climb+=(m-this.climb)*(1-Math.exp(-r*(m>this.climb?6:1.5))),this.along(this.climb,d),this.dist+=(u-this.dist)*(1-Math.exp(-r*7)),this.shift+=(this.aside-this.shift)*(1-Math.exp(-r*4)),this.rise+=(this.above-this.rise)*(1-Math.exp(-r*4)),a.position.copy(o).addScaledVector(d,-this.dist);let h=l.height(a.position.x,a.position.z)+(c?.45:.3);if(a.position.y<h&&(a.position.y=h),c&&a.position.y>e.stage.ceiling+3&&(a.position.y=e.stage.ceiling+3),!c&&e.stage.id!==`delta`&&a.position.y>e.stage.ceiling-.4&&(a.position.y=e.stage.ceiling-.4),this.waterline(e,a.position),this.shake=Math.max(0,this.shake-r*1.8),this.shake>0){let e=this.shake**2*s*.12;a.position.x+=Math.sin(i*61)*e,a.position.y+=Math.sin(i*53+1)*e}a.near=e8(this.dist*.02,.03,.4),a.lookAt(o.x,o.y+this.dist*.04,o.z),a.updateProjectionMatrix(),a.projectionMatrix.elements[8]=-this.shift,a.projectionMatrix.elements[9]=-this.rise,a.projectionMatrixInverse.copy(a.projectionMatrix).invert(),a.updateMatrixWorld();let g=a.position.distanceTo(this.free?o:t);this.focus=Math.max(.2,g-s*(c?.8:.12)),E1.uCut.value.set(t.x,t.y,t.z,Math.max(s*(c?1.9:.62),a.position.distanceTo(t)*.1))}waterline(e,t){if(e.stage.id!==`delta`)return;let n=.55;Math.abs(t.y)<n&&(t.y=t.y>=0?n:-.55)}},n8=`modulepreload`,r8=function(e,t){return new URL(e,t).href},i8={},a8={},o8=function(e){return e.pathname.endsWith(`.css`)},s8=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},c8=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=r8(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=o8(i);return s8(i8,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?a8[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:n8,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete a8[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(a8[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};async function l8(e,t){return t.stage.micro?(await c8(async()=>{let{MicroView:e}=await import(`./micro-view-6ufMew0E.js`);return{MicroView:e}},__vite__mapDeps([0,1]),import.meta.url)).MicroView.create(e,t):(await c8(async()=>{let{MacroView:e}=await import(`./macro-view-_71kW87N.js`);return{MacroView:e}},__vite__mapDeps([2,1]),import.meta.url)).MacroView.create(e,t)}var u8=13,d8=new Set([`frond`,`auroralumina`]),f8=new Set([`dickinsonia`,`tribrachidium`]),p8=new G,m8=new G,h8=new G,g8=new G,_8=new G;function v8(e,t,n,r,i,a,o){let s=p8.x-e,c=p8.y-t,l=p8.z-n,u=m8.x*r+m8.y*i+m8.z*a,d=m8.x*s+m8.y*c+m8.z*l,f=r*s+i*c+a*l,p=1-u*u,m=p>1e-5?(f-u*d)/p:0;m=Math.max(-o,Math.min(o,m));let h=Math.max(0,m*u-d);return[h,Math.hypot(s+m8.x*h-r*m,c+m8.y*h-i*m,l+m8.z*h-a*m)]}function y8(e,t){let n=e.layout.field,r=.2,i=r;for(let e=0;e<260&&r<t;e++){let e=p8.y+m8.y*r-n.height(p8.x+m8.x*r,p8.z+m8.z*r);if(e<=0){let e=i,t=r;for(let r=0;r<12;r++){let r=(e+t)/2;p8.y+m8.y*r-n.height(p8.x+m8.x*r,p8.z+m8.z*r)<=0?t=r:e=r}return t}i=r,r+=Math.max(.12,Math.min(5,e*.45))}return 1/0}function b8(e,t,n,r,i,a){let o=e.you,s=e.stage.micro,c=e.traits.size;p8.copy(t.position),m8.set(r/innerWidth*2-1,1-i/innerHeight*2,.5).unproject(t).sub(p8).normalize();let l=innerHeight/(2*Math.tan(t.fov*Math.PI/360)),u=s?64:120,d=y8(e,u*1.4),f=t=>n.x+Z(t.x-o.x,e.tile),p=t=>n.z+Z(t.z-o.z,e.tile),m=null,h=1e9,g=(e,t,n,r,i,a,o,s,c,f=0)=>{if(i<.3||i>u||i>d+o+.4)return;let p=Math.max(0,a-o)*(l/i);if(p>c)return;let g=p*10+i*.05+f;g>=h||(h=g,m={thing:e,at:new G(t,n,r),radius:s})};if(a!==`place`){for(let t of e.creatures){if(t.state===`dead`||t.state===`held`)continue;let e=f(t),n=p(t),r=t.y,i=0,a=t.size,o=t.hx,c=t.hy,l=t.hz,u=t.size*1.25;s||(a=t.size*.15,i=t.size*.36,u=t.size*.56,d8.has(t.sp.id)?([o,c,l]=[0,1,0],i=t.size*.4,r+=i,a=t.size*.2):f8.has(t.sp.id)&&(i=0,a=t.size*.34));let[d,m]=v8(e,r,n,o,c,l,i);g({kind:`creature`,c:t,id:t.id},e,r,n,d,m,a,u,u8)}e.particles.forEach((t,n)=>{let r=f(t),i=p(t),[a,o]=v8(r,t.y,i,1,0,0,0);g({kind:`grain`,grain:t,what:e.particleKind(n)},r,t.y,i,a,o,t.r,t.r*2.2,10,25)});{let[e,t]=v8(n.x,n.y,n.z,o.hx,o.hy,o.hz,s?0:c*.4);g({kind:`self`},n.x,n.y,n.z,e,t,s?c*1.1:c*.15,s?c*1.5:c*.6,5,12)}for(let t of e.layout.rocks){let e=f(t),n=p(t);if(t.kind===`log`){let[r,i]=v8(e,t.y,n,Math.cos(t.spin),0,-Math.sin(t.spin),t.size*.45);g({kind:`rock`,rock:t},e,t.y,n,r,i,t.size*.05,t.size*.3,3,60)}else if(t.r<t.size*.3){let r=t.size*.4,[i,a]=v8(e,t.y+r,n,0,1,0,r);g({kind:`rock`,rock:t},e,t.y+r,n,i,a,Math.max(t.r,t.size*.09),t.size*.4,3,60)}else{let r=t.y+t.r*.5,[i,a]=v8(e,r,n,0,1,0,0);g({kind:`rock`,rock:t},e,r,n,Math.max(.5,i-t.r),a,t.r,t.r*1.05,0,60)}}if(m)return m}let _=e.traits.swim<.3||o.onLand,v=d;if(_||(v=Math.min(S8(e,t,n),Math.max(d,1))),!Number.isFinite(v)||(h8.copy(p8).addScaledVector(m8,v),Math.hypot(h8.x-n.x,h8.z-n.z)>u))return null;let y=e.layout.field.height(h8.x,h8.z)+e.clearance();h8.y=Math.max(y,Math.min((e.stage.id===`delta`?0:e.stage.ceiling)-c*.3,h8.y)),_&&(h8.y=y);let b=h8.y<y+c*.25;return{thing:{kind:`place`,x:o.x+(h8.x-n.x),y:h8.y,z:o.z+(h8.z-n.z),ground:b},at:h8.clone(),radius:s?c*1.2:c*.5}}var x8=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)};function S8(e,t,n){let r=e.stage.micro?1:e.traits.size*.55,i=n.y-e.layout.field.height(n.x,n.z);t.getWorldDirection(g8),h8.copy(n).sub(p8);let a=h8.dot(g8)/Math.max(.2,m8.dot(g8)),o=x8(2.5,8,i/r);if(o===1)return a;_8.set(0,-1,0).lerp(g8,o).normalize();let s=m8.dot(_8),c=s>.001?h8.dot(_8)/s:1/0,l=a*2.6,u=x8(a*1.15,l,c),d=a+(l-a)*.75*(1-x8(-.16,-.075,m8.y));return u===1?d:c+(d-c)*u}function C8(e,t,n,r,i=0,a=1){let o=e.env,s=a<1?{...o.look,aperture:o.look.aperture*a,aberration:o.look.aberration*(.35+.65*a)}:o.look;return{scene:e.scene,camera:t,time:n,focus:r,look:s,background:o.background,medium:o.medium,...o.shafts?{shafts:o.shafts}:{},fade:i}}var w8=class{pos=new G;lx=NaN;lz=0;w;lag=0;follow(e,t){let n=e.you;Number.isNaN(this.lx)||this.w!==e?this.pos.set(n.x,n.y,n.z):(this.pos.x+=Z(n.x-this.lx,e.tile),this.pos.z+=Z(n.z-this.lz,e.tile)),this.lx=n.x,this.lz=n.z,this.w=e,this.lag=t,this.pos.y=n.y}player(e){let t=this.w.you;return e.set(this.pos.x+t.vx*this.lag,t.y+t.vy*this.lag,this.pos.z+t.vz*this.lag)}at(e,t){let n=this.lag;return t.set(this.pos.x+Z(e.x-this.lx,this.w.tile)+(e.vx??0)*n,e.y+(e.vy??0)*n,this.pos.z+Z(e.z-this.lz,this.w.tile)+(e.vz??0)*n)}},T8=new sr,E8=new G,ex=new G,tx=new G,nx=new G(0,1,0);function rx(e,t,n,r,i=nx){return E8.set(e,t,n).normalize(),ex.copy(i).addScaledVector(E8,-i.dot(E8)),ex.lengthSq()<1e-6&&ex.set(1,0,0),ex.normalize(),tx.crossVectors(E8,ex),r.setFromRotationMatrix(T8.makeBasis(E8,ex,tx))}var ix={e:`divide`,g:`genome`,v:`camera`,f:`feed`,h:`hide`,r:`rest`,x:`avoid`,b:`breathe`,i:`instinct`,p:`menu`,o:`settings`," ":`pause`,escape:`escape`,q:`skill0`,w:`skill1`,t:`skill2`,a:`skill3`,s:`skill4`,d:`skill5`},ax={Digit1:`speed1`,Digit2:`speed2`,Digit3:`speed3`,Numpad1:`speed1`,Numpad2:`speed2`,Numpad3:`speed3`},ox={ArrowUp:[0,1],ArrowDown:[0,-1],ArrowLeft:[-1,0],ArrowRight:[1,0]},sx=6,cx=.17,lx=class{surface;active=!1;x=0;y=0;over=!1;dragging=null;leading=!1;hurry=!1;down=null;last={t:-1e9,x:0,y:0};arrows=new Set;constructor(e,t){this.surface=e,e.addEventListener(`pointerdown`,t=>{if(!this.active)return;this.x=t.clientX,this.y=t.clientY,this.over=!0;let n=performance.now(),r=this.last;this.down={button:t.button,x:t.clientX,y:t.clientY,t:n},t.button===0&&(this.hurry=t.shiftKey||n-r.t<420&&Math.hypot(t.clientX-r.x,t.clientY-r.y)<9),e.setPointerCapture(t.pointerId),t.preventDefault()}),e.addEventListener(`pointermove`,n=>{let r=n.clientX-this.x,i=n.clientY-this.y;this.x=n.clientX,this.y=n.clientY,this.over=!0;let a=this.down;this.active&&a&&(a.button===0?Math.hypot(n.clientX-a.x,n.clientY-a.y)>12&&this.lead():(!this.dragging&&Math.hypot(n.clientX-a.x,n.clientY-a.y)>sx&&(this.dragging=a.button===2?`turn`:`move`,e.style.cursor=`grabbing`),this.dragging===`turn`?t.turn(r,i):this.dragging&&t.drag(r,i)))});let n=n=>{let r=this.down,i=this.dragging||this.leading;if(this.down=this.dragging=null,this.leading=!1,i&&(e.style.cursor=``),!this.active||!r||i||n.type===`pointercancel`||Math.hypot(n.clientX-r.x,n.clientY-r.y)>12)return;if(r.button===2)return t.ask(n.clientX,n.clientY);if(r.button!==0)return;let a=performance.now(),o=this.last,s=a-o.t<420&&Math.hypot(n.clientX-o.x,n.clientY-o.y)<9;this.last={t:s?-1e9:a,x:n.clientX,y:n.clientY},t.click(n.clientX,n.clientY,{again:s,later:n.shiftKey})},r=e=>{e.key===`Shift`&&this.leading&&(this.hurry=e.type===`keydown`)};addEventListener(`keydown`,r),addEventListener(`keyup`,r),e.addEventListener(`pointerup`,n),e.addEventListener(`pointercancel`,n),e.addEventListener(`pointerleave`,()=>this.over=!1),addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`wheel`,e=>{this.active&&t.zoom(Math.exp(Math.max(-60,Math.min(60,e.deltaMode?e.deltaY*20:e.deltaY*.6))*.0032)),e.preventDefault()},{passive:!1}),addEventListener(`keydown`,e=>{if(!this.active||e.ctrlKey||e.metaKey||e.altKey||e.target instanceof Element&&e.target.closest(`input, select`))return;if(ox[e.key])return e.target instanceof Element&&e.target.closest(`.pie`)?void 0:(this.arrows.add(e.key),e.preventDefault());let n=ax[e.code]??ix[e.key.toLowerCase()];n&&!e.repeat&&(e.preventDefault(),t.key(n))}),addEventListener(`keyup`,e=>{this.arrows.delete(e.key),this.active&&e.key===` `&&e.preventDefault()}),addEventListener(`blur`,()=>this.release())}lead(){this.leading=!0,this.surface.style.cursor=`crosshair`}tick(){this.active&&!this.leading&&this.down?.button===0&&performance.now()-this.down.t>cx*1e3&&this.lead()}get pan(){let e=0,t=0;for(let n of this.arrows)e+=ox[n][0],t+=ox[n][1];return[e,t]}release(){this.arrows.clear(),this.down=this.dragging=null,this.leading=!1,this.surface.style.cursor=``}},ux=`evolve.settings.v1`,dx=`evolve.taught.v1`,fx=`evolve.eased.v1`,px=new J(1,1,1),mx={pitch:-.42,micro:2.6,macro:1.75},hx=.12,gx=(()=>{try{return localStorage.getItem(ux),localStorage}catch{let e=new Map;return{getItem:t=>e.get(t)??null,setItem:(t,n)=>void e.set(t,n),removeItem:t=>void e.delete(t)}}})(),_x=class{root;canvas;pipeline;camera=new vd(42,1,.05,600);cam=new t8(this.camera);controls;hud;sound=new T1;settings;mode=`title`;run=null;world;view=null;evolve;overlay=document.createElement(`div`);bot=new a2(()=>Math.random());mind=new h2(()=>Math.random());rate=1;lastRate=1;own=null;subject=null;resume=null;last=0;acc=0;time=0;pain=0;painTint=new J(1,.3,.1);divide=0;fade=1;fadeTo=0;birth=null;previewing=null;deathDelay=0;lastDeath=null;meter=new pb;speed=document.createElement(`output`);busy=!1;returnTo=null;constructor(e,t){this.root=e,this.canvas=t,this.settings=ob(gx.getItem(ux)),this.pipeline=new h0(t,cb(this.settings)),this.hud=new rb({rate:e=>this.setRate(e),drop:e=>this.mind.drop(e),instinct:()=>this.key(`instinct`),camera:e=>this.setCamera(e),menu:()=>this.pause(),choose:(e,t)=>this.act(e,t),depth:e=>{this.mind.give({kind:`level`,y:e}),this.sound.tick(),this.hud.did(`depth`)}}),this.hud.onTaught=()=>gx.setItem(dx,`1`),this.controls=new lx(t,{click:(e,t,n)=>this.click(e,t,n),ask:(e,t)=>this.ask(e,t),key:e=>this.key(e),turn:(e,t)=>{this.cam.turn(e*.0042*this.settings.sensitivity,t*.0036*this.settings.sensitivity),this.hud.did(`turn`)},drag:(e,t)=>this.slide(-e*this.cam.perPixel,t*this.cam.perPixel*1.7),zoom:e=>{this.cam.scale(e),this.hud.did(`zoom`)}}),addEventListener(`keydown`,e=>{e.key!==`Escape`&&e.key!==`p`||!this.resume||this.controls.active||e.repeat||(e.stopImmediatePropagation(),this.resume())},!0),this.evolve=new u6({preview:e=>this.preview(e),choose:e=>this.choose(e),leave:()=>this.leave(),tick:()=>this.sound.tick()}),this.speed.className=`speed`,this.overlay.className=`overlay`,e.append(this.hud.column.el,this.hud.el,this.overlay,this.speed),addEventListener(`resize`,()=>{this.resize(),this.evolve.fit(),this.previewing&&this.frameSubject(...this.besidePanel())}),document.addEventListener(`visibilitychange`,()=>{document.hidden?(this.mode===`play`&&this.pause(),this.sound.sleep()):this.run&&this.sound.wake()}),t.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),this.run&&n3(this.run,gx),performance.now()-this.since<6e4&&(gx.setItem(ux,JSON.stringify({...this.settings,...this.settings.resolution>1?{resolution:1}:ib.low})),gx.setItem(fx,`1`)),location.reload()}),this.applySettings(),this.resize()}since=0;applySettings=()=>{this.since=performance.now();let e=this.settings,{pipeline:t}=this,n=cb(e);this.sound.setVolume(e.volume),Object.keys(n).some(e=>n[e]!==t.quality[e])&&t.setQuality(n),Object.assign(t.taste,{bright:e.bright,sharp:e.sharp,grain:e.grain}),this.root.style.setProperty(`--ui`,String(e.size)),this.root.classList.toggle(`middle`,e.middle),this.speed.hidden=!e.showRate,this.resize(),this.refresh();try{gx.setItem(ux,JSON.stringify(e))}catch{}};async refresh(){if(!this.refreshing){for(this.refreshing=!0;this.view&&this.built!==lb(this.settings);){let e=this.world,t=lb(this.settings),n=await l8(this.pipeline,e);e!==this.world||!this.view?n.dispose():(this.view.dispose(),this.view=n,this.built=t,n.adopt(e,e.opts.genome),this.meter.settle())}this.refreshing=!1}}refreshing=!1;built=``;drawing=()=>{let{width:e,height:t,unaided:n}=this.pipeline,{rate:r}=this.meter;return`Drawing ${e} × ${t} pixels${r?` at ${Math.round(r)} ${Math.round(r)===1?`frame`:`frames`} per second`:``}.${n?` Your browser is not using your graphics card. Turn on hardware acceleration in the browser settings.`:``}`};openSettings(e){gx.removeItem(fx);let t=()=>{this.page=null,e()};this.resume=t,this.page=fb({settings:this.settings,changed:this.applySettings,drawing:this.drawing,back:t}),this.show(this.page,!1)}page=null;resize(){let e=innerWidth,t=innerHeight,n=this.settings,r=devicePixelRatio||1;this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.root.classList.toggle(`compact`,e/n.size<1420),this.root.classList.toggle(`tiny`,e/n.size<1080),this.pipeline.resize(e,t,r,r*n.resolution)}measure(e){this.meter.frame(e)&&(this.speed.textContent=`${Math.round(this.meter.rate)} fps`,this.page?.tick(),this.meter.slow&&!this.hinted&&this.mode===`play`&&(this.hinted=!0,this.hud.note(`This runs slowly here. A lower resolution or simpler shadows help most.`,`warn`,14,{label:`Settings`,run:()=>this.pause(`settings`)})))}hinted=!1;frameSubject(e,t){this.cam.aside=e,this.cam.above=t}ownView(){let{micro:e}=this.world.stage,t=this.world.you;if(this.own)this.own.micro!==e&&Object.assign(this.own,{zoom:e?mx.micro:mx.macro,pitch:mx.pitch,micro:e});else{let n=this.world.layout.plumes[0],r=n?Math.atan2(Z(n.z-t.z,this.world.tile),Z(n.x-t.x,this.world.tile))+.5:Math.atan2(t.hz,t.hx);this.own={yaw:r,pitch:mx.pitch,zoom:e?mx.micro:mx.macro,micro:e}}Object.assign(this.cam,{yaw:this.own.yaw,pitch:this.own.pitch,zoom:this.own.zoom}),this.frameSubject(0,0)}besidePanel(){let e=this.evolve.stage();return this.cam.setFree(!1),this.cam.zoom=Math.min(2.4,Math.max(.9,innerHeight/Math.min(e.h,e.w*.95)*.46)),[(e.x+e.w/2)/innerWidth*2-1,1-(e.y+e.h/2)/innerHeight*2]}makeWorld(e,t){let n=new i2({lineage:e.lineage,genome:e.genome.slice(),legacy:p4(e),seed:e.seed+e.generation*31+e.path.length*1009,age:m4(e),harm:this.settings.gentle?.5:1,...t===void 0?{}:{start:t}});for(let[t,r]of Object.entries(e.genes))n.setGenes(t,r);return n}async stage(e,t){if(this.view&&this.world?.stage.id===e.stage.id&&this.world.lineage.id===e.lineage.id)this.world=e;else{let t=lb(this.settings),n=await l8(this.pipeline,e);this.view?.dispose(),this.view=n,this.built=t,this.meter.settle(),this.world=e}this.view.adopt(e,t),this.cam.cut(),this.run?this.ownView():Object.assign(this.cam,{yaw:Math.atan2(e.you.hz,e.you.hx),pitch:-.12,zoom:1}),this.pain=0,this.divide=0,this.acc=0,this.sound.ambience(e.stage.id)}rest(){this.controls.active=!1,this.controls.release(),this.closeMenu(),this.resume=null}async start(){requestAnimationFrame(this.loop),await this.showTitle()}show(e,t=!0){this.overlay.replaceChildren(...e?[e]:[]),this.overlay.classList.toggle(`veil`,!!e&&t),this.root.dataset.mode=this.mode,e?.querySelector(`.go:not([disabled])`)?.focus({preventScroll:!0})}async showTitle(){this.mode=`title`,this.rest(),this.run=null,this.cam.setFree(!1),this.own=null,this.frameSubject(.36,0),this.hud.column.set(4200),this.titlePage();let e=new i2({lineage:`luca`,genome:[`etherLipids`,`archaellum`,`skeleton`],seed:11,age:.3,harm:0});this.fade=1,await this.stage(e,e.opts.genome),this.fadeTo=0}warning(){return this.pipeline.unaided?`Your browser draws this without your graphics card, so it will be slow. Turn on hardware acceleration in the browser settings, then reload.`:gx.getItem(fx)?`The graphics card gave up at the last settings, so the picture is simpler now. You can change it in the settings.`:null}titlePage=()=>{let e=r3(gx);this.resume=null,this.show(yb({saved:e,warning:this.warning(),settings:()=>this.openSettings(this.titlePage),play:()=>void this.begin(e),fresh:()=>{a3(gx),this.begin(u4(Math.floor(Math.random()*1e6)+1))}}),!1)};async begin(e){if(!this.busy){if(this.busy=!0,this.sound.wake(),this.run=e,this.own=null,e.ending)return this.busy=!1,this.finish();if(this.fadeTo=1,await this.stage(this.makeWorld(e),e.genome),this.busy=!1,e.offered)return this.openEvolve();this.play()}}play(){let e=this.run,t=this.world;n3(e,gx),this.mode=`play`,this.show(null),this.fadeTo=0,this.mind=new h2(()=>Math.random()),this.mind.instinct=this.settings.instinct,this.rate=1,this.takeOver(),this.hud.forget();let n=xv(e.lineage,e.genome);this.hud.begin(t,n?`${t.lineage.name}, ${n.name.toLowerCase()}`:t.lineage.name,h4(e),e.generation,this.aim()),e.path.length===0&&e.generation===0&&!gx.getItem(dx)&&this.hud.teach();let r=e.genome.at(-1),i=t.abilities.findIndex(e=>e.id===r);i>=0&&this.hud.note(`New: ${t.abilities[i].label.toLowerCase()} (${n6[i]??``}). ${t.abilities[i].text}`,`good`,11),n&&r===n.sign&&this.hud.note(`Your class is decided: ${n.name}. ${n.text}`,`good`,11),t.deeds.length&&this.hud.note(`Your genome has all it takes for the next step.`,`good`,6)}goOn(e){let t=this.world.deeds.find(e=>e.progress<1)?.t;t&&this.hud.note(`${e}: ${t.name.toLowerCase()}.`,`good`,14,{label:`Do it for me`,run:()=>this.mind.give({kind:`deed`,id:t.id})})}aim(){let e=this.run,{road:t,needs:n}=v4(e),r=e.lineage,i=this.world.stage.micro?`divide`:`reproduce`;if(!t){let e=bv[r].map(e=>e.name.toLowerCase());return{title:`Grow, then ${i}`,text:`${this.world.lineage.goal} Each time you ${i} you choose a mutation, and one of them decides your class: ${e.slice(0,-1).join(`, `)} or ${e.at(-1)}.`,needs:[]}}return{title:`Your aim: ${Sv(r,t.id).becomes.replace(/^(The|An?) /,e=>e.toLowerCase())}`,needs:n.map(e=>({...e,name:f4(r,e.id).name})),text:`Grow and ${i}. Each time you can take one of these. With all of them the way on opens.`}}takeOver(){this.resume=null,this.ownView(),this.cam.setFree(this.settings.free),this.controls.active=!0}confirm(){if(this.mode!==`play`||!this.world.you.alive)return;let e=this.world;if(e.deeds.some(e=>e.t.deed.kind===`cells`)&&!e.colony)return e.stayTogether(),this.hud.note(`Your daughters no longer leave. Feed, and the body grows.`,`good`,7),this.sound.mutate();e.you.biomass<1||e.colony||(this.keepGenes(),b4(this.run,e.variety),n3(this.run,gx),this.openEvolve())}keepGenes(){for(let e of new Set(this.world.creatures.map(e=>e.sp.id))){let t=this.world.genes(e);t&&(this.run.genes[e]=t)}}openEvolve(){this.mode=`evolve`,this.rest(),this.world.you.biomass=1,this.fadeTo=0,this.sound.ready(),this.evolve.open(this.run,e=>this.world.phenotype(e),!0),this.show(this.evolve.el,!1)}preview(e){this.previewing?.join()!==e.join()&&this.view?.adopt(this.world,e),this.previewing=e,requestAnimationFrame(()=>{this.previewing&&this.frameSubject(...this.besidePanel())})}leave(){let e=this.run,t=this.world.deeds.find(e=>e.progress<1);if(this.returnTo=this.previewing=null,this.view?.adopt(this.world,e.genome),this.mode=`play`,this.show(null),this.takeOver(),this.sound.tick(),t?.t.deed.kind===`cells`)return this.confirm();t&&this.mind.give({kind:`deed`,id:t.t.id})}choose(e){if(this.returnTo){let e=this.returnTo;return this.returnTo=null,this.preview(this.run.genome),this.previewing=null,e()}let t=this.run;x4(t,e),n3(t,gx),this.previewing=null,this.sound.mutate(),this.sound.divide(),this.mode=`birth`,this.show(null),this.frameSubject(0,0),this.cam.zoom=1.3,this.birth={t:0,then:()=>{if(!g4(t).length)return T4(t),n3(t,gx),this.finish();let e=this.world.clock.day;this.stage(this.makeWorld(t,e),t.genome).then(()=>this.play())}}}showDeath(){let{cause:e,by:t}=this.lastDeath,n=this.run,r=this.world;this.mode=`dead`,this.rest();let i=f6[e],a=p6(r,e,t),o=r.phenotype(n.genome),s=y0(by[n.lineage],n.genome).map(e=>{let t=r.phenotype([...n.genome,e.id]);return{m:e,s:i.helps.reduce((e,n,r)=>e+Math.max(0,n===`upkeep`?o[n]-t[n]:t[n]-o[n])/(Math.abs(o[n])+.3)/(r+1),0)}}).filter(e=>e.s>.03).sort((e,t)=>t.s-e.s).slice(0,3).map(e=>e.m.name);this.keepGenes();let c=S4(n);n3(n,gx),this.show(xb({title:i.title,why:a,helps:s,run:n,loss:c,again:()=>{this.show(null),this.fadeTo=1,this.stage(this.makeWorld(n),n.genome).then(()=>this.play())}}))}async crossOver(e){let t=this.run;this.mode=`screen`,this.rest(),this.sound.cross();let n=h4(t);if(C4(t,e),n3(t,gx),t.ending)return this.finish();let r=Sb(e,n,()=>this.play());this.show(r),await this.stage(this.makeWorld(t),t.genome),r.ready(!0),this.hud.column.set(h4(t))}finish(){this.mode=`screen`,this.rest(),this.fadeTo=0,this.show(wb(this.run,{rewind:e=>this.back(e),fresh:()=>{a3(gx),this.begin(u4(Math.floor(Math.random()*1e6)+1))}}))}back(e){w4(this.run,e),n3(this.run,gx),this.begin(this.run)}pause(e=`menu`){if(this.mode!==`play`)return;this.mode=`screen`,this.rest();let t=this.run;n3(t,gx);let n=()=>{this.returnTo=null,this.previewing&&this.view?.adopt(this.world,t.genome),this.previewing=null,this.mode=`play`,this.show(null),this.takeOver()},r=e=>{this.returnTo=e,this.resume=e,this.evolve.open(t,e=>this.world.phenotype(e),!1),this.show(this.evolve.el,!1)},i=()=>{this.mode=`screen`,this.resume=n,this.ownView(),this.show(bb({run:t,settings:()=>this.openSettings(i),resume:n,quit:()=>void this.showTitle(),genome:()=>r(i),stay:()=>{T4(t),n3(t,gx),this.finish()}}))};e===`genome`?r(n):e===`settings`?this.openSettings(n):i()}on(e){let t=this.world,n=e=>t.creatures.find(t=>t.sp.id===e)?.sp.name??e;switch(e.type){case`eat`:return this.sound.eat(e.big);case`hurt`:{let t=f6[e.cause];return this.pain=Math.min(1,this.pain+.2+e.amount/40),this.painTint.setRGB(...t.tint),this.cam.bump(e.cause===`eaten`||e.cause===`stung`?.8:.15),this.sound.hurt(Math.min(1,e.amount/30)),this.hud.note(e.by?`${t.short} by ${n(e.by).toLowerCase()}`:t.short,`warn`,2.4)}case`death`:return this.lastDeath={cause:e.cause,...e.by?{by:e.by}:{}},this.deathDelay=1.7,this.controls.active=!1,this.sound.death();case`ready`:return this.sound.ready(),y4(this.run)?this.goOn(`There is nothing new left to gain here. The way on is open`):this.hud.note(t.stage.micro?`Two copies of your DNA, enough of everything else. You can divide.`:`You can reproduce.`,`good`,8,{label:t.stage.micro?`Divide`:`Reproduce`,run:()=>this.confirm()});case`bite`:return this.sound.bite();case`noticed`:{this.sound.warn(),this.rate>1&&this.setRate(1);let r=t.creatures.find(t=>t.state===`hunt`&&t.target===-1&&t.sp.id===e.by);return this.hud.note(`${n(e.by)} has noticed you`,`warn`,4,r?{label:`Get away`,run:()=>this.mind.give({kind:`avoid`,id:r.id})}:void 0)}case`use`:{let n=t.abilities.find(t=>t.id===e.id);this.sound.use(n.strike.kind),n.strike.kind===`cloud`&&this.hud.note(e.hits?`${e.hits===1?`A hunter turns`:`${e.hits} hunters turn`} away`:`No hunter was close enough to notice`,e.hits?`good`:`plain`,3);return}case`spared`:return this.sound.bite(),this.hud.note(`${n(e.by)} cannot get through and gives up`,`good`,4);case`swap`:return this.sound.mutate(),this.hud.note(`Genes have passed both ways. When you divide, there will be more mutations to choose from.`,`good`,7);case`infected`:return this.hud.note(`A virus has injected its DNA. Your defences are at work.`,`warn`,5);case`cured`:return this.hud.note(`Infection cleared.`,`good`,4);case`gulp`:return this.hud.note(`Air.`,`good`,1.5);case`cells`:return this.sound.divide();case`met`:this.run&&!this.run.met.includes(e.species)&&(this.run.met.push(e.species),this.hud.note(`First sight: ${n(e.species)}`,`plain`,4));return;case`deed`:{let n=t.lineage.transitions.find(t=>t.id===e.id);n&&this.crossOver(n)}}}setRate(e){e===0&&this.rate===0?e=this.lastRate:e===0&&(this.lastRate=this.rate),this.rate=e,this.sound.tick(),e===0&&this.hud.did(`pause`)}key(e){if(this.mode!==`play`)return;let t=e=>this.root.querySelector(`.bar [data-id="${e}"]`)?.click();switch(e){case`pause`:return this.setRate(0);case`settings`:return this.pause(`settings`);case`speed1`:return this.setRate(1);case`speed2`:return this.setRate(2);case`speed3`:return this.setRate(3);case`menu`:return this.pause();case`escape`:return this.hud.pie.open?this.closeMenu():this.hud.forget()?void 0:this.mind.order?this.mind.clear():this.pause();case`instinct`:return this.mind.instinct=this.settings.instinct=!this.mind.instinct,this.applySettings(),this.hud.note(this.mind.instinct?`Instinct on: it runs from hunters, leaves harmful water and eats what comes close.`:`Instinct off: it only does what you tell it.`,`plain`,4);case`camera`:return this.setCamera(this.cam.free?this.settings.behind?`behind`:`follow`:`free`);case`skill0`:case`skill1`:case`skill2`:case`skill3`:case`skill4`:case`skill5`:return this.hud.skills.press(+e.slice(-1));default:return t(e)}}get cameraMode(){return this.cam.free?`free`:this.settings.behind?`behind`:`follow`}setCamera(e){this.settings.free=e===`free`,e!==`free`&&(this.settings.behind=e===`behind`),this.cam.setFree(this.settings.free),this.applySettings(),this.sound.tick(),e===`free`&&this.hud.note(`Move the camera with the arrow keys, or drag with the middle button.`,`plain`,4.5)}slide(e,t){this.cam.move(e,t)}at(e,t){return this.view?b8(this.world,this.camera,this.view.pos,e,t):null}follow(){let{controls:e,mind:t,world:n}=this;if(e.tick(),!e.leading||!n.you.alive)return t.hand?t.lead(null):void 0;this.hud.pie.open&&this.closeMenu();let r=this.at(e.x,e.y)?.thing,{hurry:i}=e;if(r?.kind===`creature`&&!r.c.sp.hunts?.includes(`you`))t.lead({x:r.c.x,y:r.c.y,z:r.c.z,id:r.id,hurry:i});else if(r?.kind===`grain`)t.lead({x:r.grain.x,y:r.grain.y,z:r.grain.z,hurry:i});else{let a=r?.kind===`place`?r:b8(n,this.camera,this.view.pos,e.x,e.y,`place`)?.thing;if(a?.kind!==`place`)return;t.lead({...this.cam.lead(a,n,e.x,e.y),hurry:i})}this.hud.did(`steer`)}click(e,t,n){if(this.mode!==`play`||!this.world.you.alive)return;let{pie:r}=this.hud,i=r.open;if(i){let i=n.again||Math.hypot(e-r.x,t-r.y)<22?r.first:null;if(i)return this.act(i,n.later);this.closeMenu()}let a=this.at(e,t);if(!a)return;let o=a.thing;if(o.kind===`grain`)return this.mind.give({kind:`take`,grain:o.grain},n.later),this.sound.tick();if(o.kind!==`place`)return this.openMenu(a,e,t);if(i)return;let s=this.mind.order;n.again&&s?.kind===`go`?s.hurry=!0:this.mind.give({kind:`go`,x:o.x,y:o.y,z:o.z},n.later),this.sound.tick(),this.hud.did(`go`)}ask(e,t){if(this.mode!==`play`||!this.world.you.alive)return;this.closeMenu();let n=this.at(e,t);if(!n)return;let r=n.thing;if(r.kind===`place`){let e=this.world.layout.plumes.find(e=>Math.hypot(Z(r.x-e.x,this.world.tile),Z(r.z-e.z,this.world.tile))<e.width*1.6);e&&(n.thing={kind:`plume`,plume:e,x:r.x,y:r.y,z:r.z})}this.openMenu(n,e,t)}openMenu(e,t,n){let r=this.name(e.thing),i=r4(this.world,e.thing);i.length&&(this.subject=e,this.sound.tick(),this.hud.pie.show(t,n,e.thing.kind===`place`?{...r,name:`Here`}:r,i,(e,t)=>this.act(e,t)))}closeMenu(){this.hud.pie.hide(),this.subject=null}name(e){return E2(this.world,e)}act(e,t){let n=this.subject,r=this.hud.pie.open;if(this.closeMenu(),!e.why){switch(this.sound.tick(),r&&this.hud.did(`thing`),e.act){case`divide`:case`together`:return this.confirm();case`genome`:return this.pause(`genome`);case`about`:return n?this.explain(n.thing):void 0}if(e.order){if(!r&&!t&&l2(this.mind.order,e.order))return this.mind.drop(0);this.mind.give(e.order,t)}}}explain(e){let t=this.world.lineage,n=this.name(e),r=e.kind===`creature`?e.c.sp.id:e.kind===`rock`?e4(this.world,e.rock.kind):e.kind,i=e.kind===`creature`?e.c.size*(this.world.stage.micro?2:1):e.kind===`rock`?e.rock.kind===`grain`?e.rock.r*2:e.rock.size:0;this.hud.explain(n.name,n.latin,i?`This one: ${m6(i*t.unit)} ${e.kind===`creature`&&!this.world.stage.micro?`long`:`across`}`:``,_2[r]?.text??``)}due=0;loop=e=>{requestAnimationFrame(this.loop);let{limit:t}=this.settings;if(t){if(e<this.due-1)return;this.due=Math.max(this.due+1e3/t,e)}let n=this.last?e-this.last:16;this.last=e,document.hidden||(this.measure(n),this.frame(Math.min(.1,n/1e3)))};frame(e){this.fade+=Math.sign(this.fadeTo-this.fade)*Math.min(Math.abs(this.fadeTo-this.fade),e*2.2);let{view:t,mode:n,hud:r,controls:i}=this;if(!t)return;let a=this.world,o=n===`play`||n===`title`,s=n===`play`?this.rate*(r.pie.open?hx:1):1,c=e*s;if(this.time+=c,n===`play`&&this.follow(),o){for(this.acc=Math.min(this.acc+c,.12*Math.max(1,s));this.acc>=xy;)a.step(n===`title`?this.bot.act(a):a.you.alive?this.mind.act(a):Sy()),this.acc-=xy;let e=a.events.splice(0);if(n===`play`){for(let t of e)this.mode===`play`&&this.on(t);this.run&&(this.run.seconds+=c)}}if(n===`title`&&innerWidth>0&&(this.cam.yaw+=e*.05),(n===`evolve`||n===`screen`&&this.returnTo)&&(this.cam.yaw+=e*.22,this.cam.pitch+=(-.14-this.cam.pitch)*Math.min(1,e*2)),this.birth&&(this.birth.t+=e,this.divide=Math.min(1,this.birth.t/1.15),this.birth.t>.9&&(this.fadeTo=1),this.birth.t>1.5)){let{then:e}=this.birth;this.birth=null,e()}if(this.deathDelay>0&&(this.deathDelay-=e,this.deathDelay<=0&&this.showDeath()),this.pain=Math.max(0,this.pain-c*1.3),n===`play`){let[t,n]=i.pan,r=this.cam.perPixel*innerHeight*.75*e;(t||n)&&this.slide(t*r,n*r),this.own&&Object.assign(this.own,{yaw:this.cam.yaw,pitch:this.cam.pitch,zoom:this.cam.zoom})}let l={lag:o?this.acc:0,time:this.time,dt:c,divide:this.divide,pain:this.pain,painTint:this.painTint};t.update(a,this.camera,l),this.cam.behind=this.settings.behind&&n===`play`&&s>0,this.cam.update(a,t.pos,t.framing,e,this.time);let u=this.cam.depthOfField*this.settings.blur;E1.uBlur.value=u,t.env.update(this.camera,t.pos,this.time,this.cam.focus),n===`play`&&this.interface(e),this.pipeline.render(C8(t,this.camera,this.time,this.cam.focus,this.fade,u))}interface(e){let t=this.world,n=t.you,r=this.view,{hud:i,controls:a}=this,o=(e,i)=>i.set(r.pos.x+Z(e.x-n.x,t.tile),e.y,r.pos.z+Z(e.z-n.z,t.tile)),s=null;if(i.pie.open&&this.subject){s=this.subject;let e=s.thing,r=e.kind===`creature`?e.c.id===e.id?e.c:null:e.kind===`grain`?t.particles.includes(e.grain)?e.grain:null:e.kind===`self`?n:s.at;if(!r||!n.alive)this.closeMenu();else if(e.kind===`creature`||e.kind===`grain`||e.kind===`self`){let e=o(r,s.at).clone().project(this.camera);Math.abs(e.x)<.95&&Math.abs(e.y)<.95&&e.z<1&&i.pie.move((e.x*.5+.5)*innerWidth,(-e.y*.5+.5)*innerHeight)}}else a.over&&!a.dragging&&!a.leading&&n.alive&&(s=this.at(a.x,a.y));!a.dragging&&!a.leading&&(this.canvas.style.cursor=s&&s.thing.kind!==`place`?`pointer`:``),i.update(t,this.mind,this.camera,r.pos,o,{rate:this.rate,cam:this.cameraMode,hit:s,label:s&&!i.pie.open?this.name(s.thing):null,x:a.x,y:a.y,dt:e}),i.hit(this.pain>0?this.painTint:px,this.pain*.8+(n.health<t.body.maxHealth*.3&&n.alive?.18+.1*Math.sin(performance.now()/200):0))}skipTo(e,t){let n=u4(5);return n.lineage=e,n.genome=t,this.begin(n)}},vx=document.getElementById(`app`),yx=document.getElementById(`c`);function bx(e){vx.innerHTML=`<div class="overlay veil"><div class="sheetpage"><div class="card"><h1>This cannot run here</h1><p></p></div></div></div>`,vx.querySelector(`p`).textContent=e}if(!matchMedia(`(any-pointer: fine)`).matches)bx(`Evolve is made for a PC. It needs a keyboard, a mouse and a larger screen.`);else if(!document.createElement(`canvas`).getContext(`webgl2`))bx(`Evolve needs WebGL 2. Any recent version of Chrome, Edge, Firefox or Safari has it. If yours is recent, turn on hardware acceleration in its settings.`);else try{let e=new _x(vx,yx);window.__game=e,e.start().catch(e=>{console.error(e),bx(`Something went wrong while building the world. Reload the page to try again. Your line is saved.`)})}catch(e){console.error(e),bx(`The graphics could not start. Close other tabs that use a lot of graphics memory, then reload.`)}export{vi as $,h as A,fn as B,Ss as C,mt as D,bc as E,Cs as F,r as G,ys as H,Sd as I,gl as J,hl as K,ic as L,g as M,od as N,_r as O,ml as P,e as Q,o as R,or as S,xd as T,ru as U,sr as V,nu as W,w as X,pn as Y,D as Z,rl as _,Z as a,Ea as at,vc as b,f0 as c,W as ct,a0 as d,ir as dt,eu as et,E1 as f,go as g,Ta as h,gv as i,vl as it,cc as j,to as k,p0 as l,G as lt,Y as m,rx as n,_l as nt,av as o,eo as ot,bp as p,yd as q,hv as r,id as rt,S0 as s,l as st,w8 as t,ao as tt,o0 as u,nr as ut,gc as v,mf as w,_c as x,J as y,c as z};