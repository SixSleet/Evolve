import{$ as e,Bt as t,Ct as n,Dt as r,F as i,Ft as a,G as o,Gt as s,H as c,Ht as l,It as u,J as d,K as f,Kt as p,L as m,Lt as h,Q as g,Rt as _,St as v,Tt as y,Vt as b,Wt as x,X as S,Z as C,_t as w,at as ee,bt as T,c as te,ct as ne,et as E,f as D,ft as re,gt as ie,h as ae,ht as oe,jt as O,lt as se,mt as k,o as ce,ot as le,pt as ue,r as de,st as et,t as tt,tt as nt,ut as rt,xt as A,z as it}from"./sides-T4cJ8yGw.js";import{T as j,_ as at,a as ot,c as st,d as ct,f as lt,h as M,i as ut,l as dt,m as N,n as en,o as tn,p as nn,r as rn,s as an,t as on,u as P,v as sn,x as F}from"./scene-Efdq43ug.js";function cn(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new C;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=ln(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=ln(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function ln(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?se:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new S(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var un=new Float64Array(1),dn=new Int32Array(un.buffer);function er(e,t=1e-4){t=Math.max(t,2**-52);let n=e.getIndex(),r=Object.values(e.attributes),i=0;for(let e of r)i+=e.itemSize;let a=r.length>0?r[0].count:0,o=n?n.count:a,s=t*.5,c=10**Math.log10(1/t),u=s*c,d=new Float64Array(a*i),f=0;for(let e of r){let t=e.itemSize;for(let n=0;n<a;n++)for(let r=0;r<t;r++){let t=Math.trunc(e.getComponent(n,r)*c+u)+0;d[n*i+f+r]=t===t?t:.5}f+=t}let p=1;for(;p<a*2;)p<<=1;let m=p-1,h=new Uint32Array(p).fill(0xffffffff),g=new Uint32Array(a).fill(0xffffffff),_=new Uint32Array(a),v=new Uint32Array(o),y=0;for(let e=0;e<o;e++){let t=n?n.getX(e):e,r=g[t];if(r===0xffffffff){let e=t*i,n=-0x7ee3623b;for(let t=0;t<i;t++)un[0]=d[e+t],n^=dn[0]^dn[1],n=Math.imul(n,0x9e3779b1),n^=n>>>16;n=Math.imul(n,0x85ebca6b),n^=n>>>13,n=Math.imul(n,0xc2b2ae35),n^=n>>>16;let a=n&m;for(;;){let n=h[a];if(n===0xffffffff){_[y]=t,r=y++,h[a]=t;break}let o=n*i,s=!0;for(let t=0;t<i;t++)if(d[o+t]!==d[e+t]){s=!1;break}if(s){r=g[n];break}a=a+1&m}g[t]=r}v[e]=r}let x=_.subarray(0,y),S=new Map,C=e.clone();for(let t in e.attributes)C.setAttribute(t,tr(e.attributes[t],x,S));for(let t in e.morphAttributes)C.morphAttributes[t]=e.morphAttributes[t].map(e=>tr(e,x,S));return C.setIndex(y>65535?new l(v.buffer,1):new b(v,1)),C}function tr(e,t,n=new Map){let r=e.isInterleavedBufferAttribute,i=r?e.data:e,a=r?i.stride:e.itemSize,o=r?n.get(i):void 0;if(o===void 0){let s=new i.array.constructor(t.length*a);for(let e=0;e<t.length;e++)for(let n=0;n<a;n++)s[e*a+n]=i.array[t[e]*a+n];(o=r?new i.constructor(s,a,i.meshPerAttribute):new e.constructor(s,e.itemSize,e.normalized,e.meshPerAttribute)).setUsage(i.usage),r&&n.set(i,o)}let s=r?new e.constructor(o,e.itemSize,e.offset,e.normalized):o;return s.name=e.name,r||(s.gpuType=e.gpuType),s}var nr=`
uniform vec3 uKeyDir;     // specimen lamp: opposite the lens, as in a microscope
uniform vec3 uSunDir;     // fixed light of the surroundings
uniform vec3 uKeyColor;
uniform vec3 uSkyColor;   // light from above
uniform vec3 uGroundColor;// light from below
uniform vec3 uGlowColor;  // local warm source (vent) or bounce
uniform vec3 uGlowDir;
uniform float uTime;
uniform highp sampler3D tNoise;

float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }

/** What you see when nothing is in the way: out-of-focus water lit from one side. */
vec3 microBackground(vec3 d) {
  float up = d.y * 0.5 + 0.5;
  vec3 c = mix(uGroundColor, uSkyColor, smoothstep(0.05, 0.95, up)) * 0.42;
  float k = max(dot(d, uSunDir), 0.0);
  c += uKeyColor * (pow(k, 3.0) * 0.045 + pow(k, 18.0) * 0.07);
  float g = max(dot(d, uGlowDir), 0.0);
  c += uGlowColor * (pow(g, 2.0) * 0.12 + pow(g, 9.0) * 0.2);
  // Big, slow, defocused structure so the void has depth.
  float n = texture(tNoise, d * 0.33 + vec3(0.0, uTime * 0.0012, 0.0)).r;
  float n2 = texture(tNoise, d * 0.71 + vec3(uTime * 0.0009, 0.3, 0.0)).g;
  c *= 0.5 + 0.9 * n * n + 0.35 * n2;
  return c;
}

/** Soft environment reflection for wet surfaces. */
vec3 microEnv(vec3 d) {
  float up = d.y * 0.5 + 0.5;
  vec3 c = mix(uGroundColor, uSkyColor, up * up) * 0.9;
  float k = max(dot(d, uKeyDir), 0.0);
  c += uKeyColor * (smoothstep(0.93, 0.985, k) * 2.2 + pow(k, 6.0) * 0.35);
  float g = max(dot(d, uGlowDir), 0.0);
  c += uGlowColor * pow(g, 5.0) * 0.8;
  return c;
}`,rr=`
varying vec2 vUv;
uniform mat4 uInvProj;
uniform mat4 uCamWorld;
${nr}
void main() {
  vec4 v = uInvProj * vec4(vUv * 2.0 - 1.0, 1.0, 1.0);
  vec3 d = normalize((uCamWorld * vec4(normalize(v.xyz / v.w), 0.0)).xyz);
  gl_FragColor = vec4(microBackground(d), FAR_DEPTH);
}`,ir=`
varying vec2 vUv;
uniform sampler2D tScene;
uniform mat4 uInvProj;
uniform mat4 uCamWorld;
uniform float uHaze;
uniform vec4 uPlumes[PLUMES]; // x, z, radius, strength
uniform vec3 uPlumeColor;
uniform vec2 uPlumeB[PLUMES]; // height of the opening, phase of the sway. Below 0 it stands upright
uniform float uPlumeTime;
${nr}
/** Light scattered by a rising column of warm fluid: a leaning Gaussian tube, integrated in closed form. */
float plume(vec4 P, vec2 B, vec3 ro, vec3 rd, float dist) {
  if (P.w <= 0.0) return 0.0;
  vec2 d = rd.xz;
  float a = max(dot(d, d), 1e-4);
  vec2 o = ro.xz - P.xy;
  float t = clamp(-dot(o, d) / a, 0.0, dist);
  // The axis leans further the higher it rises; two refinements find the closest approach.
  for (int k = 0; k < 2; k++) {
    float h = max(ro.y + rd.y * t - B.x, 0.0);
    vec2 ax = 0.16 * h * step(0.0, B.y) * vec2(sin(uPlumeTime * 0.11 + B.y + h * 0.045), cos(uPlumeTime * 0.09 + B.y * 1.7 + h * 0.038));
    o = ro.xz - P.xy - ax;
    t = clamp(-dot(o, d) / a, 0.0, dist);
  }
  vec3 q = ro + rd * t;
  float w = P.z * (1.0 + 0.022 * max(q.y - B.x, 0.0));
  vec2 c = o + d * t;
  float swirl = texture(tNoise, vec3(q.xz * 0.02, q.y * 0.012 - uTime * 0.035)).r - 0.5;
  c += swirl * w * 1.1;
  float g = exp(-dot(c, c) / (w * w));
  float detail = texture(tNoise, vec3(q.x * 0.045, q.y * 0.03 - uTime * 0.09, q.z * 0.045)).r;
  float len = min(1.77 * w / sqrt(a), dist);
  return P.w * g * len / P.z * (0.25 + 1.5 * detail * detail) * smoothstep(0.0, 0.25 * w, dist) * smoothstep(B.x - 6.0, B.x + 2.0, q.y);
}
void main() {
  vec4 s = texture2D(tScene, vUv);
  vec4 v = uInvProj * vec4(vUv * 2.0 - 1.0, 1.0, 1.0);
  vec3 vd = normalize(v.xyz / v.w);
  vec3 d = normalize((uCamWorld * vec4(vd, 0.0)).xyz);
  float dist = s.a / max(-vd.z, 0.05);
  float t = exp(-dist * uHaze);
  vec3 bg = microBackground(d);
  vec3 c = s.rgb * t + bg * (1.0 - t);
  float glow = 0.0;
  for (int i = 0; i < PLUMES; i++) glow += plume(uPlumes[i], uPlumeB[i], cameraPosition, d, min(dist, 160.0));
  c += uPlumeColor * glow * (0.35 + 0.9 * pow(max(dot(d, uSunDir), 0.0), 2.0));
  gl_FragColor = vec4(c, s.a);
}`,ar=`
varying vec3 vWorld;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWorld = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,or=`
precision highp float;
varying vec3 vWorld;
uniform mat4 uToLocal;
uniform mat4 uToWorld;
uniform mat4 uViewProj;
uniform mat4 uView;
uniform float uScale;
uniform sampler2D tBackdrop;
uniform vec2 uResolution;
uniform vec3 uTint;       // cytoplasm scattering colour
uniform vec3 uAbsorb;     // absorption per cell radius
uniform vec3 uRimColor;
uniform vec4 uInside;     // density, granules, nucleoid, noise scale
uniform vec4 uSurface;    // bump, gloss, lattice (S-layer), capsule
uniform vec4 uWall;       // colour and strength of a thick wall around everything (cysts, spores)
uniform vec3 uNucleoidColor;
uniform float uSplit;     // chromosome segregation 0..1
uniform float uIor;
uniform float uBound;
uniform float uGlow;      // damage or signal flash
uniform vec3 uGlowTint;
uniform vec4 uOrgA[ORGANELLES]; // xyz, radius
uniform vec4 uOrgB[ORGANELLES]; // axis xyz, elongation
uniform vec4 uOrgC[ORGANELLES]; // rgb, kind
uniform int uOrgCount;
${nr}

uniform vec4 uBody;    // half axis, front taper, rear taper, flattening
uniform vec4 uMotion;  // wobble amplitude, wobble frequency, bend y, bend z
uniform float uDivide; // 0 whole .. 1 two daughters
uniform vec4 uPods[4]; // pseudopod tip xyz (cell space), radius (0 = off)
uniform vec4 uPrey;    // engulfed or half-engulfed prey: xyz, radius (0 = off)
uniform vec4 uStuff;   // xyz, scale: which piece of all noise this cell is made of. A daughter keeps hers.

vec3 stuff(vec3 p) { return p * uStuff.w + uStuff.xyz; }

float smin(float a, float b, float k) {
  float h = max(k - abs(a - b), 0.0) / k;
  return min(a, b) - h * h * h * k * (1.0 / 6.0);
}
float sdSeg(vec3 p, vec3 b, float r) {
  float h = clamp(dot(p, b) / max(dot(b, b), 1e-4), 0.0, 1.0);
  return length(p - b * h) - r * mix(1.25, 0.8, h);
}
/** Exact capsule with different end radii (Quilez). Runs from -h to +h along x. */
float sdRoundCone(vec3 p, float h, float rRear, float rFront) {
  float len = max(2.0 * h, 0.02);
  float b = clamp((rRear - rFront) / len, -0.95, 0.95);
  float a = sqrt(1.0 - b * b);
  vec2 q = vec2(length(p.yz), p.x + h);
  float k = dot(q, vec2(-b, a));
  if (k < 0.0) return length(q) - rRear;
  if (k > a * len) return length(q - vec2(0.0, len)) - rFront;
  return dot(q, vec2(a, b)) - rRear;
}
float cellField(vec3 p) {
  vec3 q = p;
  q.y += uMotion.z * (q.x * q.x - 0.5);
  q.z += uMotion.w * (q.x * q.x - 0.5);
  q.y *= 1.0 + uBody.w;
  float h = uBody.x;
  float d;
  if (uDivide <= 0.0) {
    d = sdRoundCone(q, h, 1.0 - uBody.z, 1.0 - uBody.y);
  } else {
    // Cytokinesis: two daughters draw apart while the ring between them tightens.
    float c = mix(h * 0.5, h * 0.4 + 1.02, uDivide);
    float hd = mix(h * 0.5, h * 0.4, uDivide);
    float r = mix(1.0, 0.9, uDivide);
    float dA = sdRoundCone(q - vec3(c, 0.0, 0.0), hd, r, r - uBody.y);
    float dB = sdRoundCone(q + vec3(c, 0.0, 0.0), hd, r - uBody.z, r);
    d = smin(dA, dB, mix(0.9, 0.05, uDivide));
  }
  for (int i = 0; i < 4; i++)
    if (uPods[i].w > 0.001) d = smin(d, sdSeg(p, uPods[i].xyz, uPods[i].w), 0.42);
  if (uPrey.w > 0.001) d = smin(d, length(p - uPrey.xyz) - uPrey.w * 1.22, 0.34);
  if (uMotion.x > 0.0) {
    float n = textureLod(tNoise, stuff(p) * uMotion.y * 0.11 + vec3(uTime * 0.013, -uTime * 0.009, uTime * 0.011), 0.0).r - 0.5;
    d += n * uMotion.x;
  }
  return d;
}

vec3 fieldNormal(vec3 p) {
  const vec2 e = vec2(1.0, -1.0) * 0.004;
  return normalize(e.xyy * cellField(p + e.xyy) + e.yyx * cellField(p + e.yyx) + e.yxy * cellField(p + e.yxy) + e.xxx * cellField(p + e.xxx));
}

/** Hexagonal protein lattice (archaeal S-layer) as height, projected from the dominant axis. */
float lattice(vec3 p, vec3 n) {
  vec3 a = abs(n);
  p = stuff(p);
  vec2 q = a.x > a.y && a.x > a.z ? p.yz : (a.y > a.z ? p.xz : p.xy);
  q *= 17.0;
  const vec2 s = vec2(1.0, 1.7320508);
  vec4 hc = floor(vec4(q, q - vec2(0.5, 1.0)) / s.xyxy) + 0.5;
  vec4 h = vec4(q - hc.xy * s, q - (hc.zw + 0.5) * s);
  vec2 c = dot(h.xy, h.xy) < dot(h.zw, h.zw) ? h.xy : h.zw;
  return smoothstep(0.5, 0.18, length(c));
}

void main() {
  vec3 ro = (uToLocal * vec4(cameraPosition, 1.0)).xyz;
  vec3 rd = normalize((uToLocal * vec4(vWorld, 1.0)).xyz - ro);

  // Bounding sphere.
  float b = dot(ro, rd);
  float c = dot(ro, ro) - uBound * uBound;
  float disc = b * b - c;
  if (disc < 0.0) discard;
  float sq = sqrt(disc);
  float t = max(-b - sq, 0.0);
  float tEnd = -b + sq;
  float pix = 1.35 / uResolution.y; // cone half-angle of a pixel, near enough for a 45 degree lens

  float best = 1e3;
  float tBest = t;
  bool hit = false;
  for (int i = 0; i < 56; i++) {
    vec3 p = ro + rd * t;
    float d = cellField(p);
    float k = d / (pix * t);
    if (k < best) { best = k; tBest = t; }
    if (d < 0.0012) { hit = true; break; }
    t += d * 0.86;
    if (t > tEnd) break;
  }
  float cover = hit ? 1.0 : clamp(1.0 - best, 0.0, 1.0);
  if (cover <= 0.003) discard;
  if (!hit) t = tBest;

  vec3 p = ro + rd * t;
  vec3 n = fieldNormal(p);
  mat3 toWorldDir = mat3(uToWorld) / uScale;
  vec3 keyL = normalize((uToLocal * vec4(uKeyDir, 0.0)).xyz);

  // Membrane relief: proteins and glycocalyx, or the crystalline S-layer.
  vec3 bumpN = n;
  if (uSurface.x > 0.0) {
    vec3 m = stuff(p), j = textureLod(tNoise, m * 0.9, 0.0).rgb * 0.45 + textureLod(tNoise, m * 2.9, 0.0).brg * 0.55 - 0.5;
    bumpN = normalize(n + (j - n * dot(j, n)) * uSurface.x);
  }
  float hex = 0.0;
  if (uSurface.z > 0.0) {
    hex = lattice(p, n);
    vec3 e1 = normalize(cross(n, vec3(0.13, 0.97, 0.2)));
    vec3 e2 = cross(n, e1);
    float hx = lattice(p + e1 * 0.008, n), hy = lattice(p + e2 * 0.008, n);
    bumpN = normalize(bumpN - (e1 * (hx - hex) + e2 * (hy - hex)) * uSurface.z * 0.7);
  }

  // Enter the cell.
  vec3 rin = refract(rd, n, 1.0 / uIor);
  if (dot(rin, rin) < 0.5) rin = rd;
  float jitter = ign(gl_FragCoord.xy + fract(uTime * 3.3) * 61.0);
  float chord = 2.0 * (1.15 + uBody.x);
  float stepLen = chord / float(STEPS);
  float travelled = 0.0;
  float trans = 1.0;
  vec3 scatter = vec3(0.0);
  float cosKey = dot(rin, keyL);
  // Mostly forward scattering: cells light up when you look towards the lamp.
  float phase = 0.32 + 1.5 * pow(max(cosKey, 0.0), 3.0) + 0.25 * max(-cosKey, 0.0);
  vec3 upL = normalize((uToLocal * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
  float exitT = chord;
  vec3 flow = vec3(uTime * 0.006, uTime * 0.0035, -uTime * 0.004);
  for (int i = 0; i < STEPS; i++) {
    float s = (float(i) + jitter) * stepLen;
    vec3 q = p + rin * (s + 0.01);
    float sd = cellField(q);
    if (sd > 0.0 && i > 0) { exitT = s; break; }
    float depth = max(-sd, 0.0);
    vec3 m = stuff(q);
    vec4 nz = textureLod(tNoise, m * uInside.w * 0.27 + flow, 0.0);
    // The rim of the cell is clear (ectoplasm); structure sits deeper in.
    float inner = smoothstep(0.02, 0.2, depth);
    float cloud = nz.r * nz.r * 1.7 + nz.g * nz.g * 0.6;
    float cyto = uInside.x * (0.12 + 1.6 * cloud * cloud) * inner;
    float nuc = 0.0;
    if (uInside.z > 0.0) {
      // The chromosome: a tangle in the middle that pulls apart into two before division.
      float off = uSplit * (0.5 + uBody.x * 0.55 + uDivide * 0.5);
      vec3 qa = q; qa.x = abs(q.x) - off;
      if (uSplit < 0.001) qa.x = q.x;
      float len = 0.5 + uBody.x * mix(0.62, 0.3, uSplit);
      float shell = length(qa / vec3(len, 0.5, 0.5));
      float strands = smoothstep(0.6, 0.8, textureLod(tNoise, m * 0.74 + vec3(0.21) + flow * 0.8, 0.0).a);
      nuc = strands * smoothstep(1.05, 0.55, shell) * uInside.z * 3.2;
    }
    float toKey = max(-cellField(q + keyL * 0.45) + 0.45, 0.0);
    float lit = exp(-toKey * 1.1);
    float lit2 = exp(-depth * 0.8);
    vec3 light = uKeyColor * lit * phase + mix(uGroundColor, uSkyColor, dot(q, upL) * 0.5 + 0.5) * lit2 * 0.8;
    float ext = cyto + nuc * 0.9;
    vec3 col = uTint * cyto + uNucleoidColor * nuc * 1.25;
    scatter += trans * light * col * stepLen;
    trans *= exp(-ext * stepLen);
    travelled = s;
  }

  // Ribosomes and storage granules: sharp slices through a 3D field, so they keep parallax.
  vec3 grains = vec3(0.0);
  if (uInside.y > 0.0) {
    for (int k = 0; k < 7; k++) {
      float f = (float(k) + 0.4) / 7.0;
      vec3 q = p + rin * (exitT * f * f * 0.9 + 0.05);
      float dep = -cellField(q);
      if (dep < 0.05) continue;
      vec3 m = stuff(q);
      float g = textureLod(tNoise, m * uInside.w * 0.95 - flow * 2.1 + float(k) * 0.37, 0.0).b;
      float big = textureLod(tNoise, m * uInside.w * 0.36 + flow + float(k) * 0.21, 0.0).b;
      float dotS = smoothstep(0.7, 0.8, g) * 0.55 + smoothstep(0.76, 0.82, big);
      float lit = exp(-max(-cellField(q + keyL * 0.4) + 0.4, 0.0) * 0.9);
      grains += dotS * smoothstep(0.05, 0.25, dep) * exp(-f * 1.4) *
        (uKeyColor * lit * phase + uSkyColor * 0.5) * mix(uTint, vec3(1.0), 0.45);
    }
    grains *= uInside.y * 0.16;
  }

  // Leave the cell; the far wall bends the background.
  vec3 pe = p + rin * exitT;
  vec3 ne = fieldNormal(pe);
  vec3 rout = refract(rin, -ne, uIor);
  if (dot(rout, rout) < 0.5) rout = reflect(rin, -ne);
  vec3 farW = (uToWorld * vec4(pe + rout * 2.6, 1.0)).xyz;
  vec4 clip = uViewProj * vec4(farW, 1.0);
  vec2 suv = clamp(clip.xy / clip.w * 0.5 + 0.5, 0.002, 0.998);
  // Slight dispersion towards the edge, as in any thick lens.
  vec2 fringe = clamp((suv - gl_FragCoord.xy / uResolution) * 0.045, -0.0035, 0.0035);
  vec3 behind = vec3(
    textureLod(tBackdrop, clamp(suv + fringe, 0.002, 0.998), 1.2).r,
    textureLod(tBackdrop, suv, 1.2).g,
    textureLod(tBackdrop, clamp(suv - fringe, 0.002, 0.998), 1.2).b);
  vec3 absorb = exp(-uAbsorb * exitT);
  vec3 col = behind * absorb;

  // Organelles, sorted far to near on the CPU.
  for (int i = 0; i < ORGANELLES; i++) {
    if (i >= uOrgCount) break;
    vec4 A = uOrgA[i];
    vec4 B = uOrgB[i];
    vec4 C = uOrgC[i];
    float squash = 1.0 / B.w - 1.0;
    vec3 oc = p - A.xyz;
    oc += B.xyz * dot(oc, B.xyz) * squash;
    vec3 od = rin + B.xyz * dot(rin, B.xyz) * squash;
    float oa = dot(od, od);
    float ob = dot(oc, od);
    float od2 = ob * ob - oa * (dot(oc, oc) - A.w * A.w);
    if (od2 <= 0.0) continue;
    float s = sqrt(od2);
    float t0 = (-ob - s) / oa;
    float t1 = (-ob + s) / oa;
    if (t1 < 0.0) continue;
    t0 = max(t0, 0.0);
    vec3 lp = (oc + od * t0) / A.w;             // point on unit sphere
    vec3 on = normalize(lp + B.xyz * dot(lp, B.xyz) * squash);
    float ndv = abs(dot(on, rin));
    float rim = pow(1.0 - ndv, 2.2);
    float thick = (t1 - t0) * sqrt(oa) / (2.0 * A.w);
    float soft = smoothstep(0.0, 0.25, thick);
    float kd = max(dot(on, keyL), 0.0);
    vec3 light = uKeyColor * (0.25 + 0.75 * kd + 0.5 * pow(max(cosKey, 0.0), 2.0)) + mix(uGroundColor, uSkyColor, dot(on, upL) * 0.5 + 0.5) * 0.7;
    int kind = int(C.w + 0.5);
    vec3 oc3 = C.rgb;
    float alpha = 0.5;
    vec3 o;
    if (kind == 1) {
      // Nucleus: double membrane, chromatin, one nucleolus.
      vec3 mid = (oc + od * (0.5 * (t0 + t1))) / A.w;
      float chrom = textureLod(tNoise, mid * 0.42 + A.xyz, 0.0).a;
      float nucleolus = smoothstep(0.44, 0.36, length(mid - vec3(0.2, 0.12, -0.08)));
      alpha = soft * (0.42 + 0.3 * chrom) + rim * 0.4;
      o = oc3 * light * (0.55 + 0.6 * chrom) + rim * light * 0.55;
      o = mix(o, oc3 * vec3(0.55, 0.42, 0.62) * light, nucleolus * 0.7);
      alpha = max(alpha, nucleolus * 0.85 * soft);
    } else if (kind == 2) {
      // Mitochondrion: folded inner membrane shows as cross bands.
      float along = dot(lp, B.xyz);
      float bands = 0.5 + 0.5 * sin(along * 15.0 + sin(dot(lp, vec3(3.1, 5.2, 4.4))) * 1.3);
      alpha = soft * 0.78;
      o = oc3 * light * (0.55 + 0.55 * bands) + rim * light * oc3 * 0.9;
    } else if (kind == 3) {
      // Chloroplast: grana stacks.
      float g = smoothstep(0.45, 0.75, textureLod(tNoise, lp * 0.5 + A.xyz, 0.0).b);
      alpha = soft * 0.88;
      o = oc3 * light * (0.55 + 0.75 * g) + rim * oc3 * light * 0.7;
    } else if (kind == 4) {
      // Vacuole: clear fluid, bright edge.
      alpha = soft * 0.12 + rim * 0.55;
      o = mix(col * 1.1, oc3 * light, 0.3) + rim * light * 0.65;
    } else if (kind == 5) {
      // Lipid droplet: a tiny lens.
      vec3 hl = normalize(keyL - rin);
      float sp = pow(max(dot(on, hl), 0.0), 40.0);
      float focus = pow(max(dot(lp, -keyL), 0.0), 3.0);
      alpha = soft * 0.75;
      o = oc3 * light * (0.35 + 1.2 * focus) + sp * uKeyColor * 1.4;
    } else if (kind == 6) {
      float g = textureLod(tNoise, lp * 0.6 + A.xyz, 0.0).b;
      alpha = soft * 0.92;
      o = oc3 * light * (0.6 + 0.6 * g) + rim * light * 0.4;
    } else if (kind == 7) {
      alpha = soft * 0.7;
      o = oc3 * light * 0.9 + rim * light * 0.8;
    } else {
      // Thylakoids: concentric membranes hugging the wall.
      float bands = 0.0;
      for (int k = 0; k < 4; k++) bands += smoothstep(0.035, 0.0, abs(ndv - 0.18 - float(k) * 0.16));
      alpha = soft * 0.35 + bands * 0.22;
      o = oc3 * light * (0.7 + 0.5 * bands);
    }
    // Cytoplasm in front veils deeper organelles.
    float veil = exp(-t0 * (uInside.x * 0.9 + 0.12));
    col = mix(col, o * veil + col * (1.0 - veil), clamp(alpha, 0.0, 1.0));
  }

  col = col * mix(1.0, trans, 0.85) + scatter + grains;

  // A cell is a lens: light gathers on the side away from the lamp.
  float caustic = pow(max(dot(normalize(pe), -keyL), 0.0), 5.0);
  col += uKeyColor * uTint * caustic * 0.16;

  // Far wall, then near wall.
  float rimBack = pow(1.0 - abs(dot(ne, rin)), 3.0);
  col += uRimColor * rimBack * 0.13 * (uKeyColor * max(dot(ne, keyL) * 0.5 + 0.5, 0.0) + uSkyColor * 0.4);

  vec3 nw = normalize(toWorldDir * bumpN);
  vec3 vw = normalize(toWorldDir * -rd);
  float ndv = clamp(dot(nw, vw), 0.0, 1.0);
  float fres = pow(1.0 - ndv, 3.6);
  if (uWall.w > 0.0) {
    // The way a ray takes through a shell is longest where it just misses the inside: a ring within the outline.
    float open = 0.5 + 0.5 * dot(nw, uKeyDir), path = 0.0;
    for (int k = 0; k < 2; k++) {
      float in1 = k == 0 ? 0.8 : 0.9, q = 1.0 - in1 * in1;
      path += (ndv - sqrt(max(ndv * ndv - q, 0.0))) * (k == 0 ? 1.15 : 1.6);
    }
    float grit = 0.75 + 0.5 * textureLod(tNoise, stuff(p) * 1.7, 0.0).r;
    vec3 body = uWall.rgb * (uKeyColor * (0.12 + 0.62 * open * open) + mix(uGroundColor, uSkyColor, nw.y * 0.5 + 0.5) * 0.7);
    col = mix(col, body * grit, uWall.w * clamp(path * 0.95, 0.0, 0.95));
  }
  // Rays that graze the edge are bent away from the lens: a dark band just inside the bright line.
  float band = smoothstep(0.62, 0.38, ndv) * smoothstep(0.06, 0.3, ndv);
  col *= 1.0 - 0.42 * band;
  vec3 refl = microEnv(reflect(-vw, nw));
  float wrap = clamp(dot(nw, uKeyDir) * 0.6 + 0.4, 0.0, 1.0);
  vec3 rimLight = uRimColor * (uKeyColor * (0.05 + 1.0 * wrap * wrap) + mix(uGroundColor, uSkyColor, nw.y * 0.5 + 0.5) * 0.9 + uGlowColor * 0.45 * pow(max(dot(nw, uGlowDir) * 0.5 + 0.5, 0.0), 3.0));
  col = mix(col, rimLight, fres * 0.8);
  vec3 hv = normalize(uKeyDir + vw);
  float gloss = mix(24.0, 260.0, uSurface.y);
  float spec = pow(max(dot(nw, hv), 0.0), gloss) * (gloss + 8.0) * 0.012;
  col += (uKeyColor * spec + refl * 0.05) * (0.25 + 0.75 * fres + 0.35) * mix(0.35, 1.0, uSurface.y);
  col += hex * uSurface.z * rimLight * 0.09;
  if (uSurface.w > 0.0) col = mix(col, rimLight * 0.8, uSurface.w * 0.25 * (0.4 + fres));
  col += uGlowTint * uGlow * (0.12 + fres);

  vec4 wp = uToWorld * vec4(p, 1.0);
  float viewZ = -(uView * wp).z;
  if (cover < 1.0) {
    vec3 clean = textureLod(tBackdrop, gl_FragCoord.xy / uResolution, 0.0).rgb;
    col = mix(clean, col, cover);
  }
  vec4 cp = uViewProj * wp;
  gl_FragDepth = clamp(cp.z / cp.w * 0.5 + 0.5, 0.0, 1.0);
  gl_FragColor = vec4(col, viewZ);
}`,I={nucleus:1,mitochondrion:2,chloroplast:3,vacuole:4,lipid:5,prey:6,granule:7,thylakoid:8},sr=()=>({halfAxis:.35,taperFront:.08,taperRear:.12,flatten:0,wobble:.08,wobbleFreq:1.6,tint:new E(.75,.86,.72),absorb:new E(.1,.05,.08),rim:new E(.95,1,1),density:.55,granules:.9,nucleoid:1,noiseScale:1,bump:.16,gloss:.6,lattice:0,capsule:0,nucleoidColor:new E(.95,.72,.5),ior:1.09,wall:0,wallTint:new E(.9,.62,.28)}),cr=new ue(1.08,3),lr=class{mesh;form;organelles=[];pods=[0,1,2,3].map(()=>new p(0,0,0,0));prey=new p(0,0,0,0);stuff=new p(0,0,0,1);divide=0;split=0;bendY=0;bendZ=0;glow=0;glowTint=new E(1,.2,.1);max;tmp=new s;constructor(e,t,n=sr(),r=16){this.form=n,this.max=r;let a=e=>Array.from({length:e},()=>new p(0,0,0,0)),o=new u({vertexShader:ar,fragmentShader:or,side:1,defines:{STEPS:e.quality.cellSteps,ORGANELLES:r},uniforms:{...t.uniforms,uToLocal:{value:new A},uToWorld:{value:new A},uViewProj:{value:new A},uView:{value:new A},uScale:{value:1},tBackdrop:e.backdrop,uResolution:e.resolution,uTint:{value:n.tint},uAbsorb:{value:n.absorb},uRimColor:{value:n.rim},uNucleoidColor:{value:n.nucleoidColor},uInside:{value:new p},uSurface:{value:new p},uSplit:{value:0},uIor:{value:1.09},uWall:{value:new p},uBound:{value:2},uGlow:{value:0},uGlowTint:{value:this.glowTint},uBody:{value:new p},uMotion:{value:new p},uDivide:{value:0},uPods:{value:this.pods},uPrey:{value:this.prey},uStuff:{value:this.stuff},uOrgA:{value:a(r)},uOrgB:{value:a(r)},uOrgC:{value:a(r)},uOrgCount:{value:0}}});this.mesh=new v(cr,o),this.mesh.layers.set(i.translucent),this.mesh.frustumCulled=!1}update(e,t,n,r){let i=this.form,a=this.mesh.material.uniforms,o=1.25+i.halfAxis+this.divide*.6+i.wobble;for(let e of this.pods)e.w>0&&(o=Math.max(o,Math.hypot(e.x,e.y,e.z)+e.w*1.4));this.prey.w>0&&(o=Math.max(o,Math.hypot(this.prey.x,this.prey.y,this.prey.z)+this.prey.w*1.6));let s=a.uToWorld.value;this.tmp.setScalar(n),s.compose(e,t,this.tmp),a.uToLocal.value.copy(s).invert(),a.uViewProj.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),a.uView.value.copy(r.matrixWorldInverse),a.uScale.value=n,a.uBound.value=o,this.mesh.position.copy(e),this.mesh.quaternion.copy(t),this.mesh.scale.setScalar(n*o),a.uBody.value.set(i.halfAxis,i.taperFront,i.taperRear,i.flatten),a.uMotion.value.set(i.wobble,i.wobbleFreq,this.bendY,this.bendZ),a.uInside.value.set(i.density,i.granules,i.nucleoid,i.noiseScale),a.uSurface.value.set(i.bump,i.gloss,i.lattice,i.capsule),a.uDivide.value=this.divide,a.uSplit.value=this.split,a.uIor.value=i.ior,a.uWall.value.set(i.wallTint.r,i.wallTint.g,i.wallTint.b,i.wall),a.uGlow.value=this.glow;let c=this.tmp.copy(r.position).applyMatrix4(a.uToLocal.value),l=this.organelles.filter(e=>e.radius>.001);l.length>this.max&&(l=l.sort((e,t)=>t.radius-e.radius).slice(0,this.max));let u=l.sort((e,t)=>t.pos.distanceToSquared(c)-e.pos.distanceToSquared(c)),d=a.uOrgA.value,f=a.uOrgB.value,p=a.uOrgC.value;u.forEach((e,t)=>{d[t].set(e.pos.x,e.pos.y,e.pos.z,e.radius),f[t].set(e.axis.x,e.axis.y,e.axis.z,e.stretch),p[t].set(e.color.r,e.color.g,e.color.b,e.kind)}),a.uOrgCount.value=u.length}dispose(){this.mesh.material.dispose()}},ur=class{capacity;mesh;a=[];n=0;constructor(e,t,n=40,r=5){this.capacity=t;let a=new oe,o=[],s=[];for(let e=0;e<=n;e++)for(let t=0;t<r;t++){let i=t/r*Math.PI*2;o.push(e/n,Math.cos(i),Math.sin(i))}for(let e=0;e<n;e++)for(let t=0;t<r;t++){let n=(t+1)%r,i=e*r+t,a=e*r+n,o=(e+1)*r+t,c=(e+1)*r+n;s.push(i,o,a,a,o,c)}a.setAttribute(`position`,new ne(o,3)),a.setIndex(s);for(let e of[`aBase`,`aDir`,`aSide`,`aWave`,`aTint`]){let n=new k(new Float32Array(t*4),4);n.setUsage(le),a.setAttribute(e,n),this.a.push(n)}a.instanceCount=0;let c=new u({uniforms:{...e.uniforms},defines:{FAR_DEPTH:400 .toFixed(1)},vertexShader:`
        attribute vec4 aBase;  // xyz, length
        attribute vec4 aDir;   // xyz, radius
        attribute vec4 aSide;  // xyz, mode
        attribute vec4 aWave;  // amplitude, waves, rate, phase
        attribute vec4 aTint;  // rgb, unused
        uniform float uTime, uPixel;
        varying vec3 vN, vW, vTint;
        varying float vU, vZ;
        vec3 centre(float u) {
          vec3 e1 = aSide.xyz;
          vec3 e2 = cross(aDir.xyz, e1);
          float L = aBase.w;
          float ph = aWave.w + uTime * aWave.z;
          float k = u * aWave.y * 6.2831853;
          float grow = 1.0 - exp(-u * u * 26.0);
          vec3 p = aBase.xyz + aDir.xyz * u * L;
          if (aSide.w < 0.5) {
            p += (e1 * cos(k - ph) + e2 * sin(k - ph)) * aWave.x * grow;
          } else if (aSide.w < 1.5) {
            float a = aWave.x * (1.0 - exp(-u * 5.0)) * (0.75 + 0.4 * u);
            p += e1 * sin(k - ph) * a + e2 * sin(k * 0.5 - ph * 0.5) * a * 0.18;
          } else if (aSide.w < 2.5) {
            p += (e1 * sin(ph * 0.6 + u * 2.0) + e2 * cos(ph * 0.43 + u * 2.6)) * aWave.x * u * u;
          } else {
            float c = fract(ph / 6.2831853);
            float power = smoothstep(0.0, 0.32, c) - smoothstep(0.32, 1.0, c);
            float bend = mix(-0.75, 0.95, power);
            float curl = smoothstep(0.32, 0.6, c) * (1.0 - smoothstep(0.75, 1.0, c));
            float a = bend * u + curl * u * u * 1.3;
            p = aBase.xyz + (aDir.xyz * cos(a) + e1 * sin(a)) * u * L * (1.0 - 0.12 * curl);
          }
          return p;
        }
        void main() {
          float u = position.x;
          vec3 c = centre(u);
          vec3 t = normalize(centre(u + 0.012) - centre(u - 0.012) + 1e-6);
          vec3 n1 = normalize(cross(t, vec3(0.21, 0.93, 0.3)));
          vec3 n2 = cross(t, n1);
          vec3 n = n1 * position.y + n2 * position.z;
          float r = aDir.w * (1.0 - 0.45 * u);
          vec4 mv = viewMatrix * vec4(c, 1.0);
          // Never thinner than about a pixel; fade instead of shimmering.
          float px = -mv.z * uPixel * 0.8;
          vU = min(1.0, r / px);
          r = max(r, px);
          vec3 w = c + n * r;
          mv = viewMatrix * vec4(w, 1.0);
          vZ = -mv.z;
          vN = n;
          vW = w;
          vTint = aTint.rgb;
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        varying vec3 vN, vW, vTint;
        varying float vU, vZ;
        ${nr}
        void main() {
          vec3 n = normalize(vN);
          vec3 v = normalize(cameraPosition - vW);
          float rim = pow(1.0 - abs(dot(n, v)), 1.6);
          float back = pow(max(dot(-v, uKeyDir), 0.0), 2.0);
          float wrap = dot(n, uKeyDir) * 0.5 + 0.5;
          vec3 light = uKeyColor * (0.16 + 0.42 * wrap * wrap + 0.75 * back) + mix(uGroundColor, uSkyColor, n.y * 0.5 + 0.5) * 0.9 + uGlowColor * 0.18 * max(dot(n, uGlowDir), 0.0);
          vec3 c = vTint * light * (0.5 + 0.9 * rim);
          gl_FragColor = vec4(mix(microBackground(-v), c, 0.25 + 0.75 * vU), vZ);
        }`});this.mesh=new v(a,c),this.mesh.frustumCulled=!1,this.mesh.layers.set(i.opaque)}begin(){this.n=0}add(e){if(this.n>=this.capacity)return;let[t,n,r,i,a]=this.a,o=this.n++;t.setXYZW(o,e.base.x,e.base.y,e.base.z,e.length),n.setXYZW(o,e.dir.x,e.dir.y,e.dir.z,e.radius),r.setXYZW(o,e.side.x,e.side.y,e.side.z,e.mode),i.setXYZW(o,e.amp,e.waves,e.rate,e.phase),a.setXYZW(o,e.color.r,e.color.g,e.color.b,0)}end(){this.mesh.geometry.instanceCount=this.n;for(let e of this.a)e.needsUpdate=!0}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose()}},dr=class{capacity;mesh;at;items=[];constructor(e,t,n){this.capacity=n;let r=new ue(1.12,1),a=new oe;a.setAttribute(`position`,r.getAttribute(`position`));let o=()=>new k(new Float32Array(n*4),4).setUsage(le);this.at={aPos:o(),aRot:o(),aCol:o(),aCore:o()};for(let[e,t]of Object.entries(this.at))a.setAttribute(e,t);let s=new k(new Float32Array(n*3),3).setUsage(le);a.setAttribute(`aExt`,s),a.instanceCount=0;let c=new u({side:1,uniforms:{...t.uniforms,tBackdrop:e.backdrop,uResolution:e.resolution},vertexShader:`
        attribute vec4 aPos;  // xyz, radius
        attribute vec4 aRot;  // quaternion
        attribute vec4 aCol;  // rgb, density
        attribute vec4 aCore; // rgb, seed
        attribute vec3 aExt;  // half axis, glow, unused
        varying vec3 vRo, vRd;
        varying vec4 vCol, vCore, vRot;
        varying vec3 vExt;
        varying vec4 vPos;
        vec3 rot(vec4 q, vec3 v) { return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
        void main() {
          vec4 inv = vec4(-aRot.xyz, aRot.w);
          vec3 p = position;
          p.x += sign(p.x) * aExt.x;
          vRo = rot(inv, cameraPosition - aPos.xyz) / aPos.w;
          vRd = p - vRo;
          vCol = aCol; vCore = aCore; vExt = aExt; vRot = aRot; vPos = aPos;
          gl_Position = projectionMatrix * viewMatrix * vec4(aPos.xyz + rot(aRot, p) * aPos.w, 1.0);
        }`,fragmentShader:`
        uniform sampler2D tBackdrop;
        uniform vec2 uResolution;
        uniform mat4 projectionMatrix;
        varying vec3 vRo, vRd;
        varying vec4 vCol, vCore, vRot;
        varying vec3 vExt;
        varying vec4 vPos;
        ${nr}
        vec3 rot(vec4 q, vec3 v) { return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
        /** Capsule along x, unit radius (Quilez). Returns entry and exit. */
        vec2 capsule(vec3 ro, vec3 rd, float h) {
          float a = 1.0 - rd.x * rd.x, b = dot(ro.yz, rd.yz), c = dot(ro.yz, ro.yz) - 1.0;
          vec2 t = vec2(1e5, -1e5);
          float d = b * b - a * c;
          if (d > 0.0 && a > 1e-4) {
            float s = sqrt(d);
            float t0 = (-b - s) / a, t1 = (-b + s) / a;
            if (abs(ro.x + rd.x * t0) < h) t.x = t0;
            if (abs(ro.x + rd.x * t1) < h) t.y = t1;
          }
          for (int i = 0; i < 2; i++) {
            vec3 o = ro; o.x += i == 0 ? h : -h;
            float bb = dot(o, rd), cc = dot(o, o) - 1.0, dd = bb * bb - cc;
            if (dd > 0.0) { float s = sqrt(dd); t.x = min(t.x, -bb - s); t.y = max(t.y, -bb + s); }
          }
          return t;
        }
        void main() {
          vec3 rd = normalize(vRd);
          float h = vExt.x;
          vec2 t = capsule(vRo, rd, h);
          if (t.y < t.x || t.y < 0.0) discard;
          t.x = max(t.x, 0.0);
          vec3 p = vRo + rd * t.x;
          vec3 n = p; n.x -= clamp(p.x, -h, h);
          n = normalize(n);
          float seed = vCore.a * 17.0;
          vec3 j = textureLod(tNoise, p * 0.9 + seed, 0.0).rgb - 0.5;
          n = normalize(n + (j - n * dot(j, n)) * 0.35);
          vec4 inv = vec4(-vRot.xyz, vRot.w);
          vec3 L = rot(inv, uKeyDir);
          vec3 U = rot(inv, vec3(0.0, 1.0, 0.0));
          float chord = t.y - t.x;
          float cosK = dot(rd, L);
          float phase = 0.35 + 1.4 * pow(max(cosK, 0.0), 3.0);
          vec3 scatter = vec3(0.0);
          float ext = 0.0;
          for (int i = 0; i < 4; i++) {
            float f = (float(i) + 0.5) * 0.25;
            vec3 q = p + rd * chord * f;
            vec3 qa = q; qa.x -= clamp(q.x, -h, h);
            float deep = 1.0 - length(qa);
            vec4 nz = textureLod(tNoise, q * 0.42 + seed, 0.0);
            float dens = vCol.a * (0.25 + 1.4 * nz.r * nz.r) * smoothstep(0.0, 0.25, deep);
            float core = smoothstep(0.35, 0.7, nz.a) * smoothstep(0.25, 0.6, deep);
            float dots = smoothstep(0.62, 0.78, textureLod(tNoise, q * 0.8 + seed, 0.0).b);
            float lit = exp(-max(deep - dot(q, L) * 0.4, 0.0) * 1.2);
            vec3 light = uKeyColor * lit * phase + mix(uGroundColor, uSkyColor, dot(q, U) * 0.5 + 0.5) * 0.8;
            scatter += (vCol.rgb * (dens + dots * 0.35) + vCore.rgb * core * 1.2) * light * exp(-ext) * chord * 0.25;
            ext += (dens + core * 0.7) * chord * 0.25;
          }
          vec2 uv = gl_FragCoord.xy / uResolution;
          vec3 nView = (viewMatrix * vec4(rot(vRot, n), 0.0)).xyz;
          vec3 wp = vPos.xyz + rot(vRot, p) * vPos.w;
          float z = -(viewMatrix * vec4(wp, 1.0)).z;
          vec2 bend = -nView.xy * 0.12 * vPos.w / max(z, 0.2) * projectionMatrix[1][1] * vec2(uResolution.y / uResolution.x, 1.0);
          vec3 behind = textureLod(tBackdrop, clamp(uv + bend, 0.002, 0.998), 1.0).rgb;
          vec3 col = behind * exp(-ext * (1.2 - vCol.rgb * 0.7)) + scatter;
          float ndv = clamp(dot(n, -rd), 0.0, 1.0);
          float band = smoothstep(0.62, 0.38, ndv) * smoothstep(0.06, 0.3, ndv);
          col *= 1.0 - 0.38 * band;
          float fres = pow(1.0 - ndv, 3.2);
          float wrap = clamp(dot(n, L) * 0.6 + 0.4, 0.0, 1.0);
          vec3 rim = uKeyColor * (0.05 + wrap * wrap) + mix(uGroundColor, uSkyColor, dot(n, U) * 0.5 + 0.5) * 0.9;
          col = mix(col, rim, fres * 0.75);
          col += uKeyColor * pow(max(dot(n, normalize(L - rd)), 0.0), 90.0) * 0.9;
          col += vec3(1.0, 0.32, 0.12) * vExt.y * (0.15 + fres);
          // Soft last pixel at the silhouette.
          float edge = smoothstep(0.0, max(fwidth(ndv) * 1.2, 0.02), ndv);
          col = mix(textureLod(tBackdrop, uv, 0.0).rgb, col, edge);
          vec4 cp = projectionMatrix * viewMatrix * vec4(wp, 1.0);
          gl_FragDepth = clamp(cp.z / cp.w * 0.5 + 0.5, 0.0, 1.0);
          gl_FragColor = vec4(col, z);
        }`});this.mesh=new v(a,c),this.mesh.frustumCulled=!1,this.mesh.layers.set(i.translucent)}update(e,t){this.items=e.slice(),this.items.sort((e,n)=>n.pos.distanceToSquared(t)-e.pos.distanceToSquared(t));let n=Math.min(this.capacity,this.items.length),r=this.mesh.geometry.getAttribute(`aExt`);for(let e=0;e<n;e++){let t=this.items[this.items.length-n+e];this.at.aPos.setXYZW(e,t.pos.x,t.pos.y,t.pos.z,t.radius),this.at.aRot.setXYZW(e,t.quat.x,t.quat.y,t.quat.z,t.quat.w),this.at.aCol.setXYZW(e,t.color.r,t.color.g,t.color.b,t.density),this.at.aCore.setXYZW(e,t.core.r,t.core.g,t.core.b,t.seed),r.setXYZ(e,t.half,t.glow,0)}for(let e of Object.values(this.at))e.needsUpdate=!0;r.needsUpdate=!0,this.mesh.geometry.instanceCount=n}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose()}},ei=(e,t,n,r)=>({n:new s(e,t,n).normalize(),d:r}),ti=[[1,1,0],[1,-1,0],[-1,1,0],[-1,-1,0],[1,0,1],[1,0,-1],[-1,0,1],[-1,0,-1],[0,1,1],[0,1,-1],[0,-1,1],[0,-1,-1]].map(([e,t,n])=>ei(e,t,n,.86)),ni=[...[[1,0],[-1,0],[0,1],[0,-1]].map(([e,t])=>ei(e,0,t,.44)),...[1,-1].flatMap(e=>[[1,0],[-1,0],[0,1],[0,-1]].map(([t,n])=>ei(t,e*.9,n,.78)))];function ri(e,t,n){let r=new ue(1,t);r.deleteAttribute(`uv`),r.deleteAttribute(`normal`);let i=er(r,1e-5);r.dispose();let a=n??Array.from({length:15},()=>({n:new s(e.gauss(),e.gauss(),e.gauss()).normalize(),d:e.range(.7,.98)})),o=i.getAttribute(`position`),c=new s,l=e.int(500),u=n?new s(1,1,1):new s(e.range(.92,1.1),e.range(.8,.98),e.range(.88,1.06)),d=n?.35:1,f=n?.045:.07,p=n?1.4:1.05;for(let e=0;e<o.count;e++){c.fromBufferAttribute(o,e).normalize();let t=p;for(let e of a){let n=c.dot(e.n);if(n>.05){let r=e.d/n,i=Math.max(f-Math.abs(t-r),0)/f;t=Math.min(t,r)-i*i*f*.25}}let n=Math.atan2(c.z,c.x)/6.2832+.5,r=c.y*.5+.5;t+=ae(n,r,5,4,l)*.05*d,t-=Math.max(0,ae(n,r,9,2,l+9)-.18)*.22*d,o.setXYZ(e,c.x*t*u.x,c.y*t*u.y,c.z*t*u.z)}return i.computeVertexNormals(),i}var L=s,R=(e,t,n)=>new E(e,t,n),ii=new L(0,1,0),z=e=>new L(e.gauss(),e.gauss(),e.gauss()).normalize(),B=e=>new L(e,e,e),ai=(e,t,n)=>Math.max(t,Math.min(n,e)),oi=(e,t)=>M({vertexPars:`attribute float aH; varying float vH;`,vertexLocal:`vH = aH;`,vertexWorld:`{ float sw = smoothstep(6.0, 60.0, aH); wpos.x += sin(uTime * 0.35 + ibase.x + aH * 0.05) * sw * 2.2; wpos.z += cos(uTime * 0.28 + ibase.z + aH * 0.06) * sw * 2.2; }`,fragmentPars:`varying float vH;`,albedo:`float dc = fract(vH / ${e.toFixed(2)});
    float septum = smoothstep(0.0, 0.13, dc) * smoothstep(1.0, 0.87, dc);
    float cid = floor(vH / ${e.toFixed(2)});
    float cr = fract(sin(cid * 12.9898) * 43758.5453);
    diffuseColor.rgb *= mix(1.7, 0.8 + 0.4 * cr, septum);
    if (cr > 0.965) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.5, 0.52, 0.3), 0.7);`,normal:`normal = normalize(normal + 0.0 * vViewPosition);`,surface:`roughnessFactor = 0.22;`,final:`float edge = 1.0 - abs(dot(normal, normalize(vViewPosition)));
    outgoingLight = outgoingLight * (1.15 - 0.45 * edge) + reflectedLight.indirectDiffuse * vec3(0.8, 0.95, 0.8) * pow(edge, 2.5) * 1.6;
    ${j(`${t.toFixed(2)}`,`diffuseColor.rgb * vec3(1.1, 1.25, 0.85)`,1.6)}`}),si=e=>({uniforms:{tBackdrop:e.backdrop,uResolution:e.resolution},fragmentPars:`uniform sampler2D tBackdrop; uniform vec2 uResolution;
    vec3 through(vec2 bend, float blur) { return textureLod(tBackdrop, clamp(gl_FragCoord.xy / uResolution + bend * vec2(uResolution.y / uResolution.x, 1.0), 0.003, 0.997), blur).rgb; }`}),ci=(e,t)=>({...e,...t,uniforms:{...e.uniforms,...t.uniforms},fragmentPars:`${e.fragmentPars??``}
${t.fragmentPars??``}`}),li=(e,t,n)=>M(ci(si(e.pipeline),{uniforms:{tNoise3:e.noise},vertexPars:`attribute float aH; varying float vH; varying vec3 vO, vOn;`,vertexLocal:`vH = aH; vO = position; vOn = normal;`,fragmentPars:`varying float vH; varying vec3 vO, vOn; uniform highp sampler3D tNoise3;
    float hash1(float n) { return fract(sin(n * 12.9898) * 43758.5453); }
    float lines(float x) { float i = floor(x), f = smoothstep(0.55, 1.0, x - i); return mix(mix(hash1(i), hash1(i + 1.0), f), 0.5, smoothstep(0.4, 1.4, fwidth(x))); }`,albedo:`float across = dot(vO.xz, normalize(vec2(-vOn.z, vOn.x) + 1e-5));
    float line = lines(across * 24.0 + 7.0 * floor(atan(vOn.z, vOn.x) * 2.0)) * 0.6 + lines(across * 93.0) * 0.4;
    float cloud = smoothstep(0.42, 0.7, texture(tNoise3, vWPos * 0.05).r);
    diffuseColor.rgb *= mix(0.45, 1.0, smoothstep(0.0, 0.4, vH)) * (0.84 + 0.26 * line) * (1.0 + 0.18 * cloud);`,surface:`roughnessFactor = clamp(roughnessFactor + 0.3 * line * line + 0.25 * cloud, 0.04, 1.0);`,occlusion:`mix(0.25, 1.0, smoothstep(0.0, 0.45, vH))`,final:`float face = abs(dot(normal, normalize(vViewPosition)));
    // Cleavage planes: thin sheets inside that catch the light.
    float sheet = smoothstep(0.94, 1.0, sin(vO.y * 19.0 + vO.x * 9.0 - vO.z * 7.0 + 3.0 * cloud)) * 0.16;
    float milk = 1.0 - ${t.toFixed(2)} * (1.0 - 0.45 * cloud) * (1.0 - 0.55 * pow(1.0 - face, 2.0));
    vec3 behind = through(-normal.xy * 0.09 + (line - 0.5) * 0.006, 0.8 + 1.4 * line) * mix(vec3(1.0), ${n} * 1.2, 0.55);
    outgoingLight = mix(behind, outgoingLight, milk) + (0.35 + sheet) * outgoingLight * (1.0 - milk);
    ${j(`0.25 + 0.4 * vH`,n,2.4)}`})),ui=(e,t)=>({uniforms:{tNoise3:e},vertexPars:`varying vec3 vO;`,vertexLocal:`vO = position;`,fragmentPars:`varying vec3 vO; uniform highp sampler3D tNoise3; vec3 gGrit;`,albedo:`gGrit = texture(tNoise3, vO * ${t.scale.toFixed(3)}).rgb * 0.6 + texture(tNoise3, vO * ${(t.scale*3.7).toFixed(3)} + 0.31).rgb * 0.4;
    diffuseColor.rgb *= mix(vec3(${t.dark}), vec3(${t.light}), smoothstep(0.32, 0.68, gGrit.r));`,normal:`normal = normalize(normal + (viewMatrix * vec4(gGrit - 0.5, 0.0)).xyz * ${t.bump.toFixed(2)});`,occlusion:`smoothstep(0.2, 0.55, gGrit.g + 0.12)`});function V(e,t,n,r,a,o={}){if(!a.length){t.dispose();return}let s={cut:!0,...r},c=F(new y({metalness:0,roughness:.4,...n}),s),l=N(t,c,a,{hooks:s,cast:o.cast??!0});o.glass&&l.layers.set(i.translucent),e.scene.add(l),e.own({dispose:()=>{t.dispose(),c.dispose(),l.dispose()}})}function di(e){let t=e.index?e.toNonIndexed():e;for(let e of Object.keys(t.attributes))e!==`position`&&e!==`normal`&&t.deleteAttribute(e);return t}function ea(e,t,n,r=.92){return!ce(e,t,n,3.5*r)&&e.sites.every(i=>Math.hypot(te(i.x-t,e.field.size),te(i.z-n,e.field.size))>i.r*r)}var H=e=>new L(e.x,e.y+e.r*.5,e.z),ta={aragonite(e,t){let{rng:n}=e,{field:r}=e.layout,i=[];for(let e of t){let t=n.next(),a=9+e.variant%6;for(let o=0;o<a;o++){let a=o*2.4+e.spin,s=o?.35+.65*n.next():0,c=e.size*(o?n.range(.28,.82)*(1.15-.45*s):1.03),l=e.x+Math.cos(a)*s*e.r*.95,u=e.z+Math.sin(a)*s*e.r*.95,d=e.r*(o?n.range(.42,.85):1.32);i.push({pos:new L(l,r.height(l,u)-.5,u),quat:P(new L(Math.cos(a)*s*.62,1,Math.sin(a)*s*.62).add(new L(n.gauss(),0,n.gauss()).multiplyScalar(.05)).normalize(),n.range(0,6.28)),scale:new L(d,c,d*n.range(.62,1)),color:R(.95,.91-t*.1,.85-t*.24).multiplyScalar(n.range(.82,1))})}}V(e,ct(6,.14,.74),{roughness:.1},li(e,.5,`diffuseColor.rgb`),i,{glass:!0})},brucite(e,t){let{rng:n}=e,r=[];for(let e of t){let t=new L(e.x,e.y+e.size*.3,e.z),i=13+e.variant%7;for(let a=0;a<i;a++){let i=a*2.4+e.spin,o=n.range(.05,.75),s=e.size*n.range(.24,.42)*(1.1-o*.35),c=new L(Math.cos(i),o,Math.sin(i)).normalize(),l=new L(Math.cos(i),0,Math.sin(i)).multiplyScalar(e.size*n.range(.02,.17));r.push({pos:t.clone().add(l).add(new L(0,e.size*n.range(-.12,.08),0)),quat:P(c,n.range(0,6.28)),scale:new L(s,e.size*n.range(.012,.024),s),color:R(.7,.86,.79).multiplyScalar(n.range(.72,1.02))})}}let i=new nt(1,1,1,6,1).toNonIndexed();i.computeVertexNormals(),i.setAttribute(`aH`,new ne(new Float32Array(i.getAttribute(`position`).count).fill(.7),1)),V(e,i,{roughness:.1},li(e,.42,`diffuseColor.rgb * vec3(0.8, 1.0, 0.94)`),r,{glass:!0})},framboid(e,t){let{rng:n}=e,r=M({vertexPars:`attribute float aH; varying float vH;`,vertexLocal:`vH = aH;`,fragmentPars:`varying float vH;`,occlusion:`smoothstep(0.5, 1.02, vH)`});V(e,nn(460,()=>n.next()),{color:R(.8,.61,.32),roughness:.24,metalness:.96},r,t.map(e=>({pos:H(e),quat:P(z(n),n.range(0,6)),scale:B(e.r*1.04),color:R(1,1,1).multiplyScalar(n.range(.75,1.1))})))},magnetite(e,t){let{rng:n}=e,r=[];for(let e of t){let t=H(e),i=2+e.variant%3;for(let a=0;a<i;a++){let i=e.r*(a?n.range(.55,.9):1.34),o=z(n);o.y=Math.abs(o.y)*.6,r.push({pos:a?t.clone().addScaledVector(o,e.r*.85):t,quat:P(z(n),n.range(0,6.28)),scale:B(i),color:R(1,1,1).multiplyScalar(n.range(.7,1.15))})}}V(e,ra(),{color:R(.2,.2,.225),roughness:.25,metalness:.92},M({...ui(e.noise,{scale:.7,bump:.12,dark:`0.8, 0.8, 0.8`,light:`1.15, 1.12, 1.1`}),surface:`roughnessFactor = clamp(0.16 + 0.4 * smoothstep(0.45, 0.7, gGrit.b), 0.1, 1.0);`,occlusion:`1.0`}),r)},vesicle(e,t){let{rng:n}=e,r=`wpos.y += sin(uTime * 0.5 + ibase.x * 0.7 + ibase.z) * 0.16; wpos.xz += vec2(sin(uTime * 0.31 + ibase.z), cos(uTime * 0.27 + ibase.x)) * 0.12;`,i=`transformed += normal * 0.022 * (sin(uTime * 1.1 + position.y * 5.0 + position.x * 3.0) + sin(uTime * 0.8 + position.z * 6.0));`;V(e,new _(1,48,32),{color:R(.05,.06,.06),roughness:.05},M(ci(si(e.pipeline),{vertexLocal:i,vertexWorld:r,final:`float face = abs(dot(normal, normalize(vViewPosition))), rim = smoothstep(0.62, 0.05, face), skin = smoothstep(0.34, 0.1, face) * smoothstep(-0.02, 0.06, face);
        vec3 lipid = mix(vec3(1.0, 0.86, 0.6), vec3(0.66, 0.92, 1.0), 0.5 + 0.5 * sin(vWPos.x * 0.6 + vWPos.y * 0.9 + uTime * 0.4));
        outgoingLight = through(-normal.xy * 0.045 * (1.0 - face), 0.4) * (1.0 - 0.3 * rim) + outgoingLight * (0.55 + 0.8 * rim) + lipid * (0.035 * rim + 0.2 * skin);`})),t.map(e=>({pos:H(e),quat:P(z(n),0),scale:B(e.r*1.02)})),{glass:!0,cast:!1});let a=t.filter(e=>e.variant%5<2).flatMap(e=>Array.from({length:1+e.variant%3},()=>{let t=n.range(.2,.42);return{pos:H(e).addScaledVector(z(n),e.r*(.85-t)),quat:new O,scale:B(e.r*t)}}));V(e,new _(1,28,20),{color:R(.8,.78,.68),roughness:.3},M({vertexLocal:i,vertexWorld:r,final:`if (abs(dot(normal, normalize(vViewPosition))) > 0.32) discard;`}),a,{cast:!1})},gasbubble(e,t){let{rng:n}=e;V(e,new _(1,72,48),{color:R(1,1,1),roughness:.025,metalness:1},M(ci(si(e.pipeline),{vertexLocal:`transformed.y *= 0.94; transformed += normal * 0.012 * sin(uTime * 0.9 + position.x * 4.0 + position.z * 3.0);`,final:`float face = abs(dot(normal, normalize(vViewPosition))), mirror = smoothstep(0.72, 0.6, face);
        vec3 inside = through(normal.xy * 0.2 * (1.0 - face * face), 0.6) * vec3(0.93, 1.0, 0.97) + outgoingLight * 0.05;
        outgoingLight = mix(inside, outgoingLight * (0.75 + 0.5 * smoothstep(0.6, 0.1, face)) + inside * 0.12, mirror) + vec3(0.006, 0.012, 0.01);`})),t.map(e=>({pos:H(e),quat:new O,scale:B(e.r)})),{glass:!0,cast:!1});let r=t.filter(e=>e.size>16);if(!r.length)return;let i=r[0].r,a=Array.from({length:17},()=>aa(n,i*1.025,n.range(.16,.36))),o=cn(a);for(let e of a)e.dispose();V(e,o,{roughness:.25},oi(.8,.7),r.map(e=>({pos:H(e),quat:new O,scale:B(e.r/i),color:R(.12,.36,.16)})))},rust(e,t){let{rng:n}=e,{field:r}=e.layout,i=()=>R(.62,.17,.035).lerp(n.next()<.3?R(.16,.05,.025):R(.85,.36,.08),n.next()*.75);for(let r=0;r<3;r++)V(e,ri(n,13),{roughness:.9},M(ui(e.noise,{scale:.42,bump:1.5,dark:`0.42, 0.3, 0.26`,light:`1.35, 1.2, 1.1`})),t.filter((e,t)=>t%3===r).map(e=>({pos:H(e),quat:P(z(n),n.range(0,6)),scale:new L(e.r*1.12,e.r*n.range(.85,1.05),e.r*1.06),color:i()})));let a=[];for(let e of t)for(let t=0;t<3;t++){let t=n.range(0,6.28),o=e.r*n.range(.7,1.7),s=e.x+Math.cos(t)*o,c=e.z+Math.sin(t)*o,l=n.range(5,12);a.push({pos:new L(s,r.height(s,c)-.3,c),quat:P(new L(n.gauss()*.7,1,n.gauss()*.7).normalize(),n.range(0,6.28)),scale:new L(l*.62,l,l*.62),color:i().multiplyScalar(1.15)})}V(e,da(n),{roughness:.7,side:2},M({final:j(`0.5`,`diffuseColor.rgb * vec3(1.3, 0.9, 0.6)`,2)}),a)},gypsum(e,t){let{rng:n}=e,{field:r}=e.layout,i=[];for(let e of t){let t=6+e.variant%5,a=n.next();for(let o=0;o<t;o++){let t=o*2.4+e.spin,s=o?.3+.7*n.next():0,c=e.size*(o?n.range(.3,.8):1.04),l=e.r*(o?n.range(.8,1.35):1.75),u=e.x+Math.cos(t)*s*e.r*.8,d=e.z+Math.sin(t)*s*e.r*.8;i.push({pos:new L(u,r.height(u,d)-.5,d),quat:P(new L(Math.cos(t)*s*.85,1,Math.sin(t)*s*.85).normalize(),t+n.range(-.5,.5)),scale:new L(l,c,l*n.range(.24,.4)),color:R(.95,.93-.1*a,.84-.3*a).multiplyScalar(n.range(.8,1))})}}V(e,ct(6,.17,.9),{roughness:.05},li(e,.86,`diffuseColor.rgb`),i,{glass:!0})},tuft(e,t){let{rng:n}=e;for(let r=0;r<2;r++){let i=t.filter((e,t)=>t%2===r);i.length&&V(e,oa(n),{roughness:.25},oi(1.3,.75),i.map(e=>({pos:new L(e.x,e.y,e.z),quat:P(ii,e.spin),scale:B(e.size),color:R(.09,.3,.15).lerp(R(.3,.24,.06),n.next()*.6).multiplyScalar(n.range(.9,1.3))})))}},testate(e,t){let{rng:n}=e;V(e,sa(),{roughness:.5,side:2},M({uniforms:{tNoise3:e.noise},vertexPars:`varying vec3 vO; varying float vHole;`,vertexLocal:`vO = position;`,vertexWorld:`vHole = step(0.62, fract(ibase.x * 3.17 + ibase.z * 1.73));`,fragmentPars:`varying vec3 vO; varying float vHole; uniform highp sampler3D tNoise3;
        float gRim; vec2 gCell;
        // Scales laid edge to edge: distance to the nearest and to the second nearest centre.
        vec2 scales(vec2 p) {
          vec2 i = floor(p), f = fract(p); vec2 d = vec2(8.0);
          for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
            vec2 g = vec2(float(x), float(y)); vec2 q = mod(i + g, vec2(22.0, 256.0));
            vec2 o = 0.5 + 0.38 * sin(6.2831 * fract(sin(vec2(dot(q, vec2(127.1, 311.7)), dot(q, vec2(269.5, 183.3)))) * 43758.5));
            float e = length(g + o - f);
            if (e < d.x) d = vec2(e, d.x); else if (e < d.y) d.y = e;
          }
          return d;
        }`,albedo:`vec2 hp = vec2(atan(vO.z, vO.x) - 0.6, (vO.y - 0.42) * 3.0);
        float hole = length(hp) + 0.03 * sin(atan(hp.y, hp.x) * 5.0);
        if (vHole > 0.5 && hole < 0.3) discard;
        gRim = vHole * smoothstep(0.42, 0.3, hole);
        gCell = scales(vec2((atan(vO.z, vO.x) / 6.2831853 + 0.5) * 22.0, vO.y * 21.0));
        float seam = smoothstep(0.0, 0.16, gCell.y - gCell.x);
        diffuseColor.rgb *= mix(0.4, 0.85 + 0.4 * texture(tNoise3, vO * 0.9).r, seam) * (gl_FrontFacing ? 1.0 : 0.3) * (1.0 + 0.8 * gRim);`,surface:`roughnessFactor = 0.34 + 0.4 * (1.0 - smoothstep(0.0, 0.16, gCell.y - gCell.x));`,normal:`normal = normalize(normal + (texture(tNoise3, vec3(floor(vO.xy * 11.0) * 0.17, floor(vO.z * 11.0) * 0.17)).rgb - 0.5) * 0.35);`,occlusion:`mix(0.45, 1.0, smoothstep(0.0, 0.2, gCell.y - gCell.x))`,final:j(`gl_FrontFacing ? 0.5 : 0.8`,`diffuseColor.rgb * vec3(1.2, 0.95, 0.6)`,1.8)}),t.map(e=>{let t=e.variant%10<7?new L(Math.cos(e.spin),n.range(-.1,.32),Math.sin(e.spin)).normalize():new L(Math.cos(e.spin)*.3,e.variant%2?1:-1,Math.sin(e.spin)*.3).normalize();return{pos:H(e).addScaledVector(t,-e.size*.42),quat:P(t,n.range(0,6.28)),scale:B(e.size),color:R(.74,.5,.24).lerp(R(.62,.6,.5),n.next()*.8)}}))},mica(e,t){let{rng:n}=e,r=[];for(let i of t){let t=i.variant%4==0,a=()=>(t?R(.17,.1,.045):R(.74,.7,.6)).multiplyScalar(n.range(.85,1.1)),o=new L(Math.cos(i.spin)*n.range(.15,.55),1,Math.sin(i.spin)*n.range(.15,.55)).normalize();r.push({pos:H(i),quat:P(o,n.range(0,6.28)),scale:new L(i.size*.5,i.size*.42,i.size*.44),color:a()});for(let t=0;t<2;t++){let t=n.range(0,6.28),o=i.size*n.range(.18,.3),s=i.x+Math.cos(t)*i.size*.5,c=i.z+Math.sin(t)*i.size*.5;r.push({pos:new L(s,e.layout.field.height(s,c)+o*.25,c),quat:P(new L(n.gauss()*.5,1,n.gauss()*.5).normalize(),t),scale:new L(o,o*.25,o),color:a()})}}V(e,ca(n),{roughness:.14},M({uniforms:{tNoise3:e.noise},vertexPars:`varying vec3 vO, vOn;`,vertexLocal:`vO = position; vOn = normal;`,fragmentPars:`varying vec3 vO, vOn; uniform highp sampler3D tNoise3; float gLine, gStain;
        // Cracks run in three directions, sixty degrees apart, because the atoms lie in hexagons.
        float crack(vec2 p, float a, float n) { float x = dot(p, vec2(cos(a), sin(a))) * n, i = floor(x), f = abs(fract(x) - 0.5), k = fract(sin(i * 91.7 + a * 7.0) * 43758.5), w = fwidth(x); return step(0.72, k) * smoothstep(0.03 + w, 0.03, f) * smoothstep(0.35, 0.6, texture(tNoise3, vec3(p * 0.7, i * 0.17 + a)).r); }`,albedo:`float side = 1.0 - abs(normalize(vOn).y);
        vec2 mp = vO.xz; vec3 grit = texture(tNoise3, vec3(mp * 1.1, vO.y * 9.0)).rgb, fine = texture(tNoise3, vec3(mp * 5.0, vO.y * 9.0)).rgb;
        gLine = max(max(crack(mp, 0.3, 9.0), crack(mp, 1.347, 11.0)), crack(mp, 2.394, 8.0));
        gStain = smoothstep(0.54, 0.72, grit.g * 0.75 + fine.g * 0.25);
        diffuseColor.rgb *= mix((0.7 + 0.5 * grit.r) * (0.85 + 0.3 * fine.r) * (1.0 - 0.6 * gLine), 0.45 + 0.75 * fract(sin(floor(vO.y * 150.0) * 12.99) * 43758.5), side);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.62, 0.42, 0.24), gStain * 0.7);`,surface:`roughnessFactor = mix(0.09 + 0.3 * gStain + 0.25 * fine.b * fine.b, 0.5, side);`,normal:`normal = normalize(normal + (viewMatrix * vec4((grit - 0.5) * 0.22 + (fine - 0.5) * 0.1, 0.0)).xyz * (1.0 - side));`,occlusion:`(1.0 - 0.5 * gLine)`,final:`float face = abs(dot(normal, normalize(vViewPosition)));
        // Light mirrored by the top and by the bottom of a sheet meets again, and some colours cancel.
        vec3 film = 0.5 + 0.5 * cos(6.2831 * (1.6 * face + 0.35 * sin(vO.x * 2.1 + vO.z * 1.3) + vec3(0.0, 0.33, 0.67)));
        outgoingLight += (reflectedLight.indirectSpecular + reflectedLight.directSpecular) * film * 1.5 * (1.0 - side) + film * reflectedLight.indirectDiffuse * 0.16 * (1.0 - side);
        ${j(`0.45`,`diffuseColor.rgb`,2)}`}),r)},snow(e,t){let{rng:n}=e;for(let r=0;r<2;r++)V(e,la(n),{roughness:.85,vertexColors:!0},M({...ui(e.noise,{scale:1.4,bump:.9,dark:`0.62, 0.6, 0.5`,light:`1.2, 1.15, 1.05`}),vertexWorld:`wpos += (wpos - ibase) * 0.02 * sin(uTime * 0.6 + ibase.x + wpos.y * 0.4);`,final:j(`0.85`,`diffuseColor.rgb * vec3(1.05, 1.0, 0.85)`,1.6)}),t.filter((e,t)=>t%2===r).map(e=>({pos:new L(e.x,e.y+e.size*.06,e.z),quat:P(new L(n.gauss()*.15,1,n.gauss()*.15).normalize(),e.spin),scale:new L(e.size*.52,e.size*.36,e.size*.48),color:R(1,1,1).multiplyScalar(n.range(.85,1.1))})))},cyst(e,t){let{rng:n}=e;V(e,ua(),{roughness:.28},M(ci(ci(ui(e.noise,{scale:.8,bump:.25,dark:`0.75, 0.68, 0.6`,light:`1.15, 1.1, 1.0`}),si(e.pipeline)),{final:`float face = abs(dot(normal, normalize(vViewPosition))), body = smoothstep(0.8, 0.74, length(vO));
        // The cell inside: a dark ball in the middle of the clear coat.
        float core = body * smoothstep(0.55, 0.85, face);
        vec3 wall = outgoingLight * (0.7 + 0.9 * pow(1.0 - face, 1.5));
        outgoingLight = mix(wall + through(-normal.xy * 0.05, 1.5) * diffuseColor.rgb * 0.95, outgoingLight * vec3(0.5, 0.6, 0.3), core * 0.7);
        ${j(`0.7`,`diffuseColor.rgb * vec3(1.2, 1.0, 0.6)`,1.6)}`})),t.map(e=>({pos:H(e),quat:P(z(n),n.range(0,6)),scale:B(e.r*1.28),color:R(.78,.52,.18).lerp(R(.5,.56,.2),n.next()*.7)})),{glass:!0})}};async function na(e){let t=new Map;for(let n of e.layout.rocks)ta[n.kind]&&t.set(n.kind,[...t.get(n.kind)??[],n]);for(let[n,r]of t)ta[n]({...e,rng:new D(r[0].variant*31+r.length)},r),await f()}function ra(){let e=new r(1,0).getAttribute(`position`),t=[],n=(e,n,r)=>t.push(...e.toArray(),...n.toArray(),...r.toArray());for(let t=0;t<e.count;t+=3){let r=[0,1,2].map(n=>new L().fromBufferAttribute(e,t+n)),i=r[0].clone().add(r[1]).add(r[2]).divideScalar(3),a=i.clone().normalize();for(let[e,t]of[[.8,.028],[.56,.026],[.3,.024]]){let o=r.map(t=>t.clone().sub(i).multiplyScalar(e).add(i).addScaledVector(a,r[0].clone().sub(i).dot(a))),s=o.map(e=>e.clone().addScaledVector(a,t));for(let e=0;e<3;e++){let t=(e+1)%3;n(r[e],r[t],o[t]),n(r[e],o[t],o[e]),n(o[e],o[t],s[t]),n(o[e],s[t],s[e])}r=s}n(r[0],r[1],r[2])}let i=new C;return i.setAttribute(`position`,new ne(t,3)),i.computeVertexNormals(),i}function ia(e,n,r,i,a=1){let o=new g(e),s=o.getLength(),c=new t(o,r,n,i,!1),l=c.getAttribute(`position`),u=new Float32Array(l.count),d=new L,f=new L;for(let e=0;e<=r;e++){let t=e/r,c=Math.min(t,1-t)*s,p=c<n?Math.sqrt(Math.max(.02,1-(1-c/n)**2)):1;o.getPointAt(t,d);for(let n=0;n<=i;n++){let r=e*(i+1)+n;f.fromBufferAttribute(l,r).sub(d).multiplyScalar(p).add(d),l.setXYZ(r,f.x,f.y,f.z),u[r]=t*s*a}}return c.setAttribute(`aH`,new S(u,1)),c}function aa(e,t,n){let r=z(e);r.y*=.35,r.normalize();let i=new L(e.gauss(),e.gauss(),e.gauss()).cross(r).normalize(),a=new L().crossVectors(r,i),o=[],s=e.range(0,6.28),c=e.range(1.6,3.4),l=e.range(0,6),u=e.range(-.35,.35);for(let e=0;e<=12;e++){let n=s+c*e/12,d=u+.12*Math.sin(e*.9+l),f=1+.1*ai(Math.abs(e-6)-4,0,2);o.push(new L().addScaledVector(i,Math.cos(n)).addScaledVector(a,Math.sin(n)).addScaledVector(r,d).normalize().multiplyScalar(t*f))}return ia(o,n,60,6)}function oa(e){let t=[];for(let n=0;n<42;n++){let r=n*2.4,i=.3*Math.sqrt((n+.5)/42),a=e.range(.55,1)*(1.05-i*.9),o=e.range(.7,2.1),s=e.range(0,.09),c=[];for(let t=0;t<=9;t++){let l=t/9,u=i*(1-l)**1.25+.012+s*Math.max(0,l-.75)*4,d=r+o*l+.35*Math.sin(l*5+n);c.push(new L(Math.cos(d)*u+e.gauss()*.006,l*a-.03,Math.sin(d)*u+e.gauss()*.006))}t.push(ia(c,e.range(.009,.0145),46,6,31))}let n=cn(t);for(let e of t)e.dispose();return n}function sa(){let e=[[.001,0],[.1,.008],[.2,.05],[.275,.14],[.315,.27],[.32,.4],[.29,.54],[.235,.67],[.18,.78],[.15,.86],[.148,.92],[.17,.975],[.192,.995]],t=[...e].reverse().map(([e,t])=>[Math.max(.001,e-.024),t<.05?t+.026:t]),n=new g([...e,[.186,1.006],...t].map(([e,t])=>new L(e,t,0)),!1,`catmullrom`,.35);return new w(n.getPoints(110).map(e=>new x(Math.max(0,e.x),e.y)),72)}function ca(e){let t=[],n=Array.from({length:36},(t,n)=>{let r=n/36*6.2832;return .87/Math.cos((r+.52)%1.0472-.5236)*(1+.05*Math.sin(r*2+1)+.035*e.gauss())}),r=0,i=0,a=[];for(let t=0;t<13;t++){let o=[],s=-.11+.22*t/13,c=s+.22/13*e.range(.7,.97),l=1-.13*Math.abs(e.gauss())*(t/13)-.05*e.next();r+=e.gauss()*.012,i+=e.gauss()*.012;let u=e.next()<.4?e.int(36):-99,d=n.map((e,t)=>{let n=t/36*6.2832,a=Math.min(Math.abs(t-u),36-Math.abs(t-u)),o=e*l*(a<5?.72+.055*a:1);return[Math.cos(n)*o+r,Math.sin(n)*o+i]}),f=(e,t)=>[r+(e-r)*.6,i+(t-i)*.6];for(let e=0;e<36;e++){let[n,a]=d[e],[l,u]=d[(e+1)%36],[p,m]=f(n,a),[h,g]=f(l,u);t===12?o.push(r,c,i,l,c,u,n,c,a):o.push(p,c,m,h,c,g,n,c,a,h,c,g,l,c,u,n,c,a),t?o.push(p,s,m,n,s,a,h,s,g,h,s,g,n,s,a,l,s,u):o.push(r,s,i,n,s,a,l,s,u),o.push(n,s,a,n,c,a,l,c,u,n,s,a,l,c,u,l,s,u)}a.push(o)}for(let e of a.reverse())t.push(...e);let o=new C;return o.setAttribute(`position`,new ne(t,3)),o.computeVertexNormals(),o}function la(e){let n=[],r=[R(.6,.53,.39),R(.46,.36,.22),R(.33,.38,.15),R(.74,.71,.6)],i=(e,t)=>{let n=e.getAttribute(`position`).count,r=new Float32Array(n*3);for(let e=0;e<n;e++)t.toArray(r,e*3);return e.setAttribute(`color`,new S(r,3)),e},a=Array.from({length:16},()=>z(e).multiplyScalar(.72*Math.cbrt(e.next())));for(let t=0;t<620;t++){let o=a[t%a.length].clone().addScaledVector(z(e),.34*e.next()**.7),s=.014+.062*e.next()**3,c=di(new ue(1,s>.04?2:1)),l=c.getAttribute(`position`),u=new L,d=e.range(0,9);for(let e=0;e<l.count;e++)u.fromBufferAttribute(l,e),u.multiplyScalar(1+.16*Math.sin(u.x*4+d)*Math.sin(u.y*5+d*2)+.12*Math.sin(u.z*7+d)),l.setXYZ(e,u.x,u.y,u.z);c.applyMatrix4(new A().compose(o,P(z(e),0),new L(s*e.range(.8,1.7),s*e.range(.6,1),s))),n.push(i(c,r[Math.floor(e.next()**1.4*4)].clone().multiplyScalar(e.range(.75,1.15))))}for(let r=0;r<90;r++){let r=a[e.int(a.length)].clone().addScaledVector(z(e),.2),o=a[e.int(a.length)].clone().addScaledVector(z(e),e.range(.2,.7)),s=r.clone().lerp(o,.5).addScaledVector(z(e),.2);n.push(i(di(new t(new g([r,s,o]),12,e.range(.0025,.007),4)),R(.8,.78,.66)))}let o=cn(n);for(let e of n)e.dispose();let s=o.getAttribute(`position`),c=o.getAttribute(`color`);for(let e=0;e<s.count;e++){let t=.22+.78*Math.min(1,Math.max(0,(Math.hypot(s.getX(e),s.getY(e),s.getZ(e))-.25)/.7))**1.3;c.setXYZ(e,c.getX(e)*t,c.getY(e)*t,c.getZ(e)*t)}let l=er(o,1e-4);return o.dispose(),l.computeVertexNormals(),l}function ua(){let e=[di(new ue(.74,9))],t=new O,n=[[.115,-.04],[.075,.03],[.046,.1],[.032,.2],[.022,.3],[.012,.37],[5e-4,.39]].map(([e,t])=>new x(e,t));for(let r=0;r<46;r++){let i=1-2*(r+.5)/46,a=Math.sqrt(1-i*i),o=r*2.39996,s=new L(Math.cos(o)*a,i,Math.sin(o)*a);e.push(di(new w(n,9)).applyMatrix4(new A().compose(s.clone().multiplyScalar(.72),t.setFromUnitVectors(ii,s),new L(1,.85+.3*(r*.37%1),1))))}let r=cn(e);for(let t of e)t.dispose();return r}function da(e){let t=[],n=e.range(-.1,.1),r=e.range(-.1,.1),i=(e,t,i)=>{let a=e*19+t*Math.PI,o=.05*(1-.45*e),s=n*Math.sin(e*3.1),c=r*Math.sin(e*2.6+1);return[s+Math.cos(a)*o+-Math.sin(a)*i,e,c+Math.sin(a)*o+Math.cos(a)*i]};for(let e of[0,1])for(let n=0;n<60;n++){let r=.045*(1-n/60*.5),a=n/60,o=(n+1)/60,[s,c,l,u]=[i(a,e,-r),i(a,e,r),i(o,e,-r),i(o,e,r)];t.push(...s,...c,...l,...c,...u,...l)}let a=new C;a.setAttribute(`position`,new ne(t,3));let o=er(a,1e-5);return o.computeVertexNormals(),o}var eo=class{uniforms={uKeyDir:{value:new s(.4,.8,-.45).normalize()},uSunDir:{value:new s(.4,.8,-.45).normalize()},uKeyColor:{value:new E(1,1,1)},uSkyColor:{value:new E(.1,.2,.3)},uGroundColor:{value:new E(.02,.03,.05)},uGlowColor:{value:new E(0,0,0)},uGlowDir:{value:new s(0,-1,0)},uTime:{value:0},tNoise:{value:en()},uPixel:{value:.0014}};invProj={value:new A};camWorld={value:new A};haze={value:.02};plumes=Array.from({length:10},()=>new p(0,0,1,0));plumeColor={value:new E(1,.6,.3)};plumeSway=Array.from({length:10},()=>new x);plumeTime={value:0};background;medium;constructor(e){this.background=it(rr,{...this.uniforms,uInvProj:this.invProj,uCamWorld:this.camWorld},{FAR_DEPTH:400 .toFixed(1)}),this.medium=it(ir,{...this.uniforms,tScene:{value:null},uInvProj:this.invProj,uCamWorld:this.camWorld,uHaze:this.haze,uPlumes:{value:this.plumes},uPlumeColor:this.plumeColor,uPlumeB:{value:this.plumeSway},uPlumeTime:this.plumeTime},{PLUMES:10}),this.set(e)}set(e){let t=this.uniforms;t.uSunDir.value.set(...e.keyDir).normalize(),t.uKeyDir.value.copy(t.uSunDir.value),t.uKeyColor.value.copy(e.key),t.uSkyColor.value.copy(e.sky),t.uGroundColor.value.copy(e.ground),t.uGlowColor.value.copy(e.glow),t.uGlowDir.value.set(...e.glowDir).normalize(),this.haze.value=e.haze}update(e,t){this.uniforms.uTime.value=t;let n=e.matrixWorld.elements;this.uniforms.uKeyDir.value.set(-n[8]*.74+n[0]*.42,.62-n[9]*.3,-n[10]*.74+n[2]*.42).normalize(),this.invProj.value.copy(e.projectionMatrixInverse),this.camWorld.value.copy(e.matrixWorld)}environment(e){let t=new a,n=new v(new _(10,48,24),new u({side:1,uniforms:this.uniforms,vertexShader:`varying vec3 vD; void main() { vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec3 vD; ${nr} void main() { gl_FragColor = vec4(microEnv(normalize(vD)), 1.0); }`}));t.add(n);let r=new d(e),i=r.fromScene(t,.02);return r.dispose(),n.geometry.dispose(),n.material.dispose(),i.texture}dispose(){this.background.dispose(),this.medium.dispose()}},to=new E(.16,.3,.55),no=class{pipeline;scene;field;o;world;key=new ee(0xffffff,1);fill;look;dust;disposables=[];constructor(e,t,n,r){this.pipeline=e,this.scene=t,this.field=n,this.o=r,this.world=new eo({...r,glowDir:r.glowDir??[0,-1,0]}),t.environment=this.world.environment(e.renderer),t.environmentIntensity=r.ambient??1;let{key:i}=this;i.castShadow=!0,i.shadow.mapSize.setScalar(e.quality.shadowSize);let a=r.shadowBox??44;Object.assign(i.shadow.camera,{left:-a,right:a,top:a,bottom:-a,near:1,far:240}),i.shadow.bias=-6e-4,i.shadow.normalBias=.12,i.layers.enableAll(),this.fill=new re(0,0xffffff,.6),this.fill.groundColor.copy(r.bounce),this.fill.layers.enableAll(),t.add(i,i.target,this.fill),this.dust=r.dust.map(t=>new sn(e,{...t,sun:this.world.uniforms.uSunDir.value}));for(let e of this.dust)t.add(e.mesh);this.look=Object.assign(m(),{aperture:.013,maxBlur:.02,bloom:.1},r.look),this.daylight(1)}daylight(e){let{o:t,world:n}=this,r=n.uniforms,i=1-e,a=(t,n,r)=>t.setRGB(n.r*(e+i*r*to.r),n.g*(e+i*r*to.g),n.b*(e+i*r*to.b));a(r.uKeyColor.value,t.key,.42),a(r.uSkyColor.value,t.sky,.6),a(r.uGroundColor.value,t.ground,.8),this.key.color.copy(r.uKeyColor.value),this.key.intensity=t.lamp*Math.PI,this.scene.environmentIntensity=(t.ambient??1)*(.12+.88*e),this.fill.intensity=.1+.5*e}own(...e){this.disposables.push(...e)}finish(e={}){let{world:t,key:n,look:r,dust:a,field:{size:o}}=this;this.scene.traverse(e=>{e instanceof v&&e.layers.mask===1&&e.layers.set(i.opaque)});let s=new ro(t);return{world:t,lamp:s,look:r,background:t.background,medium:t.medium,update(e,i,l,u){t.update(e,l),c.uTile.value=o,c.uTime.value=l,c.uEye.value.copy(i),n.target.position.copy(i),n.position.copy(i).addScaledVector(t.uniforms.uSunDir.value,95),n.target.updateMatrixWorld(),n.updateMatrixWorld();for(let t of a)t.update(e,u,r);s.update()},dispose:()=>{t.dispose();for(let e of[...a,...this.disposables])e.dispose()},...e}}get quality(){return this.pipeline.quality}},ro=class{world;dir;key=new E;fill=new E;loss=new s;veil=new E;constructor(e){this.world=e,this.dir=e.uniforms.uSunDir.value}update(){let{uKeyColor:e,uSkyColor:t,uGroundColor:n}=this.world.uniforms;this.key.copy(e.value).multiplyScalar(.42),this.fill.copy(t.value).add(n.value).multiplyScalar(.5),this.veil.copy(this.fill).multiplyScalar(.42),this.loss.setScalar(this.world.haze.value)}};function io(t,n,r){let i=new e(190,64);i.rotateX(Math.PI/2);let a=new u({uniforms:{...t.world.uniforms,...c,uY:{value:n},uTintC:{value:r}},side:0,vertexShader:`uniform vec3 uEye; uniform float uY; varying vec3 vW; varying float vZ;
      void main() { vW = vec3(position.x + uEye.x, uY, position.z + uEye.z); vec4 mv = viewMatrix * vec4(vW, 1.0); vZ = -mv.z; gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform highp sampler3D tNoise; uniform float uTime; uniform vec3 uKeyColor, uSkyColor, uSunDir, uTintC; varying vec3 vW; varying float vZ;
      void main() {
        vec3 v = normalize(vW - cameraPosition);
        vec2 p = vW.xz * 0.009;
        vec2 n = (texture(tNoise, vec3(p, uTime * 0.02)).rg - 0.5) * 1.3 + (texture(tNoise, vec3(p * 3.1, 0.4 + uTime * 0.045)).rg - 0.5) * 0.7;
        vec3 nn = normalize(vec3(n.x, 1.0, n.y));
        float up = abs(dot(v, nn));
        vec3 t = refract(v, -nn, 1.333);
        float win = smoothstep(0.62, 0.74, up);
        vec3 below = mix(uSkyColor * 0.25, uSkyColor * 0.7, up);
        vec3 above = uSkyColor * 2.1 + uKeyColor * (0.25 + 3.5 * pow(max(dot(normalize(t + 1e-4), uSunDir), 0.0), 40.0));
        gl_FragColor = vec4(mix(below, above, win) * uTintC, vZ);
      }`}),o=new v(i,a);return o.frustumCulled=!1,t.own({dispose:()=>{i.dispose(),a.dispose()}}),o}function ao(e,n,r,i,a,o){let c=[],l=0,u=-r*.4,d=new s(-n/2,u,0);for(let t=0;t<9;t++){c.push(d.clone()),l+=e.gauss()*.42;let a=t>5?i*(t-5)*.4:e.gauss()*.12;u+=n/9*a,d.add(new s(Math.cos(l),0,Math.sin(l)).multiplyScalar(n/9)),d.y=Math.max(-r,u)}let f=new g(c),p=new t(f,a,r,o,!1),m=p.getAttribute(`position`),h=new Float32Array(m.count),_=new s,v=new s;for(let e=0;e<=a;e++){let t=e/a,i=Math.min(t,1-t)*n,s=i<r?Math.sqrt(Math.max(.02,1-(1-i/r)**2)):1;f.getPointAt(t,_);for(let r=0;r<=o;r++){let i=e*(o+1)+r;v.fromBufferAttribute(m,i).sub(_).multiplyScalar(s).add(_),m.setXYZ(i,v.x,v.y,v.z),h[i]=t*n}}return p.setAttribute(`aH`,new S(h,1)),p.userData.path=f.getPoints(14),p}async function oo(e,t,n){let{field:r}=n,i=new D(202),a=new no(e,t,r,{keyDir:[.36,.86,-.36],key:new E(1.55,1.5,1.1).multiplyScalar(2.1),sky:new E(.2,.46,.36),ground:new E(.035,.05,.022),glow:new E(.35,.2,.04),haze:.0145,lamp:1.5,ambient:1.1,bounce:new E(.25,.36,.1),dust:[{count:1100,range:34,size:[.012,.1],colorA:new E(.85,1,.7),colorB:new E(1,.9,.6),drift:new s(.2,.08,.05),swirl:.7,brightness:1.2,haze:.02},{count:420,range:38,size:[.03,.16],colorA:new E(1,.34,.08),colorB:new E(.8,.22,.05),drift:new s(.1,-.35,.05),swirl:.6,brightness:.9,haze:.02}]}),c=await o(`coral_ground_02`),l=await dt.create({field:r,color:c.color,detail:c.detail,repeat:34,tint:new E(.3,.42,.15),desaturate:.72,relief:.8,roughness:[.32,.8],hooks:{uniforms:{tNoise3:a.world.uniforms.tNoise},fragmentPars:`uniform highp sampler3D tNoise3;`,albedo:`
        // Green on the sunlit crests, purple sulfur bacteria below them, black iron sulfide in the hollows.
        float lay = vWPos.y + (gCol.a - 0.5) * 5.0 + (texture(tNoise3, vWPos * 0.016).r - 0.5) * 16.0;
        vec3 green = diffuseColor.rgb;
        vec3 brown = green * vec3(1.9, 1.05, 0.5);
        vec3 purple = green * vec3(1.9, 0.5, 1.15);
        vec3 black = vec3(0.012, 0.012, 0.01);
        diffuseColor.rgb = mix(green, brown, smoothstep(9.0, 22.0, lay) * 0.8);
        diffuseColor.rgb = mix(purple, diffuseColor.rgb, smoothstep(-7.0, 1.0, lay));
        diffuseColor.rgb = mix(black, diffuseColor.rgb, smoothstep(-13.0, -6.0, lay));
        // Fine felt of threads, fading out before it can shimmer.
        vec2 fu = vWPos.xz * 0.62 + 2.4 * texture(tNoise3, vWPos * 0.03).rg;
        float fw = max(length(dFdx(fu)), length(dFdy(fu)));
        float felt = abs(sin(fu.x * 2.1 + sin(fu.y * 0.7) * 2.0)) * abs(sin(fu.y * 1.9 + sin(fu.x * 0.8) * 2.0));
        diffuseColor.rgb *= mix(0.62 + 0.75 * felt, 0.92, smoothstep(0.15, 0.7, fw));`,final:j(`0.35 * gOpen`,`diffuseColor.rgb * vec3(1.0, 1.35, 0.6)`,2.2)}});t.add(l.mesh),a.own(l);let u=new s,d=new s(0,1,0),p=r.size/2,m=new s,h=(e,t,a,o,c)=>{let l=[],f=e.userData.path;for(let e=0;e<t;e++)for(let e=0;e<12;e++){let e=i.range(-p,p),t=i.range(-p,p);r.normal(e,t,u),u.lerp(d,.35).normalize();let h=i.range(...a),g=new O().setFromUnitVectors(d,u).multiply(new O().setFromAxisAngle(d,i.range(0,6.28)));if(!ea(n,e,t)||f.some(r=>ce(n,e+m.copy(r).multiplyScalar(h).applyQuaternion(g).x,t+m.z,2.4)))continue;let _=r.height(e,t);l.push({pos:new s(e,_-o*h,t),quat:g,scale:new s(h,h,h),color:c(_)});break}return l},g=e=>{let t=i.next();return(e<-5?new E(.17,.06,.09):t<.58?new E(.035,.12,.05):t<.84?new E(.1,.13,.025):new E(.19,.11,.035)).multiplyScalar(i.range(.6,1.3))},v=async(e,n,r)=>{let i={...n,cut:!0},o=F(new y({roughness:.25,metalness:0}),i),s=N(e,o,r,{hooks:i});t.add(s),a.own({dispose:()=>{e.dispose(),o.dispose(),s.dispose()}}),await f()},b=oi(1.5,.75),x=oi(.9,.6),S=async(e,t,n,r,i)=>v(e,t,h(e,n,r,i,g));for(let e=0;e<5;e++)await S(ao(i,i.range(40,66),i.range(.9,1.5),.1*e,90,10),b,40,[.75,1.25],-.35);for(let e=0;e<4;e++)await S(ao(i,i.range(20,34),i.range(.3,.5),.3,40,6),x,190,[.7,1.4],-.2);let C=new _(1,28,20),w={value:1},ee=M({uniforms:{uDay:w},vertexPars:`uniform float uDay; varying float vRim;`,vertexWorld:`float grow = smoothstep(fract(ibase.x * 7.31) * 0.8, 1.0, uDay); wpos = ibase - vec3(uTile * floor((ibase.x - uEye.x) / uTile + 0.5), 0.0, uTile * floor((ibase.z - uEye.z) / uTile + 0.5)) + (wpos - (ibase - vec3(uTile * floor((ibase.x - uEye.x) / uTile + 0.5), 0.0, uTile * floor((ibase.z - uEye.z) / uTile + 0.5)))) * max(grow, 0.001);`,fragmentPars:`varying float vRim;`,final:`float f = 1.0 - abs(dot(normal, normalize(vViewPosition)));
      outgoingLight = outgoingLight * (0.25 + 1.3 * smoothstep(0.35, 0.8, f)) + vec3(0.02, 0.035, 0.03);`}),T=[];for(let e=0;e<130;e++){let e=i.range(-p,p),t=i.range(-p,p),a=r.height(e,t);if(a<0||ce(n,e,t,2))continue;let o=i.range(.5,1)**2*3.4;T.push({pos:new s(e,a+o*.85,t),quat:new O,scale:new s(o,o,o)})}let te=F(new y({color:0xffffff,roughness:.03,metalness:1}),ee);return t.add(N(C,te,T,{cast:!1,receive:!1})),a.own(C,te),await f(),await na({pipeline:e,scene:t,layout:n,noise:a.world.uniforms.tNoise,own:e=>a.own(e)}),t.add(io(a,78,new E(1,1,.85))),a.finish({clock(e){let t=Math.max(0,e.sun);a.daylight(t**.7),w.value=t}})}async function so(e,t,n){let{field:r}=n,a=new D(303),c=new no(e,t,r,{keyDir:[.34,.84,-.42],key:new E(1.5,1.32,1.02).multiplyScalar(2.7),sky:new E(.2,.44,.5),ground:new E(.035,.028,.018),glow:new E(.5,.33,.14),haze:.0082,lamp:1.9,ambient:.62,bounce:new E(.7,.5,.28),dust:[{count:1200,range:36,size:[.012,.12],colorA:new E(1,.95,.8),colorB:new E(.75,.95,.8),drift:new s(.1,.04,.05),swirl:.9,brightness:1.3,haze:.02}]}),l=await o(`moon_macro_01`),u=await o(`coral_ground_02`),d=await dt.create({field:r,color:l.color,detail:l.detail,repeat:38,tint:new E(1.15,.8,.48),desaturate:.35,relief:1.3,roughness:[.3,.9],hooks:{albedo:`
        // Biofilm fills the gaps between the grains.
        float gap = smoothstep(0.75, 0.3, gOpen + (gCol.a - 0.5) * 0.4);
        diffuseColor.rgb = mix(diffuseColor.rgb * vec3(0.5, 0.52, 0.46), vec3(0.05, 0.05, 0.02), gap * 0.85);
        float patchy = smoothstep(0.45, 0.8, vnoise(vWPos.xz * 0.045));
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.55, 0.8, 0.35), patchy * 0.7);`,surface:`roughnessFactor = mix(roughnessFactor, 0.25, smoothstep(0.7, 0.3, gOpen));`,final:j(`0.3 * gOpen`,`diffuseColor.rgb`,2.4)}});t.add(d.mesh),c.own(d);let p=n.rocks.filter(e=>e.kind===`grain`),m=r.size/2,h=new E(.95,.93,.88),g=new E(.92,.66,.4),_=e=>e<15?h.clone().lerp(g,e<9?e*.03:(e-8)*.14):e<16?new E(.52,.22,.2):e<17?new E(.07,.07,.08):e<18?new E(.34,.4,.3):new E(.86,.68,.6),v=()=>new O().setFromEuler(new et(a.range(0,6.28),a.range(0,6.28),a.range(0,6.28))),b=e.quality.shadowSize>=2048?22:14,x=[];for(let e=0;e<5;e++){x.push({geo:ri(a,b),glassy:!0,items:p.filter((t,n)=>n%5===e).map(e=>({pos:new s(e.x,e.y+e.r*.5,e.z),quat:v(),scale:new s(e.r,e.r,e.r).multiplyScalar(1.04),color:_(e.variant%20)}))});let t=[];for(let e=0;e<150;e++){let e=a.range(-m,m),i=a.range(-m,m),o=2.2+6.5*a.next()**1.7;ea(n,e,i)&&t.push({pos:new s(e,r.height(e,i)-o*a.range(.05,.5),i),quat:v(),scale:new s(o,o,o),color:_(a.int(20)).multiplyScalar(a.range(.7,1.05))})}x.push({geo:ri(a,7),items:t,glassy:!1}),await f()}for(let[e,t,r]of[[`garnet`,ti,1.12],[`zircon`,ni,1.25]]){let i=n.rocks.filter(t=>t.kind===e).map(t=>{let n=a.next();return{pos:new s(t.x,t.y+t.r*.5,t.z),quat:v(),scale:new s(t.r,t.r,t.r).multiplyScalar(r),color:e===`garnet`?new E(.4+.2*n,.12+.2*n,.17+.2*n):new E(.95,.76+.12*n,.55+.25*n)}});i.length&&x.push({geo:ri(a,b,t),items:i,glassy:!0,gem:!0})}for(let{geo:n,items:r,glassy:a,gem:o}of x){let s=M({cut:!0,uniforms:{tDet:{value:l.detail},tCol:{value:l.color},tFilm:{value:u.color},tBackdrop:e.backdrop,uResolution:e.resolution,tNoise3:c.world.uniforms.tNoise},vertexPars:`varying vec3 vO, vOn${o?`, vIn`:``};`,vertexLocal:`vO = position * 2.0; vOn = normal;`,vertexWorld:o?`vIn = wpos - ibase; vIn.xz -= uTile * floor(vIn.xz / uTile + 0.5);`:``,fragmentPars:`varying vec3 vO, vOn${o?`, vIn`:``}; uniform sampler2D tDet, tCol, tFilm, tBackdrop; uniform vec2 uResolution; uniform highp sampler3D tNoise3;
        vec4 gd; float gFilm;
        vec4 tri(sampler2D t, vec3 p, vec3 w) { return texture2D(t, p.zy) * w.x + texture2D(t, p.xz) * w.y + texture2D(t, p.xy) * w.z; }`,albedo:`
        vec3 tw = pow(abs(normalize(vOn)), vec3(5.0)); tw /= tw.x + tw.y + tw.z;
        gd = tri(tDet, vO * 0.42, tw);
        vec4 gc = tri(tCol, vO * 0.42, tw);
        float cloud = texture(tNoise3, vO * 0.32).r;
        // Bacteria and algae settle where the surface is pitted.
        gFilm = smoothstep(0.5, 0.72, texture(tNoise3, vO * 0.21 + 0.3).g + (0.5 - gd.w) * 0.5) * 0.85;
        vec3 fl = tri(tFilm, vO * 0.6, tw).rgb;
        ${o?`vec3 gemK = diffuseColor.rgb; gFilm *= 0.35;`:``}
        diffuseColor.rgb *= (0.42 + 0.35 * gc.r) * (0.75 + 0.5 * cloud);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.16, 0.2, 0.05) * (0.4 + 1.6 * fl.g), gFilm);`,surface:`roughnessFactor = mix(${o?`0.06 + 0.22 * gd.z`:`0.12 + 0.5 * gd.z`}, 0.6, gFilm);`,normal:`normal = normalize(normal + (gd.x - 0.5) * ${o?`0.3`:`1.5`} * normalize(dFdx(vViewPosition) + 1e-6) + (gd.y - 0.5) * ${o?`0.3`:`1.5`} * normalize(dFdy(vViewPosition) + 1e-6));`,occlusion:`(0.55 + 0.45 * gd.w)`,final:`
        // Quartz is glass with a scratched skin: part of what you see is the light behind it.
        vec2 suv = gl_FragCoord.xy / uResolution;
        float face = abs(dot(normal, normalize(vViewPosition)));
        vec3 behind = textureLod(tBackdrop, clamp(suv - normal.xy * ${o?`0.2`:`0.16`} * vec2(uResolution.y / uResolution.x, 1.0), 0.003, 0.997), ${o?`1.4 + 1.6`:`3.2 + 1.5`} * gd.z).rgb;
        float clearK = ${a?`1.0`:`0.0`} * (1.0 - gFilm) * smoothstep(0.05, 0.5, max(diffuseColor.r, diffuseColor.b)) * (0.25 + 0.4 * face);
        outgoingLight = mix(outgoingLight, behind * (0.35 + diffuseColor.rgb * 1.5) + outgoingLight * 0.4, clearK);
        ${o?`
        // Light that has crossed a gem has lost every colour but one, and the more of it the longer the way: pale at the rim, deep in the middle.
        float way = clamp(2.0 * dot(vIn, normalize(cameraPosition - vWPos)), 5.0, 44.0);
        // Facets on the far side throw it back, so the inside is broken into bright and dark patches.
        vec3 far = reflect(normalize(vViewPosition), normal);
        float glint = smoothstep(0.38, 0.8, texture(tNoise3, vO * 0.3 + far * 0.55).g) * (0.35 + 0.65 * smoothstep(0.3, 0.7, texture(tNoise3, vO * 0.9 + far * 0.8).r));
        vec3 body = pow(max(gemK, vec3(0.004)), vec3(way / 17.0));
        vec3 shine = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
        outgoingLight = mix(behind * body * (0.6 + 1.1 * glint) + shine * 1.3 + (outgoingLight - shine) * body * (0.4 + 0.7 * glint), outgoingLight, gFilm);`:j(`0.75 * (1.0 - 0.5 * gFilm)`,`diffuseColor.rgb * vec3(1.1, 0.95, 0.75)`,1.4)}`}),d=F(new y({roughness:.4,metalness:0}),s),p=N(n,d,r,{hooks:s});a&&p.layers.set(i.translucent),t.add(p),c.own({dispose:()=>{n.dispose(),d.dispose(),p.dispose()}}),await f()}return await na({pipeline:e,scene:t,layout:n,noise:c.world.uniforms.tNoise,own:e=>c.own(e)}),t.add(io(c,co,new E(1,1,1))),c.finish({clock:e=>c.daylight(Math.max(0,e.sun)**.7)})}var co=74;async function lo(e,t,n){let r=n.field,a=new D(77),l=new eo({keyDir:[.42,.7,-.58],key:new E(1.5,1.4,1.22).multiplyScalar(2.2),sky:new E(.07,.2,.27),ground:new E(.05,.035,.03),glow:new E(1.6,.62,.2),glowDir:[-.55,-.62,-.35],haze:.017});l.plumeColor.value.set(1,.52,.2),t.environment=l.environment(e.renderer),t.environmentIntensity=.9;let u=new ee(0xffffff,1);u.color.setRGB(1.5,1.4,1.22),u.intensity=1.7*Math.PI,u.castShadow=!0,u.shadow.mapSize.setScalar(e.quality.shadowSize),Object.assign(u.shadow.camera,{left:-42,right:42,top:42,bottom:-42,near:1,far:220}),u.shadow.bias=-6e-4,u.shadow.normalBias=.12,u.layers.enableAll();let d=new re(0,0xff8a45,.5);d.layers.enableAll(),t.add(u,u.target,d);let p=await o(`coral_mud_01`),h=await dt.create({field:r,color:p.color,detail:p.detail,repeat:26,tint:new E(.46,.43,.4),desaturate:.55,relief:1.15,roughness:[.35,.95],hooks:{albedo:`
        // Iron sulfide stains the hollows black, carbonate whitens the domes.
        float sul = smoothstep(0.62, 0.28, gOpen + (gCol.a - 0.5) * 0.7);
        diffuseColor.rgb = mix(diffuseColor.rgb * 1.25, vec3(0.018, 0.016, 0.017), sul * 0.92);
        float rust = smoothstep(0.5, 0.75, vnoise(vWPos.xz * 0.06)) * (1.0 - sul);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.35, 0.72, 0.34), rust * 0.6);`,surface:`float wet = smoothstep(0.62, 0.28, gOpen + (gCol.a - 0.5) * 0.7); roughnessFactor = mix(roughnessFactor, 0.3, wet * 0.8); metalnessFactor = wet * 0.55;`}});t.add(h.mesh);let g=new s,_=(e,t,n)=>(r.normal(e,t,g),new s(e,r.height(e,t)-n,t)),b=r.size/2,x=()=>{let e=a.range(-b,b),t=a.range(-b,b);return ea(n,e,t,1.1)?[e,t]:x()};await f();let S=[];for(let e=0;e<105;e++){let[e,t]=x(),n=a.next()<.22?2.1:1,i=12+a.int(24);r.normal(e,t,g);let o=g.clone(),c=a.next();for(let r=0;r<i;r++){let r=a.range(0,6.283),i=Math.sqrt(a.next())*2.2*n,l=_(e+Math.cos(r)*i,t+Math.sin(r)*i,.3),u=new s(Math.cos(r)*i*.42,1,Math.sin(r)*i*.42).add(new s(a.gauss(),a.gauss()*.4,a.gauss()).multiplyScalar(.2)).normalize().lerp(o,.45).normalize(),d=a.range(3.2,10)*n*(1.15-i/(3.6*n)),f=a.range(.45,1.05)*Math.sqrt(n);S.push({pos:l,quat:P(u,a.range(0,6.28)),scale:new s(f,d,f*a.range(.6,1)),color:new E(.9,.84-c*.14,.76-c*.3).multiplyScalar(a.range(.75,1))})}}let C=lt(`0.3 + 0.7 * vH`,`diffuseColor.rgb * vec3(1.05, 0.95, 0.8)`);t.add(N(ct(6,.16,.72),F(new y({roughness:.2,metalness:0}),C),S,{hooks:C})),await f();let w=[];for(let e=0;e<62;e++){let[e,t]=x(),n=9+a.int(14);for(let r=0;r<n;r++){let n=_(e+a.gauss()*1.7,t+a.gauss()*1.7,-.5),r=new s(a.gauss(),a.gauss()*.35,a.gauss()).normalize(),i=a.range(1.1,3.1);w.push({pos:n,quat:P(r,a.range(0,6.28)),scale:new s(i,a.range(.12,.3),i),color:new E(.72,.86,.8).multiplyScalar(a.range(.7,1))})}}let T=new nt(1,1,1,6,1).toNonIndexed();T.computeVertexNormals();let te=T.getAttribute(`position`).count;T.setAttribute(`aH`,new ne(new Float32Array(te).fill(.6),1));let ie=lt(`0.75`,`diffuseColor.rgb * vec3(0.7, 1.0, 0.9)`);t.add(N(T,F(new y({roughness:.16,metalness:0}),ie),w,{hooks:ie})),await f();let ae=[];for(let e=0;e<34;e++){let[e,t]=x(),n=2+a.int(5);for(let r=0;r<n;r++){let n=a.range(.7,2.2),r=_(e+a.gauss()*3,t+a.gauss()*3,-n*.55);ae.push({pos:r,quat:P(new s(a.gauss(),a.gauss(),a.gauss()).normalize(),a.range(0,6)),scale:new s(n,n,n)})}}let oe=M({vertexPars:`attribute float aH; varying float vH;`,vertexLocal:`vH = aH;`,fragmentPars:`varying float vH;`,occlusion:`smoothstep(0.45, 1.05, vH)`});t.add(N(nn(110,()=>a.next()),F(new y({color:new E(.78,.6,.32),roughness:.28,metalness:.95}),oe),ae,{hooks:oe}));let O=[];await f(),await na({pipeline:e,scene:t,layout:n,noise:l.uniforms.tNoise,own:e=>O.push(e)});let se=new sn(e,{count:1500,range:34,size:[.012,.11],colorA:new E(1,.9,.75),colorB:new E(.7,.9,1),drift:new s(.12,.5,.05),swirl:.6,brightness:1.5,sun:l.uniforms.uSunDir.value,haze:.02});t.add(se.mesh);let k=m();k.aperture=.013,k.maxBlur=.02,k.bloom=.1,t.traverse(e=>{e instanceof v&&e!==se.mesh&&e.layers.mask===1&&e.layers.set(i.opaque)});let ce=new ro(l);return{world:l,lamp:ce,look:k,background:l.background,medium:l.medium,clock(e){l.plumeTime.value=e.t,n.plumes.forEach((t,n)=>{let i=t.x-r.size*Math.round((t.x-c.uEye.value.x)/r.size),a=t.z-r.size*Math.round((t.z-c.uEye.value.z)/r.size);l.plumes[n].set(i,a,t.width,.16*at(t,e)),l.plumeSway[n].set(r.height(t.x,t.z),t.phase)});let t=e.turn?.jets??[],i=n.plumes.length;for(let e=i;e<10;e++){let n=t[e-i],a=l.plumes[e];if(!n){a.w=0;continue}let o=n.x-r.size*Math.round((n.x-c.uEye.value.x)/r.size),s=n.z-r.size*Math.round((n.z-c.uEye.value.z)/r.size);a.set(o,s,n.r*.52,.12*ut(n)+1.15*rn(n)+.1*ot(n)),l.plumeSway[e].set(n.y,-1)}},update(e,t,n,i){l.update(e,n),c.uTile.value=r.size,c.uTime.value=n,c.uEye.value.copy(e.position),u.target.position.copy(t),u.position.copy(t).addScaledVector(l.uniforms.uSunDir.value,90),u.target.updateMatrixWorld(),u.updateMatrixWorld(),se.update(e,i,k),ce.update()},dispose(){l.dispose(),h.dispose(),se.dispose();for(let e of O)e.dispose()}}}var U=(e,t,n)=>e+(t-e)*n,uo=e=>e*e*(3-2*e),es=.38,W=.9,ts=(e,t)=>({c:U(e*.5,e*.4+1.02,t),h:U(e*.5,e*.4,t),r:U(1,W,t)});function ns(e){let t=new Map;for(let n of e)t.set(n.kind,(t.get(n.kind)??0)+1);return new Set([...t].filter(([,e])=>e===1).map(([e])=>e))}var rs=e=>e<0?-1:1;function is(e,t,n,r,i){let{c:a,h:o}=ts(t,r),c=ns(e),l=uo(r);for(let u of e){if(c.has(u.kind)){if(n<=0){i(u,1);continue}let e=u.radius>.6&&u.kind!==I.nucleus,c=U(t*.5*n,a,r);for(let t of[1,-1]){let r=t>0?1:uo(Math.min(1,n/.35));i({...u,pos:new s(u.pos.x*U(1,.7,l)+t*c,u.pos.y*U(1,.88,l),u.pos.z*U(1,.88,l)),radius:u.radius*r*U(1,e?W:.86,l),stretch:e?U(u.stretch,1+o/W,Math.max(n*.5,l)):u.stretch},t)}continue}let e=rs(u.pos.x),d=Math.abs(u.pos.x),f=U(d-t*.5,(2*d/(t+1)-1)*(o+.45),l);i(r>0?{...u,pos:new s(e*(a+f),u.pos.y*U(1,.84,l),u.pos.z*U(1,.84,l))}:u,e)}}function as(e,t,n,r,i){let a=rs(e.x),o=Math.abs(e.x)+r*Math.min(1,Math.abs(e.x)/Math.max(.3,n)),s=n+r;if(i<=0)return e.x=a*o,a;let c=ts(s,i),l=uo(i),u=U(o-s*.5,(2*o/(s+1)-1)*(c.h+c.r)*.98,l),d=Math.min(.999,Math.max(0,o-s)),f=Math.min(c.r,Math.max(0,Math.abs(u)-c.h)),p=Math.sqrt(1-d*d),m=Math.sqrt(Math.max(0,c.r*c.r-f*f)),h=Math.min(1.6,m/Math.max(.06,p)),g=Math.sign(u)*f/c.r-d;return t.x+=a*g,t.normalize(),e.set(a*(c.c+u),e.y*h,e.z*h),a}function os(e,t,n,r){let i=rs(e.x),a=t+n;return e.x+=i*(n*Math.min(1,Math.abs(e.x)/Math.max(.3,t))+ts(a,r).c-a*.5),i}var ss=e=>({...e,tint:e.tint.clone(),absorb:e.absorb.clone(),rim:e.rim.clone(),nucleoidColor:e.nucleoidColor.clone(),wallTint:e.wallTint.clone()});function cs(e,t,n){let r=e.form,i=r.halfAxis+es,{c:a}=ts(i,1),o=ss(r),s=e=>e.set((e.x-t*a)/W,e.y/W,e.z/W);Object.assign(o,{halfAxis:i*.4/W-n*es,taperFront:t>0?r.taperFront/W:0,taperRear:t<0?r.taperRear/W:0,wobble:r.wobble/W});let c={...e,form:o,organelles:[],hairs:[],others:[],at:e.at.clone(),scale:e.scale*W};is(e.organelles,i,1,1,(e,n)=>{n===t&&c.organelles.push({...e,pos:s(e.pos.clone()),radius:e.radius/W})});for(let n of e.hairs){let e=n.base.clone(),i=n.dir.clone();as(e,i,r.halfAxis,.38,1)===t&&c.hairs.push({...n,base:s(e),dir:i,length:n.length/W,radius:n.radius/W,amp:n.amp/W})}for(let n of e.others){let e=n.pos.clone();os(e,r.halfAxis,.38,1)===t&&c.others.push({...n,pos:e.setX(e.x-t*a)})}return c}var ls=e=>Math.ceil(e.others.length/2);function us(e,t,n,r,i){let a=new Set(e),o=[];for(let e of[.02,1/0])for(let s of e===1/0?o.splice(0):t){let t=null,c=e;for(let e of a){let i=n(e)===n(s)?r(e,s):1/0;i<c&&([t,c]=[e,i])}t&&a.delete(t),t||e===1/0?i(t,s):o.push(s)}for(let e of a)i(e,null)}var ds=class{to;now;steps=[];constructor(e,t,n,r){this.to=t;let{steps:i}=this,a=ss(e.form),o=this.now={...t,form:a,organelles:[],hairs:[],others:[],at:e.at.clone()},s=(e,t,n,r=!1)=>i.push(i=>{e.lerpVectors(t,n,i),r&&(e.lengthSq()>1e-4?e.normalize():e.copy(n))}),c=(e,t,n)=>i.push(r=>void e.lerpColors(t,n,r)),l=(e,t,n,r)=>i.push(i=>{for(let a of r)e[a]=U(t[a],n[a],i)}),u=e.form,d=t.form;l(a,u,d,Object.keys(d).filter(e=>typeof d[e]==`number`));for(let e of[`tint`,`absorb`,`rim`,`nucleoidColor`,`wallTint`])c(a[e],u[e],d[e]);l(o,e,t,[`pods`,`scale`,`spin`]),s(o.at,e.at,t.at),us(e.organelles.filter(e=>e.radius>.01),t.organelles,e=>e.kind,(e,t)=>e.pos.distanceTo(t.pos)+Math.abs(e.radius-t.radius),(e,t)=>{let n=e??{...t,radius:0},r=t??{...e,radius:0},i={...r,pos:n.pos.clone(),axis:n.axis.clone(),color:n.color.clone()};o.organelles.push(i),l(i,n,r,[`radius`,`stretch`]),s(i.pos,n.pos,r.pos),s(i.axis,n.axis,r.axis.dot(n.axis)<0?r.axis.clone().negate():r.axis,!0),c(i.color,n.color,r.color)}),t.hairs=t.hairs.slice(),us(e.hairs.filter(e=>e.length>.02),t.hairs.slice(),e=>e.mode,(e,t)=>e.base.distanceTo(t.base)+Math.abs(e.length-t.length)*.25+e.dir.distanceTo(t.dir)*.1,(e,i)=>{if(e&&i){let a=t.hairs.indexOf(i);i=t.hairs[a]={...i,phase:e.phase+n*(e.rate-i.rate)+r*(e.idle-i.idle)}}let a=e??{...i,length:0},u=i??{...e,length:0},d={...u,base:a.base.clone(),dir:a.dir.clone(),side:a.side.clone(),color:a.color.clone()};o.hairs.push(d),l(d,a,u,[`length`,`radius`,`amp`,`waves`]),s(d.base,a.base,u.base),s(d.dir,a.dir,u.dir,!0),s(d.side,a.side,u.side,!0),c(d.color,a.color,u.color)}),t.others=t.others.slice(),us(e.others.filter(e=>e.radius>.01),t.others.slice(),()=>0,(e,t)=>e.pos.distanceTo(t.pos)+Math.abs(e.radius-t.radius),(e,n)=>{e&&n&&(n=t.others[t.others.indexOf(n)]={...n,seed:e.seed});let r=e=>({...e,radius:0,pos:e.pos.clone().multiplyScalar(.8)}),i=e??r(n),a=n??r(e),u={...a,pos:i.pos.clone(),axis:i.axis.clone(),color:i.color.clone(),core:i.core.clone()};o.others.push(u),l(u,i,a,[`radius`,`half`,`density`]),s(u.pos,i.pos,a.pos),s(u.axis,i.axis,a.axis,!0),c(u.color,i.color,a.color),c(u.core,i.core,a.core)}),this.set(0)}set(e){let t=uo(Math.min(1,Math.max(0,e)));for(let e of this.steps)e(t)}},ec=(e,t,n)=>new E(e,t,n),tc=new s,nc=new s,rc=new s,ic=new s,ac=new O,oc=new s(1,0,0),G=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},sc=[0,.5,.25,.75],cc=class{cell;body;morph=null;done=1;pace=1;angle=0;lastPhase=0;lastTime=0;growth=NaN;quat=new O;centre=new s;meal={kind:I.prey,pos:new s,radius:0,axis:oc.clone(),stretch:1,color:ec(.62,.8,.5)};viral;odd=0;constructor(e,t,n,r){let i=n.form;this.cell=new lr(e,t,{...i,tint:i.tint.clone(),absorb:i.absorb.clone(),rim:i.rim.clone(),nucleoidColor:i.nucleoidColor.clone(),wallTint:i.wallTint.clone()},r?30:18),this.body=n,this.viral=Array.from({length:r?7:0},(e,t)=>{let n=t*2.4,r=1-2*(t+.5)/7,i=Math.sqrt(1-r*r);return{kind:I.granule,pos:new s(r*.5,Math.cos(n)*i*.45,Math.sin(n)*i*.45),radius:0,axis:oc.clone(),stretch:1,color:ec(1,.35,.75)}})}become(e,t=0){this.morph=t>0?new ds(this.body,{...e},this.lastPhase,this.lastTime):null,this.done=0,this.pace=1/Math.max(.01,t),this.wear(this.morph?.now??e)}begin(e,t,n){return this.odd=t-.5,this.growth=this.lastPhase=NaN,this.angle=n*2.4,this.cell.stuff.set(n*37.1%512,n*11.7%512,n*23.3%512,1),this.become(e),this}wear(e){let t=this.cell.form,{form:n}=this.body=e;for(let e of[`tint`,`absorb`,`rim`,`nucleoidColor`,`wallTint`])t[e].copy(n[e]);this.odd&&t.tint.offsetHSL(this.odd*.05,0,this.odd*.07);for(let e of[`flatten`,`wobbleFreq`,`granules`,`nucleoid`,`noiseScale`,`bump`,`gloss`,`lattice`,`capsule`,`ior`])t[e]=n[e]}halve(e,t,n=this){let{x:r,y:i,z:a,w:o}=n.stuff,{c:s,r:c}=ts(n.body.form.halfAxis+es,1);this.morph=null,this.growth=t,this.cell.stuff.set((r+e*s*o)%512,i,a,o*c),this.wear(cs(n.body,e,t))}get stuff(){return this.cell.stuff}like(e){return[this.angle,this.lastPhase,this.lastTime,this.growth]=[e.angle,e.lastPhase,e.lastTime,e.growth],this.quat.copy(e.quat),this}draw(e,t,n,r){let{cell:i}=this,a=Math.min(.1,Math.max(0,e.time-this.lastTime));if(this.lastTime=e.time,this.morph){if(this.done+=a*this.pace,this.morph.set(this.done),i.stuff.w+=(1-i.stuff.w)*Math.min(1,this.done),this.done>=1){let{to:e}=this.morph;this.morph=null,i.stuff.w=1,this.wear(e)}else this.wear(this.morph.now)}let o=this.body,s=o.way===`split`,c=e.growth??0;this.growth=Number.isNaN(this.growth)||c>this.growth?c:this.growth+(c-this.growth)*(1-Math.exp(-a*2));let l=e.phase-this.lastPhase;this.lastPhase=e.phase,Math.abs(l)<3&&(this.angle+=l*.22*o.spin),st(...e.h,this.quat).multiply(ac.setFromAxisAngle(oc,this.angle));let u=e.size*o.scale,d=this.growth*es,f=s?e.divide??0:0;this.centre.copy(o.at).multiplyScalar(e.size).applyQuaternion(this.quat).add(e.pos);let p=e.shut??0,m=p*(e.round??1),h=i.form,g=o.form;h.halfAxis=T.lerp(g.halfAxis+d,.06+d*.4,m),h.taperFront=g.taperFront*(1-m),h.taperRear=g.taperRear*(1-m),h.wobble=g.wobble*(1-m),h.wall=p*(e.wall??0),h.density=g.density*(1+.5*h.wall),i.split=G(.45,.95,this.growth),i.divide=f,i.glow=e.glow??0,e.tint&&i.glowTint.copy(e.tint),i.bendZ=T.clamp(e.bend*.03,-.14,.14)/(.6+i.form.halfAxis);let _=(i.organelles.length=0,i.organelles),v=t=>void _.push(e.swell&&t.kind===I.vacuole?{...t,radius:t.radius*(1+.55*e.swell)}:t);if(s&&i.split>0&&m<.5)is(o.organelles,h.halfAxis,i.split,f,v);else for(let e of o.organelles)v(e);if(e.virus)for(let[t,n]of this.viral.entries())n.radius=.1*G(t*.5,t*.5+1.5,e.virus),_.push(n);let y=e.prey??0;if(y>.01){let t=e.digest??1,n=T.lerp(i.form.halfAxis+.95,.12,G(0,.4,t)),r=Math.min(.55,y/o.scale)*(1-.35*t);this.meal.pos.set(n,0,0),this.meal.radius=r,_.push(this.meal),i.prey.set(n,0,0,t<.45?r:0)}else i.prey.set(0,0,0,0);for(let t=0;t<4;t++){let n=i.pods[t],r=o.pods*(1-p)*(1-G(0,.35,f));if(r<=.02){n.set(0,0,0,0);continue}let a=e.time*(.35+.5*e.effort)+t*1.9,s=G(-.5,.9,Math.sin(a)),c=t*1.7+Math.floor((a+1.57)/6.283)*2.3,l=.4+.5*Math.min(1,e.effort);tc.set(l,Math.cos(c)*.42,Math.sin(c)*.8).normalize();let u=(.75+1.15*s*r)*(1+i.form.halfAxis*.4);n.set(tc.x*u,tc.y*u,tc.z*u,(.34+.12*(1-s))*Math.min(1,r*2)*.8)}i.mesh.visible=!0,i.update(this.centre,this.quat,u,t);let b=e.size*34+14,x=(1-p)*(1-G(.8*b,b,t.position.distanceTo(e.pos))),S=o.hairs.length<36?1:e.detail??1,C=1+.6*(1-S);if(x>.05)for(let[t,r]of o.hairs.entries()){let i=r.length>1.05||r.mode<2?1:Math.min(1,(S-sc[t&3])*5);i<=0||(as(nc.copy(r.base),rc.copy(r.dir),o.form.halfAxis,d,f),nc.multiplyScalar(u).applyQuaternion(this.quat).add(this.centre),n.add({base:nc,dir:rc.applyQuaternion(this.quat),side:ic.copy(r.side).applyQuaternion(this.quat),length:r.length*u*x*i,radius:r.radius*u*C,amp:r.amp*u,waves:r.waves,rate:0,phase:r.phase+e.phase*r.rate+e.time*r.idle,mode:r.mode,color:r.color}))}let w=o.way===`break`?ls(o):1/0,ee=o.way===`break`?1.3*o.scale*G(0,1,e.divide??0):0;for(let[t,n]of o.others.entries()){let i=n.pos.clone();f>0&&os(i,o.form.halfAxis,d,f),t>=w&&(i.x-=ee),r.push({pos:i.multiplyScalar(e.size).applyQuaternion(this.quat).add(e.pos),quat:new O().setFromUnitVectors(oc,tc.copy(n.axis).normalize()).premultiply(this.quat),radius:n.radius*e.size,half:n.half,color:n.color,core:n.core,density:n.density,seed:n.seed??.5,glow:(e.glow??0)*.6})}}hide(){this.cell.mesh.visible=!1}dispose(){this.cell.mesh.removeFromParent(),this.cell.dispose()}},lc=3,uc=class{mesh;m=new A;q=new O;s=new s;c=new E;constructor(){let e=F(new y({color:new E(.7,.86,1),emissive:new E(.2,.36,.5),roughness:.35}),M({vertexPars:`attribute float aH; varying float vH;`,vertexLocal:`vH = aH; { float far = dot(position, position); transformed += far * 0.09 * vec3(sin(uTime * 0.7 + position.y * 3.0 + aH * 0.4), cos(uTime * 0.55 + position.z * 3.2 + aH * 0.3), sin(uTime * 0.62 + position.x * 2.8)); }`,fragmentPars:`varying float vH;`,albedo:`float turn = 0.5 + 0.5 * sin(vH * 34.0); diffuseColor.rgb *= mix(0.45, 1.15, turn);`,final:`outgoingLight *= 0.55 + 0.75 * turn;`}));this.mesh=new ie(dc(),e,lc),this.mesh.frustumCulled=!1,this.mesh.layers.set(i.opaque)}begin(){this.mesh.count=0}add(e,t,n,r,i){let a=this.mesh.count;a>=lc||(this.mesh.count=a+1,this.q.setFromAxisAngle(this.s.set(Math.sin(n*40),1.4,Math.cos(n*31)).normalize(),n*6+i*.05),this.mesh.setMatrixAt(a,this.m.compose(e,this.q,this.s.setScalar(t*(1-.75*r)))),this.mesh.setColorAt(a,this.c.setScalar(1+.9*r)))}end(){this.mesh.visible=this.mesh.count>0,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose()}};function dc(){let e=new D(94),n=[],r=s;for(let i=0;i<38;i++){let a=1-2*(i+.5)/38,o=Math.sqrt(1-a*a),s=i*2.39996,c=new r(Math.cos(s)*o,a,Math.sin(s)*o),l=new r(e.gauss(),e.gauss(),e.gauss()).cross(c).normalize(),u=new r().crossVectors(c,l),d=e.range(.5,1),f=d*e.range(.16,.34),p=e.range(1,3),m=Array.from({length:11},(t,n)=>{let i=n/11,a=Math.sin(i*Math.PI*2)*f,o=.12+(1-Math.cos(i*Math.PI*2))*.5*d;return c.clone().multiplyScalar(o).addScaledVector(l,a*Math.cos(o*p)).addScaledVector(u,a*Math.sin(o*p)).add(new r(e.gauss(),e.gauss(),e.gauss()).multiplyScalar(.035))}),h=new g(m,!0),_=new t(h,84,.0105,5,!0),v=_.getAttribute(`position`).count,y=new Float32Array(v),b=h.getLength();for(let e=0;e<v;e++)y[e]=Math.floor(e/6)/84*b*3+e%6/5*.09;_.setAttribute(`aH`,new S(y,1)),n.push(_)}let i=cn(n);for(let e of n)e.dispose();return i}var K=(e,t,n)=>new E(e,t,n),q=(e,t,n)=>new s(e,t,n),J=q(1,0,0);function Y(e,t,n,r=.94){let i=(t*2-1)*(e.halfAxis+1),a=Math.max(0,Math.abs(i)-e.halfAxis),o=Math.sqrt(Math.max(0,1-a*a)),s=q(Math.sign(i)*a,Math.cos(n)*o,Math.sin(n)*o).normalize(),c=i>0?1-e.taperFront*(i/(e.halfAxis+1)):1+e.taperRear*(i/(e.halfAxis+1));return{p:q(i,Math.cos(n)*o*c,Math.sin(n)*o*c).multiplyScalar(r),n:s}}function el(e,t=0){let n=Math.abs(e.y)<.9?q(0,1,0):q(0,0,1);return n.addScaledVector(e,-n.dot(e)).normalize().applyAxisAngle(e,t)}var X=(e,t,n)=>({base:e,dir:t.clone().normalize(),side:el(t.clone().normalize()),length:1,radius:.03,amp:.1,waves:1,rate:1,idle:0,phase:0,mode:2,color:K(1,.96,.88),...n}),Z=(e,t,n,r,i=J.clone(),a=1)=>({kind:e,pos:t,radius:n,axis:i,stretch:a,color:r});function tl(e,t,n){for(let r=0;r<t;r++){let i=r*2.39996+.4,a=.3+.5*Math.sqrt((r+.5)/t),o=q(-(e.form.halfAxis+.8),Math.cos(i)*.3,Math.sin(i)*.3);e.hairs.push(X(o,q(-1,Math.cos(i)*a,Math.sin(i)*a),{mode:0,phase:r*.7,...n}))}}function nl(e,t,n){for(let r=0;r<t;r++){let{p:i,n:a}=Y(e.form,.12+.72*((r+.5)/t),r*2.39996);e.hairs.push(X(i,a.clone().multiplyScalar(.75).add(q(-1,0,0)),{mode:0,phase:r*.9,...n}))}}function rl(e,t,n,r,i=.7,a=1.5){for(let o=0;o<n;o++){let s=.5-.5*Math.cos(Math.acos(1-2*((o+t.next())/n))),{p:c,n:l}=Y(e.form,s,o*2.39996+t.range(-.3,.3));e.hairs.push(X(c,l.clone().add(q(t.gauss(),t.gauss(),t.gauss()).multiplyScalar(.22)),{mode:2,phase:t.range(0,6),idle:1,rate:0,length:t.range(i,a),radius:.018,amp:.16,...r}))}}var il=K(.72,.62,.95),al=K(1,.56,.3),ol=K(.2,.72,.16),sl=K(.16,.62,.4);function cl(e,t,n){let r=e.form.halfAxis,i=[],a=(n,a,o,s,c=!1)=>{let l=q(0,0,0),u=-1e9;for(let e=0;e<24;e++){let e=q(t.range(-r-.62,r+.62),t.gauss()*.4,t.gauss()*.4),n=Math.max(0,Math.abs(e.x)-r),o=Math.hypot(n,e.y,e.z);if(o+a*.8>.86)continue;let s=Math.min(...i.map(t=>t.p.distanceTo(e)-t.r-a),1)+(c?o*.5:0);s>u&&([u,l]=[s,e])}i.push({p:l,r:a}),e.organelles.push(Z(n,l,a,o.clone().multiplyScalar(t.range(.85,1.12)),q(t.gauss()+1,t.gauss(),t.gauss()).normalize(),s))},o=n.nucleus??.4;if(o>0){let t=q(-.12-r*.25,.08,.05);i.push({p:t,r:o}),e.organelles.push(Z(I.nucleus,t,o,il.clone(),J.clone(),1.12))}for(let e=0;e<n.chloro;e++)a(I.chloroplast,t.range(.24,.31),ol,1.5,!0);for(let e=0;e<n.mito;e++)a(I.mitochondrion,t.range(.13,.17),al,1.9);for(let e=0;e<n.vesicles;e++)a(I.vacuole,t.range(.12,.22),K(.8,.95,1),1);for(let e=0;e<n.lipid;e++)a(I.lipid,t.range(.06,.1),K(1,.88,.45),1)}var ll=e=>({form:e,organelles:[],hairs:[],others:[],pods:0,at:q(0,0,0),scale:1,spin:1,way:`split`});function ul(e,t,n){let r=sr(),i=ll(r);if(r.halfAxis=e===`luca`?.2:e===`archaeon`?.06:.3,e===`luca`){if(r.wobble=.46,r.wobbleFreq=1.5,r.taperFront=r.taperRear=.04,r.tint=K(1,.66,.34),r.absorb=K(.2,.42,.7),r.rim=K(1.05,1.12,1.05),r.density=1.7,r.granules=2,r.nucleoid=2.6,r.nucleoidColor=K(.55,.95,1.25),r.bump=.26,r.gloss=.7,t(`etherLipids`)&&(r.rim=K(1.12,.92,.6),r.wobble=.3,r.gloss=.8),t(`esterLipids`)&&(r.rim=K(.75,.98,1.2),r.wobble=.55),t(`tetraether`)&&(r.rim=K(1.3,.8,.35),r.wobble=.16,r.gloss=.95),t(`hydFast`)&&(r.tint=K(.9,.78,.6)),t(`hydScarce`)&&(r.tint=K(.7,.8,.85)),t(`hyd2`)&&(r.density+=.12),t(`carbon`)&&(r.density+=.15,r.noiseScale=1.25),t(`ribosomes`)&&(r.granules=3.4),t(`sLayer`)&&(r.lattice=1,r.wobble=.07),t(`murein`)&&(r.halfAxis+=.42,r.wobble=.02,r.taperFront=r.taperRear=.02,r.gloss=.75),t(`skeleton`)&&(r.halfAxis+=.3,r.taperFront=.16),t(`photosystem`)&&(r.tint=K(.5,.86,.45),r.absorb=K(.42,.12,.4),i.organelles.push(Z(I.thylakoid,q(0,0,0),.86,K(.3,.75,.32),J.clone(),1+r.halfAxis))),t(`gyrase`)&&(r.tint=K(1.15,.4,.2),r.absorb=K(.1,.52,.8),r.nucleoid=3.4,r.nucleoidColor=K(1.35,.8,.35)),t(`sulfur`))for(let e=0;e<7;e++)i.organelles.push(Z(I.granule,q((e/3-1)*(.5+r.halfAxis),Math.cos(e*2.4)*.5,Math.sin(e*2.4)*.5),.15,K(1.3,1.1,.25)));if(t(`clasps`)&&(r.lattice=Math.max(r.lattice??0,.5),r.gloss=.95),t(`lamp`)&&r.tint.lerp(K(.45,.62,.3),.5),rl(i,n,92,{radius:.013,amp:.1},.22,.62),t(`pili`)&&rl(i,n,22,{radius:.022,amp:.3},1.1,2),t(`archaellum`)&&tl(i,5,{length:3.6,radius:.026,amp:.2,waves:2.6,rate:5,idle:5,color:K(1,.86,.6)}),t(`flagellum`)&&nl(i,8,{length:4.6,radius:.03,amp:.3,waves:2.4,rate:7,idle:6}),t(`chemo`))for(let e=0;e<4;e++)i.organelles.push(Z(I.granule,q(r.halfAxis+.7,Math.cos(e*1.57)*.24,Math.sin(e*1.57)*.24),.09,K(.6,.9,1)))}else if(e===`archaeon`){r.rim=K(1.2,1,.86),r.tint=K(1,.62,.52),r.absorb=K(.16,.5,.56),r.wobble=.5,r.wobbleFreq=2.1,r.density=1.5,r.granules=1.6,r.nucleoid=2,r.nucleoidColor=K(.7,.86,1.25),t(`actin`)&&(r.wobble=.75,i.pods=.25),t(`tubulin`)&&(r.halfAxis+=.35,r.taperFront=.2),t(`coat`)&&(r.lattice=1,r.wobble=.08,r.halfAxis+=.2,r.bump=.3),t(`sugars`)&&(r.capsule=.7),t(`peptides`)&&(r.density+=.4),t(`slow`)&&(r.granules=.5),(t(`sod`)||t(`catalase`))&&(r.tint=K(1,.72,.36),r.absorb=K(.12,.36,.7)),t(`breathe`)&&(r.tint=K(1,.4,.34),r.absorb=K(.1,.8,.8)),t(`histones`)&&(r.nucleoid=3,r.nucleoidColor=K(.86,.66,1.3)),rl(i,n,34,{radius:.014,amp:.14},.25,.7);for(let e=0;e<5;e++){let{n:t}=Y(r,n.range(.1,.9),e*2.5+.7);i.others.push({pos:t.clone().multiplyScalar(n.range(.98,1.1)),axis:t,radius:n.range(.14,.24),half:0,color:K(1,.7,.58),core:K(.9,.7,.6),density:.9})}if(t(`arms`)||rl(i,n,3,{radius:.05,amp:.5,color:K(1,.8,.68)},1.2,1.9),t(`arms`))for(let e=0;e<9;e++){let{p:t,n:a}=Y(r,n.range(.1,.9),e*2.4);i.hairs.push(X(t,a,{mode:2,length:n.range(2.2,3.6),radius:.085,amp:.55,idle:.8,rate:.2,phase:n.range(0,6),color:K(1,.88,.68)}))}if(t(`escrt`))for(let e=0;e<7;e++){let{n:t}=Y(r,n.next(),e*1.9);i.others.push({pos:t.clone().multiplyScalar(n.range(1.3,2.4)),axis:t,radius:n.range(.13,.24),half:0,color:K(1,.9,.7),core:K(.9,.8,.6),density:.3})}if(t(`syntrophy`))for(let e=0;e<4;e++){let{n:t}=Y(r,n.range(.2,.8),e*1.57+.5);i.others.push({pos:t.clone().multiplyScalar(1.42),axis:el(t,e),radius:.42,half:.9,color:K(.6,.85,.9),core:K(.5,.75,1),density:.8})}}else{r.tint=K(.36,.82,.66),r.absorb=K(.72,.1,.34),r.rim=K(.72,1,1),r.density=.72,r.wobble=.03,r.gloss=.8;let e=t(`antenna`)?K(.1,.7,.62):sl;if(t(`antenna`)&&(r.tint=K(.24,.78,.74),r.absorb=K(.95,.12,.26)),t(`carotenoids`)&&(r.tint=K(.8,.72,.26),r.absorb=K(.3,.18,.75),r.rim=K(1.1,.95,.6)),t(`sunscreen`)&&(r.absorb=K(.35,.3,.8),r.rim=K(1.15,.85,.4),r.capsule=Math.max(r.capsule,.5)),t(`slime`)&&(r.capsule=1),t(`survive`)&&(r.bump=.05,r.gloss=1,r.rim.multiplyScalar(1.2)),t(`copies`)&&(r.nucleoid=1.7),t(`lens`)&&(r.gloss=1,r.halfAxis=.05),i.organelles.push(Z(I.thylakoid,q(0,0,0),.88,e,J.clone(),1+r.halfAxis)),t(`carboxysome`))for(let e=0;e<5;e++)i.organelles.push(Z(I.granule,q((e-2)*.24,n.gauss()*.2,n.gauss()*.2),.11,K(.9,.95,.6)));if(t(`vesicles`))for(let e=0;e<6;e++)i.organelles.push(Z(I.vacuole,q(n.gauss()*.4,n.gauss()*.34,n.gauss()*.34),.15,K(1,1,1),J.clone(),2.2));if(t(`leaky`))for(let e=0;e<6;e++)i.others.push({pos:q(n.gauss(),n.gauss(),n.gauss()).normalize().multiplyScalar(n.range(1.25,1.7)),axis:J.clone(),radius:.08,half:0,color:K(1,.95,.8),core:K(1,1,.9),density:.4});if(t(`filament`)||t(`nitrogen`)){i.spin=0,i.way=`break`;let n=t(`filament`)?7:3;for(let a=1;a<=n;a++){let n=t(`nitrogen`)&&a===2;i.others.push({pos:q(-a*(2*r.halfAxis+1.72),.05*a*Math.sin(a),.12*a*Math.cos(a*.7)),axis:J.clone(),radius:n?1.15:1,half:r.halfAxis,color:n?K(.85,.9,.5):r.tint.clone(),core:n?K(.9,.9,.6):e.clone(),density:n?.35:1.15})}}if(t(`toxin`))for(let e=0;e<5;e++)i.organelles.push(Z(I.granule,q(n.gauss()*.4,n.gauss()*.3,n.gauss()*.3),.08,K(.85,.4,1)));rl(i,n,12,{length:.7,radius:.012,color:K(.8,1,.95)})}if(t(`granules`)||t(`hoard`))for(let e=0;e<4;e++)i.organelles.push(Z(I.granule,q((e-1.5)*.42*(.5+r.halfAxis),n.gauss()*.24,n.gauss()*.24),n.range(.11,.17),K(1,.86,.5)));return i}function dl(e,t,n){let r=sr(),i=ll(r);if(r.nucleoid=0,r.wobble=.1,r.density=.34,r.noiseScale=1.5,r.halfAxis=.25,e===`protist`){if(r.tint=K(.9,.86,.68),r.absorb=K(.14,.14,.24),r.halfAxis=.5,r.taperRear=.42,r.wobble=.34,r.density=.62,i.pods=.42,i.spin=.15,cl(i,n,{mito:t(`mitochondria`)?9:4,vesicles:t(`lysosome`)?4:1,chloro:t(`stolen`)?4:0,lipid:t(`cyst`)?5:1}),t(`stolen`)&&(r.absorb=K(.3,.06,.26)),t(`sterols`)&&(r.wobble=.55,r.rim=K(.9,1.05,1.1)),t(`mouth`)&&(r.taperFront=.3,r.halfAxis=.6),t(`shell`)&&(i.pods=0,r.lattice=1,r.bump=.4,r.wobble=0,r.tint=K(1,.76,.42),r.rim=K(1.2,.95,.6),r.density=.6),t(`matrix`)&&(r.capsule=.8),t(`cyst`)&&(r.gloss=.9),t(`harpoons`))for(let e=0;e<26;e++){let{p:t,n:a}=Y(r,n.range(.05,.95),e*2.4,.9);i.hairs.push(X(t,a,{length:.3,radius:.04,amp:0,phase:e,color:K(1,1,.9)}))}if(t(`pseudopods`)&&(i.pods=1,r.wobble=.2,i.spin=0),t(`glue`))for(let e=0;e<8;e++){let{p:t,n:a}=Y(r,n.next(),e*.8);i.hairs.push(X(t,a,{length:.24,radius:.06,amp:.05,phase:e,color:K(1,.85,.7)}))}if(t(`cilia`)){i.spin=.5,i.pods=0,r.wobble=.12;for(let e=0;e<13;e++)for(let t=0;t<14;t++){let n=(e+.5)/13,{p:a,n:o}=Y(r,n,(t+e%2*.5)/14*6.283),s=J.clone().multiplyScalar(-1).addScaledVector(o,o.x).normalize();i.hairs.push({...X(a,o,{mode:3,length:.52,radius:.017,rate:3,idle:9,phase:-n*9-t*.12}),side:s})}}else{if(t(`collar`))for(let e=0;e<30;e++){let t=e/30*6.283;i.hairs.push(X(q(r.halfAxis+.72,Math.cos(t)*.52,Math.sin(t)*.52),q(1,Math.cos(t)*.42,Math.sin(t)*.42),{length:1.1,radius:.022,amp:.03,phase:e,color:K(.95,1,1)}))}if(!t(`pseudopods`)||t(`whip`)){let e=t(`whip`)?1.45:1;if(t(`collar`))i.hairs.push(X(q(r.halfAxis+.85,0,0),J,{mode:1,length:3,radius:.045,amp:.42,waves:1.6,rate:4,idle:7}));else{let t=q(r.halfAxis+.45,.2,.74);i.hairs.push(X(t,q(.95,.5,.3),{mode:1,length:2.5*e,radius:.04,amp:.36,waves:1.3,rate:4,idle:7})),i.hairs.push(X(t,q(-.62,.2,.85),{mode:1,length:3*e,radius:.045,amp:.3,waves:1.5,rate:4,idle:6,phase:2}))}}}}else{r.tint=K(.55,.85,.38),r.absorb=K(.55,.06,.62),r.rim=K(.9,1.1,.85),r.wobble=.04;let e=t(`chlB`)?K(.14,.78,.1):t(`screen`)?K(.46,.55,.14):ol;if(cl(i,n,{mito:3,vesicles:1,chloro:0,lipid:t(`bitter`)?4:1,nucleus:.3}),i.organelles.unshift(Z(I.chloroplast,q(-.22,0,0),.78,e,J.clone(),1.06)),i.organelles.push(Z(I.vacuole,q(r.halfAxis+.5,.18,0),.13,K(1,1,1))),t(`pyrenoid`)&&i.organelles.push(Z(I.granule,q(-.5,.05,0),.24,K(.8,.95,.6))),t(`starch`))for(let e=0;e<6;e++)i.organelles.push(Z(I.granule,q(n.gauss()*.35,n.gauss()*.3,n.gauss()*.3),.1,K(1,1,.95)));t(`eyespot`)&&i.organelles.push(Z(I.lipid,q(.18,.55,.5),.13,K(1,.25,.05))),t(`screen`)&&(r.absorb=K(.3,.2,.75)),t(`cellulose`)&&(r.wobble=0,r.gloss=.95,r.rim=K(1.1,1.25,1),r.bump=.06),t(`zygote`)&&(r.bump=.5,r.lattice=.6,r.rim=K(1.3,.95,.5),r.tint=K(.75,.72,.25)),t(`eggs`)&&(r.halfAxis=.1);let a=t(`twin`)?2:1;for(let e=0;e<a;e++){let n=a===1?0:e?1:-1,[o,s]=a===1?[q(r.halfAxis+.4,.1,.76),q(-.3,.2,1)]:[q(r.halfAxis+.9,0,n*.14),q(.75,0,n*.8)];i.hairs.push(X(o,s,{mode:1,length:t(`twin`)?3.4:2.3,radius:.045,amp:.4,waves:1.1,rate:3,idle:6,phase:e*Math.PI}))}let o=(t,n,r=J.clone(),i=.12)=>({pos:t,axis:r,radius:n,half:i,color:K(.6,.9,.4),core:e.clone(),density:1.2});if(t(`rolling`)){i.spin=.35,i.way=`bud`,i.scale=.2,i.at.set(.95,0,0);for(let e=0;e<90;e++){let n=1-2*(e+.5)/90,r=Math.sqrt(1-n*n),a=e*2.39996,s=q(Math.cos(a)*r,n,Math.sin(a)*r);i.others.push(o(s.clone().multiplyScalar(1.05),t(`soma`)&&e%9==0?.13:.075,s,0))}for(let e=0;e<4;e++)i.others.push(o(q(n.gauss()*.3,n.gauss()*.3,n.gauss()*.3),.24,J.clone(),0));i.hairs.length=0}else if(t(`joined`)||t(`clump`)){let e=t(`joined`),n=t(`apical`)?13:7;i.scale=e?.62:.6,i.spin=0,i.way=e?`break`:`bud`;for(let t=1;t<=n;t++)if(!e){let e=t*2.4,r=1-2*t/(n+1),a=Math.sqrt(1-r*r);i.others.push(o(q(Math.cos(e)*a,r,Math.sin(e)*a).multiplyScalar(.98),.56))}else if(t<=7)i.others.push(o(q(-t*1.32,Math.sin(t*.5)*.12*t,0),.6-t*.01,J.clone(),.45));else{let e=t-7,n=e%2?1:-1,r=2+Math.floor(e/2)*2,a=q(.6,.75*n,.35*n).normalize();i.others.push(o(q(-r*1.32,.2,0).addScaledVector(a,1.1+(e>3?1.1:0)),.5,a,.4))}}}return i}function eu(e,t){let n=e=>t.includes(e),r=new D(91),i=e===`luca`||e===`archaeon`||e===`cyano`?ul(e,n,r):dl(e===`alga`?`alga`:`protist`,n,r);return i.others.forEach((e,t)=>e.seed=t*.618%1),i}function tu(e,t){let n=new D(t),r=e=>t=>e.includes(t);if(e===`flagellate`){let e=dl(`protist`,r([`whip`,`mouth`]),n);return e.form.tint=K(.9,.78,.62),e}if(e===`ciliate`){let e=dl(`protist`,r([`cilia`,`mouth`,`lysosome`,`mitochondria`]),n);e.form.halfAxis=.8,e.form.tint=K(.8,.84,.72),e.form.density=.42,e.hairs.length=0;for(let t=0;t<19;t++)for(let n=0;n<15;n++){let r=(t+.5)/19,{p:i,n:a}=Y(e.form,r,(n+t%2*.5)/15*6.283);e.hairs.push({...X(i,a,{mode:3,length:.34,radius:.012,rate:3,idle:10,phase:-r*14-n*.12}),side:J.clone().multiplyScalar(-1).addScaledVector(a,a.x).normalize()})}return e}if(e===`amoeba`){let e=dl(`protist`,r([`pseudopods`,`lysosome`,`mitochondria`,`cyst`]),n);return e.form.halfAxis=.3,e.form.flatten=.35,e.form.density=.4,e.form.granules=1.5,e.hairs.length=0,e}let i=dl(`protist`,r([`pseudopods`,`whip`,`lysosome`,`mitochondria`]),n);return i.form.tint=K(.92,.8,.7),i}var Q=(e,t,n)=>new E(e,t,n),$=(e,t=0,n=1)=>e<t?t:e>n?n:e,nu=(e,t,n)=>{let r=$((n-e)/(t-e));return r*r*(3-2*r)},ru=new s(1,0,0),iu=new s,au=new O,ou=new O,su=new s,cu=new s,lu=new s,uu=new A,du=Q(.62,.6,.36),ed=Q(1,1,1),td=Q(.55,.57,.54),nd=Q(.5,.85,1.3),rd=9,id=3600,ad=3e3,od=90,sd=900;function cd(e,t){let n=e.form,r={...n,tint:n.tint.clone().lerp(t.skin,.6),rim:n.rim.clone().lerp(t.skin,.55),absorb:n.absorb.clone().lerp(Q(1-.8*Math.min(1,t.skin.r),1-.8*Math.min(1,t.skin.g),1-.8*Math.min(1,t.skin.b)),.6),nucleoidColor:n.nucleoidColor.clone().lerp(t.core,.4)};return{...e,form:r,others:e.others.map(e=>({...e,color:e.color.clone().lerp(t.skin,.62),core:e.core.clone().lerp(t.core,.3)}))}}function ld(e){let t=tt[e.look],n=cd(eu(e.lineage,e.run.genome),t),{form:r}=n,i=t.core.clone(),a=0;for(let e of n.organelles)(e.kind===I.thylakoid||e.kind===I.chloroplast||e.kind===I.granule)&&(a++,i.lerp(e.color,.35));let o=[{pos:n.at.clone(),axis:ru.clone(),radius:n.scale,half:r.halfAxis,color:t.skin.clone().lerp(r.tint,.35),core:i,density:$(.72+.28*r.density,.8,1.35)}],s=[...n.others].sort((e,t)=>t.radius-e.radius).slice(0,n.others.length>30?40:9).filter(e=>e.radius>.07),c=[...o,...s].map((e,t)=>({pos:e.pos.clone(),quat:new O().setFromUnitVectors(ru,iu.copy(e.axis).normalize()),radius:e.radius,half:e.half,color:e.color,core:e.core,density:e.density,seed:t*.618%1})),l=n.hairs.filter(e=>e.length>1.05||e.mode<2),u=n.hairs.filter(e=>!l.includes(e)),d=Math.max(1,Math.floor(u.length/14));return{key:e.run.genome.join(),body:n,pieces:c,hairs:[...l.slice(0,12),...u.filter((e,t)=>t%d===0).slice(0,14)],size:$(e.traits.size,.85,1.55),spin:n.spin}}function ud(e,t){let n=tt[1],r=(e,t,r,i,a,o=.95)=>({pos:e,quat:new O,radius:t,half:r,color:i.lerp(n.skin,.45),core:a.lerp(n.core,.3),density:o,seed:e.x*.37%1}),i=(e,t=0,n=0)=>new s(e,t,n),a=tu(`flagellate`,3),o={vent:[[r(i(-.8),.86,0,Q(.95,.74,.52),Q(.95,.72,.5)),r(i(.8),.84,0,Q(.95,.74,.52),Q(.95,.72,.5))],[r(i(0),.62,1.9,Q(.8,.8,.62),Q(.95,.75,.55))]],mat:[Array.from({length:6},(e,t)=>r(i(2.9-t*1.18,0,Math.sin(t*.8)*.22),.64,.18,Q(.3,.7,.5),Q(.12,.62,.4),1.2)),[r(i(0),.7,1.2,Q(.8,.45,.62),Q(.8,.4,.6))]],sand:[[r(i(0),.95,.18,Q(.5,.84,.36),Q(.16,.74,.12),1.35)],[r(i(0),.55,1.7,Q(.72,.6,.3),Q(.5,.42,.12),1.3)]]},c=o[e]??o.vent;return{key:``,body:a,pieces:c[t%c.length],hairs:[],size:.92,spin:.4}}function dd(){let e=[new ue(.62,0).scale(1,1.18,1).translate(0,1.35,0),new nt(.13,.13,1.1,8,1).translate(0,.15,0).toNonIndexed(),new nt(.3,.3,.12,6,1).translate(0,-.45,0).toNonIndexed()];for(let t=0;t<6;t++){let n=t/6*6.283;e.push(new nt(.05,.05,.95,4,1).translate(0,.47,0).rotateZ(-.75).translate(.2,-.45,0).rotateY(n).toNonIndexed(),new nt(.045,.03,1.15,4,1).translate(0,-.57,0).rotateZ(.32).translate(.85,.24,0).rotateY(n).toNonIndexed())}for(let t of e)t.deleteAttribute(`uv`);let t=cn(e);return t.computeVertexNormals(),t}var ef=class e extends on{stage;swarm;fil;phages;dna=new uc;shade;skins=[];locals;pool=[];used=0;actors=[];beasts=new Map;haze;frustum=new rt;ball=new h;constructor(e,t,r,a,o){super(e,t,r,a,(e,t)=>t===1?.9+1.4*e:1.2+3.4*e,()=>!0),this.stage=o;let s=r.world;this.haze=s.haze.value,o===`sand`&&(this.gain=.86),this.swarm=new dr(e,s,id),this.fil=new ur(s,ad,22,4),this.locals=[ud(o,0),ud(o,1)],this.phages=new ie(dd(),F(new y({color:Q(.95,.5,.78),emissive:Q(.16,.03,.1),roughness:.35,flatShading:!0}),{...M({}),land:!1}),od),this.phages.frustumCulled=!1,this.phages.layers.set(i.opaque),this.shade=new ie(new ue(.94,1),new n({colorWrite:!1,depthWrite:!1}),sd),this.shade.frustumCulled=!1,this.shade.castShadow=!0,this.shade.layers.set(i.opaque),t.add(this.swarm.mesh,this.fil.mesh,this.phages,this.dna.mesh,this.shade);for(let n of de[o])this.beasts.set(n.id,[0,1].map(r=>{let i=new cc(e,s,tu(n.id,40+r*7),!1);return i.hide(),t.add(i.cell.mesh),i}))}static async create(t,n,r){let i=new a,o=await(n===`vent`?lo:n===`mat`?oo:so)(t,i,r);return await f(),new e(t,i,o,new tn(r),n)}dress(e,t){this.skins[t]=null}skin(e,t){let{c:n}=t.u;return n===1?this.locals[+(Math.floor(t.u.seed*7)%5==0)]:this.skins[n]??=ld(this.shown(e,n))}cell(){let e=this.used++;return this.pool[e]??={pos:new s,quat:new O,radius:1,half:0,color:new E,core:new E,density:1,seed:0,glow:0}}clear(e,t,n){let r=this.env.world;this.clock(e,n),r.haze.value=this.haze*Math.min(1,13/t.dist)*(1+.8*this.cold),r.uniforms.uPixel.value=2*Math.tan(t.camera.fov*Math.PI/360)/this.pipeline.height,this.stage===`vent`&&this.ground.layout.plumes.forEach((t,n)=>{let i=e.places.find(e=>e.plume===t),a=e.turns.at(i.i).find(e=>e.state===`on`)?.kind.id;r.plumes[n].w=.05+.1*$((i.asks.heat-60)/52)*(a===`fade`?.2:a===`surge`?2.1:1)})}draw(e,t,n){let{fil:r,crowd:i,frustum:a,ball:o}=this,{camera:s}=t,c=s.position;this.used=this.shade.count=0,r.begin(),a.setFromProjectionMatrix(uu.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse));let l=t.dist<36?this.nearest(t):new Set,u=nu(82,50,t.dist);for(let t of i.list)t.seen<.03||(o.center.set(t.x,t.y,t.z),o.radius=6,!l.has(t)&&a.intersectsSphere(o)&&this.one(e,t,c,n,u));this.close(e,l,t,n),this.hunt(e,t,n),this.swarm.update(this.pool.slice(0,this.used),c),this.shade.instanceMatrix.needsUpdate=!0,r.end(),this.plague(e,t,n),this.dna.begin();for(let r of e.places)r.perk===`dna`&&e.known[r.i]&&e.seen[r.i]&&(t.near(r.x,this.ground.top(r.x,r.z)+5.5,r.z,iu),iu.distanceTo(t.at)<90&&this.dna.add(iu,4.2,.37+r.i,0,n.time));this.dna.end()}nearest(e){let t=[];for(let n of this.crowd.list){if(n.u.c===1||n.gone||n.seen<.5)continue;let r=(n.x-e.at.x)**2+(n.z-e.at.z)**2;r<260&&t.push({b:n,d:r})}return new Set(t.sort((e,t)=>e.d-t.d).slice(0,rd).map(e=>e.b))}pose(e,t,n,r,i){let{u:a}=e,o=t.time+a.seed*50,s=.32*e.bite*Math.sin(t.time*9+a.seed*40);n.set(e.x+Math.cos(e.h)*s+.14*Math.sin(o*.9),e.y+.2*Math.sin(o*1.3),e.z+Math.sin(e.h)*s+.14*Math.cos(o*.8)),st(Math.cos(e.h),.1*Math.sin(o*.7),Math.sin(e.h),r),r.multiply(ou.setFromAxisAngle(ru,e.phase*.24*i))}one(e,t,n,r,i){let{u:a}=t,o=this.skin(e,t),s=su,c=au,l=an(t);this.pose(t,r,s,c,o.spin);let u=t.gone?t.starved?.35+.65*l:1+.6*(1-l):1,d=o.size*(.92+.16*a.seed)*nu(0,1,.25+.75*t.grown)*u*t.seen*(1+.16*t.flash),f=a.shut>e.time,p=1-$(a.hp),m=a.ill>0&&!t.gone,h=t.hurt<.4?1-t.hurt/.4:0,g=.86+.28*(a.seed*7.3%1);if(this.shade.count<sd&&!t.gone){let e=o.pieces[0];this.shade.setMatrixAt(this.shade.count++,uu.compose(s,ou.copy(c).multiply(e.quat),cu.set(1+e.half,1,1).multiplyScalar(e.radius*d)))}for(let[e,n]of o.pieces.entries()){if(this.used>=id)return;let i=this.cell();if(i.pos.copy(n.pos).multiplyScalar(d).applyQuaternion(c).add(s),i.quat.copy(c).multiply(n.quat),i.radius=n.radius*d*(f?1.08:1),i.half=n.half*(f&&!e?.3:1)*(t.grown<1?.5+.5*t.grown:1),i.color.copy(n.color).multiplyScalar(g).lerp(td,.55*p),i.core.copy(n.core).lerp(td,.5*p),m&&i.color.lerp(du,.5+.3*Math.sin(r.time*6+a.seed*9)),f&&i.color.lerp(ed,.45),t.flash>0){let e=Math.sin(Math.PI*t.flash)**.7;i.color.lerp(nd,.6*e).multiplyScalar(1+1.5*e),i.core.multiplyScalar(1+1.6*e)}i.density=n.density*(1-.45*p)*(f?1.5:1)*(t.gone?l:1),i.seed=(n.seed+a.seed)%1,i.glow=h*.8}let _=n.distanceTo(s);if(i<=0||t.gone||f||_>92)return;let v=Math.round((_<34?24:_<50?14:8)*i);for(let e=0;e<Math.min(v,o.hairs.length);e++){let n=o.hairs[e];nf(n,d*o.body.scale,c,s),this.fil.add({base:tf,dir:cu,side:lu,length:n.length*d*o.body.scale,radius:n.radius*d*(_>40?1.7:1.25),amp:n.amp*d,waves:n.waves,rate:0,phase:n.phase+t.phase*n.rate*.7+r.time*n.idle*.5,mode:n.mode,color:n.color})}}close(e,t,n,r){let{actors:i}=this,a=1-nu(28,34,n.dist),o=i.filter(e=>![...t].some(t=>t.u.id===e.id)),s=[];for(let c of t){let t=this.skin(e,c),{u:l}=c,u=i.find(e=>e.id===l.id);u||((u=o.pop())||(u={a:new cc(this.pipeline,this.env.world,t.body,!1),id:-1,skin:``},this.scene.add(u.a.cell.mesh),i.push(u)),u.a.begin(t.body,l.seed,l.id),Object.assign(u,{id:l.id,skin:t.key+l.c})),u.skin!==t.key+l.c&&(u.a.become(t.body,1.6),u.skin=t.key+l.c),this.pose(c,r,su,au,0),this.shade.count<sd&&this.shade.setMatrixAt(this.shade.count++,uu.compose(su,au,cu.set(1+t.body.form.halfAxis,1,1).multiplyScalar(t.size*(.35+.65*c.grown))));let d=c.hurt<.4?1-c.hurt/.4:0;u.a.draw({pos:su.clone(),h:[Math.cos(c.h),.1*Math.sin(r.time*.7+l.seed*35),Math.sin(c.h)],size:t.size*(.92+.16*l.seed)*(.35+.65*c.grown)*(.6+.4*a),phase:c.phase,effort:$(c.v/6,0,1.4),bend:c.bend,time:r.time+l.seed*30,growth:0,glow:Math.max(d*.9,.5*Math.sin(Math.PI*c.flash)**2),tint:d>0?Q(1.3,.4,.2):nd,detail:.6,...l.shut>e.time?{shut:1,round:.9,wall:.8}:{}},n.camera,this.fil,s)}for(let e of i)[...t].some(t=>t.u.id===e.id)||(e.a.hide(),e.id=-1);for(let e of s){if(this.used>=id)break;let t=this.cell();Object.assign(t,{radius:e.radius,half:e.half,density:e.density,seed:e.seed,glow:e.glow}),t.pos.copy(e.pos),t.quat.copy(e.quat),t.color.copy(e.color),t.core.copy(e.core)}}hunt(e,t,n){let r=[];for(let[i,a]of this.beasts){let o=e.hunters.list.filter(t=>t.kind.id===i&&e.sees(t.x,t.z));a.forEach((i,a)=>{let s=o[a];if(!s)return i.hide();let c=s.state===`dead`?$((e.time-s.since)/9):0,l=s.kind.size*(1-.7*c),u=Math.hypot(s.vx,s.vz),d=s.state===`hunt`?$(1-(e.time-s.since)/.9):0;t.near(s.x+s.vx*e.ahead,this.ground.top(s.x,s.z)+l*.8,s.z+s.vz*e.ahead,su),i.draw({pos:su.clone(),h:[Math.cos(s.h),0,Math.sin(s.h)],size:l,phase:e.time*(.6+.2*u),effort:+!c,bend:0,time:n.time,prey:.3*d,digest:1-d,glow:c?0:$(1-(e.time-s.hit)/.3)*.5,tint:Q(1.3,.5,.25),detail:1},t.camera,this.fil,r)})}for(let e of r)this.used<id&&Object.assign(this.cell(),e)}plague(e,t,n){let r=0,i=(e,i,a,o,s)=>{r>=od||(au.setFromAxisAngle(lu.set(Math.sin(s*3.1),Math.cos(s*1.7),Math.sin(s*5.3)).normalize(),s*7+n.time*.7),this.phages.setMatrixAt(r++,uu.compose(t.near(e,i,a,iu),au,cu.setScalar(o))))};for(let t of e.turns.list)if(t.kind.virus&&(t.state===`warn`||t.state===`on`)){for(let r of t.places)if(e.seen[r]){let a=e.places[r],o=t.state===`on`?1:$((e.time-t.told)/t.kind.warn);for(let e=0;e<42*o;e++){let t=e*2.4+n.time*(.05+e%3*.03),r=a.r*(.2+.95*(e*.618%1))*(1.9-.9*o),s=a.x+Math.cos(t)*r,c=a.z+Math.sin(t)*r;i(s,this.ground.top(s,c)+2+5*(e*.37%1)+Math.sin(n.time*.9+e),c,.42,e+1)}}}for(let e of this.crowd.list)if(e.u.ill>0&&!e.gone&&e.seen>.5)for(let t=0;t<2;t++){let n=t*3+e.u.seed*6;i(e.x+Math.cos(n)*1.15,e.y+.75,e.z+Math.sin(n)*1.15,.36,e.u.seed*9+t)}this.phages.count=r,this.phages.visible=r>0,this.phages.instanceMatrix.needsUpdate=!0}dispose(){for(let e of this.actors)e.a.dispose();for(let e of this.beasts.values())for(let t of e)t.dispose();this.swarm.dispose(),this.fil.dispose(),this.dna.dispose();for(let e of[this.phages,this.shade])e.geometry.dispose(),e.material.dispose(),e.dispose();super.dispose()}},tf=new s;function nf(e,t,n,r){tf.copy(e.base).multiplyScalar(t).applyQuaternion(n).add(r),cu.copy(e.dir).applyQuaternion(n),lu.copy(e.side).applyQuaternion(n)}export{ef as MicroRealm};