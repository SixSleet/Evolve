import{Dt as e,F as t,Gt as n,H as r,It as i,K as a,Kt as o,Mt as s,Nt as c,Pt as l,St as u,Tt as d,Ut as f,V as p,Wt as m,X as h,Y as g,Z as _,at as v,c as y,ct as b,dt as x,et as S,gt as ee,ht as te,it as ne,jt as C,mt as re,n as ie,nt as ae,ot as oe,rt as se,st as ce,vt as w,wt as le,xt as T,yt as ue}from"./sides-BSNAapfQ.js";var de=`
uniform vec4 uLand[16], uLandHas[16], uLandGets[16];
uniform float uLandLine;
uniform sampler2D tSeen;`,et=`
  {
    float seen = smoothstep(0.1, 0.9, texture2D(tSeen, vWPos.xz / uTile + 0.5).r);
    outgoingLight = mix(vec3(dot(outgoingLight, vec3(0.3, 0.59, 0.11))) * vec3(0.8, 0.95, 1.1), outgoingLight, 0.35 + 0.65 * seen) * (0.3 + 0.7 * seen);
    for (int i = 0; i < 16; i++) {
      vec4 l = uLand[i];
      vec2 d = vWPos.xz - l.xy;
      d -= uTile * floor(d / uTile + 0.5);
      float q = length(d) - l.z;
      if (l.z <= 0.0 || q > uLandLine * 6.0) continue;
      vec4 a = uLandHas[i], b = uLandGets[i];
      float edge = smoothstep(uLandLine * 1.5, uLandLine * 0.5, abs(q)), halo = exp(-abs(q) / (uLandLine * 3.0)) * step(q, 0.0) + exp(-abs(q) / (uLandLine * 1.4)) * step(0.0, q);
      float film = smoothstep(0.0, -2.0, q) * a.w;
      outgoingLight = mix(outgoingLight, dot(outgoingLight, vec3(0.4, 0.5, 0.1)) * a.rgb * 1.7, 0.42 * film);
      outgoingLight += a.rgb * a.w * (0.035 * film + edge * 0.85 + halo * 0.12);
      outgoingLight += vec3(1.0) * b.w * (edge * 0.55 + halo * 0.2 + 0.03 * smoothstep(0.0, -2.0, q));
      float turn = fract(atan(d.x, -d.y) / 6.2831853);
      float past = smoothstep(uLandLine * 2.6, uLandLine * 1.2, abs(q)) * step(turn, l.w) * step(0.001, l.w);
      outgoingLight = mix(outgoingLight, b.rgb * 1.3, past);
    }
  }`,tt=`
  if (uCut.w > 0.0) {
    vec3 cr = vWPos - cameraPosition, ca = uCut.xyz - cameraPosition;
    float cl = length(ca);
    ca /= cl;
    float cs = dot(cr, ca), cd = length(cr - ca * cs) * cl / max(cs, 0.05);
    float ck = smoothstep(uCut.w * 1.14, uCut.w * 0.9, cd) * smoothstep(cl - uCut.w * 0.3, cl - uCut.w * 0.9, cs);
    if (ck > 0.02 + 0.96 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))))) discard;
  }`,E=`
  // Draw the copy of this instance that is nearest to the viewer.
  wpos.xz -= uTile * floor((ibase.xz - uEye.xz) / uTile + 0.5);`;function D(e,t,n){let r=e;return r=r.replace(`#include <common>`,`#include <common>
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
  gl_Position = projectionMatrix * mvPosition;`),r=r.replace(`#include <worldpos_vertex>`,`vec4 worldPosition = vec4(wpos, 1.0);`)}function nt(e,t){let n=e;return n=n.replace(`#include <common>`,`#include <common>
uniform float uTime;
uniform vec3 uEye;
uniform float uTile;
varying vec3 vWPos;
${t.cut?`uniform vec4 uCut;`:``}
${t.land?de:``}
${t.fragmentPars??``}`),t.cut&&(n=n.replace(`#include <clipping_planes_fragment>`,tt)),t.albedo&&(n=n.replace(`#include <alphamap_fragment>`,`${t.albedo}
#include <alphamap_fragment>`)),t.surface&&(n=n.replace(`#include <normal_fragment_begin>`,`${t.surface}
#include <normal_fragment_begin>`)),t.normal&&(n=n.replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
${t.normal}`)),t.material&&(n=n.replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
${t.material}`)),t.sun&&(n=n.replace(`#include <lights_fragment_begin>`,g.lights_fragment_begin.replace(/getDirectionalLightInfo\( directionalLight, directLight \);/,`getDirectionalLightInfo( directionalLight, directLight );
${t.sun}`))),t.occlusion&&(n=n.replace(`#include <aomap_fragment>`,`{ float occ = ${t.occlusion}; reflectedLight.indirectDiffuse *= occ; reflectedLight.indirectSpecular *= occ; }`)),n=n.replace(`#include <opaque_fragment>`,`${t.final??``}
  ${t.land?et:``}
  gl_FragColor = vec4(min(outgoingLight, vec3(400.0)), max(vViewPosition.z, 0.02));`),n=n.replace(`#include <tonemapping_fragment>`,``).replace(`#include <colorspace_fragment>`,``)}function O(e,t){let n=0x811c9dc5,r=16777619,i=0;for(let e of[`vertexPars`,`vertexLocal`,`vertexWorld`,`fragmentPars`,`albedo`,`surface`,`normal`,`material`,`sun`,`occlusion`,`final`]){let a=`${e}:${t[e]??``};`;i+=a.length;for(let e=0;e<a.length;e++){let t=a.charCodeAt(e);n=Math.imul(n^t,16777619),r=Math.imul(r+t,0x5bd1e995)^r>>>13}}return`${e}${t.cut?`c`:``}${t.land?`l`:``}-${i}-${(n>>>0).toString(36)}-${(r>>>0).toString(36)}`}function k(e,t={}){let n=O(`lit`,t);return e.onBeforeCompile=e=>{Object.assign(e.uniforms,r,t.uniforms),e.vertexShader=D(e.vertexShader,t,!1),e.fragmentShader=nt(e.fragmentShader,t)},e.customProgramCacheKey=()=>n,e}function A(e,t={}){let n=new le(t),{vertexPars:i,vertexLocal:a,vertexWorld:o}=e,s=O(`depth`,{...i?{vertexPars:i}:{},...a?{vertexLocal:a}:{},...o?{vertexWorld:o}:{}});return n.onBeforeCompile=t=>{Object.assign(t.uniforms,r,e.uniforms),t.vertexShader=D(t.vertexShader,e,!0)},n.customProgramCacheKey=()=>s,n}var j=(e,t,n=3)=>`
  #if NUM_DIR_LIGHTS > 0
  {
    vec3 Lt = normalize(directionalLights[0].direction + normal * 0.35);
    float through = pow(clamp(dot(normalize(vViewPosition), -Lt), 0.0, 1.0), ${n.toFixed(2)}) + 0.12;
    outgoingLight += directionalLights[0].color * RECIPROCAL_PI * through * (${e}) * (${t});
  }
  #endif`;function rt(...e){let t={uniforms:{}},n=[`vertexPars`,`vertexLocal`,`vertexWorld`,`fragmentPars`,`albedo`,`surface`,`normal`,`material`,`sun`,`final`],r=[];for(let i of e){Object.assign(t.uniforms,i.uniforms);for(let e of n)i[e]&&(t[e]=t[e]?`${t[e]}
${i[e]}`:i[e]);i.occlusion&&r.push(`(${i.occlusion})`),i.cut&&(t.cut=!0),i.land&&(t.land=!0)}return r.length&&(t.occlusion=r.join(` * `)),t}var M=`
mat3 frame(vec3 n, vec3 p, vec2 uv) {
  vec3 dp1 = dFdx(p), dp2 = dFdy(p);
  vec2 du1 = dFdx(uv), du2 = dFdy(uv);
  vec3 dp2p = cross(dp2, n), dp1p = cross(n, dp1);
  vec3 t = dp2p * du1.x + dp1p * du2.x;
  vec3 b = dp2p * du1.y + dp1p * du2.y;
  float inv = inversesqrt(max(max(dot(t, t), dot(b, b)), 1e-20));
  return mat3(t * inv, b * inv, n);
}`;function it(e,t,n={}){return{uniforms:{tScanC:{value:e},tScanN:{value:t},uScanTint:{value:n.tint??new S(1,1,1)},uScan:{value:new m(n.desaturate??0,n.relief??1)}},vertexPars:`varying vec2 vScan;`,vertexLocal:`vScan = uv;`,fragmentPars:`varying vec2 vScan; uniform sampler2D tScanC, tScanN; uniform vec3 uScanTint; uniform vec2 uScan; vec4 sCol, sDet;
${M}`,albedo:`sCol = texture2D(tScanC, vScan); sDet = texture2D(tScanN, vScan);
      ${n.cutout?`if (sCol.a < 0.45) discard;`:``}
      vec3 sa = sCol.rgb * sCol.rgb;
      diffuseColor.rgb *= mix(sa, vec3(dot(sa, vec3(0.3, 0.6, 0.1))), uScan.x) * uScanTint;`,surface:`roughnessFactor = sDet.b;`,normal:`vec2 sxy = (sDet.xy * 2.0 - 1.0) * uScan.y; normal = normalize(frame(normal, -vViewPosition, vScan) * vec3(sxy, sqrt(max(0.05, 1.0 - dot(sxy, sxy)))));`,occlusion:`sDet.a`}}var at=class{pipeline;mesh;material;constructor(e,n){this.pipeline=e;let a=new te;a.setAttribute(`position`,new b([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),a.setIndex([0,1,2,0,2,3]);let s=new Float32Array(n.count*4);for(let e=0;e<s.length;e++)s[e]=Math.random();a.setAttribute(`aSeed`,new re(s,4)),a.instanceCount=n.count,this.material=new i({transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:201,blendDst:201,blendEquation:100,uniforms:{...r,tScene:{value:null},uResolution:e.resolution,uRange:{value:n.range},uSize:{value:new m(...n.size)},uA:{value:n.colorA},uB:{value:n.colorB},uDrift:{value:n.drift},uSwirl:{value:n.swirl},uBright:{value:n.brightness},uSun:{value:n.sun},uHaze:{value:n.haze},uDof:{value:new o},uPxPerUnit:{value:1}},vertexShader:`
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
        }`}),this.mesh=new u(a,this.material),this.mesh.frustumCulled=!1,this.mesh.layers.set(t.particles)}update(e,t,n){let i=this.material.uniforms;i.tScene.value=this.pipeline.sceneTexture,i.uDof.value.set(t,n.aperture*r.uBlur.value,n.maxBlur,1),i.uPxPerUnit.value=this.pipeline.height/(2*Math.tan(e.fov*Math.PI/360))}dispose(){this.mesh.geometry.dispose(),this.material.dispose()}};function ot(e,t){let n=Math.max(0,(Math.sin(e*.045-1.1)-.4)/.6)*ct(.25,.9,t);return{line:-6+40*n,pulse:n}}function st(e,{t,age:n}){let r=Math.sin(t/e.period*Math.PI*2+e.phase+1.2);return Math.min(1,Math.max(.12,.72+.55*r))*(1-.3*n)}var ct=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},N=new n(0,1,0);function lt(e,t,n=new C){return n.setFromUnitVectors(N,e).multiply(new C().setFromAxisAngle(N,t))}function P(e){return{land:!0,...e,vertexWorld:`${E}
${e.vertexWorld??``}`}}function ut(e,t,n,r={}){let i=new ee(e,t,n.length),a=new T;return n.forEach((e,t)=>{a.compose(e.pos,e.quat,e.scale),i.setMatrixAt(t,a),e.color&&i.setColorAt(t,e.color)}),i.instanceMatrix.needsUpdate=!0,i.frustumCulled=!1,i.castShadow=r.cast??!0,i.receiveShadow=r.receive??!0,i.castShadow&&r.hooks&&(i.customDepthMaterial=A(r.hooks)),i}var dt=(e,t)=>P({cut:!0,vertexPars:`attribute float aH; varying float vH;`,vertexLocal:`vH = aH;`,fragmentPars:`varying float vH;
      float cnoise(vec3 p) { return fract(sin(dot(floor(p), vec3(12.9, 78.2, 37.7))) * 43758.5); }`,albedo:`diffuseColor.rgb *= mix(0.35, 1.0, smoothstep(0.0, 0.45, vH));
      diffuseColor.rgb *= 0.85 + 0.3 * cnoise(vWPos * vec3(3.0, 0.7, 3.0));`,surface:`roughnessFactor = clamp(roughnessFactor + 0.18 * cnoise(vWPos * 5.0) - 0.05, 0.05, 1.0);`,occlusion:`mix(0.18, 1.0, smoothstep(0.0, 0.5, vH))`,final:j(e,t,2.4)});function en(e,t,r){let i=[],a=[],o=(t,r)=>Array.from({length:e},(i,a)=>{let o=a/e*Math.PI*2;return new n(Math.cos(o)*r,t,Math.sin(o)*r)}),s=o(-.12,.5),c=o(1-t,.5*r),l=new n(.05,1,.03),u=(e,t,n)=>{for(let r of[e,t,n])i.push(r.x,r.y,r.z),a.push(Math.max(0,r.y))};for(let t=0;t<e;t++){let n=(t+1)%e;u(s[t],c[t],c[n]),u(s[t],c[n],s[n]),u(c[t],l,c[n])}let d=new _;return d.setAttribute(`position`,new b(i,3)),d.setAttribute(`aH`,new b(a,1)),d.computeVertexNormals(),d}function tn(t,r){let i=new e(1,0).getAttribute(`position`),a=[],o=[],s=new T,c=new n;for(let e=0;e<t;e++){let l=1-2*(e+.5)/t,u=Math.sqrt(1-l*l),d=e*2.39996323,f=new n(Math.cos(d)*u,l,Math.sin(d)*u),p=new C().setFromEuler(new ce(r()*6,r()*6,r()*6)),m=1.9/Math.sqrt(t)*(.85+r()*.35);s.compose(f.multiplyScalar(.92+r()*.05),p,new n(m,m,m));for(let e=0;e<i.count;e++)c.fromBufferAttribute(i,e).applyMatrix4(s),a.push(c.x,c.y,c.z),o.push(c.length()*.5+.5*(c.y*.5+.5))}let l=new _;return l.setAttribute(`position`,new b(a,3)),l.setAttribute(`aH`,new b(o,1)),l.computeVertexNormals(),l}var F=new WeakMap,nn=[[2,.5],[5,.3],[11,.2]],rn=[[1,0],[-1,0],[0,1],[0,-1],[.7,.7],[-.7,.7],[.7,-.7],[-.7,-.7]];async function an(e){let t=F.get(e);if(t)return t;let n=e.res,{data:r}=e,i=e.size/n,o=ne.toHalfFloat,s=new Uint16Array(n*n*4),c=e=>(e%n+n)%n*n,l=e=>(e%n+n)%n,u=nn.flatMap(([e,t])=>rn.map(([n,r])=>({i:Math.round(n*e),j:Math.round(r*e),near:1/(e*i),share:t*.125/1.5708})));for(let e=0;e<n;e++){let t=u.map(t=>c(e+t.j)),d=e*n,f=c(e+1),p=c(e-1);for(let e=0;e<n;e++){let n=r[d+e],a=(r[d+l(e+1)]-r[d+l(e-1)])/(2*i),c=(r[f+e]-r[p+e])/(2*i),m=1/Math.sqrt(a*a+1+c*c),h=0;for(let i=0;i<u.length;i++){let a=u[i],o=r[t[i]+l(e+a.i)]-n;o>0&&(h+=Math.atan(o*a.near)*a.share)}let g=(d+e)*4;s[g]=o(n),s[g+1]=o(-a*m),s[g+2]=o(-c*m),s[g+3]=o(Math.max(0,1-h*1.5)**1.4)}await a()}return F.set(e,s),s}async function on(e){let t=new se(await an(e),e.res,e.res,s,x);return t.wrapS=t.wrapT=l,t.minFilter=w,t.magFilter=w,t.needsUpdate=!0,t}function sn(e,t,n){let r=[0,0,0],i=[],a=4.6;for(let i=1;i<=e;i++){let o=n*(Math.exp(a*i/e)-1)/(Math.exp(a)-1);for(let e=0;e<t;e++){let n=(e+i%2*.5)/t*Math.PI*2;r.push(Math.cos(n)*o,0,Math.sin(n)*o)}}let o=(e,n)=>e===0?0:1+(e-1)*t+n%t;for(let e=0;e<t;e++)i.push(0,o(1,e+1),o(1,e));for(let n=1;n<e;n++)for(let e=0;e<t;e++)n%2?i.push(o(n,e),o(n,e+1),o(n+1,e+1),o(n,e),o(n+1,e+1),o(n+1,e)):i.push(o(n,e),o(n,e+1),o(n+1,e),o(n,e+1),o(n+1,e+1),o(n+1,e));let s=new _;s.setAttribute(`position`,new b(r,3));let c=new Float32Array(r.length);for(let e=1;e<c.length;e+=3)c[e]=1;return s.setAttribute(`normal`,new h(c,3)),s.setIndex(i),s}var cn=class e{heightMap;mesh;static async create(t){return new e(t,await on(t.field))}constructor(e,t){this.heightMap=t;let n=e.hooks??{},r={tHeight:{value:this.heightMap},tCol:{value:e.color},tDet:{value:e.detail},uRepeat:{value:1/e.repeat},uTint:{value:e.tint??new S(1,1,1)},uDesat:{value:e.desaturate??0},uRelief:{value:e.relief??1},uRough:{value:new m(...e.roughness??[0,1])},uClose:{value:e.close??0},...n.uniforms},i=k(new d({color:0xffffff,roughness:1,metalness:0}),{land:!0,uniforms:r,vertexPars:`uniform sampler2D tHeight;
${n.vertexPars??``}`,vertexWorld:`
        wpos.xz += uEye.xz;
        vec4 hf = textureLod(tHeight, wpos.xz / uTile, 0.0);
        wpos.y = hf.r;
        ${n.vertexWorld??``}`,fragmentPars:`
        uniform sampler2D tHeight, tCol, tDet;
        uniform float uRepeat, uDesat, uRelief, uClose;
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
        ${n.fragmentPars??``}`,albedo:`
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
        float nearK = uClose * smoothstep(24.0, 5.0, length(vViewPosition));
        vec3 grain = vec3(1.0);
        if (nearK > 0.01) {
          vec2 uvc = mat2(0.62, 0.785, -0.785, 0.62) * vWPos.xz * uRepeat * 5.7 + 0.3;
          vec4 cc = texture2D(tCol, uvc), cd = texture2D(tDet, uvc);
          grain = mix(grain, clamp(cc.rgb / max(textureLod(tCol, uvc, log2(float(textureSize(tCol, 0).x)) - 1.0).rgb, 0.05), 0.4, 1.7), nearK);
          pert.xz += (cd.xy * 2.0 - 1.0) * 0.75 * nearK;
          gDet.zw = mix(gDet.zw, gDet.zw * 0.5 + cd.zw * 0.5, nearK);
        }
        gN = normalize(baseN + pert * uRelief);
        vec3 a = gCol.rgb * gCol.rgb * grain * grain; // close to sRGB decode, cheaper
        a = mix(a, vec3(dot(a, vec3(0.3, 0.6, 0.1))), uDesat) * uTint;
        a *= 0.8 + 0.4 * vnoise(vWPos.xz * uRepeat * 0.23);
        diffuseColor.rgb = a;
        ${n.albedo??``}`,surface:`
        roughnessFactor = mix(uRough.x, uRough.y, gDet.z);
        ${n.surface??``}`,normal:`
        normal = normalize((viewMatrix * vec4(gN, 0.0)).xyz);
        ${n.normal??``}`,occlusion:`gOpen * mix(0.45, 1.0, gDet.w)`,...n.material?{material:n.material}:{},...n.sun?{sun:n.sun}:{},...n.final?{final:n.final}:{}});this.mesh=new u(sn(120,144,e.far??130),i),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.heightMap.dispose()}},ln=new T,I=new n,L=new n,un=new n,dn=new n(0,1,0);function er(e,t,n,r,i=dn){return I.set(e,t,n).normalize(),L.copy(i).addScaledVector(I,-i.dot(I)),L.lengthSq()<1e-6&&L.set(1,0,0),L.normalize(),un.crossVectors(I,L),r.setFromRotationMatrix(ln.makeBasis(I,L,un))}var tr=1.1,nr=2.6,rr=90,ir=class{ground;floats;onTop;list=[];by=new Map;turn=0;constructor(e,t,n){this.ground=e,this.floats=t,this.onTop=n}meet(e,t,n){let r={u:e,x:e.x,y:this.height(e),z:e.z,h:e.h,bend:0,v:0,phase:e.seed*40,grown:n&&t.time-e.born<1?.35:1,seen:t.mine(e.c)||t.sees(e.x,e.z)?1:0,flash:0,due:0,gone:0,starved:!1,hurt:9,bite:0};return this.by.set(e.id,r),this.list.push(r),r}height(e){return(this.onTop(e.c)?this.ground.top(e.x,e.z):this.ground.floor(e.x,e.z))+this.floats(e.lift,e.c)}update(e,t,n,r){let{size:i}=e,a=!this.list.length,o=this.turn++%6;for(let t of e.units)this.by.has(t.id)||this.meet(t,e,!a);let s=0;for(let a of this.list){let{u:c}=a;if(c.dead&&(a.gone+=r),a.gone>tr){this.by.delete(c.id);continue}this.list[s++]=a;let l=1-Math.exp(-n*7);if(!c.dead){let t=y(c.h-a.h,Math.PI*2)*l;a.h+=t,a.bend+=((n>0?t/n:0)-a.bend)*(1-Math.exp(-n*5)),a.v+=(Math.hypot(c.vx,c.vz)-a.v)*l,a.phase+=n*(1.1+.62*a.v),a.y+=(this.height(c)-a.y)*(1-Math.exp(-n*4)),a.hurt=e.time-c.hit;let r=c.foe&&!c.foe.dead?c.foe:null;a.bite+=((r&&Math.hypot(y(r.x-c.x,i),y(r.z-c.z,i))<2.8?1:0)-a.bite)*(1-Math.exp(-n*8))}let u=c.dead?0:e.ahead;a.x=c.x+c.vx*u+i*Math.round((t.at.x-c.x)/i),a.z=c.z+c.vz*u+i*Math.round((t.at.z-c.z)/i),a.grown=Math.min(1,a.grown+n/nr),e.mine(c.c)?a.seen=1:c.id%6===o&&(a.seen+=(+!!e.sees(c.x,c.z)-a.seen)*Math.min(1,r*24)),a.due>0&&(a.due-=r)<=0&&(a.flash=1),a.flash=Math.max(0,a.flash-r/1.1)}this.list.length=s}sweep(e,t,n){let r=e.mine(t)?{x:n.at.x,z:n.at.z}:e.places[e.n[t].indexOf(Math.max(...e.n[t]))]??{x:0,z:0},i=0;for(let n of this.list)n.u.c===t&&!n.gone&&(n.due=.02+e.apart(n.u,r)/rr,i=Math.max(i,n.due));return i}tell(e){if(e.t===`starved`){let t=this.by.get(e.u.id);t&&(t.starved=!0)}}clear(){this.list.length=0,this.by.clear()}of(e){return this.by.get(e)}},ar=e=>e.gone?Math.max(0,1-e.gone/tr):1,R=200,z=24,B=(e,t,n)=>e<t?t:e>n?n:e,or=class{n;size;v;constructor(e,t){this.n=e,this.size=t,this.v=new Float32Array(e*e)}at(e,t){let{n,v:r,size:i}=this,a=(e/i+.5)*n-.5,o=(t/i+.5)*n-.5,s=Math.floor(a),c=Math.floor(o),l=a-s,u=o-c,d=e=>(e%n+n)%n,f=d(c)*n,p=d(c+1)*n,m=d(s),h=d(s+1);return(r[f+m]*(1-l)+r[f+h]*l)*(1-u)+(r[p+m]*(1-l)+r[p+h]*l)*u}soften(e){let{n:t,v:n}=this,r=e=>(e%t+t)%t;for(let i=0;i<e;i++){let e=n.slice();for(let i=0;i<t;i++)for(let a=0;a<t;a++){let o=e[i*t+a]*2;for(let[n,s]of[[1,0],[-1,0],[0,1],[0,-1]])o+=e[r(i+s)*t+r(a+n)];n[i*t+a]=o/6}}return this}},sr=class{layout;tops;country;constructor(e){this.layout=e;let{field:t,rocks:n}=e,{size:r}=t,i=r/R;this.tops=new or(R,r),this.country=new or(z,r);let{v:a}=this.tops;for(let e=0;e<R;e++)for(let n=0;n<R;n++)a[e*R+n]=t.height((n+.5)*i-r/2,(e+.5)*i-r/2);for(let e=0;e<z;e++)for(let n=0;n<z;n++){let i=0;for(let a=0;a<9;a++)i+=t.height(((n+a%3/3+.17)/z-.5)*r,((e+Math.floor(a/3)/3+.17)/z-.5)*r)/9;this.country.v[e*z+n]=i}this.country.soften(2);for(let e of n){if(e.r<1)continue;let t=Math.ceil(e.r/i)+1,n=Math.round((e.x/r+.5)*R),o=Math.round((e.z/r+.5)*R);for(let s=-t;s<=t;s++)for(let c=-t;c<=t;c++){let t=((n+c)%R+R)%R,l=((o+s)%R+R)%R,u=y((t+.5)*i-r/2-e.x,r),d=y((l+.5)*i-r/2-e.z,r),f=u*u+d*d;f<e.r*e.r&&(a[l*R+t]=Math.max(a[l*R+t],e.y+e.r*.5+Math.sqrt(e.r*e.r-f)))}}this.tops.soften(1)}floor(e,t){return this.layout.field.height(e,t)}top(e,t){return this.tops.at(e,t)}stand(e,t){let n=this.floor(e,t),r=this.top(e,t);return r-n>.9?r:n}lie(e,t,n,r,i,a,o=0){let s=i*.36,c=this.stand(e,t),l=this.stand(e+n*s,t+r*s),u=this.stand(e-n*s,t-r*s),d=this.stand(e-r*s*.5,t+n*s*.5),f=this.stand(e+r*s*.5,t-n*s*.5),p=B((l-u)/(2*s),-1.1,1.1),m=B((d-f)/s,-1.1,1.1);a.set(-n*p+r*m,1,-r*p-n*m).normalize();let h=B(o*(l+u-2*c)/(i*.1296),-1.6,1.6),g=(l+u)/2-h*i*.0648;return{y:Math.max(c,g)*.6+((c+g)*.5+(d+f)*.5)*.2,climb:p,arch:h}}level(e,t){return this.country.at(e,t)}},V=3.2,H=2.4,U=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},cr=e=>e.t<3.1||e.t>5.6?0:U(3.1,3.35,e.t)*U(5.6,5.1,e.t),lr=e=>e.t<3.2?0:U(3.7,5.6,e.t)*U(15.6,10.1,e.t),ur=e=>e.t<0||e.t>3.2?0:U(0,V,e.t),W=64;function G(e,t,n,r){let i=Math.imul(e,374761393)^Math.imul(t,668265263)^Math.imul(n,0x7fffffff)^Math.imul(r,0x4bf19f61);return i=Math.imul(i^i>>>13,0x4bf19f61),((i^=i>>>16)>>>0)/0xffffffff}var dr=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],K=(e,t)=>(e%t+t)%t;function q(e,t,n,r,i){let a=Math.floor(e),o=Math.floor(t),s=Math.floor(n),c=e-a,l=t-o,u=n-s,d=e=>e*e*e*(e*(e*6-15)+10),f=d(c),p=d(l),m=d(u),h=0;for(let e=0;e<8;e++){let t=e&1,n=e>>1&1,d=e>>2&1,g=dr[Math.floor(G(K(a+t,r),K(o+n,r),K(s+d,r),i)*11.999)],_=g[0]*(c-t)+g[1]*(l-n)+g[2]*(u-d);h+=_*(t?f:1-f)*(n?p:1-p)*(d?m:1-m)}return h}function ei(e,t,n,r,i){let a=Math.floor(e),o=Math.floor(t),s=Math.floor(n),c=9;for(let l=-1;l<=1;l++)for(let u=-1;u<=1;u++)for(let d=-1;d<=1;d++){let f=a+d,p=o+u,m=s+l,h=K(f,r),g=K(p,r),_=K(m,r),v=f+G(h,g,_,i)-e,y=p+G(h,g,_,i+1)-t,b=m+G(h,g,_,i+2)-n,x=v*v+y*y+b*b;x<c&&(c=x)}return Math.sqrt(c)}var J=null;function ti(){if(J)return J;let e=new Uint8Array(W**3*4),t=e=>Math.max(0,Math.min(255,Math.round(e*255))),n=0;for(let r=0;r<W;r++)for(let i=0;i<W;i++)for(let a=0;a<W;a++){let o=a/W,s=i/W,c=r/W,l=q(o*4,s*4,c*4,4,11)*.55+q(o*8,s*8,c*8,8,12)*.3+q(o*16,s*16,c*16,16,13)*.15,u=(1-Math.abs(q(o*6,s*6,c*6,6,21))*2.2)*.65+(1-Math.abs(q(o*12,s*12,c*12,12,22))*2.2)*.35;e[n++]=t(l*.9+.5),e[n++]=t(1-ei(o*5,s*5,c*5,5,31)),e[n++]=t(1-ei(o*11,s*11,c*11,11,41)*1.15),e[n++]=t(u)}return J=new ae(e,W,W,W),J.format=s,J.type=f,J.minFilter=ue,J.magFilter=w,J.wrapS=J.wrapT=J.wrapR=l,J.generateMipmaps=!0,J.needsUpdate=!0,J}var Y=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},X=e=>{let t=Math.sin(e*127.1)*43758.5453;return t-Math.floor(t)},ni=(e,t)=>e.of===`mud`&&t||ri[e.of],ri={sap:new S(.8,.82,.66),ash:new S(.4,.38,.37),bloom:new S(.36,.5,.17),mud:new S(.42,.34,.25),flesh:new S(.68,.5,.42)},ii=class{pipeline;capacity;mesh;place;look;seed;sprites=[];constructor(e,n,a=360){this.pipeline=e,this.capacity=a;let o=new te;o.setAttribute(`position`,new b([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),o.setIndex([0,1,2,0,2,3]);let s=(e,t)=>{let n=new re(new Float32Array(a*t),t).setUsage(oe);return o.setAttribute(e,n),n};this.place=s(`aPlace`,4),this.look=s(`aLook`,4),this.seed=s(`aSeed`,1),o.instanceCount=0;let c=new i({transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendEquation:100,blendSrc:201,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201,uniforms:{...r,tScene:{value:null},tNoise:{value:ti()},uResolution:e.resolution,uDir:{value:n.dir},uKey:{value:n.key},uFill:{value:n.fill},uLoss:{value:n.loss},uVeil:{value:n.veil}},vertexShader:`
        attribute vec4 aPlace, aLook;
        attribute float aSeed;
        uniform vec3 uDir;
        varying vec2 vP, vQ, vToLamp;
        varying vec3 vLamp, vW;
        varying vec4 vLook;
        varying float vZ, vR, vSeed;
        void main() {
          vec4 mv = viewMatrix * vec4(aPlace.xyz, 1.0);
          vZ = -mv.z;
          vR = aPlace.w;
          vP = position.xy;
          vSeed = aSeed;
          float c = cos(aSeed * 6.2832), s = sin(aSeed * 6.2832);
          mat2 spin = mat2(c, s, -s, c);
          vQ = spin * position.xy * 0.3;
          vLamp = normalize((viewMatrix * vec4(uDir, 0.0)).xyz);
          vToLamp = spin * vLamp.xy;
          vLook = aLook;
          // Nothing right in front of the lens.
          vLook.a *= smoothstep(0.15, 1.1, vZ / vR);
          mv.xy += position.xy * vR;
          vW = aPlace.xyz + vR * (position.x * vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]) + position.y * vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]));
          gl_Position = projectionMatrix * mv;
          if (vLook.a < 0.004) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        }`,fragmentShader:`
        precision highp sampler3D;
        uniform sampler3D tNoise;
        uniform sampler2D tScene;
        uniform vec2 uResolution;
        uniform vec3 uKey, uFill, uLoss, uVeil;
        uniform vec4 uCut;
        uniform float uTime;
        varying vec2 vP, vQ, vToLamp;
        varying vec3 vLamp, vW;
        varying vec4 vLook;
        varying float vZ, vR, vSeed;
        void main() {
          float r2 = dot(vP, vP);
          if (r2 > 1.0) discard;
          vec3 q = vec3(vQ, vSeed * 5.0 + uTime * 0.01);
          float a = texture(tNoise, q).r, b = texture(tNoise, q * 2.6 + 0.31).r;
          float ahead = texture(tNoise, q + vec3(vToLamp * 0.045, 0.0)).r;
          float n = smoothstep(0.28, 0.72, a * 0.64 + b * 0.36);
          float thick = 1.0 - sqrt(r2);
          float d = smoothstep(0.0, 0.62, thick * 1.2 + (n - 0.62) * 0.62);
          float z = texture2D(tScene, gl_FragCoord.xy / uResolution).a;
          d *= smoothstep(-0.35, 0.45, (z - vZ) / vR) * vLook.a;
          // The player stays in sight, however thick it gets.
          vec3 to = uCut.xyz - cameraPosition, ray = normalize(vW - cameraPosition);
          float past = dot(ray, to), aside = length(to - ray * past);
          d *= 1.0 - 0.86 * step(0.001, uCut.w) * smoothstep(uCut.w * 1.7, uCut.w * 0.6, aside) * smoothstep(past + vR * 0.3, past - vR * 0.5, vZ);
          // A billow is bright where it faces the lamp and dark where another one stands before it.
          float lit = 0.5 + 0.34 * dot(vec3(vP, sqrt(1.0 - r2)), vLamp) + (a - ahead) * 2.4;
          vec3 c = vLook.rgb * (uFill * (0.75 + 0.25 * n) + uKey * clamp(lit, 0.06, 1.3));
          c = mix(uVeil, c, exp(-uLoss * vZ));
          gl_FragColor = vec4(c * d, d);
        }`});this.mesh=new u(o,c),this.mesh.frustumCulled=!1,this.mesh.layers.set(t.particles)}begin(){this.sprites.length=0}add(e,t,n,r,i,a,o){i>.004&&this.sprites.length<this.capacity&&this.sprites.push({x:e,y:t,z:n,r,opacity:i,color:a,seed:o,far:0})}trace(e,t,n,r=1){let{age:i,life:a,r:o,seed:s}=e;if(e.kind===`spill`)return this.spill(e,t,n,r);if(e.kind===`gush`)return this.gush(e,t,n,r);let c=1-Y(a*.4,a,i),[l,u,d,f]=e.kind===`cloud`?[30,.34,.82,.3]:[6,.5,1.7,1.5],p=1-Math.exp(-i/a*(e.kind===`cloud`?7:4)),m=Y(0,e.kind===`cloud`?.35:.12,i);for(let i=0;i<l;i++){let a=X(s*91.7+i*1.618),h=i*2.39996+s*6.28,g=1-2*(i+.5)/l,_=Math.sqrt(1-g*g),v=o*d*p*(.3+.7*Math.sqrt(X(a*17.3+.7))),y=e.kind===`blood`?.4*o*p:0;this.add(t.x+Math.cos(h)*_*v,t.y+g*v+y,t.z+Math.sin(h)*_*v,o*f*(.3+.7*p)*(.7+.6*a),u*r*c*m,n,a)}}spill(e,t,n,r){let{age:i,life:a,r:o,seed:s}=e,c=.35+.65*(1-Math.exp(-i/5)),l=.5*r*Y(0,2.5,i)*(1-Y(a-14,a,i)),u=e.of===`ash`||e.of===`bloom`;for(let e=0;e<30;e++){let r=X(s*91.7+e*1.618),a=X(r*17.3+.7),d=e*2.39996+s*6.28+i*.012*(r-.5),f=o*c*Math.sqrt((e+.5)/30),p=u?o*1.1*(1-(i*(.03+.02*a)+r)%1*1.5):o*c*(a-.42)*1.1;this.add(t.x+Math.cos(d)*f,t.y+p,t.z+Math.sin(d)*f,o*(.3+.24*r)*(.5+.5*c),l*(u?Y(1.15,.7,Math.abs(p)/o):1)*(1.15-f/o*.5),n,r)}}gush(e,t,n,r){let{age:i,life:a,r:o,seed:s}=e,c=1-Y(H+.4,a,i);for(let e=0;e<46;e++){let a=X(s*91.7+e*1.618),l=X(a*17.3+.7),u=i-e/46*H*.9;if(u<=0)continue;let d=(1-Math.exp(-u*1.7))*(.62+.5*l),f=o*(.2+.95*d**1.5)*Math.sqrt(a),p=e*2.39996+s*6.28+u*.6*(l-.5);this.add(t.x+Math.cos(p)*f,t.y+24*d,t.z+Math.sin(p)*f,o*(.3+.95*d),.6*r*Y(0,.1,u)*c*(1-.45*d),n,a)}}end(e){let t=this.sprites,n=e.position;for(let e of t)e.far=(e.x-n.x)**2+(e.y-n.y)**2+(e.z-n.z)**2;t.sort((e,t)=>t.far-e.far),t.forEach((e,t)=>{this.place.setXYZW(t,e.x,e.y,e.z,e.r),this.look.setXYZW(t,e.color.r,e.color.g,e.color.b,e.opacity),this.seed.setX(t,e.seed)}),this.mesh.geometry.instanceCount=t.length,this.mesh.visible=t.length>0,this.place.needsUpdate=this.look.needsUpdate=this.seed.needsUpdate=!0,this.mesh.material.uniforms.tScene.value=this.pipeline.sceneTexture}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}},Z=64,ai=(e,t=0,n=1)=>e<t?t:e>n?n:e,oi=class{tex;want=new Float32Array(4096);now=new Float32Array(4096);wait=0;glow=[];tone=[];constructor(){this.tex=new se(new Uint8Array(4096),Z,Z,c),this.tex.wrapS=this.tex.wrapT=l,this.tex.magFilter=this.tex.minFilter=w}update(e,t,n,i,a=!1){((this.wait-=i)<=0||a)&&(this.wait=.2,n.plain?this.want.fill(1):this.look(e),a&&this.now.set(this.want));let o=this.tex.image.data,s=1-Math.exp(-i*5),{now:c,want:l}=this;for(let e=0;e<c.length;e++)o[e]=Math.round((c[e]+=(l[e]-c[e])*s)*255);this.tex.needsUpdate=!0,r.tSeen.value=this.tex,r.uLandLine.value=.16+.0034*t.dist;for(let t=0;t<16;t++){let i=e.places[t],a=r.uLand.value[t],o=r.uLandHas.value[t],c=r.uLandGets.value[t];if(!i||!e.known[t]||n.plain){a.set(0,0,0,0);continue}let l=e.told[t],u=e.mine(l),d=ie(e,l),f=(this.tone[t]??=d.ground.clone()).lerp(d.ground,s),p=(l<0?.5:u?1:.9)*(e.seen[t]?1:.55);this.glow[t]=(this.glow[t]??p)+(p-(this.glow[t]??p))*s,a.set(i.x,i.z,i.r+1.2,e.taker[t]>=0&&e.seen[t]?ai(e.hold[t]):0),o.set(f.r,f.g,f.b,this.glow[t]);let m=e.taker[t],h=ie(e,m).ground;c.set(h.r,h.g,h.b,(n.over===t?.75:0)+(n.picked.has(t)?.9:0))}}look(e){let{want:t}=this,n=e.size/Z;if(e.open360>e.time)return void t.fill(1);t.fill(0);for(let r of e.eyes){let i=Math.ceil(r.r/n)+1,a=Math.floor((r.x/e.size+.5)*Z),o=Math.floor((r.z/e.size+.5)*Z);for(let s=-i;s<=i;s++)for(let c=-i;c<=i;c++){let i=((a+c)%Z+Z)%Z,l=((o+s)%Z+Z)%Z,u=ai((1.04-Math.hypot(y((i+.5)*n-e.size/2-r.x,e.size),y((l+.5)*n-e.size/2-r.z,e.size))/r.r)/.2);u>t[l*Z+i]&&(t[l*Z+i]=u)}}}dispose(){for(let e of r.uLand.value)e.set(0,0,0,0);r.tSeen.value=p,this.tex.dispose()}},Q=(e,t=0,n=1)=>e<t?t:e>n?n:e,si=(e,t,n)=>{let r=Q((n-e)/(t-e));return r*r*(3-2*r)},$=(e,t,n)=>new S(e,t,n),ci={mud:{of:`mud`,r:17,dense:.85},slide:{of:`mud`,r:19,dense:1.1},flood:{of:`mud`,r:17,dense:.8},storm:{of:`mud`,r:15,dense:.5},ash:{of:`ash`,r:17,dense:.9},bloom:{of:`bloom`,r:17,dense:.7},stale:{of:`mud`,color:$(.09,.12,.07),r:17,dense:.75},dead:{of:`mud`,color:$(.05,.08,.05),r:19,dense:.9},oxygen:{of:`sap`,color:$(.75,.95,1.05),r:14,dense:.28},plague:{of:`sap`,color:$(.72,.42,.62),r:12,dense:.3}},li=class{pipeline;scene;env;ground;crowd;land=new oi;puffs;traces=[];tint=new WeakMap;jets=[];sun=null;cold=0;wet=0;first=!0;gain=1;lens=.5;spilled=new Set;constructor(e,t,n,r,i,a){this.pipeline=e,this.scene=t,this.env=n,this.ground=r,this.crowd=new ir(r,i,a),this.puffs=new ii(e,n.lamp,900),t.add(this.puffs.mesh);let o=null;t.traverse(e=>{e instanceof v&&e.castShadow&&(o=e)}),this.sun=o}update(e,t,i){let{env:a,scene:o,sun:s}=this,{camera:c,at:l}=t;if(this.land.update(e,t,i.at,i.real,this.first),this.crowd.update(e,t,i.dt,i.real),this.first=!1,this.happen(e,i),r.uBlur.value=this.blur(t),r.uEye.value.copy(l),this.clear(e,t,i),a.update(c,l,i.time,t.dist),s){let e=Math.min(120,t.dist*1.05+10),n=s.shadow.camera;Object.assign(n,{left:-e,right:e,top:e,bottom:-e,far:420}),n.updateProjectionMatrix(),s.position.sub(s.target.position).setLength(200).add(s.target.position),s.updateMatrixWorld()}this.draw(e,t,i),this.puffs.begin();for(let t of this.traces){t.age+=i.dt;let{size:r}=e,a=this.tint.get(t);this.puffs.trace(t,new n(t.x+r*Math.round((l.x-t.x)/r),t.y,t.z+r*Math.round((l.z-t.z)/r)),a?.color??ni(t),a?.dense??1)}this.traces=this.traces.filter(e=>e.age<e.life),this.extra(e,t,i),this.puffs.end(c),o.updateMatrixWorld()}extra(e,t,n){}blur(e){return 1.2*this.lens*si(34,14,e.dist)}frame(e,t,r=0){let{env:i,cold:a,wet:o}=this,s=this.blur(e),{look:c}=i,l=c.slope.clone(),u=c.offset.clone();return a>0&&l.multiply(new n(1-.24*a,1-.1*a,1+.1*a)),o>0&&l.multiplyScalar(1-.08*o),{scene:this.scene,camera:e.camera,time:t,focus:e.dist,fade:r,look:{...c,slope:l,offset:u,aperture:c.aperture*s,aberration:c.aberration*.4,vignette:c.vignette*.7,saturation:c.saturation*(1-.3*a),exposure:c.exposure*this.gain*(1-.12*a)},background:i.background,medium:i.medium}}clock(e,t){let n=.5+.11*Math.sin(e.time*.011+.6),r={...this.jets.length&&{jets:this.jets},...this.wet>0&&{rain:this.wet}};this.env.clock?.({t:t.time,day:n,sun:-Math.cos(n*Math.PI*2)*(1-.45*this.cold),age:.2,turn:r})}happen(e,t){this.jets=[];let n=0,r=0;for(let t of e.turns.list){let{kind:i}=t,a=e.time-t.at,o=Q((e.time-t.told)/i.warn);if(i.id===`ice`&&(n=Math.max(n,t.state===`on`?1:t.state===`warn`?.25*o:0)),i.id===`rain`&&(r=Math.max(r,t.state===`on`?1:t.state===`warn`?.15*o:0)),i.id===`eruption`)for(let n of t.places){let r=e.places[n],s=i.after.life,c=t.state===`warn`?V*(.25+.72*o**1.6):t.state===`on`?V+a/i.life*H:V+H+Math.min(1,(a-i.life)/s)*10;this.jets.push({id:t.id,x:r.x,z:r.z,y:r.y,r:r.r*.55,t:c}),this.once(t,`on`,n,()=>this.traces.push({kind:`gush`,x:r.x,y:r.y,z:r.z,age:0,life:H+5,r:r.r*.62,seed:Math.random(),of:`ash`}))}let s=ci[i.id];if(s)for(let n of t.places.slice(0,9))e.known[n]&&this.once(t,`on`,n,()=>{let r=e.places[n],a={kind:`spill`,x:r.x,y:r.y+4,z:r.z,age:0,life:i.life+9,r:s.r,seed:Math.random(),of:s.of};this.traces.push(a),this.tint.set(a,{...s.color&&{color:s.color},dense:s.dense*(t.places.length>4?.7:1)})})}let i=1-Math.exp(-t.real*.9);this.cold+=(n-this.cold)*i,this.wet+=(r-this.wet)*i,this.cold<.004&&(this.cold=0),this.wet<.004&&(this.wet=0)}once(e,t,n,r){let i=`${e.id}:${n}`;e.state!==t||this.spilled.has(i)||(this.spilled.add(i),r())}spill(e){let t={kind:e.kind,x:e.x,y:e.y,z:e.z,r:e.r,life:e.life,age:0,seed:Math.random(),of:`sap`};this.traces.push(t),this.tint.set(t,{color:e.color,dense:e.dense??1})}tell(e,t,n){if(this.crowd.tell(e),e.t===`mutated`)e.c!==t.wild.i&&this.crowd.sweep(t,e.c,n),this.dress(t,e.c);else if(e.t===`split`||e.t===`branched`)this.dress(t,e.into),this.crowd.sweep(t,e.into,n);else if(e.t===`power`&&e.power.kind===`poison`){let n=t.places[e.place];this.spill({kind:`cloud`,x:n.x,y:this.ground.top(n.x,n.z)+2,z:n.z,r:n.r*1.05,life:5,color:$(.66,.4,.84),dense:1.5})}else if(e.t===`turn`&&e.state===`on`&&e.turn.kind.harm){let r=t.places[e.turn.places[0]],i=t.apart(r,{x:n.at.x,z:n.at.z});n.jolt(Q(1.1-i/110)*(e.turn.kind.id===`eruption`?.9:.6))}}worn=null;wear(e,t){t?.join()!==this.worn?.join()&&(this.worn=t,this.dress(e,e.lead))}shown(e,t){let n=e.clades[t];return t===e.lead&&this.worn?{...n,run:{...n.run,genome:[...this.worn]}}:n}adopt(e){this.crowd.clear(),this.traces=[],this.spilled.clear(),this.first=!0;for(let t of e.clades)this.dress(e,t.i)}dispose(){this.land.dispose(),this.puffs.dispose(),this.env.dispose(),this.scene.environment?.dispose()}};export{rt as C,A as S,j as T,st as _,lr as a,E as b,er as c,en as d,dt as f,ot as g,P as h,ur as i,cn as l,ut as m,ti as n,sr as o,tn as p,cr as r,ar as s,li as t,lt as u,at as v,it as w,k as x,M as y};