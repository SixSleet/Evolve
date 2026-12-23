import{$ as e,A as t,B as n,D as r,F as i,H as a,I as o,L as s,N as c,O as l,P as u,T as d,V as f,W as p,Y as m,_ as h,at as g,c as _,ct as v,d as y,et as b,f as x,g as S,h as C,i as ee,it as w,k as te,l as ne,lt as T,n as re,nt as ie,o as ae,ot as oe,p as E,s as D,t as O,ut as k,v as se,x as A,y as j}from"./index-COPuDa6e.js";import{a as ce,c as M,d as le,i as ue,l as de,m as N,n as et,o as tt,r as nt,s as P,t as rt,v as F}from"./puffs-BtmI5plW.js";function it(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new S;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=at(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=at(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function at(e){let n,r,i,a=-1,o=0;for(let s=0;s<e.length;++s){let c=e[s];if(n===void 0&&(n=c.array.constructor),n!==c.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(r===void 0&&(r=c.itemSize),r!==c.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let l=c.isInterleavedBufferAttribute?t:c.gpuType;if(a===-1&&(a=l),a!==l)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;o+=c.count*r}let s=new n(o),c=new C(s,r,i),l=0;for(let t=0;t<e.length;++t){let n=e[t];if(n.isInterleavedBufferAttribute){let e=l/r;for(let t=0,i=n.count;t<i;t++)for(let i=0;i<r;i++){let r=n.getComponent(t,i);c.setComponent(t+e,i,r)}}else s.set(n.array,l);l+=n.count*r}return a!==void 0&&(c.gpuType=a),c}var ot=new Float64Array(1),st=new Int32Array(ot.buffer);function ct(e,t=1e-4){t=Math.max(t,2**-52);let n=e.getIndex(),r=Object.values(e.attributes),i=0;for(let e of r)i+=e.itemSize;let a=r.length>0?r[0].count:0,o=n?n.count:a,s=t*.5,c=10**Math.log10(1/t),l=s*c,u=new Float64Array(a*i),d=0;for(let e of r){let t=e.itemSize;for(let n=0;n<a;n++)for(let r=0;r<t;r++){let t=Math.trunc(e.getComponent(n,r)*c+l)+0;u[n*i+d+r]=t===t?t:.5}d+=t}let f=1;for(;f<a*2;)f<<=1;let p=f-1,m=new Uint32Array(f).fill(0xffffffff),h=new Uint32Array(a).fill(0xffffffff),_=new Uint32Array(a),v=new Uint32Array(o),y=0;for(let e=0;e<o;e++){let t=n?n.getX(e):e,r=h[t];if(r===0xffffffff){let e=t*i,n=-0x7ee3623b;for(let t=0;t<i;t++)ot[0]=u[e+t],n^=st[0]^st[1],n=Math.imul(n,0x9e3779b1),n^=n>>>16;n=Math.imul(n,0x85ebca6b),n^=n>>>13,n=Math.imul(n,0xc2b2ae35),n^=n>>>16;let a=n&p;for(;;){let n=m[a];if(n===0xffffffff){_[y]=t,r=y++,m[a]=t;break}let o=n*i,s=!0;for(let t=0;t<i;t++)if(u[o+t]!==u[e+t]){s=!1;break}if(s){r=h[n];break}a=a+1&p}h[t]=r}v[e]=r}let b=_.subarray(0,y),x=new Map,S=e.clone();for(let t in e.attributes)S.setAttribute(t,lt(e.attributes[t],b,x));for(let t in e.morphAttributes)S.morphAttributes[t]=e.morphAttributes[t].map(e=>lt(e,b,x));return S.setIndex(y>65535?new oe(v.buffer,1):new g(v,1)),S}function lt(e,t,n=new Map){let r=e.isInterleavedBufferAttribute,i=r?e.data:e,a=r?i.stride:e.itemSize,o=r?n.get(i):void 0;if(o===void 0){let s=new i.array.constructor(t.length*a);for(let e=0;e<t.length;e++)for(let n=0;n<a;n++)s[e*a+n]=i.array[t[e]*a+n];(o=r?new i.constructor(s,a,i.meshPerAttribute):new e.constructor(s,e.itemSize,e.normalized,e.meshPerAttribute)).setUsage(i.usage),r&&n.set(i,o)}let s=r?new e.constructor(o,e.itemSize,e.offset,e.normalized):o;return s.name=e.name,r||(s.gpuType=e.gpuType),s}var I=`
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
}`,ut=`
varying vec2 vUv;
uniform mat4 uInvProj;
uniform mat4 uCamWorld;
${I}
void main() {
  vec4 v = uInvProj * vec4(vUv * 2.0 - 1.0, 1.0, 1.0);
  vec3 d = normalize((uCamWorld * vec4(normalize(v.xyz / v.w), 0.0)).xyz);
  gl_FragColor = vec4(microBackground(d), FAR_DEPTH);
}`,dt=`
varying vec2 vUv;
uniform sampler2D tScene;
uniform mat4 uInvProj;
uniform mat4 uCamWorld;
uniform float uHaze;
uniform vec4 uPlumes[PLUMES]; // x, z, radius, strength
uniform vec3 uPlumeColor;
uniform vec2 uPlumeB[PLUMES]; // height of the opening, phase of the sway
uniform float uPlumeTime;
${I}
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
}`,en=`
varying vec3 vWorld;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWorld = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,tn=`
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
${I}

uniform vec4 uBody;    // half axis, front taper, rear taper, flattening
uniform vec4 uMotion;  // wobble amplitude, wobble frequency, bend y, bend z
uniform float uDivide; // 0 whole .. 1 two daughters
uniform vec4 uPods[4]; // pseudopod tip xyz (cell space), radius (0 = off)
uniform vec4 uPrey;    // engulfed or half-engulfed prey: xyz, radius (0 = off)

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
    float n = textureLod(tNoise, p * uMotion.y * 0.11 + vec3(uTime * 0.013, -uTime * 0.009, uTime * 0.011), 0.0).r - 0.5;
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
    vec3 j = textureLod(tNoise, p * 0.9, 0.0).rgb * 0.45 + textureLod(tNoise, p * 2.9, 0.0).brg * 0.55 - 0.5;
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
    vec4 nz = textureLod(tNoise, q * uInside.w * 0.27 + flow, 0.0);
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
      float strands = smoothstep(0.6, 0.8, textureLod(tNoise, q * 0.74 + vec3(0.21) + flow * 0.8, 0.0).a);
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
      float g = textureLod(tNoise, q * uInside.w * 0.95 - flow * 2.1 + float(k) * 0.37, 0.0).b;
      float big = textureLod(tNoise, q * uInside.w * 0.36 + flow + float(k) * 0.21, 0.0).b;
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
    float grit = 0.75 + 0.5 * textureLod(tNoise, p * 1.7, 0.0).r;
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
}`,L={nucleus:1,mitochondrion:2,chloroplast:3,vacuole:4,lipid:5,prey:6,granule:7,thylakoid:8},nn=()=>({halfAxis:.35,taperFront:.08,taperRear:.12,flatten:0,wobble:.08,wobbleFreq:1.6,tint:new j(.75,.86,.72),absorb:new j(.1,.05,.08),rim:new j(.95,1,1),density:.55,granules:.9,nucleoid:1,noiseScale:1,bump:.16,gloss:.6,lattice:0,capsule:0,nucleoidColor:new j(.95,.72,.5),ior:1.09,wall:0,wallTint:new j(.9,.62,.28)}),rn=new u(1.08,3),an=class{mesh;form;organelles=[];pods=[0,1,2,3].map(()=>new k(0,0,0,0));prey=new k(0,0,0,0);divide=0;split=0;bendY=0;bendZ=0;glow=0;glowTint=new j(1,.2,.1);max;tmp=new T;constructor(e,t,n=nn(),r=16){this.form=n,this.max=r;let i=e=>Array.from({length:e},()=>new k(0,0,0,0)),o=new b({vertexShader:en,fragmentShader:tn,side:1,defines:{STEPS:e.quality.cellSteps,ORGANELLES:r},uniforms:{...t.uniforms,uToLocal:{value:new f},uToWorld:{value:new f},uViewProj:{value:new f},uView:{value:new f},uScale:{value:1},tBackdrop:e.backdrop,uResolution:e.resolution,uTint:{value:n.tint},uAbsorb:{value:n.absorb},uRimColor:{value:n.rim},uNucleoidColor:{value:n.nucleoidColor},uInside:{value:new k},uSurface:{value:new k},uSplit:{value:0},uIor:{value:1.09},uWall:{value:new k},uBound:{value:2},uGlow:{value:0},uGlowTint:{value:this.glowTint},uBody:{value:new k},uMotion:{value:new k},uDivide:{value:0},uPods:{value:this.pods},uPrey:{value:this.prey},uOrgA:{value:i(r)},uOrgB:{value:i(r)},uOrgC:{value:i(r)},uOrgCount:{value:0}}});this.mesh=new a(rn,o),this.mesh.layers.set(_.translucent),this.mesh.frustumCulled=!1}update(e,t,n,r){let i=this.form,a=this.mesh.material.uniforms,o=1.25+i.halfAxis+this.divide*.6+i.wobble;for(let e of this.pods)e.w>0&&(o=Math.max(o,Math.hypot(e.x,e.y,e.z)+e.w*1.4));this.prey.w>0&&(o=Math.max(o,Math.hypot(this.prey.x,this.prey.y,this.prey.z)+this.prey.w*1.6));let s=a.uToWorld.value;this.tmp.setScalar(n),s.compose(e,t,this.tmp),a.uToLocal.value.copy(s).invert(),a.uViewProj.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),a.uView.value.copy(r.matrixWorldInverse),a.uScale.value=n,a.uBound.value=o,this.mesh.position.copy(e),this.mesh.quaternion.copy(t),this.mesh.scale.setScalar(n*o),a.uBody.value.set(i.halfAxis,i.taperFront,i.taperRear,i.flatten),a.uMotion.value.set(i.wobble,i.wobbleFreq,this.bendY,this.bendZ),a.uInside.value.set(i.density,i.granules,i.nucleoid,i.noiseScale),a.uSurface.value.set(i.bump,i.gloss,i.lattice,i.capsule),a.uDivide.value=this.divide,a.uSplit.value=this.split,a.uIor.value=i.ior,a.uWall.value.set(i.wallTint.r,i.wallTint.g,i.wallTint.b,i.wall),a.uGlow.value=this.glow;let c=this.tmp.copy(r.position).applyMatrix4(a.uToLocal.value),l=this.organelles.filter(e=>e.radius>.001).sort((e,t)=>t.pos.distanceToSquared(c)-e.pos.distanceToSquared(c)).slice(0,this.max),u=a.uOrgA.value,d=a.uOrgB.value,f=a.uOrgC.value;l.forEach((e,t)=>{u[t].set(e.pos.x,e.pos.y,e.pos.z,e.radius),d[t].set(e.axis.x,e.axis.y,e.axis.z,e.stretch),f[t].set(e.color.r,e.color.g,e.color.b,e.kind)}),a.uOrgCount.value=l.length}dispose(){this.mesh.material.dispose()}},on=class{capacity;mesh;a=[];n=0;constructor(e,t,n=40,s=5){this.capacity=t;let c=new o,l=[],u=[];for(let e=0;e<=n;e++)for(let t=0;t<s;t++){let r=t/s*Math.PI*2;l.push(e/n,Math.cos(r),Math.sin(r))}for(let e=0;e<n;e++)for(let t=0;t<s;t++){let n=(t+1)%s,r=e*s+t,i=e*s+n,a=(e+1)*s+t,o=(e+1)*s+n;u.push(r,a,i,i,a,o)}c.setAttribute(`position`,new te(l,3)),c.setIndex(u);for(let e of[`aBase`,`aDir`,`aSide`,`aWave`,`aTint`]){let n=new i(new Float32Array(t*4),4);n.setUsage(r),c.setAttribute(e,n),this.a.push(n)}c.instanceCount=0;let d=new b({uniforms:{...e.uniforms},defines:{FAR_DEPTH:400 .toFixed(1)},vertexShader:`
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
        ${I}
        void main() {
          vec3 n = normalize(vN);
          vec3 v = normalize(cameraPosition - vW);
          float rim = pow(1.0 - abs(dot(n, v)), 1.6);
          float back = pow(max(dot(-v, uKeyDir), 0.0), 2.0);
          float wrap = dot(n, uKeyDir) * 0.5 + 0.5;
          vec3 light = uKeyColor * (0.16 + 0.42 * wrap * wrap + 0.75 * back) + mix(uGroundColor, uSkyColor, n.y * 0.5 + 0.5) * 0.9 + uGlowColor * 0.18 * max(dot(n, uGlowDir), 0.0);
          vec3 c = vTint * light * (0.5 + 0.9 * rim);
          gl_FragColor = vec4(mix(microBackground(-v), c, 0.25 + 0.75 * vU), vZ);
        }`});this.mesh=new a(c,d),this.mesh.frustumCulled=!1,this.mesh.layers.set(_.opaque)}begin(){this.n=0}add(e){if(this.n>=this.capacity)return;let[t,n,r,i,a]=this.a,o=this.n++;t.setXYZW(o,e.base.x,e.base.y,e.base.z,e.length),n.setXYZW(o,e.dir.x,e.dir.y,e.dir.z,e.radius),r.setXYZW(o,e.side.x,e.side.y,e.side.z,e.mode),i.setXYZW(o,e.amp,e.waves,e.rate,e.phase),a.setXYZW(o,e.color.r,e.color.g,e.color.b,0)}end(){this.mesh.geometry.instanceCount=this.n;for(let e of this.a)e.needsUpdate=!0}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose()}},sn=class{capacity;mesh;at;items=[];constructor(e,t,n){this.capacity=n;let s=new u(1.12,1),c=new o;c.setAttribute(`position`,s.getAttribute(`position`));let l=()=>new i(new Float32Array(n*4),4).setUsage(r);this.at={aPos:l(),aRot:l(),aCol:l(),aCore:l()};for(let[e,t]of Object.entries(this.at))c.setAttribute(e,t);let d=new i(new Float32Array(n*3),3).setUsage(r);c.setAttribute(`aExt`,d),c.instanceCount=0;let f=new b({side:1,uniforms:{...t.uniforms,tBackdrop:e.backdrop,uResolution:e.resolution},vertexShader:`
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
        ${I}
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
        }`});this.mesh=new a(c,f),this.mesh.frustumCulled=!1,this.mesh.layers.set(_.translucent)}update(e,t){this.items=e.slice(),this.items.sort((e,n)=>n.pos.distanceToSquared(t)-e.pos.distanceToSquared(t));let n=Math.min(this.capacity,this.items.length),r=this.mesh.geometry.getAttribute(`aExt`);for(let e=0;e<n;e++){let t=this.items[this.items.length-n+e];this.at.aPos.setXYZW(e,t.pos.x,t.pos.y,t.pos.z,t.radius),this.at.aRot.setXYZW(e,t.quat.x,t.quat.y,t.quat.z,t.quat.w),this.at.aCol.setXYZW(e,t.color.r,t.color.g,t.color.b,t.density),this.at.aCore.setXYZW(e,t.core.r,t.core.g,t.core.b,t.seed),r.setXYZ(e,t.half,t.glow,0)}for(let e of Object.values(this.at))e.needsUpdate=!0;r.needsUpdate=!0,this.mesh.geometry.instanceCount=n}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose()}},cn=class{uniforms={uKeyDir:{value:new T(.4,.8,-.45).normalize()},uSunDir:{value:new T(.4,.8,-.45).normalize()},uKeyColor:{value:new j(1,1,1)},uSkyColor:{value:new j(.1,.2,.3)},uGroundColor:{value:new j(.02,.03,.05)},uGlowColor:{value:new j(0,0,0)},uGlowDir:{value:new T(0,-1,0)},uTime:{value:0},tNoise:{value:et()},uPixel:{value:.0014}};invProj={value:new f};camWorld={value:new f};haze={value:.02};plumes=Array.from({length:6},()=>new k(0,0,1,0));plumeColor={value:new j(1,.6,.3)};plumeSway=Array.from({length:6},()=>new v);plumeTime={value:0};background;medium;constructor(e){this.background=y(ut,{...this.uniforms,uInvProj:this.invProj,uCamWorld:this.camWorld},{FAR_DEPTH:400 .toFixed(1)}),this.medium=y(dt,{...this.uniforms,tScene:{value:null},uInvProj:this.invProj,uCamWorld:this.camWorld,uHaze:this.haze,uPlumes:{value:this.plumes},uPlumeColor:this.plumeColor,uPlumeB:{value:this.plumeSway},uPlumeTime:this.plumeTime},{PLUMES:6}),this.set(e)}set(e){let t=this.uniforms;t.uSunDir.value.set(...e.keyDir).normalize(),t.uKeyDir.value.copy(t.uSunDir.value),t.uKeyColor.value.copy(e.key),t.uSkyColor.value.copy(e.sky),t.uGroundColor.value.copy(e.ground),t.uGlowColor.value.copy(e.glow),t.uGlowDir.value.set(...e.glowDir).normalize(),this.haze.value=e.haze}update(e,t){this.uniforms.uTime.value=t;let n=e.matrixWorld.elements;this.uniforms.uKeyDir.value.set(-n[8]*.74+n[0]*.42,.62-n[9]*.3,-n[10]*.74+n[2]*.42).normalize(),this.invProj.value.copy(e.projectionMatrixInverse),this.camWorld.value.copy(e.matrixWorld)}environment(t){let n=new e,r=new a(new ie(10,48,24),new b({side:1,uniforms:this.uniforms,vertexShader:`varying vec3 vD; void main() { vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec3 vD; ${I} void main() { gl_FragColor = vec4(microEnv(normalize(vD)), 1.0); }`}));n.add(r);let i=new E(t),o=i.fromScene(n,.02);return i.dispose(),r.geometry.dispose(),r.material.dispose(),o.texture}dispose(){this.background.dispose(),this.medium.dispose()}},ln=new j(.16,.3,.55),un=class{pipeline;scene;o;world;key=new d(0xffffff,1);fill;look;dust;disposables=[];constructor(e,t,n,r){this.pipeline=e,this.scene=t,this.o=r,x.uTile.value=n.size,this.world=new cn({...r,glowDir:r.glowDir??[0,-1,0]}),t.environment=this.world.environment(e.renderer),t.environmentIntensity=r.ambient??1;let{key:i}=this;i.castShadow=!0,i.shadow.mapSize.setScalar(e.quality.shadowSize);let a=r.shadowBox??44;Object.assign(i.shadow.camera,{left:-a,right:a,top:a,bottom:-a,near:1,far:240}),i.shadow.bias=-6e-4,i.shadow.normalBias=.12,i.layers.enableAll(),this.fill=new c(0,0xffffff,.6),this.fill.groundColor.copy(r.bounce),this.fill.layers.enableAll(),t.add(i,i.target,this.fill),this.dust=r.dust.map(t=>new de(e,{...t,sun:this.world.uniforms.uSunDir.value}));for(let e of this.dust)t.add(e.mesh);this.look=Object.assign(ne(),{aperture:.013,maxBlur:.02,bloom:.1},r.look),this.daylight(1)}daylight(e){let{o:t,world:n}=this,r=n.uniforms,i=1-e,a=(t,n,r)=>t.setRGB(n.r*(e+i*r*ln.r),n.g*(e+i*r*ln.g),n.b*(e+i*r*ln.b));a(r.uKeyColor.value,t.key,.42),a(r.uSkyColor.value,t.sky,.6),a(r.uGroundColor.value,t.ground,.8),this.key.color.copy(r.uKeyColor.value),this.key.intensity=t.lamp*Math.PI,this.scene.environmentIntensity=(t.ambient??1)*(.12+.88*e),this.fill.intensity=.1+.5*e}own(...e){this.disposables.push(...e)}finish(e={}){let{world:t,key:n,look:r,dust:i}=this;this.scene.traverse(e=>{e instanceof a&&e.layers.mask===1&&e.layers.set(_.opaque)});let o=new dn(t);return{world:t,lamp:o,look:r,background:t.background,medium:t.medium,update(e,a,s,c){t.update(e,s),x.uTime.value=s,x.uEye.value.copy(e.position),n.target.position.copy(a),n.position.copy(a).addScaledVector(t.uniforms.uSunDir.value,95),n.target.updateMatrixWorld(),n.updateMatrixWorld();for(let t of i)t.update(e,c,r);o.update()},dispose:()=>{t.dispose();for(let e of[...i,...this.disposables])e.dispose()},...e}}get quality(){return this.pipeline.quality}},dn=class{world;dir;key=new j;fill=new j;loss=new T;veil=new j;constructor(e){this.world=e,this.dir=e.uniforms.uSunDir.value}update(){let{uKeyColor:e,uSkyColor:t,uGroundColor:n}=this.world.uniforms;this.key.copy(e.value).multiplyScalar(.42),this.fill.copy(t.value).add(n.value).multiplyScalar(.5),this.veil.copy(this.fill).multiplyScalar(.42),this.loss.setScalar(this.world.haze.value)}};function er(e,t,n){let r=new se(190,64);r.rotateX(Math.PI/2);let i=new b({uniforms:{...e.world.uniforms,...x,uY:{value:t},uTintC:{value:n}},side:2,vertexShader:`uniform vec3 uEye; uniform float uY; varying vec3 vW; varying float vZ;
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
      }`}),o=new a(r,i);return o.frustumCulled=!1,e.own({dispose:()=>{r.dispose(),i.dispose()}}),o}function tr(e,t,n,r,i,a){let o=[],s=0,c=-n*.4,l=new T(-t/2,c,0);for(let i=0;i<9;i++){o.push(l.clone()),s+=e.gauss()*.42;let a=i>5?r*(i-5)*.4:e.gauss()*.12;c+=t/9*a,l.add(new T(Math.cos(s),0,Math.sin(s)).multiplyScalar(t/9)),l.y=Math.max(-n,c)}let u=new h(o),d=new w(u,i,n,a,!1),f=d.getAttribute(`position`),p=new Float32Array(f.count),m=new T,g=new T;for(let e=0;e<=i;e++){let r=e/i,o=Math.min(r,1-r)*t,s=o<n?Math.sqrt(Math.max(.02,1-(1-o/n)**2)):1;u.getPointAt(r,m);for(let n=0;n<=a;n++){let i=e*(a+1)+n;g.fromBufferAttribute(f,i).sub(m).multiplyScalar(s).add(m),f.setXYZ(i,g.x,g.y,g.z),p[i]=r*t}}return d.setAttribute(`aH`,new C(p,1)),d}async function nr(e,t,n){let{field:r}=n,i=new D(202),a=new un(e,t,r,{keyDir:[.36,.86,-.36],key:new j(1.55,1.5,1.1).multiplyScalar(2.1),sky:new j(.2,.46,.36),ground:new j(.035,.05,.022),glow:new j(.35,.2,.04),haze:.0145,lamp:1.5,ambient:1.1,bounce:new j(.25,.36,.1),dust:[{count:1100,range:34,size:[.012,.1],colorA:new j(.85,1,.7),colorB:new j(1,.9,.6),drift:new T(.2,.08,.05),swirl:.7,brightness:1.2,haze:.02},{count:420,range:38,size:[.03,.16],colorA:new j(1,.34,.08),colorB:new j(.8,.22,.05),drift:new T(.1,-.35,.05),swirl:.6,brightness:.9,haze:.02}]}),o=await le(`coral_ground_02`),s=new nt({field:r,color:o.color,detail:o.detail,repeat:34,tint:new j(.3,.42,.15),desaturate:.72,relief:.8,roughness:[.32,.8],hooks:{uniforms:{tNoise3:a.world.uniforms.tNoise},fragmentPars:`uniform highp sampler3D tNoise3;`,albedo:`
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
        diffuseColor.rgb *= mix(0.62 + 0.75 * felt, 0.92, smoothstep(0.15, 0.7, fw));`,final:F(`0.35 * gOpen`,`diffuseColor.rgb * vec3(1.0, 1.35, 0.6)`,2.2)}});t.add(s.mesh),a.own(s);let c=new T,l=new T(0,1,0),u=r.size/2,d=(e,t,n,a)=>{let o=[];for(let s=0;s<e;s++){let e=i.range(-u,u),s=i.range(-u,u);r.normal(e,s,c),c.lerp(l,.35).normalize();let d=i.range(...t),f=r.height(e,s);o.push({pos:new T(e,f-n*d,s),quat:new m().setFromUnitVectors(l,c).multiply(new m().setFromAxisAngle(l,i.range(0,6.28))),scale:new T(d,d,d),color:a(f)})}return o},f=(e,t)=>M({vertexPars:`attribute float aH; varying float vH;`,vertexLocal:`vH = aH;`,vertexWorld:`{ float sw = smoothstep(6.0, 60.0, aH); wpos.x += sin(uTime * 0.35 + ibase.x + aH * 0.05) * sw * 2.2; wpos.z += cos(uTime * 0.28 + ibase.z + aH * 0.06) * sw * 2.2; }`,fragmentPars:`varying float vH;`,albedo:`float dc = fract(vH / ${e.toFixed(2)});
      float septum = smoothstep(0.0, 0.13, dc) * smoothstep(1.0, 0.87, dc);
      float cid = floor(vH / ${e.toFixed(2)});
      float cr = fract(sin(cid * 12.9898) * 43758.5453);
      diffuseColor.rgb *= mix(1.7, 0.8 + 0.4 * cr, septum);
      if (cr > 0.965) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.5, 0.52, 0.3), 0.7);`,normal:`normal = normalize(normal + 0.0 * vViewPosition);`,surface:`roughnessFactor = 0.22;`,final:`float edge = 1.0 - abs(dot(normal, normalize(vViewPosition)));
      outgoingLight = outgoingLight * (1.15 - 0.45 * edge) + reflectedLight.indirectDiffuse * vec3(0.8, 0.95, 0.8) * pow(edge, 2.5) * 1.6;
      ${F(`${t.toFixed(2)}`,`diffuseColor.rgb * vec3(1.1, 1.25, 0.85)`,1.6)}`}),h=e=>{let t=i.next();return(e<-5?new j(.26,.09,.15):t<.58?new j(.07,.27,.17):t<.84?new j(.2,.27,.06):new j(.36,.23,.08)).multiplyScalar(i.range(.7,1.35))},g=(e,n,r)=>{let i=N(new p({roughness:.25,metalness:0}),n),o=P(e,i,r,{hooks:n});t.add(o),a.own({dispose:()=>{e.dispose(),i.dispose(),o.dispose()}})},_=f(1.5,.75),v=f(.9,.6);for(let e=0;e<5;e++)g(tr(i,i.range(46,78),i.range(1.5,2.6),.34*e*.5,72,9),_,d(34,[.75,1.3],-.6,h));for(let e=0;e<4;e++)g(tr(i,i.range(20,34),i.range(.4,.62),.5,34,6),v,d(150,[.7,1.4],-.25,h));let y=new ie(1,28,20),b={value:1},x=M({uniforms:{uDay:b},vertexPars:`uniform float uDay; varying float vRim;`,vertexWorld:`float grow = smoothstep(fract(ibase.x * 7.31) * 0.8, 1.0, uDay); wpos = ibase - vec3(uTile * floor((ibase.x - uEye.x) / uTile + 0.5), 0.0, uTile * floor((ibase.z - uEye.z) / uTile + 0.5)) + (wpos - (ibase - vec3(uTile * floor((ibase.x - uEye.x) / uTile + 0.5), 0.0, uTile * floor((ibase.z - uEye.z) / uTile + 0.5)))) * max(grow, 0.001);`,fragmentPars:`varying float vRim;`,final:`float f = 1.0 - abs(dot(normal, normalize(vViewPosition)));
      outgoingLight = outgoingLight * (0.25 + 1.3 * smoothstep(0.35, 0.8, f)) + vec3(0.02, 0.035, 0.03);`}),S=[];for(let e=0;e<130;e++){let e=i.range(-u,u),t=i.range(-u,u),n=r.height(e,t);if(n<0)continue;let a=i.range(.5,1)**2*3.4;S.push({pos:new T(e,n+a*.85,t),quat:new m,scale:new T(a,a,a)})}let C=N(new p({color:0xffffff,roughness:.03,metalness:1}),x);return t.add(P(y,C,S,{cast:!1,receive:!1})),a.own(y,C),t.add(er(a,78,new j(1,1,.85))),a.finish({clock(e){let t=Math.max(0,e.sun);a.daylight(t**.7),b.value=t}})}function rr(e,t){let n=new u(1,t);n.deleteAttribute(`uv`),n.deleteAttribute(`normal`);let r=ct(n,1e-5);n.dispose();let i=Array.from({length:15},()=>({n:new T(e.gauss(),e.gauss(),e.gauss()).normalize(),d:e.range(.7,.98)})),a=r.getAttribute(`position`),o=new T,s=e.int(500),c=new T(e.range(.92,1.1),e.range(.8,.98),e.range(.88,1.06));for(let e=0;e<a.count;e++){o.fromBufferAttribute(a,e).normalize();let t=1.05;for(let e of i){let n=o.dot(e.n);if(n>.05){let r=e.d/n,i=Math.max(.07-Math.abs(t-r),0)/.07;t=Math.min(t,r)-i*i*.0175}}let n=Math.atan2(o.z,o.x)/6.2832+.5,r=o.y*.5+.5;t+=ae(n,r,5,4,s)*.05,t-=Math.max(0,ae(n,r,9,2,s+9)-.18)*.22,a.setXYZ(e,o.x*t*c.x,o.y*t*c.y,o.z*t*c.z)}return r.computeVertexNormals(),r}async function ir(e,t,n){let{field:r}=n,i=new D(303),a=new un(e,t,r,{keyDir:[.34,.84,-.42],key:new j(1.5,1.32,1.02).multiplyScalar(2.7),sky:new j(.2,.44,.5),ground:new j(.035,.028,.018),glow:new j(.5,.33,.14),haze:.0082,lamp:1.9,ambient:.62,bounce:new j(.7,.5,.28),dust:[{count:1200,range:36,size:[.012,.12],colorA:new j(1,.95,.8),colorB:new j(.75,.95,.8),drift:new T(.1,.04,.05),swirl:.9,brightness:1.3,haze:.02}]}),o=await le(`moon_macro_01`),s=await le(`coral_ground_02`),c=new nt({field:r,color:o.color,detail:o.detail,repeat:38,tint:new j(1.15,.8,.48),desaturate:.35,relief:1.3,roughness:[.3,.9],hooks:{albedo:`
        // Biofilm fills the gaps between the grains.
        float gap = smoothstep(0.75, 0.3, gOpen + (gCol.a - 0.5) * 0.4);
        diffuseColor.rgb = mix(diffuseColor.rgb * vec3(0.5, 0.52, 0.46), vec3(0.05, 0.05, 0.02), gap * 0.85);
        float patchy = smoothstep(0.45, 0.8, vnoise(vWPos.xz * 0.045));
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.55, 0.8, 0.35), patchy * 0.7);`,surface:`roughnessFactor = mix(roughnessFactor, 0.25, smoothstep(0.7, 0.3, gOpen));`,final:F(`0.3 * gOpen`,`diffuseColor.rgb`,2.4)}});t.add(c.mesh),a.own(c);let u=n.rocks.filter(e=>e.kind===`grain`),d=r.size/2,f=new j(.95,.93,.88),h=new j(.92,.66,.4),g=e=>e<15?f.clone().lerp(h,e<9?e*.03:(e-8)*.14):e<16?new j(.52,.22,.2):e<17?new j(.07,.07,.08):e<18?new j(.34,.4,.3):new j(.86,.68,.6),v=()=>new m().setFromEuler(new l(i.range(0,6.28),i.range(0,6.28),i.range(0,6.28))),y=[];for(let t=0;t<5;t++){y.push({geo:rr(i,e.quality.shadowSize>=2048?22:14),glassy:!0,items:u.filter((e,n)=>n%5===t).map(e=>({pos:new T(e.x,e.y+e.r*.5,e.z),quat:v(),scale:new T(e.r,e.r,e.r).multiplyScalar(1.04),color:g(e.variant%20)}))});let n=[];for(let e=0;e<150;e++){let e=i.range(-d,d),t=i.range(-d,d),a=2.2+6.5*i.next()**1.7;n.push({pos:new T(e,r.height(e,t)-a*i.range(.05,.5),t),quat:v(),scale:new T(a,a,a),color:g(i.int(20)).multiplyScalar(i.range(.7,1.05))})}y.push({geo:rr(i,7),items:n,glassy:!1})}for(let{geo:n,items:r,glassy:i}of y){let c=M({cut:!0,uniforms:{tDet:{value:o.detail},tCol:{value:o.color},tFilm:{value:s.color},tBackdrop:e.backdrop,uResolution:e.resolution,tNoise3:a.world.uniforms.tNoise},vertexPars:`varying vec3 vO, vOn;`,vertexLocal:`vO = position * 2.0; vOn = normal;`,fragmentPars:`varying vec3 vO, vOn; uniform sampler2D tDet, tCol, tFilm, tBackdrop; uniform vec2 uResolution; uniform highp sampler3D tNoise3;
        vec4 gd; float gFilm;
        vec4 tri(sampler2D t, vec3 p, vec3 w) { return texture2D(t, p.zy) * w.x + texture2D(t, p.xz) * w.y + texture2D(t, p.xy) * w.z; }`,albedo:`
        vec3 tw = pow(abs(normalize(vOn)), vec3(5.0)); tw /= tw.x + tw.y + tw.z;
        gd = tri(tDet, vO * 0.42, tw);
        vec4 gc = tri(tCol, vO * 0.42, tw);
        float cloud = texture(tNoise3, vO * 0.32).r;
        // Bacteria and algae settle where the surface is pitted.
        gFilm = smoothstep(0.5, 0.72, texture(tNoise3, vO * 0.21 + 0.3).g + (0.5 - gd.w) * 0.5) * 0.85;
        vec3 fl = tri(tFilm, vO * 0.6, tw).rgb;
        diffuseColor.rgb *= (0.42 + 0.35 * gc.r) * (0.75 + 0.5 * cloud);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.16, 0.2, 0.05) * (0.4 + 1.6 * fl.g), gFilm);`,surface:`roughnessFactor = mix(0.12 + 0.5 * gd.z, 0.6, gFilm);`,normal:`normal = normalize(normal + (gd.x - 0.5) * 1.5 * normalize(dFdx(vViewPosition) + 1e-6) + (gd.y - 0.5) * 1.5 * normalize(dFdy(vViewPosition) + 1e-6));`,occlusion:`(0.55 + 0.45 * gd.w)`,final:`
        // Quartz is glass with a scratched skin: part of what you see is the light behind it.
        vec2 suv = gl_FragCoord.xy / uResolution;
        float face = abs(dot(normal, normalize(vViewPosition)));
        vec3 behind = textureLod(tBackdrop, clamp(suv - normal.xy * 0.16 * vec2(uResolution.y / uResolution.x, 1.0), 0.003, 0.997), 3.2 + 1.5 * gd.z).rgb;
        float clearK = ${i?`1.0`:`0.0`} * (1.0 - gFilm) * smoothstep(0.05, 0.5, max(diffuseColor.r, diffuseColor.b)) * (0.25 + 0.4 * face);
        outgoingLight = mix(outgoingLight, behind * (0.35 + diffuseColor.rgb * 1.5) + outgoingLight * 0.4, clearK);
        ${F(`0.75 * (1.0 - 0.5 * gFilm)`,`diffuseColor.rgb * vec3(1.1, 0.95, 0.75)`,1.4)}`}),l=N(new p({roughness:.4,metalness:0}),c),u=P(n,l,r,{hooks:c});i&&u.layers.set(_.translucent),t.add(u),a.own({dispose:()=>{n.dispose(),l.dispose(),u.dispose()}})}return t.add(er(a,ar,new j(1,1,1))),a.finish({clock:e=>a.daylight(Math.max(0,e.sun)**.7)})}var ar=74;async function or(e,t,n){let r=n.field;x.uTile.value=r.size;let i=new D(77),o=new cn({keyDir:[.42,.7,-.58],key:new j(1.5,1.4,1.22).multiplyScalar(2.2),sky:new j(.07,.2,.27),ground:new j(.05,.035,.03),glow:new j(1.6,.62,.2),glowDir:[-.55,-.62,-.35],haze:.017});o.plumeColor.value.set(1,.52,.2),t.environment=o.environment(e.renderer),t.environmentIntensity=.9;let s=new d(0xffffff,1);s.color.setRGB(1.5,1.4,1.22),s.intensity=1.7*Math.PI,s.castShadow=!0,s.shadow.mapSize.setScalar(e.quality.shadowSize),Object.assign(s.shadow.camera,{left:-42,right:42,top:42,bottom:-42,near:1,far:220}),s.shadow.bias=-6e-4,s.shadow.normalBias=.12,s.layers.enableAll();let l=new c(0,0xff8a45,.5);l.layers.enableAll(),t.add(s,s.target,l);let u=await le(`coral_mud_01`),f=new nt({field:r,color:u.color,detail:u.detail,repeat:26,tint:new j(.46,.43,.4),desaturate:.55,relief:1.15,roughness:[.35,.95],hooks:{albedo:`
        // Iron sulfide stains the hollows black, carbonate whitens the domes.
        float sul = smoothstep(0.62, 0.28, gOpen + (gCol.a - 0.5) * 0.7);
        diffuseColor.rgb = mix(diffuseColor.rgb * 1.25, vec3(0.018, 0.016, 0.017), sul * 0.92);
        float rust = smoothstep(0.5, 0.75, vnoise(vWPos.xz * 0.06)) * (1.0 - sul);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.35, 0.72, 0.34), rust * 0.6);`,surface:`float wet = smoothstep(0.62, 0.28, gOpen + (gCol.a - 0.5) * 0.7); roughnessFactor = mix(roughnessFactor, 0.3, wet * 0.8); metalnessFactor = wet * 0.55;`}});t.add(f.mesh);let m=new T,h=(e,t,n)=>(r.normal(e,t,m),new T(e,r.height(e,t)-n,t)),g=r.size/2,v=()=>[i.range(-g,g),i.range(-g,g)],y=(e,t)=>M({cut:!0,vertexPars:`attribute float aH; varying float vH;`,vertexLocal:`vH = aH;`,fragmentPars:`varying float vH;
        float cnoise(vec3 p) { return fract(sin(dot(floor(p), vec3(12.9, 78.2, 37.7))) * 43758.5); }`,albedo:`diffuseColor.rgb *= mix(0.35, 1.0, smoothstep(0.0, 0.45, vH));
        diffuseColor.rgb *= 0.85 + 0.3 * cnoise(vWPos * vec3(3.0, 0.7, 3.0));`,surface:`roughnessFactor = clamp(roughnessFactor + 0.18 * cnoise(vWPos * 5.0) - 0.05, 0.05, 1.0);`,occlusion:`mix(0.18, 1.0, smoothstep(0.0, 0.5, vH))`,final:F(e,t,2.4)}),b=[];for(let e=0;e<105;e++){let[e,t]=v(),n=i.next()<.22?2.1:1,a=12+i.int(24);r.normal(e,t,m);let o=m.clone(),s=i.next();for(let r=0;r<a;r++){let r=i.range(0,6.283),a=Math.sqrt(i.next())*2.2*n,c=h(e+Math.cos(r)*a,t+Math.sin(r)*a,.3),l=new T(Math.cos(r)*a*.42,1,Math.sin(r)*a*.42).add(new T(i.gauss(),i.gauss()*.4,i.gauss()).multiplyScalar(.2)).normalize().lerp(o,.45).normalize(),u=i.range(3.2,10)*n*(1.15-a/(3.6*n)),d=i.range(.45,1.05)*Math.sqrt(n);b.push({pos:c,quat:ue(l,i.range(0,6.28)),scale:new T(d,u,d*i.range(.6,1)),color:new j(.9,.84-s*.14,.76-s*.3).multiplyScalar(i.range(.75,1))})}}let S=y(`0.3 + 0.7 * vH`,`diffuseColor.rgb * vec3(1.05, 0.95, 0.8)`);t.add(P(ce(6,.16,.72),N(new p({roughness:.2,metalness:0}),S),b,{hooks:S}));let C=[];for(let e=0;e<62;e++){let[e,t]=v(),n=9+i.int(14);for(let r=0;r<n;r++){let n=h(e+i.gauss()*1.7,t+i.gauss()*1.7,-.5),r=new T(i.gauss(),i.gauss()*.35,i.gauss()).normalize(),a=i.range(1.1,3.1);C.push({pos:n,quat:ue(r,i.range(0,6.28)),scale:new T(a,i.range(.12,.3),a),color:new j(.72,.86,.8).multiplyScalar(i.range(.7,1))})}}let w=new A(1,1,1,6,1).toNonIndexed();w.computeVertexNormals();let re=w.getAttribute(`position`).count;w.setAttribute(`aH`,new te(new Float32Array(re).fill(.6),1));let ie=y(`0.75`,`diffuseColor.rgb * vec3(0.7, 1.0, 0.9)`);t.add(P(w,N(new p({roughness:.16,metalness:0}),ie),C,{hooks:ie}));let ae=[];for(let e=0;e<34;e++){let[e,t]=v(),n=2+i.int(5);for(let r=0;r<n;r++){let n=i.range(.7,2.2),r=h(e+i.gauss()*3,t+i.gauss()*3,-n*.55);ae.push({pos:r,quat:ue(new T(i.gauss(),i.gauss(),i.gauss()).normalize(),i.range(0,6)),scale:new T(n,n,n)})}}let oe=M({vertexPars:`attribute float aH; varying float vH;`,vertexLocal:`vH = aH;`,fragmentPars:`varying float vH;`,occlusion:`smoothstep(0.45, 1.05, vH)`});t.add(P(tt(110,()=>i.next()),N(new p({color:new j(.78,.6,.32),roughness:.28,metalness:.95}),oe),ae,{hooks:oe}));let E=new de(e,{count:1500,range:34,size:[.012,.11],colorA:new j(1,.9,.75),colorB:new j(.7,.9,1),drift:new T(.12,.5,.05),swirl:.6,brightness:1.5,sun:o.uniforms.uSunDir.value,haze:.02});t.add(E.mesh);let O=ne();O.aperture=.013,O.maxBlur=.02,O.bloom=.1,t.traverse(e=>{e instanceof a&&e!==E.mesh&&e.layers.mask===1&&e.layers.set(_.opaque)});let k=new dn(o);return{world:o,lamp:k,look:O,background:o.background,medium:o.medium,clock(e){o.plumeTime.value=e.t,n.plumes.forEach((t,n)=>{let i=t.x-r.size*Math.round((t.x-x.uEye.value.x)/r.size),a=t.z-r.size*Math.round((t.z-x.uEye.value.z)/r.size);o.plumes[n].set(i,a,t.width,.16*ee(t,e.t,e.age)),o.plumeSway[n].set(r.height(t.x,t.z),t.phase)})},update(e,t,n,r){o.update(e,n),x.uTime.value=n,x.uEye.value.copy(e.position),s.target.position.copy(t),s.position.copy(t).addScaledVector(o.uniforms.uSunDir.value,90),s.target.updateMatrixWorld(),s.updateMatrixWorld(),E.update(e,r,O),k.update()},dispose(){o.dispose(),f.dispose(),E.dispose()}}}var R=(e,t,n)=>new j(e,t,n),z=(e,t,n)=>new T(e,t,n),B=z(1,0,0);function V(e,t,n,r=.94){let i=(t*2-1)*(e.halfAxis+1),a=Math.max(0,Math.abs(i)-e.halfAxis),o=Math.sqrt(Math.max(0,1-a*a)),s=z(Math.sign(i)*a,Math.cos(n)*o,Math.sin(n)*o).normalize(),c=i>0?1-e.taperFront*(i/(e.halfAxis+1)):1+e.taperRear*(i/(e.halfAxis+1));return{p:z(i,Math.cos(n)*o*c,Math.sin(n)*o*c).multiplyScalar(r),n:s}}function sr(e,t=0){let n=Math.abs(e.y)<.9?z(0,1,0):z(0,0,1);return n.addScaledVector(e,-n.dot(e)).normalize().applyAxisAngle(e,t)}var H=(e,t,n)=>({base:e,dir:t.clone().normalize(),side:sr(t.clone().normalize()),length:1,radius:.03,amp:.1,waves:1,rate:1,idle:0,phase:0,mode:2,color:R(1,.96,.88),...n}),U=(e,t,n,r,i=B.clone(),a=1)=>({kind:e,pos:t,radius:n,axis:i,stretch:a,color:r});function cr(e,t,n){for(let r=0;r<t;r++){let i=r*2.39996+.4,a=.3+.5*Math.sqrt((r+.5)/t),o=z(-(e.form.halfAxis+.8),Math.cos(i)*.3,Math.sin(i)*.3);e.hairs.push(H(o,z(-1,Math.cos(i)*a,Math.sin(i)*a),{mode:0,phase:r*.7,...n}))}}function lr(e,t,n){for(let r=0;r<t;r++){let{p:i,n:a}=V(e.form,.12+.72*((r+.5)/t),r*2.39996);e.hairs.push(H(i,a.clone().multiplyScalar(.75).add(z(-1,0,0)),{mode:0,phase:r*.9,...n}))}}function W(e,t,n,r,i=.7,a=1.5){for(let o=0;o<n;o++){let s=.5-.5*Math.cos(Math.acos(1-2*((o+t.next())/n))),{p:c,n:l}=V(e.form,s,o*2.39996+t.range(-.3,.3));e.hairs.push(H(c,l.clone().add(z(t.gauss(),t.gauss(),t.gauss()).multiplyScalar(.22)),{mode:2,phase:t.range(0,6),idle:1,rate:0,length:t.range(i,a),radius:.018,amp:.16,...r}))}}var ur=R(.72,.62,.95),dr=R(1,.56,.3),ei=R(.2,.72,.16),ti=R(.16,.62,.4);function ni(e,t,n){let r=e.form.halfAxis,i=[],a=(n,a,o,s,c=!1)=>{let l=z(0,0,0),u=-1e9;for(let e=0;e<24;e++){let e=z(t.range(-r-.62,r+.62),t.gauss()*.4,t.gauss()*.4),n=Math.max(0,Math.abs(e.x)-r),o=Math.hypot(n,e.y,e.z);if(o+a*.8>.86)continue;let s=Math.min(...i.map(t=>t.p.distanceTo(e)-t.r-a),1)+(c?o*.5:0);s>u&&([u,l]=[s,e])}i.push({p:l,r:a}),e.organelles.push(U(n,l,a,o.clone().multiplyScalar(t.range(.85,1.12)),z(t.gauss()+1,t.gauss(),t.gauss()).normalize(),s))},o=n.nucleus??.4;if(o>0){let t=z(-.12-r*.25,.08,.05);i.push({p:t,r:o}),e.organelles.push(U(L.nucleus,t,o,ur.clone(),B.clone(),1.12))}for(let e=0;e<n.chloro;e++)a(L.chloroplast,t.range(.24,.31),ei,1.5,!0);for(let e=0;e<n.mito;e++)a(L.mitochondrion,t.range(.13,.17),dr,1.9);for(let e=0;e<n.vesicles;e++)a(L.vacuole,t.range(.12,.22),R(.8,.95,1),1);for(let e=0;e<n.lipid;e++)a(L.lipid,t.range(.06,.1),R(1,.88,.45),1)}var ri=e=>({form:e,organelles:[],hairs:[],others:[],pods:0,at:z(0,0,0),scale:1,spin:1});function ii(e,t,n){let r=nn(),i=ri(r);if(r.halfAxis=e===`luca`?.2:e===`archaeon`?.06:.3,e===`luca`){if(r.wobble=.46,r.wobbleFreq=1.5,r.taperFront=r.taperRear=.04,r.tint=R(1,.66,.34),r.absorb=R(.2,.42,.7),r.rim=R(1.05,1.12,1.05),r.density=1.7,r.granules=2,r.nucleoid=2.6,r.nucleoidColor=R(.55,.95,1.25),r.bump=.26,r.gloss=.7,t(`etherLipids`)&&(r.rim=R(1.12,.92,.6),r.wobble=.3,r.gloss=.8),t(`esterLipids`)&&(r.rim=R(.75,.98,1.2),r.wobble=.55),t(`tetraether`)&&(r.rim=R(1.3,.8,.35),r.wobble=.16,r.gloss=.95),t(`hydFast`)&&(r.tint=R(.9,.78,.6)),t(`hydScarce`)&&(r.tint=R(.7,.8,.85)),t(`hyd2`)&&(r.density+=.12),t(`carbon`)&&(r.density+=.15,r.noiseScale=1.25),t(`ribosomes`)&&(r.granules=3.4),t(`sLayer`)&&(r.lattice=1,r.wobble=.07),t(`murein`)&&(r.halfAxis+=.42,r.wobble=.02,r.taperFront=r.taperRear=.02,r.gloss=.75),t(`skeleton`)&&(r.halfAxis+=.3,r.taperFront=.16),t(`photosystem`)&&(r.tint=R(.5,.86,.45),r.absorb=R(.42,.12,.4),i.organelles.push(U(L.thylakoid,z(0,0,0),.86,R(.3,.75,.32),B.clone(),1+r.halfAxis))),t(`gyrase`)&&(r.tint=R(1.15,.4,.2),r.absorb=R(.1,.52,.8),r.nucleoid=3.4,r.nucleoidColor=R(1.35,.8,.35)),t(`sulfur`))for(let e=0;e<7;e++)i.organelles.push(U(L.granule,z((e/3-1)*(.5+r.halfAxis),Math.cos(e*2.4)*.5,Math.sin(e*2.4)*.5),.15,R(1.3,1.1,.25)));if(t(`clasps`)&&(r.lattice=Math.max(r.lattice??0,.5),r.gloss=.95),t(`lamp`)&&r.tint.lerp(R(.45,.62,.3),.5),W(i,n,92,{radius:.013,amp:.1},.22,.62),t(`pili`)&&W(i,n,22,{radius:.022,amp:.3},1.1,2),t(`archaellum`)&&cr(i,5,{length:3.6,radius:.026,amp:.2,waves:2.6,rate:5,idle:5,color:R(1,.86,.6)}),t(`flagellum`)&&lr(i,8,{length:4.6,radius:.03,amp:.3,waves:2.4,rate:7,idle:6}),t(`chemo`))for(let e=0;e<4;e++)i.organelles.push(U(L.granule,z(r.halfAxis+.7,Math.cos(e*1.57)*.24,Math.sin(e*1.57)*.24),.09,R(.6,.9,1)))}else if(e===`archaeon`){r.rim=R(1.2,1,.86),r.tint=R(1,.62,.52),r.absorb=R(.16,.5,.56),r.wobble=.5,r.wobbleFreq=2.1,r.density=1.5,r.granules=1.6,r.nucleoid=2,r.nucleoidColor=R(.7,.86,1.25),t(`actin`)&&(r.wobble=.75,i.pods=.25),t(`tubulin`)&&(r.halfAxis+=.35,r.taperFront=.2),t(`coat`)&&(r.lattice=1,r.wobble=.08,r.halfAxis+=.2,r.bump=.3),t(`sugars`)&&(r.capsule=.7),t(`peptides`)&&(r.density+=.4),t(`slow`)&&(r.granules=.5),(t(`sod`)||t(`catalase`))&&(r.tint=R(1,.72,.36),r.absorb=R(.12,.36,.7)),t(`breathe`)&&(r.tint=R(1,.4,.34),r.absorb=R(.1,.8,.8)),t(`histones`)&&(r.nucleoid=3,r.nucleoidColor=R(.86,.66,1.3)),W(i,n,34,{radius:.014,amp:.14},.25,.7);for(let e=0;e<5;e++){let{n:t}=V(r,n.range(.1,.9),e*2.5+.7);i.others.push({pos:t.clone().multiplyScalar(n.range(.98,1.1)),axis:t,radius:n.range(.14,.24),half:0,color:R(1,.7,.58),core:R(.9,.7,.6),density:.9})}if(t(`arms`)||W(i,n,3,{radius:.05,amp:.5,color:R(1,.8,.68)},1.2,1.9),t(`arms`))for(let e=0;e<9;e++){let{p:t,n:a}=V(r,n.range(.1,.9),e*2.4);i.hairs.push(H(t,a,{mode:2,length:n.range(2.2,3.6),radius:.085,amp:.55,idle:.8,rate:.2,phase:n.range(0,6),color:R(1,.88,.68)}))}if(t(`escrt`))for(let e=0;e<7;e++){let{n:t}=V(r,n.next(),e*1.9);i.others.push({pos:t.clone().multiplyScalar(n.range(1.3,2.4)),axis:t,radius:n.range(.13,.24),half:0,color:R(1,.9,.7),core:R(.9,.8,.6),density:.3})}if(t(`syntrophy`))for(let e=0;e<4;e++){let{n:t}=V(r,n.range(.2,.8),e*1.57+.5);i.others.push({pos:t.clone().multiplyScalar(1.42),axis:sr(t,e),radius:.42,half:.9,color:R(.6,.85,.9),core:R(.5,.75,1),density:.8})}}else{r.tint=R(.36,.82,.66),r.absorb=R(.72,.1,.34),r.rim=R(.72,1,1),r.density=.72,r.wobble=.03,r.gloss=.8;let e=t(`antenna`)?R(.1,.7,.62):ti;if(t(`antenna`)&&(r.tint=R(.24,.78,.74),r.absorb=R(.95,.12,.26)),t(`carotenoids`)&&(r.tint=R(.8,.72,.26),r.absorb=R(.3,.18,.75),r.rim=R(1.1,.95,.6)),t(`sunscreen`)&&(r.absorb=R(.35,.3,.8),r.rim=R(1.15,.85,.4),r.capsule=Math.max(r.capsule,.5)),t(`slime`)&&(r.capsule=1),t(`survive`)&&(r.bump=.05,r.gloss=1,r.rim.multiplyScalar(1.2)),t(`copies`)&&(r.nucleoid=1.7),t(`lens`)&&(r.gloss=1,r.halfAxis=.05),i.organelles.push(U(L.thylakoid,z(0,0,0),.88,e,B.clone(),1+r.halfAxis)),t(`carboxysome`))for(let e=0;e<5;e++)i.organelles.push(U(L.granule,z((e-2)*.24,n.gauss()*.2,n.gauss()*.2),.11,R(.9,.95,.6)));if(t(`vesicles`))for(let e=0;e<6;e++)i.organelles.push(U(L.vacuole,z(n.gauss()*.4,n.gauss()*.34,n.gauss()*.34),.15,R(1,1,1),B.clone(),2.2));if(t(`leaky`))for(let e=0;e<6;e++)i.others.push({pos:z(n.gauss(),n.gauss(),n.gauss()).normalize().multiplyScalar(n.range(1.25,1.7)),axis:B.clone(),radius:.08,half:0,color:R(1,.95,.8),core:R(1,1,.9),density:.4});if(t(`filament`)||t(`nitrogen`)){i.spin=0;let n=t(`filament`)?7:3;for(let a=1;a<=n;a++){let n=t(`nitrogen`)&&a===2;i.others.push({pos:z(-a*(2*r.halfAxis+1.72),.05*a*Math.sin(a),.12*a*Math.cos(a*.7)),axis:B.clone(),radius:n?1.15:1,half:r.halfAxis,color:n?R(.85,.9,.5):r.tint.clone(),core:n?R(.9,.9,.6):e.clone(),density:n?.35:1.15})}}if(t(`toxin`))for(let e=0;e<5;e++)i.organelles.push(U(L.granule,z(n.gauss()*.4,n.gauss()*.3,n.gauss()*.3),.08,R(.85,.4,1)));W(i,n,12,{length:.7,radius:.012,color:R(.8,1,.95)})}if(t(`granules`)||t(`hoard`))for(let e=0;e<4;e++)i.organelles.push(U(L.granule,z((e-1.5)*.42*(.5+r.halfAxis),n.gauss()*.24,n.gauss()*.24),n.range(.11,.17),R(1,.86,.5)));return i}function G(e,t,n,r){let i=nn(),a=ri(i);if(i.nucleoid=0,i.wobble=.1,i.density=.34,i.noiseScale=1.5,i.halfAxis=.25,e===`protist`){if(i.tint=R(.9,.86,.68),i.absorb=R(.14,.14,.24),i.halfAxis=.5,i.taperRear=.42,i.wobble=.34,i.density=.62,a.pods=.42,a.spin=.15,ni(a,n,{mito:t(`mitochondria`)?9:4,vesicles:t(`lysosome`)?4:1,chloro:t(`stolen`)?4:0,lipid:t(`cyst`)?5:1}),t(`stolen`)&&(i.absorb=R(.3,.06,.26)),t(`sterols`)&&(i.wobble=.55,i.rim=R(.9,1.05,1.1)),t(`mouth`)&&(i.taperFront=.3,i.halfAxis=.6),t(`shell`)&&(a.pods=0,i.lattice=1,i.bump=.4,i.wobble=0,i.tint=R(1,.76,.42),i.rim=R(1.2,.95,.6),i.density=.6),t(`matrix`)&&(i.capsule=.8),t(`cyst`)&&(i.gloss=.9),t(`harpoons`))for(let e=0;e<26;e++){let{p:t,n:r}=V(i,n.range(.05,.95),e*2.4,.9);a.hairs.push(H(t,r,{length:.3,radius:.04,amp:0,phase:e,color:R(1,1,.9)}))}if(t(`pseudopods`)&&(a.pods=1,i.wobble=.2,a.spin=0),t(`glue`))for(let e=0;e<8;e++){let{p:t,n:r}=V(i,n.next(),e*.8);a.hairs.push(H(t,r,{length:.24,radius:.06,amp:.05,phase:e,color:R(1,.85,.7)}))}if(t(`cilia`)){a.spin=.5,a.pods=0,i.wobble=.12;for(let e=0;e<13;e++)for(let t=0;t<14;t++){let n=(e+.5)/13,{p:r,n:o}=V(i,n,(t+e%2*.5)/14*6.283),s=B.clone().multiplyScalar(-1).addScaledVector(o,o.x).normalize();a.hairs.push({...H(r,o,{mode:3,length:.52,radius:.017,rate:3,idle:9,phase:-n*9-t*.12}),side:s})}}else{if(t(`collar`))for(let e=0;e<30;e++){let t=e/30*6.283;a.hairs.push(H(z(i.halfAxis+.72,Math.cos(t)*.52,Math.sin(t)*.52),z(1,Math.cos(t)*.42,Math.sin(t)*.42),{length:1.1,radius:.022,amp:.03,phase:e,color:R(.95,1,1)}))}if(!t(`pseudopods`)||t(`whip`)){let e=t(`whip`)?1.45:1;if(t(`collar`))a.hairs.push(H(z(i.halfAxis+.85,0,0),B,{mode:1,length:3,radius:.045,amp:.42,waves:1.6,rate:4,idle:7}));else{let t=z(i.halfAxis+.45,.2,.74);a.hairs.push(H(t,z(.95,.5,.3),{mode:1,length:2.5*e,radius:.04,amp:.36,waves:1.3,rate:4,idle:7})),a.hairs.push(H(t,z(-.62,.2,.85),{mode:1,length:3*e,radius:.045,amp:.3,waves:1.5,rate:4,idle:6,phase:2}))}}}}else{i.tint=R(.55,.85,.38),i.absorb=R(.55,.06,.62),i.rim=R(.9,1.1,.85),i.wobble=.04;let e=t(`chlB`)?R(.14,.78,.1):t(`screen`)?R(.46,.55,.14):ei;if(ni(a,n,{mito:3,vesicles:1,chloro:0,lipid:t(`bitter`)?4:1,nucleus:.3}),a.organelles.unshift(U(L.chloroplast,z(-.22,0,0),.78,e,B.clone(),1.06)),a.organelles.push(U(L.vacuole,z(i.halfAxis+.5,.18,0),.13,R(1,1,1))),t(`pyrenoid`)&&a.organelles.push(U(L.granule,z(-.5,.05,0),.24,R(.8,.95,.6))),t(`starch`))for(let e=0;e<6;e++)a.organelles.push(U(L.granule,z(n.gauss()*.35,n.gauss()*.3,n.gauss()*.3),.1,R(1,1,.95)));t(`eyespot`)&&a.organelles.push(U(L.lipid,z(.18,.55,.5),.13,R(1,.25,.05))),t(`screen`)&&(i.absorb=R(.3,.2,.75)),t(`cellulose`)&&(i.wobble=0,i.gloss=.95,i.rim=R(1.1,1.25,1),i.bump=.06),t(`zygote`)&&(i.bump=.5,i.lattice=.6,i.rim=R(1.3,.95,.5),i.tint=R(.75,.72,.25)),t(`eggs`)&&(i.halfAxis=.1);let r=t(`twin`)?2:1;for(let e=0;e<r;e++){let n=r===1?0:e?1:-1,[o,s]=r===1?[z(i.halfAxis+.4,.1,.76),z(-.3,.2,1)]:[z(i.halfAxis+.9,0,n*.14),z(.75,0,n*.8)];a.hairs.push(H(o,s,{mode:1,length:t(`twin`)?3.4:2.3,radius:.045,amp:.4,waves:1.1,rate:3,idle:6,phase:e*Math.PI}))}let o=(t,n,r=B.clone(),i=.12)=>({pos:t,axis:r,radius:n,half:i,color:R(.6,.9,.4),core:e.clone(),density:1.2});if(t(`rolling`)){a.spin=.35,a.scale=.2,a.at.set(.95,0,0);for(let e=0;e<90;e++){let n=1-2*(e+.5)/90,r=Math.sqrt(1-n*n),i=e*2.39996,s=z(Math.cos(i)*r,n,Math.sin(i)*r);a.others.push(o(s.clone().multiplyScalar(1.05),t(`soma`)&&e%9==0?.13:.075,s,0))}for(let e=0;e<4;e++)a.others.push(o(z(n.gauss()*.3,n.gauss()*.3,n.gauss()*.3),.24,B.clone(),0));a.hairs.length=0}else if(t(`joined`)||t(`clump`)){let e=t(`joined`),n=t(`apical`)?13:7;a.scale=e?.62:.6,a.spin=0;for(let t=1;t<=n;t++)if(!e){let e=t*2.4,r=1-2*t/(n+1),i=Math.sqrt(1-r*r);a.others.push(o(z(Math.cos(e)*i,r,Math.sin(e)*i).multiplyScalar(.98),.56))}else if(t<=7)a.others.push(o(z(-t*1.32,Math.sin(t*.5)*.12*t,0),.6-t*.01,B.clone(),.45));else{let e=t-7,n=e%2?1:-1,r=2+Math.floor(e/2)*2,i=z(.6,.75*n,.35*n).normalize();a.others.push(o(z(-r*1.32,.2,0).addScaledVector(i,1.1+(e>3?1.1:0)),.5,i,.4))}}}if(r>1){a.scale=1/Math.cbrt(r)**.85;let e=1-a.scale*.35;a.at.set(e,0,0),a.spin=0;let t=a.hairs.filter(e=>e.mode===1)[0];for(let n=1;n<r;n++){let o=1-2*n/r,s=Math.sqrt(Math.max(0,1-o*o)),c=n*2.39996,l=z(o,Math.cos(c)*s,Math.sin(c)*s);a.others.push({pos:l.clone().multiplyScalar(e),axis:l.clone(),radius:a.scale*.98,half:i.halfAxis,color:i.tint.clone().multiplyScalar(1.1),core:R(1,.62,.38),density:.75}),t&&a.hairs.push(H(l.clone().multiplyScalar(e+a.scale*1.15).sub(a.at).divideScalar(a.scale),l,{mode:1,length:t.length*.8,radius:t.radius,amp:t.amp,waves:t.waves,rate:t.rate,idle:t.idle,phase:n*1.7,color:t.color}))}}return a}function ai(e,t,n=1){let r=e=>t.includes(e),i=new D(91);return e===`luca`||e===`archaeon`||e===`cyano`?ii(e,r,i):G(e===`alga`?`alga`:`protist`,r,i,n)}function oi(e,t){let n=new D(t),r=e=>t=>e.includes(t);if(e===`flagellate`){let e=G(`protist`,r([`whip`,`mouth`]),n,1);return e.form.tint=R(.9,.78,.62),e}if(e===`ciliate`){let e=G(`protist`,r([`cilia`,`mouth`,`lysosome`,`mitochondria`]),n,1);e.form.halfAxis=.8,e.form.tint=R(.8,.84,.72),e.form.density=.42,e.hairs.length=0;for(let t=0;t<19;t++)for(let n=0;n<15;n++){let r=(t+.5)/19,{p:i,n:a}=V(e.form,r,(n+t%2*.5)/15*6.283);e.hairs.push({...H(i,a,{mode:3,length:.34,radius:.012,rate:3,idle:10,phase:-r*14-n*.12}),side:B.clone().multiplyScalar(-1).addScaledVector(a,a.x).normalize()})}return e}if(e===`amoeba`){let e=G(`protist`,r([`pseudopods`,`lysosome`,`mitochondria`,`cyst`]),n,1);return e.form.halfAxis=.3,e.form.flatten=.35,e.form.density=.4,e.form.granules=1.5,e.hairs.length=0,e}let i=G(`protist`,r([`pseudopods`,`whip`,`lysosome`,`mitochondria`]),n,1);return i.form.tint=R(.92,.8,.7),i}var K=(e,t,n)=>new j(e,t,n),q=new T,J=new T,Y=new T,X=new T,Z=new T,Q=new m,si=new m,ci=new T(1,0,0),$=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},li={cyst:{round:1,wall:1},zygote:{round:1,wall:1},slow:{round:.8,wall:.3},shell:{round:0,wall:0}},ui={cyano:K(.66,.4,.84),alga:K(.9,.74,.26)},di=K(.8,.82,.66),ea=class{body;cell;angle=0;lastPhase=0;fixed;quat=new m;centre=new T;meal={kind:L.prey,pos:new T,radius:0,axis:ci.clone(),stretch:1,color:K(.62,.8,.5)};viral;constructor(e,t,n,r){this.body=n,this.cell=new an(e,t,{...n.form},r?24:18),this.fixed=n.organelles,this.viral=Array.from({length:r?7:0},(e,t)=>{let n=t*2.4,r=1-2*(t+.5)/7,i=Math.sqrt(1-r*r);return{kind:L.granule,pos:new T(r*.5,Math.cos(n)*i*.45,Math.sin(n)*i*.45),radius:0,axis:ci.clone(),stretch:1,color:K(1,.35,.75)}})}draw(e,t,r,i){let{body:a,cell:o}=this,s=e.phase-this.lastPhase;this.lastPhase=e.phase,Math.abs(s)<3&&(this.angle+=s*.22*a.spin),re(...e.h,this.quat).multiply(si.setFromAxisAngle(ci,this.angle));let c=e.size*a.scale,l=(e.growth??0)*.38;this.centre.copy(a.at).multiplyScalar(e.size).applyQuaternion(this.quat).add(e.pos);let u=e.shut??0,d=u*(e.round??1),f=o.form,p=a.form;f.halfAxis=n.lerp(p.halfAxis+l,.06+l*.4,d),f.taperFront=p.taperFront*(1-d),f.taperRear=p.taperRear*(1-d),f.wobble=p.wobble*(1-d),f.wall=u*(e.wall??0),f.density=p.density*(1+.5*f.wall),o.split=$(.45,.95,e.growth??0),o.divide=e.divide??0,o.glow=e.glow??0,e.tint&&o.glowTint.copy(e.tint),o.bendZ=n.clamp(e.bend*.03,-.14,.14)/(.6+o.form.halfAxis);let h=(o.organelles.length=0,o.organelles);for(let t of this.fixed)h.push(e.swell&&t.kind===L.vacuole?{...t,radius:t.radius*(1+.55*e.swell)}:t);if(e.virus)for(let[t,n]of this.viral.entries())n.radius=.1*$(t*.5,t*.5+1.5,e.virus),h.push(n);let g=e.prey??0;if(g>.01){let t=e.digest??1,r=n.lerp(o.form.halfAxis+.95,.12,$(0,.4,t)),i=Math.min(.55,g/a.scale)*(1-.35*t);this.meal.pos.set(r,0,0),this.meal.radius=i,h.push(this.meal),o.prey.set(r,0,0,t<.45?i:0)}else o.prey.set(0,0,0,0);for(let t=0;t<4;t++){let n=o.pods[t],r=a.pods*(1-u);if(r<=.02){n.set(0,0,0,0);continue}let i=e.time*(.35+.5*e.effort)+t*1.9,s=$(-.5,.9,Math.sin(i)),c=t*1.7+Math.floor((i+1.57)/6.283)*2.3,l=.4+.5*Math.min(1,e.effort);q.set(l,Math.cos(c)*.42,Math.sin(c)*.8).normalize();let d=(.75+1.15*s*r)*(1+o.form.halfAxis*.4);n.set(q.x*d,q.y*d,q.z*d,(.34+.12*(1-s))*Math.min(1,r*2)*.8)}if(o.mesh.visible=!0,o.update(this.centre,this.quat,c,t),u<.95&&t.position.distanceTo(e.pos)<e.size*26+12)for(let t of a.hairs)Y.copy(t.base),Y.x+=Math.sign(Y.x)*l*Math.min(1,Math.abs(t.base.x)/Math.max(.3,a.form.halfAxis)),e.divide&&e.divide>.02&&(Y.x+=Math.sign(Y.x)*e.divide*.95),Y.multiplyScalar(c).applyQuaternion(this.quat).add(this.centre),r.add({base:Y,dir:X.copy(t.dir).applyQuaternion(this.quat),side:Z.copy(t.side).applyQuaternion(this.quat),length:t.length*c*(1-u),radius:t.radius*c,amp:t.amp*c,waves:t.waves,rate:0,phase:t.phase+e.phase*t.rate+e.time*t.idle,mode:t.mode,color:t.color});for(let t of a.others)i.push({pos:t.pos.clone().multiplyScalar(e.size).applyQuaternion(this.quat).add(e.pos),quat:new m().setFromUnitVectors(ci,q.copy(t.axis).normalize()).premultiply(this.quat),radius:t.radius*e.size,half:t.half,color:t.color,core:t.core,density:t.density,seed:(t.pos.x*7.13+t.pos.y*3.7)%1,glow:(e.glow??0)*.6})}hide(){this.cell.mesh.visible=!1}dispose(){this.cell.mesh.removeFromParent(),this.cell.dispose()}};function ta(){let e=[new u(.62,0).scale(1,1.18,1).translate(0,1.35,0),new A(.13,.13,1.1,8,1).translate(0,.15,0).toNonIndexed(),new A(.3,.3,.12,6,1).translate(0,-.45,0).toNonIndexed()];for(let t=0;t<6;t++){let n=t/6*6.283,r=new A(.035,.035,.95,4,1).translate(0,.47,0).rotateZ(-.75).translate(.2,-.45,0).rotateY(n).toNonIndexed(),i=new A(.03,.02,1.15,4,1).translate(0,-.57,0).rotateZ(.32).translate(.85,.24,0).rotateY(n).toNonIndexed();e.push(r,i)}for(let t of e)t.deleteAttribute(`uv`);let t=it(e);return t.computeVertexNormals(),t}var na={flagellate:5,ciliate:3,amoeba:3,host:4},ra=class t{pipeline;scene;env;framing={distance:7,lift:.3};pos=new T;anchor=new O;fil;heroFil;swarm;phages;puffs;pool=new Map;missed=new WeakMap;player=null;genome=[];cells=1;digestMax=1;m=new f;constructor(e,t,n,r){this.pipeline=e,this.scene=t,this.env=n;let i=n.world;this.fil=new on(i,1400,34,4),this.heroFil=new on(i,420,84,6),this.swarm=new sn(e,i,900);let a=ta(),o=N(new p({color:K(.95,.78,.86),roughness:.35,metalness:0,flatShading:!0}),M({}));this.phages=new s(a,o,60),this.phages.frustumCulled=!1,this.phages.layers.set(_.opaque),this.puffs=new rt(e,n.lamp),t.add(this.fil.mesh,this.heroFil.mesh,this.swarm.mesh,this.phages,this.puffs.mesh);for(let[n,a]of Object.entries(na))r.creatures.some(e=>e.sp.id===n)&&this.pool.set(n,Array.from({length:a},(r,a)=>{let o=new ea(e,i,oi(n,40+a*7),!1);return t.add(o.cell.mesh),o}))}static async create(n,r){let i=new e,a=r.stage.id===`vent`?or:r.stage.id===`mat`?nr:ir;return new t(n,i,await a(n,i,r.layout),r)}adopt(e,t){this.genome=t,this.cells=e.you.cells,this.player?.dispose();let n=ai(e.lineage.id,t,this.cells);this.player=new ea(this.pipeline,this.env.world,n,!0),this.scene.add(this.player.cell.mesh),this.framing.distance=7+n.form.halfAxis*2.6*n.scale}update(e,t,n){let{anchor:r,fil:i,heroFil:a}=this;e.you.cells!==this.cells&&this.adopt(e,this.genome),r.follow(e,n.lag),r.player(this.pos);let o=e.you;this.env.clock?.(e.clock),this.env.world.uniforms.uPixel.value=2*Math.tan(t.fov*Math.PI/360)/this.pipeline.height;let s=[];if(i.begin(),a.begin(),(o.handling>this.digestMax||o.handling===0)&&(this.digestMax=Math.max(.2,o.handling)),this.player){let r=+!o.alive,i=e.posture?.id??``,c=$(0,1,e.fold),l=li[i];this.player.draw({pos:this.pos,h:[o.hx,o.hy,o.hz],size:e.traits.size,phase:o.phase,effort:o.effort,bend:o.bend,time:n.time,growth:e.colony?0:o.biomass,divide:n.divide,glow:n.pain+r*.5,tint:n.painTint,prey:e.held?e.held.size/e.traits.size:o.prey,digest:e.held?.3:1-o.handling/this.digestMax,virus:o.virus,...l?{shut:c,...l}:{},...i===`vesicles`?{swell:c}:{}},t,a,s)}this.threads(e,n),this.neighbours(e,t,n,s);let c=K(1,.74,.36),l=K(.72,.95,1),u=e.lineage.particles,d=0;for(let n of u){let i=n.id===`mineral`?l:c;for(let a=0;a<n.count;a++){let a=e.particles[d++];r.at(a,q),q.distanceToSquared(t.position)>2116||s.push({pos:q.clone(),quat:Q.identity().clone(),radius:a.r*1.25,half:n.id===`mineral`?0:a.seed*.9,color:i,core:i,density:1.5,seed:a.seed,glow:.35})}}this.swarm.update(s,t.position),i.end(),a.end();let{puffs:f}=this;f.begin();for(let t of e.traces)(t.kind===`cloud`||t.kind===`blood`)&&f.trace(t,r.at(t,q),t.kind===`cloud`?ui[e.lineage.id]??di:di,t.kind===`cloud`?.8:.6);f.end(t)}threads(e,t){let{heroFil:n,anchor:r,pos:i}=this,a=e.traits.size,o=(e,o,s,c)=>{r.at(e,J);let l=X.subVectors(J,i).length();if(l>a*16||l<a*.5)return;X.divideScalar(l),Z.set(Math.sin(o*2.4+.5),Math.cos(o*2.4+.5),Math.sin(o*4.1)).addScaledVector(X,-X.dot(Z)).normalize(),Y.copy(i).addScaledVector(X,a*.8).addScaledVector(Z,a*c.fan),J.addScaledVector(Z,a*c.fan*.45).sub(Y);let u=J.length();n.add({base:Y,dir:X.copy(J).divideScalar(u),side:Z.addScaledVector(X,-X.dot(Z)).normalize(),length:u*s,radius:c.radius*a,amp:c.amp*a,waves:1,rate:0,phase:o*1.7+t.time*3,mode:2,color:c.color})};for(let t of e.traces){if(!t.to)continue;let e=t.age/t.life;if(t.kind===`dart`)for(let n=0;n<9;n++)o(t.to,n,$(0,.1,e)*(1-$(.7,1,e)),{radius:.03,amp:.02,fan:.5,color:K(1.3,1.3,1.1)});else t.kind===`reel`&&o(t.to,t.seed*40,$(0,.16,e)*(1-$(.85,1,e)),{radius:.026,amp:.5*(1-e),fan:.3,color:K(1.1,1,.8)})}if(e.partner&&e.linked>0)for(let t=0;t<2;t++)o(e.partner,t*3,$(0,.2,e.linked),{radius:.055-t*.02,amp:.12,fan:.12,color:K(.8,1.05,1.4)})}clock(e,t){let n=(this.missed.get(e)??0)+(e.numb>0?t.dt:0);return n>0&&this.missed.set(e,n),t.time-n}neighbours(e,t,n,r){let{anchor:i,fil:a}=this,o=0,s=new Map;for(let a of e.creatures){i.at(a,J);let e=J.distanceTo(t.position);if(e>95)continue;let c=a.sp.id;if(this.pool.has(c)){let t=s.get(c)??[];t.push({c:a,d:e}),s.set(c,t)}else c===`phage`?o<60&&e<60&&(Q.setFromEuler(new l(Math.sin(a.phase*.9+a.id)*2,a.phase*.5+a.id,Math.cos(a.phase*.7+a.id*2)*2)),this.phages.setMatrixAt(o++,this.m.compose(J,Q,q.setScalar(a.size*1.7)))):e>72||this.small(a,e,n,r)}this.phages.count=o,this.phages.instanceMatrix.needsUpdate=!0;for(let[e,o]of this.pool){let c=(s.get(e)??[]).sort((e,t)=>e.d-t.d);o.forEach((e,o)=>{let s=c[o];if(!s){e.hide();return}let l=s.c;i.at(l,J),e.draw({pos:J.clone(),h:[l.hx,l.hy,l.hz],size:l.size,phase:l.phase,effort:l.numb>0?0:l.state===`hunt`||l.state===`flee`?1.4:.6,bend:l.bend,time:this.clock(l,n)+l.id*1.7,prey:l.jaw>.05?.3*l.jaw:0,digest:1-l.jaw*.8},t,a,r)});for(let e of c.slice(o.length)){let t=e.c;e.d>80||(i.at(t,J),r.push({pos:J.clone(),quat:re(t.hx,t.hy,t.hz,Q).clone(),radius:t.size,half:.4,color:K(.8,.8,.7),core:K(.7,.62,.9),density:.4,seed:t.hue,glow:0}))}}}small(e,t,n,r){let{fil:i}=this,a=e.sp.id,o=this.clock(e,n),s=re(e.hx,e.hy,e.hz,Q).clone(),c=X.set(e.hx,e.hy,e.hz).clone(),l=J.clone(),u=(n,r,a,u,d=0,f=0,p=1)=>{if(!(t>40))for(let t=0;t<p;t++){let m=Z.set(0,1,0).applyQuaternion(s).clone(),h=p===1?0:2*t/(p-1)-1,g=new T(0,0,h).applyQuaternion(s),_=d===1;i.add({base:l.clone().addScaledVector(c,(_?1:-1)*e.size*(f+.92)).addScaledVector(g,e.size*.15),dir:c.clone().multiplyScalar(_?.6:-1).addScaledVector(g,_?.9:.42).addScaledVector(m,_?0:(.5-Math.abs(h))*.4).normalize(),side:_?g:m,length:n*e.size,radius:r*e.size,amp:a*e.size,waves:_?1.1:2.6,rate:0,phase:e.phase*6+o*6+e.hue*9+t*3.14,mode:d,color:u})}},d=(t,n,i,a,o,c=l)=>r.push({pos:c,quat:s,radius:t,half:n,color:i,core:a,density:o,seed:e.hue,glow:0});switch(a){case`coccus`:d(e.size,0,K(.95,.74,.52),K(.95,.72,.5),.95),e.hue>.45&&d(e.size*.96,0,K(.95,.74,.52),K(.95,.72,.5),.95,l.clone().addScaledVector(c,e.size*1.7));break;case`chain`:for(let t=0;t<6;t++){let n=Math.sin(e.phase*.2+t*.7)*.25*t;d(e.size,.18,K(.2,.78,.6),K(.12,.62,.4),1.25,l.clone().addScaledVector(c,-t*e.size*1.85).add(Z.set(0,n*.4,n).applyQuaternion(s).multiplyScalar(e.size)))}break;case`partner`:d(e.size,1.1,K(.5,.74,.95),K(.55,.7,1),1);break;case`aerobe`:d(e.size,1.25,K(1,.58,.34),K(1,.42,.24),1.2),u(4.6,.05,.34,K(1,.85,.7),0,1.25,3);break;case`greenAlga`:d(e.size,.18,K(.42,.86,.3),K(.16,.74,.12),1.35),u(2.8,.05,.4,K(.95,1,.9),1,.18,2);break;default:{let t=e.hue,n=.8+1.5*t;d(e.size,n,K(.6+.35*t,.84-.1*t,.8-.3*t),K(.95,.75,.55),.8),e.hue>.35&&u(4.4,.045,.34,K(.92,.96,.95),0,n,3)}}}dispose(){this.player?.dispose();for(let e of this.pool.values())for(let t of e)t.dispose();this.fil.dispose(),this.heroFil.dispose(),this.puffs.dispose(),this.swarm.mesh.geometry.dispose(),this.swarm.mesh.material.dispose(),this.phages.geometry.dispose(),this.phages.material.dispose(),this.phages.dispose(),this.env.dispose(),this.scene.environment?.dispose()}};export{ra as MicroView};