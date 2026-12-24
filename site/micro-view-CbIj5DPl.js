import{B as e,C as t,G as n,H as r,K as i,L as a,M as o,N as s,P as c,R as l,S as u,T as d,V as f,Y as p,Z as m,_ as h,a as g,at as _,b as v,c as y,d as b,dt as x,et as S,f as C,g as w,h as T,ht as E,i as ee,it as te,j as ne,k as re,l as ie,lt as ae,m as oe,mt as D,n as se,pt as ce,q as O,r as le,s as ue,st as de,t as et,u as tt,ut as nt,x as rt,y as it,z as at}from"./index-BInKFT-k.js";import{_ as k,a as ot,c as st,d as A,f as ct,i as lt,l as ut,m as dt,n as en,o as j,r as tn,s as nn,t as rn,u as an,x as M}from"./puffs-BWP9uA2n.js";function on(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new v;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=sn(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=sn(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function sn(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let l=s.isInterleavedBufferAttribute?c:s.gpuType;if(i===-1&&(i=l),i!==l)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new it(o,n,r),l=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=l/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,l);l+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var cn=new Float64Array(1),ln=new Int32Array(cn.buffer);function un(e,t=1e-4){t=Math.max(t,2**-52);let n=e.getIndex(),r=Object.values(e.attributes),i=0;for(let e of r)i+=e.itemSize;let a=r.length>0?r[0].count:0,o=n?n.count:a,s=t*.5,c=10**Math.log10(1/t),l=s*c,u=new Float64Array(a*i),d=0;for(let e of r){let t=e.itemSize;for(let n=0;n<a;n++)for(let r=0;r<t;r++){let t=Math.trunc(e.getComponent(n,r)*c+l)+0;u[n*i+d+r]=t===t?t:.5}d+=t}let f=1;for(;f<a*2;)f<<=1;let p=f-1,m=new Uint32Array(f).fill(0xffffffff),h=new Uint32Array(a).fill(0xffffffff),g=new Uint32Array(a),_=new Uint32Array(o),v=0;for(let e=0;e<o;e++){let t=n?n.getX(e):e,r=h[t];if(r===0xffffffff){let e=t*i,n=-0x7ee3623b;for(let t=0;t<i;t++)cn[0]=u[e+t],n^=ln[0]^ln[1],n=Math.imul(n,0x9e3779b1),n^=n>>>16;n=Math.imul(n,0x85ebca6b),n^=n>>>13,n=Math.imul(n,0xc2b2ae35),n^=n>>>16;let a=n&p;for(;;){let n=m[a];if(n===0xffffffff){g[v]=t,r=v++,m[a]=t;break}let o=n*i,s=!0;for(let t=0;t<i;t++)if(u[o+t]!==u[e+t]){s=!1;break}if(s){r=h[n];break}a=a+1&p}h[t]=r}_[e]=r}let y=g.subarray(0,v),b=new Map,S=e.clone();for(let t in e.attributes)S.setAttribute(t,dn(e.attributes[t],y,b));for(let t in e.morphAttributes)S.morphAttributes[t]=e.morphAttributes[t].map(e=>dn(e,y,b));return S.setIndex(v>65535?new x(_.buffer,1):new nt(_,1)),S}function dn(e,t,n=new Map){let r=e.isInterleavedBufferAttribute,i=r?e.data:e,a=r?i.stride:e.itemSize,o=r?n.get(i):void 0;if(o===void 0){let s=new i.array.constructor(t.length*a);for(let e=0;e<t.length;e++)for(let n=0;n<a;n++)s[e*a+n]=i.array[t[e]*a+n];(o=r?new i.constructor(s,a,i.meshPerAttribute):new e.constructor(s,e.itemSize,e.normalized,e.meshPerAttribute)).setUsage(i.usage),r&&n.set(i,o)}let s=r?new e.constructor(o,e.itemSize,e.offset,e.normalized):o;return s.name=e.name,r||(s.gpuType=e.gpuType),s}var er=`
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
}`,tr=`
varying vec2 vUv;
uniform mat4 uInvProj;
uniform mat4 uCamWorld;
${er}
void main() {
  vec4 v = uInvProj * vec4(vUv * 2.0 - 1.0, 1.0, 1.0);
  vec3 d = normalize((uCamWorld * vec4(normalize(v.xyz / v.w), 0.0)).xyz);
  gl_FragColor = vec4(microBackground(d), FAR_DEPTH);
}`,nr=`
varying vec2 vUv;
uniform sampler2D tScene;
uniform mat4 uInvProj;
uniform mat4 uCamWorld;
uniform float uHaze;
uniform vec4 uPlumes[PLUMES]; // x, z, radius, strength
uniform vec3 uPlumeColor;
uniform vec2 uPlumeB[PLUMES]; // height of the opening, phase of the sway
uniform float uPlumeTime;
${er}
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
    vec2 ax = 0.16 * h * vec2(sin(uPlumeTime * 0.11 + B.y + h * 0.045), cos(uPlumeTime * 0.09 + B.y * 1.7 + h * 0.038));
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
}`,rr=`
varying vec3 vWorld;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWorld = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,ir=`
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
${er}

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
}`,ar=class{capacity;mesh;a=[];n=0;constructor(t,n,r=40,i=5){this.capacity=n;let a=new e,o=[],c=[];for(let e=0;e<=r;e++)for(let t=0;t<i;t++){let n=t/i*Math.PI*2;o.push(e/r,Math.cos(n),Math.sin(n))}for(let e=0;e<r;e++)for(let t=0;t<i;t++){let n=(t+1)%i,r=e*i+t,a=e*i+n,o=(e+1)*i+t,s=(e+1)*i+n;c.push(r,o,a,a,o,s)}a.setAttribute(`position`,new s(o,3)),a.setIndex(c);for(let e of[`aBase`,`aDir`,`aSide`,`aWave`,`aTint`]){let t=new at(new Float32Array(n*4),4);t.setUsage(ne),a.setAttribute(e,t),this.a.push(t)}a.instanceCount=0;let l=new _({uniforms:{...t.uniforms},defines:{FAR_DEPTH:400 .toFixed(1)},vertexShader:`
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
        ${er}
        void main() {
          vec3 n = normalize(vN);
          vec3 v = normalize(cameraPosition - vW);
          float rim = pow(1.0 - abs(dot(n, v)), 1.6);
          float back = pow(max(dot(-v, uKeyDir), 0.0), 2.0);
          float wrap = dot(n, uKeyDir) * 0.5 + 0.5;
          vec3 light = uKeyColor * (0.16 + 0.42 * wrap * wrap + 0.75 * back) + mix(uGroundColor, uSkyColor, n.y * 0.5 + 0.5) * 0.9 + uGlowColor * 0.18 * max(dot(n, uGlowDir), 0.0);
          vec3 c = vTint * light * (0.5 + 0.9 * rim);
          gl_FragColor = vec4(mix(microBackground(-v), c, 0.25 + 0.75 * vU), vZ);
        }`});this.mesh=new O(a,l),this.mesh.frustumCulled=!1,this.mesh.layers.set(b.opaque)}begin(){this.n=0}add(e){if(this.n>=this.capacity)return;let[t,n,r,i,a]=this.a,o=this.n++;t.setXYZW(o,e.base.x,e.base.y,e.base.z,e.length),n.setXYZW(o,e.dir.x,e.dir.y,e.dir.z,e.radius),r.setXYZW(o,e.side.x,e.side.y,e.side.z,e.mode),i.setXYZW(o,e.amp,e.waves,e.rate,e.phase),a.setXYZW(o,e.color.r,e.color.g,e.color.b,0)}end(){this.mesh.geometry.instanceCount=this.n;for(let e of this.a)e.needsUpdate=!0}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose()}},or=class{capacity;mesh;at;items=[];constructor(t,n,r){this.capacity=r;let i=new l(1.12,1),a=new e;a.setAttribute(`position`,i.getAttribute(`position`));let o=()=>new at(new Float32Array(r*4),4).setUsage(ne);this.at={aPos:o(),aRot:o(),aCol:o(),aCore:o()};for(let[e,t]of Object.entries(this.at))a.setAttribute(e,t);let s=new at(new Float32Array(r*3),3).setUsage(ne);a.setAttribute(`aExt`,s),a.instanceCount=0;let c=new _({side:1,uniforms:{...n.uniforms,tBackdrop:t.backdrop,uResolution:t.resolution},vertexShader:`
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
        ${er}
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
        }`});this.mesh=new O(a,c),this.mesh.frustumCulled=!1,this.mesh.layers.set(b.translucent)}update(e,t){this.items=e.slice(),this.items.sort((e,n)=>n.pos.distanceToSquared(t)-e.pos.distanceToSquared(t));let n=Math.min(this.capacity,this.items.length),r=this.mesh.geometry.getAttribute(`aExt`);for(let e=0;e<n;e++){let t=this.items[this.items.length-n+e];this.at.aPos.setXYZW(e,t.pos.x,t.pos.y,t.pos.z,t.radius),this.at.aRot.setXYZW(e,t.quat.x,t.quat.y,t.quat.z,t.quat.w),this.at.aCol.setXYZW(e,t.color.r,t.color.g,t.color.b,t.density),this.at.aCore.setXYZW(e,t.core.r,t.core.g,t.core.b,t.seed),r.setXYZ(e,t.half,t.glow,0)}for(let e of Object.values(this.at))e.needsUpdate=!0;r.needsUpdate=!0,this.mesh.geometry.instanceCount=n}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose()}},sr=(e,t,n,r)=>({n:new D(e,t,n).normalize(),d:r}),cr=[[1,1,0],[1,-1,0],[-1,1,0],[-1,-1,0],[1,0,1],[1,0,-1],[-1,0,1],[-1,0,-1],[0,1,1],[0,1,-1],[0,-1,1],[0,-1,-1]].map(([e,t,n])=>sr(e,t,n,.86)),lr=[...[[1,0],[-1,0],[0,1],[0,-1]].map(([e,t])=>sr(e,0,t,.44)),...[1,-1].flatMap(e=>[[1,0],[-1,0],[0,1],[0,-1]].map(([t,n])=>sr(t,e*.9,n,.78)))];function ur(e,t,n){let r=new l(1,t);r.deleteAttribute(`uv`),r.deleteAttribute(`normal`);let i=un(r,1e-5);r.dispose();let a=n??Array.from({length:15},()=>({n:new D(e.gauss(),e.gauss(),e.gauss()).normalize(),d:e.range(.7,.98)})),o=i.getAttribute(`position`),s=new D,c=e.int(500),u=n?new D(1,1,1):new D(e.range(.92,1.1),e.range(.8,.98),e.range(.88,1.06)),d=n?.35:1,f=n?.045:.07,p=n?1.4:1.05;for(let e=0;e<o.count;e++){s.fromBufferAttribute(o,e).normalize();let t=p;for(let e of a){let n=s.dot(e.n);if(n>.05){let r=e.d/n,i=Math.max(f-Math.abs(t-r),0)/f;t=Math.min(t,r)-i*i*f*.25}}let n=Math.atan2(s.z,s.x)/6.2832+.5,r=s.y*.5+.5;t+=ie(n,r,5,4,c)*.05*d,t-=Math.max(0,ie(n,r,9,2,c+9)-.18)*.22*d,o.setXYZ(e,s.x*t*u.x,s.y*t*u.y,s.z*t*u.z)}return i.computeVertexNormals(),i}var N=D,P=(e,n,r)=>new t(e,n,r),dr=new N(0,1,0),F=e=>new N(e.gauss(),e.gauss(),e.gauss()).normalize(),I=e=>new N(e,e,e),ei=(e,t,n)=>Math.max(t,Math.min(n,e)),ti=(e,t)=>A({vertexPars:`attribute float aH; varying float vH;`,vertexLocal:`vH = aH;`,vertexWorld:`{ float sw = smoothstep(6.0, 60.0, aH); wpos.x += sin(uTime * 0.35 + ibase.x + aH * 0.05) * sw * 2.2; wpos.z += cos(uTime * 0.28 + ibase.z + aH * 0.06) * sw * 2.2; }`,fragmentPars:`varying float vH;`,albedo:`float dc = fract(vH / ${e.toFixed(2)});
    float septum = smoothstep(0.0, 0.13, dc) * smoothstep(1.0, 0.87, dc);
    float cid = floor(vH / ${e.toFixed(2)});
    float cr = fract(sin(cid * 12.9898) * 43758.5453);
    diffuseColor.rgb *= mix(1.7, 0.8 + 0.4 * cr, septum);
    if (cr > 0.965) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.5, 0.52, 0.3), 0.7);`,normal:`normal = normalize(normal + 0.0 * vViewPosition);`,surface:`roughnessFactor = 0.22;`,final:`float edge = 1.0 - abs(dot(normal, normalize(vViewPosition)));
    outgoingLight = outgoingLight * (1.15 - 0.45 * edge) + reflectedLight.indirectDiffuse * vec3(0.8, 0.95, 0.8) * pow(edge, 2.5) * 1.6;
    ${M(`${t.toFixed(2)}`,`diffuseColor.rgb * vec3(1.1, 1.25, 0.85)`,1.6)}`}),ni=e=>({uniforms:{tBackdrop:e.backdrop,uResolution:e.resolution},fragmentPars:`uniform sampler2D tBackdrop; uniform vec2 uResolution;
    vec3 through(vec2 bend, float blur) { return textureLod(tBackdrop, clamp(gl_FragCoord.xy / uResolution + bend * vec2(uResolution.y / uResolution.x, 1.0), 0.003, 0.997), blur).rgb; }`}),ri=(e,t)=>({...e,...t,uniforms:{...e.uniforms,...t.uniforms},fragmentPars:`${e.fragmentPars??``}
