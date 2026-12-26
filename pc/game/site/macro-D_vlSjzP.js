import{C as e,S as t,T as n,b as r,c as i,g as a,h as o,l as s,o as c,s as l,t as u,u as d,v as f,w as p,x as m,y as h}from"./scene-BY4eFWJL.js";import{$ as g,A as _,C as v,D as y,E as b,F as ee,G as x,H as S,I as C,J as w,K as te,O as T,P as E,Q as ne,R as re,T as ie,V as ae,X as oe,Z as se,_ as ce,a as le,b as D,ct as O,d as ue,dt as k,et as de,ft as A,g as j,it as M,j as et,k as tt,lt as nt,m as rt,nt as it,o as at,p as ot,pt as st,r as ct,rt as lt,s as ut,st as N,t as dt,tt as en,u as P,ut as tn,v as nn,y as rn,z as an}from"./sides-BG13RPSz.js";import{P as on,i as sn,o as cn,t as ln,u as F}from"./hunters-DwCsJ5Gn.js";import{n as un}from"./lineages-CIhULUjV.js";var I={body:0,jaw:1,fin:2,flap:3,leg:4,grasp:5,soft:6,bell:7},L={body:{u:0,v:0,w:1,h:.5},fin:{u:0,v:.5,w:.5,h:.25},limb:{u:.5,v:.5,w:.5,h:.25},mouth:{u:0,v:.75,w:.25,h:.25},eye:{u:.25,v:.75,w:.25,h:.25},hard:{u:.5,v:.75,w:.25,h:.25},soft:{u:.75,v:.75,w:.25,h:.25}},dn=.006;function er(e,t,n){return[e.u+dn+t*(e.w-2*dn),e.v+dn+n*(e.h-2*dn)]}var R=(e=0,t=0,n=0)=>new k(e,t,n),z=e=>.5-e,tr=1;function nr(e,t){let n=tr;tr=e;try{return t()}finally{tr=n}}var rr=(e,t)=>e<=t?e:Math.max(t,Math.round(e*tr)),B=class{pos=[];nor=[];uv=[];body=[];piv=[];axis=[];knee=[];idx=[];grouping=!1;get vertices(){return this.pos.length/3}group(e){let t=this.vertices;this.grouping=!0,e(),this.grouping=!1,this.weld(t),this.normalise(t)}surface(e,t){let n=this.vertices,r=rr(e.nu,2),i=rr(e.nv,3);for(let n=0;n<=r;n++)for(let a=0;a<=i;a++){let o=n/r,s=a/i,c=t(o,s),l=typeof e.rig==`function`?e.rig(o,s):e.rig;this.vertex(c,l,er(e.rect,...e.uv?e.uv(o,s):[o,s]))}let a=[],o=(e,t)=>n+e*(i+1)+t;for(let t=0;t<r;t++)for(let n=0;n<i;n++){let[r,i,s,c]=[o(t,n),o(t+1,n),o(t,n+1),o(t+1,n+1)];e.flip?a.push(r,s,i,i,s,c):a.push(r,i,s,i,c,s)}this.finish(n,a,e.weld??!0)}vertex(e,t,n){this.pos.push(e.p.x,e.p.y,e.p.z),this.nor.push(0,0,0),this.uv.push(n[0],n[1]),this.body.push(e.s??t.s,t.kind??I.body,t.phase??0,e.t??0);let r=t.pivot,i=t.axis,a=t.knee??t.pivot;this.piv.push(r?.x??0,r?.y??0,r?.z??0),this.axis.push(i?.x??0,i?.y??1,i?.z??0),this.knee.push(a?.x??0,a?.y??0,a?.z??0)}finish(e,t,n){let{pos:r,nor:i}=this,a=R(),o=R(),s=R();for(let e=0;e<t.length;e+=3){let[n,c,l]=[t[e],t[e+1],t[e+2]];if(a.fromArray(r,n*3),o.fromArray(r,c*3).sub(a),s.fromArray(r,l*3).sub(a),o.cross(s),!(o.lengthSq()<1e-22)){for(let e of[n,c,l])i[e*3]+=o.x,i[e*3+1]+=o.y,i[e*3+2]+=o.z;this.idx.push(n,c,l)}}this.grouping||(n&&this.weld(e),this.normalise(e))}weld(e){let{pos:t,nor:n}=this,r=R(),i=R(),a=new Map,o=2e5;for(let n=e;n<this.vertices;n++){let e=`${Math.round(t[n*3]*o)},${Math.round(t[n*3+1]*o)},${Math.round(t[n*3+2]*o)}`,r=a.get(e);r?r.push(n):a.set(e,[n])}for(let e of a.values())if(!(e.length<2)){r.set(0,0,0);for(let t of e)r.add(i.fromArray(n,t*3));for(let t of e)r.toArray(n,t*3)}}normalise(e){let t=R();for(let n=e;n<this.vertices;n++)t.fromArray(this.nor,n*3),t.lengthSq()<1e-30&&t.set(0,1,0),t.normalize().toArray(this.nor,n*3)}tube(e){let t=.001,n=R(),r=R(),i=R(),a=2/(e.square??2);this.surface({nu:e.nu,nv:e.nv,rect:e.rect,rig:e.rig,...e.uv?{uv:e.uv}:{}},(o,s)=>{let c=e.path(o);n.copy(e.path(Math.min(1,o+t))).sub(e.path(Math.max(0,o-t))).normalize(),i.crossVectors(n,e.side).normalize(),r.crossVectors(i,n).normalize();let[l,u]=e.radius(o),d=s*Math.PI*2,f=Math.cos(d),p=Math.sin(d),m=Math.sign(f)*Math.abs(f)**a,h=Math.sign(p)*Math.abs(p)**a;return{p:c.clone().addScaledVector(r,m*l).addScaledVector(i,h*u),t:e.weight?e.weight(o):o}})}ball(e,t,n,r,i,a=1,o=12,s=20,c=1){let l=t.clone().normalize(),u=(Math.abs(l.y)>.9?R(1,0,0):R(0,1,0)).clone().cross(l).normalize(),d=l.clone().cross(u);this.surface({nu:o,nv:s,rect:i,rig:r,uv:(e,t)=>{let n=e*.5,r=t*Math.PI*2;return[.5+Math.cos(r)*n,.5+Math.sin(r)*n]}},(t,r)=>{let i=t*Math.PI*c,o=r*Math.PI*2,s=Math.sin(i)*n;return{p:e.clone().addScaledVector(l,Math.cos(i)*n*a).addScaledVector(u,Math.cos(o)*s).addScaledVector(d,Math.sin(o)*s)}})}spike(e,t,n,r,i,a={}){let o=t.clone().sub(e),s=Math.abs(o.y)>Math.abs(o.x)+Math.abs(o.z)?R(1,0,0):R(0,1,0),c=a.curve??R();this.tube({path:t=>e.clone().addScaledVector(o,t).addScaledVector(c,4*t*(1-t)),radius:e=>{let t=n*(1-e)**.75+1e-5;return[t,t*(a.flat??1)]},side:s,nu:a.segs??4,nv:a.sides??6,rect:i,rig:r,weight:()=>a.weight??1})}build(){let e=new ce,t=(e,t)=>new T(e,t);return e.setAttribute(`position`,t(this.pos,3)),e.setAttribute(`normal`,t(this.nor,3)),e.setAttribute(`uv`,t(this.uv,2)),e.setAttribute(`aBody`,t(this.body,4)),e.setAttribute(`aPiv`,t(this.piv,3)),e.setAttribute(`aAxis`,t(this.axis,3)),e.setAttribute(`aKnee`,t(this.knee,3)),e.setIndex(this.vertices>65535?new O(this.idx,1):new N(this.idx,1)),e}};function ir(e){let t=e.length,n=e[0].length-1,r=e.map((r,i)=>{let a=[];for(let r=1;r<=n;r++){if(i===0||i===t-1){let[n,o]=i===0?[e[0],e[1]]:[e[t-2],e[t-1]];a.push((o[r]-n[r])/(o[0]-n[0]));continue}let n=(e[i][r]-e[i-1][r])/(e[i][0]-e[i-1][0]),o=(e[i+1][r]-e[i][r])/(e[i+1][0]-e[i][0]);a.push(n*o<=0?0:2*n*o/(n+o))}return a});return i=>{if(i<=e[0][0])return e[0].slice(1);if(i>=e[t-1][0])return e[t-1].slice(1);let a=0;for(;i>e[a+1][0];)a++;let o=e[a],s=e[a+1],c=s[0]-o[0],l=(i-o[0])/c,u=l*l,d=u*l,f=[];for(let e=1;e<=n;e++)f.push((2*d-3*u+1)*o[e]+(d-2*u+l)*c*r[a][e-1]+(-2*d+3*u)*s[e]+(d-u)*c*r[a+1][e-1]);return f}}var V={none:0,bars:1,spots:2,mottle:3,net:4,stripe:5},ar={cycloid:0,ganoid:1,denticle:2},H=(e,t,n)=>new D(e,t,n),or=()=>({back:H(.06,.09,.08),flank:H(.3,.33,.28),belly:H(.7,.68,.6),accent:H(.03,.04,.04),bands:[.32,.72],pattern:V.none,patternScale:12,patternAmount:.6,scale:.018,scaleKind:ar.cycloid,relief:1,tubercle:0,sutures:[],plateEnd:0,rings:[],ringRelief:1,myomeres:0,gills:[0,0,0,0],operculum:[0,0,0,0],lateralLine:0,rough:[.3,.55],thin:.08,silver:0,finRays:18,finColor:H(.32,.3,.22),finEdge:H(.1,.1,.08),finThin:.75,limbColor:H(.3,.33,.28),limbJoints:0,limbThin:.1,iris:H(.55,.42,.16),pupil:.17,compound:0,hard:H(.8,.74,.6),mouth:H(.5,.17,.14),softColor:H(.5,.35,.28),chitin:0,quilt:[0,0,0],pores:[0,0],seed:1}),sr=40,cr=40,lr=e=>{let t=L[e];return`vec4(${[t.u,t.v,t.w,t.h].map(e=>e.toFixed(4)).join(`,`)})`},ur=`
varying vec2 vUv;
uniform sampler2D tRelief;
uniform vec2 uTexel;
uniform int uOutput;           // 0 relief, 1 colour, 2 detail
uniform float uGirth[32];
uniform vec3 uBack, uFlank, uBelly, uAccent, uFinColor, uFinEdge, uLimbColor, uIris, uHard, uMouth, uSoftColor;
uniform vec4 uBands;           // back, belly, pattern kind, pattern scale
uniform vec4 uScale;           // size, kind, relief, tubercle
uniform vec4 uGills, uOper;
uniform vec4 uMix;             // pattern amount, plateEnd, ringRelief, myomeres
uniform vec4 uSurf;            // rough lo, rough hi, thin, silver
uniform vec4 uFin;             // rays, thin, limb joints, limb thin
uniform vec4 uEye;             // pupil, compound, chitin, lateral line
uniform float uSeed;
uniform vec3 uQuilt;
uniform vec2 uPores;
uniform vec4 uSutures[${sr}];
uniform int uSutureCount;
uniform float uRings[${cr}];
uniform int uRingCount;

float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21) + uSeed * 0.137); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.0), f.x), f.y);
}
float fbm(vec2 p) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { s += a * vnoise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 3.7; a *= 0.5; }
  return s;
}
/** Nearest and second-nearest cell distance, and the cell id. */
vec3 cells(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  float d1 = 9.0, d2 = 9.0, id = 0.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 g = vec2(x, y);
    vec2 o = vec2(hash(i + g), hash(i + g + 17.3));
    float d = length(g + 0.15 + 0.7 * o - f);
    if (d < d1) { d2 = d1; d1 = d; id = hash(i + g + 5.1); } else if (d < d2) d2 = d;
  }
  return vec3(d1, d2, id);
}
float girthAt(float s) {
  float x = clamp(s, 0.0, 1.0) * ${31 .toFixed(1)};
  int i = int(min(floor(x), ${30 .toFixed(1)}));
  return max(mix(uGirth[i], uGirth[i + 1], x - float(i)), 0.004);
}
float segDist(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a, ba = b - a;
  return length(pa - ba * clamp(dot(pa, ba) / max(dot(ba, ba), 1e-8), 0.0, 1.0));
}
/** Overlapping scales. x: height 0..1, y: rim darkness, z: id. The front scale lies over the one behind. */
vec3 scales(vec2 p, float a, float kind) {
  vec2 g = p / a;
  vec3 best = vec3(0.0, 1.0, 0.5);
  float front = 1e9;
  vec2 rad = kind > 0.5 ? vec2(0.74, 0.62) : vec2(0.92, 0.66);
  for (int j = -1; j <= 1; j++) for (int i = -2; i <= 1; i++) {
    float row = floor(g.y) + float(j);
    float off = 0.5 * mod(row, 2.0);
    vec2 c = vec2(floor(g.x - off) + float(i) + off + 0.5, row + 0.5);
    vec2 d = (g - c) / rad;
    float r = kind > 0.5 ? (abs(d.x) + abs(d.y)) * 0.92 : length(vec2(d.x, d.y));
    if (r < 1.0 && c.x < front) {
      front = c.x;
      float h = 0.45 + 0.55 * d.x;
      h *= smoothstep(1.0, 0.8, r);
      h += kind > 0.5 ? 0.0 : 0.035 * sin(r * 34.0) * smoothstep(0.2, 0.6, r);
      best = vec3(h, smoothstep(0.7, 1.0, r), hash(c + 3.3));
    }
  }
  return best;
}

struct Skin { vec3 col; float thin, h, rough, ao, silver; };

Skin body(float s, float q) {
  Skin k;
  float G = girthAt(s);
  vec2 p = vec2(s, (q - 0.5) * G);
  float n1 = fbm(p * 14.0 + uSeed), n2 = fbm(p * 60.0), n3 = vnoise(p * 420.0);
  float wob = (n1 - 0.5) * 0.34;
  float toFlank = smoothstep(uBands.x - 0.14, uBands.x + 0.14, q + wob);
  float toBelly = smoothstep(uBands.y - 0.12, uBands.y + 0.12, q + wob * 0.6);
  k.col = mix(mix(uBack, uFlank, toFlank), uBelly, toBelly);
  float f = uBands.w, pat = 0.0;
  if (uBands.z > 0.5) {
    if (uBands.z < 1.5) pat = smoothstep(-0.05, 0.6, sin(s * f * 6.2832 + (n1 - 0.5) * 6.0 + abs(q - 0.4) * 3.0) + (n2 - 0.5) * 1.2);
    else if (uBands.z < 2.5) { vec3 c = cells(p * f + (n2 - 0.5) * 0.35); pat = smoothstep(0.42, 0.26, c.x + (c.z - 0.5) * 0.22); }
    else if (uBands.z < 3.5) pat = smoothstep(0.46, 0.6, fbm(p * f + 7.0) + (n2 - 0.5) * 0.22);
    else if (uBands.z < 4.5) { vec3 c = cells(p * f + (n1 - 0.5) * 0.8); pat = smoothstep(0.16, 0.04, c.y - c.x); }
    else pat = smoothstep(0.075, 0.03, abs(q - 0.43 + wob * 0.12));
    pat *= (1.0 - toBelly * 0.85) * uMix.x;
  }
  k.col = mix(k.col, uAccent, pat);
  k.col *= 0.82 + 0.36 * n2;
  k.h = (n2 - 0.5) * 0.0016 + (n3 - 0.5) * 0.0003;
  k.rough = mix(uSurf.x, uSurf.y, n2);
  k.thin = uSurf.z;
  k.ao = 1.0;
  k.silver = uSurf.w * smoothstep(0.2, 0.45, q);

  bool plated = s < uMix.y;
  if (uScale.x > 0.0) {
    float a = uScale.x * mix(0.72, 1.0, smoothstep(0.0, 0.35, s)) * mix(1.0, 0.7, smoothstep(0.6, 1.0, s));
    float on = smoothstep(uMix.y, uMix.y + 0.02, s);
    if (uScale.y > 1.5) {
      // Placoid denticles: sandpaper, too small to see one by one.
      vec3 c = cells(p / uScale.x);
      k.h += on * uScale.z * uScale.x * 0.12 * (1.0 - c.x);
    } else {
      vec3 c = scales(p, uScale.x, uScale.y);
      k.h += on * uScale.z * uScale.x * 0.085 * c.x;
      k.col *= mix(1.0, (0.86 + 0.28 * c.z) * (1.0 - 0.34 * c.y), on);
      k.rough += on * (0.16 * c.y - 0.05);
      k.silver *= mix(1.0, 0.7 + 0.6 * c.z, on);
    }
  }
  if (uScale.w > 0.0) {
    vec3 c = cells(p / uScale.w);
    float on = plated ? 1.0 : uMix.y > 0.0 ? 0.0 : 1.0;
    float b = smoothstep(0.5, 0.12, c.x);
    k.h += on * b * uScale.w * 0.11 * uScale.z;
    k.col *= mix(1.0, 0.88 + 0.3 * b, on);
  }
  if (uSutureCount > 0) {
    float d = 1.0;
    for (int i = 0; i < ${sr}; i++) {
      if (i >= uSutureCount) break;
      vec4 e = uSutures[i];
      d = min(d, segDist(p, vec2(e.x, (e.y - 0.5) * girthAt(e.x)), vec2(e.z, (e.w - 0.5) * girthAt(e.z))));
    }
    d += (n2 - 0.5) * 0.004 + (n1 - 0.5) * 0.012;
    float in_ = plated ? 1.0 : 0.0;
    k.h -= in_ * 0.0022 * uScale.z * smoothstep(0.0045, 0.0, d);
    k.h += in_ * 0.0011 * uScale.z * smoothstep(0.024, 0.005, d);
    k.col *= 1.0 - in_ * 0.5 * smoothstep(0.0042, 0.0006, d);
    k.col *= 1.0 + in_ * 0.12 * smoothstep(0.022, 0.006, d);
    k.thin *= 1.0 - 0.8 * in_;
  }
  if (uRingCount > 0) {
    for (int i = 0; i < ${cr}; i++) {
      if (i >= uRingCount) break;
      float d = (s - uRings[i]) + (n1 - 0.5) * 0.002;
      // Each plate overlaps the next: raised rear margin, then a sharp step down.
      k.h += uMix.z * 0.0016 * smoothstep(-0.012, -0.001, d) * smoothstep(0.0012, -0.0004, d);
      float g = smoothstep(0.0035, 0.0, abs(d - 0.0012));
      k.col *= 1.0 - 0.55 * g * min(uMix.z, 1.0);
      k.ao *= 1.0 - 0.5 * g;
      k.col *= 1.0 - 0.16 * smoothstep(0.012, 0.0, abs(d + 0.004)) * uEye.z;
    }
  }
  if (uMix.w > 0.0) {
    // Myomeres: W-shaped muscle blocks seen through thin skin.
    float y = abs(q - 0.46);
    float zig = 0.035 * abs(fract(y * 3.2 + 0.25) * 2.0 - 1.0) - 0.05 * y;
    float x = (s + zig) * uMix.w;
    float e = abs(fract(x) - 0.5) * 2.0;
    float l = smoothstep(0.8, 0.98, e) * smoothstep(0.08, 0.2, s);
    k.h -= l * 0.0011;
    k.col *= 1.0 - 0.3 * l;
    k.thin *= 1.0 + 0.5 * l;
  }
  if (uGills.z > 0.5) {
    for (int i = 0; i < 9; i++) {
      if (float(i) >= uGills.z) break;
      float y = (q - 0.56) / uGills.w;
      float x = s - (uGills.x + float(i) * uGills.y) + 0.011 * y * y - 0.006 * y;
      float on = smoothstep(1.0, 0.75, abs(y));
      float slit = smoothstep(0.0042, 0.0008, abs(x)) * on;
      k.h -= 0.0085 * slit;
      k.h += 0.0035 * on * smoothstep(-0.012, -0.004, x) * smoothstep(-0.001, -0.004, x);
      k.col = mix(k.col, uMouth * 0.12, slit * 0.95);
      k.ao *= 1.0 - 0.8 * slit;
    }
  }
  if (uOper.w > 0.0) {
    float y = (q - uOper.y) / uOper.z;
    float edge = uOper.x + 0.03 * (1.0 - y * y) * step(abs(y), 1.0) - 0.05 * smoothstep(0.5, 1.2, abs(y));
    float x = s - edge;
    float on = smoothstep(1.05, 0.8, abs(y));
    k.h += uOper.w * 0.006 * on * smoothstep(-0.05, -0.002, x) * smoothstep(0.0035, 0.0, x);
    float slit = smoothstep(0.0055, 0.001, abs(x - 0.003)) * on;
    k.col *= 1.0 - 0.75 * slit;
    k.ao *= 1.0 - 0.7 * slit;
    // Bony rays of the gill cover.
    float inside = on * smoothstep(-0.07, -0.05, x) * smoothstep(0.0, -0.006, x);
    k.h += inside * 0.0006 * sin(atan(q - uOper.y, (s - uOper.x + 0.06) * 3.0) * 34.0);
  }
  if (uEye.w > 0.0) {
    float d = abs(q - 0.47) * G;
    k.h -= uEye.w * 0.002 * smoothstep(0.004, 0.001, d) * smoothstep(0.2, 0.26, s);
    k.col *= 1.0 - 0.35 * uEye.w * smoothstep(0.005, 0.001, d) * smoothstep(0.2, 0.26, s);
  }
  if (uQuilt.x > 0.5) {
    float y = min(q, 1.0 - q) * 2.0; // 0 on the midline, 1 at the rim
    float x = (s + (s - 0.35) * uQuilt.y * y * y + uQuilt.y * 0.12 * y) * uQuilt.x;
    float e = abs(fract(x) - 0.5) * 2.0;
    float rib = sqrt(max(0.0, 1.0 - e * e));
    k.h += uQuilt.z * 0.0045 * rib * smoothstep(0.0, 0.12, y);
    k.h += uQuilt.z * 0.003 * smoothstep(0.09, 0.02, y);
    k.col *= 0.72 + 0.4 * rib;
    k.ao *= 0.55 + 0.45 * rib;
    k.thin *= 0.7 + 0.5 * rib;
  }
  if (uPores.x > 0.0 && uPores.y > 0.0) {
    vec3 c = cells(p / uPores.x);
    float hole = smoothstep(0.02, 0.2, c.y - c.x);
    k.h -= uPores.y * uPores.x * 0.35 * hole;
    k.col *= mix(1.12, 0.35, hole * uPores.y);
    k.ao *= mix(1.0, 0.35, hole * uPores.y);
  } else if (uPores.x > 0.0) {
    // Sponge: soft peaks held up by the skeleton, with inhalant pores scattered in the hollows between.
    vec2 g = p / uPores.x;
    g += 1.3 * vec2(vnoise(g * 0.33), vnoise(g * 0.33 + 17.0)) + 0.5 * vec2(vnoise(g * 0.9 + 4.0), vnoise(g * 0.9 + 29.0));
    vec3 a = cells(g), b = cells(g * 2.6 + 5.0);
    float peak = pow(smoothstep(0.86, 0.02, a.x), 1.6);
    float hole = smoothstep(0.24, 0.12, b.x) * step(0.4, b.z) * (1.0 - peak);
    k.h += uPores.x * (0.42 * peak - 0.2 * hole) + 0.004 * (n2 - 0.5);
    k.col *= mix(0.72, 1.22, peak) * (1.0 + uPores.y * 0.62 * hole) * (0.82 + 0.36 * n2);
    k.ao *= mix(0.66, 1.0, peak) * (1.0 - 0.6 * hole);
  }
  if (uEye.z > 0.5) {
    // Cuticle: pores, scratches, mottled pigment.
    vec3 c = cells(p * 130.0);
    k.h -= 0.0004 * smoothstep(0.22, 0.05, c.x);
    k.col *= 0.86 + 0.28 * fbm(p * 34.0 + 9.0);
    k.rough = mix(uSurf.x, uSurf.y, fbm(p * 25.0));
  }
  return k;
}

Skin fin(float u, float v) {
  Skin k;
  float n = fbm(vec2(u * 9.0, v * 6.0) + uSeed), n2 = fbm(vec2(u, v) * 60.0);
  float rays = uFin.x;
  k.ao = 1.0;
  k.silver = 0.0;
  if (rays > 0.5) {
    float x = u * rays;
    float r1 = 1.0 - abs(fract(x) * 2.0 - 1.0), r2 = 1.0 - abs(fract(x * 2.0 + 0.5) * 2.0 - 1.0);
    float split = smoothstep(0.35, 0.6, v);
    float ray = mix(smoothstep(0.45, 0.95, r1), smoothstep(0.35, 0.9, r2), split) * smoothstep(1.02, 0.75, v);
    k.h = 0.0011 * ray + 0.00025 * ray * sin(v * 130.0);
    k.thin = mix(uFin.y, uFin.y * 0.35, ray) * smoothstep(-0.05, 0.25, v);
    k.col = mix(uFlank, uFinColor, smoothstep(0.0, 0.25, v));
    k.col *= mix(1.12, 0.72, ray) * (0.75 + 0.5 * n);
    k.rough = 0.36 + 0.2 * n2;
  } else {
    k.h = 0.0006 * n2;
    k.thin = uFin.y * (smoothstep(0.55, 1.0, v) * 0.7 + smoothstep(0.7, 1.0, u) * 0.5);
    k.col = mix(uBack, uFinColor, 0.35 + 0.4 * v) * (0.75 + 0.5 * n);
    k.rough = mix(uSurf.x, uSurf.y, n2);
  }
  float edge = smoothstep(0.78, 1.0, max(v, u * u) + (n - 0.5) * 0.3);
  k.col = mix(k.col, uFinEdge, edge * 0.7);
  return k;
}

Skin limb(float u, float v) {
  Skin k;
  vec2 p = vec2(u * 0.6, v * 0.3);
  float n = fbm(p * 30.0 + uSeed), n2 = fbm(p * 140.0);
  k.col = uLimbColor * (0.72 + 0.56 * n);
  k.h = 0.0007 * n2;
  k.rough = mix(uSurf.x, uSurf.y, n2);
  k.thin = uFin.w;
  k.ao = 1.0;
  k.silver = 0.0;
  if (uFin.z > 0.5) {
    float x = u * uFin.z;
    float e = min(fract(x), 1.0 - fract(x));
    float j = smoothstep(0.12, 0.0, e);
    k.col *= 1.0 - 0.45 * j;
    k.thin += 0.25 * j;
    k.h -= 0.0014 * j;
  } else if (uScale.x > 0.0 && uScale.y < 1.5) {
    vec3 c = scales(p, uScale.x * 0.55, uScale.y);
    k.h += uScale.z * uScale.x * 0.05 * c.x;
    k.col *= (0.88 + 0.24 * c.z) * (1.0 - 0.3 * c.y);
  }
  k.col = mix(k.col, uBelly, smoothstep(0.3, 0.8, abs(v * 2.0 - 1.0)) * 0.25);
  return k;
}

Skin eye(vec2 e) {
  Skin k;
  vec2 d = e * 2.0 - 1.0;
  float r = length(d), a = atan(d.y, d.x);
  k.ao = 1.0; k.h = 0.0; k.thin = 0.0; k.silver = 0.0;
  if (uEye.y > 0.5) {
    // Compound eye: packed hexagonal lenses.
    vec2 g = d * 34.0;
    vec2 h1 = mod(g, vec2(1.0, 1.732)) - vec2(0.5, 0.866), h2 = mod(g + vec2(0.5, 0.866), vec2(1.0, 1.732)) - vec2(0.5, 0.866);
    float l = min(dot(h1, h1), dot(h2, h2));
    k.h = 0.00055 * (1.0 - smoothstep(0.0, 0.3, l));
    k.col = uIris * (0.5 + 0.7 * smoothstep(0.32, 0.05, l)) * (1.0 - 0.75 * smoothstep(0.3, 0.0, r));
    k.rough = 0.14;
    k.thin = 0.15;
    return k;
  }
  if (uEye.y < -0.5) {
    // Not an eye: a hot spring. Blue where the water is too hot for anything, then a ring for each kind of microbe.
    float w = r + 0.09 * (fbm(vec2(a * 2.0, 3.0) + uSeed) - 0.5) + 0.05 * (fbm(d * 7.0) - 0.5);
    k.col = mix(vec3(0.006, 0.09, 0.2), vec3(0.02, 0.34, 0.4), smoothstep(0.1, 0.52, w));
    k.col = mix(k.col, vec3(0.2, 0.42, 0.12), smoothstep(0.52, 0.64, w));
    k.col = mix(k.col, vec3(0.8, 0.5, 0.05), smoothstep(0.64, 0.74, w));
    k.col = mix(k.col, vec3(0.5, 0.13, 0.02) * (0.6 + 0.8 * fbm(d * 26.0)), smoothstep(0.76, 0.88, w));
    k.rough = mix(0.04, 0.3, smoothstep(0.8, 0.97, w));
    return k;
  }
  float pupil = uEye.x, iris = pupil * 1.75;
  float fib = fbm(vec2(a * 7.0, r * 9.0)), ring = fbm(vec2(a * 22.0, r * 30.0));
  vec3 ic = uIris * (0.45 + 1.0 * fib) * (0.75 + 0.5 * ring);
  ic *= 1.0 - 0.55 * smoothstep(iris * 0.72, iris, r);
  ic = mix(ic * 1.7, ic, smoothstep(pupil, pupil * 1.25, r));
  k.col = mix(vec3(0.002), ic, smoothstep(pupil * 0.94, pupil * 1.05, r));
  vec3 rim = mix(uBack, uFlank, 0.35) * 0.55;
  k.col = mix(k.col, rim, smoothstep(iris * 0.96, iris * 1.06, r));
  k.rough = mix(0.035, 0.4, smoothstep(iris * 1.0, iris * 1.15, r));
  k.h = -0.0016 * smoothstep(iris * 0.95, iris * 1.1, r) * smoothstep(iris * 1.35, iris * 1.1, r);
  return k;
}

Skin mouth(float u, float v) {
  Skin k;
  float n = fbm(vec2(u * 8.0, v * 26.0));
  k.col = uMouth * (0.6 + 0.8 * n) * mix(1.0, 0.05, smoothstep(0.2, 0.95, u));
  k.h = 0.0022 * n; k.rough = 0.38; k.thin = 0.25 * (1.0 - u); k.ao = mix(0.75, 0.05, smoothstep(0.1, 0.9, u)); k.silver = 0.0;
  return k;
}

Skin hard(float u, float v) {
  Skin k;
  float n = fbm(vec2(u * 5.0, v * 14.0));
  k.col = mix(uHard * vec3(0.55, 0.42, 0.3), uHard, smoothstep(0.02, 0.5, u)) * (0.8 + 0.4 * n);
  k.h = 0.0005 * n; k.rough = 0.24 + 0.2 * n; k.thin = 0.12 + 0.3 * u; k.ao = 1.0; k.silver = 0.0;
  return k;
}

Skin soft(float u, float v) {
  Skin k;
  float n = fbm(vec2(u * 14.0, v * 6.0) + uSeed);
  k.col = uSoftColor * (0.65 + 0.7 * n) * (1.0 - 0.25 * smoothstep(0.6, 1.0, sin(u * 90.0)));
  k.h = 0.0006 * n + 0.0004 * sin(u * 90.0); k.rough = 0.34; k.thin = 0.65; k.ao = 1.0; k.silver = 0.0;
  return k;
}

const vec4 R_BODY = ${lr(`body`)}, R_FIN = ${lr(`fin`)}, R_LIMB = ${lr(`limb`)}, R_MOUTH = ${lr(`mouth`)}, R_EYE = ${lr(`eye`)}, R_HARD = ${lr(`hard`)}, R_SOFT = ${lr(`soft`)};
bool inside(vec4 r) { return all(greaterThanEqual(vUv, r.xy)) && all(lessThan(vUv, r.xy + r.zw)); }
vec2 local(vec4 r) { return clamp((vUv - r.xy - 0.006) / (r.zw - 0.012), 0.0, 1.0); }
`,dr=`
void main() {
  Skin k;
  vec2 l;
  vec2 metric; // body lengths per unit of atlas u and v
  if (inside(R_BODY)) { l = local(R_BODY); k = body(l.x, l.y); metric = vec2(1.0, girthAt(l.x)) / (R_BODY.zw - 0.012); }
  else if (inside(R_FIN)) { l = local(R_FIN); k = fin(l.x, l.y); metric = vec2(0.14) / (R_FIN.zw - 0.012); }
  else if (inside(R_LIMB)) { l = local(R_LIMB); k = limb(l.x, l.y); metric = vec2(0.2, 0.1) / (R_LIMB.zw - 0.012); }
  else if (inside(R_MOUTH)) { l = local(R_MOUTH); k = mouth(l.x, l.y); metric = vec2(0.15) / (R_MOUTH.zw - 0.012); }
  else if (inside(R_EYE)) { l = local(R_EYE); k = eye(l); metric = vec2(0.05) / (R_EYE.zw - 0.012); }
  else if (inside(R_HARD)) { l = local(R_HARD); k = hard(l.x, l.y); metric = vec2(0.05) / (R_HARD.zw - 0.012); }
  else { l = local(R_SOFT); k = soft(l.x, l.y); metric = vec2(0.12) / (R_SOFT.zw - 0.012); }

  if (uOutput == 0) { gl_FragColor = vec4(k.h, k.silver, 0.0, 1.0); return; }

  float h = texture2D(tRelief, vUv).r;
  float mean = 0.0;
  for (int i = 0; i < 8; i++) {
    float a = float(i) * 0.7854;
    mean += texture2D(tRelief, vUv + vec2(cos(a), sin(a)) * uTexel * (i % 2 == 0 ? 3.0 : 7.0)).r;
  }
  float cavity = clamp(1.0 - max(mean * 0.125 - h, 0.0) * 330.0, 0.0, 1.0);
  if (uOutput == 1) {
    gl_FragColor = vec4(sqrt(clamp(k.col * mix(0.6, 1.0, cavity), 0.0, 1.0)), clamp(k.thin, 0.0, 1.0));
    return;
  }
  vec2 e = uTexel;
  float dx = texture2D(tRelief, vUv + vec2(e.x, 0.0)).r - texture2D(tRelief, vUv - vec2(e.x, 0.0)).r;
  float dy = texture2D(tRelief, vUv + vec2(0.0, e.y)).r - texture2D(tRelief, vUv - vec2(0.0, e.y)).r;
  vec2 g = -vec2(dx, dy) / (2.0 * e * metric);
  vec3 n = normalize(vec3(g, 1.0));
  gl_FragColor = vec4(n.xy * 0.5 + 0.5, clamp(k.rough - 0.35 * k.silver, 0.03, 1.0), clamp(k.ao * mix(0.45, 1.0, cavity), 0.0, 1.0));
}`,ei=null;function ti(e,t,n,r){ei??=ut(ur+dr,{tRelief:{value:null},uTexel:{value:new tn},uOutput:{value:0},uGirth:{value:[]},uBack:{value:null},uFlank:{value:null},uBelly:{value:null},uAccent:{value:null},uFinColor:{value:null},uFinEdge:{value:null},uLimbColor:{value:null},uIris:{value:null},uHard:{value:null},uMouth:{value:null},uSoftColor:{value:null},uBands:{value:new A},uScale:{value:new A},uGills:{value:new A},uOper:{value:new A},uMix:{value:new A},uSurf:{value:new A},uFin:{value:new A},uEye:{value:new A},uSeed:{value:0},uQuilt:{value:new k},uPores:{value:new tn},uSutures:{value:[]},uSutureCount:{value:0},uRings:{value:[]},uRingCount:{value:0}});let i=ei.uniforms,a=(e,t,n,r,a)=>i[e].value.set(t,n,r,a);i.uGirth.value=n,i.uBack.value=t.back,i.uFlank.value=t.flank,i.uBelly.value=t.belly,i.uAccent.value=t.accent,i.uFinColor.value=t.finColor,i.uFinEdge.value=t.finEdge,i.uLimbColor.value=t.limbColor,i.uIris.value=t.iris,i.uHard.value=t.hard,i.uMouth.value=t.mouth,i.uSoftColor.value=t.softColor,a(`uBands`,t.bands[0],t.bands[1],t.pattern,t.patternScale),a(`uScale`,t.scale,t.scaleKind,t.relief,t.tubercle),a(`uGills`,...t.gills),a(`uOper`,...t.operculum),a(`uMix`,t.patternAmount,t.plateEnd,t.ringRelief,t.myomeres),a(`uSurf`,t.rough[0],t.rough[1],t.thin,t.silver),a(`uFin`,t.finRays,t.finThin,t.limbJoints,t.limbThin),a(`uEye`,t.pupil,t.compound,t.chitin,t.lateralLine),i.uSeed.value=t.seed,i.uQuilt.value.set(...t.quilt),i.uPores.value.set(...t.pores),i.uSutures.value=Array.from({length:sr},(e,n)=>t.sutures[n]??new A),i.uSutureCount.value=Math.min(sr,t.sutures.length),i.uRings.value=Array.from({length:cr},(e,n)=>t.rings[n]??9),i.uRingCount.value=Math.min(cr,t.rings.length),i.uTexel.value.set(1/r,1/r);let o=new st(r,r,{type:tt,format:ne,minFilter:te,magFilter:te,depthBuffer:!1}),s=()=>{let e=new st(r,r,{type:nt,format:ne,depthBuffer:!1,generateMipmaps:!0,minFilter:an,magFilter:re});return e.texture.anisotropy=4,e},c=s(),l=s(),u=new A;e.getViewport(u);let d=e.getRenderTarget();return i.tRelief.value=null,i.uOutput.value=0,at(e,ei,o),i.tRelief.value=o.texture,i.uOutput.value=1,at(e,ei,c),i.uOutput.value=2,at(e,ei,l),e.setRenderTarget(d),o.dispose(),{color:c.texture,detail:l.texture,dispose(){c.dispose(),l.dispose()}}}var ni=()=>({wave:[.95,.012,.085,1.9],vertical:0,flap:[.35,.5,0,0],leg:[.5,.35,.5],grab:[.9,.9],ripple:[.006,3],sway:[.5,.6]}),ri=()=>({pos:new k,quat:new se,size:1,phase:0,amp:1,yaw:0,pitch:0,jaw:0,grab:0,legPhase:0,legAmp:0,tuck:0,tint:new D(1,1,1)}),ii=`
attribute vec4 aBody;  // s, kind, phase, t
attribute vec3 aPiv, aAxis, aKnee;
attribute vec4 iAnim;  // phase, amplitude, yaw, pitch
attribute vec4 iAct;   // jaw, grab, leg phase, leg amplitude
attribute vec4 iTint;  // colour, limbs drawn in
uniform vec4 uWave, uFlap;
uniform float uVertical;
uniform vec3 uLeg;
uniform vec2 uGrab, uRipple, uSway;
varying vec2 vSkin;
varying vec3 vTint;

vec3 turn(vec3 v, vec3 k, float a) {
  float c = cos(a), s = sin(a);
  return v * c + cross(k, v) * s + k * dot(k, v) * (1.0 - c);
}
void joint(inout vec3 p, inout vec3 n, vec3 pivot, vec3 axis, float a) {
  p = pivot + turn(p - pivot, axis, a);
  n = turn(n, axis, a);
}
void animate(inout vec3 p, inout vec3 n) {
  float s = aBody.x, kind = aBody.y, lag = aBody.z, t = aBody.w;
  float side = aPiv.z < 0.0 ? -1.0 : 1.0;
  if (kind > 0.5 && kind < 1.5) {
    joint(p, n, aPiv, vec3(0.0, 0.0, 1.0), -iAct.x * t);
  } else if (kind < 2.5 && kind > 1.5) {
    p += aAxis * sin(s * uRipple.y * 6.2832 * 2.0 - iAnim.x * 1.3 + lag) * uRipple.x * t * t * (0.4 + iAnim.y);
  } else if (kind > 2.5 && kind < 3.5) {
    float a = uFlap.x * (0.25 + 0.75 * min(iAnim.y, 1.4)) * sin(iAnim.x * uFlap.y - lag) + uFlap.z;
    // The far part of the fin trails behind the root.
    joint(p, n, aPiv, normalize(aAxis), side * a * (0.55 + 0.45 * t));
    p -= n * uFlap.w * t * t * cos(iAnim.x * uFlap.y - lag);
  } else if (kind > 3.5 && kind < 4.5) {
    float ph = iAct.z - lag;
    float lift = max(0.0, cos(ph)) * iAct.w;
    float w = smoothstep(0.0, 0.05, t);
    float beyond = smoothstep(0.42, 0.56, t);
    joint(p, n, aKnee, normalize(aAxis), side * uLeg.z * lift * beyond);
    joint(p, n, aPiv, vec3(0.0, 1.0, 0.0), -side * uLeg.x * sin(ph) * iAct.w * w);
    joint(p, n, aPiv, vec3(1.0, 0.0, 0.0), -side * uLeg.y * lift * w);
  } else if (kind > 4.5 && kind < 5.5) {
    vec3 ax = normalize(aAxis);
    float beyond = smoothstep(0.35, 0.65, t);
    joint(p, n, aKnee, ax, iAct.y * uGrab.y * beyond);
    joint(p, n, aPiv, ax, iAct.y * uGrab.x * smoothstep(0.0, 0.1, t));
  } else if (kind > 6.5) {
    // Bell: quick squeeze, slow recovery. The axis is y; t is 0 at the crown, 1 at the margin, above 1 below it.
    float c = fract(iAnim.x / 6.2831853 - lag * 0.1);
    float squeeze = (smoothstep(0.0, 0.28, c) - smoothstep(0.28, 1.0, c)) * iAnim.y;
    float m = min(t, 1.0);
    float r = length(p.xz);
    p.xz *= 1.0 - 0.34 * squeeze * m * m;
    p.y -= 0.12 * squeeze * m * r;
    if (t > 1.0) {
      float d = t - 1.0;
      float w = uTime * 1.3 + lag * 6.0;
      p.x += 0.1 * d * d * sin(w - d * 3.0) + 0.05 * d * sin(w * 0.6 + d * 7.0);
      p.z += 0.1 * d * d * cos(w * 0.8 - d * 2.6) + 0.05 * d * cos(w * 0.7 + d * 6.0);
    }
  } else if (kind > 5.5) {
    float w = uTime * 1.7 + lag;
    float a = uSway.x * t * (sin(w - t * uSway.y * 6.2832) + 0.5 * sin(w * 0.63 + 1.7 - t * uSway.y * 3.0));
    joint(p, n, aPiv, normalize(aAxis), a);
    joint(p, n, aPiv, normalize(cross(aAxis, p - aPiv) + 1e-5), 0.0);
  }
  if (kind > 3.5 && kind < 6.5) p = mix(p, aPiv, iTint.w * 0.88);

  // Spine: a constant-curvature arc for steering plus a travelling wave for thrust.
  float l = 0.4 - s;
  float env = mix(uWave.y, uWave.z, pow(clamp(s, 0.0, 1.3), uWave.w)) * iAnim.y;
  float k = uWave.x * 6.2831853;
  float w = env * sin(k * s - iAnim.x);
  float dw = -env * k * cos(k * s - iAnim.x);
  vec3 off = vec3(p.x - (0.5 - s), p.y + uVertical * w, p.z + (1.0 - uVertical) * w);
  float th = atan(dw), ct = cos(th), st = sin(th);
  // The wave tilts each slice about its own axis, then the arc carries the slice along: exact, so that a body can roll up.
  vec3 F = vec3(ct, st * uVertical, st * (1.0 - uVertical));
  vec3 U = vec3(-st * uVertical, mix(1.0, ct, uVertical), 0.0);
  vec3 R = vec3(-st * (1.0 - uVertical), 0.0, mix(ct, 1.0, uVertical));
  vec2 bend = iAnim.wz;  // curvature upwards and to the right
  float K = length(bend), a = K * l;
  vec2 to = K > 1e-3 ? bend / K : vec2(1.0, 0.0);
  vec2 arc = K > 1e-3 ? vec2(sin(a), 1.0 - cos(a)) / K : vec2(l, 0.5 * K * l * l);
  vec3 ax = vec3(0.0, -to.y, to.x);
  p = vec3(0.1 + arc.x, arc.y * to) + turn(F * off.x + U * off.y + R * off.z, ax, a);
  n = turn(F * n.x + U * n.y + R * n.z, ax, a);
}`,ai=class i{model;capacity;mesh;maps;borrowed;anim;act;tint;material;depth;geometry;inner=null;m=new ae;scale=new k;constructor(a,o,s,c,l=1024){this.model=o,this.capacity=s;let u=o.clear??0,{motion:d,skin:f}=o;this.borrowed=typeof l!=`number`,this.maps=typeof l==`number`?ti(a.renderer,f,o.girth,l):l.maps;let p=this.geometry=o.geometry,g=e=>new E(new Float32Array(s*e),e).setUsage(b);p.setAttribute(`iAnim`,this.anim=g(4)),p.setAttribute(`iAct`,this.act=g(4)),p.setAttribute(`iTint`,this.tint=g(4));let _=e(c,{uniforms:{tSkinC:{value:this.maps.color},tSkinN:{value:this.maps.detail},uWave:{value:new A(...d.wave)},uVertical:{value:d.vertical},uFlap:{value:new A(...d.flap)},uLeg:{value:new k(...d.leg)},uGrab:{value:new tn(...d.grab)},uRipple:{value:new tn(...d.ripple)},uSway:{value:new tn(...d.sway)},uSilver:{value:f.silver}},vertexPars:ii,vertexLocal:`vSkin = uv; vTint = iTint.rgb; animate(transformed, objectNormal);`,vertexWorld:r,fragmentPars:`varying vec2 vSkin; varying vec3 vTint; uniform sampler2D tSkinC, tSkinN; uniform float uSilver; vec4 kCol, kDet;
${h.replace(`mat3(t * inv, b * inv, n)`,`mat3(normalize(t + 1e-12), normalize(b + 1e-12), n)`)}`,albedo:`kCol = texture2D(tSkinC, vSkin); kDet = texture2D(tSkinN, vSkin); diffuseColor.rgb = kCol.rgb * kCol.rgb * vTint;`,surface:`roughnessFactor = kDet.b;
        metalnessFactor = vSkin.y < 0.5 ? uSilver * smoothstep(0.12, 0.26, vSkin.y) * (0.6 + 0.8 * kCol.g) : 0.0;`,normal:`vec2 kxy = kDet.xy * 2.0 - 1.0;
        normal = normalize(frame(normal, -vViewPosition, vSkin) * vec3(kxy, sqrt(max(0.04, 1.0 - dot(kxy, kxy)))));`,material:`material.specularColor = mix(material.specularColor, vec3(0.06), smoothstep(0.2, 0.06, roughnessFactor)); material.specularColorBlended = mix(material.specularColor, diffuseColor.rgb, metalnessFactor);`,occlusion:`kDet.a`,final:n(`kCol.a`,`diffuseColor.rgb * vec3(1.15, 1.0, 0.85)`,2.2)+(u>0?`
        // Glassy tissue: look through it at the scene behind, bent by the surface.
        vec2 suv = gl_FragCoord.xy / uResolution;
        vec3 behind = textureLod(tBackdrop, clamp(suv - normal.xy * 0.03 * vec2(uResolution.y / uResolution.x, 1.0), 0.002, 0.998), 0.6).rgb;
        float face = clamp(abs(dot(normal, normalize(vViewPosition))), 0.0, 1.0);
        float see = uClear * mix(mix(0.12, 0.6, uClear * uClear), 1.0, face * face) * smoothstep(0.15, 0.8, kCol.a);
        outgoingLight = mix(outgoingLight * 0.6, behind * mix(vec3(1.0), diffuseColor.rgb + 0.5, 0.45) + outgoingLight * 0.13, see);`:``)});u>0&&(Object.assign(_.uniforms,{tBackdrop:a.backdrop,uResolution:a.resolution,uClear:{value:u}}),_.fragmentPars+=`
uniform sampler2D tBackdrop; uniform vec2 uResolution; uniform float uClear;`),this.material=m(new x({side:2,roughness:1,metalness:0}),_),this.material.shadowSide=1,this.depth=t(_),this.mesh=new C(p,this.material,s),this.mesh.instanceMatrix.setUsage(b),this.mesh.customDepthMaterial=this.depth,this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.count=0,this.mesh.layers.set(u>0?ct.translucent:ct.opaque),o.core&&u>0&&(this.inner=new i(a,{geometry:o.core,skin:f,girth:o.girth,motion:d},s,c,this),this.mesh.add(this.inner.mesh))}begin(){this.mesh.count=0,this.inner?.begin()}add(e){let t=this.mesh.count;t>=this.capacity||(this.mesh.count=t+1,this.m.compose(e.pos,e.quat,this.scale.setScalar(e.size)),this.mesh.setMatrixAt(t,this.m),this.anim.setXYZW(t,e.phase,e.amp,e.yaw,e.pitch),this.act.setXYZW(t,e.jaw,e.grab,e.legPhase,e.legAmp),this.tint.setXYZW(t,e.tint.r,e.tint.g,e.tint.b,e.tuck),this.inner?.add(e))}end(){this.mesh.visible=this.mesh.count>0,this.mesh.instanceMatrix.needsUpdate=!0,this.anim.needsUpdate=this.act.needsUpdate=this.tint.needsUpdate=!0,this.inner?.end()}dispose(){this.inner?.dispose(),this.borrowed||this.maps.dispose(),this.geometry.dispose(),this.material.dispose(),this.depth.dispose(),this.mesh.dispose()}},U=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},oi=class{f;end;constructor(e){this.f=ir(e),this.end=e[e.length-1][0]}at(e){let[t,n,r,i,a]=this.f(e);return{axis:t,top:n,bottom:r,width:i,square:a}}point(e,t,n,r=R()){let i=this.at(e),a=t*Math.PI,o=2/i.square,s=Math.cos(a),c=Math.sin(a),l=Math.sign(s)*Math.abs(s)**o*(s>0?i.top:i.bottom);return r.set(z(e),i.axis+l,n*Math.abs(c)**o*i.width)}normal(e,t,n){let r=.002,i=this.point(Math.min(this.end,e+r),t,n).sub(this.point(Math.max(0,e-r),t,n)),a=this.point(e,Math.min(1,t+r*4),n).sub(this.point(e,Math.max(0,t-r*4),n));return i.cross(a).multiplyScalar(n).normalize()}girth(){return Array.from({length:32},(e,t)=>{let n=t/31*this.end,r=0,i=this.point(n,0,1),a=R();for(let e=1;e<=24;e++)this.point(n,e/24,1,a),r+=i.distanceTo(a),i.copy(a);return Math.max(r,.004)})}},si={rings:110,segs:22},ci={rings:34,segs:9};function li(e,t){let n=new B,r=new oi(e),i=(e,t,i,a,o)=>n.surface({nu:60,nv:10,rect:e,rig:{s:0}},(e,n)=>{let s=t+(i-t)*e,c=r.at(s),l=n*Math.PI*2,u=Math.min(o(c,e),.66*c.width)*Math.sin(Math.PI*Math.min(1,Math.max(0,e*.96+.02)))**.35;return{p:R(z(s),a(c,s)+Math.cos(l)*u,Math.sin(l)*u),s,t:0}});if(i(L.hard,.03,r.end*.97,e=>e.axis+.36*e.top,e=>.1*(e.top+e.bottom)),i(L.soft,.1,.76,(e,t)=>e.axis-.28*e.bottom+.004*Math.sin(t*40),(e,t)=>(.15+.05*Math.sin(t*23)+.08*Math.exp(-(((t-.25)/.12)**2)))*(e.top+e.bottom)),t){let e=r.at(.2);n.ball(R(z(.2),e.axis-.68*e.bottom,0),R(1,0,0),Math.min(.24*e.bottom,.5*e.width),{s:.2},L.mouth,1,8,12,.9)}return n.build()}function ui(e,t=si){let n=new B,r=new oi(e.profile),i=r.end,[a,o,,s]=e.mouth,c=r.point(a,.5,1).setZ(0),l={s:0,kind:I.jaw,pivot:c},u=t=>e.jawless?0:1-U(a-.012,a+.045,t),d=e=>(.42*e+.58*e*e)*i,f=(c,f,p,m,h)=>{let g=Math.max(3,Math.round(t.rings*((m-p)/i)**.7)),_=p===0&&m===i?d:e=>p+(m-p)*e;n.surface({nu:g,nv:t.segs,rect:L.body,rig:h?l:{s:0},flip:c>0,uv:(e,t)=>[_(e)/i,f?.5+t*.5:t*.5]},(t,n)=>{let i=_(t),l=f?.5+n*.5:n*.5,d=r.point(i,l,c);if(!e.jawless&&i<a){let e=Math.abs(l-.5),t=Math.exp(-((e/.05)**2))*U(o,o+.02,i)*U(a,a-.03,i);d.z+=c*s*t}return{p:d,s:i,t:h?u(i):0}})};n.group(()=>{for(let t of[1,-1])f(t,!1,0,i,!1),e.jawless?f(t,!0,0,i,!1):(o>0&&f(t,!0,0,o,!1),f(t,!0,o,i,!0))}),e.jawless||di(n,r,e,l,u),e.teeth>0&&ta(n,r,e,l),e.blades>0&&na(n,r,e,l);let[p,m,h,g]=e.eye;if(h>0)for(let e of[1,-1]){let t=r.normal(p,m,e),i=r.point(p,m,e).addScaledVector(t,h*(g-.75)),a=t.clone().add(R(.12,.05,0)).normalize();n.ball(i,a,h,{s:p},L.eye,1,14,24,.62)}for(let i of e.median)ra(n,r,i,t);for(let i of[1,-1])e.paired.forEach((e,a)=>aa(n,r,e,i,a,t)),e.limbs.forEach((e,t)=>sa(n,r,e,i,t)),e.arms>0&&ca(n,r,e.arms,i);oa(n,r,e,t);let[_,v]=e.barbels;for(let e of[1,-1])for(let t=0;t<v;t++){let i=.012+t*.012,a=r.point(i,.38+t*.1,e),o=R(.75-t*.15,.25-t*.3,e*.6).normalize();n.tube({path:e=>a.clone().addScaledVector(o,e*_).add(R(-.25*_*e*e,.12*_*e*e,0)),radius:e=>{let t=_*.055*(1-.8*e);return[t,t]},side:R(0,1,0),nu:10,nv:6,rect:L.soft,rig:{s:i,kind:I.soft,pivot:a,axis:R(0,1,0),phase:t*1.3+e}})}return{geometry:n.build(),skin:e.skin,girth:r.girth(),motion:e.motion}}function di(e,t,n,r,i){let[a,o]=n.mouth,s=a+.06;for(let n of[!1,!0])e.surface({nu:16,nv:12,rect:L.mouth,rig:n?r:{s:0},flip:n},(e,r)=>{let c=o+(s-o)*e,l=t.at(c),u=r*2-1,d=U(a-.02,s,c),f=l.width*.93*(1-.55*d),p=Math.sqrt(Math.max(0,1-u*u)),m=(n?-l.bottom*.62:l.top*.42)*p*(1-.85*d);return{p:R(z(c),l.axis+m,u*f),s:c,t:i(c)}});o>0&&e.surface({nu:3,nv:14,rect:{...L.body,u:.02,w:.05},rig:r},(e,n)=>{let r=n*Math.PI,i=t.at(o);return{p:R(z(o)-.001,i.axis-Math.sin(r)*i.bottom*(1-e),Math.cos(r)*i.width*(1-e)),s:o,t:1}})}function ea(e,t,n){let r=e.at(t);return R(z(t),r.axis,n*r.width*.9)}function ta(e,t,n,r){let[i,a]=n.mouth;for(let o of[1,-1])for(let s of[!1,!0])for(let c=0;c<n.teeth;c++){let l=(c+(s?.55:.2))/n.teeth,u=a+.004+(i-a)*.82*l,d=ea(t,u,o),f=n.toothSize*(.62+.5*Math.abs(Math.sin(c*2.7+ +!!s)))*(1-.45*l),p=R(-.18,s?1:-1,-o*.16);d.y+=s?-f*.1:f*.1,e.spike(d,d.clone().addScaledVector(p,f),f*.2,s?{...r,s:u}:{s:u},L.hard,{curve:R(f*.08,0,0),segs:3,sides:5})}}function na(e,t,n,r){let[i,a]=n.mouth,o=n.blades;for(let n of[1,-1])for(let s of[!1,!0]){let c=a+.002,l=a+(i-a)*.8;e.surface({nu:18,nv:6,rect:L.hard,rig:s?r:{s:0},uv:(e,t)=>[.25+.7*Math.abs(t*2-1)*0+.6*(1-Math.abs(t*2-1)),e]},(e,r)=>{let i=c+(l-c)*e,a=ea(t,i,n),u=o*(+Math.exp(-(((e-.1)/.1)**2))+.42*U(.22,.4,e)*(1-.7*U(.75,1,e))),d=1-Math.abs(r*2-1);return a.y+=(s?1:-1)*(u*d-o*.18),a.z+=(r-.5)*.012-n*(.004+.012*(1-e)),{p:a,s:i,t:1}})}}function ra(e,t,n,r){let i=n.ventral?-1:1,a=n.to-n.from,o=Math.max(8,Math.round(r.segs*1.1)),s=Math.max(6,Math.round(r.segs*.7)),c=(n.from+n.to)/2,l=(e,r)=>{let o=n.from+a*e,s=t.at(Math.min(o,t.end)),l=R(z(o),s.axis+i*(n.ventral?s.bottom:s.top)*.93,0),u=t.at(c),d=2*e-1,f=R(z(c)-n.sweep*n.height-(e-.5)*a*n.tip,u.axis+i*((n.ventral?u.bottom:u.top)+n.height*(1-n.round*.35*d*d)),0),p=l.lerp(f,r);return p.x-=n.round*.18*a*Math.sin(r*Math.PI)*d,p},u=a*.09;e.group(()=>{for(let t of[1,-1])e.surface({nu:o,nv:s,rect:L.fin,rig:{s:c,kind:I.fin,axis:R(0,0,1)},flip:t<0},(e,n)=>{let r=l(e,n);return r.z=t*u*.5*(1-n)**.8*Math.sin(Math.PI*e)**.6*(1.25-.5*e),{p:r,s:.5-r.x,t:n}})}),n.spine>0&&e.tube({path:e=>l(0,e*1.04).add(R(n.spine*.3,0,0)),radius:e=>{let t=n.spine*(1-.82*e);return[t,t*.6]},side:R(1,0,0),nu:14,nv:8,rect:L.hard,rig:{s:n.from},weight:()=>0,uv:(e,t)=>[.15+e*.6,t]})}function ia(e,t,n,r,i,a,o={}){let s=o.thick??0,c=c=>e.surface({nu:t,nv:n,rect:L.fin,rig:r,flip:c<0,uv:(e,t)=>[t,e]},(e,t)=>{let n=i(t).lerp(a(t),e);s>0&&n.addScaledVector(o.normal,c*s*.5*(1-e)**.8*Math.sin(Math.PI*Math.min(1,t*.9+.1*t))**.6*(1.25-.5*t));let r={p:n,t:(o.t0??0)+(1-(o.t0??0))*e};return o.follow&&(r.s=.5-n.x),r});s>0?e.group(()=>{c(1),c(-1)}):c(1)}function aa(e,t,n,r,i,a,o=i*1.1){let s=t.point(n.s,n.q,r),c=n.droop*(Math.PI/2),l=R(-.12,-Math.sin(c),r*Math.cos(c)).normalize(),u=R(1,0,0).applyAxisAngle(l,r*n.twist).normalize(),d=l.clone().cross(u).normalize(),f={s:n.s,kind:I.flap,pivot:s.clone().addScaledVector(l,-.01),axis:u,phase:o},p=(e,t)=>s.clone().addScaledVector(u,-e).addScaledVector(l,t),m=Math.max(8,Math.round(a.segs*.9)),h=Math.max(10,Math.round(a.segs*1.2)),g=n.sweep*n.span,_=e=>{let t=Math.sin(e*Math.PI)**.75,r=2.4+9*(1-n.round),i=n.chord*(1-t+n.tip*t)*Math.sqrt(Math.max(0,1-t**r));return p(g*t**1.25+Math.sign(e-.5)*.5*i,n.span*t)},v=n.chord*.1*(n.lobe>0?.35:1);if(n.lobe>0){let t=n.lobe*n.span,r=n.lobeRadius,i=e=>p(g*n.lobe*e*e,-.012+(t+.012)*e);e.tube({path:i,radius:e=>{let t=(1-.72*e**1.5)*(.75+.35*Math.sin(Math.min(1,e*1.6)*Math.PI*.5));return[r*1.25*t*(1-.6*U(.86,1,e)),r*.6*t*(1-.75*U(.86,1,e))]},side:u,nu:18,nv:16,rect:L.limb,rig:f,weight:e=>e*n.lobe}),ia(e,m,h,f,e=>{let t=1-Math.abs(2*e-1),n=.3+.68*U(0,1,t),a=i(n),o=1-.72*n**1.5;return a.addScaledVector(u,Math.sign(.5-e)*r*.85*o*(1-U(.75,1,t)))},_,{t0:.3,normal:d,thick:v})}else ia(e,m,h,f,e=>p((e-.5)*n.chord,-.012),_,{normal:d,thick:v});if(n.spine>0){let t=p(-n.chord*.5,-.006),r=_(.42).addScaledVector(l,n.span*.05);e.spike(t,r,n.spine,f,L.hard,{segs:12,sides:8,flat:.7,curve:u.clone().multiplyScalar(n.span*.06),weight:.6})}}function oa(e,t,n,r){let{root:i,upper:a,fork:o,lower:s,round:c}=n.tail,l=t.at(t.end),u=R(z(t.end),l.axis,0),d=u.clone().add(R(-a[0],a[1],0)),f=u.clone().add(R(-o[0],o[1],0)),p=u.clone().add(R(-s[0],s[1],0)),m=e=>{let n=Math.abs(2*e-1),r=i+(t.end-i)*(1-n**1.3),a=t.at(r);return R(z(r)+.002,a.axis+(e<.5?-a.bottom:a.top)*.7*Math.min(1,n*4),0)};ia(e,Math.max(8,Math.round(r.segs*.9)),Math.max(24,r.segs*3),{s:1,kind:I.fin,axis:R(0,0,1)},m,e=>{let t=m(0),n=m(1),r=(e,t,n,r)=>e.clone().lerp(t,n).addScaledVector(r,4*n*(1-n)),i=.24;return e<i?r(t,p,e/i,R(0,-.012*c,0)):e<.5?r(p,f,(e-i)/.26,R(-.05*c,-.01*c,0)):e<.76?r(f,d,(e-.5)/.26,R(-.05*c,.01*c,0)):r(d,n,(e-.76)/i,R(0,.012*c,0))},{follow:!0,normal:R(0,0,1),thick:.012})}function sa(e,t,n,r,i){let a=t.point(n.s,n.q,r),o={s:n.s,kind:I.leg,pivot:a.clone(),phase:(i%2?Math.PI:0)+(r>0?0:Math.PI)},s=R(-n.sweep,-n.droop*.35,r).normalize(),c=a.clone().addScaledVector(s,n.upper),l=R(-n.sweep*.4+.1,-.55-n.droop,r*.42).normalize(),u=c.clone().addScaledVector(l,n.lower),d=R(1,0,0),f={...o,knee:c,axis:d},p=n.radius,m=a.clone().addScaledVector(s,-.03),h=new nn([m,a.clone().addScaledVector(s,n.upper*.45),c,c.clone().lerp(u,.55),u,u.clone().add(R(.02,-.002,r*n.hand*.45))],!1,`centripetal`);e.tube({path:e=>h.getPoint(e),radius:e=>{let t=1.35-U(0,.35,e)*.55+.16*Math.exp(-(((e-.42)/.09)**2))-.42*U(.45,.82,e)+.12*U(.82,.95,e),n=1-.45*U(.7,.95,e),r=1-.85*U(.95,1,e);return[p*t*r*(1+.5*U(.72,.92,e)),p*t*n*r]},side:R(1,0,0),nu:34,nv:16,rect:L.limb,rig:f,weight:e=>e*.92,square:2.3});let g=h.getPoint(.93);if(n.digits>0)for(let t=0;t<n.digits;t++){let i=n.digits===1?0:t/(n.digits-1)*2-1,a=R(-i*.95+.18,-.1,r*(1-.35*Math.abs(i))).normalize(),o=n.hand*(.95-.28*Math.abs(i+.15)),s=g.clone().add(R(-i*p*.95,-p*.12,0)),c=s.clone().addScaledVector(a,o);e.tube({path:e=>s.clone().lerp(c,e).add(R(0,.14*o*Math.sin(e*Math.PI)-.02*o*e,0)),radius:e=>{let t=p*.3*(1-.35*e)*(1+.12*Math.sin(e*19))*(1-.9*U(.9,1,e));return[t,t*.85]},side:R(0,1,0),nu:12,nv:8,rect:L.limb,rig:f,weight:e=>.92+.08*e})}if(n.rays>0){let t=e=>({t:.6+.38*Math.sin(e*Math.PI)**.6,w:Math.cos(e*Math.PI)});ia(e,12,26,f,e=>{let{t:n,w:r}=t(e);return h.getPoint(n).add(R(r*p*.75,0,0))},e=>{let{t:r,w:i}=t(e),a=h.getTangent(Math.min(.97,r)),o=Math.sin(e*Math.PI),s=n.hand*n.rays*(.45+1*o)*(i<0?1.15:.8),c=R(i*(1.1-.5*o),0,0).addScaledVector(a,.35+.9*o).add(R(-.25*o,0,0)).normalize();return h.getPoint(r).add(R(i*p*.75,0,0)).addScaledVector(c,s)},{t0:.9,normal:R(0,1,0),thick:p*.25})}}function ca(e,t,n,r){let i=t.point(.23,.66,r),a=i.clone().add(R(-n*.42,-n*.1,r*n*.4)),o=a.clone().add(R(-n*.52,-n*.05,r*n*.02)),s={s:.23,kind:I.flap,pivot:i,axis:R(1,0,0),phase:0},c=e=>e<.5?i.clone().lerp(a,e*2):a.clone().lerp(o,(e-.5)*2);e.tube({path:c,side:R(0,1,0),nu:24,nv:10,rect:L.limb,rig:s,square:2.6,radius:e=>{let t=n*.075*(1-.75*e)*(1+.25*Math.exp(-(((e-.5)/.03)**2)))+5e-4;return[t*.6,t*1.2]}});for(let t=0;t<9;t++){let n=.12+t*.095,i=c(n);e.spike(i,i.clone().add(R(-.004,-.002,r*.012)),.0022,s,L.hard,{segs:2,sides:4,weight:n})}}var W=e=>({from:.4,to:.55,ventral:!1,height:.09,sweep:.6,tip:.4,round:.4,spine:0,...e}),G=e=>({s:.27,q:.7,chord:.07,span:.14,sweep:.6,tip:.4,round:.4,droop:.35,lobe:0,lobeRadius:.02,spine:0,twist:.25,...e}),la=e=>({s:.3,q:.68,upper:.07,lower:.06,hand:.05,radius:.02,digits:0,rays:1,droop:.4,sweep:.2,...e}),ua=()=>({profile:[[0,0,.004,.004,.004,2],[.02,.002,.022,.02,.018,2],[.1,.004,.055,.048,.042,2.1],[.22,.004,.08,.075,.058,2.1],[.4,.004,.088,.085,.056,2],[.6,.004,.062,.06,.038,2],[.8,.006,.034,.032,.018,2],[.92,.01,.026,.024,.009,2],[1,.012,.012,.012,.003,2]],mouth:[.1,0,.7,.002],jawless:!1,eye:[.085,.32,.016,.5],teeth:0,toothSize:.01,blades:0,median:[W({})],paired:[G({}),G({s:.52,q:.86,span:.08,chord:.05,droop:.6})],limbs:[],tail:{root:.86,upper:[.12,.12],fork:[.05,0],lower:[.12,-.12],round:.4},barbels:[0,0],arms:0,skin:or(),motion:ni()}),da=()=>({profile:[[0,0,.004,.004,.01,2.2],[.03,0,.03,.018,.06,2.2],[.14,0,.055,.03,.1,2.2],[.4,0,.055,.03,.1,2.2],[.75,0,.035,.022,.06,2.2],[1,0,.008,.008,.01,2.2]],segments:[.2,.95,13],step:.006,lobes:0,pleural:0,genal:0,horns:[],eyes:{s:.06,q:.3,radius:.018,stalk:0,count:1,flat:1},flaps:{from:0,to:0,count:0,span:0,overlap:1.6,droop:.1,lag:.55},legs:null,paddles:null,frontal:null,antennae:0,tail:{kind:`none`,length:0,width:0},cone:0,proboscis:0,skin:{...or(),scale:0,chitin:1,finRays:14,finThin:.7,compound:1,relief:1},motion:{...ni(),wave:[.6,.004,.012,1.4],vertical:1,flap:[.55,1.6,.06,.012],leg:[.42,.3,.5]}}),eo=e=>({from:.1,to:.3,count:4,length:.2,radius:.012,joints:6,tuck:.3,taper:[.8,1],...e});function to(e,t=si){let n=new B,r=new oi(e.profile),[i,a,o]=e.segments,s=Array.from({length:o+1},(e,t)=>i+(a-i)*t/o),c=[],l=t.rings>60?5:2,u=Math.max(6,Math.round(t.rings*.2));for(let e=0;e<u;e++)c.push(i*(e/u)**1.4);for(let e=0;e<o;e++){let[t,n]=[s[e],s[e+1]];for(let e=0;e<l;e++)c.push(t+(n-t)*(5e-4+e/l*.96));c.push(t+(n-t)*.995)}for(let e=0;e<=6;e++)c.push(a+(r.end-a)*(e/6));let d=s.slice(0,40),f=(t,n,s)=>{let c=r.at(t),l,u;if(e.lobes>0&&n<.5){let t=Math.sin(n*Math.PI),r=.38,i=+Math.sqrt(Math.max(0,1-(t/r)**2)),a=t>r*.9?Math.sin(Math.min(1,(t-r*.9)/(1-r*.9))*Math.PI*.86+.42)*.62:0,o=Math.cos(n*Math.PI);l=c.axis+c.top*(o*(1-e.lobes)+Math.max(i,a)*e.lobes),u=s*t*c.width}else{let e=r.point(t,n,s);l=e.y,u=e.z}if(t>=i&&t<a){let r=(t-i)/(a-i)*o,s=r-Math.floor(r),d=e.step*(s**1.6-.25)*(n<.62?1:.35),f=Math.hypot(l-c.axis,u)||1;l+=(l-c.axis)/f*d,u+=u/f*d}return R(z(t),l,u)},p=e=>{if(e<i)return i*.55+e*.45;if(e>=a)return e;let t=Math.min(o-1,Math.floor((e-i)/(a-i)*o+1e-6));return(s[t]+s[t+1])/2};n.group(()=>{for(let i of[1,-1])n.surface({nu:c.length-1,nv:t.segs*(e.lobes>0?2:1)+8,rect:L.body,rig:{s:0},flip:i>0,uv:(e,t)=>[c[Math.round(e*(c.length-1))]/r.end,t]},(e,t)=>{let n=c[Math.round(e*(c.length-1))];return{p:f(n,t,i),s:p(n)}})});let m=(e,t)=>f(e,.5,t);for(let a of[1,-1]){if(e.pleural>0)for(let t=0;t<o;t++){let r=s[t]+(s[t+1]-s[t])*.75,i=m(r,a).add(R(0,0,-a*.004)),c=e.pleural*(.75+.5*Math.sin(t/o*Math.PI));n.spike(i,i.clone().add(R(-c*.8,-c*.15,a*c*.6)),c*.16+.0015,{s:p(r)},L.hard,{flat:.5,segs:4,sides:6,curve:R(0,0,a*c*.12)})}if(e.genal>0){let t=m(i*.8,a).add(R(0,0,-a*.012));n.spike(t,t.clone().add(R(-e.genal,-.004,a*e.genal*.12)),.011,{s:i*.7},L.hard,{flat:.55,segs:10,sides:8,curve:R(0,0,a*e.genal*.09)})}for(let t of e.horns){let e=f(t.base[0],t.base[1],a);n.spike(e,e.clone().add(R(t.to[0],t.to[1],a*t.to[2])),t.radius,{s:t.base[0]},L.hard,{segs:16,sides:8,curve:R(t.curve[0],t.curve[1],a*t.curve[2])})}for(let i=0;i<e.flaps.count;i++){let o=e.flaps.count===1?0:i/(e.flaps.count-1),s=e.flaps.from+(e.flaps.to-e.flaps.from)*o,c=(e.flaps.to-e.flaps.from)/Math.max(1,e.flaps.count-1),l=.42+.58*Math.sin(Math.PI*Math.min(1,.16+o*.92))**.8;aa(n,r,G({s,q:.54,chord:c*e.flaps.overlap,span:e.flaps.span*l,sweep:.42,tip:.8,round:.75,droop:e.flaps.droop,twist:.22,lobe:0}),a,0,{rings:t.rings,segs:Math.max(9,t.segs*.6)},i*e.flaps.lag)}if(e.legs&&ro(n,r,e.legs,a,t),e.paddles&&io(n,r,e.paddles,a),e.frontal&&ao(n,r,e.frontal,a,t),e.antennae>0){let t=r.point(.018,.62,a).add(R(0,0,-a*.01)),i=e.antennae;n.tube({path:e=>t.clone().add(R(i*(.75*e-.35*e*e),i*.1*Math.sin(e*2.4),a*i*(.32*e+.42*e*e))),radius:e=>{let t=i*.012*(1-.85*e)*(1+.15*Math.sin(e*160));return[t,t]},side:R(0,1,0),nu:30,nv:6,rect:L.limb,rig:{s:.02,kind:I.soft,pivot:t,axis:R(0,1,0),phase:a}})}no(n,r,e,a)}if(e.tail.kind===`spine`){let t=R(z(r.end-.01),r.at(r.end).axis,0);n.spike(t,t.clone().add(R(-e.tail.length,e.tail.length*.06,0)),e.tail.width,{s:r.end},L.hard,{segs:14,sides:8,flat:.7})}else if(e.tail.kind===`plate`){let t=r.at(r.end-.01);ia(n,10,24,{s:r.end},e=>R(z(r.end-.012),t.axis,(e-.5)*2*t.width),n=>{let i=n*Math.PI;return R(z(r.end)-e.tail.length*Math.sin(i)**.7,t.axis,-Math.cos(i)*(t.width+(e.tail.width-t.width)*Math.sin(i)**.5))},{normal:R(0,1,0),thick:.012,t0:0})}else if(e.tail.kind===`fan`)for(let t of[1,-1])for(let i=0;i<3;i++){let a=r.end-.075+i*.03,o=r.point(a,.32,t),s=R(-.65,.45+i*.2,t*(.95-i*.28)).normalize(),c=R(1,.2,0).normalize(),l=s.clone().cross(c).normalize(),u=e.tail.length*(1-i*.12),d=e.tail.width;ia(n,8,18,{s:a,kind:I.flap,pivot:o,axis:c,phase:.4},e=>o.clone().addScaledVector(c,(.5-e)*d*.6),e=>{let t=Math.sin(e*Math.PI)**.7,n=d*(.6+.5*t)*Math.sqrt(Math.max(0,1-t**5));return o.clone().addScaledVector(s,u*t).addScaledVector(c,Math.sign(.5-e)*n*.5)},{normal:l,thick:d*.08})}if(e.cone>0&&oo(n,r,e.cone),e.proboscis>0){let t=e.proboscis,i=R(z(.01),r.at(.01).axis-.012,0),a=e=>i.clone().add(R(t*(Math.sin(e*1.9)*.62),-t*(.85*Math.sin(e*Math.PI*.75)-.35*e*e),0)),o={s:.01,kind:I.grasp,pivot:i,axis:R(0,0,1),knee:a(.5)};n.tube({path:a,radius:e=>{let n=t*.05*(1+.14*Math.sin(e*150))*(1-.3*e);return[n,n]},side:R(0,0,1),nu:90,nv:10,rect:L.limb,rig:o});for(let e of[1,-1]){let r=a(1);for(let i=0;i<4;i++){let a=r.clone().add(R(t*.05*i,t*.03*e*(1+i*.3),0));n.spike(a,a.clone().add(R(t*.035,-e*t*.035,0)),t*.008,o,L.hard,{segs:2,sides:5})}n.spike(r,r.clone().add(R(t*.22,t*.04*e,0)),t*.03,o,L.hard,{segs:5,sides:6,curve:R(0,t*.045*e,0)})}}let h={...e.skin,rings:d};return{geometry:n.build(),skin:h,girth:r.girth(),motion:e.motion}}function no(e,t,n,r){let i=n.eyes;for(let n=0;n<i.count;n++){let a=i.s+n*i.radius*1.6,o=i.q-n*.1,s=t.normal(a,o,r),c=t.point(a,o,r),l=c.clone().addScaledVector(s,i.stalk+i.radius*(i.stalk>0?.7:.15)).add(R(i.stalk*.35,i.stalk*.25,0)),u={s:a};i.stalk>0&&e.tube({path:e=>c.clone().lerp(l,e),radius:e=>{let t=i.radius*(.42+.2*e);return[t,t]},side:R(1,0,0),nu:6,nv:10,rect:L.limb,rig:u}),e.ball(l,s.clone().add(R(.4,.1,0)).normalize(),i.radius,u,L.eye,i.flat,14,22,i.stalk>0?1:.62)}}function ro(e,t,n,r,i){for(let a=0;a<n.count;a++){let o=n.count===1?0:a/(n.count-1),s=n.from+(n.to-n.from)*o,c=n.length*(n.taper[0]+(1-n.taper[0])*U(0,.35,o))*(1-(1-n.taper[1])*U(.5,1,o)),l=t.point(s,.74,r),u=(.42-o)*.8,d=l.clone().add(R(u*c*.3,c*(.2-.34*n.tuck),r*c*(.48-.2*n.tuck))),f=d.clone().add(R(u*c*.34,-c*.62,r*c*(.26-.18*n.tuck))),p=new nn([l,d,d.clone().lerp(f,.5).add(R(0,c*.04,r*c*.05)),f],!1,`centripetal`),m={s,kind:I.leg,pivot:l,knee:d,axis:R(1,0,0),phase:a*2.4+(r>0?0:Math.PI)};e.tube({path:e=>p.getPoint(e),radius:e=>{let t=e*n.joints,r=t-Math.floor(t),i=.82+.3*Math.sin(Math.min(1,r*1.05)*Math.PI)**.6,a=n.radius*(1-.78*e)*i*(1-.8*U(.96,1,e))+4e-4;return[a,a*1.15]},side:R(1,0,0),nu:i.rings>60?n.joints*6:n.joints*2,nv:i.rings>60?9:5,rect:L.limb,rig:m})}}function io(e,t,n,r){let i=t.point(n.s,n.q,r),a=n.span,o=i.clone().add(R(-a*.12,a*.02,r*a*.45)),s=o.clone().add(R(-a*.5,-a*.05,r*a*.32)),c=new nn([i,o,s],!1,`centripetal`),l={s:n.s,kind:I.leg,pivot:i,knee:o,axis:R(0,1,0),phase:r>0?0:Math.PI*0};e.tube({path:e=>c.getPoint(e),radius:e=>{let t=.02+.016*(1-e),r=n.chord*.5*U(.5,.82,e)*Math.sqrt(Math.max(0,1-Math.max(0,(e-.8)/.2)**2.6)),i=1+.16*Math.sin(e*5*Math.PI)**2,o=1-.98*U(.975,1,e);return[Math.max(a*t*i,r)*o+5e-4,a*.05*(1-.72*U(.4,.8,e))*i*o+4e-4]},side:R(1,0,-r*.6).normalize(),nu:44,nv:16,rect:L.limb,rig:l})}function ao(e,t,n,r,i){let a=t.point(n.s,n.q,r).add(R(-.01,.004,-r*.012)),o=n.length;if(n.kind===`comb`){let t=e=>a.clone().add(R(o*.62*Math.sin(e*2.25),o*(.1*Math.sin(e*3)-.6*(1-Math.cos(e*1.75))),r*o*(.1*Math.sin(e*2.6)))),s={s:n.s,kind:I.grasp,pivot:a,axis:R(0,0,-1),knee:t(.45)};e.tube({path:t,radius:e=>{let t=e*13,r=t-Math.floor(t),i=n.radius*(1-.72*e)*(.8+.28*Math.sin(Math.min(1,r*1.08)*Math.PI)**.5)*(1-.8*U(.96,1,e));return[i*.82,i*1.12]},side:R(0,0,1),nu:i.rings>60?78:26,nv:12,rect:L.limb,rig:s});for(let r=1;r<13;r++){let i=(r+.35)/13,a=t(i),o=t(Math.min(1,i+.01)).sub(a).normalize(),c=R(o.y,-o.x,0).multiplyScalar(1).normalize(),l=n.spineLength*(r%2?1:.62)*(1-.5*i);for(let t of[-1,1])e.spike(a.clone().addScaledVector(c,n.radius*.5*(1-.7*i)),a.clone().addScaledVector(c,l).addScaledVector(o,l*.35).add(R(0,0,t*l*.22)),l*.085,s,L.hard,{segs:4,sides:5,weight:i})}return}let s=n.kind===`pincer`?1:.7,c=a.clone().add(R(o*.4,o*.03,r*o*.26)),l=c.clone().add(R(o*.42*s,-o*.03,-r*o*.08)),u=new nn([a,c,l],!1,`centripetal`),d={s:n.s,kind:I.grasp,pivot:a,knee:c,axis:R(0,r,0)};e.tube({path:e=>u.getPoint(e),radius:e=>{let t=e*3,r=t-Math.floor(t),i=n.radius*(.85+.3*Math.sin(r*Math.PI)**.7)*(.7+.5*e);return[i,i*.8]},side:R(0,1,0),nu:30,nv:12,rect:L.limb,rig:d});let f=o*.42;for(let t of[1,-1]){let i=l.clone().add(R(-.004,0,t*n.radius*.35)),a=l.clone().add(R(f,0,-t*r*n.radius*.1+t*n.radius*.15)),o=n.radius*(t*r>0?.8:.62);e.tube({path:e=>i.clone().lerp(a,e).add(R(0,0,t*n.radius*1.5*Math.sin(e*Math.PI)**.8)),radius:e=>{let t=o*(1-e)**.55*(1-.1*e)+4e-4;return[t,t*.75]},side:R(0,1,0),nu:18,nv:10,rect:L.limb,rig:d,weight:()=>1});for(let r=1;r<n.spines;r++){let o=r/n.spines,s=i.clone().lerp(a,o).add(R(0,0,t*n.radius*1.5*Math.sin(o*Math.PI)**.8));e.spike(s,s.clone().add(R(.003,0,-t*n.spineLength*(r%3==0?1.5:.8))),n.spineLength*.24,d,L.hard,{segs:2,sides:5})}}}function oo(e,t,n){let r=.085,i=R(z(r),t.at(r).axis-t.at(r).bottom-.002,0);e.surface({nu:10,nv:64,rect:L.hard,rig:{s:r},uv:(e,t)=>[.3+e*.5,t]},(e,t)=>{let r=t*Math.PI*2,a=Math.abs(Math.cos(r*2))**14,o=1+.08*Math.sin(t*Math.PI*64)+.12*a,s=n*(1-.72*e)*o;return{p:i.clone().add(R(Math.cos(r)*s,-n*.3*Math.sin(e*Math.PI*.8)+n*.32*e*e,Math.sin(r)*s))}})}var so=[1,.62,.3],co=e=>t=>nr(so[t],()=>ui(e(),t?ci:si)),lo=(e,t,n)=>r=>{let i={...co(e)(r),clear:t};return r<2?{...i,core:nr(so[r],()=>li(e().profile,n))}:i},uo=e=>t=>nr(so[t],()=>to(e(),t?ci:si)),es=e=>t=>nr(so[t],e),ts=class{frustum=new _;m=new ae;ball=new lt;eye=new k;scale=1;range=130;look(e,t){e.updateMatrixWorld(),this.m.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this.frustum.setFromProjectionMatrix(this.m),this.eye.setFromMatrixPosition(e.matrixWorld),this.scale=t/(2*Math.tan(e.fov*Math.PI/360))}lod(e,t,n=t*.6+7){let r=e.distanceTo(this.eye);if(r-t>this.range||(this.ball.set(e,n),!this.frustum.intersectsSphere(this.ball)))return-1;let i=t*this.scale/Math.max(.1,r-t*.4);return i>230?0:i>62?1:2}},ns=class e{bodies=[];static async create(t,n,r,i,a,o=512,s=[0,1,2]){let c=new e;for(let e of s){let s=new ai(t,r(e),i,a,c.bodies[0]??o);c.bodies.push(s),n.add(s.mesh),await on()}return c}constructor(){}begin(){for(let e of this.bodies)e.begin()}add(e,t,n){let r=t.lod(e.pos,e.size,n);return r<0?!1:(this.bodies[Math.min(r,this.bodies.length-1)].add(e),!0)}end(){for(let e of this.bodies)e.end()}dispose(){for(let e of[...this.bodies].reverse())e.mesh.removeFromParent(),e.dispose()}},K=()=>({...ni(),wave:[1,0,0,1],flap:[0,0,0,0],ripple:[0,1],sway:[.22,.4]}),q=e=>({...or(),scale:0,finRays:0,rough:[.3,.5],thin:.35,bands:[.35,.75],...e}),J=.4,Y=Math.PI*2;function rs(e,t,n={}){let r=ir(t),i=n.at??R(),[a,o]=n.range??[0,1];e.surface({nu:n.nu??40,nv:n.nv??48,rect:L.body,rig:n.rig??{s:.4},flip:!(n.flip??!1),uv:(e,t)=>[a+(o-a)*e,1-Math.abs(2*t-1)]},(e,t)=>{let[a,o]=r(e),s=t*Y,[c,l]=n.shape?n.shape(e,s,a,o):[a,o];return{p:i.clone().add(R(Math.cos(s)*c,l,Math.sin(s)*c)),t:n.weight?n.weight(e):0}})}var X=e=>Array(32).fill(e),is=()=>({profile:[[0,-.02,.05,.04,.05,2.1],[.03,-.02,.1,.08,.1,2.1],[.15,-.01,.165,.14,.175,2.1],[.4,0,.185,.155,.2,2.1],[.7,0,.16,.14,.17,2.1],[.92,0,.09,.08,.09,2.1],[1,0,.02,.02,.02,2.1]],rings:0,ringDepth:0,tentacles:[0,0],eyespot:0,frill:[0,0],skin:q({back:H(.5,.3,.2),flank:H(.62,.42,.3),belly:H(.72,.58,.46),accent:H(.3,.12,.07),pattern:V.stripe,patternAmount:.35,thin:.7,rough:[.2,.4],mouth:H(.45,.16,.12)}),motion:{...ni(),wave:[.8,.01,.035,1.2],vertical:0,flap:[.3,1,0,.01],ripple:[.012,3],sway:[.5,.6]},clear:.35});function as(e){let t=new B,n=new oi(e.profile),r=e.rings>0?Math.min(150,e.rings*7):60;t.group(()=>{for(let i of[1,-1])t.surface({nu:r,nv:22,rect:L.body,rig:{s:0},flip:i>0},(t,r)=>{let a=t,o=n.point(a,r,i);if(e.rings>0){let t=n.at(a),r=Math.abs(a*e.rings%1*2-1),i=1-e.ringDepth*(1-Math.sqrt(1-r*r))*U(.02,.1,a)*U(1,.94,a);o.y=t.axis+(o.y-t.axis)*i,o.z*=i}return a<.02&&(o.x-=(.02-a)*.6),{p:o,s:a}})});let i=n.at(.012);t.surface({nu:6,nv:20,rect:L.mouth,rig:{s:0}},(e,t)=>{let n=t*Y,r=.62*(1-e*.85);return{p:R(z(.004)-.05*e,i.axis+Math.cos(n)*i.top*r,Math.sin(n)*i.width*r),s:.01}});let[a,o]=e.tentacles;for(let e=0;e<a;e++){let n=e/a*Y+.3,r=R(z(.01),i.axis+Math.cos(n)*i.top*.75,Math.sin(n)*i.width*.75),s=R(1,Math.cos(n)*.55,Math.sin(n)*.55).normalize();t.tube({path:e=>r.clone().addScaledVector(s,o*e).add(R(0,0,0).addScaledVector(s,-.12*o*e*e)),radius:e=>{let t=o*.07*(1-.7*e);return[t,t]},side:R(.1,.9,.3),nu:9,nv:7,rect:L.soft,rig:{s:.01,kind:I.soft,pivot:r,axis:R(0,Math.sin(n),-Math.cos(n)).normalize(),phase:e*1.9}})}if(e.eyespot>0)for(let r of[1,-1]){let i=.24,a=.07,o=n.normal(a,i,r);t.ball(n.point(a,i,r).addScaledVector(o,-e.eyespot*.45),o,e.eyespot,{s:a},L.eye,1,8,14,.6)}if(e.frill[0]>0)for(let r of[1,-1])t.surface({nu:Math.max(60,Math.round(e.frill[1]*11)),nv:6,rect:L.fin,rig:e=>({s:e,kind:I.fin,axis:R(0,1,0),phase:r})},(t,i)=>{let a=.04+t*.93,o=n.point(a,.62,r),s=e.frill[0]*Math.sin(Math.PI*Math.min(1,t*.96+.02))**.5,c=Math.sin(t*e.frill[1]*Y)*i*i*s*(e.frill[2]??.35);return{p:o.add(R(0,-s*.18*i+c,r*s*i)),s:a,t:i}});let s=e.rings>0?{...e.skin,rings:Array.from({length:Math.min(40,e.rings)},(t,n)=>(n+1)/e.rings),ringRelief:.6}:e.skin;return{geometry:t.build(),skin:s,girth:n.girth(),motion:e.motion,clear:e.clear}}function os(){let e=new B,t=new oi([[0,0,.004,.003,.1,2],[.04,0,.018,.004,.24,2.3],[.2,0,.034,.005,.38,2.6],[.45,0,.038,.005,.41,2.6],[.75,0,.03,.005,.32,2.5],[.95,0,.014,.004,.15,2.2],[1,0,.004,.003,.05,2]]),n=.55;return e.group(()=>{for(let r of[1,-1])e.surface({nu:200,nv:26,rect:L.body,rig:{s:0},flip:r>0},(e,i)=>{let a=t.point(e,i,r);if(i<.5){let t=i*2,o=(e+(e-.35)*n*t*t+n*.12*t)*34+(r>0?0:.5),s=Math.abs((o%1+1)%1-.5)*2;a.y+=(Math.sqrt(1-s*s)-.7)*.0075*U(0,.12,t)*U(1,.8,t)}return{p:a,s:e}})}),{geometry:e.build(),girth:t.girth(),skin:q({back:H(.44,.24,.17),flank:H(.56,.32,.22),belly:H(.5,.36,.26),accent:H(.24,.09,.07),pattern:V.mottle,patternScale:5,patternAmount:.5,bands:[.12,.6],quilt:[34,n,1],thin:.45,rough:[.34,.6]}),motion:{...ni(),wave:[1.4,.004,.006,1],vertical:1}}}function ss(e=1,t=17){let n=new B,r={s:J,kind:I.soft,pivot:R(0,.02,0),axis:R(0,0,1),phase:e};rs(n,[[0,.1,-.012],[.35,.078,.005],[.7,.036,.017],[1,.016,.06]],{nu:16,nv:40,range:[0,.1],shape:(t,n,r,i)=>[r*(1+.05*Math.sin(n*3+e)+.03*Math.sin(n*7+e*2)),i+.0015*Math.sin(r*420)]});let i=e=>R(.02*Math.sin(e*3),.05+.95*e,.03*e*e);n.tube({path:i,radius:e=>{let t=.016*(1-.8*e)+.002;return[t,t]},side:R(1,0,0),nu:40,nv:10,rect:L.limb,rig:r});for(let e of[1,-1])for(let a=0;a<t;a++){let o=a/(t-1),s=.24+.72*o+(e>0?0:.014),c=i(s),l=.24*Math.sin(Math.PI*(.16+.8*o))**.8,u=R(0,.55+.35*o,e).normalize();n.surface({nu:14,nv:12,rect:L.fin,rig:r,uv:(e,t)=>[t,e]},(e,t)=>{let n=Math.sin(Math.PI*Math.min(1,e*.93+.05))**.55,r=2*t-1,i=c.clone().addScaledVector(u,l*e);return i.y+=r*.036*n,i.x+=.012*Math.sqrt(Math.max(0,1-r*r))*n+.05*e*e*(.6+.4*Math.sin(a))+.0035*Math.sin(e*34)*n,{p:i,t:Math.min(1,s+e*.2)}})}return{geometry:n.build(),girth:X(.12),motion:K(),skin:q({back:H(.1,.075,.04),flank:H(.12,.085,.045),belly:H(.1,.075,.04),limbColor:H(.5,.32,.26),limbThin:.4,finRays:9,finColor:H(.62,.38,.32),finEdge:H(.74,.55,.45),finThin:.75,seed:e})}}function cs(e={}){let t=new B,n=e.flat??.62,r={s:J,kind:I.bell,pivot:R()},i=[[0,0,.36*n],[.25,.2,.33*n],[.55,.39,.2*n],[.85,.49,0],[1,.485,-.045]],a=(e,t,n,r)=>[n*(1+.012*Math.cos(t*16)*U(.8,1,e)),r-.014*Math.abs(Math.cos(t*8))*U(.88,1,e)];rs(t,i,{nu:36,nv:72,rig:r,weight:e=>e,shape:a,range:[0,.6],flip:!0}),rs(t,[[0,0,.16*n],[.3,.17,.15*n],[.65,.36,.06*n],[.9,.465,-.02],[1,.482,-.045]],{nu:24,nv:72,rig:r,weight:e=>e,shape:a,range:[.6,1]});let o=new B;for(let e=0;e<4;e++){let t=e/4*Y+.4;o.tube({path:e=>{let r=(e-.5)*4.6;return R(.13+.055*Math.cos(r),.17*n,.062*Math.sin(r)).applyAxisAngle(R(0,1,0),t)},radius:()=>[.014,.012],side:R(0,1,0),nu:20,nv:8,rect:L.limb,rig:r,weight:()=>.25}),o.surface({nu:34,nv:8,rect:L.fin,rig:{...r,phase:e*.4},uv:(e,t)=>[t,e*.9]},(e,r)=>{let i=.075*(1-.75*e)*(r-.5)*2;return{p:R(.05+.02*e+.018*Math.sin(e*30+r*9)*Math.abs(r-.5)*2,.12*n-.55*e,i+.015*Math.sin(e*21)).applyAxisAngle(R(0,1,0),t),t:.3+1.6*e}})}let s=e.tentacles??40,c=e.length??.75;for(let e=0;e<s;e++){let t=e/s*Y,n=c*(.75+.35*Math.sin(e*7.7)),i=R(Math.cos(t)*.478,-.05,Math.sin(t)*.478);o.tube({path:t=>i.clone().add(R(.02*Math.sin(t*9+e),-n*t,.02*Math.cos(t*8+e))),radius:e=>{let t=.0042*(1-.7*e);return[t,t]},side:R(1,0,0),nu:22,nv:4,rect:L.soft,rig:{...r,phase:e*.37},weight:e=>1+e})}let[l,u,d]=e.tint??[.75,.6,.62];return{geometry:t.build(),core:o.build(),girth:X(.9),clear:.93,motion:{...K(),wave:[1,0,0,1]},skin:q({back:H(l*.95,u*.9,d*.95),flank:H(l,u,d),belly:H(l*.9,u*.85,d*.9),accent:H(l*.6,u*.35,d*.4),pattern:V.spots,patternScale:14,patternAmount:.3,thin:.95,rough:[.1,.22],limbColor:H(.82,.52,.42),limbThin:.7,finColor:H(.85,.66,.6),finEdge:H(.9,.75,.7),finThin:.9,finRays:6,softColor:H(.8,.6,.55)})}}function ls(e,t={}){let n=new B,r=new F(e),i=t.tubes??5,a=t.slim??1;for(let e=0;e<i;e++){let t=r.range(0,Y),i=e===0?0:r.range(.07,.2),o=e===0?1:r.range(.45,.9),s=R(Math.cos(t)*i,0,Math.sin(t)*i),c=R(Math.cos(t)*i*1.1,0,Math.sin(t)*i*1.1),l=r.range(.075,.12)/a*(.6+.4*o),u=r.range(0,6),d=r.range(-.05,.05),f=r.range(-.045,.045),p=ir([[0,l*.95,-.02],[.08,l*.68,o*.05],[.3,l*.82,o*.3],[.6,l*1.02,o*.62],[.86,l*1.1,o*.9],[.95,l*1.04,o*.985],[1,l*.86,o]]),m=(e,t)=>1+.09*Math.sin(e*9+u)*Math.cos(t+u)+.07*Math.sin(t*2+e*7+u*2)+.045*Math.sin(t*5-e*19+u)+.03*Math.sin(e*41+t*3),h=(e,t)=>(f*Math.cos(e+u)+.012*Math.sin(e*3+u))*U(.6*o,o,t),g=e=>s.clone().addScaledVector(c,(Math.max(0,e)/o)**1.5).add(R(d*Math.sin(e/o*3),0,d*Math.sin(e/o*2.2+1)));n.surface({nu:48,nv:34,rect:L.body,rig:{s:J},uv:(e,t)=>[e*o,1-Math.abs(2*t-1)]},(e,t)=>{let[n,r]=p(e),i=t*Y,a=n*m(r,i);return{p:g(r).add(R(Math.cos(i)*a,r+h(i,r),Math.sin(i)*a))}}),n.surface({nu:9,nv:30,rect:L.mouth,rig:{s:J}},(e,t)=>{let n=t*Y,r=l*.86*(1-.3*e)*m(o,n),i=o-o*.45*e;return{p:g(i).add(R(Math.cos(n)*r,i+h(n,o)*(1-e),Math.sin(n)*r))}})}let[o,s,c]=t.tint??[.55,.32,.12];return{geometry:n.build(),girth:X(.32/a),motion:K(),skin:q({back:H(o,s,c),flank:H(o*.9,s*.9,c*.9),belly:H(o*.8,s*.8,c*.85),accent:H(o*.4,s*.35,c*.4),pattern:V.mottle,patternScale:5,patternAmount:.4,pores:[.0135,-.8],thin:.24,rough:[.62,.86],mouth:H(o*.4,s*.32,c*.34)})}}function us(e){let t=new B,n=new F(e);for(let e=0;e<6;e++){let r=n.range(0,Y),i=e===0?.03:n.range(.16,.36),a=R(Math.cos(r)*i,0,Math.sin(r)*i),o=n.range(.4,.85),s=n.range(.1,.16),c=R(Math.cos(r)*.22,0,Math.sin(r)*.22);t.surface({nu:18,nv:52,rect:L.body,rig:{s:J},uv:(e,t)=>[e*o,1-Math.abs(2*t-1)]},(e,t)=>{let n=t*Y,r=.22+.78*e**.8,i=s*r*(1+.035*Math.sin(n*26)+.05*Math.sin(e*23)+.03*Math.sin(e*61));return{p:a.clone().addScaledVector(c,e*e).add(R(Math.cos(n)*i,o*e,Math.sin(n)*i))}});let l=a.clone().add(c).add(R(0,o,0));t.surface({nu:6,nv:52,rect:L.mouth,rig:{s:J},uv:(e,t)=>[e*.62,t]},(e,t)=>{let n=t*Y,r=s*(1-e),i=.012*Math.max(0,Math.sin(n*26))*U(0,.2,e)*U(1,.7,e);return{p:l.clone().add(R(Math.cos(n)*r,.02*Math.sin(e*Math.PI*1.1)-.075*U(.1,.8,e)+i,Math.sin(n)*r))}});for(let r=0;r<26;r++){let i=r/26*Y,a=R(Math.cos(i),0,Math.sin(i)),o=l.clone().addScaledVector(a,s*.86).add(R(0,.004,0)),c=s*n.range(.75,1.05);t.tube({path:e=>o.clone().addScaledVector(a,c*.7*e).add(R(0,c*(.9*e-.35*e*e),0)),radius:e=>{let t=s*.062*(1-.55*e);return[t,t]},side:R(.3,.2,.9),nu:4,nv:4,rect:L.soft,rig:{s:J,kind:I.soft,pivot:o,axis:R(-a.z,0,a.x),phase:r+e}})}}return{geometry:t.build(),girth:X(.4),motion:{...K(),sway:[.5,.5]},skin:q({back:H(.42,.33,.24),flank:H(.36,.28,.2),belly:H(.44,.35,.26),accent:H(.2,.22,.12),pattern:V.mottle,patternScale:6,patternAmount:.4,tubercle:.02,rough:[.6,.86],thin:.05,mouth:H(.34,.5,.26),softColor:H(.42,.62,.34)})}}function ds(e,t,n=!1){let r=new B,i=new F(e),a=i.range(0,6),o=i.range(0,6);return rs(r,[[0,.52,-.05],[.12,.56,.06],[.4,.5,.26],[.7,.32,.4],[.9,.12,.45],[1,0,.455]],{nu:n?110:46,nv:n?190:78,shape:(e,r,i,s)=>{let c=1+.1*Math.sin(r*3+a)+.07*Math.sin(r*5+o)+.05*Math.sin(r*9+s*9)+(n?.045*Math.sin(r*14+s*22+o)*Math.sin(s*17+a)+.02*Math.sin(r*31+s*40):0),l=t?0:.012*Math.abs(Math.sin(s*46+Math.sin(r*4)*.8)),u=t?.02*Math.sin(r*7+s*14+a):.03*Math.max(0,Math.sin(r*11+o)*Math.sin(s*25+a));return[i*c+l*U(.95,.6,e),s+u*U(.02,.3,e)]}}),{geometry:r.build(),girth:X(1.5),motion:K(),skin:q({back:t?H(.36,.42,.2):H(.42,.3,.24),flank:t?H(.46,.46,.24):H(.5,.36,.3),belly:t?H(.3,.32,.16):H(.36,.26,.2),accent:t?H(.2,.28,.1):H(.24,.13,.13),pattern:V.mottle,patternScale:4,patternAmount:.5,pores:n?[.0085,.8]:t?[.02,1]:[.011,.45],tubercle:t?0:.05,rough:[.55,.85],thin:.06})}}function ec(e,t=14){let n=new B,r=new F(e),i={s:J,kind:I.soft,pivot:R(0,0,0),axis:R(0,0,1),phase:e},a=t=>R(.05*Math.sin(t*2.2+e),.62*t,.04*Math.sin(t*1.7));n.tube({path:a,radius:e=>{let t=.013*(1+.16*Math.sign(Math.sin(e*260)))*(1-.25*e);return[t,t]},side:R(1,0,0),nu:120,nv:10,rect:L.hard,rig:i,weight:e=>.45*e,uv:(e,t)=>[.5+.4*e,t]});for(let e=0;e<5;e++){let t=e/5*Y;n.spike(R(0,.015,0),R(Math.cos(t)*.1,-.02,Math.sin(t)*.1),.01,{s:J},L.hard,{segs:5,sides:6})}let o=a(1);n.ball(o.clone().add(R(0,.02,0)),R(0,1,0),.042,i,{...L.hard,u:.62,w:.1},1.1,10,18);for(let i=0;i<t;i++){let a=i/t*Y+r.range(-.08,.08),s=R(Math.cos(a),0,Math.sin(a)),c=o.clone().addScaledVector(s,.03).add(R(0,.035,0)),l=.36*r.range(.88,1.1),u=e=>c.clone().addScaledVector(s,l*(.75*e-.32*e*e)).add(R(0,l*(.28*e+.62*e*e),0)),d={s:J,kind:I.soft,pivot:R(0,0,0),axis:R(0,0,1),phase:e};n.tube({path:u,radius:e=>{let t=.0085*(1-.75*e);return[t,t]},side:R(.1,.9,.2),nu:24,nv:6,rect:L.soft,rig:d,weight:e=>.45+.55*e});for(let e of[1,-1])n.surface({nu:22,nv:3,rect:L.fin,rig:d,uv:(e,t)=>[e,.1+.75*t]},(t,n)=>{let r=u(t),i=R(-s.z,0,s.x).multiplyScalar(e),a=.062*Math.sin(Math.PI*Math.min(1,.12+t*.9))**.6;return{p:r.addScaledVector(i,a*n).add(R(0,a*.55*n,0)),t:.45+.55*t}})}let s=r.pick([[.62,.3,.12],[.5,.16,.14],[.6,.48,.2]]);return{geometry:n.build(),girth:X(.1),motion:{...K(),sway:[.2,.25]},skin:q({hard:H(.62,.52,.4),softColor:H(...s),finRays:26,finColor:H(...s),finEdge:H(s[0]*1.2,s[1]*1.3,s[2]*1.3),finThin:.9,rough:[.45,.7]})}}function tc(e){let t=new B,n=R(),r=R(0,0,1);if(e){let e=3.1,a=t=>{let n=-t*e*Y+1.9,r=.27*2.25**((t-1)*e);return{c:R(-.02+Math.cos(n)*r,Math.sin(n)*r,0),r:r*.42,th:n}};t.surface({nu:240,nv:24,rect:L.body,rig:{s:J},uv:(e,t)=>[e**2,1-Math.abs(2*t-1)],flip:!0},(t,i)=>{let{c:o,r:s,th:c}=a(t),l=i*Y;n.set(Math.cos(c),Math.sin(c),0);let u=1+.045*Math.sin(t*e*26*Y/6.28)*U(.2,.5,t);return{p:o.clone().addScaledVector(n,Math.cos(l)*s*u).addScaledVector(r,Math.sin(l)*s*.72*u)}});let o=a(1);i(t,o.c,R(-Math.sin(o.th),Math.cos(o.th),0).multiplyScalar(-1),o.r)}else rs(t,[[0,.001,0],[.5,.045,.5],[.9,.082,.9],[1,.084,1]],{nu:60,nv:28});if(!e){let e=t.build();e.rotateZ(-Math.PI/2),e.translate(-.62,0,0);let n=new B;return i(n,R(.38,0,0),R(1,0,0),.08),{geometry:oc(e,n.build()),girth:X(.26),motion:{...K(),sway:[.55,.6]},skin:a(!1)}}return{geometry:t.build(),girth:X(.3),motion:{...K(),sway:[.55,.6]},skin:a(!0)};function i(e,t,n,r){let i=n.clone().normalize();e.ball(t.clone().addScaledVector(i,-r*.2),i,r*.86,{s:J},L.limb,1.1,12,20);for(let n of[1,-1])e.ball(t.clone().addScaledVector(i,r*.25).add(R(0,r*.12,n*r*.72)),R(.2,.1,n),r*.3,{s:J},L.eye,1,10,16,.7);let a=Math.abs(i.y)>.8?R(1,0,0):R(0,1,0),o=i.clone().cross(a).normalize(),s=i.clone().cross(o);for(let n=0;n<10;n++){let a=n/10*Y,c=o.clone().multiplyScalar(Math.cos(a)).addScaledVector(s,Math.sin(a)),l=t.clone().addScaledVector(i,r*.55).addScaledVector(c,r*.45),u=r*2.6;e.tube({path:e=>l.clone().addScaledVector(i,u*e).addScaledVector(c,u*(.3*e-.2*e*e)),radius:e=>{let t=r*.15*(1-.8*e);return[t,t]},side:o.clone().add(s).normalize(),nu:14,nv:7,rect:L.soft,rig:{s:J,kind:I.soft,pivot:l,axis:c.clone().cross(i).normalize(),phase:n*1.4}})}}function a(e){return q({back:H(.4,.2,.1),flank:H(.62,.48,.32),belly:H(.74,.66,.52),accent:H(.2,.08,.04),pattern:V.bars,patternScale:e?16:9,patternAmount:.75,thin:.12,rough:[.16,.36],limbColor:H(.55,.28,.2),softColor:H(.62,.32,.24),iris:H(.5,.4,.2),pupil:.24})}}function nc(e){let t=new B,n=new F(e),r={s:J,kind:I.soft,pivot:R(),axis:R(0,0,1),phase:e},i=(e,a,o,s,c)=>{let l=R(n.gauss()*.12,.12,n.gauss()*.12).multiplyScalar(o),u=e.clone().addScaledVector(a,o).add(l);if(t.tube({path:t=>e.clone().addScaledVector(a,o*t).addScaledVector(l,t*t),radius:e=>{let t=s*(1-.18*e);return[t,t]},side:R(.7,.1,.7),nu:8,nv:7,rect:L.limb,rig:r,weight:t=>Math.min(1,e.y+(u.y-e.y)*t)}),c===0){t.ball(u.clone().add(R(0,s*1.2,0)),R(0,1,0),s*2.1,{...r},{...L.hard,u:.6,w:.12},1.2,8,12);return}let d=n.range(0,Y),f=R(Math.cos(d),0,Math.sin(d));for(let e of[1,-1])i(u,a.clone().multiplyScalar(.85).addScaledVector(f,e*.5).add(R(0,.25,0)).normalize(),o*n.range(.62,.8),s*.82,c-1)};for(let e=0;e<7;e++){let e=n.range(0,Y),t=n.range(0,.22);i(R(Math.cos(e)*t,-.02,Math.sin(e)*t),R(n.gauss()*.2,1,n.gauss()*.2).normalize(),n.range(.28,.42),.011,2+n.int(2))}return{geometry:t.build(),girth:X(.1),motion:{...K(),sway:[.1,.2]},skin:q({limbColor:H(.12,.24,.05),limbThin:.4,hard:H(.34,.26,.08),rough:[.36,.6]})}}function rc(e){let t=new B,n=new F(e),r=1+n.int(3);for(let e=0;e<r;e++){let r=e?n.range(.3,.62):1,i=.034*(e?.75:1),a=n.range(0,Y),o=e?.075:0,s=n.range(0,6),c=n.range(.02,.07);rs(t,[[0,i*1.9,-.05],[.05,i*1.5,0],[.12,i*1.12,r*.06],[.4,i,r*.36],[.75,i*.9,r*.75],[.93,i*.74,r*.955],[.98,i*.42,r*.993],[1,5e-4,r]],{nu:56,nv:26,at:R(Math.cos(a)*o,0,Math.sin(a)*o),range:[0,r],shape:(e,t,n,r)=>[n*(1+.05*Math.sin(t*3+s+r*5)+.035*Math.sin(r*34+s)+.02*Math.sin(t*7-r*60))+c*Math.max(0,r)**2*Math.cos(t-a),r]})}return{geometry:t.build(),girth:X(.11),motion:{...K(),sway:[0,0]},skin:q({back:H(.34,.3,.23),flank:H(.3,.26,.19),belly:H(.36,.32,.25),accent:H(.13,.12,.08),pattern:V.mottle,patternScale:16,patternAmount:.65,tubercle:.005,thin:0,rough:[.72,.95]})}}function ic(e,t={}){let n=new B,r=new F(e),i=t.blades??16,a=t.width??.03;for(let e=0;e<i;e++){let i=r.range(0,Y),o=r.range(0,.07),s=R(Math.cos(i)*o,-.01,Math.sin(i)*o),c=r.range(.12,.55),l=r.range(.55,1),u=R(Math.cos(i),0,Math.sin(i)),d=R(-u.z,0,u.x),f={s:J,kind:I.soft,pivot:s,axis:d,phase:e*1.7},p=r.range(5,9),m=r.range(0,6),h=e=>s.clone().addScaledVector(u,l*c*e*e).add(R(0,l*(e-.12*e*e),0)).addScaledVector(d,.025*Math.sin(e*p+m)),g=(e,t,r,i)=>n.surface({nu:14,nv:2,rect:L.fin,rig:f,uv:(e,t)=>[.06+.88*e,t]},(n,a)=>{let o=t*Math.sin(Math.PI*Math.min(1,.12+n*.88))**.6,s=m+i*n,c=d.clone().multiplyScalar(Math.cos(s)).addScaledVector(u,Math.sin(s));return{p:e(n).addScaledVector(c,(a-.5)*o),t:r+(1-r)*n}});if(g(h,a*r.range(.7,1.3),0,r.range(-1.6,1.6)),t.fork)for(let e of[1,-1]){let t=r.range(.4,.66),n=h(t),i=l*r.range(.24,.4),o=R(0,.85,0).addScaledVector(d,e*.6).addScaledVector(u,.25).normalize();g(e=>n.clone().addScaledVector(o,i*e).add(R(0,.05*i*e*e,0)),a*.8,t,1)}}let[o,s,c]=t.tint??[.2,.26,.07];return{geometry:n.build(),girth:X(.1),motion:{...K(),sway:[.3,.45]},skin:q({finColor:H(o,s,c),finEdge:H(o*.7,s*.7,c*.6),finThin:.85,finRays:5,rough:[.3,.55]})}}function ac(e={}){let t=new B,n=e.column??.5,r=e.tentacles??24,i=e.length??.42,a=(e,t,n,r)=>[n*(1+.035*Math.cos(t*12)*U(.1,.5,e)),r];rs(t,[[0,.2,0],[.08,.205,.02],[.25,.15,n*.2],[.6,.145,n*.62],[.85,.2,n*.93],[1,.215,n]],{nu:30,nv:48,shape:a}),rs(t,[[0,.215,n],[.25,.18,n*1.015],[.65,.07,+n],[.82,.045,n*1.05],[1,.012,n*.98]],{nu:16,nv:40,shape:a,flip:!0,range:[.8,.98]});for(let a=0;a<r;a++){let o=a%2,s=a/r*Y,c=R(Math.cos(s),0,Math.sin(s)),l=R(0,n*1.005,0).addScaledVector(c,.2-o*.035),u=i*(o?.82:1);t.tube({path:e=>l.clone().addScaledVector(c,u*(.75*e+.1*e*e)).add(R(0,u*(.75*e-.62*e*e),0)),radius:t=>{let n=.02*(1-.72*t)*(1+(e.stinging?.22:.05)*Math.sin(t*60));return[n,n]},side:R(.2,.3,.9),nu:26,nv:8,rect:L.soft,rig:{s:J,kind:I.soft,pivot:l,axis:R(-c.z,0,c.x),phase:a*1.7}})}let[o,s,c]=e.tint??[.6,.34,.24];return{geometry:t.build(),girth:X(.4),motion:{...K(),sway:[.55,.5]},clear:.3,skin:q({back:H(o,s,c),flank:H(o*.95,s,c),belly:H(o*1.1,s*1.3,c*1.3),accent:H(o*.4,s*.25,c*.25),pattern:V.bars,patternScale:5,patternAmount:.3,thin:.7,rough:[.18,.4],softColor:H(Math.min(.9,o*1.3),s*1.4,c*1.3)})}}function oc(e,t){let n=new ce;for(let r of Object.keys(e.attributes)){let i=e.getAttribute(r),a=t.getAttribute(r),o=new Float32Array(i.array.length+a.array.length);o.set(i.array),o.set(a.array,i.array.length),n.setAttribute(r,new j(o,i.itemSize))}let r=e.getAttribute(`position`).count,i=e.getIndex().array,a=t.getIndex().array,o=new Uint32Array(i.length+a.length);o.set(i);for(let e=0;e<a.length;e++)o[i.length+e]=a[e]+r;return n.setIndex(new j(o,1)),n}var sc=Math.PI*2,cc=R(0,1,0),lc=.052;function uc(e){let t=new B,n=new F(e);for(let r=0;r<9;r++){let i=r*2.4+n.range(-.3,.3),a=.035+.045*Math.sqrt(r),o=R(Math.cos(i)*a,-.02,Math.sin(i)*a),s=n.range(.88,1),c=n.range(.05,.2),l={s:J,kind:I.soft,pivot:o,axis:R(-Math.sin(i),0,Math.cos(i)),phase:r*.7+e},u=n.range(0,6);t.tube({path:e=>o.clone().add(R(Math.cos(i)*c*e**1.7+.022*Math.sin(e*6+u),s*e,Math.sin(i)*c*e**1.7+.022*Math.cos(e*5+u))),radius:e=>{let t=e*26%1*2-1,n=.021*(1-.35*e)*(.72+.28*Math.sqrt(Math.max(0,1-t*t)))*U(1.004,.985,e);return[n+1e-4,n+1e-4]},side:R(.3,.1,.95),nu:156,nv:9,rect:L.limb,rig:l,weight:e=>e*.55}),t.ball(o.clone().setY(0),cc,.034,{s:J},L.body,.55,6,12,.6)}return{geometry:t.build(),girth:X(.2),motion:{...K(),sway:[.26,.4]},skin:q({back:H(.42,.3,.2),limbColor:H(.6,.4,.26),limbThin:.55,limbJoints:0,rough:[.3,.5],seed:e})}}function dc(e){let t=new B,n=new F(e),r=[0,1,2,3].map(()=>n.range(0,6));return rs(t,[[0,.33,-.08],[.12,.37,.02],[.3,.47,.18],[.48,.52,.34],[.64,.47,.46],[.8,.33,.55],[.92,.15,.585],[1,0,.59]],{nu:110,nv:110,shape:(e,t,n,i)=>{let a=1+.08*Math.sin(t*3+r[0])+.055*Math.sin(t*5+r[1])+.035*Math.sin(t*8+r[2]+i*4),o=U(.78,.5,e),s=i*34+.9*Math.sin(t*4+r[1])+.5*Math.sin(t*9+r[3]),c=.02*(Math.abs((s%1+1)%1-.5)*2)**.6*o,l=.022*Math.sin(t*7+n*16+r[2])*Math.sin(n*21+r[0]+t*3)*U(.45,.7,e);return[n*a*(1-.06*o)+c,i+l]}}),{geometry:t.build(),girth:X(1.6),motion:K(),skin:q({back:H(.24,.23,.13),flank:H(.33,.29,.18),belly:H(.27,.26,.15),accent:H(.1,.13,.05),pattern:V.mottle,patternScale:7,patternAmount:.6,pores:[.009,.4],tubercle:.05,rough:[.62,.92],thin:.02,seed:e})}}function el(e){let t=new B,n=new F(e);for(let e=0;e<3;e++){let r=n.range(0,sc),i=e?R(Math.cos(r)*.2,0,Math.sin(r)*.2):R(),a=e?n.range(.4,.7):1,o=R(Math.cos(r)*(e?.16:.05),0,Math.sin(r)*(e?.16:.05)),s=e?.72:1,c=n.range(0,6),l=e=>i.clone().addScaledVector(o,(Math.max(0,e)/a)**1.4),u=ir([[0,.055,-.03],[.08,.05,.03],[.3,.105,a*.3],[.65,.18,a*.66],[.92,.215,a*.93],[1,.214,a]]),d=(e,t)=>1+.045*Math.sin(e*31+c)+.03*Math.sin(e*13+c*2)+.03*Math.sin(t*3+c),f=u(1)[0]*s,p=e=>.012*Math.sin(e*4+c),m=(e,t,n)=>l(t).add(R(Math.cos(n)*e,t+p(n)*U(.6*a,a,t),Math.sin(n)*e));t.surface({nu:60,nv:52,rect:L.body,rig:{s:J},uv:(e,t)=>[e*a,1-Math.abs(2*t-1)]},(e,t)=>{let[n,r]=u(e);return{p:m(n*s*d(r,t*sc),r,t*sc)}});let h=f*.58,g=a*.93;t.surface({nu:2,nv:52,rect:L.mouth,rig:{s:J},uv:(e,t)=>[.55+.3*e,t]},(e,t)=>({p:m(f*.97-(f*.97-h)*e,g,t*sc)})),t.surface({nu:16,nv:52,rect:L.body,rig:{s:J},uv:(e,t)=>[e*.6,1-Math.abs(2*t-1)]},(e,t)=>({p:m(h*(1-.55*e**2),a*(1-.62*e)-.006,t*sc)})),t.surface({nu:1,nv:30,rect:L.mouth,rig:{s:J},uv:(e,t)=>[.75+.2*e,t]},(e,t)=>({p:m(h*.45*(1-e*.98),a*.38,t*sc)}));let _=e?20:30;for(let e=0;e<_;e++){let n=e/_*sc;for(let e of[-1,1])t.surface({nu:3,nv:3,rect:L.body,rig:{s:J},flip:e>0,uv:(e,t)=>[.2+.1*e,.3+.1*t]},(t,r)=>({p:m(h+(f*.98-h)*t,g+(a-.004-g)*r,n+e*.0032/(h+(f-h)*t))}))}}return{geometry:t.build(),girth:X(.7),motion:K(),skin:q({back:H(.62,.42,.33),flank:H(.7,.5,.4),belly:H(.6,.44,.36),accent:H(.32,.14,.12),pattern:V.mottle,patternScale:6,patternAmount:.4,pores:[.0125,.42],rough:[.55,.85],thin:.12,mouth:H(.24,.12,.1),seed:e})}}function tl(e){let t=new B,n=new F(e),r=n.range(-.012,.012),i=e=>R(-.5+e,.05+r*Math.sin(e*Math.PI),0),a=e=>.004+.074*e**.94;t.tube({path:i,radius:e=>{let t=a(e)*(1+.014*Math.sin(e*150)+.01*Math.sin(e*61));return[t,t]},side:cc,nu:170,nv:30,rect:L.body,rig:{s:J},uv:(e,t)=>[e,1-Math.abs(2*t-1)],weight:()=>0}),t.surface({nu:10,nv:30,rect:L.mouth,rig:{s:J},uv:(e,t)=>[.1+.85*e,t]},(e,t)=>{let n=1-.34*e,r=a(n)*(e<.02?1:.9)*(1-.9*U(.86,1,e)),o=t*sc;return{p:i(n).add(R(0,Math.cos(o)*r,Math.sin(o)*r))}});let o=n.range(0,.12);return{geometry:t.build(),girth:X(.42),motion:K(),skin:q({back:H(.66+o,.52+o,.36+o),flank:H(.8,.72,.58),belly:H(.82,.76,.64),accent:H(.38,.17,.08),pattern:V.bars,patternScale:15,patternAmount:.6,rough:[.26,.5],thin:.05,mouth:H(.2,.15,.11),seed:e})}}function nl(e){let t=new B,n=new F(e),r=[0,1,2].map(()=>n.range(0,6)),i=(e,t)=>1+.09*Math.sin(e*3+r[0]+t*1.3)+.06*Math.sin(e*7+r[1]+t*2.1)+.02*Math.sin(e*17+t);rs(t,[[0,.52,-.12],[.1,.5,0],[1,0,.3]],{nu:120,nv:120,shape:(e,t)=>{if(e<.1)return[.52-.2*e,-.12+1.2*e];let n=(e-.1)/.9*5,a=Math.min(4,Math.floor(n)),o=n-a,s=i(t,a),c=.5*(1-.15*a),l=a===4?0:.5*(1-.15*(a+1)),u=lc,d=o<.35?c:c-(c-l)*((o-.35)/.65),f=a*u+(o<.35?u*1.22*U(0,.33,o):u*(1.22-.42*U(.35,.5,o)+.2*U(.6,1,o)));return[Math.max(0,d*s+.008*Math.sin(f*160+t*5)*(o<.35)),f+.004*Math.sin(t*23+r[2])]}});let a=L.eye,o=lc*(4+1.06);return t.surface({nu:10,nv:48,rect:{...a},rig:{s:J},uv:(e,t)=>[.5+.49*e*Math.cos(t*sc),.5+.49*e*Math.sin(t*sc)]},(e,t)=>{let n=e*.194*i(t*sc,4);return{p:R(Math.cos(t*sc)*n,o,Math.sin(t*sc)*n)}}),{geometry:t.build(),girth:X(1.6),motion:K(),skin:q({back:H(.78,.72,.62),flank:H(.86,.83,.76),belly:H(.74,.62,.44),accent:H(.52,.24,.07),pattern:V.mottle,patternScale:5,patternAmount:.75,pores:[.007,.35],rough:[.3,.7],thin:.1,compound:-1,seed:e})}}function rl(e,t){let n=e.geometry,r=n.getAttribute(`aBody`),i=n.getAttribute(`uv`),a=n.getAttribute(`position`),o=n.index,s=[],c=L.eye,l=e=>{let n=r.getY(e);return .5-a.getX(e)>t+.02*Math.sin(a.getY(e)*60+a.getZ(e)*40)||n===I.fin||n===I.flap||n===I.soft||n===I.leg||i.getX(e)>=c.u&&i.getX(e)<=c.u+c.w&&i.getY(e)>=c.v&&i.getY(e)<=c.v+c.h};for(let e=0;e<o.count;e+=3){let t=[o.getX(e),o.getX(e+1),o.getX(e+2)];t.some(l)||s.push(...t)}n.setIndex(new O(s,1));let u=H(.86,.78,.62),d=H(.66,.57,.4);return{...e,geometry:n,motion:{...e.motion,wave:[1,0,0,1]},skin:{...e.skin,back:d,flank:u,belly:H(.9,.83,.68),accent:H(.4,.34,.17),pattern:V.mottle,patternScale:6,patternAmount:.55,mouth:H(.3,.24,.16),hard:H(.8,.74,.6),silver:0,thin:.02,rough:[.55,.85]}}}var il=(...e)=>e.map(e=>new A(...e));function al(){let e=ua();e.profile=[[0,-.012,.02,.012,.026,2.3],[.018,-.012,.052,.036,.052,2.4],[.06,-.014,.088,.066,.076,2.5],[.13,-.018,.118,.088,.096,2.5],[.22,-.012,.136,.112,.106,2.4],[.32,-.006,.138,.118,.1,2.2],[.4,-.002,.124,.108,.082,2],[.55,.004,.086,.078,.054,2],[.72,.012,.05,.046,.03,2],[.86,.03,.028,.028,.015,2],[1,.082,.008,.008,.004,2]],e.mouth=[.135,0,.75,.004],e.eye=[.062,.3,.0135,.62],e.blades=.042,e.median=[W({from:.44,to:.62,height:.105,sweep:.75,tip:.3,round:.6}),W({from:.7,to:.79,ventral:!0,height:.05,sweep:.8,tip:.35,round:.6})],e.paired=[G({s:.36,q:.74,chord:.135,span:.17,sweep:.42,tip:.5,round:.8,droop:.3,twist:.18}),G({s:.6,q:.88,chord:.085,span:.08,sweep:.5,tip:.5,round:.8,droop:.45})],e.tail={root:.84,upper:[.05,.105],fork:[-.045,-.055],lower:[0,-.215],round:.25};let t=e.skin;return Object.assign(t,{back:H(.045,.05,.048),flank:H(.17,.165,.14),belly:H(.52,.49,.42),accent:H(.025,.026,.026),bands:[.36,.7],pattern:V.mottle,patternScale:9,patternAmount:.45,scale:0,tubercle:.0075,relief:1.1,plateEnd:.345,rough:[.36,.62],thin:.03,finRays:0,finColor:H(.12,.12,.1),finEdge:H(.03,.03,.03),finThin:.35,iris:H(.32,.2,.07),pupil:.2,hard:H(.62,.55,.4),mouth:H(.42,.14,.12)}),t.sutures=il([.2,0,.196,.3],[.196,.3,.215,.52],[.215,.52,.2,.75],[.2,.75,.21,1],[0,.2,.075,.12],[.075,.12,.13,.17],[.13,.17,.196,.12],[.075,.12,.07,0],[.13,.17,.125,.33],[.125,.33,.19,.34],[.03,.42,.125,.33],[.125,.33,.145,.5],[.345,0,.35,.22],[.35,.22,.325,.45],[.325,.45,.35,.7],[.35,.7,.34,1],[.196,.22,.27,.26],[.27,.26,.35,.22],[.215,.5,.325,.47],[.21,.78,.35,.74],[.27,.26,.268,.49]),e.motion.wave=[.85,.008,.075,2.3],e.motion.flap=[.16,.5,.05,0],e.motion.ripple=[.002,2],e}function ol(){let e=ua();return e.profile=[[0,0,.007,.006,.01,2],[.018,0,.02,.016,.026,2.1],[.07,-.002,.04,.034,.042,2.1],[.16,-.002,.056,.05,.05,2],[.3,0,.066,.062,.052,2],[.45,.002,.06,.056,.044,2],[.65,.004,.04,.038,.028,2],[.82,.008,.021,.02,.019,1.8],[.91,.022,.014,.014,.012,2],[1,.085,.006,.006,.003,2]],e.mouth=[.105,0,.7,.002],e.eye=[.055,.33,.0135,.55],e.teeth=14,e.toothSize=.0085,e.median=[W({from:.24,to:.36,height:.075,sweep:.75,tip:.35,round:.35,spine:.008}),W({from:.56,to:.66,height:.055,sweep:.8,tip:.35,round:.35})],e.paired=[G({s:.3,q:.73,chord:.13,span:.175,sweep:.62,tip:.3,round:.55,droop:.22,twist:.12}),G({s:.57,q:.88,chord:.075,span:.06,sweep:.55,tip:.4,round:.6,droop:.4})],e.tail={root:.88,upper:[.035,.08],fork:[-.055,-.06],lower:[.035,-.23],round:.12},Object.assign(e.skin,{back:H(.028,.042,.055),flank:H(.12,.15,.165),belly:H(.62,.62,.58),accent:H(.02,.028,.035),bands:[.42,.66],pattern:V.none,scale:.0032,scaleKind:ar.denticle,relief:1,rough:[.42,.62],thin:.05,finRays:0,finColor:H(.07,.09,.1),finEdge:H(.02,.025,.03),finThin:.4,gills:[.165,.0135,5,.2],iris:H(.1,.12,.1),pupil:.23,hard:H(.85,.82,.74)}),e.motion.wave=[.9,.012,.09,2.1],e.motion.flap=[.1,.5,.04,0],e.motion.ripple=[.0015,2],e}function sl(){let e=ua();return e.profile=[[0,-.004,.012,.008,.012,2.1],[.02,-.004,.028,.02,.022,2.1],[.09,-.004,.052,.042,.036,2.1],[.2,-.002,.066,.06,.044,2.1],[.4,0,.062,.062,.04,2],[.62,.002,.044,.044,.026,2],[.82,.012,.024,.024,.012,2],[1,.075,.006,.006,.003,2]],e.mouth=[.125,0,.8,.0018],e.eye=[.042,.33,.015,.5],e.teeth=12,e.toothSize=.006,e.median=[W({from:.62,to:.77,height:.1,sweep:.55,tip:.3,round:.3}),W({from:.6,to:.74,ventral:!0,height:.09,sweep:.6,tip:.3,round:.3})],e.paired=[G({s:.21,q:.74,chord:.05,span:.12,sweep:.65,tip:.5,round:.5,droop:.3,lobe:.18,lobeRadius:.013}),G({s:.45,q:.92,chord:.1,span:.07,sweep:.7,tip:.4,round:.4,droop:.5})],e.tail={root:.82,upper:[.02,.028],fork:[-.04,-.045],lower:[.03,-.17],round:.2},Object.assign(e.skin,{back:H(.05,.075,.03),flank:H(.34,.31,.14),belly:H(.7,.66,.5),accent:H(.035,.045,.02),pattern:V.spots,patternScale:26,patternAmount:.55,bands:[.3,.72],scale:.008,scaleKind:ar.ganoid,relief:1,rough:[.22,.42],silver:.35,operculum:[.145,.52,.4,.9],lateralLine:.7,finColor:H(.42,.26,.09),finEdge:H(.12,.08,.03),finRays:26,iris:H(.75,.5,.15),pupil:.18,thin:.06}),e}function cl(){let e=ua();return e.profile=[[0,-.006,.012,.01,.018,2.2],[.018,-.006,.028,.022,.032,2.2],[.08,-.008,.05,.042,.05,2.3],[.18,-.004,.066,.058,.06,2.2],[.36,0,.07,.068,.058,2.1],[.55,.002,.062,.06,.046,2],[.75,.003,.046,.044,.028,2],[.88,.003,.03,.03,.014,2],[1,.003,.008,.008,.003,2]],e.mouth=[.135,0,.72,.0028],e.eye=[.06,.29,.0115,.5],e.teeth=15,e.toothSize=.0105,e.median=[W({from:.56,to:.63,height:.075,sweep:.65,tip:.9,round:.8}),W({from:.7,to:.785,height:.09,sweep:.65,tip:.9,round:.8}),W({from:.72,to:.8,ventral:!0,height:.085,sweep:.65,tip:.9,round:.8})],e.paired=[G({s:.24,q:.72,chord:.05,span:.135,sweep:.55,tip:1.3,round:.9,droop:.42,lobe:.58,lobeRadius:.021}),G({s:.57,q:.88,chord:.045,span:.105,sweep:.6,tip:1.2,round:.9,droop:.5,lobe:.52,lobeRadius:.016})],e.tail={root:.83,upper:[-.005,.105],fork:[.075,0],lower:[-.005,-.105],round:.55},Object.assign(e.skin,{back:H(.055,.06,.035),flank:H(.24,.21,.12),belly:H(.58,.5,.34),accent:H(.035,.035,.022),pattern:V.mottle,patternScale:13,patternAmount:.6,bands:[.34,.74],scale:.021,scaleKind:ar.cycloid,relief:1.15,rough:[.3,.52],operculum:[.165,.5,.42,1],lateralLine:.7,finColor:H(.2,.16,.08),finEdge:H(.05,.045,.03),finRays:28,finThin:.6,limbColor:H(.2,.18,.1),iris:H(.6,.42,.14),pupil:.19,hard:H(.86,.82,.7)}),e.motion.wave=[.95,.01,.085,1.9],e}function ll(){let e=cl();return e.profile=e.profile.map(([e,t,n,r,i,a])=>[e,t,n*1.08,r*1.12,i*1.05,a]),e.eye=[.066,.29,.0185,.55],e.teeth=7,e.toothSize=.006,Object.assign(e.skin,{back:H(.09,.1,.05),flank:H(.38,.35,.2),belly:H(.68,.62,.46),patternScale:11,scale:.027,silver:.3}),e}function ul(){let e=ua();return e.jawless=!0,e.profile=[[0,0,.006,.005,.006,2],[.03,0,.022,.018,.018,2],[.12,0,.044,.046,.028,2],[.28,0,.062,.07,.034,2],[.45,0,.062,.064,.03,2],[.7,0,.044,.042,.018,2],[.88,0,.024,.022,.008,2],[1,0,.006,.006,.002,2]],e.eye=[.032,.36,.0125,.55],e.median=[W({from:.18,to:.84,height:.062,sweep:.5,tip:.75,round:.8}),W({from:.52,to:.9,ventral:!0,height:.036,sweep:.5,tip:.8,round:.8})],e.paired=[],e.tail={root:.86,upper:[.01,.05],fork:[.06,0],lower:[.01,-.05],round:.8},Object.assign(e.skin,{back:H(.3,.2,.13),flank:H(.6,.42,.3),belly:H(.7,.52,.4),accent:H(.1,.06,.04),pattern:V.stripe,patternAmount:.45,scale:0,thin:.72,myomeres:25,gills:[.1,.026,6,.2],rough:[.22,.4],finRays:40,finThin:.95,finColor:H(.62,.48,.36),finEdge:H(.4,.28,.2),iris:H(.25,.2,.12),pupil:.24,bands:[.24,.8]}),e.motion.wave=[1.15,.015,.1,1.5],e.motion.ripple=[.004,2.5],e}function dl(){let e=ul();return e.profile=[[0,0,.004,.004,.003,2],[.03,0,.012,.011,.008,2],[.12,0,.026,.028,.014,2],[.35,0,.05,.056,.02,2],[.6,0,.052,.056,.019,2],[.85,0,.03,.032,.01,2],[1,0,.004,.004,.002,2]],e.eye=[.02,.4,0,0],e.barbels=[.05,1],e.median=[W({from:.2,to:.96,height:.02,sweep:.3,tip:.95,round:.8}),W({from:.6,to:.96,ventral:!0,height:.018,sweep:.3,tip:.95,round:.8})],e.tail={root:.9,upper:[0,.03],fork:[.035,0],lower:[0,-.03],round:.8},Object.assign(e.skin,{myomeres:60,thin:.85,gills:[0,0,0,0],pattern:V.none,flank:H(.68,.46,.36),back:H(.5,.32,.24)}),e.motion.wave=[1.3,.03,.1,1.1],e}function eu(){let e=cl();return e.profile=[[0,-.008,.006,.006,.026,2.4],[.015,-.008,.014,.014,.046,2.5],[.07,-.008,.026,.024,.066,2.6],[.14,-.008,.034,.03,.078,2.5],[.19,-.004,.038,.034,.066,2.3],[.3,0,.05,.046,.074,2.3],[.45,0,.05,.046,.07,2.2],[.62,0,.042,.04,.048,2.1],[.8,0,.03,.028,.026,2],[.92,0,.02,.018,.012,2],[1,0,.006,.006,.003,2]],e.mouth=[.15,0,.6,.003],e.eye=[.1,.13,.0105,.8],e.teeth=18,e.toothSize=.0085,e.median=[],e.paired=[],e.limbs=[la({s:.24,q:.72,upper:.055,lower:.05,hand:.045,radius:.019,rays:1,droop:.35,sweep:.35}),la({s:.58,q:.78,upper:.05,lower:.045,hand:.04,radius:.016,rays:1,droop:.35,sweep:.5})],e.tail={root:.7,upper:[-.03,.05],fork:[.03,0],lower:[-.03,-.045],round:.9},Object.assign(e.skin,{back:H(.05,.055,.03),flank:H(.2,.18,.09),belly:H(.5,.42,.26),scale:.0125,scaleKind:ar.ganoid,operculum:[0,0,0,0],pattern:V.mottle,patternScale:17,limbColor:H(.17,.155,.08),pupil:.16}),e.motion.wave=[.9,.006,.075,1.8],e}var tu=`
uniform vec3 uSunDir;       // towards the sun, already refracted into the water
uniform vec3 uSunColor;     // just below the surface
uniform vec3 uWaterDeep;    // scattered light looking sideways and down
uniform vec3 uWaterUp;      // scattered light looking up
uniform vec3 uExtinction;   // beam attenuation per unit
uniform vec3 uScatter;      // how much sunlight each unit of water scatters towards us
uniform vec3 uKd;           // loss of daylight per unit of depth
uniform float uSurfaceY;
uniform float uCausticScale;// world units per caustic tile
uniform float uCausticGain;
uniform sampler2D tCaustics;

vec3 daylight(float y) { return exp(-uKd * max(uSurfaceY - y, 0.0)); }

/** Focused sunlight at a point: follow the sun ray back to the surface and look up the wave pattern. */
vec3 causticAt(vec3 p, float lod) {
  float depth = max(uSurfaceY - p.y, 0.0);
  vec2 uv = (p.xz + uSunDir.xz / max(uSunDir.y, 0.2) * depth) / uCausticScale;
  float e = 0.0035;
  vec3 c = vec3(textureLod(tCaustics, uv + e, lod).r, textureLod(tCaustics, uv, lod).r, textureLod(tCaustics, uv - e, lod).r);
  return mix(vec3(1.0), c, uCausticGain);
}

/** Radiance of open water in a direction, seen from height y. */
vec3 waterRadiance(vec3 d, float y) {
  float up = d.y * 0.5 + 0.5;
  vec3 c = mix(uWaterDeep, uWaterUp, smoothstep(0.25, 1.0, up) * up);
  float cosS = max(dot(d, uSunDir), 0.0);
  // Forward peak of underwater scattering.
  c += uSunColor * (0.018 * pow(cosS, 4.0) + 0.05 * pow(cosS, 24.0));
  return c * daylight(y);
}`,nu=`
varying vec2 vUv;
void main() { gl_FragColor = vec4(0.0, 0.0, 0.0, FAR_DEPTH); }`,ru=`
varying vec2 vUv;
uniform sampler2D tScene;
uniform mat4 uInvProj;
uniform mat4 uCamWorld;
uniform float uShaftRange;
uniform float uFrame;
${tu}
void main() {
  vec4 v = uInvProj * vec4(vUv * 2.0 - 1.0, 1.0, 1.0);
  vec3 vd = normalize(v.xyz / v.w);
  vec3 d = normalize((uCamWorld * vec4(vd, 0.0)).xyz);
  float z = texture2D(tScene, vUv).a;
  float dist = min(z / max(-vd.z, 0.05), uShaftRange);
  if (d.y > 0.0) dist = min(dist, max((uSurfaceY - cameraPosition.y) / d.y, 0.0));
  float dt = dist / float(STEPS);
  float j = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  float cosS = dot(d, uSunDir);
  const float g = 0.72;
  float phase = (1.0 - g * g) / pow(1.0 + g * g - 2.0 * g * cosS, 1.5) * 0.0796 + 0.02;
  vec3 acc = vec3(0.0);
  for (int i = 0; i < STEPS; i++) {
    float t = (float(i) + j) * dt;
    vec3 p = cameraPosition + d * t;
    vec3 c = causticAt(p, 1.0 + 1.6 * t / uShaftRange);
    // Sharpen: shafts are where waves focus light.
    acc += max(c - 0.55, 0.0) * 1.6 * daylight(p.y) * exp(-uExtinction * t) * dt;
  }
  gl_FragColor = vec4(acc * uSunColor * phase * uScatter, z);
}`,iu=`
varying vec2 vUv;
uniform sampler2D tScene;
uniform sampler2D tShafts;
uniform mat4 uInvProj;
uniform mat4 uCamWorld;
uniform float uShaftGain;
uniform vec4 uMurk;       // top of the murky layer, softness, attenuation, strength
uniform vec3 uMurkColor;
${tu}
/** How much of a layer lying below uMurk.x a view ray crosses. The logistic edge integrates exactly. */
float murkAlong(float y0, float dy, float dist) {
  float w = uMurk.y;
  float a = (y0 - uMurk.x) / w, b = a + dy * dist / w;
  if (abs(b - a) < 0.02) return dist / (1.0 + exp(clamp(a, -30.0, 30.0)));
  float sa = a > 30.0 ? a : log(1.0 + exp(max(a, -30.0)));
  float sb = b > 30.0 ? b : log(1.0 + exp(max(b, -30.0)));
  return max(0.0, dist - (sb - sa) * dist / (b - a));
}
void main() {
  vec4 s = texture2D(tScene, vUv);
  if (!(s.r + s.g + s.b < 1e4)) s = vec4(0.0, 0.0, 0.0, s.a); // one bad pixel must not spread through the blurs
  s.a = s.a < 1e4 ? max(s.a, 0.02) : 400.0;
  vec4 v = uInvProj * vec4(vUv * 2.0 - 1.0, 1.0, 1.0);
  vec3 vd = normalize(v.xyz / v.w);
  vec3 d = normalize((uCamWorld * vec4(vd, 0.0)).xyz);
  float dist = s.a / max(-vd.z, 0.05);
  vec3 T = exp(-uExtinction * dist);
  vec3 L = waterRadiance(d, cameraPosition.y + d.y * min(dist, 12.0) * 0.4);
  vec3 c = s.rgb * T + L * (1.0 - T) + texture2D(tShafts, vUv).rgb * uShaftGain;
  if (uMurk.w > 0.001) {
    float thick = murkAlong(cameraPosition.y, d.y, min(dist, 160.0));
    float k = 1.0 - exp(-thick * uMurk.z * uMurk.w);
    c = mix(c, uMurkColor * (0.5 + 0.5 * daylight(cameraPosition.y)), k);
  }
  gl_FragColor = vec4(c, s.a);
}`,au=`
uniform vec4 uWaves[WAVE_COUNT]; // kx, kz (cycles per tile), amplitude, phase speed
vec3 waveSlope(vec2 uv, float t) {
  vec3 s = vec3(0.0);
  for (int i = 0; i < WAVE_COUNT; i++) {
    vec4 w = uWaves[i];
    float ph = 6.2831853 * dot(w.xy, uv) + w.w * t;
    s.xy += w.xy * cos(ph) * w.z;
    s.z += sin(ph) * w.z;
  }
  return s;
}`,ou=`
uniform float uTime;
uniform float uFocal;
${au}
varying vec2 vOld, vNew;
void main() {
  vec2 uv = position.xy * 1.5 - 0.25; // overlap the edges so the result tiles
  vec2 s = waveSlope(uv, uTime).xy;
  vOld = uv;
  vNew = uv - s * uFocal;
  gl_Position = vec4(vNew * 2.0 - 1.0, 0.0, 1.0);
}`,su=`
varying vec2 vOld, vNew;
void main() {
  float a = length(dFdx(vOld)) * length(dFdy(vOld));
  float b = length(dFdx(vNew)) * length(dFdy(vNew));
  gl_FragColor = vec4(vec3(min(a / max(b, 1e-9), 14.0)), 1.0);
}`,cu=`
varying vec3 vW;
varying float vZ;
uniform float uTime;
uniform float uWaveTile;
uniform float uSteep;
uniform vec3 uSkyTop, uSkyLow, uSunAir, uSunAirDir;
${tu}
${au}
vec3 skyRadiance(vec3 d) {
  float h = max(d.y, 0.0);
  vec3 c = mix(uSkyLow, uSkyTop, pow(h, 0.45));
  // Thin cloud, so the window overhead is not a flat disc.
  vec2 q = d.xz / (h + 0.25) * 2.2;
  float cl = sin(q.x * 1.7 + sin(q.y * 2.3)) * sin(q.y * 1.3 + 1.7 * sin(q.x * 0.9)) + 0.5 * sin(q.x * 4.1 + q.y * 3.7 + sin(q.x * 3.0));
  c = mix(c, uSkyLow * 1.25, smoothstep(0.1, 1.1, cl) * 0.7);
  float s = max(dot(d, uSunAirDir), 0.0);
  return c + uSunAir * (pow(s, 900.0) * 14.0 + pow(s, 60.0) * 0.35 + pow(s, 6.0) * 0.06);
}
void main() {
  vec3 v = normalize(vW - cameraPosition);
  vec2 uv = vW.xz / uWaveTile;
  float far = smoothstep(20.0, 160.0, vZ);
  vec2 sl = waveSlope(uv, uTime).xy + waveSlope(uv.yx * 3.0 + 0.31, uTime * 1.7).yx * 0.6 * (1.0 - far);
  sl += waveSlope(mat2(0.8, 0.6, -0.6, 0.8) * uv * 8.0, uTime * 2.6).xy * 0.35 * (1.0 - smoothstep(15.0, 70.0, vZ));
  sl *= uSteep * (1.0 - 0.6 * far);
  vec3 n = normalize(vec3(-sl.x, 1.0, -sl.y));
  vec3 c;
  if (cameraPosition.y < uSurfaceY) {
    vec3 nd = -n;
    float cosI = clamp(dot(-v, nd), 0.0, 1.0);
    vec3 t = refract(v, nd, 1.333);
    float F = 1.0;
    if (dot(t, t) > 0.0) {
      float cosT = clamp(dot(t, n), 0.0, 1.0);
      float rs = (1.333 * cosI - cosT) / (1.333 * cosI + cosT);
      float rp = (cosI - 1.333 * cosT) / (cosI + 1.333 * cosT);
      F = clamp(0.5 * (rs * rs + rp * rp), 0.0, 1.0);
    }
    vec3 r = reflect(v, nd);
    vec3 inside = waterRadiance(r, uSurfaceY) * 0.9;
    c = mix(dot(t, t) > 0.0 ? skyRadiance(t) : vec3(0.0), inside, F);
  } else {
    float cosI = clamp(dot(-v, n), 0.0, 1.0);
    float F = 0.02 + 0.98 * pow(1.0 - cosI, 5.0);
    vec3 r = reflect(v, n);
    r.y = abs(r.y);
    c = mix(waterRadiance(refract(v, n, 0.75), uSurfaceY) * 1.2, skyRadiance(r), F);
  }
  gl_FragColor = vec4(c, vZ);
}`,lu=18,uu=class e{pipeline;spec;uniforms={uSunDir:{value:new k(0,1,0)},uSunColor:{value:new D(1,1,1)},uWaterDeep:{value:new D},uWaterUp:{value:new D},uExtinction:{value:new k},uScatter:{value:new k},uKd:{value:new k},uSurfaceY:{value:30},uCausticScale:{value:10},uCausticGain:{value:.8},tCaustics:{value:null}};murk={value:new A(-1e3,3,.1,0)};murkColor={value:new D(.01,.02,.012)};invProj={value:new ae};camWorld={value:new ae};waves={value:[]};background;medium;shafts;surface;causticRT;causticScene=new en;causticCam=new w(-1,1,1,-1,0,1);causticMat;sunAir=new k;constructor(t,n){this.pipeline=t,this.spec=n,this.waves.value=e.makeWaves();let r=t.quality.shadowSize>=2048?512:256;this.causticRT=new st(r,r,{type:et,format:ne,depthBuffer:!1,generateMipmaps:!0,minFilter:an,magFilter:re,wrapS:de,wrapT:de}),this.uniforms.tCaustics.value=this.causticRT.texture,this.causticMat=new it({vertexShader:ou,fragmentShader:su,defines:{WAVE_COUNT:lu},uniforms:{uTime:P.uTime,uFocal:{value:.034},uWaves:this.waves},depthTest:!1,depthWrite:!1,side:2,transparent:!0,blending:5,blendSrc:201,blendDst:201});let i=new oe(1,1,220,220);i.translate(.5,.5,0);let a=new S(i,this.causticMat);a.frustumCulled=!1,this.causticScene.add(a),this.background=ut(nu,{},{FAR_DEPTH:400 .toFixed(1)}),this.shafts=ut(ru,{...this.uniforms,tScene:{value:null},uInvProj:this.invProj,uCamWorld:this.camWorld,uShaftRange:{value:n.shaftRange},uFrame:{value:0}},{STEPS:Math.max(4,t.quality.shaftSteps)}),this.medium=ut(iu,{...this.uniforms,tScene:{value:null},tShafts:{value:null},uInvProj:this.invProj,uCamWorld:this.camWorld,uShaftGain:{value:n.shaftGain},uMurk:this.murk,uMurkColor:this.murkColor});let o=new it({side:1,defines:{WAVE_COUNT:lu},uniforms:{...this.uniforms,uTime:P.uTime,uEye:P.uEye,uWaves:this.waves,uWaveTile:{value:n.waveTile},uSteep:{value:n.steep},uSkyTop:{value:n.skyTop},uSkyLow:{value:n.skyLow},uSunAir:{value:n.sunColor},uSunAirDir:{value:this.sunAir}},vertexShader:`
        uniform vec3 uEye;
        uniform float uSurfaceY;
        varying vec3 vW;
        varying float vZ;
        void main() {
          vec3 w = vec3(position.x + uEye.x, uSurfaceY, position.z + uEye.z);
          vW = w;
          vec4 mv = viewMatrix * vec4(w, 1.0);
          vZ = -mv.z;
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:cu}),s=new rn(360,48);s.rotateX(-Math.PI/2),this.surface=new S(s,o),this.surface.frustumCulled=!1,this.apply()}static makeWaves(){let e=[],t=[.3,1.1,-.5,2,.75,-1.2,1.6,.05,-.85],n=0;for(let r=1;e.length<lu;r++){let i=1.3+r*.62,a=t[n%t.length]+n*2.399%.9,o=Math.round(Math.cos(a)*i),s=Math.round(Math.sin(a)*i);if(n++,o===0&&s===0)continue;let c=Math.hypot(o,s);e.push(new A(o,s,.62/(c*c),Math.sqrt(c)*.95*(n%2?1:-1)))}return e}apply(){let e=this.spec,t=this.uniforms;this.sunAir.set(...e.sun).normalize();let n=new tn(this.sunAir.x,this.sunAir.z).multiplyScalar(1/1.333);t.uSunDir.value.set(n.x,Math.sqrt(1-n.lengthSq()),n.y),t.uSunColor.value.copy(e.sunColor),t.uWaterDeep.value.copy(e.deep),t.uWaterUp.value.copy(e.up),t.uExtinction.value.set(...e.extinction),t.uScatter.value.set(...e.scatter),t.uKd.value.set(...e.kd),t.uSurfaceY.value=e.surfaceY,t.uCausticScale.value=e.causticScale,t.uCausticGain.value=e.causticGain}update(e){this.invProj.value.copy(e.projectionMatrixInverse),this.camWorld.value.copy(e.matrixWorld);let t=this.pipeline.renderer;t.setRenderTarget(this.causticRT),t.setClearColor(0,1),t.clear(!0,!1,!1),t.render(this.causticScene,this.causticCam)}environment(e){let t=new en,n=new S(new M(10,48,32),new it({side:1,uniforms:{...this.uniforms,uBounce:{value:e},uSkyTop:{value:this.spec.skyTop}},vertexShader:`varying vec3 vD; void main() { vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec3 vD; uniform vec3 uBounce, uSkyTop; ${tu}
          void main() {
            vec3 d = normalize(vD);
            vec3 c = waterRadiance(d, uSurfaceY) * 1.1;
            c += uSkyTop * smoothstep(0.62, 0.74, d.y) * 0.8;
            c += uSunColor * pow(max(dot(d, uSunDir), 0.0), 220.0) * 2.0;
            c = mix(c, uBounce, smoothstep(0.02, -0.5, d.y));
            gl_FragColor = vec4(c, 1.0);
          }`}));t.add(n);let r=new rt(this.pipeline.renderer),i=r.fromScene(t,.015);return r.dispose(),n.geometry.dispose(),n.material.dispose(),i.texture}dispose(){this.causticRT.dispose(),this.causticMat.dispose(),this.background.dispose(),this.medium.dispose(),this.shafts.dispose(),this.surface.geometry.dispose(),this.surface.material.dispose()}},du=e=>({uniforms:e.uniforms,fragmentPars:tu,material:`material.specularColor = vec3(0.014); material.specularColorBlended = mix(material.specularColor, diffuseColor.rgb, metalnessFactor);`,sun:`directLight.color *= causticAt(vWPos, 0.0) * daylight(vWPos.y);`}),ed=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},td=new D(1,.52,.26),nd=new D(.5,.68,1),rd=new D(1,1,1),id=new D;function ad(e,t,n,r){let i=ed(-.04,.34,e.sun),a=ed(-.14,.5,e.sun),o=e.sun<-.03,s=(e.day-.25)*Math.PI*2,c=o?.62:Math.max(.05,e.sun)*r,l=Math.sqrt(1-c*c);t.sun=o?[-.6*l,c,.8*l]:[Math.cos(s)*l*.85,c,(-.35-.4*(1-Math.abs(Math.cos(s))))*l],id.setRGB(1,1,1).lerp(td,(1-ed(.08,.62,e.sun))*.8),o?t.sunColor.copy(n.sunColor).multiply(nd).multiplyScalar(.15*ed(-.03,-.3,e.sun)):t.sunColor.copy(n.sunColor).multiply(id).multiplyScalar(i);let u=.16+.84*a;return t.deep.copy(n.deep).multiplyScalar(u),t.up.copy(n.up).multiplyScalar(u),o||t.up.multiply(id.lerp(rd,.45)),t.skyTop.copy(n.skyTop).multiplyScalar(.07+.93*a),t.skyLow.copy(n.skyLow).multiplyScalar(.07+.93*a),o||t.skyLow.multiply(id),{amb:u,glow:a}}var od=18,sd=42,cd=class{pipeline;mesh;amount={value:0};scale={value:1};constructor(e,t,n=18e3){this.pipeline=e;let r=new ee;r.setAttribute(`position`,new T([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),r.setIndex([0,1,2,0,2,3]);let i=new Float32Array(n*4);for(let e=0;e<i.length;e++)i[e]=Math.random();r.setAttribute(`aSeed`,new E(i,4)),r.instanceCount=n;let a=new it({transparent:!0,depthTest:!1,depthWrite:!1,side:2,blending:5,blendEquation:100,blendSrc:201,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201,uniforms:{...P,tScene:{value:null},uResolution:e.resolution,uSky:{value:t},uAmount:this.amount,uScale:this.scale},vertexShader:`
        attribute vec4 aSeed;
        uniform float uTime, uAmount, uScale;
        uniform vec3 uEye;
        uniform vec2 uResolution;
        varying vec2 vP;
        varying float vZ, vA;
        void main() {
          float w = aSeed.w;
          vec3 fall = vec3(3.2, -${sd.toFixed(1)}, 1.4) * (0.82 + 0.36 * w);
          vec3 p = mod(aSeed.xyz * ${36 .toFixed(1)} + fall * uTime - uEye / uScale + ${od.toFixed(1)}, ${36 .toFixed(1)}) - ${od.toFixed(1)};
          vec3 at = uEye + p * uScale, along = fall * 0.0095 * uScale;
          float near = distance(at, cameraPosition) / uScale;
          vec4 a = projectionMatrix * viewMatrix * vec4(at - along, 1.0), b = projectionMatrix * viewMatrix * vec4(at + along, 1.0);
          vec2 line = (b.xy / max(b.w, 0.01) - a.xy / max(a.w, 0.01)) * uResolution, side = normalize(vec2(-line.y, line.x) + 1e-4);
          vec4 mid = position.y < 0.0 ? a : b;
          vZ = mid.w;
          // Never thinner than a pixel: far drops get fainter instead.
          float px = 0.0115 * uScale * projectionMatrix[1][1] * uResolution.y * 0.5 / max(vZ, 0.1), wide = max(px, 0.75);
          mid.xy += side * position.x * wide / uResolution * 2.0 * mid.w;
          gl_Position = mid;
          vP = position.xy;
          vA = min(px / wide, 1.0) * step(aSeed.x * 0.999, uAmount) * smoothstep(1.2, 3.4, near) * (1.0 - smoothstep(${(od*.7).toFixed(1)}, ${od.toFixed(1)}, length(p)));
          if (vA < 0.004 || at.y < 0.05 || a.w < 0.1 || b.w < 0.1) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        }`,fragmentShader:`
        uniform sampler2D tScene;
        uniform vec2 uResolution;
        uniform vec3 uSky;
        varying vec2 vP;
        varying float vZ, vA;
        void main() {
          float z = texture2D(tScene, gl_FragCoord.xy / uResolution).a;
          float a = vA * (1.0 - vP.x * vP.x) * (1.0 - pow(abs(vP.y), 3.0)) * smoothstep(-0.2, 0.2, z - vZ) * 0.62;
          // A drop is a lens: it shows the sky upside down, brighter than what is behind it.
          gl_FragColor = vec4(uSky * 1.15 * a, a * 0.8);
        }`});this.mesh=new S(r,a),this.mesh.frustumCulled=!1,this.mesh.layers.set(ct.particles),this.mesh.visible=!1}from(e){this.scale.value=Math.max(1,e/16)}update(e){this.mesh.visible=e&&this.amount.value>.01,this.mesh.material.uniforms.tScene.value=this.pipeline.sceneTexture}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}};function ld(){let e=da();return e.profile=[[0,.004,.01,.01,.018,2.2],[.03,.004,.032,.028,.044,2.2],[.09,.002,.045,.036,.058,2.3],[.17,0,.044,.034,.05,2.2],[.3,0,.05,.038,.066,2.2],[.5,0,.046,.034,.058,2.2],[.75,0,.032,.024,.036,2.1],[.92,0,.018,.014,.018,2],[1,.002,.006,.006,.006,2]],e.segments=[.16,.95,14],e.step=.0045,e.eyes={s:.075,q:.34,radius:.026,stalk:.034,count:1,flat:.8},e.flaps={from:.18,to:.88,count:13,span:.225,overlap:3,droop:.06,lag:.62},e.frontal={kind:`comb`,s:.025,q:.6,length:.25,radius:.024,spines:2,spineLength:.05},e.tail={kind:`fan`,length:.14,width:.06},e.cone=.034,Object.assign(e.skin,{back:H(.2,.05,.03),flank:H(.42,.14,.07),belly:H(.6,.42,.3),accent:H(.07,.015,.012),bands:[.3,.68],pattern:V.bars,patternScale:17.7,patternAmount:.5,rough:[.24,.46],thin:.16,finRays:16,finThin:.85,finColor:H(.55,.2,.09),finEdge:H(.12,.03,.03),limbColor:H(.45,.15,.07),limbJoints:13,limbThin:.25,iris:H(.1,.04,.02),hard:H(.5,.26,.14)}),e.motion.flap=[.62,1.4,.05,.016],e.motion.wave=[.5,.004,.01,1.2],e.motion.grab=[.5,.95],e}function ud(){let e=da();return e.profile=[[0,-.02,.006,.004,.08,2.2],[.015,-.02,.02,.006,.18,2.2],[.08,-.02,.05,.008,.285,2.2],[.24,-.02,.08,.01,.345,2.2],[.32,-.02,.076,.01,.335,2.2],[.6,-.02,.064,.01,.29,2.2],[.8,-.02,.048,.008,.215,2.2],[.94,-.02,.028,.006,.13,2.2],[1,-.02,.008,.004,.06,2.2]],e.segments=[.3,.93,11],e.step=.015,e.lobes=.92,e.pleural=.075,e.genal=.38,e.eyes={s:.15,q:.17,radius:.026,stalk:0,count:1,flat:1.1},e.legs=eo({from:.22,to:.84,count:12,length:.24,radius:.0105,joints:6,tuck:.95,taper:[.9,.5]}),e.antennae=.5,Object.assign(e.skin,{back:H(.16,.1,.055),flank:H(.24,.16,.085),belly:H(.4,.3,.2),accent:H(.06,.035,.02),pattern:V.mottle,patternScale:9,patternAmount:.5,tubercle:.013,rough:[.26,.5],ringRelief:2.2,limbColor:H(.35,.24,.14),limbJoints:6,limbThin:.4,iris:H(.1,.09,.07),hard:H(.24,.16,.09),thin:.06}),e.motion.wave=[.4,0,.004,1],e.motion.leg=[.34,.22,.4],e}function dd(){let e=da();return e.profile=[[0,0,.008,.008,.016,2.2],[.03,0,.03,.022,.05,2.3],[.12,0,.05,.034,.078,2.4],[.2,0,.052,.034,.08,2.4],[.4,0,.05,.034,.076,2.3],[.7,0,.036,.026,.05,2.2],[.92,0,.02,.016,.024,2.2],[1,0,.008,.008,.012,2.2]],e.segments=[.2,.96,16],e.step=.006,e.eyes={s:.045,q:.34,radius:.021,stalk:.016,count:1,flat:.95},e.flaps={from:.24,to:.9,count:13,span:.13,overlap:1.7,droop:.42,lag:.55},e.legs=eo({from:.22,to:.72,count:9,length:.17,radius:.0085,joints:6,tuck:.6,taper:[.9,.7]}),e.frontal={kind:`comb`,s:.03,q:.62,length:.17,radius:.017,spines:2,spineLength:.028},e.tail={kind:`fan`,length:.1,width:.045},Object.assign(e.skin,{back:H(.05,.1,.11),flank:H(.14,.24,.23),belly:H(.46,.44,.34),accent:H(.4,.2,.06),bands:[.34,.66],pattern:V.spots,patternScale:22,patternAmount:.4,rough:[.2,.42],thin:.15,finColor:H(.24,.34,.3),finEdge:H(.42,.2,.07),finThin:.85,limbColor:H(.24,.27,.2),limbJoints:8,limbThin:.35,iris:H(.12,.05,.02),hard:H(.42,.28,.14)}),e}function ef(){let e=da();return e.profile=[[0,0,.006,.006,.05,2.6],[.015,0,.022,.014,.085,2.7],[.08,0,.044,.026,.104,2.8],[.17,0,.05,.032,.108,2.7],[.3,0,.054,.036,.122,2.5],[.42,0,.05,.034,.116,2.4],[.58,0,.038,.028,.08,2.3],[.75,0,.028,.022,.05,2.2],[.92,0,.02,.017,.034,2.2],[1,0,.014,.012,.024,2.2]],e.segments=[.17,.965,12],e.step=.0075,e.pleural=.016,e.eyes={s:.05,q:.27,radius:.017,stalk:0,count:1,flat:.85},e.legs=eo({from:.055,to:.12,count:4,length:.27,radius:.0115,joints:7,tuck:.24,taper:[.72,1]}),e.paddles=G({s:.145,q:.66,chord:.074,span:.34}),e.frontal={kind:`pincer`,s:.03,q:.68,length:.24,radius:.0125,spines:9,spineLength:.009},e.tail={kind:`plate`,length:.12,width:.046},Object.assign(e.skin,{back:H(.07,.05,.03),flank:H(.2,.13,.065),belly:H(.42,.3,.17),accent:H(.03,.02,.014),bands:[.36,.62],pattern:V.mottle,patternScale:11,patternAmount:.55,scale:0,tubercle:.009,rough:[.2,.44],thin:.05,ringRelief:1.6,finRays:0,finThin:.3,finColor:H(.22,.14,.07),limbColor:H(.27,.17,.08),limbJoints:7,limbThin:.12,iris:H(.12,.09,.05),hard:H(.32,.2,.1)}),e.motion.wave=[.55,.003,.02,1.6],e.motion.leg=[.5,.24,.5],e.motion.grab=[.35,.55],e}function tf(){let e=da();return e.profile=[[0,0,.012,.01,.03,2.3],[.03,0,.05,.026,.09,2.3],[.16,0,.1,.044,.15,2.3],[.36,0,.1,.046,.15,2.2],[.42,0,.08,.04,.115,2.2],[.55,0,.11,.05,.175,2.2],[.78,0,.1,.046,.17,2.2],[.95,0,.045,.024,.08,2.2],[1,0,.01,.01,.02,2.2]],e.segments=[.44,.97,8],e.step=.009,e.eyes={s:.05,q:.18,radius:.017,stalk:0,count:2,flat:1},e.legs=eo({from:.13,to:.36,count:4,length:.72,radius:.026,joints:6,tuck:.02,taper:[.9,1.1]}),e.frontal={kind:`claw`,s:.03,q:.6,length:.17,radius:.026,spines:3,spineLength:.012},Object.assign(e.skin,{back:H(.07,.04,.022),flank:H(.17,.09,.045),belly:H(.32,.2,.11),accent:H(.03,.018,.012),pattern:V.mottle,patternScale:8,patternAmount:.5,compound:0,pupil:.4,tubercle:.013,rough:[.3,.56],ringRelief:2,thin:.04,limbColor:H(.24,.13,.06),limbJoints:6,limbThin:.12,iris:H(.02,.015,.01),hard:H(.1,.05,.03)}),e.motion.wave=[.5,0,.004,1],e.motion.leg=[.4,.34,.35],e}var nf=new Map;function rf(e){let t=new DataView(e).getUint32(0,!0),{parts:n}=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),r=4+t;return n.map(t=>{let[n,i]=t.lods.map(n=>{let i=new Uint16Array(e,r+n.pos,n.verts*4),a=new Float32Array(n.verts*3);for(let e=0;e<n.verts;e++)a[e*3]=(i[e*4]/65535-.5)*t.size[0],a[e*3+1]=i[e*4+1]/65535*t.size[1],a[e*3+2]=(i[e*4+2]/65535-.5)*t.size[2];let o=new Int8Array(e,r+n.nor,n.verts*4),s=new Float32Array(n.verts*3);for(let e=0;e<n.verts;e++)for(let t=0;t<3;t++)s[e*3+t]=o[e*4+t]/127;let c=new Uint16Array(e,r+n.uv,n.verts*2),l=new Float32Array(n.verts*2);for(let e=0;e<l.length;e++)l[e]=e%2?1-c[e]/65535*4:c[e]/65535*4;let u=new ce;return u.setAttribute(`position`,new j(a,3)),u.setAttribute(`normal`,new j(s,3)),u.setAttribute(`uv`,new j(l,2)),u.setIndex(new j(new Uint16Array(e,r+n.idx,n.indices).slice(),1)),u});return{name:t.name,size:t.size,near:n,far:i}})}function af(e){let t=nf.get(e);return t||(t=fetch(`${ue}mesh/${e}.bin`).then(t=>{if(!t.ok)throw Error(`Could not load ${e}: ${t.status}`);return t.arrayBuffer()}).then(rf),nf.set(e,t)),t}var of=new k,sf=new ae,cf=class n{nearLod;sets=[];mats=[];sizes=[];constructor(e){this.nearLod=e}static async create(r,i,a,s,c={}){let[l,u]=await Promise.all([af(i),ot(i)]),d=new n(c.nearLod??1),f=o(e(a,p(u.color,u.detail,{...c.tint?{tint:c.tint}:{},desaturate:c.desaturate??0,relief:c.relief??1,cutout:c.cutout??!1}),c.extra??{},{cut:!0})),h=m(new x({roughness:1,metalness:0,side:c.cutout?2:0}),f),g=t(f);d.mats.push(h,g);for(let e of l){d.sizes.push(e.size);let t=e=>{let t=new C(e,h,s);return t.instanceMatrix.setUsage(b),t.setColorAt(0,new D(1,1,1)),t.instanceColor.setUsage(b),t.customDepthMaterial=g,t.castShadow=c.cast??!0,t.receiveShadow=!0,t.frustumCulled=!1,t.count=0,t.layers.set(ct.opaque),r.add(t),t};d.sets.push({near:t(e.near),far:t(e.far)})}return d}draw(e,t,n){let r=P.uEye.value;for(let e of this.sets)e.near.count=e.far.count=0;for(let i of e){of.set(r.x+cn(i.pos.x-r.x,n),i.pos.y,r.z+cn(i.pos.z-r.z,n));let e=t.lod(of,i.size);if(e<0)continue;let a=this.sets[i.part%this.sets.length],o=e<=this.nearLod?a.near:a.far,s=o.count;s>=o.instanceMatrix.count||(o.count=s+1,o.setMatrixAt(s,sf.compose(of,i.quat,i.scale)),o.setColorAt(s,i.tint))}for(let e of this.sets)for(let t of[e.near,e.far])t.visible=t.count>0,t.instanceMatrix.needsUpdate=!0,t.instanceColor.needsUpdate=!0}dispose(){for(let e of this.sets)for(let t of[e.near,e.far])t.removeFromParent(),t.dispose();for(let e of this.mats)e.dispose()}},lf=new k(0,1,0),uf=class{pipeline;scene;layout;light;rng;sight=new ts;stones=[];growths=[];n=new k;tile;constructor(e,t,n,r,i=new F(77)){this.pipeline=e,this.scene=t,this.layout=n,this.light=r,this.rng=i,this.tile=n.field.size}stand(e,t,n,r){return this.layout.field.normal(e,t,this.n),d(this.n.clone().lerp(lf,1-n).normalize(),r)}async stone(e,t,n,r){let i=await cf.create(this.scene,e,this.light,t,n);this.stones.push({s:i,items:r(i)})}grow(e,t,n=512,r=.4){return this.lay(es(e),t,{texture:n,lean:r})}async lay(e,t,n={}){if(!t.length)return;let{rng:r}=this,i=t.map(({x:e,y:t,z:n,size:r,spin:i})=>({x:e,y:t,z:n,size:r,spin:i})),a=await ns.create(this.pipeline,this.scene,e,i.length,{...this.light,cut:!0,land:!0},n.texture??512),o=i.map((e,t)=>{let i=ri();return i.amp=0,i.size=e.size,i.quat.copy(this.stand(e.x,e.z,n.lean??.4,e.spin)),i.tint.setRGB(.82+.36*r.next(),.84+.32*r.next(),.82+.36*r.next()),n.set?.(i,e,t),i});this.growths.push({flock:a,poses:o,home:i.map(e=>new k(e.x,e.y,e.z)),...n.stir?{stir:n.stir}:{}})}planted(e,t,n){return this.layout.rocks.filter(r=>r.kind===e&&r.variant%t===n)}strewn(e,t,n,r=-1e9,i=1e9){let{rng:a,tile:o}=this,{field:s,rocks:c}=this.layout,l=[],u=0,d=0;for(let f=0;f<e;f++){if(f%7==0)for(let e=0;e<30;e++){u=a.range(-o/2,o/2),d=a.range(-o/2,o/2);let e=s.height(u,d);if(e>r&&e<i)break}let e=u+a.gauss()*n,p=d+a.gauss()*n,m=s.height(e,p);m>i||sn(this.layout,e,p,.5)||c.some(t=>t.r>0&&Math.hypot(cn(e-t.x,o),cn(p-t.z,o))<t.r*.9)||l.push({x:e,y:m-.02,z:p,size:t[0]+(t[1]-t[0])*a.next()**1.7,spin:a.range(0,6.28)})}return l}draw(e){let{sight:t,tile:n}=this,r=P.uEye.value;t.look(e,this.pipeline.height);for(let{s:e,items:r}of this.stones)e.draw(r,t,n);for(let e of this.growths)e.flock.begin(),e.poses.forEach((i,a)=>{let o=e.home[a];e.stir?.(i,P.uTime.value,a),i.pos.set(r.x+cn(o.x-r.x,n),o.y,r.z+cn(o.z-r.z,n)),e.flock.add(i,t)}),e.flock.end()}dispose(){for(let{s:e}of this.stones)e.dispose();for(let e of this.growths)e.flock.dispose()}},Z=(e,t,n)=>new D(e,t,n),df=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},ep={seafloor:{water:{sunColor:Z(1,.94,.82).multiplyScalar(5.4),deep:Z(.016,.085,.082),up:Z(.1,.38,.35),extinction:[.024,.0125,.0145],scatter:[.011,.0155,.014],kd:[.004,.0012,.0015],causticScale:58,causticGain:.62,shaftGain:.7,shaftRange:80,waveTile:120,steep:.05,skyTop:Z(.42,.62,.92),skyLow:Z(.95,.9,.82)},noon:.86,ground:{scan:`brown_mud_03`,repeat:23,tint:Z(.98,.94,.56),desaturate:.45,relief:1.1,roughness:[.34,.75],under:{scan:`aerial_beach_01`,repeat:15,tint:Z(1.5,1.26,.92),relief:.9,mask:`1.0 - texture2D(tMat, vWPos.xz / uTile).r`}},ambient:1.6,bounce:Z(.1,.1,.06),exposure:1.28,dust:{count:800,brightness:.8,size:[.008,.07],a:Z(.9,1,.85),b:Z(1,.9,.7)},aperture:.007},cambrian:{water:{sunColor:Z(.92,.98,.95).multiplyScalar(4.7),deep:Z(.006,.066,.108),up:Z(.045,.32,.42),extinction:[.036,.0152,.0135],scatter:[.0105,.0165,.018],kd:[.012,.003,.0024],causticScale:30,causticGain:.5,shaftGain:.85,shaftRange:78,waveTile:84,steep:.05,skyTop:Z(.35,.6,1),skyLow:Z(.8,.95,1.08)},noon:.8,ground:{scan:`damp_beach_sand`,repeat:34,tint:Z(1.75,1.72,1.5),desaturate:.35,relief:1.5,roughness:[.55,1],under:{scan:`coral_mud_01`,repeat:24,tint:Z(.62,.6,.5),relief:1.1,mask:`smoothstep(0.5, 0.74, vnoise(vWPos.xz * 0.055 + 3.7) * 0.7 + vnoise(vWPos.xz * 0.19) * 0.3)`}},ambient:1.65,bounce:Z(.12,.13,.11),exposure:1.32,dust:{count:1e3,brightness:.9,size:[.006,.055],a:Z(.8,1,1),b:Z(1,.95,.8)},aperture:.005},reef:{water:{sunColor:Z(1,.95,.85).multiplyScalar(5.2),deep:Z(.006,.085,.15),up:Z(.05,.4,.56),extinction:[.05,.0165,.0135],scatter:[.012,.018,.0205],kd:[.011,.003,.0022],causticScale:21,causticGain:.85,shaftGain:1,shaftRange:75,waveTile:70,steep:.055,skyTop:Z(.35,.62,1.05),skyLow:Z(.8,.95,1.1)},noon:.88,ground:{scan:`aerial_beach_01`,repeat:30,tint:Z(1.55,1.42,1.2),desaturate:.25,relief:1,roughness:[.55,1],under:{scan:`coral_mud_01`,repeat:17,tint:Z(.72,.66,.52),relief:1.25,mask:`smoothstep(2.0, 7.5, vWPos.y + 7.0 * (vnoise(vWPos.xz * 0.12) - 0.5) + 4.0 * (vnoise(vWPos.xz * 0.47) - 0.5))`}},ambient:1.7,bounce:Z(.12,.13,.1),exposure:1.25,dust:{count:900,brightness:.9,size:[.006,.05],a:Z(.8,1,1),b:Z(1,.95,.8)},aperture:.004}};async function tp(t,n,r,i){let a=await ot(t.scan);return e(n,{uniforms:{tUnderC:{value:a.color},tUnderN:{value:a.detail},uUnder:{value:new tn(1/t.repeat,t.relief)},uUnderTint:{value:t.tint},tMat:{value:r}},fragmentPars:`uniform sampler2D tUnderC, tUnderN, tMat; uniform vec2 uUnder; uniform vec3 uUnderTint;`,albedo:`
      {
        float bare = ${t.mask};
        vec4 uc = texture2D(tUnderC, vWPos.xz * uUnder.x), ud = texture2D(tUnderN, vWPos.xz * uUnder.x);
        ${i?`
        // Skin of the mat: green on top, a rim of purple bacteria where it is torn, black sulfide below.
        float grit = vnoise(vWPos.xz * 1.9) * 0.6 + vnoise(vWPos.xz * 5.3) * 0.4;
        float edge = bare + (grit - 0.5) * 0.42 + (uc.a - gCol.a) * 0.25;
        float k = smoothstep(0.56, 0.7, edge);
        float rim = smoothstep(0.4, 0.56, edge) * (1.0 - k);
        float age = vnoise(vWPos.xz * 0.043 + 9.0);
        diffuseColor.rgb *= mix(vec3(0.66, 1.0, 0.42), vec3(1.25, 0.82, 0.62), smoothstep(0.3, 0.75, age));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.13, 0.035, 0.055), rim * 0.75);`:`
        float k = smoothstep(0.32, 0.62, bare + (uc.a - gCol.a) * 0.5);`}
        vec3 un = normalize(baseN + vec3(ud.x * 2.0 - 1.0, 0.0, ud.y * 2.0 - 1.0) * uUnder.y);
        diffuseColor.rgb = mix(diffuseColor.rgb, uc.rgb * uc.rgb * uUnderTint, k);
        gN = normalize(mix(gN, un, k));
        gDet = mix(gDet, ud, k);
      }`})}var np=new k(0,1,0);async function rp(t,n,r,i,o){let c=ep[r],{field:l}=i,u=l.size,d=new F(77),p={...c.water,sunColor:c.water.sunColor.clone(),deep:c.water.deep.clone(),up:c.water.up.clone(),skyTop:c.water.skyTop.clone(),skyLow:c.water.skyLow.clone(),sun:[.4,.85,-.36],surfaceY:o+.4},m=new uu(t,p),h=du(m);n.environment=m.environment(c.bounce),n.environmentIntensity=c.ambient;let _=new ie(0xffffff,1);_.castShadow=!0,_.shadow.mapSize.setScalar(t.quality.shadowSize),Object.assign(_.shadow.camera,{left:-32,right:32,top:32,bottom:-32,near:1,far:260}),_.shadow.bias=-9e-4,_.shadow.normalBias=.05,_.layers.enableAll(),n.add(_,_.target);let y=new v(new Uint8Array(4096).fill(255),64,64,g);y.wrapS=y.wrapT=de,y.magFilter=y.minFilter=re,y.needsUpdate=!0;let[b,ee]=await Promise.all([ot(c.ground.scan),tp(c.ground.under,h,y,r===`seafloor`)]),x=i.rocks.filter(e=>e.kind===`print`),S=x.length?e(ee,{uniforms:{uPrint:{value:x.map(e=>new A(e.x,e.z,e.spin,e.size))}},fragmentPars:`uniform vec4 uPrint[${x.length}];`,albedo:`
      for (int i = 0; i < ${x.length}; i++) {
        vec2 d = vWPos.xz - uPrint[i].xy;
        d -= uTile * floor(d / uTile + 0.5);
        float L = uPrint[i].w;
        if (dot(d, d) > L * L * 0.4) continue;
        float c = cos(uPrint[i].z), s = sin(uPrint[i].z);
        vec2 q = vec2(c * d.x - s * d.y, s * d.x + c * d.y) / L;
        q += 0.012 * (vec2(vnoise(vWPos.xz * 1.7), vnoise(vWPos.zx * 1.9)) - 0.5);
        float half_ = 0.4 * sqrt(max(0.0, 1.0 - pow(abs(q.x * 2.0), 2.5))) * (1.0 + 0.24 * q.x);
        float e = half_ - abs(q.y), in_ = smoothstep(-0.004, 0.03, e), lip = smoothstep(-0.05, -0.012, e) * smoothstep(0.022, -0.006, e);
        // Older prints are already growing over.
        float fresh = 0.35 + 0.65 * float(i + 1) / ${x.length}.0;
        float rib = (q.x - 0.5 * abs(q.y) * (0.4 - q.x)) * 34.0 * 6.2832;
        vec2 px = fwidth(q);
        float seen = in_ * fresh * smoothstep(0.02, 0.006, max(px.x, px.y));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(dot(diffuseColor.rgb, vec3(0.4, 0.5, 0.1))) * vec3(1.55, 1.24, 0.86) * (0.86 + 0.2 * sin(rib) * seen), in_ * 0.82 * fresh);
        diffuseColor.rgb *= 1.0 - 0.42 * lip * fresh;
        vec3 ax = vec3(c, 0.0, -s), ay = vec3(s, 0.0, c);
        gN = normalize(gN + ax * cos(rib) * 0.42 * seen + ay * sign(q.y) * (lip * 0.7 + exp(-abs(q.y) * 60.0) * in_ * 0.5) * fresh);
      }`}):ee,C=await s.create({field:l,color:b.color,detail:b.detail,repeat:c.ground.repeat,tint:c.ground.tint,desaturate:c.ground.desaturate,relief:c.ground.relief,roughness:c.ground.roughness,far:190,close:.85,hooks:S});C.mesh.layers.set(ct.opaque),m.surface.layers.set(ct.opaque),n.add(C.mesh,m.surface);let w=new uf(t,n,i,h,d),{sight:te}=w;te.range=Math.min(u/2,3.6/Math.min(...c.water.extinction));let T=i.rocks.filter(e=>e.kind===`rock`),E=[];T.length&&E.push(w.stone(`rock_moss_set_01`,32,{tint:r===`reef`?Z(3.1,2.8,2.4):Z(2.6,2.6,2.5),desaturate:.5,relief:1.1},e=>T.map(t=>{let n=t.variant%e.sizes.length,[r,i,a]=e.sizes[n],o=t.size*.98/Math.max(r,a);return{pos:new k(t.x,t.y,t.z),quat:w.stand(t.x,t.z,.3,t.spin),scale:new k(o,t.size*.62/i,o),size:t.size,part:n,tint:new D().setScalar(.8+.4*d.next())}})));let ne=r===`seafloor`?90:r===`cambrian`?230:330;E.push(w.stone(`namaqualand_stones_01`,90,{tint:r===`reef`?Z(1.5,1.4,1.25):Z(1.15,1.12,1),desaturate:.35,cast:!1,nearLod:0},e=>Array.from({length:ne},()=>{let t=d.range(-u/2,u/2),n=d.range(-u/2,u/2),r=d.int(e.sizes.length),i=.35+1.5*d.next()**3,a=i/Math.max(...e.sizes[r]);return{pos:new k(t,l.height(t,n)-i*.12,n),quat:w.stand(t,n,1,d.range(0,6.28)),scale:new k(a,a,a),size:i,part:r,tint:new D().setScalar(.6+.6*d.next())}})));let ae=(e,t)=>new D().setScalar(e+t*d.next()),oe=i.rocks.filter(e=>e.kind===`dropstone`);oe.length&&E.push(w.stone(`namaqualand_boulder_04`,8,{tint:Z(1.5,1.32,1.26),desaturate:.35,relief:1.1},e=>oe.map(t=>{let[n,,r]=e.sizes[0],i=t.size/Math.max(n,r);return{pos:new k(t.x,t.y,t.z),quat:w.stand(t.x,t.z,.3,t.spin),scale:new k(i,i*.95,i),size:t.size,part:0,tint:ae(.7,.4)}})));let ce=i.rocks.filter(e=>e.kind===`driftwood`);ce.length&&E.push(w.stone(`dead_tree_trunk_02`,8,{tint:Z(.8,.72,.6),desaturate:.25},e=>ce.map(t=>{let n=t.size/e.sizes[0][0];return{pos:new k(t.x,t.y,t.z),quat:new se().setFromAxisAngle(new k(0,1,0),t.spin),scale:new k(n,n*.7,n*.7),size:t.size,part:0,tint:ae(.6,.4)}}))),await Promise.all(E);let O=new se,ue=new k(1,0,0);if(r===`seafloor`){for(let[e,t]of[17,13,21].entries())await w.grow(()=>ss(61+e,t),w.planted(`grove`,3,e));for(let e=0;e<2;e++)await w.grow(()=>uc(64+e),w.planted(`rope`,2,e),256);for(let e=0;e<2;e++)await w.grow(()=>dc(66+e),w.planted(`stromatolite`,2,e),1024,.2);await w.grow(os,x.slice(-1).map(e=>({...e,y:e.y+e.size*.02})),1024,1),await w.grow(()=>ic(21,{blades:13,width:.022,tint:[.42,.3,.2]}),w.strewn(46,[6,15],9),256),await w.grow(()=>ic(22,{blades:26,width:.012,fork:!0,tint:[.16,.22,.07]}),w.strewn(40,[2.4,6],7),256)}else if(r===`cambrian`){for(let e=0;e<2;e++)await w.grow(()=>el(71+e),w.planted(`cup`,2,e),1024,.3);await w.grow(()=>ls(73,{tubes:3,slim:2.3,tint:[.56,.46,.3]}),w.planted(`spire`,2,0),512,.15),await w.grow(()=>ls(74,{tubes:5,slim:3,tint:[.62,.34,.16]}),w.planted(`spire`,2,1),512,.15),await w.lay(uo(ud),w.planted(`moult`,1,0),{lean:1,set:(e,t,n)=>{n%3==0&&e.quat.multiply(O.setFromAxisAngle(ue,Math.PI*.93)),e.pitch=.25*Math.sin(n*2.1),e.tuck=1,e.tint.setRGB(2.1,1.85,1.5).multiplyScalar(.8+.35*d.next()),t.y+=t.size*(n%3==0?.12:.05)}}),await w.lay(uo(ld),w.planted(`carcass`,1,0),{texture:2048,lean:.8,set:(e,t)=>{e.quat.multiply(O.setFromAxisAngle(ue,.85)),Object.assign(e,{yaw:.35,pitch:-.12,grab:.15,jaw:.3}),e.tint.setRGB(1.08,.98,.94),t.y+=t.size*.1}}),await w.grow(()=>ls(31,{tubes:6,slim:1.35,tint:[.62,.4,.13]}),w.planted(`sponge`,3,0)),await w.grow(()=>ls(32,{tubes:2,slim:1.1,tint:[.5,.42,.3]}),w.planted(`sponge`,3,1)),await w.grow(()=>ls(34,{tubes:9,slim:2.3,tint:[.5,.2,.12]}),w.planted(`sponge`,3,2)),await w.grow(()=>ic(35,{blades:30,width:.014,fork:!0,tint:[.3,.09,.08]}),w.planted(`tube`,2,0),256),await w.grow(()=>ic(36,{blades:15,width:.045,tint:[.18,.24,.07]}),w.planted(`tube`,2,1),256),await w.grow(()=>ic(37,{blades:22,width:.018,fork:!0,tint:[.2,.2,.06]}),w.strewn(80,[1.2,3.4],6),256)}else{for(let e=0;e<2;e++)await w.grow(()=>tl(81+e),w.planted(`orthocone`,2,e),512,.9);if(await w.lay(e=>rl(co(al)(e),.355),w.planted(`skull`,1,0),{texture:2048,lean:.8,set:(e,t)=>{e.quat.multiply(O.setFromAxisAngle(ue,.42)),e.jaw=.34,e.tint.setRGB(1.1,1.05,1),t.y+=t.size*.095}}),ce.length){let e=(await af(`dead_tree_trunk_02`))[0],t=e.near.getAttribute(`position`),n=new k,r=new se,i=n=>{let r=-1,i=0;for(let a=0;a<t.count;a++)Math.abs(t.getX(a)/e.size[0]-n)<.015&&t.getY(a)>r&&([r,i]=[t.getY(a),t.getZ(a)]);return[Math.max(0,r),i]},a=[-.36,-.14,.12,.3].map(t=>[t*e.size[0],...i(t)]);await w.grow(()=>ec(49,14),ce.flatMap(t=>a.map(([i,a,o],s)=>{let c=t.size/e.size[0];return n.set(i*c,a*c*.7-.25,o*c*.7).applyQuaternion(r.setFromAxisAngle(np,t.spin)),{x:t.x+n.x,y:t.y+n.y,z:t.z+n.z,size:t.size*(.2+.05*((s*7+t.variant)%4)),spin:s*2}})),256,0)}let e=e=>e.size>24;await w.grow(()=>ds(45,!0,!0),i.rocks.filter(t=>t.kind===`dome`&&e(t)),2048);for(let t=0;t<2;t++)await w.grow(()=>ds(41+t,!0),w.planted(`dome`,2,t).filter(t=>!e(t)));await w.grow(()=>ds(43,!1),w.planted(`stromatoporoid`,2,0)),await w.grow(()=>ds(44,!1),w.planted(`stromatoporoid`,2,1)),await w.grow(()=>us(45),w.planted(`horn`,2,0)),await w.grow(()=>us(46),w.planted(`horn`,2,1)),await w.grow(()=>ec(47,16),w.planted(`crinoid`,3,0),256),await w.grow(()=>ec(48,12),w.planted(`crinoid`,3,1),256),await w.grow(()=>ec(50,20),w.planted(`crinoid`,3,2),256),await w.grow(()=>ls(51,{tubes:5,tint:[.6,.24,.1]}),w.planted(`sponge`,2,0)),await w.grow(()=>ls(52,{tubes:3,slim:.8,tint:[.42,.3,.42]}),w.planted(`sponge`,2,1)),await w.grow(()=>ic(53,{blades:24,width:.02,fork:!0,tint:[.28,.09,.1]}),w.strewn(110,[1,3],5,2),256),await w.grow(()=>ic(54,{blades:18,width:.05,tint:[.13,.2,.05]}),w.strewn(90,[1.2,4],6,0),256),await w.grow(()=>ds(55,!0),w.strewn(70,[.7,2.6],5,2),256)}let j=new f(t,{count:c.dust.count,range:30,size:c.dust.size,colorA:c.dust.a,colorB:c.dust.b,drift:new k(.25,-.05,.1),swirl:.8,brightness:c.dust.brightness,sun:m.uniforms.uSunDir.value,haze:.03});n.add(j.mesh);let M=le();M.aperture=c.aperture,M.maxBlur=.012,M.aberration=3e-4,M.power.setScalar(1.36),M.saturation=1.3;let et={dir:m.uniforms.uSunDir.value,key:new D,fill:new D,loss:m.uniforms.uExtinction.value,veil:new D},tt=e=>{let{amb:t,glow:i}=ad(e,p,c.water,c.noon);if(m.apply(),_.color.copy(p.sunColor),et.key.copy(p.sunColor).multiplyScalar(.17),et.fill.copy(p.up).multiplyScalar(.8).add(p.deep).lerp(Z(.2,.24,.23).multiplyScalar(t),.35),et.veil.copy(p.up).multiplyScalar(.3).add(p.deep),n.environmentIntensity=c.ambient*t,M.exposure=c.exposure*(1+2.5*(1-i)**2),r===`reef`){let{line:n,pulse:r}=a(e.t,e.age);m.murk.value.set(Math.min(n-1,p.surfaceY-6.5),2.6,.085,df(0,.12,r)),m.murkColor.value.setRGB(.06,.082,.04).multiplyScalar(.35+.65*t)}};return tt({t:0,day:.5,sun:1,age:0}),{light:h,lamp:et,sight:te,look:M,background:m.background,medium:m.medium,shafts:m.shafts,clock:tt,graze(e){let t=y.image.data;for(let n=0;n<t.length;n++)t[n]=Math.round(e[n]*255);y.needsUpdate=!0},clear(e){let t=Math.min(1,11/e),n=m.uniforms;n.uExtinction.value.multiplyScalar(t),n.uScatter.value.multiplyScalar(t*.8),M.exposure*=1+.22*df(20,70,e),te.range=Math.max(te.range,e*2.4)},update(e,t,n,r){P.uTile.value=u,P.uTime.value=n,P.uEye.value.copy(t),m.update(e),_.target.position.copy(t),_.position.copy(t).addScaledVector(m.uniforms.uSunDir.value,110),_.target.updateMatrixWorld(),_.updateMatrixWorld(),w.draw(e),j.update(e,r,M)},dispose(){m.dispose(),C.dispose(),j.dispose(),y.dispose(),_.dispose(),w.dispose()}}}var ip=`
uniform vec3 uSkyTop, uSkyLow, uSunAir, uSunAirDir, uWood;
uniform float uTime, uStars;
float skyHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float skyNoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(skyHash(i), skyHash(i + vec2(1, 0)), f.x), mix(skyHash(i + vec2(0, 1)), skyHash(i + 1.0), f.x), f.y);
}
float skyFbm(vec2 p) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { s += a * skyNoise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 3.1; a *= 0.5; }
  return s;
}
/** Crowns of trees far away: how high they reach in this direction (tangent of the angle). */
float crowns(vec2 a, float scale, float seed) {
  vec2 p = a * scale + seed;
  float stands = skyFbm(p), tree = skyNoise(p * 13.0), other = skyNoise(p * 24.0 + 5.0), twig = skyNoise(p * 71.0);
  return 0.045 + 0.06 * stands + 0.032 * tree * tree + 0.02 * other + 0.008 * twig;
}
vec3 skyAt(vec3 d) {
  float h = max(d.y, 0.0), s = max(dot(d, uSunAirDir), 0.0);
  vec3 c = mix(uSkyLow, uSkyTop, pow(h, 0.52));
  c += uSunAir * (pow(s, 90.0) * 0.12 + pow(s, 6.0) * 0.05);
  if (uStars > 0.01) {
    vec2 g = d.xz / (h + 0.6) * 90.0;
    c += uStars * 0.5 * step(0.985, skyHash(floor(g))) * smoothstep(0.35, 0.0, length(fract(g) - 0.5)) * skyHash(floor(g) + 7.0);
  }
  c += uSunAir * smoothstep(0.99985, 0.99995, s) * 9.0;
  // Fair-weather cloud, lit from the side of the sun.
  vec2 q = d.xz / (h + 0.2) * 0.95 + uTime * 0.003;
  float n = skyFbm(q), m = skyFbm(q + uSunAirDir.xz * 0.22);
  float k = smoothstep(0.46, 0.72, n) * smoothstep(0.03, 0.22, h);
  vec3 cloud = mix(uSkyTop * 0.5 + uSkyLow * 0.42, uSkyLow * 1.12 + uSunAir * 0.055, clamp((n - m) * 3.0 + 0.55, 0.0, 1.0));
  c = mix(c, cloud, k * 0.88);
  // Two rows of forest, the nearer one darker, with mist lying at their feet.
  float e = d.y / max(length(d.xz), 1e-3);
  vec2 a = normalize(d.xz + 1e-5);
  float far = crowns(a, 7.0, 4.0) * 0.8 + 0.03, near = crowns(a, 5.0, 19.0);
  c = mix(c, mix(uWood, uSkyLow, 0.74), smoothstep(far + 0.004, far - 0.004, e));
  c = mix(c, mix(uWood, uSkyLow, 0.46), smoothstep(near + 0.003, near - 0.003, e));
  c = mix(c, uSkyLow * 0.86 + uSunAir * 0.01, smoothstep(0.075, -0.01, e) * 0.72);
  return c;
}`,ap=`
varying vec2 vUv;
uniform mat4 uInvProj, uCamWorld;
${ip}
void main() {
  vec4 v = uInvProj * vec4(vUv * 2.0 - 1.0, 1.0, 1.0);
  gl_FragColor = vec4(skyAt(normalize((uCamWorld * vec4(normalize(v.xyz / v.w), 0.0)).xyz)), FAR_DEPTH);
}`,op=`
varying vec2 vUv;
uniform sampler2D tScene;
uniform mat4 uInvProj, uCamWorld;
uniform float uReach;
${ip}
void main() {
  vec4 s = texture2D(tScene, vUv);
  if (!(s.r + s.g + s.b < 1e4)) s = vec4(0.0, 0.0, 0.0, s.a);
  s.a = s.a < 1e4 ? max(s.a, 0.02) : FAR_DEPTH;
  vec3 c = s.rgb;
  if (s.a < FAR_DEPTH * 0.99) {
    vec4 v = uInvProj * vec4(vUv * 2.0 - 1.0, 1.0, 1.0);
    vec3 vd = normalize(v.xyz / v.w);
    float dist = s.a / max(-vd.z, 0.05);
    float f = 1.0 - exp(-pow(dist / uReach, 2.1));
    if (f > 0.004) c = mix(c, skyAt(normalize((uCamWorld * vec4(vd, 0.0)).xyz)), f);
  }
  gl_FragColor = vec4(c, s.a);
}`,Q=(e,t,n)=>new D(e,t,n),sp={FAR_DEPTH:400 .toFixed(1)},cp={sunColor:Q(1,.93,.8).multiplyScalar(5),deep:Q(.056,.058,.03),up:Q(.5,.45,.24),extinction:[.022,.0205,.037],scatter:[.0125,.012,.0075],kd:[.027,.0235,.045],causticScale:17,causticGain:.7,shaftGain:1,shaftRange:46,waveTile:46,steep:.034,skyTop:Q(.2,.44,.96),skyLow:Q(.95,.98,.98)},lp=.8,up=.8,dp=`
varying vec3 vW;
varying float vZ;
uniform sampler2D tBackdrop;
uniform vec2 uResolution;
uniform mat4 uProj;
uniform float uWaveTile, uSteep;
${tu}
${au}
${ip}

uniform float uRain;
vec2 rings(vec2 p, float t) {
  vec2 s = vec2(0.0);
  for (int k = 0; k < 3; k++) {
    vec2 q = p * (0.62 + 0.31 * float(k)) + float(k) * vec2(17.3, 5.1), c = floor(q);
    float own = fract(sin(dot(c, vec2(127.1, 311.7))) * 43758.5453), turn = t * 0.85 + own * 9.0, n = floor(turn), age = turn - n;
    vec2 h = fract(sin(vec2(dot(c, vec2(269.5, 183.3)) + n * 7.1, dot(c, vec2(419.2, 371.9)) + n * 3.7)) * 43758.5453);
    vec2 o = q - c - 0.5 - (h - 0.5) * 0.4;
    float r = length(o), at = r - age * 0.3;
    s += o / max(r, 1e-3) * sin(at * 70.0) * exp(-abs(at) * 30.0) * (1.0 - age) * smoothstep(0.0, 0.08, age);
  }
  return s;
}
void main() {
  float reach = length(vW - cameraPosition);
  vec3 v = (vW - cameraPosition) / reach;
  vec2 uv = vW.xz / uWaveTile;
  float far = smoothstep(14.0, 120.0, vZ);
  vec2 sl = waveSlope(uv, uTime).xy + waveSlope(uv.yx * 3.0 + 0.31, uTime * 1.7).yx * 0.5 * (1.0 - far);
  sl += waveSlope(mat2(0.8, 0.6, -0.6, 0.8) * uv * 8.0, uTime * 2.4).xy * 0.3 * (1.0 - smoothstep(10.0, 45.0, vZ));
  // Gusts roughen some stretches and leave others smooth as oil.
  sl *= uSteep * (0.35 + 0.95 * skyNoise(vW.xz * 0.045 + uTime * 0.05)) * (1.0 - 0.72 * far);
  if (uRain > 0.01) sl += uRain * 0.17 * rings(vW.xz, uTime) * (1.0 - smoothstep(9.0, 44.0, vZ));
  vec3 n = normalize(vec3(-sl.x, 1.0, -sl.y));

  vec2 at = gl_FragCoord.xy / uResolution;
  vec4 bed = textureLod(tBackdrop, at, 0.0);
  vec2 bend = (viewMatrix * vec4(n - vec3(0.0, 1.0, 0.0), 0.0)).xy * vec2(uResolution.y / uResolution.x, 1.0) * 0.5 * min(max(bed.a - vZ, 0.0), 5.0) / (2.0 + vZ * 0.4);
  vec4 bent = textureLod(tBackdrop, clamp(at + bend, 0.002, 0.998), 0.0);
  if (bent.a > vZ) bed = bent;
  float path = max(bed.a - vZ, 0.0) * reach / vZ;
  vec3 T = exp(-uExtinction * path);
  vec3 under = bed.rgb * T + waterRadiance(refract(v, n, 0.75), uSurfaceY) * (1.0 - T);

  float cosI = clamp(dot(-v, n), 0.0, 1.0);
  float F = 0.02 + 0.98 * pow(1.0 - cosI, 5.0);
  vec3 r = reflect(v, n);
  r.y = abs(r.y) + 0.004;
  vec3 mirror = skyAt(normalize(r));
  // What stands on the bank: follow the ray across the picture.
  float t = 0.7;
  for (int i = 0; i < REFLECT; i++) {
    vec4 q = uProj * viewMatrix * vec4(vW + r * t, 1.0);
    vec2 s = q.xy / q.w * 0.5 + 0.5;
    if (q.w < 0.1 || s.x < 0.0 || s.x > 1.0 || s.y > 1.0 || s.y < 0.0) break;
    vec4 hit = textureLod(tBackdrop, s, 0.0);
    float past = q.w - hit.a;
    if (past > 0.0 && past < 0.8 + t * 0.4) {
      vec2 rim = smoothstep(0.0, 0.08, s) * smoothstep(0.0, 0.08, 1.0 - s);
      mirror = mix(mirror, hit.rgb, rim.x * rim.y);
      break;
    }
    t *= 1.26;
  }
  // The film thins out to nothing at the edge.
  vec3 c = mix(under, mirror, F * smoothstep(0.0, 0.35, path));
  // For the lens, what you see lies on the bed, or as far behind the mirror as the bank stands before it.
  gl_FragColor = vec4(c, mix(min(bed.a, vZ + 22.0), vZ + min(t, 40.0), F));
}`;async function em(t,r,i,a){let{field:o}=i,c=o.size,l={...cp,sunColor:cp.sunColor.clone(),deep:cp.deep.clone(),up:cp.up.clone(),skyTop:cp.skyTop.clone(),skyLow:cp.skyLow.clone(),sun:[.4,.7,-.36],surfaceY:0},u=new uu(t,l),d={uniforms:u.uniforms,fragmentPars:tu,material:`float drowned = smoothstep(0.02, -0.06, vWPos.y); material.specularColor = mix(material.specularColor, vec3(0.014), drowned); material.specularColorBlended = mix(material.specularColorBlended, mix(vec3(0.014), diffuseColor.rgb, metalnessFactor), drowned);`,sun:`if (vWPos.y < 0.0) directLight.color *= mix(vec3(1.0), causticAt(vWPos, 0.0), smoothstep(0.0, -0.7, vWPos.y)) * daylight(vWPos.y);`},p={value:Q(.05,.07,.045)},m={value:0},h={uSkyTop:{value:l.skyTop},uSkyLow:{value:l.skyLow},uSunAir:{value:l.sunColor},uSunAirDir:{value:u.sunAir},uWood:p,uStars:m,uTime:P.uTime},_={value:new ae},b={value:new ae},ee={value:new ae},x=ut(ap,{...h,uInvProj:_,uCamWorld:b},sp),C=ut(op,{...h,tScene:{value:null},uInvProj:_,uCamWorld:b,uReach:{value:104}},sp),w=new cd(t,l.skyLow),te=new D;r.add(w.mesh);let T=new S(new rn(230,48).rotateX(-Math.PI/2),new it({defines:{WAVE_COUNT:18,REFLECT:t.quality.shaftSteps>=14?24:14},uniforms:{...u.uniforms,...h,uWaves:u.surface.material.uniforms.uWaves,uWaveTile:{value:l.waveTile},uSteep:{value:l.steep},tBackdrop:t.backdrop,uResolution:t.resolution,uProj:ee,uEye:P.uEye,uRain:w.amount},vertexShader:`uniform vec3 uEye; varying vec3 vW; varying float vZ; void main() { vW = vec3(position.x + uEye.x, 0.0, position.z + uEye.z); vec4 mv = viewMatrix * vec4(vW, 1.0); vZ = -mv.z; gl_Position = projectionMatrix * mv; }`,fragmentShader:dp}));T.frustumCulled=!1,T.layers.set(ct.translucent),u.surface.layers.set(ct.opaque),r.add(T,u.surface),r.environment=tm(t,h);let E=new ie(0xffffff,1);E.castShadow=!0,E.shadow.mapSize.setScalar(t.quality.shadowSize),Object.assign(E.shadow.camera,{left:-34,right:34,top:34,bottom:-34,near:1,far:260}),E.shadow.bias=-9e-4,E.shadow.normalBias=.05,E.layers.enableAll(),r.add(E,E.target);let ne=new v(new Uint8Array([255]),1,1,g);ne.needsUpdate=!0;let[re,oe]=await Promise.all([ot(`brown_mud_03`),tp({scan:`damp_beach_sand`,repeat:26,tint:Q(1.25,1.1,.8),relief:1.4,mask:`smoothstep(-2.4, -5.5, vWPos.y + 2.4 * (vnoise(vWPos.xz * 0.13) - 0.5))`},d,ne,!1)]),ce=await s.create({field:o,color:re.color,detail:re.detail,repeat:a?30:20,tint:Q(1.12,.96,.72),desaturate:.2,relief:1.15,roughness:[.35,.95],far:190,close:.85,hooks:e(oe,{fragmentPars:`float gWet;`,albedo:`
      float lift = vWPos.y + (vnoise(vWPos.xz * 0.31) - 0.5) * 1.1 + (gCol.a - 0.5) * 0.4;
      gWet = smoothstep(1.5, 0.15, lift);
      // A crust of algae and liverworts where the tide no longer reaches.
      float crust = smoothstep(0.9, 2.6, lift) * smoothstep(0.34, 0.6, vnoise(vWPos.xz * 0.12 + 4.0) * 0.62 + vnoise(vWPos.xz * 0.55) * 0.38);
      float grey = dot(diffuseColor.rgb, vec3(0.3, 0.6, 0.1));
      diffuseColor.rgb = mix(diffuseColor.rgb, grey * vec3(0.72, 1.12, 0.3) * (0.75 + 0.5 * vnoise(vWPos.xz * 2.3)), crust * 0.85);
      diffuseColor.rgb *= 1.0 - 0.52 * gWet * smoothstep(-0.6, 0.0, vWPos.y);`,surface:`roughnessFactor = mix(roughnessFactor, 0.42, gWet * 0.8);`,material:`material.specularColor = mix(material.specularColor, vec3(0.02), gWet); material.specularColorBlended = mix(material.specularColorBlended, vec3(0.02), gWet);`})});ce.mesh.layers.set(ct.opaque),r.add(ce.mesh);let O=new uf(t,r,i,d),{rng:ue,sight:de}=O;de.range=c/2;let A=k,j=(e,t)=>new D().setScalar(e+t*ue.next()),M=[O.stone(`namaqualand_boulder_04`,32,{tint:Q(1.25,1.2,1.1),desaturate:.4},e=>i.rocks.filter(e=>e.kind===`boulder`).map(t=>{let[n,,r]=e.sizes[0],i=t.size/Math.max(n,r);return{pos:new A(t.x,t.y,t.z),quat:O.stand(t.x,t.z,.3,t.spin),scale:new A(i,i*.95,i),size:t.size,part:0,tint:j(.7,.4)}})),O.stone(`dead_tree_trunk_02`,22,{tint:Q(.95,.85,.72),desaturate:.15},e=>i.rocks.filter(e=>e.kind===`log`).map(t=>{let n=t.size/e.sizes[0][0];return{pos:new A(t.x,t.y,t.z),quat:new se().setFromAxisAngle(new A(0,1,0),t.spin),scale:new A(n,n*.6,n*.6),size:t.size,part:0,tint:j(.6,.4)}})),O.stone(`namaqualand_stones_01`,80,{tint:Q(.95,.85,.7),desaturate:.3,cast:!1,nearLod:0},e=>O.strewn(a?240:150,a?[.7,3]:[.3,1.2],9,-12,1.6).map(t=>{let n=ue.int(e.sizes.length),r=t.size/Math.max(...e.sizes[n]);return{pos:new A(t.x,t.y-t.size*.1,t.z),quat:O.stand(t.x,t.z,1,t.spin),scale:new A(r,r,r),size:t.size,part:n,tint:j(.55,.5)}}))],et=i.rocks.filter(e=>e.kind===`trunk`);if(!a){let e={vertexWorld:`wpos.xz += vec2(0.05, 0.03) * length(wpos - ibase) * sin(uTime * 0.8 + ibase.x * 0.2 + ibase.z * 0.13 + length(wpos.xz - ibase.xz) * 0.3);`,final:n(`0.6`,`diffuseColor.rgb * vec3(1.1, 1.25, 0.5)`)};M.push(O.stone(`fern_02`,230,{tint:Q(1,1.1,.62),cutout:!0,extra:e},e=>{let t=[],n=(n,r,i,a,o,s,c=1)=>{let[l,,u]=e.sizes[s],d=a/Math.max(l,u);t.push({pos:new A(n,r,i),quat:o,scale:new A(d,d*c,d),size:a*1.2,part:s,tint:j(.7,.5)})};for(let e of et){let t=3+e.variant%3;for(let r=0;r<t;r++){let i=1-r/t*.42,a=new se().setFromEuler(new y(ue.gauss()*.12,e.spin+r*2.1,ue.gauss()*.12));n(e.x,e.y+e.size*i,e.z,e.size*(.4+.12*r)*(.85+.3*ue.next()),a,r%2,1.15)}}for(let e of O.strewn(110,[2.2,7],9,.9,30))n(e.x,e.y-.1,e.z,e.size,O.stand(e.x,e.z,.4,e.spin),ue.int(4));return t}))}if(a||M.push(O.stone(`dead_tree_trunk_02`,160,{tint:Q(.72,.62,.52),desaturate:.25},e=>et.flatMap(t=>{let[n,r]=e.sizes[0],i=j(.65,.4);return[0,1,2].map(e=>{let a=t.size*.42,o=a/n,s=t.r*2.1*(1-.24*e)/r,c=new se().setFromAxisAngle(new A(0,1,0),t.spin+e*2.3);return{pos:new A(s*r/2,a/2+e*t.size*.33-t.size*.03,0).applyQuaternion(c).add(new A(t.x,t.y,t.z)),quat:c.multiply(new se().setFromAxisAngle(new A(0,0,1),Math.PI/2)),scale:new A(o,s,s),size:a,part:0,tint:i}})}))),await Promise.all(M),a)for(let e=0;e<3;e++)await O.grow(()=>rc(71+e),O.planted(`trunk`,3,e),1024,0);for(let e=0;e<2;e++)await O.grow(()=>nl(91+e),O.planted(`sinter`,2,e),1024,.6);for(let e=0;e<3;e++)await O.grow(()=>nc(84+e),O.planted(`stalk`,3,e),256,.2);let tt=new se,nt=new A(1,0,0);await O.lay(co(ll),O.planted(`stranded`,1,0),{lean:1,set:(e,t,n)=>{e.quat.multiply(tt.setFromAxisAngle(nt,(n%2?1:-1)*1.45)),e.yaw=.35*Math.sin(n*1.7),t.y+=t.size*.05},stir:(e,t,n)=>{let r=Math.max(0,Math.sin(t*.55+n*2.3)-.93)*14;e.jaw=.12+.14*Math.sin(t*2.1+n),e.amp=r,e.phase=t*14+n}});let rt=a?[4,11]:[1,2.6];for(let e=0;e<3;e++)await O.grow(()=>nc(81+e),O.strewn(a?70:52,rt,a?7:4,a?.3:-.3,a?20:3),256,.2);let at=new f(t,{count:420,range:26,size:[.006,.04],colorA:Q(1,.95,.8),colorB:Q(.8,.85,.6),drift:new A(.3,.02,.16),swirl:.9,brightness:.55,sun:u.sunAir,haze:.03});r.add(at.mesh);let st=le();st.maxBlur=.011,st.aberration=3e-4,st.saturation=1.3;let lt={dir:new A(0,1,0),key:new D,fill:new D,loss:new A,veil:new D},N=!0,dt=1,en=1,tn=e=>{({amb:dt,glow:en}=ad(e,l,cp,lp));let t=w.amount.value=e.turn?.rain??0;if(t>0){for(let[e,n]of[[l.skyTop,.95],[l.skyLow,.62]])e.lerp(te.setRGB(.3,.33,.36).multiplyScalar(n*1.7*(.02+.98*en)),.9*t);l.sunColor.multiplyScalar(1-.93*t),dt*=1+.45*t}u.apply(),E.color.copy(l.sunColor),p.value.setRGB(.05,.07,.045).multiplyScalar(dt),m.value=Math.max(0,1-en*3),lt.key.copy(l.sunColor).multiplyScalar(.17)};return tn({t:0,day:.45,sun:.9,age:0}),{light:d,lamp:lt,sight:de,look:st,get background(){return N?x:u.background},get medium(){return N?C:u.medium},get shafts(){return N?void 0:u.shafts},clock:tn,graze(){},clear(e){let t=Math.min(1,16/e),n=u.uniforms;n.uExtinction.value.multiplyScalar(N?.5:t),n.uScatter.value.multiplyScalar(N?.5:t),C.uniforms.uReach.value=104*Math.max(1,e/24),w.from(e),de.range=Math.max(de.range,e*2.4)},update(e,t,n,i){N=e.position.y>0,T.visible=N,w.update(N),u.surface.visible=!N,P.uTile.value=c,P.uTime.value=n,P.uEye.value.copy(t),u.update(e),_.value.copy(e.projectionMatrixInverse),b.value.copy(e.matrixWorld),ee.value.copy(e.projectionMatrix);let a=N?u.sunAir:u.uniforms.uSunDir.value;lt.dir.copy(a),lt.fill.copy(N?l.skyLow:l.up).multiplyScalar(N?.5:.9).add(l.deep),N?lt.loss.setScalar(0):lt.loss.copy(u.uniforms.uExtinction.value),lt.veil.copy(l.up).multiplyScalar(.3).add(l.deep),E.target.position.copy(t),E.position.copy(t).addScaledVector(a,120),E.target.updateMatrixWorld(),E.updateMatrixWorld(),r.environmentIntensity=up*dt,E.intensity=N?1.45:1,st.exposure=(N?1.5:1.75)*(1+2.5*(1-en)**2)*(1+(N?.3:1.1)*w.amount.value),st.power.setScalar(N?1.42:1.3),st.aperture=N?.0035:.005,O.draw(e),at.update(e,i,st)},dispose(){u.dispose(),ce.dispose(),at.dispose(),w.dispose(),O.dispose(),ne.dispose(),E.dispose();for(let e of[x,C,T.material])e.dispose();T.geometry.dispose()}}}function tm(e,t){let n=new en,r=new S(new M(10,48,32),new it({side:1,uniforms:t,vertexShader:`varying vec3 vD; void main() { vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec3 vD; ${ip}
        void main() { vec3 d = normalize(vD); gl_FragColor = vec4(mix(min(skyAt(d), vec3(6.0)), vec3(0.16, 0.13, 0.08), smoothstep(0.02, -0.3, d.y)), 1.0); }`}));n.add(r);let i=new rt(e.renderer),a=i.fromScene(n,.02);return i.dispose(),r.geometry.dispose(),r.material.dispose(),a.texture}var nm=[0,.02,.05,.1,.16,.22,.32,.45,.6,.75,.88,.95,1];function rm(e,t,n){let r=ir(e),i=ir(t);return nm.map(e=>{let t=r(e),a=i(e);return[e,...t.map((e,t)=>e+(a[t]-e)*n)]})}function $(e,t,n,r,i,a){let o=ir(e),s=(t+n)/2,c=(n-t)/2;return[...new Set([...e.map(e=>e[0]),s,t,n].map(e=>Math.min(1,Math.max(0,e))))].sort((e,t)=>e-t).map(e=>{let[t,n,l,u,d]=o(e),f=Math.max(0,1-Math.abs(e-s)/c),p=f*f*(3-2*f);return[e,t,n*(1+(r-1)*p),l*(1+(i-1)*p),u*(1+(a-1)*p),d]})}var im=(e,t,n,r,i=0)=>e.map(([e,a,o,s,c,l])=>[e,a,o*t,s*n,c*r,l+i]),am=e=>{let t=new oi(e),n=0;for(let e=0;e<=40;e++){let r=t.at(e/40*t.end);n=Math.max(n,r.bottom-r.axis)}return n},om=e=>{let t=e(2).geometry;t.computeBoundingBox();let n=-t.boundingBox.min.y;return t.dispose(),n},sm=[[0,0,.05,.04,.06,2.1],[.05,0,.115,.1,.14,2.1],[.2,0,.18,.155,.215,2.1],[.5,0,.21,.18,.25,2.1],[.8,0,.18,.155,.215,2.1],[.95,0,.115,.1,.14,2.1],[1,0,.05,.04,.06,2.1]];function cm(e,t){t.has(`gut`)&&(e.pattern=V.stripe,e.patternAmount=.8,e.accent=H(.09,.12,.035)),t.has(`blood`)&&(e.flank.lerp(H(.72,.2,.15),.42),e.belly.lerp(H(.78,.3,.24),.4)),t.has(`cuticle`)&&(e.back.lerp(H(.42,.24,.08),.6),e.flank.lerp(H(.55,.36,.14),.5),e.rough=[.1,.26],e.thin=.28)}function lm(e){if(e.has(`radial`)){let t=e.has(`blood`)?[.68,.26,.2]:e.has(`stingers`)?[.62,.34,.3]:[.6,.42,.28],n=e.has(`stingers`)?30:16;return e.has(`medusa`)?{make:es(()=>cs({tentacles:n+6,length:e.has(`stingers`)?.62:.32,flat:e.has(`flat`)?.42:.66,tint:[t[0]+.12,t[1]+.2,t[2]+.26]})),gait:`pulse`,ride:.62,distance:4.2}:{make:es(()=>ac({tentacles:n,stinging:e.has(`stingers`),length:e.has(`stingers`)?.46:.36,column:e.has(`flat`)?.26:e.has(`muscle`)?.6:.46,tint:t})),gait:`stand`,ride:0,distance:3.9}}if(e.has(`legs`)){let t=dm(e),n=uo(()=>t());return{make:n,gait:`walk`,ride:om(n),distance:3}}if(e.has(`notochord`)){let t=()=>eh(e);return{make:lo(t,e.has(`cuticle`)?0:.94,e.has(`blood`)),gait:`swim`,ride:am(t().profile),distance:3}}let t=es(()=>um(e));return{make:t,gait:`creep`,ride:om(t),distance:3.3}}function um(e){let t=is();e.has(`bilateral`)||(t.profile=sm);let n=t.skin;return n.patternAmount=.12,e.has(`nerves`)&&e.has(`bilateral`)&&(t.profile=$(t.profile,-.08,.26,1.16,1.1,1.22)),e.has(`rasp`)&&(t.profile=$(t.profile,-.06,.09,1.25,1.3,1.3),t.tentacles=[2,.075],n.mouth=H(.5,.09,.06)),e.has(`burrow`)&&(t.profile=im(t.profile,.92,.95,.84),t.rings=30,t.ringDepth=.075),e.has(`segments`)&&(t.rings=15,t.ringDepth=e.has(`cuticle`)?.12:.17),e.has(`flat`)&&(t.profile=im(t.profile,.36,.3,1.75,.2),t.frill=[.075,7,.16],n.finColor=n.flank.clone(),n.finEdge=H(.4,.16,.12),n.finThin=.85,t.motion.wave=[.9,.02,.04,1.1],t.motion.vertical=1),e.has(`eyespots`)&&(t.eyespot=.021),cm(n,e),t.clear=e.has(`cuticle`)?0:e.has(`flat`)?.5:.34,e.has(`muscle`)&&(t.motion.wave[2]*=1.5),as(t)}var dm=e=>()=>{let t=da();t.profile=[[0,-.004,.022,.022,.026,2.1],[.03,-.002,.052,.046,.056,2.1],[.1,0,.066,.056,.07,2.1],[.5,0,.072,.06,.076,2.1],[.88,0,.056,.048,.058,2.1],[.97,0,.03,.026,.03,2.1],[1,0,.012,.012,.012,2.1]],e.has(`nerves`)&&(t.profile=$(t.profile,-.05,.16,1.22,1.1,1.25)),t.segments=[.1,.96,20],t.step=.0045,t.eyes=e.has(`eyespots`)?{s:.03,q:.28,radius:.0135,stalk:0,count:1,flat:.9}:{s:.03,q:.3,radius:0,stalk:0,count:0,flat:1},t.legs=eo({from:.15,to:.9,count:10,length:e.has(`muscle`)?.19:.165,radius:.023,joints:7,tuck:.42,taper:[.92,.82]}),e.has(`rasp`)&&(t.frontal={kind:`claw`,s:.015,q:.62,length:.05,radius:.011,spines:2,spineLength:.006});let n=t.skin;return Object.assign(n,{back:H(.36,.2,.11),flank:H(.52,.32,.18),belly:H(.66,.5,.36),accent:H(.2,.08,.05),pattern:V.bars,patternScale:20,patternAmount:.28,compound:0,chitin:.25,limbColor:H(.46,.27,.15),limbJoints:7,limbThin:.45,rough:[.16,.36],thin:.35,ringRelief:1.4,tubercle:.012,iris:H(.03,.02,.02),pupil:.45,hard:H(.2,.1,.05)}),cm(n,e),t.motion.wave=[.8,.004,.014,1.2],t.motion.vertical=0,t.motion.leg=[.46,.3,.25],t};function eh(e){let t=dl();t.profile=rm(is().profile.map(([e,t,n,r,i,a])=>[e,t,n*.42,r*.45,i*.3,a]),t.profile,e.has(`blocks`)?1:.45),e.has(`nerves`)&&(t.profile=$(t.profile,-.06,.16,1.2,1.1,1.3)),t.eye=e.has(`eyespots`)?[.022,.32,.0065,.5]:[.02,.4,0,0],t.barbels=e.has(`rasp`)?[.035,2]:[.03,1];let n=t.skin;return Object.assign(n,{back:H(.46,.26,.17),flank:H(.64,.42,.31),belly:H(.72,.55,.44),myomeres:e.has(`blocks`)?44:0,pattern:V.stripe,patternAmount:.35,accent:H(.8,.7,.56),thin:.95,softColor:H(.17,.2,.06),hard:H(.8,.68,.52),mouth:H(.7,.03,.03)}),cm(n,e),e.has(`flat`)&&(t.profile=im(t.profile,.95,.95,.72)),t.motion.wave=e.has(`blocks`)?[1.3,.03,.11,1.1]:[1.1,.035,.075,1],t}function th(e){let t=(e.has(`crest`)?.3:0)+(e.has(`brain`)?.25:0)+(e.has(`arches`)?.25:0)+(e.has(`jaws`)?.3:0)+(e.has(`lensEye`)?.1:0),n=ul(),r=dl();r.profile=rm(r.profile,n.profile,Math.min(1,.25+t)),e.has(`brain`)&&(r.profile=$(r.profile,-.06,.15,1.24,1.05,1.3)),e.has(`heart`)&&(r.profile=$(r.profile,.1,.36,1,1.12,1.08)),r.eye=e.has(`lensEye`)?[.036,.35,.0155,.62]:[.024,.36,.0055,.5],r.barbels=e.has(`filter`)?[.075,4]:e.has(`jaws`)?[0,0]:[.04,1],r.median=[e.has(`keel`)?W({from:.17,to:.8,height:.074,sweep:.45,tip:.72,round:.8}):W({from:.3,to:.95,height:.024,sweep:1.6,tip:.8,round:1}),W({from:.56,to:.92,ventral:!0,height:e.has(`keel`)?.034:.019,sweep:.4,tip:.85,round:.8})],r.tail=e.has(`tailfin`)?{root:.82,upper:[.045,.1],fork:[.05,0],lower:[.045,-.095],round:.45}:{root:.9,upper:[0,.034],fork:[.035,0],lower:[0,-.034],round:.8};let i=r.skin;return Object.assign(i,{back:H(.3,.15,.09),flank:H(.52,.29,.2),belly:H(.62,.4,.3),accent:H(.13,.06,.035),myomeres:40,thin:.95,rough:[.12,.28],pattern:V.stripe,patternAmount:.25,finColor:H(.62,.48,.36),finEdge:H(.42,.29,.2)}),Object.assign(i,{softColor:H(.24,.17,.06),hard:H(.8,.68,.52),mouth:H(.7,.03,.03)}),i.gills=e.has(`filter`)?[.075,.0125,14,.3]:e.has(`arches`)?[.1,.026,6,.22]:e.has(`crest`)?[.1,.021,4,.14]:[0,0,0,0],e.has(`crest`)&&Object.assign(i,{pattern:V.spots,patternScale:18,patternAmount:.55}),r.jawless=!e.has(`jaws`),e.has(`jaws`)&&(r.profile=$(r.profile,-.02,.16,1.05,1.24,1.1),r.mouth=[.088,0,.7,.0022],r.teeth=9,r.toothSize=.0058,i.hard=H(.85,.8,.68)),e.has(`shoal`)&&(i.silver=.65,i.flank.lerp(H(.62,.66,.64),.6),Object.assign(i,{pattern:V.stripe,patternAmount:.75,thin:.35,rough:[.16,.34]})),e.has(`countershade`)&&(i.back=H(.035,.065,.075),i.flank.lerp(H(.4,.42,.38),.55),i.belly=H(.8,.78,.72),i.bands=[.36,.66],i.thin=.3),e.has(`bone`)&&(i.plateEnd=.31,i.sutures=al().skin.sutures.map(e=>{let t=e.clone();return t.x*=.88,t.z*=.88,t}),i.tubercle=.0085,i.back.lerp(H(.26,.2,.12),.65),i.flank.lerp(H(.46,.38,.25),.55),Object.assign(i,{rough:[.32,.58],thin:.08,myomeres:0,scale:.012,scaleKind:ar.ganoid}),r.profile=$(r.profile,-.05,.38,1.16,1.12,1.3)),e.has(`mucus`)&&(i.rough=[.05,.16]),r.motion.wave=[1.2,.02,e.has(`tailfin`)?.115:.1,1.3],r}function nh(e){let t=dd(),n=e.has(`calcite`);if(n){let n=ud();t.profile=rm(t.profile,n.profile,.82),Object.assign(t,{lobes:.88,step:.013,segments:[.27,.93,e.has(`enroll`)?14:11]}),Object.assign(t.skin,{back:H(.15,.085,.04),flank:H(.25,.15,.075),belly:H(.42,.32,.2),accent:H(.05,.03,.016),pattern:V.mottle,patternScale:9,patternAmount:.55,tubercle:.012,ringRelief:2.2,rough:[.3,.55],thin:.04}),t.motion.wave=[.4,0,.004,1]}e.has(`headshield`)&&(t.segments=[Math.max(t.segments[0],.29),t.segments[1],t.segments[2]-2],t.profile=$(t.profile,-.1,.34,1.12,1,1.26),t.genal=.14),e.has(`plough`)&&(t.profile=$(t.profile,-.14,.2,.8,.8,1.3)),e.has(`spines`)&&(t.pleural=n?.13:.1,t.genal=Math.max(t.genal,.4),t.horns=[{base:[.12,.1],to:[-.3,.2,.05],curve:[.03,.07,.01],radius:.013},{base:[.42,.06],to:[-.24,.17,.03],curve:[.02,.05,0],radius:.011}]),t.eyes=e.has(`compound`)?{s:n?.15:.05,q:n?.17:.33,radius:.028,stalk:n?0:.026,count:1,flat:n?1.1:.95}:{s:n?.13:.045,q:n?.16:.3,radius:.0115,stalk:0,count:1,flat:.9},t.frontal=e.has(`graspers`)?{kind:`comb`,s:.03,q:.62,length:.22,radius:.02,spines:2,spineLength:.036}:e.has(`mandibles`)?{kind:`claw`,s:.035,q:.66,length:.075,radius:.017,spines:3,spineLength:.009}:null,t.antennae=e.has(`antennae`)?.52:.12;let r=t.profile[Math.floor(t.profile.length/2)][4];t.legs=eo({from:.2,to:.84,count:11,length:n?.24:.13+r*.62,radius:e.has(`legbases`)?.0135:.0095,joints:6,tuck:n?.95:.5,taper:[.9,.55]}),t.flaps=e.has(`flaps`)?{from:.24,to:.9,count:13,span:.17,overlap:2,droop:.22,lag:.55}:e.has(`biramous`)||e.has(`bookGills`)?{from:.24,to:.88,count:13,span:e.has(`bookGills`)?.115:.085,overlap:e.has(`bookGills`)?2.4:1.3,droop:n?.5:.7,lag:.55}:{...t.flaps,count:0},t.tail=e.has(`flaps`)?{kind:`fan`,length:.12,width:.052}:n?{kind:`none`,length:0,width:0}:{kind:`plate`,length:.05,width:.04};let i=t.skin;if(e.has(`blueBlood`)&&(i.finColor=H(.16,.34,.46),i.limbColor.lerp(H(.16,.3,.42),.55),i.belly.lerp(H(.24,.4,.5),.4)),e.has(`moult`)){for(let e of[i.back,i.flank,i.limbColor])e.lerp(H(.62,.5,.36),.32);i.rough=[.12,.3]}return e.has(`enroll`)&&(i.ringRelief=2.8),t}function rh(){let e=sl();return e.profile=[[0,-.006,.014,.01,.018,2.2],[.02,-.006,.034,.024,.034,2.2],[.09,-.006,.06,.046,.054,2.3],[.2,-.003,.074,.062,.06,2.2],[.4,0,.068,.06,.05,2],[.62,.003,.046,.042,.031,2],[.82,.012,.025,.024,.014,2],[1,.07,.007,.007,.004,2]],e.mouth=[.115,0,.72,.0026],e.eye=[.052,.31,.0145,.55],e.teeth=9,e.toothSize=.0062,e.median=[W({from:.5,to:.64,height:.085,sweep:.6,tip:.4,round:.5}),W({from:.64,to:.75,ventral:!0,height:.065,sweep:.65,tip:.4,round:.5})],e.paired=[G({s:.25,q:.74,chord:.085,span:.13,sweep:.55,tip:.5,round:.6,droop:.32,twist:.16}),G({s:.52,q:.9,chord:.07,span:.07,sweep:.6,tip:.45,round:.6,droop:.5})],Object.assign(e.skin,{back:H(.06,.075,.06),flank:H(.27,.27,.2),belly:H(.62,.59,.48),accent:H(.03,.04,.03),pattern:V.mottle,patternScale:14,patternAmount:.5,scale:.0135,scaleKind:ar.ganoid,silver:.18,operculum:[.16,.52,.38,.7],finRays:10,finColor:H(.24,.22,.14),finEdge:H(.07,.07,.05),finThin:.55,iris:H(.6,.45,.16)}),e}function ih(e){let t=e.has(`cartilage`)?ol():e.has(`rayFins`)?sl():e.has(`lobeFins`)?cl():rh(),n=t.skin;if(e.has(`cartilage`)){if(e.has(`rayFins`)){let e=sl();t.median=e.median,t.paired=e.paired,Object.assign(n,{finRays:22,finThin:.75,finColor:H(.2,.22,.2)})}}else e.has(`innerBone`)&&(t.profile=$(t.profile,.12,.7,1.08,1.06,1.06));if(e.has(`denticles`)&&(Object.assign(n,{scale:.0036,scaleKind:ar.denticle,relief:1.1,rough:[.42,.62],silver:n.silver*.3}),n.flank.lerp(H(.16,.19,.2),.45),n.back.lerp(H(.035,.05,.06),.5)),e.has(`plates`)){let r=al();t.profile=$(t.profile,-.05,.42,1.24,1.26,1.4),Object.assign(n,{plateEnd:.345,sutures:r.skin.sutures,tubercle:.0062,silver:0,operculum:[0,0,0,0],gills:[0,0,0,0]}),n.back.lerp(r.skin.back,.5),n.flank.lerp(H(.24,.2,.13),.5),e.has(`toothRows`)||(t.blades=.03,t.teeth=0)}return e.has(`toothRows`)&&(t.teeth=17,t.toothSize=.0115,n.hard=H(.9,.87,.78)),e.has(`bigGills`)&&(t.profile=$(t.profile,.06,.28,1.04,1.2,1.24),n.gills[2]?n.gills=[.15,.0135,7,.28]:n.operculum[0]&&(n.operculum=[.175,.52,.46,1.3])),e.has(`airSac`)&&(t.profile=$(t.profile,.18,.56,1.05,1.1,1.05)),e.has(`swimBladder`)&&(t.profile=im(t.profile,1.12,1.16,.92)),e.has(`lungs`)&&(t.profile=$(t.profile,.16,.5,1.02,1.1,1.12)),e.has(`suction`)&&(t.mouth=[t.mouth[0]*.74,t.mouth[1],1,t.mouth[3]*1.4],t.profile=$(t.profile,-.04,.1,.92,.95,.88)),e.has(`crescent`)&&(t.tail={root:.9,upper:[.075,.17],fork:[-.045,-.01],lower:[.075,-.18],round:.14},t.profile=t.profile.map(([e,t,n,r,i,a])=>{let o=Math.max(0,(e-.7)/.3);return[e,t*(1-.85*o),n*(1-.25*o),r*(1-.25*o),i*(1-.1*o),a]}),t.motion.wave=[.8,.008,.085,2.6]),e.has(`electro`)&&Object.assign(n,{lateralLine:1}),t}function ah(e){let t=ef(),n=t.skin,r=e.has(`pincers`);return t.legs=eo({from:.055,to:e.has(`paddles`)?.12:.145,count:e.has(`paddles`)?4:5,length:e.has(`walkers`)?.34:.26,radius:e.has(`walkers`)?.0165:.0112,joints:7,tuck:e.has(`walkers`)?.34:.24,taper:[.74,1]}),e.has(`paddles`)||(t.paddles=null),t.frontal=e.has(`spinyArms`)&&!r?{kind:`comb`,s:.03,q:.66,length:.23,radius:.0155,spines:2,spineLength:.066}:{kind:`pincer`,s:.03,q:.68,length:r?.31:.12,radius:r?.0145:.0105,spines:r?11:5,spineLength:e.has(`spinyArms`)?.019:r?.0115:.006},t.tail=e.has(`telson`)?{kind:`spine`,length:e.has(`venom`)?.27:.31,width:e.has(`venom`)?.028:.019}:e.has(`paddles`)?{kind:`plate`,length:.12,width:.048}:{kind:`plate`,length:.085,width:.028},t.eyes={...t.eyes,radius:e.has(`sharpEyes`)?.0245:.0145,q:e.has(`sharpEyes`)?.24:.27},n.patternAmount=e.has(`mottled`)?1:.35,e.has(`mottled`)&&(n.patternScale=8,n.flank.lerp(H(.34,.27,.15),.6),n.back.lerp(H(.2,.16,.08),.5)),e.has(`waxy`)&&(n.rough=[.08,.22],n.flank.lerp(H(.36,.17,.05),.35)),e.has(`compact`)&&(t.profile=im(t.profile,1.1,1.05,1.15)),e.has(`colossus`)&&(t.profile=im(t.profile,.96,1,.94)),e.has(`thick`)&&(t.step=.0125,t.pleural=.034,n.tubercle=.014,n.ringRelief=2.4,n.back.multiplyScalar(.7)),e.has(`chamber`)&&(t.profile=$(t.profile,.2,.5,1,1.18,1.05)),e.has(`venom`)&&(n.hard=H(.42,.13,.05)),t}function oh(e){let t=cl(),n=eu(),r=e.has(`digits`),i=e.has(`eel`),a=.3+(e.has(`topEyes`)?.2:0)+(e.has(`snout`)?.25:0)+(e.has(`neck`)?.15:0)+(r?.1:0);t.profile=rm(t.profile,n.profile,Math.min(1,a)),i&&(t.profile=im(t.profile,.82,.82,.8)),e.has(`ribs`)&&(t.profile=$(t.profile,.18,.62,1.12,1.16,1.24)),e.has(`throatPump`)&&(t.profile=$(t.profile,.02,.24,1,1.42,1.08)),e.has(`neck`)&&(t.profile=$(t.profile,.15,.25,.9,.86,.8)),t.eye=e.has(`topEyes`)?[.098,.12,.0125,.92]:[.068,.27,.0115,.55],t.mouth=[e.has(`snout`)?.165:.138,0,.66,.003],t.teeth=e.has(`snout`)?21:15,t.toothSize=e.has(`snout`)?.0112:.0095;let o=t.skin;if(e.has(`wrist`)||r){t.paired=[];let n=e.has(`hips`)?1.3:.92;t.limbs=[la({s:.25,q:.72,upper:.058,lower:.052,hand:r?.05:.047,radius:.0195,digits:r?8:0,rays:+!r,droop:.42,sweep:.3}),la({s:.585,q:.78,upper:.05*n,lower:.046*n,hand:.042*n,radius:.0165*n,digits:r?8:0,rays:+!r,droop:.42,sweep:.5})],t.median=r?[]:[W({from:.7,to:.785,height:.05,sweep:.65,tip:.9,round:.8})]}else e.has(`hips`)&&(t.paired=t.paired.map((e,t)=>t?{...e,span:e.span*1.3,lobeRadius:e.lobeRadius*1.3}:e));return i&&(t.paired=t.paired.map(e=>({...e,span:e.span*.55,chord:e.chord*.7})),t.median=[W({from:.36,to:.97,height:.046,sweep:.25,tip:.96,round:.7}),W({from:.6,to:.97,ventral:!0,height:.036,sweep:.25,tip:.96,round:.7})],t.motion.wave=[1.35,.02,.105,1.3]),t.tail=e.has(`finTail`)?{root:.66,upper:[-.03,.095],fork:[.05,.005],lower:[-.03,-.08],round:.85}:r?{root:.72,upper:[-.04,.028],fork:[.02,0],lower:[-.04,-.022],round:.9}:{root:.74,upper:[-.02,.066],fork:[.045,0],lower:[-.02,-.06],round:.75},Object.assign(o,{back:H(.055,.06,.032),flank:H(.21,.185,.095),belly:H(.52,.44,.28),limbColor:H(.18,.16,.085)}),e.has(`noGills`)?Object.assign(o,{operculum:[0,0,0,0]}):e.has(`neck`)&&Object.assign(o,{operculum:[0,0,0,0],gills:[.185,.011,3,.16]}),e.has(`keratin`)&&(Object.assign(o,{scale:.0115,scaleKind:ar.ganoid,relief:1.5,rough:[.5,.78]}),o.back.lerp(H(.13,.095,.05),.7),o.flank.lerp(H(.3,.22,.12),.7)),e.has(`moistSkin`)&&(Object.assign(o,{scale:e.has(`keratin`)?.0115:0,rough:[.06,.2],pattern:V.spots,patternScale:15,patternAmount:.8,thin:.1}),o.flank.lerp(H(.19,.16,.06),.5),o.accent=H(.03,.026,.014)),t}function sh(e){let t=tf(),n=t.skin,r=e.has(`stance`);return t.legs=eo({from:.13,to:.36,count:4,length:(r?.74:.52)*(e.has(`hydraulic`)?1.14:1),radius:.026*(e.has(`hydraulic`)?.88:1)*(e.has(`claws`)?1.1:1),joints:7,tuck:r?.02:.24,taper:[.9,1.1]}),t.frontal=e.has(`fangs`)?{kind:`claw`,s:.03,q:.6,length:.21,radius:.034,spines:3,spineLength:.014}:{kind:`pincer`,s:.03,q:.62,length:.19,radius:.02,spines:4,spineLength:.008},e.has(`stinger`)?(t.profile=[[0,0,.012,.01,.03,2.3],[.03,0,.044,.024,.08,2.3],[.14,0,.078,.038,.12,2.3],[.3,0,.082,.04,.125,2.2],[.46,0,.07,.036,.1,2.2],[.58,.02,.04,.03,.045,2.1],[.72,.09,.032,.028,.034,2.1],[.88,.2,.03,.026,.032,2.1],[.96,.27,.032,.03,.034,2.1],[1,.3,.02,.02,.022,2.1]],t.segments=[.36,.97,12],t.tail={kind:`spine`,length:.15,width:.024}):e.has(`silk`)&&(t.profile=$(t.profile,.46,1.06,1.25,1.35,1.12),t.tail={kind:`spine`,length:.045,width:.02}),e.has(`hairs`)&&(n.tubercle=.02),e.has(`wax`)&&(n.rough=[.07,.2]),e.has(`dryWaste`)&&n.belly.lerp(H(.5,.46,.36),.4),e.has(`tough`)&&(t.step=.015,n.back.multiplyScalar(.65),n.ringRelief=2.8),e.has(`brood`)&&Object.assign(n,{pattern:V.spots,patternScale:13,patternAmount:.7,accent:H(.5,.42,.3)}),t}var ch=()=>sh(new Set([`stinger`,`tough`]));function lh(e,t){let n=new Set(t),r=(e,t)=>({make:co(e),gait:`swim`,ride:am(e().profile)+.02,distance:t}),i=(e,t)=>{let n=uo(e);return{make:n,gait:`walk`,ride:om(n),distance:t}};switch(e){case`animal`:return lm(n);case`chordate`:{let e=r(()=>th(n),3);return n.has(`bone`)||n.has(`shoal`)||n.has(`countershade`)||(e.make=lo(()=>th(n),.96,n.has(`heart`)||n.has(`arches`))),e}case`arthropod`:return i(()=>nh(n),3);case`fish`:return r(()=>ih(n),2.9);case`scorpion`:return i(()=>ah(n),3.1);case`tetrapod`:{let e=r(()=>oh(n),2.9);return(n.has(`wrist`)||n.has(`digits`))&&(e.ride=om(e.make)),e}case`arachnid`:return i(()=>sh(n),3.6);default:throw Error(`${e} lives in a microscopic stage`)}}var uh={seafloor:[{make:es(function(){let e=is();return e.profile=[[0,-.04,.02,.01,.05,2.2],[.05,-.04,.08,.016,.13,2.2],[.25,-.04,.17,.02,.23,2.3],[.5,-.04,.185,.02,.25,2.3],[.8,-.04,.12,.018,.18,2.2],[1,-.04,.02,.01,.04,2]],e.frill=[.13,15],e.tentacles=[1,.2],e.skin=q({back:H(.34,.22,.13),flank:H(.46,.33,.2),belly:H(.56,.42,.3),accent:H(.16,.08,.05),pattern:V.spots,patternScale:9,patternAmount:.6,tubercle:.03,rough:[.32,.55],thin:.25,finColor:H(.62,.4,.28),finEdge:H(.5,.28,.2),finThin:.8,finRays:20}),e.motion.wave=[.8,.004,.012,1],e.clear=0,as(e)}),gait:`creep`,ride:.05,size:3.6},{make:es(os),gait:`creep`,ride:.09,size:4.4,texture:1024},{make:es(()=>as(is())),gait:`creep`,ride:.14,size:2.6,texture:256}],cambrian:[{make:uo(ud),gait:`walk`,ride:.16,size:3.9},{make:es(function(){let e=is();return e.profile=[[0,0,.018,.018,.02,2.1],[.04,0,.05,.048,.054,2.1],[.12,0,.066,.062,.07,2.1],[.18,0,.05,.048,.053,2.1],[.26,0,.068,.062,.072,2.1],[.7,0,.074,.066,.078,2.1],[.93,0,.056,.05,.058,2.1],[1,0,.018,.018,.02,2.1]],e.rings=36,e.ringDepth=.11,e.tentacles=[16,.045],e.skin=q({back:H(.52,.26,.19),flank:H(.64,.38,.28),belly:H(.7,.5,.4),accent:H(.24,.09,.07),pattern:V.stripe,patternAmount:.3,thin:.45,rough:[.16,.36],tubercle:.01,mouth:H(.4,.12,.1),softColor:H(.42,.2,.12)}),e.motion.wave=[1.1,.02,.05,1],e.clear=0,as(e)}),gait:`creep`,ride:.045,size:4.8,texture:256},{make:uo(function(){let e=da();return e.profile=[[0,0,.01,.008,.016,2.2],[.04,0,.04,.026,.05,2.3],[.14,0,.046,.034,.056,2.3],[.25,0,.032,.03,.036,2.2],[.6,0,.026,.024,.028,2],[1,0,.006,.006,.006,2]],e.segments=[.24,.97,24],e.step=.0035,e.horns=[{base:[.06,.42],to:[-.72,.06,.3],curve:[.05,.02,.17],radius:.021},{base:[.1,.18],to:[-.6,.2,.06],curve:[.02,.14,.05],radius:.018}],e.eyes={s:.03,q:.35,radius:.012,stalk:0,count:1,flat:1},e.legs=eo({from:.24,to:.88,count:18,length:.27,radius:.008,joints:6,tuck:.12,taper:[.9,.35]}),e.antennae=.5,Object.assign(e.skin,{back:H(.1,.13,.16),flank:H(.24,.3,.32),belly:H(.5,.52,.46),rough:[.16,.34],thin:.35,limbColor:H(.4,.42,.36),limbThin:.7,limbJoints:6,hard:H(.28,.36,.42),iris:H(.05,.05,.05),silver:.25}),e.motion.leg=[.5,.2,.35],e}),gait:`swim`,ride:.12,size:3}],reef:[{make:uo(()=>{let e=ud();return Object.assign(e,{genal:0,pleural:0,antennae:.36,eyes:{s:.13,q:.2,radius:.046,stalk:0,count:1,flat:1}}),e.profile=e.profile.map(([e,t,n,r,i,a])=>[e,t,n*1.35,r,i*.86,a]),e}),gait:`walk`,ride:.16,size:3.6},{make:co(function(){let e=ua();return e.profile=[[0,-.02,.014,.008,.03,2.6],[.025,-.02,.04,.016,.06,2.8],[.1,-.022,.078,.022,.09,3],[.22,-.022,.115,.026,.104,3],[.36,-.02,.105,.026,.096,3],[.45,-.01,.07,.03,.066,2.4],[.62,0,.044,.036,.036,2],[.82,.014,.024,.024,.016,2],[1,.07,.006,.006,.003,2]],e.mouth=[.045,.012,.4,.001],e.eye=[.062,.1,.009,.6],e.arms=.26,e.median=[W({from:.5,to:.62,height:.1,sweep:.5,tip:.5,round:.7})],e.paired=[],e.tail={root:.84,upper:[.02,.03],fork:[-.05,-.05],lower:[0,-.1],round:.3},Object.assign(e.skin,{back:H(.1,.075,.045),flank:H(.24,.17,.09),belly:H(.45,.36,.24),accent:H(.05,.035,.02),pattern:V.net,patternScale:30,patternAmount:.4,scale:0,tubercle:.006,relief:1.2,plateEnd:.42,rough:[.4,.66],finRays:0,finThin:.45,finColor:H(.2,.14,.08),limbColor:H(.24,.17,.09),limbJoints:2,hard:H(.45,.36,.22)}),e.skin.sutures=il([.13,0,.13,.42],[.13,.42,.16,1],[.04,.25,.13,.2],[.27,0,.27,.35],[.27,.35,.42,.33],[.13,.33,.27,.35],[.13,.42,.42,.44],[.27,.44,.28,1],[.42,0,.42,1],[.05,0,.055,.16],[.055,.16,.085,.14]),e}),gait:`swim`,ride:.075,size:5},{make:es(()=>tc(!0)),gait:`swim`,ride:.2,size:3.4}],delta:[{make:co(ll),gait:`swim`,ride:.09,size:4.2,land:!1},{make:uo(function(){let e=da();return e.profile=[[0,0,.01,.01,.014,2.1],[.02,0,.028,.022,.03,2.1],[.08,0,.034,.024,.036,2.2],[.5,0,.036,.024,.038,2.2],[.92,0,.03,.022,.03,2.2],[1,0,.012,.01,.012,2.1]],e.segments=[.05,.98,26],e.step=.005,e.eyes={s:.018,q:.32,radius:.0065,stalk:0,count:1,flat:.8},e.legs=eo({from:.08,to:.94,count:40,length:.07,radius:.0036,joints:5,tuck:.16,taper:[.9,.8]}),e.antennae=.09,Object.assign(e.skin,{back:H(.05,.03,.02),flank:H(.13,.075,.04),belly:H(.28,.18,.1),rough:[.18,.36],ringRelief:1.8,limbColor:H(.32,.2,.1),limbJoints:5,thin:.04}),e.motion.wave=[1.2,.012,.012,1],e.motion.vertical=0,e.motion.leg=[.4,.25,.3],e}),gait:`walk`,ride:.05,size:4.6,land:!0},{make:uo(tf),gait:`walk`,ride:.35,size:2.4,land:!0},{make:uo(function(){let e=da();return e.profile=[[0,0,.02,.016,.024,2.1],[.04,.004,.06,.044,.062,2.1],[.14,.004,.078,.058,.078,2.1],[.21,0,.056,.044,.056,2.1],[.3,0,.082,.06,.08,2.1],[.55,.006,.108,.074,.1,2.1],[.8,.004,.088,.062,.084,2.1],[.95,0,.042,.032,.042,2.1],[1,0,.012,.012,.012,2.1]],e.segments=[.22,.97,8],e.step=.006,e.eyes={s:.08,q:.26,radius:.014,stalk:0,count:1,flat:.8},e.legs=eo({from:.27,to:.47,count:3,length:.27,radius:.0145,joints:5,tuck:.1,taper:[.9,.9]}),e.antennae=.3,e.tail={kind:`spine`,length:.17,width:.014},Object.assign(e.skin,{back:H(.2,.19,.24),flank:H(.36,.33,.36),belly:H(.55,.5,.48),accent:H(.08,.07,.11),pattern:V.mottle,patternScale:9,patternAmount:.5,rough:[.4,.62],thin:.3,ringRelief:1.4,limbColor:H(.44,.38,.36),limbJoints:5,limbThin:.4,iris:H(.02,.015,.02),hard:H(.4,.34,.32)}),e.motion.wave=[.6,.002,.008,1],e.motion.leg=[.42,.3,.3],e}),gait:`walk`,ride:.16,size:2,land:!0}]},dh={hunterWorm:{make:es(function(){let e=is();return e.profile=[[0,-.01,.022,.018,.026,2.1],[.03,-.01,.052,.04,.062,2.2],[.1,-.006,.062,.046,.072,2.2],[.18,0,.05,.04,.058,2.2],[.5,0,.056,.044,.064,2.2],[.85,0,.036,.03,.042,2.1],[1,0,.008,.008,.01,2]],e.rings=34,e.ringDepth=.18,e.tentacles=[6,.11],e.eyespot=.011,e.frill=[.045,26],e.skin=q({back:H(.3,.07,.05),flank:H(.52,.17,.1),belly:H(.62,.36,.26),accent:H(.13,.02,.02),pattern:V.bars,patternScale:17,patternAmount:.5,thin:.4,rough:[.12,.3],finColor:H(.62,.26,.16),finEdge:H(.72,.42,.26),finThin:.85,finRays:34,softColor:H(.55,.24,.16),mouth:H(.35,.05,.05)}),e.motion.wave=[1.5,.02,.075,1],e.clear=0,as(e)}),gait:`creep`,ride:.045},opabinia:{make:uo(function(){let e=da();return e.profile=[[0,0,.01,.01,.016,2.2],[.04,0,.034,.03,.045,2.2],[.13,0,.04,.034,.05,2.2],[.35,0,.05,.034,.064,2.2],[.7,0,.038,.026,.044,2.2],[1,.004,.01,.008,.012,2.2]],e.segments=[.13,.96,15],e.eyes={s:.03,q:.28,radius:.017,stalk:.02,count:2,flat:1},e.flaps={from:.17,to:.9,count:15,span:.14,overlap:2.7,droop:.16,lag:.6},e.tail={kind:`fan`,length:.15,width:.055},e.proboscis=.34,Object.assign(e.skin,{back:H(.08,.13,.1),flank:H(.22,.3,.2),belly:H(.5,.5,.36),accent:H(.5,.26,.08),pattern:V.stripe,patternAmount:.6,rough:[.24,.44],thin:.28,finColor:H(.32,.4,.26),finEdge:H(.45,.22,.08),finThin:.85,limbColor:H(.32,.36,.24),limbThin:.35,iris:H(.07,.05,.03),hard:H(.5,.4,.24)}),e.motion.flap=[.55,1.5,.08,.012],e}),gait:`swim`,ride:.12},anomalocaris:{make:uo(ld),gait:`swim`,ride:.12,texture:1024},cladoselache:{make:co(ol),gait:`swim`,ride:.12,texture:1024},dunkleosteus:{make:co(al),gait:`swim`,ride:.16,texture:2048,gape:.75},landScorpion:{make:uo(ch),gait:`walk`,ride:.3,texture:1024},hyneria:{make:co(function(){let e=cl();return e.profile=e.profile.map(([e,t,n,r,i,a])=>[e,t,n*(1.06-.08*e),r*1.1,i*1.18,a]),e.mouth=[.168,0,.7,.0034],e.eye=[.05,.26,.0075,.5],e.teeth=12,e.toothSize=.017,Object.assign(e.skin,{back:H(.035,.04,.026),flank:H(.15,.13,.075),belly:H(.48,.4,.26),patternScale:8,patternAmount:.7,scale:.0165,relief:1.35}),e.motion.wave=[.9,.008,.08,2],e}),gait:`swim`,ride:.12,texture:2048,gape:.7}},eg=e=>.28*e.r+.62*e.g+.1*e.b,tg=[`back`,`flank`,`belly`,`accent`,`finColor`,`finEdge`,`limbColor`,`softColor`];function ng(e,t){let n={...e.skin},r=eg(t);for(let e of tg){let i=n[e],a=t.clone().multiplyScalar((.16+.8*eg(i))/r);n[e]=i.clone().lerp(a,.74)}return{...e,skin:n,...e.clear&&{clear:e.clear*.55}}}var rg=class{pipeline;scene;make;light;color;near=null;mid;far;wanted=!1;constructor(e,t,n,r,i,a=512,o=[14,170,460]){this.pipeline=e,this.scene=t,this.make=n,this.light=r,this.color=i,this.few=o[0],this.mid=new ai(e,this.model(1),o[1],r,a),this.far=new ai(e,this.model(2),o[2],r,this.mid),t.add(this.mid.mesh,this.far.mesh)}few;model(e){let t=this.make(e);return this.color?ng(t,this.color):t}begin(){this.wanted&&!this.near&&(this.near=new ai(this.pipeline,this.model(0),this.few,this.light,this.mid),this.scene.add(this.near.mesh)),this.wanted=!1;for(let e of[this.near,this.mid,this.far])e?.begin()}add(e,t){let n=t.lod(e.pos,e.size);n<0||(n===0&&(this.wanted=!0),(n===0&&this.near&&this.near.mesh.count<this.few?this.near:n<2?this.mid:this.far).add(e))}end(){for(let e of[this.near,this.mid,this.far])e?.end()}dispose(){for(let e of[this.near,this.far,this.mid])e&&(e.mesh.removeFromParent(),e.dispose())}},ig=(e,t,n)=>new D(e,t,n),ag=(e,t=0,n=1)=>e<t?t:e>n?n:e,og=(e,t,n)=>{let r=ag((n-e)/(t-e));return r*r*(3-2*r)},sg=new k(0,1,0),cg=new k(1,0,0),lg=new se,ug=new k,dg=new k,e_={animal:3.3,chordate:5.4,arthropod:4,fish:5.2,scorpion:5,tetrapod:6,arachnid:4},t_=ig(.42,.035,.03),n_=ig(.34,.46,.55),r_=ig(.6,.56,.46),i_={chordate:t_,fish:t_,tetrapod:t_,arthropod:n_,scorpion:n_,arachnid:n_},a_=ig(.95,.92,.42),o_=ig(2.1,.5,.4),s_=ig(.75,1.15,1.75),c_=class e extends u{sea;stage;air;locals;beasts;now=[];was=[];stale=new Set;pose=ri();wild=new Map;wounds=0;constructor(e,t,n,r,i,a,o,s){super(e,t,n,r,(e,t)=>(a[t]??0)*(.7+4.6*e),()=>!0),this.sea=n,this.stage=i,this.air=a,this.locals=o,this.beasts=s}static async create(t,n,r,i){let a=new en,{id:o}=n,s=o===`delta`?await em(t,a,r,i===`arachnid`):await rp(t,a,o,r,n.ceiling);await on();let l=[],u=new Map;for(let e of uh[o])l.push({is:e,herd:new rg(t,a,e.make,s.light,null,e.texture??512,[6,60,170])}),await on();for(let e of ln[o]){let n=dh[e.id];u.set(e.id,{is:n,herd:new rg(t,a,n.make,s.light,null,n.texture??512,[2,2,2])}),await on()}return new e(t,a,s,new c(r),n,[],l,u)}dress(e,t){t!==1&&this.stale.add(t)}sew(e){for(let t of this.stale){let{lineage:n,run:r,look:i}=this.shown(e,t),a=`${i}:${n}:${r.genome.join()}`,o=this.now[t];if(o?.key===a)continue;let s=lh(n,r.genome);this.was[t]?.herd.dispose(),this.was[t]=o,this.now[t]={key:a,body:s,herd:new rg(this.pipeline,this.scene,s.make,this.sea.light,dt[i].skin,512)},this.air[t]=s.gait===`swim`?.8:s.gait===`pulse`?1.2:0}this.stale.clear()}adopt(e){super.adopt(e),this.wild.clear();let t=new Float32Array(4096),{size:n}=e;for(let r=0;r<64;r++)for(let i=0;i<64;i++){let a=(i+.5)/64*n,o=(r+.5)/64*n,s=.72+.2*Math.sin(i*1.7+r*.6)*Math.sin(r*1.3-i*.4);for(let t of e.places){let n=og(t.r*1.7,t.r*.5,e.apart(t,{x:a,z:o}));n>0&&(s+=(ag(t.food/34-.16-(t.asks.current?.8:0))-s)*n)}t[r*64+i]=ag(s)}this.sea.graze(t)}clear(e,t,n){this.clock(e,n),this.sea.clear(t.dist)}draw(e,t,n){let{sea:r,now:i,was:a,crowd:o,locals:s,beasts:c}=this;this.sew(e),r.sight.look(t.camera,this.pipeline.height);let l=[...i,...a].flatMap(e=>e?[e.herd]:[]).concat(s.map(e=>e.herd),[...c.values()].map(e=>e.herd));for(let e of l)e.begin();let u=new Set;for(let t of o.list){if(t.seen<.03)continue;let{c:r}=t.u;if(r===1)this.local(e,t,n);else{let o=(t.due>0?a[r]:void 0)??i[r];if(t.due>0&&u.add(r),!o)continue;let{lineage:s,traits:c}=e.clades[r];this.one(e,t,o.body,o.herd,e_[s]*ag(c.size/un[s].base.size,.75,1.6),n)}}this.hunt(e,t);for(let e of l)e.end();for(let[e,t]of a.entries())t&&!u.has(e)&&(t.herd.dispose(),a[e]=void 0)}local(e,t,n){let{u:r}=t,{locals:i,wild:a}=this,o=a.get(r.id);if(o===void 0){let t=e.places[r.at],n=this.stage.id===`delta`&&this.ground.floor(r.x,r.z)>-.4,s=i.map((e,t)=>t).filter(e=>i[e].is.land===void 0||i[e].is.land===n);o=s[((t?.i??0)+ +(r.seed>.84))%s.length],a.set(r.id,o)}let{is:s,herd:c}=i[o];this.one(e,t,s,c,s.size,n,s.gait===`swim`?.8*(.4+3.4*r.lift):0)}one(e,t,n,r,a,o,s=0){let{pose:c,ground:u,sea:d}=this,{u:f}=t,{gait:p,ride:m}=n,h=l(t),g=t.gone>0,_=f.seed*40,v=c.size=a*(.9+.2*f.seed)*(.32+.68*t.grown)*og(0,.35,h)*t.seen;if(v<.05)return;let y=f.shut>e.time,b=t.bite*(.5+.5*Math.sin(o.time*8+_)),ee=g||y?0:ag(t.v/6,0,1.4),x=t.hurt<.35?1-t.hurt/.35:0,S=Math.cos(t.h),C=Math.sin(t.h),w=.16*v*t.bite*Math.sin(o.time*8+_),te=t.x+S*w,T=t.z+C*w,E=p===`swim`?2.1:p===`creep`?1.3:1.6;if(c.phase=t.phase*E+(y?0:o.time*(p===`pulse`?2.4:.8))+_,c.legPhase=c.phase*1.5,c.yaw=ag(t.bend*v/(t.v+v*.8),-.9,.9)*+!g+.3*x*Math.sin(o.time*23+_),c.pitch=0,c.jaw=.03+.62*b,c.grab=.12+.08*Math.sin(o.time*.9+_)+.9*b,c.tuck=y?.9:0,p===`pulse`)c.pos.set(te,t.y+m*v,T),this.sink(c,v),c.quat.setFromUnitVectors(sg,dg.set(S*.09*t.v,1,C*.09*t.v).normalize()).multiply(lg.setFromAxisAngle(sg,_)),c.amp=y?.1:.45+.5*ee+.3*t.bite,c.yaw=0,c.legAmp=0;else{let e=u.lie(te,T,S,C,v,ug,p===`creep`?1:p===`walk`?.35:0),n=e.y+m*v;if(p===`stand`)c.pos.set(te,n-.02*v,T),c.quat.setFromUnitVectors(sg,ug.lerp(sg,.3).normalize()).multiply(lg.setFromAxisAngle(sg,_)),c.amp=c.yaw=c.legAmp=0;else if(p===`swim`){let r=this.stage.id===`delta`?-.14*v:1/0,a=Math.max(n,Math.min(s?n+s:t.y+m*v,r)),l=og(.12*v,.7*v,a-n);c.pos.set(te,a,T),i(S,e.climb*(1-l)+.05*Math.sin(o.time*.8+_)*l,C,c.quat,ug.lerp(sg,l).normalize()),c.amp=y?.05:.22+.8*ee+.4*t.bite,c.legAmp=y?0:.08+(1.1-.6*l)*ee}else c.pos.set(te,n,T),i(S,e.climb,C,c.quat,ug),c.pitch=e.arch,c.amp=y?0:.2+.8*ee+.4*t.bite,c.legAmp=y?0:Math.min(1.15,.06+1.15*ee)}if(g){let e=og(0,.8,1-h);p!==`stand`&&p!==`pulse`&&c.quat.multiply(lg.setFromAxisAngle(cg,e*(f.seed>.5?2.5:-2.5))),c.pos.y=Math.max(u.floor(c.pos.x,c.pos.z)+.05*v,c.pos.y-1.2*e*e),c.amp=c.legAmp=0}c.tint.setRGB(1.12+.24*(f.seed-.5),1.12+.2*(f.seed*7.3%1-.5),1.12+.24*(f.seed*3.9%1-.5));let ne=1-ag(f.hp);c.tint.multiplyScalar(1-.4*ne),f.ill>0&&!g&&c.tint.lerp(a_,.5+.35*Math.sin(o.time*6+_)),x>0&&c.tint.lerp(o_,.75*x),t.flash>0&&c.tint.lerp(s_,.5*t.flash).multiplyScalar(1+2.2*Math.sin(Math.PI*t.flash)**2),r.add(c,d.sight)}sink(e,t){this.stage.id===`delta`&&(e.pos.y=Math.min(e.pos.y,-.3*t))}hunt(e,t){let{pose:n,ground:r}=this;for(let a of e.hunters.list){let o=this.beasts.get(a.kind.id);if(!o||!e.sees(a.x,a.z))continue;let{gait:s,ride:c,gape:l}=o.is,u=e.time-a.since,d=a.state===`dead`?og(0,3,u):0,f=a.kind.size*(a.state===`dead`?1-og(6,9,u):1),p=Math.hypot(a.vx,a.vz),m=a.state===`hunt`?Math.sin(Math.PI*ag(u/.7)):0,h=Math.cos(a.h),g=Math.sin(a.h),_=ag(1-(e.time-a.hit)/.25);t.near(a.x+a.vx*e.ahead,0,a.z+a.vz*e.ahead,dg);let v=dg.x,y=dg.z,b=r.lie(v,y,h,g,f*.8,ug,s===`creep`?1:.2),ee=b.y+c*f,x=s===`swim`?Math.max(ee,Math.min(ee+1.6+.06*f,this.stage.id===`delta`?-.1*f:1/0)):ee,S=s===`swim`?.8:0;n.size=f,n.phase=e.time*(s===`swim`?1.4+.42*p/Math.sqrt(f/8):1+.5*p),n.legPhase=n.phase*1.4,n.amp=(.3+.75*ag(p/a.kind.speed,0,1.3))*(1-d),n.legAmp=Math.min(1.1,.1+p/a.kind.speed)*(1-d),n.yaw=.16*Math.sin(e.time*.5+a.id),n.pitch=b.arch*(1-S),n.jaw=.05+(l??.6)*Math.max(m,.3*d),n.grab=.1+.9*m,n.tuck=0,n.pos.set(v,x,y),i(h,b.climb*(1-S),g,n.quat,ug.lerp(sg,S).normalize()),d&&n.quat.multiply(lg.setFromAxisAngle(cg,2.4*d)),n.tint.setScalar(1.15).lerp(o_,.5*_),o.herd.add(n,this.sea.sight)}}tell(e,t,n){if(super.tell(e,t,n),e.t!==`fell`||this.wounds>12||!t.sees(e.u.x,e.u.z))return;let r=n.near(e.u.x,this.ground.top(e.u.x,e.u.z)+1.4,e.u.z,dg);r.distanceTo(n.at)>n.dist||(this.wounds++,this.spill({kind:`blood`,x:r.x,y:r.y,z:r.z,r:1.5,life:2.4,color:i_[t.clades[e.u.c].lineage]??r_,dense:.8}))}extra(){this.wounds=this.traces.reduce((e,t)=>e+ +(t.kind===`blood`),0)}dispose(){for(let e of[...this.now,...this.was])e?.herd.dispose();for(let e of this.locals)e.herd.dispose();for(let e of this.beasts.values())e.herd.dispose();super.dispose()}};export{c_ as MacroRealm};