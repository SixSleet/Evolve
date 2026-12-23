import{A as e,B as t,C as n,D as r,E as i,F as a,G as o,H as s,I as c,J as l,K as u,L as d,M as f,N as p,O as m,P as h,R as g,S as _,T as v,U as y,V as b,W as x,X as S,Y as C,_ as ee,a as w,b as te,c as ne,d as T,f as E,g as D,h as O,i as re,j as k,k as A,l as ie,m as ae,n as oe,o as se,p as ce,q as le,r as ue,s as de,t as et,u as tt,v as nt,w as rt,x as it,y as at,z as j}from"./index-D_De6CZn.js";function ot(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new E;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=st(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=st(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function st(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?rt:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new T(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var M=`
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
}`,ct=`
varying vec2 vUv;
uniform mat4 uInvProj;
uniform mat4 uCamWorld;
${M}
void main() {
  vec4 v = uInvProj * vec4(vUv * 2.0 - 1.0, 1.0, 1.0);
  vec3 d = normalize((uCamWorld * vec4(normalize(v.xyz / v.w), 0.0)).xyz);
  gl_FragColor = vec4(microBackground(d), FAR_DEPTH);
}`,lt=`
varying vec2 vUv;
uniform sampler2D tScene;
uniform mat4 uInvProj;
uniform mat4 uCamWorld;
uniform float uHaze;
uniform vec4 uPlumes[PLUMES]; // x, z, radius, strength
uniform vec3 uPlumeColor;
uniform vec2 uPlumeB[PLUMES]; // height of the opening, phase of the sway
uniform float uPlumeTime;
${M}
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
}`,ut=`
varying vec3 vWorld;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWorld = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,dt=`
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
${M}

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
}`,N={nucleus:1,mitochondrion:2,chloroplast:3,vacuole:4,lipid:5,prey:6,granule:7,thylakoid:8},en=()=>({halfAxis:.35,taperFront:.08,taperRear:.12,flatten:0,wobble:.08,wobbleFreq:1.6,tint:new O(.75,.86,.72),absorb:new O(.1,.05,.08),rim:new O(.95,1,1),density:.55,granules:.9,nucleoid:1,noiseScale:1,bump:.16,gloss:.6,lattice:0,capsule:0,nucleoidColor:new O(.95,.72,.5),ior:1.09}),tn=new r(1.08,3),nn=class{mesh;form;organelles=[];pods=[0,1,2,3].map(()=>new S(0,0,0,0));prey=new S(0,0,0,0);divide=0;split=0;bendY=0;bendZ=0;glow=0;glowTint=new O(1,.2,.1);max;tmp=new C;constructor(e,t,n=en(),r=16){this.form=n,this.max=r;let i=e=>Array.from({length:e},()=>new S(0,0,0,0)),o=new y({vertexShader:ut,fragmentShader:dt,side:1,defines:{STEPS:e.quality.cellSteps,ORGANELLES:r},uniforms:{...t.uniforms,uToLocal:{value:new h},uToWorld:{value:new h},uViewProj:{value:new h},uView:{value:new h},uScale:{value:1},tBackdrop:e.backdrop,uResolution:e.resolution,uTint:{value:n.tint},uAbsorb:{value:n.absorb},uRimColor:{value:n.rim},uNucleoidColor:{value:n.nucleoidColor},uInside:{value:new S},uSurface:{value:new S},uSplit:{value:0},uIor:{value:1.09},uBound:{value:2},uGlow:{value:0},uGlowTint:{value:this.glowTint},uBody:{value:new S},uMotion:{value:new S},uDivide:{value:0},uPods:{value:this.pods},uPrey:{value:this.prey},uOrgA:{value:i(r)},uOrgB:{value:i(r)},uOrgC:{value:i(r)},uOrgCount:{value:0}}});this.mesh=new a(tn,o),this.mesh.layers.set(w.translucent),this.mesh.frustumCulled=!1}update(e,t,n,r){let i=this.form,a=this.mesh.material.uniforms,o=1.25+i.halfAxis+this.divide*.6+i.wobble;for(let e of this.pods)e.w>0&&(o=Math.max(o,Math.hypot(e.x,e.y,e.z)+e.w*1.4));this.prey.w>0&&(o=Math.max(o,Math.hypot(this.prey.x,this.prey.y,this.prey.z)+this.prey.w*1.6));let s=a.uToWorld.value;this.tmp.setScalar(n),s.compose(e,t,this.tmp),a.uToLocal.value.copy(s).invert(),a.uViewProj.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),a.uView.value.copy(r.matrixWorldInverse),a.uScale.value=n,a.uBound.value=o,this.mesh.position.copy(e),this.mesh.quaternion.copy(t),this.mesh.scale.setScalar(n*o),a.uBody.value.set(i.halfAxis,i.taperFront,i.taperRear,i.flatten),a.uMotion.value.set(i.wobble,i.wobbleFreq,this.bendY,this.bendZ),a.uInside.value.set(i.density,i.granules,i.nucleoid,i.noiseScale),a.uSurface.value.set(i.bump,i.gloss,i.lattice,i.capsule),a.uDivide.value=this.divide,a.uSplit.value=this.split,a.uIor.value=i.ior,a.uGlow.value=this.glow;let c=this.tmp.copy(r.position).applyMatrix4(a.uToLocal.value),l=this.organelles.filter(e=>e.radius>.001).sort((e,t)=>t.pos.distanceToSquared(c)-e.pos.distanceToSquared(c)).slice(0,this.max),u=a.uOrgA.value,d=a.uOrgB.value,f=a.uOrgC.value;l.forEach((e,t)=>{u[t].set(e.pos.x,e.pos.y,e.pos.z,e.radius),d[t].set(e.axis.x,e.axis.y,e.axis.z,e.stretch),f[t].set(e.color.r,e.color.g,e.color.b,e.kind)}),a.uOrgCount.value=l.length}dispose(){this.mesh.material.dispose()}},rn=class{capacity;mesh;a=[];n=0;constructor(e,t,r=40,i=5){this.capacity=t;let o=new A,s=[],c=[];for(let e=0;e<=r;e++)for(let t=0;t<i;t++){let n=t/i*Math.PI*2;s.push(e/r,Math.cos(n),Math.sin(n))}for(let e=0;e<r;e++)for(let t=0;t<i;t++){let n=(t+1)%i,r=e*i+t,a=e*i+n,o=(e+1)*i+t,s=(e+1)*i+n;c.push(r,o,a,a,o,s)}o.setAttribute(`position`,new n(s,3)),o.setIndex(c);for(let e of[`aBase`,`aDir`,`aSide`,`aWave`,`aTint`]){let n=new m(new Float32Array(t*4),4);n.setUsage(it),o.setAttribute(e,n),this.a.push(n)}o.instanceCount=0;let l=new y({uniforms:{...e.uniforms},defines:{FAR_DEPTH:400 .toFixed(1)},vertexShader:`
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
        ${M}
        void main() {
          vec3 n = normalize(vN);
          vec3 v = normalize(cameraPosition - vW);
          float rim = pow(1.0 - abs(dot(n, v)), 1.6);
          float back = pow(max(dot(-v, uKeyDir), 0.0), 2.0);
          float wrap = dot(n, uKeyDir) * 0.5 + 0.5;
          vec3 light = uKeyColor * (0.16 + 0.42 * wrap * wrap + 0.75 * back) + mix(uGroundColor, uSkyColor, n.y * 0.5 + 0.5) * 0.9 + uGlowColor * 0.18 * max(dot(n, uGlowDir), 0.0);
          vec3 c = vTint * light * (0.5 + 0.9 * rim);
          gl_FragColor = vec4(mix(microBackground(-v), c, 0.25 + 0.75 * vU), vZ);
        }`});this.mesh=new a(o,l),this.mesh.frustumCulled=!1,this.mesh.layers.set(w.opaque)}begin(){this.n=0}add(e){if(this.n>=this.capacity)return;let[t,n,r,i,a]=this.a,o=this.n++;t.setXYZW(o,e.base.x,e.base.y,e.base.z,e.length),n.setXYZW(o,e.dir.x,e.dir.y,e.dir.z,e.radius),r.setXYZW(o,e.side.x,e.side.y,e.side.z,e.mode),i.setXYZW(o,e.amp,e.waves,e.rate,e.phase),a.setXYZW(o,e.color.r,e.color.g,e.color.b,0)}end(){this.mesh.geometry.instanceCount=this.n;for(let e of this.a)e.needsUpdate=!0}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose()}},an=class{capacity;mesh;at;items=[];constructor(e,t,n){this.capacity=n;let i=new r(1.12,1),o=new A;o.setAttribute(`position`,i.getAttribute(`position`));let s=()=>new m(new Float32Array(n*4),4).setUsage(it);this.at={aPos:s(),aRot:s(),aCol:s(),aCore:s()};for(let[e,t]of Object.entries(this.at))o.setAttribute(e,t);let c=new m(new Float32Array(n*3),3).setUsage(it);o.setAttribute(`aExt`,c),o.instanceCount=0;let l=new y({side:1,uniforms:{...t.uniforms,tBackdrop:e.backdrop,uResolution:e.resolution},vertexShader:`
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
        ${M}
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
        }`});this.mesh=new a(o,l),this.mesh.frustumCulled=!1,this.mesh.layers.set(w.translucent)}update(e,t){this.items=e.slice(),this.items.sort((e,n)=>n.pos.distanceToSquared(t)-e.pos.distanceToSquared(t));let n=Math.min(this.capacity,this.items.length),r=this.mesh.geometry.getAttribute(`aExt`);for(let e=0;e<n;e++){let t=this.items[this.items.length-n+e];this.at.aPos.setXYZW(e,t.pos.x,t.pos.y,t.pos.z,t.radius),this.at.aRot.setXYZW(e,t.quat.x,t.quat.y,t.quat.z,t.quat.w),this.at.aCol.setXYZW(e,t.color.r,t.color.g,t.color.b,t.density),this.at.aCore.setXYZW(e,t.core.r,t.core.g,t.core.b,t.seed),r.setXYZ(e,t.half,t.glow,0)}for(let e of Object.values(this.at))e.needsUpdate=!0;r.needsUpdate=!0,this.mesh.geometry.instanceCount=n}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose()}},on=`./public/assets/`,sn=new Map,cn=new o;function ln(e,t=!0){let n=sn.get(e);return n||(n=cn.loadAsync(`${on}${e}`).then(e=>(e.colorSpace=``,t&&(e.wrapS=e.wrapT=b),e.anisotropy=4,e.generateMipmaps=!0,e.minFilter=f,e.premultiplyAlpha=!1,e)),sn.set(e,n)),n}async function un(e){let[t,n]=await Promise.all([ln(`tex/${e}_c.webp`),ln(`tex/${e}_n.webp`)]);return{color:t,detail:n}}var P={uTime:{value:0},uEye:{value:new C},uTile:{value:240}},dn=`
  // Draw the copy of this instance that is nearest to the viewer.
  wpos.xz -= uTile * floor((ibase.xz - uEye.xz) / uTile + 0.5);`;function er(e,t,n){let r=e;return r=r.replace(`#include <common>`,`#include <common>
uniform float uTime;
uniform vec3 uEye;
uniform float uTile;
varying vec3 vWPos;
${t.vertexPars??``}`),n?r=r.replace(`#include <begin_vertex>`,`#ifndef USE_DISPLACEMENTMAP
  vec3 objectNormal = normal;
#endif
#include <begin_vertex>
${t.vertexLocal??``}`):(r=r.replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
  vec3 transformed = vec3(position);
${t.vertexLocal??``}`),r=r.replace(`#include <begin_vertex>`,``)),r=r.replace(`#include <project_vertex>`,`vec4 wpos4 = vec4(transformed, 1.0);
  vec3 ibase = vec3(0.0);
#ifdef USE_INSTANCING
  wpos4 = instanceMatrix * wpos4;
  ibase = instanceMatrix[3].xyz;
#endif
  wpos4 = modelMatrix * wpos4;
  ibase = (modelMatrix * vec4(ibase, 1.0)).xyz;
  vec3 wpos = wpos4.xyz;
${t.vertexWorld??``}
  vWPos = wpos;
  vec4 mvPosition = viewMatrix * vec4(wpos, 1.0);
  gl_Position = projectionMatrix * mvPosition;`),r=r.replace(`#include <worldpos_vertex>`,`vec4 worldPosition = vec4(wpos, 1.0);`)}function tr(e,t){let n=e;return n=n.replace(`#include <common>`,`#include <common>
uniform float uTime;
uniform vec3 uEye;
uniform float uTile;
varying vec3 vWPos;
${t.fragmentPars??``}`),t.albedo&&(n=n.replace(`#include <alphamap_fragment>`,`${t.albedo}
#include <alphamap_fragment>`)),t.surface&&(n=n.replace(`#include <normal_fragment_begin>`,`${t.surface}
#include <normal_fragment_begin>`)),t.normal&&(n=n.replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
${t.normal}`)),t.material&&(n=n.replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
${t.material}`)),t.sun&&(n=n.replace(`#include <lights_fragment_begin>`,tt.lights_fragment_begin.replace(/getDirectionalLightInfo\( directionalLight, directLight \);/,`getDirectionalLightInfo( directionalLight, directLight );
${t.sun}`))),t.occlusion&&(n=n.replace(`#include <aomap_fragment>`,`{ float occ = ${t.occlusion}; reflectedLight.indirectDiffuse *= occ; reflectedLight.indirectSpecular *= occ; }`)),n=n.replace(`#include <opaque_fragment>`,`${t.final??``}
  gl_FragColor = vec4(min(outgoingLight, vec3(400.0)), max(vViewPosition.z, 0.02));`),n=n.replace(`#include <tonemapping_fragment>`,``).replace(`#include <colorspace_fragment>`,``)}var nr=0;function F(e,t={}){let n=`lit${nr++}`;return e.onBeforeCompile=e=>{Object.assign(e.uniforms,P,t.uniforms),e.vertexShader=er(e.vertexShader,t,!1),e.fragmentShader=tr(e.fragmentShader,t)},e.customProgramCacheKey=()=>n,e}function rr(e,t={}){let n=new c(t),r=`litDepth${nr++}`;return n.onBeforeCompile=t=>{Object.assign(t.uniforms,P,e.uniforms),t.vertexShader=er(t.vertexShader,e,!0)},n.customProgramCacheKey=()=>r,n}var I=(e,t,n=3)=>`
  #if NUM_DIR_LIGHTS > 0
  {
    vec3 Lt = normalize(directionalLights[0].direction + normal * 0.35);
    float through = pow(clamp(dot(normalize(vViewPosition), -Lt), 0.0, 1.0), ${n.toFixed(2)}) + 0.12;
    outgoingLight += directionalLights[0].color * RECIPROCAL_PI * through * (${e}) * (${t});
  }
  #endif`,L=64;function ir(e,t,n,r){let i=Math.imul(e,374761393)^Math.imul(t,668265263)^Math.imul(n,0x7fffffff)^Math.imul(r,0x4bf19f61);return i=Math.imul(i^i>>>13,0x4bf19f61),((i^=i>>>16)>>>0)/0xffffffff}var ar=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],R=(e,t)=>(e%t+t)%t;function z(e,t,n,r,i){let a=Math.floor(e),o=Math.floor(t),s=Math.floor(n),c=e-a,l=t-o,u=n-s,d=e=>e*e*e*(e*(e*6-15)+10),f=d(c),p=d(l),m=d(u),h=0;for(let e=0;e<8;e++){let t=e&1,n=e>>1&1,d=e>>2&1,g=ar[Math.floor(ir(R(a+t,r),R(o+n,r),R(s+d,r),i)*11.999)],_=g[0]*(c-t)+g[1]*(l-n)+g[2]*(u-d);h+=_*(t?f:1-f)*(n?p:1-p)*(d?m:1-m)}return h}function or(e,t,n,r,i){let a=Math.floor(e),o=Math.floor(t),s=Math.floor(n),c=9;for(let l=-1;l<=1;l++)for(let u=-1;u<=1;u++)for(let d=-1;d<=1;d++){let f=a+d,p=o+u,m=s+l,h=R(f,r),g=R(p,r),_=R(m,r),v=f+ir(h,g,_,i)-e,y=p+ir(h,g,_,i+1)-t,b=m+ir(h,g,_,i+2)-n,x=v*v+y*y+b*b;x<c&&(c=x)}return Math.sqrt(c)}var B=null;function sr(){if(B)return B;let e=new Uint8Array(L**3*4),n=e=>Math.max(0,Math.min(255,Math.round(e*255))),r=0;for(let t=0;t<L;t++)for(let i=0;i<L;i++)for(let a=0;a<L;a++){let o=a/L,s=i/L,c=t/L,l=z(o*4,s*4,c*4,4,11)*.55+z(o*8,s*8,c*8,8,12)*.3+z(o*16,s*16,c*16,16,13)*.15,u=(1-Math.abs(z(o*6,s*6,c*6,6,21))*2.2)*.65+(1-Math.abs(z(o*12,s*12,c*12,12,22))*2.2)*.35;e[r++]=n(l*.9+.5),e[r++]=n(1-or(o*5,s*5,c*5,5,31)),e[r++]=n(1-or(o*11,s*11,c*11,11,41)*1.15),e[r++]=n(u)}return B=new ee(e,L,L,L),B.format=t,B.type=le,B.minFilter=f,B.magFilter=k,B.wrapS=B.wrapT=B.wrapR=b,B.generateMipmaps=!0,B.needsUpdate=!0,B}var cr=class{uniforms={uKeyDir:{value:new C(.4,.8,-.45).normalize()},uSunDir:{value:new C(.4,.8,-.45).normalize()},uKeyColor:{value:new O(1,1,1)},uSkyColor:{value:new O(.1,.2,.3)},uGroundColor:{value:new O(.02,.03,.05)},uGlowColor:{value:new O(0,0,0)},uGlowDir:{value:new C(0,-1,0)},uTime:{value:0},tNoise:{value:sr()},uPixel:{value:.0014}};invProj={value:new h};camWorld={value:new h};haze={value:.02};plumes=Array.from({length:6},()=>new S(0,0,1,0));plumeColor={value:new O(1,.6,.3)};plumeSway=Array.from({length:6},()=>new l);plumeTime={value:0};background;medium;constructor(e){this.background=de(ct,{...this.uniforms,uInvProj:this.invProj,uCamWorld:this.camWorld},{FAR_DEPTH:400 .toFixed(1)}),this.medium=de(lt,{...this.uniforms,tScene:{value:null},uInvProj:this.invProj,uCamWorld:this.camWorld,uHaze:this.haze,uPlumes:{value:this.plumes},uPlumeColor:this.plumeColor,uPlumeB:{value:this.plumeSway},uPlumeTime:this.plumeTime},{PLUMES:6}),this.set(e)}set(e){let t=this.uniforms;t.uSunDir.value.set(...e.keyDir).normalize(),t.uKeyDir.value.copy(t.uSunDir.value),t.uKeyColor.value.copy(e.key),t.uSkyColor.value.copy(e.sky),t.uGroundColor.value.copy(e.ground),t.uGlowColor.value.copy(e.glow),t.uGlowDir.value.set(...e.glowDir).normalize(),this.haze.value=e.haze}update(e,t){this.uniforms.uTime.value=t;let n=e.matrixWorld.elements;this.uniforms.uKeyDir.value.set(-n[8]*.74+n[0]*.42,.62-n[9]*.3,-n[10]*.74+n[2]*.42).normalize(),this.invProj.value.copy(e.projectionMatrixInverse),this.camWorld.value.copy(e.matrixWorld)}environment(e){let t=new s,n=new a(new x(10,48,24),new y({side:1,uniforms:this.uniforms,vertexShader:`varying vec3 vD; void main() { vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec3 vD; ${M} void main() { gl_FragColor = vec4(microEnv(normalize(vD)), 1.0); }`}));t.add(n);let r=new ie(e),i=r.fromScene(t,.02);return r.dispose(),n.geometry.dispose(),n.material.dispose(),i.texture}dispose(){this.background.dispose(),this.medium.dispose()}},lr=class{pipeline;mesh;material;constructor(e,t){this.pipeline=e;let r=new A;r.setAttribute(`position`,new n([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),r.setIndex([0,1,2,0,2,3]);let i=new Float32Array(t.count*4);for(let e=0;e<i.length;e++)i[e]=Math.random();r.setAttribute(`aSeed`,new m(i,4)),r.instanceCount=t.count,this.material=new y({transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:201,blendDst:201,blendEquation:100,uniforms:{...P,tScene:{value:null},uResolution:e.resolution,uRange:{value:t.range},uSize:{value:new l(...t.size)},uA:{value:t.colorA},uB:{value:t.colorB},uDrift:{value:t.drift},uSwirl:{value:t.swirl},uBright:{value:t.brightness},uSun:{value:t.sun},uHaze:{value:t.haze},uDof:{value:new S},uPxPerUnit:{value:1}},vertexShader:`
        attribute vec4 aSeed;
        uniform float uTime, uRange, uSwirl, uBright, uHaze, uPxPerUnit;
        uniform vec3 uEye, uDrift, uA, uB, uSun;
        uniform vec2 uSize, uResolution;
        uniform vec4 uDof;
        varying vec2 vP;
        varying vec4 vColor;
        varying float vZ;
        varying float vSharp;
        void main() {
          vec3 s = aSeed.xyz;
          float w = aSeed.w;
          vec3 p = s * 2.0 * uRange + uDrift * uTime * (0.6 + 0.8 * w);
          p += uSwirl * vec3(sin(uTime * 0.31 + s.y * 40.0), cos(uTime * 0.27 + s.z * 40.0), sin(uTime * 0.23 + s.x * 40.0));
          vec3 rel = mod(p - uEye + uRange, 2.0 * uRange) - uRange;
          vec4 mv = viewMatrix * vec4(uEye + rel, 1.0);
          vZ = -mv.z;
          float edge = 1.0 - smoothstep(0.7, 1.0, length(rel) / uRange);
          float r = mix(uSize.x, uSize.y, w * w * w);
          float px = max(r * uPxPerUnit / max(vZ, 0.05), 0.35);
          float coc = abs(clamp(uDof.y * (1.0 - uDof.x / max(vZ, 0.05)), -uDof.z * 2.2, uDof.z * 2.2)) * uResolution.y;
          float R = sqrt(px * px + coc * coc) + 0.6;
          vSharp = clamp(1.4 / R, 0.06, 0.6);
          float energy = (px * px) / (R * R);
          float c = max(dot(normalize(rel), uSun), 0.0);
          float phase = 0.35 + 2.6 * pow(c, 6.0) + 0.6 * c;
          float tw = 0.75 + 0.25 * sin(uTime * (0.5 + w) + s.x * 60.0);
          vColor = vec4(mix(uA, uB, fract(w * 7.0)) * uBright * phase * tw * exp(-vZ * uHaze), energy * edge * smoothstep(0.15, 0.6, vZ));
          vP = position.xy;
          gl_Position = projectionMatrix * mv;
          gl_Position.xy += position.xy * R / uResolution * 2.0 * gl_Position.w;
          if (vZ < 0.1 || vColor.a < 0.002) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        }`,fragmentShader:`
        uniform sampler2D tScene;
        uniform vec2 uResolution;
        varying vec2 vP;
        varying vec4 vColor;
        varying float vZ;
        varying float vSharp;
        void main() {
          float r = length(vP);
          float disc = 1.0 - smoothstep(1.0 - vSharp, 1.0, r);
          disc *= 0.82 + 0.28 * smoothstep(0.55, 0.95, r); // lenses brighten the rim of a bokeh disc
          float z = texture2D(tScene, gl_FragCoord.xy / uResolution).a;
          float vis = smoothstep(-0.25, 0.1, z - vZ);
          gl_FragColor = vec4(vColor.rgb * vColor.a * disc * vis, 0.0);
        }`}),this.mesh=new a(r,this.material),this.mesh.frustumCulled=!1,this.mesh.layers.set(w.particles)}update(e,t,n){let r=this.material.uniforms;r.tScene.value=this.pipeline.sceneTexture,r.uDof.value.set(t,n.aperture,n.maxBlur,1),r.uPxPerUnit.value=this.pipeline.height/(2*Math.tan(e.fov*Math.PI/360))}dispose(){this.mesh.geometry.dispose(),this.material.dispose()}},ur=new O(.16,.3,.55),dr=class{pipeline;scene;o;world;key=new te(0xffffff,1);fill;look;dust;disposables=[];constructor(e,t,n,r){this.pipeline=e,this.scene=t,this.o=r,P.uTile.value=n.size,this.world=new cr({...r,glowDir:r.glowDir??[0,-1,0]}),t.environment=this.world.environment(e.renderer),t.environmentIntensity=r.ambient??1;let{key:a}=this;a.castShadow=!0,a.shadow.mapSize.setScalar(e.quality.shadowSize);let o=r.shadowBox??44;Object.assign(a.shadow.camera,{left:-o,right:o,top:o,bottom:-o,near:1,far:240}),a.shadow.bias=-6e-4,a.shadow.normalBias=.12,a.layers.enableAll(),this.fill=new i(0,0xffffff,.6),this.fill.groundColor.copy(r.bounce),this.fill.layers.enableAll(),t.add(a,a.target,this.fill),this.dust=r.dust.map(t=>new lr(e,{...t,sun:this.world.uniforms.uSunDir.value}));for(let e of this.dust)t.add(e.mesh);this.look=Object.assign(se(),{aperture:.013,maxBlur:.02,bloom:.1},r.look),this.daylight(1)}daylight(e){let{o:t,world:n}=this,r=n.uniforms,i=1-e,a=(t,n,r)=>t.setRGB(n.r*(e+i*r*ur.r),n.g*(e+i*r*ur.g),n.b*(e+i*r*ur.b));a(r.uKeyColor.value,t.key,.42),a(r.uSkyColor.value,t.sky,.6),a(r.uGroundColor.value,t.ground,.8),this.key.color.copy(r.uKeyColor.value),this.key.intensity=t.lamp*Math.PI,this.scene.environmentIntensity=(t.ambient??1)*(.12+.88*e),this.fill.intensity=.1+.5*e}own(...e){this.disposables.push(...e)}finish(e={}){let{world:t,key:n,look:r,dust:i}=this;return this.scene.traverse(e=>{e instanceof a&&e.layers.mask===1&&e.layers.set(w.opaque)}),{world:t,look:r,background:t.background,medium:t.medium,update(e,a,o,s){t.update(e,o),P.uTime.value=o,P.uEye.value.copy(e.position),n.target.position.copy(a),n.position.copy(a).addScaledVector(t.uniforms.uSunDir.value,95),n.target.updateMatrixWorld(),n.updateMatrixWorld();for(let t of i)t.update(e,s,r)},dispose:()=>{t.dispose();for(let e of[...i,...this.disposables])e.dispose()},...e}}get quality(){return this.pipeline.quality}};function ei(e,t,n){let r=new ae(190,64);r.rotateX(Math.PI/2);let i=new y({uniforms:{...e.world.uniforms,...P,uY:{value:t},uTintC:{value:n}},side:2,vertexShader:`uniform vec3 uEye; uniform float uY; varying vec3 vW; varying float vZ;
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
      }`}),o=new a(r,i);return o.frustumCulled=!1,e.own({dispose:()=>{r.dispose(),i.dispose()}}),o}var ti=new C(0,1,0);function ni(e,t,n=new j){return n.setFromUnitVectors(ti,e).multiply(new j().setFromAxisAngle(ti,t))}function V(e){return{...e,vertexWorld:`${dn}
${e.vertexWorld??``}`}}function H(t,n,r,i={}){let a=new e(t,n,r.length),o=new h;return r.forEach((e,t)=>{o.compose(e.pos,e.quat,e.scale),a.setMatrixAt(t,o),e.color&&a.setColorAt(t,e.color)}),a.instanceMatrix.needsUpdate=!0,a.frustumCulled=!1,a.castShadow=i.cast??!0,a.receiveShadow=i.receive??!0,a.castShadow&&i.hooks&&(a.customDepthMaterial=rr(i.hooks)),a}function ri(e,t,r){let i=[],a=[],o=(t,n)=>Array.from({length:e},(r,i)=>{let a=i/e*Math.PI*2;return new C(Math.cos(a)*n,t,Math.sin(a)*n)}),s=o(-.12,.5),c=o(1-t,.5*r),l=new C(.05,1,.03),u=(e,t,n)=>{for(let r of[e,t,n])i.push(r.x,r.y,r.z),a.push(Math.max(0,r.y))};for(let t=0;t<e;t++){let n=(t+1)%e;u(s[t],c[t],c[n]),u(s[t],c[n],s[n]),u(c[t],l,c[n])}let d=new E;return d.setAttribute(`position`,new n(i,3)),d.setAttribute(`aH`,new n(a,1)),d.computeVertexNormals(),d}function ii(e,t){let r=new g(1,0).getAttribute(`position`),i=[],a=[],o=new h,s=new C;for(let n=0;n<e;n++){let c=1-2*(n+.5)/e,l=Math.sqrt(1-c*c),u=n*2.39996323,d=new C(Math.cos(u)*l,c,Math.sin(u)*l),f=new j().setFromEuler(new _(t()*6,t()*6,t()*6)),p=1.9/Math.sqrt(e)*(.85+t()*.35);o.compose(d.multiplyScalar(.92+t()*.05),f,new C(p,p,p));for(let e=0;e<r.count;e++)s.fromBufferAttribute(r,e).applyMatrix4(o),i.push(s.x,s.y,s.z),a.push(s.length()*.5+.5*(s.y*.5+.5))}let c=new E;return c.setAttribute(`position`,new n(i,3)),c.setAttribute(`aH`,new n(a,1)),c.computeVertexNormals(),c}function ai(e){let n=e.res,r=new Uint16Array(n*n*4),i=at.toHalfFloat,a=e.size/n,o=(t,r)=>e.data[(r%n+n)%n*n+(t%n+n)%n];for(let e=0;e<n;e++)for(let t=0;t<n;t++){let s=o(t,e),c=(o(t+1,e)-o(t-1,e))/(2*a),l=(o(t,e+1)-o(t,e-1))/(2*a),u=1/Math.hypot(c,1,l),d=0;for(let[n,r]of[[2,.5],[5,.3],[11,.2]])for(let[i,c]of[[1,0],[-1,0],[0,1],[0,-1],[.7,.7],[-.7,.7],[.7,-.7],[-.7,-.7]]){let l=o(Math.round(t+i*n),Math.round(e+c*n))-s;d+=Math.max(0,Math.atan2(l,n*a))/1.5708*r*.125}let f=(e*n+t)*4;r[f]=i(s),r[f+1]=i(-c*u),r[f+2]=i(-l*u),r[f+3]=i(Math.max(0,1-d*1.5)**1.4)}let s=new nt(r,n,n,t,v);return s.wrapS=s.wrapT=b,s.minFilter=k,s.magFilter=k,s.needsUpdate=!0,s}function oi(e,t,r){let i=[0,0,0],a=[],o=4.6;for(let n=1;n<=e;n++){let a=r*(Math.exp(o*n/e)-1)/(Math.exp(o)-1);for(let e=0;e<t;e++){let r=(e+n%2*.5)/t*Math.PI*2;i.push(Math.cos(r)*a,0,Math.sin(r)*a)}}let s=(e,n)=>e===0?0:1+(e-1)*t+n%t;for(let e=0;e<t;e++)a.push(0,s(1,e+1),s(1,e));for(let n=1;n<e;n++)for(let e=0;e<t;e++)n%2?a.push(s(n,e),s(n,e+1),s(n+1,e+1),s(n,e),s(n+1,e+1),s(n+1,e)):a.push(s(n,e),s(n,e+1),s(n+1,e),s(n,e+1),s(n+1,e+1),s(n+1,e));let c=new E;c.setAttribute(`position`,new n(i,3));let l=new Float32Array(i.length);for(let e=1;e<l.length;e+=3)l[e]=1;return c.setAttribute(`normal`,new T(l,3)),c.setIndex(a),c}var si=class{mesh;heightMap;constructor(e){this.heightMap=ai(e.field);let t=e.hooks??{},n={tHeight:{value:this.heightMap},tCol:{value:e.color},tDet:{value:e.detail},uRepeat:{value:1/e.repeat},uTint:{value:e.tint??new O(1,1,1)},uDesat:{value:e.desaturate??0},uRelief:{value:e.relief??1},uRough:{value:new l(...e.roughness??[0,1])},...t.uniforms},r=F(new d({color:0xffffff,roughness:1,metalness:0}),{uniforms:n,vertexPars:`uniform sampler2D tHeight;
${t.vertexPars??``}`,vertexWorld:`
        wpos.xz += uEye.xz;
        vec4 hf = textureLod(tHeight, wpos.xz / uTile, 0.0);
        wpos.y = hf.r;
        ${t.vertexWorld??``}`,fragmentPars:`
        uniform sampler2D tHeight, tCol, tDet;
        uniform float uRepeat, uDesat, uRelief;
        uniform vec3 uTint;
        uniform vec2 uRough;
        vec4 gCol, gDet;
        vec3 gN;
        float gOpen;
        float vnoise(vec2 p) {
          vec2 i = floor(p), f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          vec4 h = fract(sin(vec4(dot(i, vec2(127.1, 311.7)), dot(i + vec2(1, 0), vec2(127.1, 311.7)), dot(i + vec2(0, 1), vec2(127.1, 311.7)), dot(i + 1.0, vec2(127.1, 311.7)))) * 43758.5453);
          return mix(mix(h.x, h.y, f.x), mix(h.z, h.w, f.x), f.y);
        }
        /** Two rotated copies blended by low-frequency noise hide the repeat. */
        void scan(vec2 uv, out vec4 c, out vec4 d) {
          const mat2 R = mat2(0.7986, 0.6018, -0.6018, 0.7986);
          vec2 uv2 = R * uv * 0.83 + vec2(0.37, 0.61);
          vec4 c1 = texture2D(tCol, uv), c2 = texture2D(tCol, uv2);
          vec4 d1 = texture2D(tDet, uv), d2 = texture2D(tDet, uv2);
          float k = smoothstep(0.35, 0.65, vnoise(uv * 1.7) + (c2.a - c1.a) * 0.6);
          d1.xy = d1.xy * 2.0 - 1.0;
          d2.xy = (d2.xy * 2.0 - 1.0) * R;
          c = mix(c1, c2, k);
          d = mix(d1, d2, k);
        }
        ${t.fragmentPars??``}`,albedo:`
        vec4 hf = texture2D(tHeight, vWPos.xz / uTile);
        vec3 baseN = normalize(vec3(hf.g, sqrt(max(0.02, 1.0 - hf.g * hf.g - hf.b * hf.b)), hf.b));
        gOpen = hf.a;
        vec4 cx, cz, dx, dz;
        scan(vWPos.xz * uRepeat, gCol, gDet);
        vec3 pert = vec3(gDet.x, 0.0, gDet.y);
        float steep = smoothstep(0.78, 0.5, baseN.y);
        if (steep > 0.001) {
          vec2 side = abs(baseN.x) > abs(baseN.z) ? vWPos.zy : vWPos.xy;
          vec4 c2 = textureLod(tCol, side * uRepeat, 1.0);
          vec4 d2 = textureLod(tDet, side * uRepeat, 1.0);
          d2.xy = d2.xy * 2.0 - 1.0;
          gCol = mix(gCol, c2, steep);
          gDet = mix(gDet, d2, steep);
          pert = mix(pert, abs(baseN.x) > abs(baseN.z) ? vec3(0.0, d2.y, d2.x) : vec3(d2.x, d2.y, 0.0), steep);
        }
        gN = normalize(baseN + pert * uRelief);
        vec3 a = gCol.rgb * gCol.rgb; // close to sRGB decode, cheaper
        a = mix(a, vec3(dot(a, vec3(0.3, 0.6, 0.1))), uDesat) * uTint;
        a *= 0.8 + 0.4 * vnoise(vWPos.xz * uRepeat * 0.23);
        diffuseColor.rgb = a;
        ${t.albedo??``}`,surface:`
        roughnessFactor = mix(uRough.x, uRough.y, gDet.z);
        ${t.surface??``}`,normal:`
        normal = normalize((viewMatrix * vec4(gN, 0.0)).xyz);
        ${t.normal??``}`,occlusion:`gOpen * mix(0.45, 1.0, gDet.w)`,...t.material?{material:t.material}:{},...t.sun?{sun:t.sun}:{},...t.final?{final:t.final}:{}});this.mesh=new a(oi(120,144,e.far??130),r),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.heightMap.dispose()}};function ci(e,t,n,r,i,a){let o=[],s=0,c=-n*.4,l=new C(-t/2,c,0);for(let i=0;i<9;i++){o.push(l.clone()),s+=e.gauss()*.42;let a=i>5?r*(i-5)*.4:e.gauss()*.12;c+=t/9*a,l.add(new C(Math.cos(s),0,Math.sin(s)).multiplyScalar(t/9)),l.y=Math.max(-n,c)}let d=new ce(o),f=new u(d,i,n,a,!1),p=f.getAttribute(`position`),m=new Float32Array(p.count),h=new C,g=new C;for(let e=0;e<=i;e++){let r=e/i,o=Math.min(r,1-r)*t,s=o<n?Math.sqrt(Math.max(.02,1-(1-o/n)**2)):1;d.getPointAt(r,h);for(let n=0;n<=a;n++){let i=e*(a+1)+n;g.fromBufferAttribute(p,i).sub(h).multiplyScalar(s).add(h),p.setXYZ(i,g.x,g.y,g.z),m[i]=r*t}}return f.setAttribute(`aH`,new T(m,1)),f}async function li(e,t,n){let{field:r}=n,i=new ne(202),a=new dr(e,t,r,{keyDir:[.36,.86,-.36],key:new O(1.55,1.5,1.1).multiplyScalar(2.1),sky:new O(.2,.46,.36),ground:new O(.035,.05,.022),glow:new O(.35,.2,.04),haze:.0145,lamp:1.5,ambient:1.1,bounce:new O(.25,.36,.1),dust:[{count:1100,range:34,size:[.012,.1],colorA:new O(.85,1,.7),colorB:new O(1,.9,.6),drift:new C(.2,.08,.05),swirl:.7,brightness:1.2,haze:.02},{count:420,range:38,size:[.03,.16],colorA:new O(1,.34,.08),colorB:new O(.8,.22,.05),drift:new C(.1,-.35,.05),swirl:.6,brightness:.9,haze:.02}]}),o=await un(`coral_ground_02`),s=new si({field:r,color:o.color,detail:o.detail,repeat:34,tint:new O(.3,.42,.15),desaturate:.72,relief:.8,roughness:[.32,.8],hooks:{uniforms:{tNoise3:a.world.uniforms.tNoise},fragmentPars:`uniform highp sampler3D tNoise3;`,albedo:`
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
        diffuseColor.rgb *= mix(0.62 + 0.75 * felt, 0.92, smoothstep(0.15, 0.7, fw));`,final:I(`0.35 * gOpen`,`diffuseColor.rgb * vec3(1.0, 1.35, 0.6)`,2.2)}});t.add(s.mesh),a.own(s);let c=new C,l=new C(0,1,0),u=r.size/2,f=(e,t,n,a)=>{let o=[];for(let s=0;s<e;s++){let e=i.range(-u,u),s=i.range(-u,u);r.normal(e,s,c),c.lerp(l,.35).normalize();let d=i.range(...t),f=r.height(e,s);o.push({pos:new C(e,f-n*d,s),quat:new j().setFromUnitVectors(l,c).multiply(new j().setFromAxisAngle(l,i.range(0,6.28))),scale:new C(d,d,d),color:a(f)})}return o},p=(e,t)=>V({vertexPars:`attribute float aH; varying float vH;`,vertexLocal:`vH = aH;`,vertexWorld:`{ float sw = smoothstep(6.0, 60.0, aH); wpos.x += sin(uTime * 0.35 + ibase.x + aH * 0.05) * sw * 2.2; wpos.z += cos(uTime * 0.28 + ibase.z + aH * 0.06) * sw * 2.2; }`,fragmentPars:`varying float vH;`,albedo:`float dc = fract(vH / ${e.toFixed(2)});
      float septum = smoothstep(0.0, 0.13, dc) * smoothstep(1.0, 0.87, dc);
      float cid = floor(vH / ${e.toFixed(2)});
      float cr = fract(sin(cid * 12.9898) * 43758.5453);
      diffuseColor.rgb *= mix(1.7, 0.8 + 0.4 * cr, septum);
      if (cr > 0.965) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.5, 0.52, 0.3), 0.7);`,normal:`normal = normalize(normal + 0.0 * vViewPosition);`,surface:`roughnessFactor = 0.22;`,final:`float edge = 1.0 - abs(dot(normal, normalize(vViewPosition)));
      outgoingLight = outgoingLight * (1.15 - 0.45 * edge) + reflectedLight.indirectDiffuse * vec3(0.8, 0.95, 0.8) * pow(edge, 2.5) * 1.6;
      ${I(`${t.toFixed(2)}`,`diffuseColor.rgb * vec3(1.1, 1.25, 0.85)`,1.6)}`}),m=e=>{let t=i.next();return(e<-5?new O(.26,.09,.15):t<.58?new O(.07,.27,.17):t<.84?new O(.2,.27,.06):new O(.36,.23,.08)).multiplyScalar(i.range(.7,1.35))},h=(e,n,r)=>{let i=F(new d({roughness:.25,metalness:0}),n),o=H(e,i,r,{hooks:n});t.add(o),a.own({dispose:()=>{e.dispose(),i.dispose(),o.dispose()}})},g=p(1.5,.75),_=p(.9,.6);for(let e=0;e<5;e++)h(ci(i,i.range(46,78),i.range(1.5,2.6),.34*e*.5,72,9),g,f(34,[.75,1.3],-.6,m));for(let e=0;e<4;e++)h(ci(i,i.range(20,34),i.range(.4,.62),.5,34,6),_,f(150,[.7,1.4],-.25,m));let v=new x(1,28,20),y={value:1},b=V({uniforms:{uDay:y},vertexPars:`uniform float uDay; varying float vRim;`,vertexWorld:`float grow = smoothstep(fract(ibase.x * 7.31) * 0.8, 1.0, uDay); wpos = ibase - vec3(uTile * floor((ibase.x - uEye.x) / uTile + 0.5), 0.0, uTile * floor((ibase.z - uEye.z) / uTile + 0.5)) + (wpos - (ibase - vec3(uTile * floor((ibase.x - uEye.x) / uTile + 0.5), 0.0, uTile * floor((ibase.z - uEye.z) / uTile + 0.5)))) * max(grow, 0.001);`,fragmentPars:`varying float vRim;`,final:`float f = 1.0 - abs(dot(normal, normalize(vViewPosition)));
      outgoingLight = outgoingLight * (0.25 + 1.3 * smoothstep(0.35, 0.8, f)) + vec3(0.02, 0.035, 0.03);`}),S=[];for(let e=0;e<130;e++){let e=i.range(-u,u),t=i.range(-u,u),n=r.height(e,t);if(n<0)continue;let a=i.range(.5,1)**2*3.4;S.push({pos:new C(e,n+a*.85,t),quat:new j,scale:new C(a,a,a)})}let ee=F(new d({color:0xffffff,roughness:.03,metalness:1}),b);return t.add(H(v,ee,S,{cast:!1,receive:!1})),a.own(v,ee),t.add(ei(a,78,new O(1,1,.85))),a.finish({clock(e){let t=Math.max(0,e.sun);a.daylight(t**.7),y.value=t}})}function ui(e,t){let n=new r(1,t),i=Array.from({length:15},()=>({n:new C(e.gauss(),e.gauss(),e.gauss()).normalize(),d:e.range(.7,.98)})),a=n.getAttribute(`position`),o=new C,s=e.int(500),c=new C(e.range(.92,1.1),e.range(.8,.98),e.range(.88,1.06));for(let e=0;e<a.count;e++){o.fromBufferAttribute(a,e).normalize();let t=1.05;for(let e of i){let n=o.dot(e.n);if(n>.05){let r=e.d/n,i=Math.max(.07-Math.abs(t-r),0)/.07;t=Math.min(t,r)-i*i*.0175}}let n=Math.atan2(o.z,o.x)/6.2832+.5,r=o.y*.5+.5;t+=re(n,r,5,4,s)*.05,t-=Math.max(0,re(n,r,9,2,s+9)-.18)*.22,a.setXYZ(e,o.x*t*c.x,o.y*t*c.y,o.z*t*c.z)}return n.computeVertexNormals(),n}async function di(e,t,n){let{field:r}=n,i=new ne(303),a=new dr(e,t,r,{keyDir:[.34,.84,-.42],key:new O(1.5,1.32,1.02).multiplyScalar(2.7),sky:new O(.2,.44,.5),ground:new O(.035,.028,.018),glow:new O(.5,.33,.14),haze:.0082,lamp:1.9,ambient:.62,bounce:new O(.7,.5,.28),dust:[{count:1200,range:36,size:[.012,.12],colorA:new O(1,.95,.8),colorB:new O(.75,.95,.8),drift:new C(.1,.04,.05),swirl:.9,brightness:1.3,haze:.02}]}),o=await un(`moon_macro_01`),s=await un(`coral_ground_02`),c=new si({field:r,color:o.color,detail:o.detail,repeat:38,tint:new O(1.15,.8,.48),desaturate:.35,relief:1.3,roughness:[.3,.9],hooks:{albedo:`
        // Biofilm fills the gaps between the grains.
        float gap = smoothstep(0.75, 0.3, gOpen + (gCol.a - 0.5) * 0.4);
        diffuseColor.rgb = mix(diffuseColor.rgb * vec3(0.5, 0.52, 0.46), vec3(0.05, 0.05, 0.02), gap * 0.85);
        float patchy = smoothstep(0.45, 0.8, vnoise(vWPos.xz * 0.045));
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.55, 0.8, 0.35), patchy * 0.7);`,surface:`roughnessFactor = mix(roughnessFactor, 0.25, smoothstep(0.7, 0.3, gOpen));`,final:I(`0.3 * gOpen`,`diffuseColor.rgb`,2.4)}});t.add(c.mesh),a.own(c);let l=n.rocks.filter(e=>e.kind===`grain`),u=r.size/2,f=e=>e<11?new O(1,.95,.86):e<15?new O(1,.74,.42):e<17?new O(.8,.26,.22):e<18?new O(.06,.06,.07):new O(.95,.72,.62),p=()=>new j().setFromEuler(new _(i.range(0,6.28),i.range(0,6.28),i.range(0,6.28))),m=[];for(let t=0;t<5;t++){m.push({geo:ui(i,e.quality.shadowSize>=2048?22:14),glassy:!0,items:l.filter((e,n)=>n%5===t).map(e=>({pos:new C(e.x,e.y+e.r*.5,e.z),quat:p(),scale:new C(e.r,e.r,e.r).multiplyScalar(1.04),color:f(e.variant%20)}))});let n=[];for(let e=0;e<150;e++){let e=i.range(-u,u),t=i.range(-u,u),a=2.2+6.5*i.next()**1.7;n.push({pos:new C(e,r.height(e,t)-a*i.range(.05,.5),t),quat:p(),scale:new C(a,a,a),color:f(i.int(20)).multiplyScalar(i.range(.7,1.05))})}m.push({geo:ui(i,7),items:n,glassy:!1})}for(let{geo:n,items:r,glassy:i}of m){let c=V({uniforms:{tDet:{value:o.detail},tCol:{value:o.color},tFilm:{value:s.color},tBackdrop:e.backdrop,uResolution:e.resolution,tNoise3:a.world.uniforms.tNoise},vertexPars:`varying vec3 vO, vOn;`,vertexLocal:`vO = position * 2.0; vOn = normal;`,fragmentPars:`varying vec3 vO, vOn; uniform sampler2D tDet, tCol, tFilm, tBackdrop; uniform vec2 uResolution; uniform highp sampler3D tNoise3;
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
        ${I(`0.75 * (1.0 - 0.5 * gFilm)`,`diffuseColor.rgb * vec3(1.1, 0.95, 0.75)`,1.4)}`}),l=F(new d({roughness:.4,metalness:0}),c),u=H(n,l,r,{hooks:c});i&&u.layers.set(w.translucent),t.add(u),a.own({dispose:()=>{n.dispose(),l.dispose(),u.dispose()}})}return t.add(ei(a,ea,new O(1,1,1))),a.finish({clock:e=>a.daylight(Math.max(0,e.sun)**.7)})}var ea=74;async function ta(e,t,r){let o=r.field;P.uTile.value=o.size;let s=new ne(77),c=new cr({keyDir:[.42,.7,-.58],key:new O(1.5,1.4,1.22).multiplyScalar(2.2),sky:new O(.07,.2,.27),ground:new O(.05,.035,.03),glow:new O(1.6,.62,.2),glowDir:[-.55,-.62,-.35],haze:.017});c.plumeColor.value.set(1,.52,.2),t.environment=c.environment(e.renderer),t.environmentIntensity=.9;let l=new te(0xffffff,1);l.color.setRGB(1.5,1.4,1.22),l.intensity=1.7*Math.PI,l.castShadow=!0,l.shadow.mapSize.setScalar(e.quality.shadowSize),Object.assign(l.shadow.camera,{left:-42,right:42,top:42,bottom:-42,near:1,far:220}),l.shadow.bias=-6e-4,l.shadow.normalBias=.12,l.layers.enableAll();let u=new i(0,0xff8a45,.5);u.layers.enableAll(),t.add(l,l.target,u);let f=await un(`coral_mud_01`),p=new si({field:o,color:f.color,detail:f.detail,repeat:26,tint:new O(.46,.43,.4),desaturate:.55,relief:1.15,roughness:[.35,.95],hooks:{albedo:`
        // Iron sulfide stains the hollows black, carbonate whitens the domes.
        float sul = smoothstep(0.62, 0.28, gOpen + (gCol.a - 0.5) * 0.7);
        diffuseColor.rgb = mix(diffuseColor.rgb * 1.25, vec3(0.018, 0.016, 0.017), sul * 0.92);
        float rust = smoothstep(0.5, 0.75, vnoise(vWPos.xz * 0.06)) * (1.0 - sul);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.35, 0.72, 0.34), rust * 0.6);`,surface:`float wet = smoothstep(0.62, 0.28, gOpen + (gCol.a - 0.5) * 0.7); roughnessFactor = mix(roughnessFactor, 0.3, wet * 0.8); metalnessFactor = wet * 0.55;`}});t.add(p.mesh);let m=new C,h=(e,t,n)=>(o.normal(e,t,m),new C(e,o.height(e,t)-n,t)),g=o.size/2,_=()=>[s.range(-g,g),s.range(-g,g)],v=(e,t)=>V({vertexPars:`attribute float aH; varying float vH;`,vertexLocal:`vH = aH;`,fragmentPars:`varying float vH;
        float cnoise(vec3 p) { return fract(sin(dot(floor(p), vec3(12.9, 78.2, 37.7))) * 43758.5); }`,albedo:`diffuseColor.rgb *= mix(0.35, 1.0, smoothstep(0.0, 0.45, vH));
        diffuseColor.rgb *= 0.85 + 0.3 * cnoise(vWPos * vec3(3.0, 0.7, 3.0));`,surface:`roughnessFactor = clamp(roughnessFactor + 0.18 * cnoise(vWPos * 5.0) - 0.05, 0.05, 1.0);`,occlusion:`mix(0.18, 1.0, smoothstep(0.0, 0.5, vH))`,final:I(e,t,2.4)}),y=[];for(let e=0;e<105;e++){let[e,t]=_(),n=s.next()<.22?2.1:1,r=12+s.int(24);o.normal(e,t,m);let i=m.clone(),a=s.next();for(let o=0;o<r;o++){let r=s.range(0,6.283),o=Math.sqrt(s.next())*2.2*n,c=h(e+Math.cos(r)*o,t+Math.sin(r)*o,.3),l=new C(Math.cos(r)*o*.42,1,Math.sin(r)*o*.42).add(new C(s.gauss(),s.gauss()*.4,s.gauss()).multiplyScalar(.2)).normalize().lerp(i,.45).normalize(),u=s.range(3.2,10)*n*(1.15-o/(3.6*n)),d=s.range(.45,1.05)*Math.sqrt(n);y.push({pos:c,quat:ni(l,s.range(0,6.28)),scale:new C(d,u,d*s.range(.6,1)),color:new O(.9,.84-a*.14,.76-a*.3).multiplyScalar(s.range(.75,1))})}}let b=v(`0.3 + 0.7 * vH`,`diffuseColor.rgb * vec3(1.05, 0.95, 0.8)`);t.add(H(ri(6,.16,.72),F(new d({roughness:.2,metalness:0}),b),y,{hooks:b}));let x=[];for(let e=0;e<62;e++){let[e,t]=_(),n=9+s.int(14);for(let r=0;r<n;r++){let n=h(e+s.gauss()*1.7,t+s.gauss()*1.7,-.5),r=new C(s.gauss(),s.gauss()*.35,s.gauss()).normalize(),i=s.range(1.1,3.1);x.push({pos:n,quat:ni(r,s.range(0,6.28)),scale:new C(i,s.range(.12,.3),i),color:new O(.72,.86,.8).multiplyScalar(s.range(.7,1))})}}let S=new D(1,1,1,6,1).toNonIndexed();S.computeVertexNormals();let ee=S.getAttribute(`position`).count;S.setAttribute(`aH`,new n(new Float32Array(ee).fill(.6),1));let T=v(`0.75`,`diffuseColor.rgb * vec3(0.7, 1.0, 0.9)`);t.add(H(S,F(new d({roughness:.16,metalness:0}),T),x,{hooks:T}));let E=[];for(let e=0;e<34;e++){let[e,t]=_(),n=2+s.int(5);for(let r=0;r<n;r++){let n=s.range(.7,2.2),r=h(e+s.gauss()*3,t+s.gauss()*3,-n*.55);E.push({pos:r,quat:ni(new C(s.gauss(),s.gauss(),s.gauss()).normalize(),s.range(0,6)),scale:new C(n,n,n)})}}let re=V({vertexPars:`attribute float aH; varying float vH;`,vertexLocal:`vH = aH;`,fragmentPars:`varying float vH;`,occlusion:`smoothstep(0.45, 1.05, vH)`});t.add(H(ii(110,()=>s.next()),F(new d({color:new O(.78,.6,.32),roughness:.28,metalness:.95}),re),E,{hooks:re}));let k=new lr(e,{count:1500,range:34,size:[.012,.11],colorA:new O(1,.9,.75),colorB:new O(.7,.9,1),drift:new C(.12,.5,.05),swirl:.6,brightness:1.5,sun:c.uniforms.uSunDir.value,haze:.02});t.add(k.mesh);let A=se();return A.aperture=.013,A.maxBlur=.02,A.bloom=.1,t.traverse(e=>{e instanceof a&&e!==k.mesh&&e.layers.mask===1&&e.layers.set(w.opaque)}),{world:c,look:A,background:c.background,medium:c.medium,clock(e){c.plumeTime.value=e.t,r.plumes.forEach((t,n)=>{let r=t.x-o.size*Math.round((t.x-P.uEye.value.x)/o.size),i=t.z-o.size*Math.round((t.z-P.uEye.value.z)/o.size);c.plumes[n].set(r,i,t.width,.16*ue(t,e.t,e.age)),c.plumeSway[n].set(o.height(t.x,t.z),t.phase)})},update(e,t,n,r){c.update(e,n),P.uTime.value=n,P.uEye.value.copy(e.position),l.target.position.copy(t),l.position.copy(t).addScaledVector(c.uniforms.uSunDir.value,90),l.target.updateMatrixWorld(),l.updateMatrixWorld(),k.update(e,r,A)},dispose(){c.dispose(),p.dispose(),k.dispose()}}}var U=(e,t,n)=>new O(e,t,n),W=(e,t,n)=>new C(e,t,n),G=W(1,0,0);function K(e,t,n,r=.94){let i=(t*2-1)*(e.halfAxis+1),a=Math.max(0,Math.abs(i)-e.halfAxis),o=Math.sqrt(Math.max(0,1-a*a)),s=W(Math.sign(i)*a,Math.cos(n)*o,Math.sin(n)*o).normalize(),c=i>0?1-e.taperFront*(i/(e.halfAxis+1)):1+e.taperRear*(i/(e.halfAxis+1));return{p:W(i,Math.cos(n)*o*c,Math.sin(n)*o*c).multiplyScalar(r),n:s}}function na(e,t=0){let n=Math.abs(e.y)<.9?W(0,1,0):W(0,0,1);return n.addScaledVector(e,-n.dot(e)).normalize().applyAxisAngle(e,t)}var q=(e,t,n)=>({base:e,dir:t.clone().normalize(),side:na(t.clone().normalize()),length:1,radius:.03,amp:.1,waves:1,rate:1,idle:0,phase:0,mode:2,color:U(1,.96,.88),...n}),J=(e,t,n,r,i=G.clone(),a=1)=>({kind:e,pos:t,radius:n,axis:i,stretch:a,color:r});function ra(e,t,n){for(let r=0;r<t;r++){let i=r/t*6.283+.4,a=W(-(e.form.halfAxis+.82),Math.cos(i)*.34,Math.sin(i)*.34);e.hairs.push(q(a,W(-1,Math.cos(i)*.1,Math.sin(i)*.1),{mode:0,phase:r*.4,...n}))}}function ia(e,t,n,r){for(let i=0;i<n;i++){let{p:n,n:i}=K(e.form,t.range(.06,.94),t.range(0,6.283));e.hairs.push(q(n,i.clone().add(W(t.gauss(),t.gauss(),t.gauss()).multiplyScalar(.22)),{mode:2,phase:t.range(0,6),idle:1,rate:0,length:t.range(.7,1.5),radius:.018,amp:.16,...r}))}}var aa=U(.72,.62,.95),oa=U(1,.56,.3),sa=U(.2,.72,.16),ca=U(.16,.62,.4);function la(e,t,n){let r=e.form.halfAxis,i=[],a=(n,a,o,s,c=!1)=>{let l=W(0,0,0),u=-1e9;for(let e=0;e<24;e++){let e=W(t.range(-r-.62,r+.62),t.gauss()*.4,t.gauss()*.4),n=Math.max(0,Math.abs(e.x)-r),o=Math.hypot(n,e.y,e.z);if(o+a*.8>.86)continue;let s=Math.min(...i.map(t=>t.p.distanceTo(e)-t.r-a),1)+(c?o*.5:0);s>u&&([u,l]=[s,e])}i.push({p:l,r:a}),e.organelles.push(J(n,l,a,o.clone().multiplyScalar(t.range(.85,1.12)),W(t.gauss()+1,t.gauss(),t.gauss()).normalize(),s))},o=n.nucleus??.4;if(o>0){let t=W(-.12-r*.25,.08,.05);i.push({p:t,r:o}),e.organelles.push(J(N.nucleus,t,o,aa.clone(),G.clone(),1.12))}for(let e=0;e<n.chloro;e++)a(N.chloroplast,t.range(.24,.31),sa,1.5,!0);for(let e=0;e<n.mito;e++)a(N.mitochondrion,t.range(.13,.17),oa,1.9);for(let e=0;e<n.vesicles;e++)a(N.vacuole,t.range(.12,.22),U(.8,.95,1),1);for(let e=0;e<n.lipid;e++)a(N.lipid,t.range(.06,.1),U(1,.88,.45),1)}var ua=e=>({form:e,organelles:[],hairs:[],others:[],pods:0,at:W(0,0,0),scale:1,spin:1});function da(e,t,n){let r=en(),i=ua(r);if(r.halfAxis=e===`luca`?.42:e===`archaeon`?.06:.3,e===`luca`){if(t(`etherLipids`)&&(r.rim=U(1.12,.92,.6),r.wobble=.05,r.gloss=.8),t(`esterLipids`)&&(r.rim=U(.75,.98,1.2),r.wobble=.12),t(`tetraether`)&&(r.rim=U(1.3,.8,.35),r.wobble=.03,r.gloss=.95),t(`hydFast`)&&(r.tint=U(.9,.78,.6)),t(`hydScarce`)&&(r.tint=U(.7,.8,.85)),t(`hyd2`)&&(r.density+=.12),t(`carbon`)&&(r.density+=.15,r.noiseScale=1.25),t(`ribosomes`)&&(r.granules=1.7),t(`sLayer`)&&(r.lattice=1,r.wobble=.02),t(`murein`)&&(r.halfAxis+=.42,r.wobble=.02,r.taperFront=r.taperRear=.02,r.gloss=.75),t(`skeleton`)&&(r.halfAxis+=.3,r.taperFront=.16),t(`photosystem`)&&(r.tint=U(.5,.86,.45),r.absorb=U(.42,.12,.4),i.organelles.push(J(N.thylakoid,W(0,0,0),.86,U(.3,.75,.32),G.clone(),1+r.halfAxis))),t(`pili`)&&ia(i,n,18,{}),t(`archaellum`)&&ra(i,3,{length:5.6,radius:.034,amp:.26,waves:3.4,rate:5,idle:5,color:U(1,.86,.6)}),t(`flagellum`)&&ra(i,5,{length:7,radius:.04,amp:.38,waves:3,rate:7,idle:6}),!t(`archaellum`)&&!t(`flagellum`)&&ra(i,1,{length:4.6,radius:.03,amp:.24,waves:2.8,rate:5,idle:4}),t(`chemo`))for(let e=0;e<4;e++)i.organelles.push(J(N.granule,W(r.halfAxis+.7,Math.cos(e*1.57)*.24,Math.sin(e*1.57)*.24),.09,U(.6,.9,1)))}else if(e===`archaeon`){if(r.rim=U(1.12,.92,.62),r.tint=U(.82,.76,.64),r.wobble=.1,r.wobbleFreq=2.1,r.density=.6,t(`actin`)&&(r.wobble=.17,i.pods=.25),t(`tubulin`)&&(r.halfAxis+=.35,r.taperFront=.2),t(`coat`)&&(r.lattice=1,r.wobble=.02,r.halfAxis+=.2,r.bump=.3),t(`sugars`)&&(r.capsule=.7),t(`peptides`)&&(r.density+=.18),t(`slow`)&&(r.granules=.5),(t(`sod`)||t(`catalase`))&&(r.tint=U(.95,.66,.5),r.absorb=U(.05,.22,.3)),t(`breathe`)&&(r.tint=U(1,.55,.5),r.absorb=U(.04,.36,.34)),t(`histones`)&&(r.nucleoid=1.5,r.nucleoidColor=U(.8,.66,1)),ia(i,n,t(`arms`)?5:9,{length:1.1,radius:.03}),t(`arms`))for(let e=0;e<9;e++){let{p:t,n:a}=K(r,n.range(.1,.9),e*2.4);i.hairs.push(q(t,a,{mode:2,length:n.range(2.2,3.6),radius:.085,amp:.55,idle:.8,rate:.2,phase:n.range(0,6),color:U(1,.88,.68)}))}if(t(`escrt`))for(let e=0;e<7;e++){let{n:t}=K(r,n.next(),e*1.9);i.others.push({pos:t.clone().multiplyScalar(n.range(1.3,2.4)),axis:t,radius:n.range(.13,.24),half:0,color:U(1,.9,.7),core:U(.9,.8,.6),density:.3})}if(t(`syntrophy`))for(let e=0;e<4;e++){let{n:t}=K(r,n.range(.2,.8),e*1.57+.5);i.others.push({pos:t.clone().multiplyScalar(1.42),axis:na(t,e),radius:.42,half:.9,color:U(.6,.85,.9),core:U(.5,.75,1),density:.8})}}else{r.tint=U(.36,.82,.66),r.absorb=U(.72,.1,.34),r.rim=U(.72,1,1),r.density=.72,r.wobble=.03,r.gloss=.8;let e=t(`antenna`)?U(.1,.7,.62):ca;if(t(`antenna`)&&(r.tint=U(.24,.78,.74),r.absorb=U(.95,.12,.26)),t(`carotenoids`)&&(r.tint=U(.8,.72,.26),r.absorb=U(.3,.18,.75),r.rim=U(1.1,.95,.6)),t(`sunscreen`)&&(r.absorb=U(.35,.3,.8),r.rim=U(1.15,.85,.4),r.capsule=Math.max(r.capsule,.5)),t(`slime`)&&(r.capsule=1),t(`survive`)&&(r.bump=.05,r.gloss=1,r.rim.multiplyScalar(1.2)),t(`copies`)&&(r.nucleoid=1.7),t(`lens`)&&(r.gloss=1,r.halfAxis=.05),i.organelles.push(J(N.thylakoid,W(0,0,0),.88,e,G.clone(),1+r.halfAxis)),t(`carboxysome`))for(let e=0;e<5;e++)i.organelles.push(J(N.granule,W((e-2)*.24,n.gauss()*.2,n.gauss()*.2),.11,U(.9,.95,.6)));if(t(`vesicles`))for(let e=0;e<6;e++)i.organelles.push(J(N.vacuole,W(n.gauss()*.4,n.gauss()*.34,n.gauss()*.34),.15,U(1,1,1),G.clone(),2.2));if(t(`leaky`))for(let e=0;e<6;e++)i.others.push({pos:W(n.gauss(),n.gauss(),n.gauss()).normalize().multiplyScalar(n.range(1.25,1.7)),axis:G.clone(),radius:.08,half:0,color:U(1,.95,.8),core:U(1,1,.9),density:.4});if(t(`filament`)||t(`nitrogen`)){i.spin=0;let n=t(`filament`)?7:3;for(let a=1;a<=n;a++){let n=t(`nitrogen`)&&a===2;i.others.push({pos:W(-a*(2*r.halfAxis+1.72),.05*a*Math.sin(a),.12*a*Math.cos(a*.7)),axis:G.clone(),radius:n?1.15:1,half:r.halfAxis,color:n?U(.85,.9,.5):r.tint.clone(),core:n?U(.9,.9,.6):e.clone(),density:n?.35:1.15})}}if(t(`toxin`))for(let e=0;e<5;e++)i.organelles.push(J(N.granule,W(n.gauss()*.4,n.gauss()*.3,n.gauss()*.3),.08,U(.85,.4,1)));ia(i,n,12,{length:.7,radius:.012,color:U(.8,1,.95)})}if(t(`granules`)||t(`hoard`))for(let e=0;e<4;e++)i.organelles.push(J(N.granule,W((e-1.5)*.42*(.5+r.halfAxis),n.gauss()*.24,n.gauss()*.24),n.range(.11,.17),U(1,.86,.5)));return i}function Y(e,t,n,r){let i=en(),a=ua(i);if(i.nucleoid=0,i.wobble=.1,i.density=.34,i.noiseScale=1.5,i.halfAxis=.25,e===`protist`){if(i.tint=U(.84,.86,.76),i.absorb=U(.08,.07,.12),la(a,n,{mito:t(`mitochondria`)?9:4,vesicles:t(`lysosome`)?4:1,chloro:t(`stolen`)?4:0,lipid:t(`cyst`)?5:1}),t(`stolen`)&&(i.absorb=U(.3,.06,.26)),t(`sterols`)&&(i.wobble=.16,i.rim=U(.9,1.05,1.1)),t(`mouth`)&&(i.taperFront=.3,i.halfAxis=.42),t(`shell`)&&(i.lattice=1,i.bump=.4,i.wobble=0,i.tint=U(1,.76,.42),i.rim=U(1.2,.95,.6),i.density=.6),t(`matrix`)&&(i.capsule=.8),t(`cyst`)&&(i.gloss=.9),t(`harpoons`))for(let e=0;e<26;e++){let{p:t,n:r}=K(i,n.range(.05,.95),e*2.4,.9);a.hairs.push(q(t,r,{length:.3,radius:.04,amp:0,phase:e,color:U(1,1,.9)}))}if(t(`pseudopods`)&&(a.pods=1,i.wobble=.2,a.spin=0),t(`glue`))for(let e=0;e<8;e++){let{p:t,n:r}=K(i,n.next(),e*.8);a.hairs.push(q(t,r,{length:.24,radius:.06,amp:.05,phase:e,color:U(1,.85,.7)}))}if(t(`cilia`)){a.spin=.5;for(let e=0;e<13;e++)for(let t=0;t<14;t++){let n=(e+.5)/13,{p:r,n:o}=K(i,n,(t+e%2*.5)/14*6.283),s=G.clone().multiplyScalar(-1).addScaledVector(o,o.x).normalize();a.hairs.push({...q(r,o,{mode:3,length:.52,radius:.017,rate:3,idle:9,phase:-n*9-t*.12}),side:s})}}else{if(t(`collar`))for(let e=0;e<30;e++){let t=e/30*6.283;a.hairs.push(q(W(i.halfAxis+.72,Math.cos(t)*.52,Math.sin(t)*.52),W(1,Math.cos(t)*.42,Math.sin(t)*.42),{length:1.1,radius:.022,amp:.03,phase:e,color:U(.95,1,1)}))}if(!a.pods||t(`whip`)){let e=t(`collar`),n=t(`whip`)&&!e?2:1;for(let r=0;r<n;r++)a.hairs.push(q(W(e?i.halfAxis+.85:-(i.halfAxis+.85),0,(r-(n-1)/2)*.3),W(e?1:-1,0,(r-(n-1)/2)*.35),{mode:1,length:t(`whip`)?5.4:3.6,radius:.045,amp:.42,waves:1.6,rate:4,idle:7,phase:r*2}));e&&(a.hairs[a.hairs.length-1].length=3)}}}else{i.tint=U(.55,.85,.38),i.absorb=U(.55,.06,.62),i.rim=U(.9,1.1,.85),i.wobble=.04;let e=t(`chlB`)?U(.14,.78,.1):t(`screen`)?U(.46,.55,.14):sa;if(la(a,n,{mito:3,vesicles:1,chloro:0,lipid:t(`bitter`)?4:1,nucleus:.3}),a.organelles.unshift(J(N.chloroplast,W(-.22,0,0),.78,e,G.clone(),1.06)),a.organelles.push(J(N.vacuole,W(i.halfAxis+.5,.18,0),.13,U(1,1,1))),t(`pyrenoid`)&&a.organelles.push(J(N.granule,W(-.5,.05,0),.24,U(.8,.95,.6))),t(`starch`))for(let e=0;e<6;e++)a.organelles.push(J(N.granule,W(n.gauss()*.35,n.gauss()*.3,n.gauss()*.3),.1,U(1,1,.95)));t(`eyespot`)&&a.organelles.push(J(N.lipid,W(.18,.55,.5),.13,U(1,.25,.05))),t(`screen`)&&(i.absorb=U(.3,.2,.75)),t(`cellulose`)&&(i.wobble=0,i.gloss=.95,i.rim=U(1.1,1.25,1),i.bump=.06),t(`zygote`)&&(i.bump=.5,i.lattice=.6,i.rim=U(1.3,.95,.5),i.tint=U(.75,.72,.25)),t(`eggs`)&&(i.halfAxis=.1);let r=t(`twin`)?2:1;for(let e=0;e<r;e++){let n=r===1?0:e?1:-1;a.hairs.push(q(W(i.halfAxis+.9,0,n*.14),W(.75,0,n*.8+(r===1?.2:0)),{mode:1,length:t(`twin`)?3.4:2.7,radius:.045,amp:.4,waves:1.1,rate:3,idle:6,phase:e*Math.PI}))}let o=(t,n,r=G.clone(),i=.12)=>({pos:t,axis:r,radius:n,half:i,color:U(.6,.9,.4),core:e.clone(),density:1.2});if(t(`rolling`)){a.spin=.35,a.scale=.2,a.at.set(.95,0,0);for(let e=0;e<90;e++){let n=1-2*(e+.5)/90,r=Math.sqrt(1-n*n),i=e*2.39996,s=W(Math.cos(i)*r,n,Math.sin(i)*r);a.others.push(o(s.clone().multiplyScalar(1.05),t(`soma`)&&e%9==0?.13:.075,s,0))}for(let e=0;e<4;e++)a.others.push(o(W(n.gauss()*.3,n.gauss()*.3,n.gauss()*.3),.24,G.clone(),0));a.hairs.length=0}else if(t(`joined`)||t(`clump`)){let e=t(`joined`),n=t(`apical`)?13:7;a.scale=e?.62:.6,a.spin=0;for(let t=1;t<=n;t++)if(!e){let e=t*2.4,r=1-2*t/(n+1),i=Math.sqrt(1-r*r);a.others.push(o(W(Math.cos(e)*i,r,Math.sin(e)*i).multiplyScalar(.98),.56))}else if(t<=7)a.others.push(o(W(-t*1.32,Math.sin(t*.5)*.12*t,0),.6-t*.01,G.clone(),.45));else{let e=t-7,n=e%2?1:-1,r=2+Math.floor(e/2)*2,i=W(.6,.75*n,.35*n).normalize();a.others.push(o(W(-r*1.32,.2,0).addScaledVector(i,1.1+(e>3?1.1:0)),.5,i,.4))}}}if(r>1){a.scale=1/Math.cbrt(r)**.85;let e=1-a.scale*.35;a.at.set(e,0,0),a.spin=0;let t=a.hairs.filter(e=>e.mode===1)[0];for(let n=1;n<r;n++){let o=1-2*n/r,s=Math.sqrt(Math.max(0,1-o*o)),c=n*2.39996,l=W(o,Math.cos(c)*s,Math.sin(c)*s);a.others.push({pos:l.clone().multiplyScalar(e),axis:l.clone(),radius:a.scale*.98,half:i.halfAxis,color:i.tint.clone().multiplyScalar(1.1),core:U(1,.62,.38),density:.75}),t&&a.hairs.push(q(l.clone().multiplyScalar(e+a.scale*1.15).sub(a.at).divideScalar(a.scale),l,{mode:1,length:t.length*.8,radius:t.radius,amp:t.amp,waves:t.waves,rate:t.rate,idle:t.idle,phase:n*1.7,color:t.color}))}}return a}function eo(e,t,n=1){let r=e=>t.includes(e),i=new ne(91);return e===`luca`||e===`archaeon`||e===`cyano`?da(e,r,i):Y(e===`alga`?`alga`:`protist`,r,i,n)}function to(e,t){let n=new ne(t),r=e=>t=>e.includes(t);if(e===`flagellate`){let e=Y(`protist`,r([`whip`,`mouth`]),n,1);return e.form.tint=U(.9,.78,.62),e}if(e===`ciliate`){let e=Y(`protist`,r([`cilia`,`mouth`,`lysosome`,`mitochondria`]),n,1);e.form.halfAxis=.8,e.form.tint=U(.8,.84,.72),e.form.density=.42,e.hairs.length=0;for(let t=0;t<19;t++)for(let n=0;n<15;n++){let r=(t+.5)/19,{p:i,n:a}=K(e.form,r,(n+t%2*.5)/15*6.283);e.hairs.push({...q(i,a,{mode:3,length:.34,radius:.012,rate:3,idle:10,phase:-r*14-n*.12}),side:G.clone().multiplyScalar(-1).addScaledVector(a,a.x).normalize()})}return e}if(e===`amoeba`){let e=Y(`protist`,r([`pseudopods`,`lysosome`,`mitochondria`,`cyst`]),n,1);return e.form.halfAxis=.3,e.form.flatten=.35,e.form.density=.4,e.form.granules=1.5,e.hairs.length=0,e}let i=Y(`protist`,r([`pseudopods`,`whip`,`lysosome`,`mitochondria`]),n,1);return i.form.tint=U(.92,.8,.7),i}var X=(e,t,n)=>new O(e,t,n),Z=new C,Q=new C,$=new C,no=new C,ro=new C,io=new j,ao=new j,oo=new C(1,0,0),so=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},co=class{body;cell;angle=0;lastPhase=0;fixed;quat=new j;centre=new C;meal={kind:N.prey,pos:new C,radius:0,axis:oo.clone(),stretch:1,color:X(.62,.8,.5)};viral;constructor(e,t,n,r){this.body=n,this.cell=new nn(e,t,{...n.form},r?24:18),this.fixed=n.organelles,this.viral=Array.from({length:r?7:0},(e,t)=>{let n=t*2.4,r=1-2*(t+.5)/7,i=Math.sqrt(1-r*r);return{kind:N.granule,pos:new C(r*.5,Math.cos(n)*i*.45,Math.sin(n)*i*.45),radius:0,axis:oo.clone(),stretch:1,color:X(1,.35,.75)}})}draw(e,t,n,r){let{body:i,cell:a}=this,o=e.phase-this.lastPhase;this.lastPhase=e.phase,Math.abs(o)<3&&(this.angle+=o*.22*i.spin),oe(...e.h,this.quat).multiply(ao.setFromAxisAngle(oo,this.angle));let s=e.size*i.scale,c=(e.growth??0)*.38;this.centre.copy(i.at).multiplyScalar(e.size).applyQuaternion(this.quat).add(e.pos),a.form.halfAxis=i.form.halfAxis+c,a.split=so(.45,.95,e.growth??0),a.divide=e.divide??0,a.glow=e.glow??0,e.tint&&a.glowTint.copy(e.tint),a.bendZ=p.clamp(e.bend*.03,-.14,.14)/(.6+a.form.halfAxis);let l=(a.organelles.length=0,a.organelles);for(let e of this.fixed)l.push(e);if(e.virus)for(let[t,n]of this.viral.entries())n.radius=.1*so(t*.5,t*.5+1.5,e.virus),l.push(n);let u=e.prey??0;if(u>.01){let t=e.digest??1,n=p.lerp(a.form.halfAxis+.95,.12,so(0,.4,t)),r=Math.min(.55,u/i.scale)*(1-.35*t);this.meal.pos.set(n,0,0),this.meal.radius=r,l.push(this.meal),a.prey.set(n,0,0,t<.45?r:0)}else a.prey.set(0,0,0,0);for(let t=0;t<4;t++){let n=a.pods[t];if(i.pods<=0){n.set(0,0,0,0);continue}let r=e.time*(.35+.5*e.effort)+t*1.9,o=so(-.5,.9,Math.sin(r)),s=t*1.7+Math.floor((r+1.57)/6.283)*2.3,c=.4+.5*Math.min(1,e.effort);Z.set(c,Math.cos(s)*.42,Math.sin(s)*.8).normalize();let l=(.75+1.15*o*i.pods)*(1+a.form.halfAxis*.4);n.set(Z.x*l,Z.y*l,Z.z*l,(.34+.12*(1-o))*Math.min(1,i.pods*2)*.8)}if(a.mesh.visible=!0,a.update(this.centre,this.quat,s,t),t.position.distanceTo(e.pos)<e.size*26+12)for(let t of i.hairs)$.copy(t.base),$.x+=Math.sign($.x)*c*Math.min(1,Math.abs(t.base.x)/Math.max(.3,i.form.halfAxis)),e.divide&&e.divide>.02&&($.x+=Math.sign($.x)*e.divide*.95),$.multiplyScalar(s).applyQuaternion(this.quat).add(this.centre),n.add({base:$,dir:no.copy(t.dir).applyQuaternion(this.quat),side:ro.copy(t.side).applyQuaternion(this.quat),length:t.length*s,radius:t.radius*s,amp:t.amp*s,waves:t.waves,rate:0,phase:t.phase+e.phase*t.rate+e.time*t.idle,mode:t.mode,color:t.color});for(let t of i.others)r.push({pos:t.pos.clone().multiplyScalar(e.size).applyQuaternion(this.quat).add(e.pos),quat:new j().setFromUnitVectors(oo,Z.copy(t.axis).normalize()).premultiply(this.quat),radius:t.radius*e.size,half:t.half,color:t.color,core:t.core,density:t.density,seed:(t.pos.x*7.13+t.pos.y*3.7)%1,glow:(e.glow??0)*.6})}hide(){this.cell.mesh.visible=!1}dispose(){this.cell.mesh.removeFromParent(),this.cell.dispose()}};function lo(){let e=[new r(.62,0).scale(1,1.18,1).translate(0,1.35,0),new D(.13,.13,1.1,8,1).translate(0,.15,0).toNonIndexed(),new D(.3,.3,.12,6,1).translate(0,-.45,0).toNonIndexed()];for(let t=0;t<6;t++){let n=t/6*6.283,r=new D(.035,.035,.95,4,1).translate(0,.47,0).rotateZ(-.75).translate(.2,-.45,0).rotateY(n).toNonIndexed(),i=new D(.03,.02,1.15,4,1).translate(0,-.57,0).rotateZ(.32).translate(.85,.24,0).rotateY(n).toNonIndexed();e.push(r,i)}for(let t of e)t.deleteAttribute(`uv`);let t=ot(e);return t.computeVertexNormals(),t}var uo={flagellate:5,ciliate:3,amoeba:3,host:4},es=class t{pipeline;scene;env;framing={distance:7,lift:.3};pos=new C;anchor=new et;fil;heroFil;swarm;phages;pool=new Map;player=null;genome=[];cells=1;digestMax=1;m=new h;constructor(t,n,r,i){this.pipeline=t,this.scene=n,this.env=r;let a=r.world;this.fil=new rn(a,1400,34,4),this.heroFil=new rn(a,420,84,6),this.swarm=new an(t,a,900);let o=lo(),s=F(new d({color:X(.95,.78,.86),roughness:.35,metalness:0,flatShading:!0}),V({}));this.phages=new e(o,s,60),this.phages.frustumCulled=!1,this.phages.layers.set(w.opaque),n.add(this.fil.mesh,this.heroFil.mesh,this.swarm.mesh,this.phages);for(let[e,r]of Object.entries(uo))i.creatures.some(t=>t.sp.id===e)&&this.pool.set(e,Array.from({length:r},(r,i)=>{let o=new co(t,a,to(e,40+i*7),!1);return n.add(o.cell.mesh),o}))}static async create(e,n){let r=new s,i=n.stage.id===`vent`?ta:n.stage.id===`mat`?li:di;return new t(e,r,await i(e,r,n.layout),n)}adopt(e,t){this.genome=t,this.cells=e.you.cells,this.player?.dispose();let n=eo(e.lineage.id,t,this.cells);this.player=new co(this.pipeline,this.env.world,n,!0),this.scene.add(this.player.cell.mesh),this.framing.distance=7+n.form.halfAxis*2.6*n.scale}update(e,t,n){let{anchor:r,fil:i,heroFil:a}=this;e.you.cells!==this.cells&&this.adopt(e,this.genome),r.follow(e,n.lag),r.player(this.pos);let o=e.you;this.env.clock?.(e.clock),this.env.world.uniforms.uPixel.value=2*Math.tan(t.fov*Math.PI/360)/this.pipeline.height;let s=[];if(i.begin(),a.begin(),(o.handling>this.digestMax||o.handling===0)&&(this.digestMax=Math.max(.2,o.handling)),this.player){let r=+!o.alive;this.player.draw({pos:this.pos,h:[o.hx,o.hy,o.hz],size:e.traits.size,phase:o.phase,effort:o.effort,bend:o.bend,time:n.time,growth:e.colony?0:o.biomass,divide:n.divide,glow:n.pain+r*.5,tint:n.painTint,prey:e.held?e.held.size/e.traits.size:o.prey,digest:e.held?.3:1-o.handling/this.digestMax,virus:o.virus},t,a,s)}this.neighbours(e,t,n,s);let c=X(1,.74,.36),l=X(.72,.95,1),u=e.lineage.particles,d=0;for(let n of u){let i=n.id===`mineral`?l:c;for(let a=0;a<n.count;a++){let a=e.particles[d++];r.at(a,Z),Z.distanceToSquared(t.position)>2116||s.push({pos:Z.clone(),quat:io.identity().clone(),radius:a.r*1.25,half:n.id===`mineral`?0:a.seed*.9,color:i,core:i,density:1.5,seed:a.seed,glow:.35})}}this.swarm.update(s,t.position),i.end(),a.end()}neighbours(e,t,n,r){let{anchor:i,fil:a}=this,o=0,s=new Map;for(let a of e.creatures){i.at(a,Q);let e=Q.distanceTo(t.position);if(e>95)continue;let c=a.sp.id;if(this.pool.has(c)){let t=s.get(c)??[];t.push({c:a,d:e}),s.set(c,t)}else c===`phage`?o<60&&e<60&&(io.setFromEuler(new _(Math.sin(a.phase*.9+a.id)*2,a.phase*.5+a.id,Math.cos(a.phase*.7+a.id*2)*2)),this.phages.setMatrixAt(o++,this.m.compose(Q,io,Z.setScalar(a.size*1.7)))):e>72||this.small(a,e,n,r)}this.phages.count=o,this.phages.instanceMatrix.needsUpdate=!0;for(let[e,o]of this.pool){let c=(s.get(e)??[]).sort((e,t)=>e.d-t.d);o.forEach((e,o)=>{let s=c[o];if(!s){e.hide();return}let l=s.c;i.at(l,Q),e.draw({pos:Q.clone(),h:[l.hx,l.hy,l.hz],size:l.size,phase:l.phase,effort:l.state===`hunt`||l.state===`flee`?1.4:.6,bend:l.bend,time:n.time+l.id*1.7,prey:l.jaw>.05?.3*l.jaw:0,digest:1-l.jaw*.8},t,a,r)});for(let e of c.slice(o.length)){let t=e.c;e.d>80||(i.at(t,Q),r.push({pos:Q.clone(),quat:oe(t.hx,t.hy,t.hz,io).clone(),radius:t.size,half:.4,color:X(.8,.8,.7),core:X(.7,.62,.9),density:.4,seed:t.hue,glow:0}))}}}small(e,t,n,r){let{fil:i}=this,a=e.sp.id,o=oe(e.hx,e.hy,e.hz,io).clone(),s=no.set(e.hx,e.hy,e.hz).clone(),c=Q.clone(),l=(r,a,l,u,d=0,f=0,p=1)=>{if(!(t>40))for(let t=0;t<p;t++){let m=ro.set(0,1,0).applyQuaternion(o).clone(),h=new C(0,0,p===1?0:t?1:-1).applyQuaternion(o),g=d===1;i.add({base:c.clone().addScaledVector(s,(g?1:-1)*e.size*(f+.92)).addScaledVector(h,e.size*.15),dir:s.clone().multiplyScalar(g?.6:-1).addScaledVector(h,g?.9:0).normalize(),side:g?h:m,length:r*e.size,radius:a*e.size,amp:l*e.size,waves:g?1.1:2.6,rate:0,phase:e.phase*6+n.time*6+e.hue*9+t*3.14,mode:d,color:u})}},u=(t,n,i,a,s,l=c)=>r.push({pos:l,quat:o,radius:t,half:n,color:i,core:a,density:s,seed:e.hue,glow:0});switch(a){case`coccus`:u(e.size,0,X(.95,.74,.52),X(.95,.72,.5),.95),e.hue>.45&&u(e.size*.96,0,X(.95,.74,.52),X(.95,.72,.5),.95,c.clone().addScaledVector(s,e.size*1.7));break;case`chain`:for(let t=0;t<6;t++){let n=Math.sin(e.phase*.2+t*.7)*.25*t;u(e.size,.18,X(.2,.78,.6),X(.12,.62,.4),1.25,c.clone().addScaledVector(s,-t*e.size*1.85).add(ro.set(0,n*.4,n).applyQuaternion(o).multiplyScalar(e.size)))}break;case`partner`:u(e.size,1.1,X(.5,.74,.95),X(.55,.7,1),1);break;case`aerobe`:u(e.size,1.25,X(1,.58,.34),X(1,.42,.24),1.2),l(7,.06,.4,X(1,.85,.7),0,1.25);break;case`greenAlga`:u(e.size,.18,X(.42,.86,.3),X(.16,.74,.12),1.35),l(2.8,.05,.4,X(.95,1,.9),1,.18,2);break;default:{let t=e.hue,n=.8+1.5*t;u(e.size,n,X(.6+.35*t,.84-.1*t,.8-.3*t),X(.95,.75,.55),.8),e.hue>.35&&l(6.5,.055,.42,X(.92,.96,.95),0,n)}}}dispose(){this.player?.dispose();for(let e of this.pool.values())for(let t of e)t.dispose();this.fil.dispose(),this.heroFil.dispose(),this.swarm.mesh.geometry.dispose(),this.swarm.mesh.material.dispose(),this.phages.geometry.dispose(),this.phages.material.dispose(),this.phages.dispose(),this.env.dispose(),this.scene.environment?.dispose()}};export{es as MicroView};