${t.fragmentPars??``}`}),ii=(e,t,n)=>A(ri(ni(e.pipeline),{uniforms:{tNoise3:e.noise},vertexPars:`attribute float aH; varying float vH; varying vec3 vO, vOn;`,vertexLocal:`vH = aH; vO = position; vOn = normal;`,fragmentPars:`varying float vH; varying vec3 vO, vOn; uniform highp sampler3D tNoise3;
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
    ${M(`0.25 + 0.4 * vH`,n,2.4)}`})),ai=(e,t)=>({uniforms:{tNoise3:e},vertexPars:`varying vec3 vO;`,vertexLocal:`vO = position;`,fragmentPars:`varying vec3 vO; uniform highp sampler3D tNoise3; vec3 gGrit;`,albedo:`gGrit = texture(tNoise3, vO * ${t.scale.toFixed(3)}).rgb * 0.6 + texture(tNoise3, vO * ${(t.scale*3.7).toFixed(3)} + 0.31).rgb * 0.4;
    diffuseColor.rgb *= mix(vec3(${t.dark}), vec3(${t.light}), smoothstep(0.32, 0.68, gGrit.r));`,normal:`normal = normalize(normal + (viewMatrix * vec4(gGrit - 0.5, 0.0)).xyz * ${t.bump.toFixed(2)});`,occlusion:`smoothstep(0.2, 0.55, gGrit.g + 0.12)`});function L(e,t,n,r,i,a={}){if(!i.length){t.dispose();return}let o={cut:!0,...r},s=k(new p({metalness:0,roughness:.4,...n}),o),c=an(t,s,i,{hooks:o,cast:a.cast??!0});a.glass&&c.layers.set(b.translucent),e.scene.add(c),e.own({dispose:()=>{t.dispose(),s.dispose(),c.dispose()}})}function oi(e){let t=e.index?e.toNonIndexed():e;for(let e of Object.keys(t.attributes))e!==`position`&&e!==`normal`&&t.deleteAttribute(e);return t}function si(e,t,n,r=.92){return e.sites.every(i=>Math.hypot(y(i.x-t,e.field.size),y(i.z-n,e.field.size))>i.r*r)}var R=e=>new N(e.x,e.y+e.r*.5,e.z),ci={aragonite(e,t){let{rng:n}=e,{field:r}=e.layout,i=[];for(let e of t){let t=n.next(),a=9+e.variant%6;for(let o=0;o<a;o++){let a=o*2.4+e.spin,s=o?.35+.65*n.next():0,c=e.size*(o?n.range(.28,.82)*(1.15-.45*s):1.03),l=e.x+Math.cos(a)*s*e.r*.95,u=e.z+Math.sin(a)*s*e.r*.95,d=e.r*(o?n.range(.42,.85):1.32);i.push({pos:new N(l,r.height(l,u)-.5,u),quat:j(new N(Math.cos(a)*s*.62,1,Math.sin(a)*s*.62).add(new N(n.gauss(),0,n.gauss()).multiplyScalar(.05)).normalize(),n.range(0,6.28)),scale:new N(d,c,d*n.range(.62,1)),color:P(.95,.91-t*.1,.85-t*.24).multiplyScalar(n.range(.82,1))})}}L(e,nn(6,.14,.74),{roughness:.1},ii(e,.5,`diffuseColor.rgb`),i,{glass:!0})},brucite(e,t){let{rng:n}=e,r=[];for(let e of t){let t=new N(e.x,e.y+e.size*.3,e.z),i=13+e.variant%7;for(let a=0;a<i;a++){let i=a*2.4+e.spin,o=n.range(.05,.75),s=e.size*n.range(.24,.42)*(1.1-o*.35),c=new N(Math.cos(i),o,Math.sin(i)).normalize(),l=new N(Math.cos(i),0,Math.sin(i)).multiplyScalar(e.size*n.range(.02,.17));r.push({pos:t.clone().add(l).add(new N(0,e.size*n.range(-.12,.08),0)),quat:j(c,n.range(0,6.28)),scale:new N(s,e.size*n.range(.012,.024),s),color:P(.7,.86,.79).multiplyScalar(n.range(.72,1.02))})}}let i=new d(1,1,1,6,1).toNonIndexed();i.computeVertexNormals(),i.setAttribute(`aH`,new s(new Float32Array(i.getAttribute(`position`).count).fill(.7),1)),L(e,i,{roughness:.1},ii(e,.42,`diffuseColor.rgb * vec3(0.8, 1.0, 0.94)`),r,{glass:!0})},framboid(e,t){let{rng:n}=e,r=A({vertexPars:`attribute float aH; varying float vH;`,vertexLocal:`vH = aH;`,fragmentPars:`varying float vH;`,occlusion:`smoothstep(0.5, 1.02, vH)`});L(e,ut(460,()=>n.next()),{color:P(.8,.61,.32),roughness:.24,metalness:.96},r,t.map(e=>({pos:R(e),quat:j(F(n),n.range(0,6)),scale:I(e.r*1.04),color:P(1,1,1).multiplyScalar(n.range(.75,1.1))})))},magnetite(e,t){let{rng:n}=e,r=[];for(let e of t){let t=R(e),i=2+e.variant%3;for(let a=0;a<i;a++){let i=e.r*(a?n.range(.55,.9):1.34),o=F(n);o.y=Math.abs(o.y)*.6,r.push({pos:a?t.clone().addScaledVector(o,e.r*.85):t,quat:j(F(n),n.range(0,6.28)),scale:I(i),color:P(1,1,1).multiplyScalar(n.range(.7,1.15))})}}L(e,ui(),{color:P(.2,.2,.225),roughness:.25,metalness:.92},A({...ai(e.noise,{scale:.7,bump:.12,dark:`0.8, 0.8, 0.8`,light:`1.15, 1.12, 1.1`}),surface:`roughnessFactor = clamp(0.16 + 0.4 * smoothstep(0.45, 0.7, gGrit.b), 0.1, 1.0);`,occlusion:`1.0`}),r)},vesicle(e,t){let{rng:n}=e,r=`wpos.y += sin(uTime * 0.5 + ibase.x * 0.7 + ibase.z) * 0.16; wpos.xz += vec2(sin(uTime * 0.31 + ibase.z), cos(uTime * 0.27 + ibase.x)) * 0.12;`,i=`transformed += normal * 0.022 * (sin(uTime * 1.1 + position.y * 5.0 + position.x * 3.0) + sin(uTime * 0.8 + position.z * 6.0));`;L(e,new de(1,48,32),{color:P(.05,.06,.06),roughness:.05},A(ri(ni(e.pipeline),{vertexLocal:i,vertexWorld:r,final:`float face = abs(dot(normal, normalize(vViewPosition))), rim = smoothstep(0.62, 0.05, face), skin = smoothstep(0.34, 0.1, face) * smoothstep(-0.02, 0.06, face);
        vec3 lipid = mix(vec3(1.0, 0.86, 0.6), vec3(0.66, 0.92, 1.0), 0.5 + 0.5 * sin(vWPos.x * 0.6 + vWPos.y * 0.9 + uTime * 0.4));
        outgoingLight = through(-normal.xy * 0.045 * (1.0 - face), 0.4) * (1.0 - 0.3 * rim) + outgoingLight * (0.55 + 0.8 * rim) + lipid * (0.035 * rim + 0.2 * skin);`})),t.map(e=>({pos:R(e),quat:j(F(n),0),scale:I(e.r*1.02)})),{glass:!0,cast:!1});let a=t.filter(e=>e.variant%5<2).flatMap(e=>Array.from({length:1+e.variant%3},()=>{let t=n.range(.2,.42);return{pos:R(e).addScaledVector(F(n),e.r*(.85-t)),quat:new S,scale:I(e.r*t)}}));L(e,new de(1,28,20),{color:P(.8,.78,.68),roughness:.3},A({vertexLocal:i,vertexWorld:r,final:`if (abs(dot(normal, normalize(vViewPosition))) > 0.32) discard;`}),a,{cast:!1})},gasbubble(e,t){let{rng:n}=e;L(e,new de(1,72,48),{color:P(1,1,1),roughness:.025,metalness:1},A(ri(ni(e.pipeline),{vertexLocal:`transformed.y *= 0.94; transformed += normal * 0.012 * sin(uTime * 0.9 + position.x * 4.0 + position.z * 3.0);`,final:`float face = abs(dot(normal, normalize(vViewPosition))), mirror = smoothstep(0.72, 0.6, face);
        vec3 inside = through(normal.xy * 0.2 * (1.0 - face * face), 0.6) * vec3(0.93, 1.0, 0.97) + outgoingLight * 0.05;
        outgoingLight = mix(inside, outgoingLight * (0.75 + 0.5 * smoothstep(0.6, 0.1, face)) + inside * 0.12, mirror) + vec3(0.006, 0.012, 0.01);`})),t.map(e=>({pos:R(e),quat:new S,scale:I(e.r)})),{glass:!0,cast:!1});let r=t.filter(e=>e.size>16);if(!r.length)return;let i=r[0].r,a=Array.from({length:17},()=>ea(n,i*1.025,n.range(.16,.36))),o=on(a);for(let e of a)e.dispose();L(e,o,{roughness:.25},ti(.8,.7),r.map(e=>({pos:R(e),quat:new S,scale:I(e.r/i),color:P(.12,.36,.16)})))},rust(e,t){let{rng:n}=e,{field:r}=e.layout,i=()=>P(.62,.17,.035).lerp(n.next()<.3?P(.16,.05,.025):P(.85,.36,.08),n.next()*.75);for(let r=0;r<3;r++)L(e,ur(n,13),{roughness:.9},A(ai(e.noise,{scale:.42,bump:1.5,dark:`0.42, 0.3, 0.26`,light:`1.35, 1.2, 1.1`})),t.filter((e,t)=>t%3===r).map(e=>({pos:R(e),quat:j(F(n),n.range(0,6)),scale:new N(e.r*1.12,e.r*n.range(.85,1.05),e.r*1.06),color:i()})));let a=[];for(let e of t)for(let t=0;t<3;t++){let t=n.range(0,6.28),o=e.r*n.range(.7,1.7),s=e.x+Math.cos(t)*o,c=e.z+Math.sin(t)*o,l=n.range(5,12);a.push({pos:new N(s,r.height(s,c)-.3,c),quat:j(new N(n.gauss()*.7,1,n.gauss()*.7).normalize(),n.range(0,6.28)),scale:new N(l*.62,l,l*.62),color:i().multiplyScalar(1.15)})}L(e,oa(n),{roughness:.7,side:2},A({final:M(`0.5`,`diffuseColor.rgb * vec3(1.3, 0.9, 0.6)`,2)}),a)},gypsum(e,t){let{rng:n}=e,{field:r}=e.layout,i=[];for(let e of t){let t=6+e.variant%5,a=n.next();for(let o=0;o<t;o++){let t=o*2.4+e.spin,s=o?.3+.7*n.next():0,c=e.size*(o?n.range(.3,.8):1.04),l=e.r*(o?n.range(.8,1.35):1.75),u=e.x+Math.cos(t)*s*e.r*.8,d=e.z+Math.sin(t)*s*e.r*.8;i.push({pos:new N(u,r.height(u,d)-.5,d),quat:j(new N(Math.cos(t)*s*.85,1,Math.sin(t)*s*.85).normalize(),t+n.range(-.5,.5)),scale:new N(l,c,l*n.range(.24,.4)),color:P(.95,.93-.1*a,.84-.3*a).multiplyScalar(n.range(.8,1))})}}L(e,nn(6,.17,.9),{roughness:.05},ii(e,.86,`diffuseColor.rgb`),i,{glass:!0})},tuft(e,t){let{rng:n}=e;for(let r=0;r<2;r++){let i=t.filter((e,t)=>t%2===r);i.length&&L(e,ta(n),{roughness:.25},ti(1.3,.75),i.map(e=>({pos:new N(e.x,e.y,e.z),quat:j(dr,e.spin),scale:I(e.size),color:P(.09,.3,.15).lerp(P(.3,.24,.06),n.next()*.6).multiplyScalar(n.range(.9,1.3))})))}},testate(e,t){let{rng:n}=e;L(e,na(),{roughness:.5,side:2},A({uniforms:{tNoise3:e.noise},vertexPars:`varying vec3 vO; varying float vHole;`,vertexLocal:`vO = position;`,vertexWorld:`vHole = step(0.62, fract(ibase.x * 3.17 + ibase.z * 1.73));`,fragmentPars:`varying vec3 vO; varying float vHole; uniform highp sampler3D tNoise3;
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
        diffuseColor.rgb *= mix(0.4, 0.85 + 0.4 * texture(tNoise3, vO * 0.9).r, seam) * (gl_FrontFacing ? 1.0 : 0.3) * (1.0 + 0.8 * gRim);`,surface:`roughnessFactor = 0.34 + 0.4 * (1.0 - smoothstep(0.0, 0.16, gCell.y - gCell.x));`,normal:`normal = normalize(normal + (texture(tNoise3, vec3(floor(vO.xy * 11.0) * 0.17, floor(vO.z * 11.0) * 0.17)).rgb - 0.5) * 0.35);`,occlusion:`mix(0.45, 1.0, smoothstep(0.0, 0.2, gCell.y - gCell.x))`,final:M(`gl_FrontFacing ? 0.5 : 0.8`,`diffuseColor.rgb * vec3(1.2, 0.95, 0.6)`,1.8)}),t.map(e=>{let t=e.variant%10<7?new N(Math.cos(e.spin),n.range(-.1,.32),Math.sin(e.spin)).normalize():new N(Math.cos(e.spin)*.3,e.variant%2?1:-1,Math.sin(e.spin)*.3).normalize();return{pos:R(e).addScaledVector(t,-e.size*.42),quat:j(t,n.range(0,6.28)),scale:I(e.size),color:P(.74,.5,.24).lerp(P(.62,.6,.5),n.next()*.8)}}))},mica(e,t){let{rng:n}=e,r=[];for(let i of t){let t=i.variant%4==0,a=()=>(t?P(.17,.1,.045):P(.74,.7,.6)).multiplyScalar(n.range(.85,1.1)),o=new N(Math.cos(i.spin)*n.range(.15,.55),1,Math.sin(i.spin)*n.range(.15,.55)).normalize();r.push({pos:R(i),quat:j(o,n.range(0,6.28)),scale:new N(i.size*.5,i.size*.42,i.size*.44),color:a()});for(let t=0;t<2;t++){let t=n.range(0,6.28),o=i.size*n.range(.18,.3),s=i.x+Math.cos(t)*i.size*.5,c=i.z+Math.sin(t)*i.size*.5;r.push({pos:new N(s,e.layout.field.height(s,c)+o*.25,c),quat:j(new N(n.gauss()*.5,1,n.gauss()*.5).normalize(),t),scale:new N(o,o*.25,o),color:a()})}}L(e,ra(n),{roughness:.14},A({uniforms:{tNoise3:e.noise},vertexPars:`varying vec3 vO, vOn;`,vertexLocal:`vO = position; vOn = normal;`,fragmentPars:`varying vec3 vO, vOn; uniform highp sampler3D tNoise3; float gLine, gStain;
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
        ${M(`0.45`,`diffuseColor.rgb`,2)}`}),r)},snow(e,t){let{rng:n}=e;for(let r=0;r<2;r++)L(e,ia(n),{roughness:.85,vertexColors:!0},A({...ai(e.noise,{scale:1.4,bump:.9,dark:`0.62, 0.6, 0.5`,light:`1.2, 1.15, 1.05`}),vertexWorld:`wpos += (wpos - ibase) * 0.02 * sin(uTime * 0.6 + ibase.x + wpos.y * 0.4);`,final:M(`0.85`,`diffuseColor.rgb * vec3(1.05, 1.0, 0.85)`,1.6)}),t.filter((e,t)=>t%2===r).map(e=>({pos:new N(e.x,e.y+e.size*.06,e.z),quat:j(new N(n.gauss()*.15,1,n.gauss()*.15).normalize(),e.spin),scale:new N(e.size*.52,e.size*.36,e.size*.48),color:P(1,1,1).multiplyScalar(n.range(.85,1.1))})))},cyst(e,t){let{rng:n}=e;L(e,aa(),{roughness:.28},A(ri(ri(ai(e.noise,{scale:.8,bump:.25,dark:`0.75, 0.68, 0.6`,light:`1.15, 1.1, 1.0`}),ni(e.pipeline)),{final:`float face = abs(dot(normal, normalize(vViewPosition))), body = smoothstep(0.8, 0.74, length(vO));
        // The cell inside: a dark ball in the middle of the clear coat.
        float core = body * smoothstep(0.55, 0.85, face);
        vec3 wall = outgoingLight * (0.7 + 0.9 * pow(1.0 - face, 1.5));
        outgoingLight = mix(wall + through(-normal.xy * 0.05, 1.5) * diffuseColor.rgb * 0.95, outgoingLight * vec3(0.5, 0.6, 0.3), core * 0.7);
        ${M(`0.7`,`diffuseColor.rgb * vec3(1.2, 1.0, 0.6)`,1.6)}`})),t.map(e=>({pos:R(e),quat:j(F(n),n.range(0,6)),scale:I(e.r*1.28),color:P(.78,.52,.18).lerp(P(.5,.56,.2),n.next()*.7)})),{glass:!0})}};async function li(e){let t=new Map;for(let n of e.layout.rocks)ci[n.kind]&&t.set(n.kind,[...t.get(n.kind)??[],n]);for(let[n,r]of t)ci[n]({...e,rng:new tt(r[0].variant*31+r.length)},r),await w()}function ui(){let e=new m(1,0).getAttribute(`position`),t=[],n=(e,n,r)=>t.push(...e.toArray(),...n.toArray(),...r.toArray());for(let t=0;t<e.count;t+=3){let r=[0,1,2].map(n=>new N().fromBufferAttribute(e,t+n)),i=r[0].clone().add(r[1]).add(r[2]).divideScalar(3),a=i.clone().normalize();for(let[e,t]of[[.8,.028],[.56,.026],[.3,.024]]){let o=r.map(t=>t.clone().sub(i).multiplyScalar(e).add(i).addScaledVector(a,r[0].clone().sub(i).dot(a))),s=o.map(e=>e.clone().addScaledVector(a,t));for(let e=0;e<3;e++){let t=(e+1)%3;n(r[e],r[t],o[t]),n(r[e],o[t],o[e]),n(o[e],o[t],s[t]),n(o[e],s[t],s[e])}r=s}n(r[0],r[1],r[2])}let r=new v;return r.setAttribute(`position`,new s(t,3)),r.computeVertexNormals(),r}function di(e,t,n,r,i=1){let a=new rt(e),o=a.getLength(),s=new ae(a,n,t,r,!1),c=s.getAttribute(`position`),l=new Float32Array(c.count),u=new N,d=new N;for(let e=0;e<=n;e++){let s=e/n,f=Math.min(s,1-s)*o,p=f<t?Math.sqrt(Math.max(.02,1-(1-f/t)**2)):1;a.getPointAt(s,u);for(let t=0;t<=r;t++){let n=e*(r+1)+t;d.fromBufferAttribute(c,n).sub(u).multiplyScalar(p).add(u),c.setXYZ(n,d.x,d.y,d.z),l[n]=s*o*i}}return s.setAttribute(`aH`,new it(l,1)),s}function ea(e,t,n){let r=F(e);r.y*=.35,r.normalize();let i=new N(e.gauss(),e.gauss(),e.gauss()).cross(r).normalize(),a=new N().crossVectors(r,i),o=[],s=e.range(0,6.28),c=e.range(1.6,3.4),l=e.range(0,6),u=e.range(-.35,.35);for(let e=0;e<=12;e++){let n=s+c*e/12,d=u+.12*Math.sin(e*.9+l),f=1+.1*ei(Math.abs(e-6)-4,0,2);o.push(new N().addScaledVector(i,Math.cos(n)).addScaledVector(a,Math.sin(n)).addScaledVector(r,d).normalize().multiplyScalar(t*f))}return di(o,n,60,6)}function ta(e){let t=[];for(let n=0;n<42;n++){let r=n*2.4,i=.3*Math.sqrt((n+.5)/42),a=e.range(.55,1)*(1.05-i*.9),o=e.range(.7,2.1),s=e.range(0,.09),c=[];for(let t=0;t<=9;t++){let l=t/9,u=i*(1-l)**1.25+.012+s*Math.max(0,l-.75)*4,d=r+o*l+.35*Math.sin(l*5+n);c.push(new N(Math.cos(d)*u+e.gauss()*.006,l*a-.03,Math.sin(d)*u+e.gauss()*.006))}t.push(di(c,e.range(.009,.0145),46,6,31))}let n=on(t);for(let e of t)e.dispose();return n}function na(){let e=[[.001,0],[.1,.008],[.2,.05],[.275,.14],[.315,.27],[.32,.4],[.29,.54],[.235,.67],[.18,.78],[.15,.86],[.148,.92],[.17,.975],[.192,.995]],t=[...e].reverse().map(([e,t])=>[Math.max(.001,e-.024),t<.05?t+.026:t]),n=new rt([...e,[.186,1.006],...t].map(([e,t])=>new N(e,t,0)),!1,`catmullrom`,.35);return new r(n.getPoints(110).map(e=>new ce(Math.max(0,e.x),e.y)),72)}function ra(e){let t=[],n=Array.from({length:36},(t,n)=>{let r=n/36*6.2832;return .87/Math.cos((r+.52)%1.0472-.5236)*(1+.05*Math.sin(r*2+1)+.035*e.gauss())}),r=0,i=0,a=[];for(let t=0;t<13;t++){let o=[],s=-.11+.22*t/13,c=s+.22/13*e.range(.7,.97),l=1-.13*Math.abs(e.gauss())*(t/13)-.05*e.next();r+=e.gauss()*.012,i+=e.gauss()*.012;let u=e.next()<.4?e.int(36):-99,d=n.map((e,t)=>{let n=t/36*6.2832,a=Math.min(Math.abs(t-u),36-Math.abs(t-u)),o=e*l*(a<5?.72+.055*a:1);return[Math.cos(n)*o+r,Math.sin(n)*o+i]}),f=(e,t)=>[r+(e-r)*.6,i+(t-i)*.6];for(let e=0;e<36;e++){let[n,a]=d[e],[l,u]=d[(e+1)%36],[p,m]=f(n,a),[h,g]=f(l,u);t===12?o.push(r,c,i,l,c,u,n,c,a):o.push(p,c,m,h,c,g,n,c,a,h,c,g,l,c,u,n,c,a),t?o.push(p,s,m,n,s,a,h,s,g,h,s,g,n,s,a,l,s,u):o.push(r,s,i,n,s,a,l,s,u),o.push(n,s,a,n,c,a,l,c,u,n,s,a,l,c,u,l,s,u)}a.push(o)}for(let e of a.reverse())t.push(...e);let o=new v;return o.setAttribute(`position`,new s(t,3)),o.computeVertexNormals(),o}function ia(e){let t=[],n=[P(.6,.53,.39),P(.46,.36,.22),P(.33,.38,.15),P(.74,.71,.6)],r=(e,t)=>{let n=e.getAttribute(`position`).count,r=new Float32Array(n*3);for(let e=0;e<n;e++)t.toArray(r,e*3);return e.setAttribute(`color`,new it(r,3)),e},a=Array.from({length:16},()=>F(e).multiplyScalar(.72*Math.cbrt(e.next())));for(let o=0;o<620;o++){let s=a[o%a.length].clone().addScaledVector(F(e),.34*e.next()**.7),c=.014+.062*e.next()**3,u=oi(new l(1,c>.04?2:1)),d=u.getAttribute(`position`),f=new N,p=e.range(0,9);for(let e=0;e<d.count;e++)f.fromBufferAttribute(d,e),f.multiplyScalar(1+.16*Math.sin(f.x*4+p)*Math.sin(f.y*5+p*2)+.12*Math.sin(f.z*7+p)),d.setXYZ(e,f.x,f.y,f.z);u.applyMatrix4(new i().compose(s,j(F(e),0),new N(c*e.range(.8,1.7),c*e.range(.6,1),c))),t.push(r(u,n[Math.floor(e.next()**1.4*4)].clone().multiplyScalar(e.range(.75,1.15))))}for(let n=0;n<90;n++){let n=a[e.int(a.length)].clone().addScaledVector(F(e),.2),i=a[e.int(a.length)].clone().addScaledVector(F(e),e.range(.2,.7)),o=n.clone().lerp(i,.5).addScaledVector(F(e),.2);t.push(r(oi(new ae(new rt([n,o,i]),12,e.range(.0025,.007),4)),P(.8,.78,.66)))}let o=on(t);for(let e of t)e.dispose();let s=o.getAttribute(`position`),c=o.getAttribute(`color`);for(let e=0;e<s.count;e++){let t=.22+.78*Math.min(1,Math.max(0,(Math.hypot(s.getX(e),s.getY(e),s.getZ(e))-.25)/.7))**1.3;c.setXYZ(e,c.getX(e)*t,c.getY(e)*t,c.getZ(e)*t)}let u=un(o,1e-4);return o.dispose(),u.computeVertexNormals(),u}function aa(){let e=[oi(new l(.74,9))],t=new S,n=[[.115,-.04],[.075,.03],[.046,.1],[.032,.2],[.022,.3],[.012,.37],[5e-4,.39]].map(([e,t])=>new ce(e,t));for(let a=0;a<46;a++){let o=1-2*(a+.5)/46,s=Math.sqrt(1-o*o),c=a*2.39996,l=new N(Math.cos(c)*s,o,Math.sin(c)*s);e.push(oi(new r(n,9)).applyMatrix4(new i().compose(l.clone().multiplyScalar(.72),t.setFromUnitVectors(dr,l),new N(1,.85+.3*(a*.37%1),1))))}let a=on(e);for(let t of e)t.dispose();return a}function oa(e){let t=[],n=e.range(-.1,.1),r=e.range(-.1,.1),i=(e,t,i)=>{let a=e*19+t*Math.PI,o=.05*(1-.45*e),s=n*Math.sin(e*3.1),c=r*Math.sin(e*2.6+1);return[s+Math.cos(a)*o+-Math.sin(a)*i,e,c+Math.sin(a)*o+Math.cos(a)*i]};for(let e of[0,1])for(let n=0;n<60;n++){let r=.045*(1-n/60*.5),a=n/60,o=(n+1)/60,[s,c,l,u]=[i(a,e,-r),i(a,e,r),i(o,e,-r),i(o,e,r)];t.push(...s,...c,...l,...c,...u,...l)}let a=new v;a.setAttribute(`position`,new s(t,3));let o=un(a,1e-5);return o.computeVertexNormals(),o}var sa=class{uniforms={uKeyDir:{value:new D(.4,.8,-.45).normalize()},uSunDir:{value:new D(.4,.8,-.45).normalize()},uKeyColor:{value:new t(1,1,1)},uSkyColor:{value:new t(.1,.2,.3)},uGroundColor:{value:new t(.02,.03,.05)},uGlowColor:{value:new t(0,0,0)},uGlowDir:{value:new D(0,-1,0)},uTime:{value:0},tNoise:{value:tn()},uPixel:{value:.0014}};invProj={value:new i};camWorld={value:new i};haze={value:.02};plumes=Array.from({length:6},()=>new E(0,0,1,0));plumeColor={value:new t(1,.6,.3)};plumeSway=Array.from({length:6},()=>new ce);plumeTime={value:0};background;medium;constructor(e){this.background=oe(tr,{...this.uniforms,uInvProj:this.invProj,uCamWorld:this.camWorld},{FAR_DEPTH:400 .toFixed(1)}),this.medium=oe(nr,{...this.uniforms,tScene:{value:null},uInvProj:this.invProj,uCamWorld:this.camWorld,uHaze:this.haze,uPlumes:{value:this.plumes},uPlumeColor:this.plumeColor,uPlumeB:{value:this.plumeSway},uPlumeTime:this.plumeTime},{PLUMES:6}),this.set(e)}set(e){let t=this.uniforms;t.uSunDir.value.set(...e.keyDir).normalize(),t.uKeyDir.value.copy(t.uSunDir.value),t.uKeyColor.value.copy(e.key),t.uSkyColor.value.copy(e.sky),t.uGroundColor.value.copy(e.ground),t.uGlowColor.value.copy(e.glow),t.uGlowDir.value.set(...e.glowDir).normalize(),this.haze.value=e.haze}update(e,t){this.uniforms.uTime.value=t;let n=e.matrixWorld.elements;this.uniforms.uKeyDir.value.set(-n[8]*.74+n[0]*.42,.62-n[9]*.3,-n[10]*.74+n[2]*.42).normalize(),this.invProj.value.copy(e.projectionMatrixInverse),this.camWorld.value.copy(e.matrixWorld)}environment(e){let t=new te,n=new O(new de(10,48,24),new _({side:1,uniforms:this.uniforms,vertexShader:`varying vec3 vD; void main() { vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec3 vD; ${er} void main() { gl_FragColor = vec4(microEnv(normalize(vD)), 1.0); }`}));t.add(n);let r=new h(e),i=r.fromScene(t,.02);return r.dispose(),n.geometry.dispose(),n.material.dispose(),i.texture}dispose(){this.background.dispose(),this.medium.dispose()}},ca=new t(.16,.3,.55),la=class{pipeline;scene;field;o;world;key=new re(0xffffff,1);fill;look;dust;disposables=[];constructor(e,t,n,r){this.pipeline=e,this.scene=t,this.field=n,this.o=r,this.world=new sa({...r,glowDir:r.glowDir??[0,-1,0]}),t.environment=this.world.environment(e.renderer),t.environmentIntensity=r.ambient??1;let{key:i}=this;i.castShadow=!0,i.shadow.mapSize.setScalar(e.quality.shadowSize);let o=r.shadowBox??44;Object.assign(i.shadow.camera,{left:-o,right:o,top:o,bottom:-o,near:1,far:240}),i.shadow.bias=-6e-4,i.shadow.normalBias=.12,i.layers.enableAll(),this.fill=new a(0,0xffffff,.6),this.fill.groundColor.copy(r.bounce),this.fill.layers.enableAll(),t.add(i,i.target,this.fill),this.dust=r.dust.map(t=>new ct(e,{...t,sun:this.world.uniforms.uSunDir.value}));for(let e of this.dust)t.add(e.mesh);this.look=Object.assign(C(),{aperture:.013,maxBlur:.02,bloom:.1},r.look),this.daylight(1)}daylight(e){let{o:t,world:n}=this,r=n.uniforms,i=1-e,a=(t,n,r)=>t.setRGB(n.r*(e+i*r*ca.r),n.g*(e+i*r*ca.g),n.b*(e+i*r*ca.b));a(r.uKeyColor.value,t.key,.42),a(r.uSkyColor.value,t.sky,.6),a(r.uGroundColor.value,t.ground,.8),this.key.color.copy(r.uKeyColor.value),this.key.intensity=t.lamp*Math.PI,this.scene.environmentIntensity=(t.ambient??1)*(.12+.88*e),this.fill.intensity=.1+.5*e}own(...e){this.disposables.push(...e)}finish(e={}){let{world:t,key:n,look:r,dust:i,field:{size:a}}=this;this.scene.traverse(e=>{e instanceof O&&e.layers.mask===1&&e.layers.set(b.opaque)});let o=new ua(t);return{world:t,lamp:o,look:r,background:t.background,medium:t.medium,update(e,s,c,l){t.update(e,c),T.uTile.value=a,T.uTime.value=c,T.uEye.value.copy(e.position),n.target.position.copy(s),n.position.copy(s).addScaledVector(t.uniforms.uSunDir.value,95),n.target.updateMatrixWorld(),n.updateMatrixWorld();for(let t of i)t.update(e,l,r);o.update()},dispose:()=>{t.dispose();for(let e of[...i,...this.disposables])e.dispose()},...e}}get quality(){return this.pipeline.quality}},ua=class{world;dir;key=new t;fill=new t;loss=new D;veil=new t;constructor(e){this.world=e,this.dir=e.uniforms.uSunDir.value}update(){let{uKeyColor:e,uSkyColor:t,uGroundColor:n}=this.world.uniforms;this.key.copy(e.value).multiplyScalar(.42),this.fill.copy(t.value).add(n.value).multiplyScalar(.5),this.veil.copy(this.fill).multiplyScalar(.42),this.loss.setScalar(this.world.haze.value)}};function da(e,t,n){let r=new u(190,64);r.rotateX(Math.PI/2);let i=new _({uniforms:{...e.world.uniforms,...T,uY:{value:t},uTintC:{value:n}},side:2,vertexShader:`uniform vec3 uEye; uniform float uY; varying vec3 vW; varying float vZ;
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
      }`}),a=new O(r,i);return a.frustumCulled=!1,e.own({dispose:()=>{r.dispose(),i.dispose()}}),a}function eo(e,t,n,r,i,a){let o=[],s=0,c=-n*.4,l=new D(-t/2,c,0);for(let i=0;i<9;i++){o.push(l.clone()),s+=e.gauss()*.42;let a=i>5?r*(i-5)*.4:e.gauss()*.12;c+=t/9*a,l.add(new D(Math.cos(s),0,Math.sin(s)).multiplyScalar(t/9)),l.y=Math.max(-n,c)}let u=new rt(o),d=new ae(u,i,n,a,!1),f=d.getAttribute(`position`),p=new Float32Array(f.count),m=new D,h=new D;for(let e=0;e<=i;e++){let r=e/i,o=Math.min(r,1-r)*t,s=o<n?Math.sqrt(Math.max(.02,1-(1-o/n)**2)):1;u.getPointAt(r,m);for(let n=0;n<=a;n++){let i=e*(a+1)+n;h.fromBufferAttribute(f,i).sub(m).multiplyScalar(s).add(m),f.setXYZ(i,h.x,h.y,h.z),p[i]=r*t}}return d.setAttribute(`aH`,new it(p,1)),d}async function to(e,n,r){let{field:i}=r,a=new tt(202),o=new la(e,n,i,{keyDir:[.36,.86,-.36],key:new t(1.55,1.5,1.1).multiplyScalar(2.1),sky:new t(.2,.46,.36),ground:new t(.035,.05,.022),glow:new t(.35,.2,.04),haze:.0145,lamp:1.5,ambient:1.1,bounce:new t(.25,.36,.1),dust:[{count:1100,range:34,size:[.012,.1],colorA:new t(.85,1,.7),colorB:new t(1,.9,.6),drift:new D(.2,.08,.05),swirl:.7,brightness:1.2,haze:.02},{count:420,range:38,size:[.03,.16],colorA:new t(1,.34,.08),colorB:new t(.8,.22,.05),drift:new D(.1,-.35,.05),swirl:.6,brightness:.9,haze:.02}]}),s=await dt(`coral_ground_02`),c=await ot.create({field:i,color:s.color,detail:s.detail,repeat:34,tint:new t(.3,.42,.15),desaturate:.72,relief:.8,roughness:[.32,.8],hooks:{uniforms:{tNoise3:o.world.uniforms.tNoise},fragmentPars:`uniform highp sampler3D tNoise3;`,albedo:`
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
        diffuseColor.rgb *= mix(0.62 + 0.75 * felt, 0.92, smoothstep(0.15, 0.7, fw));`,final:M(`0.35 * gOpen`,`diffuseColor.rgb * vec3(1.0, 1.35, 0.6)`,2.2)}});n.add(c.mesh),o.own(c);let l=new D,u=new D(0,1,0),d=i.size/2,f=(e,t,n,o)=>{let s=[];for(let c=0;c<e;c++){let e=a.range(-d,d),c=a.range(-d,d);if(!si(r,e,c))continue;i.normal(e,c,l),l.lerp(u,.35).normalize();let f=a.range(...t),p=i.height(e,c);s.push({pos:new D(e,p-n*f,c),quat:new S().setFromUnitVectors(u,l).multiply(new S().setFromAxisAngle(u,a.range(0,6.28))),scale:new D(f,f,f),color:o(p)})}return s},m=e=>{let n=a.next();return(e<-5?new t(.26,.09,.15):n<.58?new t(.07,.27,.17):n<.84?new t(.2,.27,.06):new t(.36,.23,.08)).multiplyScalar(a.range(.7,1.35))},h=async(e,t,r)=>{let i={...t,cut:!0},a=k(new p({roughness:.25,metalness:0}),i),s=an(e,a,r,{hooks:i});n.add(s),o.own({dispose:()=>{e.dispose(),a.dispose(),s.dispose()}}),await w()},g=ti(1.5,.75),_=ti(.9,.6);for(let e=0;e<5;e++)await h(eo(a,a.range(46,78),a.range(1.5,2.6),.34*e*.5,72,9),g,f(34,[.75,1.3],-.6,m));for(let e=0;e<4;e++)await h(eo(a,a.range(20,34),a.range(.4,.62),.5,34,6),_,f(150,[.7,1.4],-.25,m));let v=new de(1,28,20),y={value:1},b=A({uniforms:{uDay:y},vertexPars:`uniform float uDay; varying float vRim;`,vertexWorld:`float grow = smoothstep(fract(ibase.x * 7.31) * 0.8, 1.0, uDay); wpos = ibase - vec3(uTile * floor((ibase.x - uEye.x) / uTile + 0.5), 0.0, uTile * floor((ibase.z - uEye.z) / uTile + 0.5)) + (wpos - (ibase - vec3(uTile * floor((ibase.x - uEye.x) / uTile + 0.5), 0.0, uTile * floor((ibase.z - uEye.z) / uTile + 0.5)))) * max(grow, 0.001);`,fragmentPars:`varying float vRim;`,final:`float f = 1.0 - abs(dot(normal, normalize(vViewPosition)));
      outgoingLight = outgoingLight * (0.25 + 1.3 * smoothstep(0.35, 0.8, f)) + vec3(0.02, 0.035, 0.03);`}),x=[];for(let e=0;e<130;e++){let e=a.range(-d,d),t=a.range(-d,d),n=i.height(e,t);if(n<0)continue;let r=a.range(.5,1)**2*3.4;x.push({pos:new D(e,n+r*.85,t),quat:new S,scale:new D(r,r,r)})}let C=k(new p({color:0xffffff,roughness:.03,metalness:1}),b);return n.add(an(v,C,x,{cast:!1,receive:!1})),o.own(v,C),await w(),await li({pipeline:e,scene:n,layout:r,noise:o.world.uniforms.tNoise,own:e=>o.own(e)}),n.add(da(o,78,new t(1,1,.85))),o.finish({clock(e){let t=Math.max(0,e.sun);o.daylight(t**.7),y.value=t}})}async function no(e,n,r){let{field:i}=r,a=new tt(303),s=new la(e,n,i,{keyDir:[.34,.84,-.42],key:new t(1.5,1.32,1.02).multiplyScalar(2.7),sky:new t(.2,.44,.5),ground:new t(.035,.028,.018),glow:new t(.5,.33,.14),haze:.0082,lamp:1.9,ambient:.62,bounce:new t(.7,.5,.28),dust:[{count:1200,range:36,size:[.012,.12],colorA:new t(1,.95,.8),colorB:new t(.75,.95,.8),drift:new D(.1,.04,.05),swirl:.9,brightness:1.3,haze:.02}]}),c=await dt(`moon_macro_01`),l=await dt(`coral_ground_02`),u=await ot.create({field:i,color:c.color,detail:c.detail,repeat:38,tint:new t(1.15,.8,.48),desaturate:.35,relief:1.3,roughness:[.3,.9],hooks:{albedo:`
        // Biofilm fills the gaps between the grains.
        float gap = smoothstep(0.75, 0.3, gOpen + (gCol.a - 0.5) * 0.4);
        diffuseColor.rgb = mix(diffuseColor.rgb * vec3(0.5, 0.52, 0.46), vec3(0.05, 0.05, 0.02), gap * 0.85);
        float patchy = smoothstep(0.45, 0.8, vnoise(vWPos.xz * 0.045));
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.55, 0.8, 0.35), patchy * 0.7);`,surface:`roughnessFactor = mix(roughnessFactor, 0.25, smoothstep(0.7, 0.3, gOpen));`,final:M(`0.3 * gOpen`,`diffuseColor.rgb`,2.4)}});n.add(u.mesh),s.own(u);let d=r.rocks.filter(e=>e.kind===`grain`),f=i.size/2,m=new t(.95,.93,.88),h=new t(.92,.66,.4),g=e=>e<15?m.clone().lerp(h,e<9?e*.03:(e-8)*.14):e<16?new t(.52,.22,.2):e<17?new t(.07,.07,.08):e<18?new t(.34,.4,.3):new t(.86,.68,.6),_=()=>new S().setFromEuler(new o(a.range(0,6.28),a.range(0,6.28),a.range(0,6.28))),v=e.quality.shadowSize>=2048?22:14,y=[];for(let e=0;e<5;e++){y.push({geo:ur(a,v),glassy:!0,items:d.filter((t,n)=>n%5===e).map(e=>({pos:new D(e.x,e.y+e.r*.5,e.z),quat:_(),scale:new D(e.r,e.r,e.r).multiplyScalar(1.04),color:g(e.variant%20)}))});let t=[];for(let e=0;e<150;e++){let e=a.range(-f,f),n=a.range(-f,f),o=2.2+6.5*a.next()**1.7;si(r,e,n)&&t.push({pos:new D(e,i.height(e,n)-o*a.range(.05,.5),n),quat:_(),scale:new D(o,o,o),color:g(a.int(20)).multiplyScalar(a.range(.7,1.05))})}y.push({geo:ur(a,7),items:t,glassy:!1}),await w()}for(let[e,n,i]of[[`garnet`,cr,1.12],[`zircon`,lr,1.25]]){let o=r.rocks.filter(t=>t.kind===e).map(n=>{let r=a.next();return{pos:new D(n.x,n.y+n.r*.5,n.z),quat:_(),scale:new D(n.r,n.r,n.r).multiplyScalar(i),color:e===`garnet`?new t(.4+.2*r,.12+.2*r,.17+.2*r):new t(.95,.76+.12*r,.55+.25*r)}});o.length&&y.push({geo:ur(a,v,n),items:o,glassy:!0,gem:!0})}for(let{geo:t,items:r,glassy:i,gem:a}of y){let o=A({cut:!0,uniforms:{tDet:{value:c.detail},tCol:{value:c.color},tFilm:{value:l.color},tBackdrop:e.backdrop,uResolution:e.resolution,tNoise3:s.world.uniforms.tNoise},vertexPars:`varying vec3 vO, vOn${a?`, vIn`:``};`,vertexLocal:`vO = position * 2.0; vOn = normal;`,vertexWorld:a?`vIn = wpos - ibase; vIn.xz -= uTile * floor(vIn.xz / uTile + 0.5);`:``,fragmentPars:`varying vec3 vO, vOn${a?`, vIn`:``}; uniform sampler2D tDet, tCol, tFilm, tBackdrop; uniform vec2 uResolution; uniform highp sampler3D tNoise3;
        vec4 gd; float gFilm;
        vec4 tri(sampler2D t, vec3 p, vec3 w) { return texture2D(t, p.zy) * w.x + texture2D(t, p.xz) * w.y + texture2D(t, p.xy) * w.z; }`,albedo:`
        vec3 tw = pow(abs(normalize(vOn)), vec3(5.0)); tw /= tw.x + tw.y + tw.z;
        gd = tri(tDet, vO * 0.42, tw);
        vec4 gc = tri(tCol, vO * 0.42, tw);
        float cloud = texture(tNoise3, vO * 0.32).r;
        // Bacteria and algae settle where the surface is pitted.
        gFilm = smoothstep(0.5, 0.72, texture(tNoise3, vO * 0.21 + 0.3).g + (0.5 - gd.w) * 0.5) * 0.85;
        vec3 fl = tri(tFilm, vO * 0.6, tw).rgb;
        ${a?`vec3 gemK = diffuseColor.rgb; gFilm *= 0.35;`:``}
        diffuseColor.rgb *= (0.42 + 0.35 * gc.r) * (0.75 + 0.5 * cloud);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.16, 0.2, 0.05) * (0.4 + 1.6 * fl.g), gFilm);`,surface:`roughnessFactor = mix(${a?`0.06 + 0.22 * gd.z`:`0.12 + 0.5 * gd.z`}, 0.6, gFilm);`,normal:`normal = normalize(normal + (gd.x - 0.5) * ${a?`0.3`:`1.5`} * normalize(dFdx(vViewPosition) + 1e-6) + (gd.y - 0.5) * ${a?`0.3`:`1.5`} * normalize(dFdy(vViewPosition) + 1e-6));`,occlusion:`(0.55 + 0.45 * gd.w)`,final:`
        // Quartz is glass with a scratched skin: part of what you see is the light behind it.
        vec2 suv = gl_FragCoord.xy / uResolution;
        float face = abs(dot(normal, normalize(vViewPosition)));
        vec3 behind = textureLod(tBackdrop, clamp(suv - normal.xy * ${a?`0.2`:`0.16`} * vec2(uResolution.y / uResolution.x, 1.0), 0.003, 0.997), ${a?`1.4 + 1.6`:`3.2 + 1.5`} * gd.z).rgb;
        float clearK = ${i?`1.0`:`0.0`} * (1.0 - gFilm) * smoothstep(0.05, 0.5, max(diffuseColor.r, diffuseColor.b)) * (0.25 + 0.4 * face);
        outgoingLight = mix(outgoingLight, behind * (0.35 + diffuseColor.rgb * 1.5) + outgoingLight * 0.4, clearK);
        ${a?`
        // Light that has crossed a gem has lost every colour but one, and the more of it the longer the way: pale at the rim, deep in the middle.
        float way = clamp(2.0 * dot(vIn, normalize(cameraPosition - vWPos)), 5.0, 44.0);
        // Facets on the far side throw it back, so the inside is broken into bright and dark patches.
        vec3 far = reflect(normalize(vViewPosition), normal);
        float glint = smoothstep(0.38, 0.8, texture(tNoise3, vO * 0.3 + far * 0.55).g) * (0.35 + 0.65 * smoothstep(0.3, 0.7, texture(tNoise3, vO * 0.9 + far * 0.8).r));
        vec3 body = pow(max(gemK, vec3(0.004)), vec3(way / 17.0));
        vec3 shine = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
        outgoingLight = mix(behind * body * (0.6 + 1.1 * glint) + shine * 1.3 + (outgoingLight - shine) * body * (0.4 + 0.7 * glint), outgoingLight, gFilm);`:M(`0.75 * (1.0 - 0.5 * gFilm)`,`diffuseColor.rgb * vec3(1.1, 0.95, 0.75)`,1.4)}`}),u=k(new p({roughness:.4,metalness:0}),o),d=an(t,u,r,{hooks:o});i&&d.layers.set(b.translucent),n.add(d),s.own({dispose:()=>{t.dispose(),u.dispose(),d.dispose()}}),await w()}return await li({pipeline:e,scene:n,layout:r,noise:s.world.uniforms.tNoise,own:e=>s.own(e)}),n.add(da(s,ro,new t(1,1,1))),s.finish({clock:e=>s.daylight(Math.max(0,e.sun)**.7)})}var ro=74;async function io(e,n,r){let i=r.field,o=new tt(77),c=new sa({keyDir:[.42,.7,-.58],key:new t(1.5,1.4,1.22).multiplyScalar(2.2),sky:new t(.07,.2,.27),ground:new t(.05,.035,.03),glow:new t(1.6,.62,.2),glowDir:[-.55,-.62,-.35],haze:.017});c.plumeColor.value.set(1,.52,.2),n.environment=c.environment(e.renderer),n.environmentIntensity=.9;let l=new re(0xffffff,1);l.color.setRGB(1.5,1.4,1.22),l.intensity=1.7*Math.PI,l.castShadow=!0,l.shadow.mapSize.setScalar(e.quality.shadowSize),Object.assign(l.shadow.camera,{left:-42,right:42,top:42,bottom:-42,near:1,far:220}),l.shadow.bias=-6e-4,l.shadow.normalBias=.12,l.layers.enableAll();let u=new a(0,0xff8a45,.5);u.layers.enableAll(),n.add(l,l.target,u);let f=await dt(`coral_mud_01`),m=await ot.create({field:i,color:f.color,detail:f.detail,repeat:26,tint:new t(.46,.43,.4),desaturate:.55,relief:1.15,roughness:[.35,.95],hooks:{albedo:`
        // Iron sulfide stains the hollows black, carbonate whitens the domes.
        float sul = smoothstep(0.62, 0.28, gOpen + (gCol.a - 0.5) * 0.7);
        diffuseColor.rgb = mix(diffuseColor.rgb * 1.25, vec3(0.018, 0.016, 0.017), sul * 0.92);
        float rust = smoothstep(0.5, 0.75, vnoise(vWPos.xz * 0.06)) * (1.0 - sul);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.35, 0.72, 0.34), rust * 0.6);`,surface:`float wet = smoothstep(0.62, 0.28, gOpen + (gCol.a - 0.5) * 0.7); roughnessFactor = mix(roughnessFactor, 0.3, wet * 0.8); metalnessFactor = wet * 0.55;`}});n.add(m.mesh);let h=new D,g=(e,t,n)=>(i.normal(e,t,h),new D(e,i.height(e,t)-n,t)),_=i.size/2,v=()=>{let e=o.range(-_,_),t=o.range(-_,_);return si(r,e,t,1.1)?[e,t]:v()};await w();let y=[];for(let e=0;e<105;e++){let[e,n]=v(),r=o.next()<.22?2.1:1,a=12+o.int(24);i.normal(e,n,h);let s=h.clone(),c=o.next();for(let i=0;i<a;i++){let i=o.range(0,6.283),a=Math.sqrt(o.next())*2.2*r,l=g(e+Math.cos(i)*a,n+Math.sin(i)*a,.3),u=new D(Math.cos(i)*a*.42,1,Math.sin(i)*a*.42).add(new D(o.gauss(),o.gauss()*.4,o.gauss()).multiplyScalar(.2)).normalize().lerp(s,.45).normalize(),d=o.range(3.2,10)*r*(1.15-a/(3.6*r)),f=o.range(.45,1.05)*Math.sqrt(r);y.push({pos:l,quat:j(u,o.range(0,6.28)),scale:new D(f,d,f*o.range(.6,1)),color:new t(.9,.84-c*.14,.76-c*.3).multiplyScalar(o.range(.75,1))})}}let x=st(`0.3 + 0.7 * vH`,`diffuseColor.rgb * vec3(1.05, 0.95, 0.8)`);n.add(an(nn(6,.16,.72),k(new p({roughness:.2,metalness:0}),x),y,{hooks:x})),await w();let S=[];for(let e=0;e<62;e++){let[e,n]=v(),r=9+o.int(14);for(let i=0;i<r;i++){let r=g(e+o.gauss()*1.7,n+o.gauss()*1.7,-.5),i=new D(o.gauss(),o.gauss()*.35,o.gauss()).normalize(),a=o.range(1.1,3.1);S.push({pos:r,quat:j(i,o.range(0,6.28)),scale:new D(a,o.range(.12,.3),a),color:new t(.72,.86,.8).multiplyScalar(o.range(.7,1))})}}let E=new d(1,1,1,6,1).toNonIndexed();E.computeVertexNormals();let ee=E.getAttribute(`position`).count;E.setAttribute(`aH`,new s(new Float32Array(ee).fill(.6),1));let te=st(`0.75`,`diffuseColor.rgb * vec3(0.7, 1.0, 0.9)`);n.add(an(E,k(new p({roughness:.16,metalness:0}),te),S,{hooks:te})),await w();let ne=[];for(let e=0;e<34;e++){let[e,t]=v(),n=2+o.int(5);for(let r=0;r<n;r++){let n=o.range(.7,2.2),r=g(e+o.gauss()*3,t+o.gauss()*3,-n*.55);ne.push({pos:r,quat:j(new D(o.gauss(),o.gauss(),o.gauss()).normalize(),o.range(0,6)),scale:new D(n,n,n)})}}let ie=A({vertexPars:`attribute float aH; varying float vH;`,vertexLocal:`vH = aH;`,fragmentPars:`varying float vH;`,occlusion:`smoothstep(0.45, 1.05, vH)`});n.add(an(ut(110,()=>o.next()),k(new p({color:new t(.78,.6,.32),roughness:.28,metalness:.95}),ie),ne,{hooks:ie}));let ae=[];await w(),await li({pipeline:e,scene:n,layout:r,noise:c.uniforms.tNoise,own:e=>ae.push(e)});let oe=new ct(e,{count:1500,range:34,size:[.012,.11],colorA:new t(1,.9,.75),colorB:new t(.7,.9,1),drift:new D(.12,.5,.05),swirl:.6,brightness:1.5,sun:c.uniforms.uSunDir.value,haze:.02});n.add(oe.mesh);let se=C();se.aperture=.013,se.maxBlur=.02,se.bloom=.1,n.traverse(e=>{e instanceof O&&e!==oe.mesh&&e.layers.mask===1&&e.layers.set(b.opaque)});let ce=new ua(c);return{world:c,lamp:ce,look:se,background:c.background,medium:c.medium,clock(e){c.plumeTime.value=e.t,r.plumes.forEach((t,n)=>{let r=t.x-i.size*Math.round((t.x-T.uEye.value.x)/i.size),a=t.z-i.size*Math.round((t.z-T.uEye.value.z)/i.size);c.plumes[n].set(r,a,t.width,.16*ue(t,e)),c.plumeSway[n].set(i.height(t.x,t.z),t.phase)})},update(e,t,n,r){c.update(e,n),T.uTile.value=i.size,T.uTime.value=n,T.uEye.value.copy(e.position),l.target.position.copy(t),l.position.copy(t).addScaledVector(c.uniforms.uSunDir.value,90),l.target.updateMatrixWorld(),l.updateMatrixWorld(),oe.update(e,r,se),ce.update()},dispose(){c.dispose(),m.dispose(),oe.dispose();for(let e of ae)e.dispose()}}}var z={nucleus:1,mitochondrion:2,chloroplast:3,vacuole:4,lipid:5,prey:6,granule:7,thylakoid:8},ao=()=>({halfAxis:.35,taperFront:.08,taperRear:.12,flatten:0,wobble:.08,wobbleFreq:1.6,tint:new t(.75,.86,.72),absorb:new t(.1,.05,.08),rim:new t(.95,1,1),density:.55,granules:.9,nucleoid:1,noiseScale:1,bump:.16,gloss:.6,lattice:0,capsule:0,nucleoidColor:new t(.95,.72,.5),ior:1.09,wall:0,wallTint:new t(.9,.62,.28)}),oo=new l(1.08,3),so=class{mesh;form;organelles=[];pods=[0,1,2,3].map(()=>new E(0,0,0,0));prey=new E(0,0,0,0);stuff=new E(0,0,0,1);divide=0;split=0;bendY=0;bendZ=0;glow=0;glowTint=new t(1,.2,.1);max;tmp=new D;constructor(e,t,n=ao(),r=16){this.form=n,this.max=r;let a=e=>Array.from({length:e},()=>new E(0,0,0,0)),o=new _({vertexShader:rr,fragmentShader:ir,side:1,defines:{STEPS:e.quality.cellSteps,ORGANELLES:r},uniforms:{...t.uniforms,uToLocal:{value:new i},uToWorld:{value:new i},uViewProj:{value:new i},uView:{value:new i},uScale:{value:1},tBackdrop:e.backdrop,uResolution:e.resolution,uTint:{value:n.tint},uAbsorb:{value:n.absorb},uRimColor:{value:n.rim},uNucleoidColor:{value:n.nucleoidColor},uInside:{value:new E},uSurface:{value:new E},uSplit:{value:0},uIor:{value:1.09},uWall:{value:new E},uBound:{value:2},uGlow:{value:0},uGlowTint:{value:this.glowTint},uBody:{value:new E},uMotion:{value:new E},uDivide:{value:0},uPods:{value:this.pods},uPrey:{value:this.prey},uStuff:{value:this.stuff},uOrgA:{value:a(r)},uOrgB:{value:a(r)},uOrgC:{value:a(r)},uOrgCount:{value:0}}});this.mesh=new O(oo,o),this.mesh.layers.set(b.translucent),this.mesh.frustumCulled=!1}update(e,t,n,r){let i=this.form,a=this.mesh.material.uniforms,o=1.25+i.halfAxis+this.divide*.6+i.wobble;for(let e of this.pods)e.w>0&&(o=Math.max(o,Math.hypot(e.x,e.y,e.z)+e.w*1.4));this.prey.w>0&&(o=Math.max(o,Math.hypot(this.prey.x,this.prey.y,this.prey.z)+this.prey.w*1.6));let s=a.uToWorld.value;this.tmp.setScalar(n),s.compose(e,t,this.tmp),a.uToLocal.value.copy(s).invert(),a.uViewProj.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),a.uView.value.copy(r.matrixWorldInverse),a.uScale.value=n,a.uBound.value=o,this.mesh.position.copy(e),this.mesh.quaternion.copy(t),this.mesh.scale.setScalar(n*o),a.uBody.value.set(i.halfAxis,i.taperFront,i.taperRear,i.flatten),a.uMotion.value.set(i.wobble,i.wobbleFreq,this.bendY,this.bendZ),a.uInside.value.set(i.density,i.granules,i.nucleoid,i.noiseScale),a.uSurface.value.set(i.bump,i.gloss,i.lattice,i.capsule),a.uDivide.value=this.divide,a.uSplit.value=this.split,a.uIor.value=i.ior,a.uWall.value.set(i.wallTint.r,i.wallTint.g,i.wallTint.b,i.wall),a.uGlow.value=this.glow;let c=this.tmp.copy(r.position).applyMatrix4(a.uToLocal.value),l=this.organelles.filter(e=>e.radius>.001);l.length>this.max&&(l=l.sort((e,t)=>t.radius-e.radius).slice(0,this.max));let u=l.sort((e,t)=>t.pos.distanceToSquared(c)-e.pos.distanceToSquared(c)),d=a.uOrgA.value,f=a.uOrgB.value,p=a.uOrgC.value;u.forEach((e,t)=>{d[t].set(e.pos.x,e.pos.y,e.pos.z,e.radius),f[t].set(e.axis.x,e.axis.y,e.axis.z,e.stretch),p[t].set(e.color.r,e.color.g,e.color.b,e.kind)}),a.uOrgCount.value=u.length}dispose(){this.mesh.material.dispose()}},B=(e,t,n)=>e+(t-e)*n,co=e=>e*e*(3-2*e),lo=.38,V=.9,uo=(e,t)=>({c:B(e*.5,e*.4+1.02,t),h:B(e*.5,e*.4,t),r:B(1,V,t)});function es(e){let t=new Map;for(let n of e)t.set(n.kind,(t.get(n.kind)??0)+1);return new Set([...t].filter(([,e])=>e===1).map(([e])=>e))}var ts=e=>e<0?-1:1;function ns(e,t,n,r,i){let{c:a,h:o}=uo(t,r),s=es(e),c=co(r);for(let l of e){if(s.has(l.kind)){if(n<=0){i(l,1);continue}let e=l.radius>.6&&l.kind!==z.nucleus,s=B(t*.5*n,a,r);for(let t of[1,-1]){let r=t>0?1:co(Math.min(1,n/.35));i({...l,pos:new D(l.pos.x*B(1,.7,c)+t*s,l.pos.y*B(1,.88,c),l.pos.z*B(1,.88,c)),radius:l.radius*r*B(1,e?V:.86,c),stretch:e?B(l.stretch,1+o/V,Math.max(n*.5,c)):l.stretch},t)}continue}let e=ts(l.pos.x),u=Math.abs(l.pos.x),d=B(u-t*.5,(2*u/(t+1)-1)*(o+.45),c);i(r>0?{...l,pos:new D(e*(a+d),l.pos.y*B(1,.84,c),l.pos.z*B(1,.84,c))}:l,e)}}function rs(e,t,n,r,i){let a=ts(e.x),o=Math.abs(e.x)+r*Math.min(1,Math.abs(e.x)/Math.max(.3,n)),s=n+r;if(i<=0)return e.x=a*o,a;let c=uo(s,i),l=co(i),u=B(o-s*.5,(2*o/(s+1)-1)*(c.h+c.r)*.98,l),d=Math.min(.999,Math.max(0,o-s)),f=Math.min(c.r,Math.max(0,Math.abs(u)-c.h)),p=Math.sqrt(1-d*d),m=Math.sqrt(Math.max(0,c.r*c.r-f*f)),h=Math.min(1.6,m/Math.max(.06,p)),g=Math.sign(u)*f/c.r-d;return t.x+=a*g,t.normalize(),e.set(a*(c.c+u),e.y*h,e.z*h),a}function is(e,t,n,r){let i=ts(e.x),a=t+n;return e.x+=i*(n*Math.min(1,Math.abs(e.x)/Math.max(.3,t))+uo(a,r).c-a*.5),i}var as=e=>({...e,tint:e.tint.clone(),absorb:e.absorb.clone(),rim:e.rim.clone(),nucleoidColor:e.nucleoidColor.clone(),wallTint:e.wallTint.clone()});function os(e,t,n){let r=e.form,i=r.halfAxis+lo,{c:a}=uo(i,1),o=as(r),s=e=>e.set((e.x-t*a)/V,e.y/V,e.z/V);Object.assign(o,{halfAxis:i*.4/V-n*lo,taperFront:t>0?r.taperFront/V:0,taperRear:t<0?r.taperRear/V:0,wobble:r.wobble/V});let c={...e,form:o,organelles:[],hairs:[],others:[],at:e.at.clone(),scale:e.scale*V};ns(e.organelles,i,1,1,(e,n)=>{n===t&&c.organelles.push({...e,pos:s(e.pos.clone()),radius:e.radius/V})});for(let n of e.hairs){let e=n.base.clone(),i=n.dir.clone();rs(e,i,r.halfAxis,.38,1)===t&&c.hairs.push({...n,base:s(e),dir:i,length:n.length/V,radius:n.radius/V,amp:n.amp/V})}for(let n of e.others){let e=n.pos.clone();is(e,r.halfAxis,.38,1)===t&&c.others.push({...n,pos:e.setX(e.x-t*a)})}return c}var ss=e=>Math.ceil(e.others.length/2);function cs(e,t,n,r,i){let a=new Set(e),o=[];for(let e of[.02,1/0])for(let s of e===1/0?o.splice(0):t){let t=null,c=e;for(let e of a){let i=n(e)===n(s)?r(e,s):1/0;i<c&&([t,c]=[e,i])}t&&a.delete(t),t||e===1/0?i(t,s):o.push(s)}for(let e of a)i(e,null)}var ls=class{to;now;steps=[];constructor(e,t,n,r){this.to=t;let{steps:i}=this,a=as(e.form),o=this.now={...t,form:a,organelles:[],hairs:[],others:[],at:e.at.clone()},s=(e,t,n,r=!1)=>i.push(i=>{e.lerpVectors(t,n,i),r&&(e.lengthSq()>1e-4?e.normalize():e.copy(n))}),c=(e,t,n)=>i.push(r=>void e.lerpColors(t,n,r)),l=(e,t,n,r)=>i.push(i=>{for(let a of r)e[a]=B(t[a],n[a],i)}),u=e.form,d=t.form;l(a,u,d,Object.keys(d).filter(e=>typeof d[e]==`number`));for(let e of[`tint`,`absorb`,`rim`,`nucleoidColor`,`wallTint`])c(a[e],u[e],d[e]);l(o,e,t,[`pods`,`scale`,`spin`]),s(o.at,e.at,t.at),cs(e.organelles.filter(e=>e.radius>.01),t.organelles,e=>e.kind,(e,t)=>e.pos.distanceTo(t.pos)+Math.abs(e.radius-t.radius),(e,t)=>{let n=e??{...t,radius:0},r=t??{...e,radius:0},i={...r,pos:n.pos.clone(),axis:n.axis.clone(),color:n.color.clone()};o.organelles.push(i),l(i,n,r,[`radius`,`stretch`]),s(i.pos,n.pos,r.pos),s(i.axis,n.axis,r.axis.dot(n.axis)<0?r.axis.clone().negate():r.axis,!0),c(i.color,n.color,r.color)}),t.hairs=t.hairs.slice(),cs(e.hairs.filter(e=>e.length>.02),t.hairs.slice(),e=>e.mode,(e,t)=>e.base.distanceTo(t.base)+Math.abs(e.length-t.length)*.25+e.dir.distanceTo(t.dir)*.1,(e,i)=>{if(e&&i){let a=t.hairs.indexOf(i);i=t.hairs[a]={...i,phase:e.phase+n*(e.rate-i.rate)+r*(e.idle-i.idle)}}let a=e??{...i,length:0},u=i??{...e,length:0},d={...u,base:a.base.clone(),dir:a.dir.clone(),side:a.side.clone(),color:a.color.clone()};o.hairs.push(d),l(d,a,u,[`length`,`radius`,`amp`,`waves`]),s(d.base,a.base,u.base),s(d.dir,a.dir,u.dir,!0),s(d.side,a.side,u.side,!0),c(d.color,a.color,u.color)}),t.others=t.others.slice(),cs(e.others.filter(e=>e.radius>.01),t.others.slice(),()=>0,(e,t)=>e.pos.distanceTo(t.pos)+Math.abs(e.radius-t.radius),(e,n)=>{e&&n&&(n=t.others[t.others.indexOf(n)]={...n,seed:e.seed});let r=e=>({...e,radius:0,pos:e.pos.clone().multiplyScalar(.8)}),i=e??r(n),a=n??r(e),u={...a,pos:i.pos.clone(),axis:i.axis.clone(),color:i.color.clone(),core:i.core.clone()};o.others.push(u),l(u,i,a,[`radius`,`half`,`density`]),s(u.pos,i.pos,a.pos),s(u.axis,i.axis,a.axis,!0),c(u.color,i.color,a.color),c(u.core,i.core,a.core)}),this.set(0)}set(e){let t=co(Math.min(1,Math.max(0,e)));for(let e of this.steps)e(t)}},us=(e,n,r)=>new t(e,n,r),ds=new D,ec=new D,tc=new D,nc=new D,rc=new S,ic=new D(1,0,0),H=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},ac={cyst:{round:1,wall:1},zygote:{round:1,wall:1},slow:{round:.8,wall:.3},shell:{round:0,wall:0}},oc=[0,.5,.25,.75],sc=class{cell;body;morph=null;done=1;pace=1;angle=0;lastPhase=0;lastTime=0;growth=NaN;quat=new S;centre=new D;meal={kind:z.prey,pos:new D,radius:0,axis:ic.clone(),stretch:1,color:us(.62,.8,.5)};viral;odd=0;constructor(e,t,n,r){let i=n.form;this.cell=new so(e,t,{...i,tint:i.tint.clone(),absorb:i.absorb.clone(),rim:i.rim.clone(),nucleoidColor:i.nucleoidColor.clone(),wallTint:i.wallTint.clone()},r?30:18),this.body=n,this.viral=Array.from({length:r?7:0},(e,t)=>{let n=t*2.4,r=1-2*(t+.5)/7,i=Math.sqrt(1-r*r);return{kind:z.granule,pos:new D(r*.5,Math.cos(n)*i*.45,Math.sin(n)*i*.45),radius:0,axis:ic.clone(),stretch:1,color:us(1,.35,.75)}})}become(e,t=0){this.morph=t>0?new ls(this.body,{...e},this.lastPhase,this.lastTime):null,this.done=0,this.pace=1/Math.max(.01,t),this.wear(this.morph?.now??e)}begin(e,t,n){return this.odd=t-.5,this.growth=this.lastPhase=NaN,this.angle=n*2.4,this.cell.stuff.set(n*37.1%512,n*11.7%512,n*23.3%512,1),this.become(e),this}wear(e){let t=this.cell.form,{form:n}=this.body=e;for(let e of[`tint`,`absorb`,`rim`,`nucleoidColor`,`wallTint`])t[e].copy(n[e]);this.odd&&t.tint.offsetHSL(this.odd*.05,0,this.odd*.07);for(let e of[`flatten`,`wobbleFreq`,`granules`,`nucleoid`,`noiseScale`,`bump`,`gloss`,`lattice`,`capsule`,`ior`])t[e]=n[e]}halve(e,t,n=this){let{x:r,y:i,z:a,w:o}=n.stuff,{c:s,r:c}=uo(n.body.form.halfAxis+lo,1);this.morph=null,this.growth=t,this.cell.stuff.set((r+e*s*o)%512,i,a,o*c),this.wear(os(n.body,e,t))}get stuff(){return this.cell.stuff}like(e){return[this.angle,this.lastPhase,this.lastTime,this.growth]=[e.angle,e.lastPhase,e.lastTime,e.growth],this.quat.copy(e.quat),this}draw(e,t,r,i){let{cell:a}=this,o=Math.min(.1,Math.max(0,e.time-this.lastTime));if(this.lastTime=e.time,this.morph){if(this.done+=o*this.pace,this.morph.set(this.done),a.stuff.w+=(1-a.stuff.w)*Math.min(1,this.done),this.done>=1){let{to:e}=this.morph;this.morph=null,a.stuff.w=1,this.wear(e)}else this.wear(this.morph.now)}let s=this.body,c=s.way===`split`,l=e.growth??0;this.growth=Number.isNaN(this.growth)||l>this.growth?l:this.growth+(l-this.growth)*(1-Math.exp(-o*2));let u=e.phase-this.lastPhase;this.lastPhase=e.phase,Math.abs(u)<3&&(this.angle+=u*.22*s.spin),le(...e.h,this.quat).multiply(rc.setFromAxisAngle(ic,this.angle));let d=e.size*s.scale,f=this.growth*lo,p=c?e.divide??0:0;this.centre.copy(s.at).multiplyScalar(e.size).applyQuaternion(this.quat).add(e.pos);let m=e.shut??0,h=m*(e.round??1),g=a.form,_=s.form;g.halfAxis=n.lerp(_.halfAxis+f,.06+f*.4,h),g.taperFront=_.taperFront*(1-h),g.taperRear=_.taperRear*(1-h),g.wobble=_.wobble*(1-h),g.wall=m*(e.wall??0),g.density=_.density*(1+.5*g.wall),a.split=H(.45,.95,this.growth),a.divide=p,a.glow=e.glow??0,e.tint&&a.glowTint.copy(e.tint),a.bendZ=n.clamp(e.bend*.03,-.14,.14)/(.6+a.form.halfAxis);let v=(a.organelles.length=0,a.organelles),y=t=>void v.push(e.swell&&t.kind===z.vacuole?{...t,radius:t.radius*(1+.55*e.swell)}:t);if(c&&a.split>0&&h<.5)ns(s.organelles,g.halfAxis,a.split,p,y);else for(let e of s.organelles)y(e);if(e.virus)for(let[t,n]of this.viral.entries())n.radius=.1*H(t*.5,t*.5+1.5,e.virus),v.push(n);let b=e.prey??0;if(b>.01){let t=e.digest??1,r=n.lerp(a.form.halfAxis+.95,.12,H(0,.4,t)),i=Math.min(.55,b/s.scale)*(1-.35*t);this.meal.pos.set(r,0,0),this.meal.radius=i,v.push(this.meal),a.prey.set(r,0,0,t<.45?i:0)}else a.prey.set(0,0,0,0);for(let t=0;t<4;t++){let n=a.pods[t],r=s.pods*(1-m)*(1-H(0,.35,p));if(r<=.02){n.set(0,0,0,0);continue}let i=e.time*(.35+.5*e.effort)+t*1.9,o=H(-.5,.9,Math.sin(i)),c=t*1.7+Math.floor((i+1.57)/6.283)*2.3,l=.4+.5*Math.min(1,e.effort);ds.set(l,Math.cos(c)*.42,Math.sin(c)*.8).normalize();let u=(.75+1.15*o*r)*(1+a.form.halfAxis*.4);n.set(ds.x*u,ds.y*u,ds.z*u,(.34+.12*(1-o))*Math.min(1,r*2)*.8)}a.mesh.visible=!0,a.update(this.centre,this.quat,d,t);let x=e.size*34+14,C=(1-m)*(1-H(.8*x,x,t.position.distanceTo(e.pos))),w=s.hairs.length<36?1:e.detail??1,T=1+.6*(1-w);if(C>.05)for(let[t,n]of s.hairs.entries()){let i=n.length>1.05||n.mode<2?1:Math.min(1,(w-oc[t&3])*5);i<=0||(rs(ec.copy(n.base),tc.copy(n.dir),s.form.halfAxis,f,p),ec.multiplyScalar(d).applyQuaternion(this.quat).add(this.centre),r.add({base:ec,dir:tc.applyQuaternion(this.quat),side:nc.copy(n.side).applyQuaternion(this.quat),length:n.length*d*C*i,radius:n.radius*d*T,amp:n.amp*d,waves:n.waves,rate:0,phase:n.phase+e.phase*n.rate+e.time*n.idle,mode:n.mode,color:n.color}))}let E=s.way===`break`?ss(s):1/0,ee=s.way===`break`?1.3*s.scale*H(0,1,e.divide??0):0;for(let[t,n]of s.others.entries()){let r=n.pos.clone();p>0&&is(r,s.form.halfAxis,f,p),t>=E&&(r.x-=ee),i.push({pos:r.multiplyScalar(e.size).applyQuaternion(this.quat).add(e.pos),quat:new S().setFromUnitVectors(ic,ds.copy(n.axis).normalize()).premultiply(this.quat),radius:n.radius*e.size,half:n.half,color:n.color,core:n.core,density:n.density,seed:n.seed??.5,glow:(e.glow??0)*.6})}}hide(){this.cell.mesh.visible=!1}dispose(){this.cell.mesh.removeFromParent(),this.cell.dispose()}},U=(e,n,r)=>new t(e,n,r),W=(e,t,n)=>new D(e,t,n),G=W(1,0,0);function K(e,t,n,r=.94){let i=(t*2-1)*(e.halfAxis+1),a=Math.max(0,Math.abs(i)-e.halfAxis),o=Math.sqrt(Math.max(0,1-a*a)),s=W(Math.sign(i)*a,Math.cos(n)*o,Math.sin(n)*o).normalize(),c=i>0?1-e.taperFront*(i/(e.halfAxis+1)):1+e.taperRear*(i/(e.halfAxis+1));return{p:W(i,Math.cos(n)*o*c,Math.sin(n)*o*c).multiplyScalar(r),n:s}}function cc(e,t=0){let n=Math.abs(e.y)<.9?W(0,1,0):W(0,0,1);return n.addScaledVector(e,-n.dot(e)).normalize().applyAxisAngle(e,t)}var q=(e,t,n)=>({base:e,dir:t.clone().normalize(),side:cc(t.clone().normalize()),length:1,radius:.03,amp:.1,waves:1,rate:1,idle:0,phase:0,mode:2,color:U(1,.96,.88),...n}),J=(e,t,n,r,i=G.clone(),a=1)=>({kind:e,pos:t,radius:n,axis:i,stretch:a,color:r});function lc(e,t,n){for(let r=0;r<t;r++){let i=r*2.39996+.4,a=.3+.5*Math.sqrt((r+.5)/t),o=W(-(e.form.halfAxis+.8),Math.cos(i)*.3,Math.sin(i)*.3);e.hairs.push(q(o,W(-1,Math.cos(i)*a,Math.sin(i)*a),{mode:0,phase:r*.7,...n}))}}function uc(e,t,n){for(let r=0;r<t;r++){let{p:i,n:a}=K(e.form,.12+.72*((r+.5)/t),r*2.39996);e.hairs.push(q(i,a.clone().multiplyScalar(.75).add(W(-1,0,0)),{mode:0,phase:r*.9,...n}))}}function dc(e,t,n,r,i=.7,a=1.5){for(let o=0;o<n;o++){let s=.5-.5*Math.cos(Math.acos(1-2*((o+t.next())/n))),{p:c,n:l}=K(e.form,s,o*2.39996+t.range(-.3,.3));e.hairs.push(q(c,l.clone().add(W(t.gauss(),t.gauss(),t.gauss()).multiplyScalar(.22)),{mode:2,phase:t.range(0,6),idle:1,rate:0,length:t.range(i,a),radius:.018,amp:.16,...r}))}}var el=U(.72,.62,.95),tl=U(1,.56,.3),nl=U(.2,.72,.16),rl=U(.16,.62,.4);function il(e,t,n){let r=e.form.halfAxis,i=[],a=(n,a,o,s,c=!1)=>{let l=W(0,0,0),u=-1e9;for(let e=0;e<24;e++){let e=W(t.range(-r-.62,r+.62),t.gauss()*.4,t.gauss()*.4),n=Math.max(0,Math.abs(e.x)-r),o=Math.hypot(n,e.y,e.z);if(o+a*.8>.86)continue;let s=Math.min(...i.map(t=>t.p.distanceTo(e)-t.r-a),1)+(c?o*.5:0);s>u&&([u,l]=[s,e])}i.push({p:l,r:a}),e.organelles.push(J(n,l,a,o.clone().multiplyScalar(t.range(.85,1.12)),W(t.gauss()+1,t.gauss(),t.gauss()).normalize(),s))},o=n.nucleus??.4;if(o>0){let t=W(-.12-r*.25,.08,.05);i.push({p:t,r:o}),e.organelles.push(J(z.nucleus,t,o,el.clone(),G.clone(),1.12))}for(let e=0;e<n.chloro;e++)a(z.chloroplast,t.range(.24,.31),nl,1.5,!0);for(let e=0;e<n.mito;e++)a(z.mitochondrion,t.range(.13,.17),tl,1.9);for(let e=0;e<n.vesicles;e++)a(z.vacuole,t.range(.12,.22),U(.8,.95,1),1);for(let e=0;e<n.lipid;e++)a(z.lipid,t.range(.06,.1),U(1,.88,.45),1)}var al=e=>({form:e,organelles:[],hairs:[],others:[],pods:0,at:W(0,0,0),scale:1,spin:1,way:`split`});function ol(e,t,n){let r=ao(),i=al(r);if(r.halfAxis=e===`luca`?.2:e===`archaeon`?.06:.3,e===`luca`){if(r.wobble=.46,r.wobbleFreq=1.5,r.taperFront=r.taperRear=.04,r.tint=U(1,.66,.34),r.absorb=U(.2,.42,.7),r.rim=U(1.05,1.12,1.05),r.density=1.7,r.granules=2,r.nucleoid=2.6,r.nucleoidColor=U(.55,.95,1.25),r.bump=.26,r.gloss=.7,t(`etherLipids`)&&(r.rim=U(1.12,.92,.6),r.wobble=.3,r.gloss=.8),t(`esterLipids`)&&(r.rim=U(.75,.98,1.2),r.wobble=.55),t(`tetraether`)&&(r.rim=U(1.3,.8,.35),r.wobble=.16,r.gloss=.95),t(`hydFast`)&&(r.tint=U(.9,.78,.6)),t(`hydScarce`)&&(r.tint=U(.7,.8,.85)),t(`hyd2`)&&(r.density+=.12),t(`carbon`)&&(r.density+=.15,r.noiseScale=1.25),t(`ribosomes`)&&(r.granules=3.4),t(`sLayer`)&&(r.lattice=1,r.wobble=.07),t(`murein`)&&(r.halfAxis+=.42,r.wobble=.02,r.taperFront=r.taperRear=.02,r.gloss=.75),t(`skeleton`)&&(r.halfAxis+=.3,r.taperFront=.16),t(`photosystem`)&&(r.tint=U(.5,.86,.45),r.absorb=U(.42,.12,.4),i.organelles.push(J(z.thylakoid,W(0,0,0),.86,U(.3,.75,.32),G.clone(),1+r.halfAxis))),t(`gyrase`)&&(r.tint=U(1.15,.4,.2),r.absorb=U(.1,.52,.8),r.nucleoid=3.4,r.nucleoidColor=U(1.35,.8,.35)),t(`sulfur`))for(let e=0;e<7;e++)i.organelles.push(J(z.granule,W((e/3-1)*(.5+r.halfAxis),Math.cos(e*2.4)*.5,Math.sin(e*2.4)*.5),.15,U(1.3,1.1,.25)));if(t(`clasps`)&&(r.lattice=Math.max(r.lattice??0,.5),r.gloss=.95),t(`lamp`)&&r.tint.lerp(U(.45,.62,.3),.5),dc(i,n,92,{radius:.013,amp:.1},.22,.62),t(`pili`)&&dc(i,n,22,{radius:.022,amp:.3},1.1,2),t(`archaellum`)&&lc(i,5,{length:3.6,radius:.026,amp:.2,waves:2.6,rate:5,idle:5,color:U(1,.86,.6)}),t(`flagellum`)&&uc(i,8,{length:4.6,radius:.03,amp:.3,waves:2.4,rate:7,idle:6}),t(`chemo`))for(let e=0;e<4;e++)i.organelles.push(J(z.granule,W(r.halfAxis+.7,Math.cos(e*1.57)*.24,Math.sin(e*1.57)*.24),.09,U(.6,.9,1)))}else if(e===`archaeon`){r.rim=U(1.2,1,.86),r.tint=U(1,.62,.52),r.absorb=U(.16,.5,.56),r.wobble=.5,r.wobbleFreq=2.1,r.density=1.5,r.granules=1.6,r.nucleoid=2,r.nucleoidColor=U(.7,.86,1.25),t(`actin`)&&(r.wobble=.75,i.pods=.25),t(`tubulin`)&&(r.halfAxis+=.35,r.taperFront=.2),t(`coat`)&&(r.lattice=1,r.wobble=.08,r.halfAxis+=.2,r.bump=.3),t(`sugars`)&&(r.capsule=.7),t(`peptides`)&&(r.density+=.4),t(`slow`)&&(r.granules=.5),(t(`sod`)||t(`catalase`))&&(r.tint=U(1,.72,.36),r.absorb=U(.12,.36,.7)),t(`breathe`)&&(r.tint=U(1,.4,.34),r.absorb=U(.1,.8,.8)),t(`histones`)&&(r.nucleoid=3,r.nucleoidColor=U(.86,.66,1.3)),dc(i,n,34,{radius:.014,amp:.14},.25,.7);for(let e=0;e<5;e++){let{n:t}=K(r,n.range(.1,.9),e*2.5+.7);i.others.push({pos:t.clone().multiplyScalar(n.range(.98,1.1)),axis:t,radius:n.range(.14,.24),half:0,color:U(1,.7,.58),core:U(.9,.7,.6),density:.9})}if(t(`arms`)||dc(i,n,3,{radius:.05,amp:.5,color:U(1,.8,.68)},1.2,1.9),t(`arms`))for(let e=0;e<9;e++){let{p:t,n:a}=K(r,n.range(.1,.9),e*2.4);i.hairs.push(q(t,a,{mode:2,length:n.range(2.2,3.6),radius:.085,amp:.55,idle:.8,rate:.2,phase:n.range(0,6),color:U(1,.88,.68)}))}if(t(`escrt`))for(let e=0;e<7;e++){let{n:t}=K(r,n.next(),e*1.9);i.others.push({pos:t.clone().multiplyScalar(n.range(1.3,2.4)),axis:t,radius:n.range(.13,.24),half:0,color:U(1,.9,.7),core:U(.9,.8,.6),density:.3})}if(t(`syntrophy`))for(let e=0;e<4;e++){let{n:t}=K(r,n.range(.2,.8),e*1.57+.5);i.others.push({pos:t.clone().multiplyScalar(1.42),axis:cc(t,e),radius:.42,half:.9,color:U(.6,.85,.9),core:U(.5,.75,1),density:.8})}}else{r.tint=U(.36,.82,.66),r.absorb=U(.72,.1,.34),r.rim=U(.72,1,1),r.density=.72,r.wobble=.03,r.gloss=.8;let e=t(`antenna`)?U(.1,.7,.62):rl;if(t(`antenna`)&&(r.tint=U(.24,.78,.74),r.absorb=U(.95,.12,.26)),t(`carotenoids`)&&(r.tint=U(.8,.72,.26),r.absorb=U(.3,.18,.75),r.rim=U(1.1,.95,.6)),t(`sunscreen`)&&(r.absorb=U(.35,.3,.8),r.rim=U(1.15,.85,.4),r.capsule=Math.max(r.capsule,.5)),t(`slime`)&&(r.capsule=1),t(`survive`)&&(r.bump=.05,r.gloss=1,r.rim.multiplyScalar(1.2)),t(`copies`)&&(r.nucleoid=1.7),t(`lens`)&&(r.gloss=1,r.halfAxis=.05),i.organelles.push(J(z.thylakoid,W(0,0,0),.88,e,G.clone(),1+r.halfAxis)),t(`carboxysome`))for(let e=0;e<5;e++)i.organelles.push(J(z.granule,W((e-2)*.24,n.gauss()*.2,n.gauss()*.2),.11,U(.9,.95,.6)));if(t(`vesicles`))for(let e=0;e<6;e++)i.organelles.push(J(z.vacuole,W(n.gauss()*.4,n.gauss()*.34,n.gauss()*.34),.15,U(1,1,1),G.clone(),2.2));if(t(`leaky`))for(let e=0;e<6;e++)i.others.push({pos:W(n.gauss(),n.gauss(),n.gauss()).normalize().multiplyScalar(n.range(1.25,1.7)),axis:G.clone(),radius:.08,half:0,color:U(1,.95,.8),core:U(1,1,.9),density:.4});if(t(`filament`)||t(`nitrogen`)){i.spin=0,i.way=`break`;let n=t(`filament`)?7:3;for(let a=1;a<=n;a++){let n=t(`nitrogen`)&&a===2;i.others.push({pos:W(-a*(2*r.halfAxis+1.72),.05*a*Math.sin(a),.12*a*Math.cos(a*.7)),axis:G.clone(),radius:n?1.15:1,half:r.halfAxis,color:n?U(.85,.9,.5):r.tint.clone(),core:n?U(.9,.9,.6):e.clone(),density:n?.35:1.15})}}if(t(`toxin`))for(let e=0;e<5;e++)i.organelles.push(J(z.granule,W(n.gauss()*.4,n.gauss()*.3,n.gauss()*.3),.08,U(.85,.4,1)));dc(i,n,12,{length:.7,radius:.012,color:U(.8,1,.95)})}if(t(`granules`)||t(`hoard`))for(let e=0;e<4;e++)i.organelles.push(J(z.granule,W((e-1.5)*.42*(.5+r.halfAxis),n.gauss()*.24,n.gauss()*.24),n.range(.11,.17),U(1,.86,.5)));return i}function sl(e,t,n){let r=ao(),i=al(r);if(r.nucleoid=0,r.wobble=.1,r.density=.34,r.noiseScale=1.5,r.halfAxis=.25,e===`protist`){if(r.tint=U(.9,.86,.68),r.absorb=U(.14,.14,.24),r.halfAxis=.5,r.taperRear=.42,r.wobble=.34,r.density=.62,i.pods=.42,i.spin=.15,il(i,n,{mito:t(`mitochondria`)?9:4,vesicles:t(`lysosome`)?4:1,chloro:t(`stolen`)?4:0,lipid:t(`cyst`)?5:1}),t(`stolen`)&&(r.absorb=U(.3,.06,.26)),t(`sterols`)&&(r.wobble=.55,r.rim=U(.9,1.05,1.1)),t(`mouth`)&&(r.taperFront=.3,r.halfAxis=.6),t(`shell`)&&(i.pods=0,r.lattice=1,r.bump=.4,r.wobble=0,r.tint=U(1,.76,.42),r.rim=U(1.2,.95,.6),r.density=.6),t(`matrix`)&&(r.capsule=.8),t(`cyst`)&&(r.gloss=.9),t(`harpoons`))for(let e=0;e<26;e++){let{p:t,n:a}=K(r,n.range(.05,.95),e*2.4,.9);i.hairs.push(q(t,a,{length:.3,radius:.04,amp:0,phase:e,color:U(1,1,.9)}))}if(t(`pseudopods`)&&(i.pods=1,r.wobble=.2,i.spin=0),t(`glue`))for(let e=0;e<8;e++){let{p:t,n:a}=K(r,n.next(),e*.8);i.hairs.push(q(t,a,{length:.24,radius:.06,amp:.05,phase:e,color:U(1,.85,.7)}))}if(t(`cilia`)){i.spin=.5,i.pods=0,r.wobble=.12;for(let e=0;e<13;e++)for(let t=0;t<14;t++){let n=(e+.5)/13,{p:a,n:o}=K(r,n,(t+e%2*.5)/14*6.283),s=G.clone().multiplyScalar(-1).addScaledVector(o,o.x).normalize();i.hairs.push({...q(a,o,{mode:3,length:.52,radius:.017,rate:3,idle:9,phase:-n*9-t*.12}),side:s})}}else{if(t(`collar`))for(let e=0;e<30;e++){let t=e/30*6.283;i.hairs.push(q(W(r.halfAxis+.72,Math.cos(t)*.52,Math.sin(t)*.52),W(1,Math.cos(t)*.42,Math.sin(t)*.42),{length:1.1,radius:.022,amp:.03,phase:e,color:U(.95,1,1)}))}if(!t(`pseudopods`)||t(`whip`)){let e=t(`whip`)?1.45:1;if(t(`collar`))i.hairs.push(q(W(r.halfAxis+.85,0,0),G,{mode:1,length:3,radius:.045,amp:.42,waves:1.6,rate:4,idle:7}));else{let t=W(r.halfAxis+.45,.2,.74);i.hairs.push(q(t,W(.95,.5,.3),{mode:1,length:2.5*e,radius:.04,amp:.36,waves:1.3,rate:4,idle:7})),i.hairs.push(q(t,W(-.62,.2,.85),{mode:1,length:3*e,radius:.045,amp:.3,waves:1.5,rate:4,idle:6,phase:2}))}}}}else{r.tint=U(.55,.85,.38),r.absorb=U(.55,.06,.62),r.rim=U(.9,1.1,.85),r.wobble=.04;let e=t(`chlB`)?U(.14,.78,.1):t(`screen`)?U(.46,.55,.14):nl;if(il(i,n,{mito:3,vesicles:1,chloro:0,lipid:t(`bitter`)?4:1,nucleus:.3}),i.organelles.unshift(J(z.chloroplast,W(-.22,0,0),.78,e,G.clone(),1.06)),i.organelles.push(J(z.vacuole,W(r.halfAxis+.5,.18,0),.13,U(1,1,1))),t(`pyrenoid`)&&i.organelles.push(J(z.granule,W(-.5,.05,0),.24,U(.8,.95,.6))),t(`starch`))for(let e=0;e<6;e++)i.organelles.push(J(z.granule,W(n.gauss()*.35,n.gauss()*.3,n.gauss()*.3),.1,U(1,1,.95)));t(`eyespot`)&&i.organelles.push(J(z.lipid,W(.18,.55,.5),.13,U(1,.25,.05))),t(`screen`)&&(r.absorb=U(.3,.2,.75)),t(`cellulose`)&&(r.wobble=0,r.gloss=.95,r.rim=U(1.1,1.25,1),r.bump=.06),t(`zygote`)&&(r.bump=.5,r.lattice=.6,r.rim=U(1.3,.95,.5),r.tint=U(.75,.72,.25)),t(`eggs`)&&(r.halfAxis=.1);let a=t(`twin`)?2:1;for(let e=0;e<a;e++){let n=a===1?0:e?1:-1,[o,s]=a===1?[W(r.halfAxis+.4,.1,.76),W(-.3,.2,1)]:[W(r.halfAxis+.9,0,n*.14),W(.75,0,n*.8)];i.hairs.push(q(o,s,{mode:1,length:t(`twin`)?3.4:2.3,radius:.045,amp:.4,waves:1.1,rate:3,idle:6,phase:e*Math.PI}))}let o=(t,n,r=G.clone(),i=.12)=>({pos:t,axis:r,radius:n,half:i,color:U(.6,.9,.4),core:e.clone(),density:1.2});if(t(`rolling`)){i.spin=.35,i.way=`bud`,i.scale=.2,i.at.set(.95,0,0);for(let e=0;e<90;e++){let n=1-2*(e+.5)/90,r=Math.sqrt(1-n*n),a=e*2.39996,s=W(Math.cos(a)*r,n,Math.sin(a)*r);i.others.push(o(s.clone().multiplyScalar(1.05),t(`soma`)&&e%9==0?.13:.075,s,0))}for(let e=0;e<4;e++)i.others.push(o(W(n.gauss()*.3,n.gauss()*.3,n.gauss()*.3),.24,G.clone(),0));i.hairs.length=0}else if(t(`joined`)||t(`clump`)){let e=t(`joined`),n=t(`apical`)?13:7;i.scale=e?.62:.6,i.spin=0,i.way=e?`break`:`bud`;for(let t=1;t<=n;t++)if(!e){let e=t*2.4,r=1-2*t/(n+1),a=Math.sqrt(1-r*r);i.others.push(o(W(Math.cos(e)*a,r,Math.sin(e)*a).multiplyScalar(.98),.56))}else if(t<=7)i.others.push(o(W(-t*1.32,Math.sin(t*.5)*.12*t,0),.6-t*.01,G.clone(),.45));else{let e=t-7,n=e%2?1:-1,r=2+Math.floor(e/2)*2,a=W(.6,.75*n,.35*n).normalize();i.others.push(o(W(-r*1.32,.2,0).addScaledVector(a,1.1+(e>3?1.1:0)),.5,a,.4))}}}return i}function cl(e,t){let n=e=>t.includes(e),r=new tt(91),i=e===`luca`||e===`archaeon`||e===`cyano`?ol(e,n,r):sl(e===`alga`?`alga`:`protist`,n,r);return i.others.forEach((e,t)=>e.seed=t*.618%1),i}function ll(e,t){let n=new tt(t),r=e=>t=>e.includes(t);if(e===`flagellate`){let e=sl(`protist`,r([`whip`,`mouth`]),n);return e.form.tint=U(.9,.78,.62),e}if(e===`ciliate`){let e=sl(`protist`,r([`cilia`,`mouth`,`lysosome`,`mitochondria`]),n);e.form.halfAxis=.8,e.form.tint=U(.8,.84,.72),e.form.density=.42,e.hairs.length=0;for(let t=0;t<19;t++)for(let n=0;n<15;n++){let r=(t+.5)/19,{p:i,n:a}=K(e.form,r,(n+t%2*.5)/15*6.283);e.hairs.push({...q(i,a,{mode:3,length:.34,radius:.012,rate:3,idle:10,phase:-r*14-n*.12}),side:G.clone().multiplyScalar(-1).addScaledVector(a,a.x).normalize()})}return e}if(e===`amoeba`){let e=sl(`protist`,r([`pseudopods`,`lysosome`,`mitochondria`,`cyst`]),n);return e.form.halfAxis=.3,e.form.flatten=.35,e.form.density=.4,e.form.granules=1.5,e.hairs.length=0,e}let i=sl(`protist`,r([`pseudopods`,`whip`,`lysosome`,`mitochondria`]),n);return i.form.tint=U(.92,.8,.7),i}var ul=new D(1,0,0),dl=new D,eu=new t(.5,.85,1.3),tu=2.4,nu=5,ru=.3,iu=.7,au=5,ou=6,su=6,cu=1.6,lu=e=>7+e.form.halfAxis*2.6*e.scale,uu=class{pipeline;scene;world;follow=new se;reach=7;members=new Map;leavers=[];spare=[];body=null;size=NaN;constructor(e,t,n){this.pipeline=e,this.scene=t,this.world=n}actor(e,t,n){let r=this.spare.pop();return r||(r=new sc(this.pipeline,this.world,e,!0),this.scene.add(r.cell.mesh)),r.begin(e,t,n)}release(e){e.hide(),this.spare.push(e)}member(e,t){let n={p:e,actor:t,at:new D,slip:new D,grown:1,detail:.25,young:e.young,next:null,due:0,secs:0,flash:0,meal:1,gone:0};return this.members.set(e.id,n),n}adopt(e,t,n,r){let i=this.body=cl(e.lineage.id,t),a=this.members.get(e.you.id);if(r&&!this.members.size){let t=[...r.members.values()].filter(e=>!e.gone).sort((e,t)=>e.at.distanceToSquared(r.follow.pos)-t.at.distanceToSquared(r.follow.pos)),n=e.you;for(let[r,i]of e.family.entries()){let a=t[r];if(!a)break;let o=this.member(i,this.actor(a.actor.body,i.hue,i.id).like(a.actor));o.actor.stuff.copy(a.actor.stuff),o.grown=a.grown,r&&o.slip.copy(a.at).sub(t[0].at).sub(dl.set(y(i.x-n.x,e.tile),i.y-n.y,y(i.z-n.z,e.tile)))}Object.assign(this,{size:e.traits.size,reach:r.reach})}for(let t of this.members.values())t.next=n?i:null,t.secs=n,t.due=a?Math.min(cu,t.at.distanceTo(a.at)/su/e.traits.size):0,n||t.actor.become(i);if(!n||Number.isNaN(this.size)){this.size=e.traits.size,this.reach=this.wide(e);for(let e of this.members.values())e.grown=1}}wide(e){return Math.max(lu(this.body),1.95*e.flock.loose)}roll(e,t){let{members:n}=this,r=this.body;for(let r of[...n.values()]){if(r.gone||r.p.young===r.young)continue;let i=e.family.find(e=>e.mother===r.p.id&&!n.has(e.id));r.young=r.p.young,this.part(e,t,r,i)}for(let t of e.family)n.has(t.id)||(this.member(t,this.actor(r,t.hue,t.id)).detail=0);if(n.size===e.family.length)return;let i=new Set(e.family.map(e=>e.id));for(let[e,t]of n)i.has(e)||t.gone||(t.p.alive?this.drop(e):t.gone=.001)}drop(e){this.release(this.members.get(e).actor),this.members.delete(e)}part(e,t,n,r){let{actor:i,p:a,at:o}=n,s=i.body,c=n.next??this.body,l=this.size*n.grown,u=dl.set(a.hx,a.hy,a.hz).clone(),d=Math.sin(a.phase*7+a.id)<0?-1:1;!r&&this.leavers.length>=ou&&this.release(this.leavers.shift().actor);let f=r?.hue??a.hue,p=r?.id??a.id+.5,m=this.actor(s,f,p).like(i),h=o.clone(),g=n.grown,_=l;if(s.way===`bud`)h.addScaledVector(dl.copy(ul).applyQuaternion(i.quat),l*1.4),m.become(c),_=l*ru,g=ru;else if(s.way===`break`){let e=ss(s),t=s.others[e]?.pos.x??-1;h.addScaledVector(dl.copy(ul).applyQuaternion(i.quat),(t-1.3*s.scale)*l),m.become({...s,others:s.others.slice(0,Math.max(0,s.others.length-e-1))}),i.become({...s,others:s.others.slice(0,e)}),m.become(c,tu),i.become(c,tu)}else{let e=uo(s.form.halfAxis+lo,1).c*l*s.scale,t={body:s,stuff:i.stuff.clone()};m.halve(-1,0,t),i.halve(1,0,t),n.slip.addScaledVector(u,e),h.addScaledVector(u,-e),m.become(c,tu),i.become(c,tu)}if(n.next&&Object.assign(n,{next:null,flash:1}),r){let e=this.member(r,m);Object.assign(e,{grown:g,detail:n.detail,young:r.young}),e.slip.copy(h).sub(t.at(r,dl));return}let v=3.4+l;this.leavers.push({way:new lt(e,h,u,this.follow.eye,_,a.phase,{cruise:v,turn:2.6*d,rise:.14,wait:.3}),actor:m})}update(e,t,n,r,i,a,o){let{members:s,follow:c}=this,{dt:l}=r,u=e.you;if(c.begin(t,n),!this.body)return;this.roll(e,t);let d=1-Math.exp(-l*1.4);this.size+=(e.traits.size-this.size)*d,this.reach+=(this.wide(e)-this.reach)*d;let f=[...s.values()].sort((e,t)=>e.at.distanceToSquared(n.position)-t.at.distanceToSquared(n.position)),p=s.size<4,m=e.posture?.id??``,h=H(0,1,e.fold),g=ac[m];for(let[s,d]of f.entries()){let{p:f,actor:_}=d,v=f===u;if(d.next&&(d.due-=l)<=0&&(_.become(d.next,d.secs),d.next=null,d.flash=1),d.flash=Math.max(0,d.flash-l/1.3),d.slip.multiplyScalar(Math.exp(-l*2.6)),d.grown=Math.min(1,d.grown+l/nu*(.35+d.grown)),d.detail+=((v||p?1:s<7?.5:.25)-d.detail)*(1-Math.exp(-l*3)),d.gone&&(d.gone+=l),d.gone>(f.end===`eaten`||f.end===`virus`?.16:iu)){this.drop(f.id);continue}v?c.shown.copy(d.at.copy(c.pos).add(d.slip)):t.at(f,d.at).add(d.slip),(f.handling>d.meal||f.handling===0)&&(d.meal=Math.max(.2,f.handling));let y=d.gone/iu,b=+!f.alive,x=v?r.pain:0,S=_.body.way===`split`&&!d.next&&f.alive,C=e.held&&e.holder===f;_.draw({pos:d.at.clone(),h:[f.hx,f.hy,f.hz],size:this.size*d.grown*(1+(f.hue-.5)*.14)*(1-.85*y*y)*(1+.1*Math.sin(Math.PI*f.gulp)),phase:f.phase,effort:f.effort,bend:f.bend,time:r.time+f.id*1.7,growth:f.biomass,divide:S?H(.86,1,f.biomass):0,glow:Math.max(x,b*.5*(1-y),.42*Math.sin(Math.PI*d.flash)**2),tint:x>0||b?r.painTint:eu,prey:C?e.held.size/e.traits.size:f.prey,digest:C?.3:1-f.handling/d.meal,virus:f.virus,detail:d.detail,...g?{shut:h,...g}:{},...m===`vesicles`?{swell:h}:{}},n,v?i:a,o)}c.end(e,t,l),this.leavers=this.leavers.filter(({way:t,actor:i})=>{let s=Math.min(1,au-t.t);return!t.step(e,n.position,l,!0)||s<=0?(this.release(i),!1):(i.draw({pos:t.pos,h:[t.h.x,t.h.y,t.h.z],size:t.size*s,phase:t.phase,effort:Math.min(1,t.speed*.25),bend:0,time:r.time,growth:.12,detail:.25},n,a,o),!0)})}scale(e){return this.size/e.traits.size}dispose(){for(let e of[...[...this.members.values()].map(e=>e.actor),...this.leavers.map(e=>e.actor),...this.spare])e.dispose();this.members.clear(),this.leavers=[],this.spare.length=0}},du=3,ed=class{mesh;m=new i;q=new S;s=new D;c=new t;constructor(){let e=k(new p({color:new t(.7,.86,1),emissive:new t(.2,.36,.5),roughness:.35}),A({vertexPars:`attribute float aH; varying float vH;`,vertexLocal:`vH = aH; { float far = dot(position, position); transformed += far * 0.09 * vec3(sin(uTime * 0.7 + position.y * 3.0 + aH * 0.4), cos(uTime * 0.55 + position.z * 3.2 + aH * 0.3), sin(uTime * 0.62 + position.x * 2.8)); }`,fragmentPars:`varying float vH;`,albedo:`float turn = 0.5 + 0.5 * sin(vH * 34.0); diffuseColor.rgb *= mix(0.45, 1.15, turn);`,final:`outgoingLight *= 0.55 + 0.75 * turn;`}));this.mesh=new f(td(),e,du),this.mesh.frustumCulled=!1,this.mesh.layers.set(b.opaque)}begin(){this.mesh.count=0}add(e,t,n,r,i){let a=this.mesh.count;a>=du||(this.mesh.count=a+1,this.q.setFromAxisAngle(this.s.set(Math.sin(n*40),1.4,Math.cos(n*31)).normalize(),n*6+i*.05),this.mesh.setMatrixAt(a,this.m.compose(e,this.q,this.s.setScalar(t*(1-.75*r)))),this.mesh.setColorAt(a,this.c.setScalar(1+.9*r)))}end(){this.mesh.visible=this.mesh.count>0,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose()}};function td(){let e=new tt(94),t=[],n=D;for(let r=0;r<38;r++){let i=1-2*(r+.5)/38,a=Math.sqrt(1-i*i),o=r*2.39996,s=new n(Math.cos(o)*a,i,Math.sin(o)*a),c=new n(e.gauss(),e.gauss(),e.gauss()).cross(s).normalize(),l=new n().crossVectors(s,c),u=e.range(.5,1),d=u*e.range(.16,.34),f=e.range(1,3),p=Array.from({length:11},(t,r)=>{let i=r/11,a=Math.sin(i*Math.PI*2)*d,o=.12+(1-Math.cos(i*Math.PI*2))*.5*u;return s.clone().multiplyScalar(o).addScaledVector(c,a*Math.cos(o*f)).addScaledVector(l,a*Math.sin(o*f)).add(new n(e.gauss(),e.gauss(),e.gauss()).multiplyScalar(.035))}),m=new rt(p,!0),h=new ae(m,84,.0105,5,!0),g=h.getAttribute(`position`).count,_=new Float32Array(g),v=m.getLength();for(let e=0;e<g;e++)_[e]=Math.floor(e/6)/84*v*3+e%6/5*.09;h.setAttribute(`aH`,new it(_,1)),t.push(h)}let r=on(t);for(let e of t)e.dispose();return r}var Y=(e,n,r)=>new t(e,n,r),X=new D,Z=new D,nd=new D,Q=new D,$=new D,rd=new S,id={cyano:Y(.66,.4,.84),alga:Y(.9,.74,.26)},ad=Y(.8,.82,.66);function od(){let e=[new l(.62,0).scale(1,1.18,1).translate(0,1.35,0),new d(.13,.13,1.1,8,1).translate(0,.15,0).toNonIndexed(),new d(.3,.3,.12,6,1).translate(0,-.45,0).toNonIndexed()];for(let t=0;t<6;t++){let n=t/6*6.283,r=new d(.035,.035,.95,4,1).translate(0,.47,0).rotateZ(-.75).translate(.2,-.45,0).rotateY(n).toNonIndexed(),i=new d(.03,.02,1.15,4,1).translate(0,-.57,0).rotateZ(.32).translate(.85,.24,0).rotateY(n).toNonIndexed();e.push(r,i)}for(let t of e)t.deleteAttribute(`uv`);let t=on(e);return t.computeVertexNormals(),t}var sd=[[Y(1,.36,.24),Y(1,.62,.3)],[Y(.86,.3,.86),Y(1,.55,.72)],[Y(1,.62,.14),Y(1,.36,.2)]],cd=Y(.62,.64,.62),ld=Y(1.25,1.05,.9),ud={flagellate:5,ciliate:3,amoeba:3,host:4},dd=110,ef=class e{pipeline;scene;env;framing={distance:7,lift:.3};pos;shown;centre;anchor=new et;fil;heroFil;swarm;phages;puffs;dna=new ed;purple;pool=new Map;missed=new WeakMap;family;m=new i;constructor(e,t,n,r){this.pipeline=e,this.scene=t,this.env=n;let i=n.world;this.family=new uu(e,t,i),{pos:this.pos,shown:this.shown,centre:this.centre}=this.family.follow,this.fil=new ar(i,3200,34,4),this.heroFil=new ar(i,420,84,6),this.swarm=new or(e,i,1800);let a=od(),o=k(new p({color:Y(.95,.78,.86),roughness:.35,metalness:0,flatShading:!0}),A({}));this.phages=new f(a,o,dd),this.phages.frustumCulled=!1,this.phages.layers.set(b.opaque),this.puffs=new rn(e,n.lamp),this.purple=r.layout.rocks.filter(e=>e.kind===`purple`),t.add(this.fil.mesh,this.heroFil.mesh,this.swarm.mesh,this.phages,this.puffs.mesh,this.dna.mesh);for(let[n,a]of Object.entries(ud))g.cast(r.lineage.id).some(e=>e.id===n)&&this.pool.set(n,Array.from({length:a},(r,a)=>{let o=new sc(e,i,ll(n,40+a*7),!1);return t.add(o.cell.mesh),o}))}static async create(t,n){let r=new te,i=await(n.stage.id===`vent`?io:n.stage.id===`mat`?to:no)(t,r,n.layout);return await w(),new e(t,r,i,n)}adopt(t,n,r=0,i){this.family.adopt(t,n,r,i instanceof e?i.family:void 0)}update(e,t,n){let{anchor:r,fil:i,heroFil:a,family:o,framing:s}=this;r.follow(e,n.lag),this.env.clock?.(e.clock),this.env.world.uniforms.uPixel.value=2*Math.tan(t.fov*Math.PI/360)/this.pipeline.height;let c=[];i.begin(),a.begin(),o.update(e,r,t,n,a,i,c),s.distance=o.reach*o.scale(e),this.threads(e,n),this.neighbours(e,t,n,c);let l=Y(1,.74,.36),u=Y(.72,.95,1),d=e.lineage.particles,f=0;for(let n of d){let i=n.id===`mineral`?u:l;for(let a=0;a<n.count;a++){let a=e.particles[f++];r.at(a,X),X.distanceToSquared(t.position)>2116||c.push({pos:X.clone(),quat:rd.identity().clone(),radius:a.r*1.25,half:n.id===`mineral`?0:a.seed*.9,color:i,core:i,density:1.5,seed:a.seed,glow:.35})}}for(let[e,i]of this.purple.entries()){if(r.at(i,X),X.distanceToSquared(t.position)>3844)continue;let a=n.time*.3+e;X.add(Z.set(Math.sin(a),Math.sin(a*.7+2)*.6,Math.cos(a*.8)).multiplyScalar(.5)),c.push({pos:X.clone(),quat:le(Math.cos(i.spin+a*.2),Math.sin(a*.5)*.6,Math.sin(i.spin+a*.2),rd).clone(),radius:i.size*.24,half:.75,color:Y(.78,.2,.62),core:Y(1,.94,.62),density:1.5,seed:i.variant%97/97,glow:.12})}this.dna.begin();for(let i of e.finds){if(r.at(i,X),X.distanceToSquared(t.position)>8100)continue;let e=1-H(.2,3,i.going??0);this.dna.add(X,3.6*e,i.seed,i.part,n.time),e>.5&&c.push({pos:X.clone(),quat:le(i.hx,.3,i.hz,rd).clone(),radius:.62,half:.9,color:Y(.6,.68,.72),core:Y(.7,.78,.8),density:.3,seed:i.seed,glow:.15})}this.dna.end(),this.swarm.update(c,t.position),i.end(),a.end();let{puffs:p}=this;p.begin();for(let t of e.traces)t.kind===`spill`&&p.trace(t,r.at(t,X),en(t));for(let t of e.traces)(t.kind===`cloud`||t.kind===`blood`)&&p.trace(t,r.at(t,X),t.kind===`cloud`?id[e.lineage.id]??ad:ad,t.kind===`cloud`?.8:.6);p.end(t)}threads(e,t){let{heroFil:n,anchor:r,pos:i}=this,a=e.traits.size,o=(e,o,s,c)=>{r.at(e,Z);let l=Q.subVectors(Z,i).length();if(l>a*16||l<a*.5)return;Q.divideScalar(l),$.set(Math.sin(o*2.4+.5),Math.cos(o*2.4+.5),Math.sin(o*4.1)).addScaledVector(Q,-Q.dot($)).normalize(),nd.copy(i).addScaledVector(Q,a*.8).addScaledVector($,a*c.fan),Z.addScaledVector($,a*c.fan*.45).sub(nd);let u=Z.length();n.add({base:nd,dir:Q.copy(Z).divideScalar(u),side:$.addScaledVector(Q,-Q.dot($)).normalize(),length:u*s,radius:c.radius*a,amp:c.amp*a,waves:1,rate:0,phase:o*1.7+t.time*3,mode:2,color:c.color})};for(let t of e.traces){if(!t.to)continue;let e=t.age/t.life;if(t.kind===`dart`)for(let n=0;n<9;n++)o(t.to,n,H(0,.1,e)*(1-H(.7,1,e)),{radius:.03,amp:.02,fan:.5,color:Y(1.3,1.3,1.1)});else t.kind===`reel`&&o(t.to,t.seed*40,H(0,.16,e)*(1-H(.85,1,e)),{radius:.026,amp:.5*(1-e),fan:.3,color:Y(1.1,1,.8)})}for(let t of e.finds)if(t.part>0)for(let e=0;e<3;e++)o(t,e*2.1+1,H(0,.3,t.part),{radius:.022,amp:.16,fan:.25,color:Y(.8,1.15,1.5)});if(e.partner&&e.linked>0)for(let t=0;t<2;t++)o(e.partner,t*3,H(0,.2,e.linked),{radius:.055-t*.02,amp:.12,fan:.12,color:Y(.8,1.05,1.4)})}clock(e,t){let n=(this.missed.get(e)??0)+(e.numb>0?t.dt:0);return n>0&&this.missed.set(e,n),t.time-n}neighbours(e,t,n,r){let{anchor:i,fil:a}=this,s=0,c=new Map;for(let a of[...e.creatures,...e.remains]){i.at(a,Z);let e=Z.distanceTo(t.position);if(e>95)continue;let l=a.sp.id;if(this.pool.has(l)){let t=c.get(l)??[];t.push({c:a,d:e}),c.set(l,t)}else l===`phage`?s<dd&&e<60&&(rd.setFromEuler(new o(Math.sin(a.phase*.9+a.id)*2,a.phase*.5+a.id,Math.cos(a.phase*.7+a.id*2)*2)),this.phages.setMatrixAt(s++,this.m.compose(Z,rd,X.setScalar(a.size*1.7)))):e>72||this.small(a,e,n,r)}this.phages.count=s,this.phages.instanceMatrix.needsUpdate=!0;for(let[e,o]of this.pool){let s=(c.get(e)??[]).sort((e,t)=>e.d-t.d);o.forEach((e,o)=>{let c=s[o];if(!c){e.hide();return}let l=c.c;i.at(l,Z),l.poise>0&&Z.addScaledVector(X.set(l.hx,l.hy,l.hz),-.3*l.size*H(0,1,1-l.poise/ee)).addScaledVector($.set(-l.hz,0,l.hx),.02*l.size*Math.sin(n.time*47)),e.draw({pos:Z.clone(),h:[l.hx,l.hy,l.hz],size:l.size,phase:l.phase,effort:l.numb>0?0:l.state===`hunt`||l.state===`flee`?1.4:.6,bend:l.bend,time:this.clock(l,n)+l.id*1.7,prey:l.jaw>.05?.3*l.jaw:0,digest:1-l.jaw*.8},t,a,r)});for(let e of s.slice(o.length)){let t=e.c;e.d>80||(i.at(t,Z),r.push({pos:Z.clone(),quat:le(t.hx,t.hy,t.hz,rd).clone(),radius:t.size,half:.4,color:Y(.8,.8,.7),core:Y(.7,.62,.9),density:.4,seed:t.hue,glow:0}))}}}small(e,t,n,r){let{fil:i}=this,a=e.sp.id,o=this.clock(e,n),s=le(e.hx,e.hy,e.hz,rd).clone(),c=Q.set(e.hx,e.hy,e.hz).clone(),l=Z.clone(),u=(n,r,a,u,d=0,f=0,p=1)=>{if(!(t>40))for(let t=0;t<p;t++){let m=$.set(0,1,0).applyQuaternion(s).clone(),h=p===1?0:2*t/(p-1)-1,g=new D(0,0,h).applyQuaternion(s),_=d===1;i.add({base:l.clone().addScaledVector(c,(_?1:-1)*e.size*(f+.92)).addScaledVector(g,e.size*.15),dir:c.clone().multiplyScalar(_?.6:-1).addScaledVector(g,_?.9:.42).addScaledVector(m,_?0:(.5-Math.abs(h))*.4).normalize(),side:_?g:m,length:n*e.size,radius:r*e.size,amp:a*e.size,waves:_?1.1:2.6,rate:0,phase:e.phase*6+o*6+e.hue*9+t*3.14,mode:d,color:u})}},d=(t,n,i,a,o,c=l)=>r.push({pos:c,quat:s,radius:t,half:n,color:i,core:a,density:o,seed:e.hue,glow:0});switch(a){case`coccus`:d(e.size,0,Y(.95,.74,.52),Y(.95,.72,.5),.95),e.hue>.45&&d(e.size*.96,0,Y(.95,.74,.52),Y(.95,.72,.5),.95,l.clone().addScaledVector(c,e.size*1.7));break;case`chain`:for(let t=0;t<6;t++){let n=Math.sin(e.phase*.2+t*.7)*.25*t;d(e.size,.18,Y(.2,.78,.6),Y(.12,.62,.4),1.25,l.clone().addScaledVector(c,-t*e.size*1.85).add($.set(0,n*.4,n).applyQuaternion(s).multiplyScalar(e.size)))}break;case`partner`:d(e.size,1.1,Y(.5,.74,.95),Y(.55,.7,1),1);break;case`aerobe`:d(e.size,1.25,Y(1,.58,.34),Y(1,.42,.24),1.2),u(4.6,.05,.34,Y(1,.85,.7),0,1.25,3);break;case`rival`:{let[a,o]=sd[e.shoal%sd.length],u=1-Math.max(0,e.health)/e.sp.health;if(r.push({pos:l,quat:s,radius:e.size,half:.3,color:a.clone().lerp(cd,.75*u),core:o.clone().lerp(cd,.6*u),density:1.15-.6*u,seed:e.hue,glow:.08+.35*e.jaw}),t>46)break;let d=new D(0,1,0).applyQuaternion(s),f=new D(0,0,1).applyQuaternion(s);for(let t=0;t<8;t++){let r=t*2.4+e.hue*6,a=.35+t/8*1.5,o=c.clone().multiplyScalar(Math.cos(a)).addScaledVector(d,Math.sin(a)*Math.cos(r)).addScaledVector(f,Math.sin(a)*Math.sin(r));i.add({base:l.clone().addScaledVector(o,e.size*.96).addScaledVector(c,e.size*.3*Math.cos(a)),dir:o,side:d,length:e.size*(.34+.55*e.jaw*Math.abs(Math.sin(n.time*9+t*1.9+e.hue*9))),radius:.045*e.size,amp:0,waves:0,rate:0,phase:0,mode:2,color:ld})}break}case`greenAlga`:d(e.size,.18,Y(.42,.86,.3),Y(.16,.74,.12),1.35),u(2.8,.05,.4,Y(.95,1,.9),1,.18,2);break;default:{let t=e.hue,n=.8+1.5*t;d(e.size,n,Y(.6+.35*t,.84-.1*t,.8-.3*t),Y(.95,.75,.55),.8),e.hue>.35&&u(4.4,.045,.34,Y(.92,.96,.95),0,n,3)}}}dispose(){this.family.dispose();for(let e of this.pool.values())for(let t of e)t.dispose();this.fil.dispose(),this.heroFil.dispose(),this.puffs.dispose(),this.dna.dispose(),this.swarm.mesh.geometry.dispose(),this.swarm.mesh.material.dispose(),this.phages.geometry.dispose(),this.phages.material.dispose(),this.phages.dispose(),this.env.dispose(),this.scene.environment?.dispose()}};export{ef as MicroView};