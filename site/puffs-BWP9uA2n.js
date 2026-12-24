import{B as e,C as t,D as n,E as r,I as i,J as a,K as o,M as s,N as c,O as l,U as u,V as d,W as f,Y as p,Z as m,at as h,b as g,ct as _,d as v,et as y,ft as b,g as x,h as S,ht as C,j as ee,mt as w,pt as T,q as E,rt as D,tt as O,v as te,y as ne,z as k}from"./index-BInKFT-k.js";var re=`
  if (uCut.w > 0.0) {
    vec3 cr = vWPos - cameraPosition, ca = uCut.xyz - cameraPosition;
    float cl = length(ca);
    ca /= cl;
    float cs = dot(cr, ca), cd = length(cr - ca * cs) * cl / max(cs, 0.05);
    float ck = smoothstep(uCut.w * 1.14, uCut.w * 0.9, cd) * smoothstep(cl - uCut.w * 0.3, cl - uCut.w * 0.9, cs);
    if (ck > 0.02 + 0.96 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))))) discard;
  }`,A=`
  // Draw the copy of this instance that is nearest to the viewer.
  wpos.xz -= uTile * floor((ibase.xz - uEye.xz) / uTile + 0.5);`;function j(e,t,n){let r=e;return r=r.replace(`#include <common>`,`#include <common>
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
  gl_Position = projectionMatrix * mvPosition;`),r=r.replace(`#include <worldpos_vertex>`,`vec4 worldPosition = vec4(wpos, 1.0);`)}function ie(e,t){let n=e;return n=n.replace(`#include <common>`,`#include <common>
uniform float uTime;
uniform vec3 uEye;
uniform float uTile;
varying vec3 vWPos;
${t.cut?`uniform vec4 uCut;`:``}
${t.fragmentPars??``}`),t.cut&&(n=n.replace(`#include <clipping_planes_fragment>`,re)),t.albedo&&(n=n.replace(`#include <alphamap_fragment>`,`${t.albedo}
#include <alphamap_fragment>`)),t.surface&&(n=n.replace(`#include <normal_fragment_begin>`,`${t.surface}
#include <normal_fragment_begin>`)),t.normal&&(n=n.replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
${t.normal}`)),t.material&&(n=n.replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
${t.material}`)),t.sun&&(n=n.replace(`#include <lights_fragment_begin>`,te.lights_fragment_begin.replace(/getDirectionalLightInfo\( directionalLight, directLight \);/,`getDirectionalLightInfo( directionalLight, directLight );
${t.sun}`))),t.occlusion&&(n=n.replace(`#include <aomap_fragment>`,`{ float occ = ${t.occlusion}; reflectedLight.indirectDiffuse *= occ; reflectedLight.indirectSpecular *= occ; }`)),n=n.replace(`#include <opaque_fragment>`,`${t.final??``}
  gl_FragColor = vec4(min(outgoingLight, vec3(400.0)), max(vViewPosition.z, 0.02));`),n=n.replace(`#include <tonemapping_fragment>`,``).replace(`#include <colorspace_fragment>`,``)}function M(e,t){let n=0x811c9dc5,r=16777619,i=0;for(let e of[`vertexPars`,`vertexLocal`,`vertexWorld`,`fragmentPars`,`albedo`,`surface`,`normal`,`material`,`sun`,`occlusion`,`final`]){let a=`${e}:${t[e]??``};`;i+=a.length;for(let e=0;e<a.length;e++){let t=a.charCodeAt(e);n=Math.imul(n^t,16777619),r=Math.imul(r+t,0x5bd1e995)^r>>>13}}return`${e}${t.cut?`c`:``}-${i}-${(n>>>0).toString(36)}-${(r>>>0).toString(36)}`}function N(e,t={}){let n=M(`lit`,t);return e.onBeforeCompile=e=>{Object.assign(e.uniforms,S,t.uniforms),e.vertexShader=j(e.vertexShader,t,!1),e.fragmentShader=ie(e.fragmentShader,t)},e.customProgramCacheKey=()=>n,e}function P(e,t={}){let n=new a(t),{vertexPars:r,vertexLocal:i,vertexWorld:o}=e,s=M(`depth`,{...r?{vertexPars:r}:{},...i?{vertexLocal:i}:{},...o?{vertexWorld:o}:{}});return n.onBeforeCompile=t=>{Object.assign(t.uniforms,S,e.uniforms),t.vertexShader=j(t.vertexShader,e,!0)},n.customProgramCacheKey=()=>s,n}var F=(e,t,n=3)=>`
  #if NUM_DIR_LIGHTS > 0
  {
    vec3 Lt = normalize(directionalLights[0].direction + normal * 0.35);
    float through = pow(clamp(dot(normalize(vViewPosition), -Lt), 0.0, 1.0), ${n.toFixed(2)}) + 0.12;
    outgoingLight += directionalLights[0].color * RECIPROCAL_PI * through * (${e}) * (${t});
  }
  #endif`;function ae(...e){let t={uniforms:{}},n=[`vertexPars`,`vertexLocal`,`vertexWorld`,`fragmentPars`,`albedo`,`surface`,`normal`,`material`,`sun`,`final`],r=[];for(let i of e){Object.assign(t.uniforms,i.uniforms);for(let e of n)i[e]&&(t[e]=t[e]?`${t[e]}
${i[e]}`:i[e]);i.occlusion&&r.push(`(${i.occlusion})`),i.cut&&(t.cut=!0)}return r.length&&(t.occlusion=r.join(` * `)),t}var I=`
mat3 frame(vec3 n, vec3 p, vec2 uv) {
  vec3 dp1 = dFdx(p), dp2 = dFdy(p);
  vec2 du1 = dFdx(uv), du2 = dFdy(uv);
  vec3 dp2p = cross(dp2, n), dp1p = cross(n, dp1);
  vec3 t = dp2p * du1.x + dp1p * du2.x;
  vec3 b = dp2p * du1.y + dp1p * du2.y;
  float inv = inversesqrt(max(max(dot(t, t), dot(b, b)), 1e-20));
  return mat3(t * inv, b * inv, n);
}`;function oe(e,n,r={}){return{uniforms:{tScanC:{value:e},tScanN:{value:n},uScanTint:{value:r.tint??new t(1,1,1)},uScan:{value:new T(r.desaturate??0,r.relief??1)}},vertexPars:`varying vec2 vScan;`,vertexLocal:`vScan = uv;`,fragmentPars:`varying vec2 vScan; uniform sampler2D tScanC, tScanN; uniform vec3 uScanTint; uniform vec2 uScan; vec4 sCol, sDet;
${I}`,albedo:`sCol = texture2D(tScanC, vScan); sDet = texture2D(tScanN, vScan);
      ${r.cutout?`if (sCol.a < 0.45) discard;`:``}
      vec3 sa = sCol.rgb * sCol.rgb;
      diffuseColor.rgb *= mix(sa, vec3(dot(sa, vec3(0.3, 0.6, 0.1))), uScan.x) * uScanTint;`,surface:`roughnessFactor = sDet.b;`,normal:`vec2 sxy = (sDet.xy * 2.0 - 1.0) * uScan.y; normal = normalize(frame(normal, -vViewPosition, vScan) * vec3(sxy, sqrt(max(0.05, 1.0 - dot(sxy, sxy)))));`,occlusion:`sDet.a`}}var L=`./public/assets/`,R=new Map,se=new _;function z(e,t=!0){let n=R.get(e);return n||(n=se.loadAsync(`${L}${e}`).then(e=>(e.colorSpace=``,t&&(e.wrapS=e.wrapT=D),e.anisotropy=4,e.generateMipmaps=!0,e.minFilter=f,e.premultiplyAlpha=!1,e)),R.set(e,n)),n}async function ce(e){let[t,n]=await Promise.all([z(`tex/${e}_c.webp`),z(`tex/${e}_n.webp`)]);return{color:t,detail:n}}var le=class{pipeline;mesh;material;constructor(t,n){this.pipeline=t;let r=new e;r.setAttribute(`position`,new c([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),r.setIndex([0,1,2,0,2,3]);let i=new Float32Array(n.count*4);for(let e=0;e<i.length;e++)i[e]=Math.random();r.setAttribute(`aSeed`,new k(i,4)),r.instanceCount=n.count,this.material=new h({transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:201,blendDst:201,blendEquation:100,uniforms:{...S,tScene:{value:null},uResolution:t.resolution,uRange:{value:n.range},uSize:{value:new T(...n.size)},uA:{value:n.colorA},uB:{value:n.colorB},uDrift:{value:n.drift},uSwirl:{value:n.swirl},uBright:{value:n.brightness},uSun:{value:n.sun},uHaze:{value:n.haze},uDof:{value:new C},uPxPerUnit:{value:1}},vertexShader:`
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
        }`}),this.mesh=new E(r,this.material),this.mesh.frustumCulled=!1,this.mesh.layers.set(v.particles)}update(e,t,n){let r=this.material.uniforms;r.tScene.value=this.pipeline.sceneTexture,r.uDof.value.set(t,n.aperture*S.uBlur.value,n.maxBlur,1),r.uPxPerUnit.value=this.pipeline.height/(2*Math.tan(e.fov*Math.PI/360))}dispose(){this.mesh.geometry.dispose(),this.material.dispose()}},B=new w(0,1,0);function ue(e,t,n=new y){return n.setFromUnitVectors(B,e).multiply(new y().setFromAxisAngle(B,t))}function V(e){return{...e,vertexWorld:`${A}
${e.vertexWorld??``}`}}function de(e,t,n,r={}){let i=new d(e,t,n.length),a=new o;return n.forEach((e,t)=>{a.compose(e.pos,e.quat,e.scale),i.setMatrixAt(t,a),e.color&&i.setColorAt(t,e.color)}),i.instanceMatrix.needsUpdate=!0,i.frustumCulled=!1,i.castShadow=r.cast??!0,i.receiveShadow=r.receive??!0,i.castShadow&&r.hooks&&(i.customDepthMaterial=P(r.hooks)),i}var et=(e,t)=>V({cut:!0,vertexPars:`attribute float aH; varying float vH;`,vertexLocal:`vH = aH;`,fragmentPars:`varying float vH;
      float cnoise(vec3 p) { return fract(sin(dot(floor(p), vec3(12.9, 78.2, 37.7))) * 43758.5); }`,albedo:`diffuseColor.rgb *= mix(0.35, 1.0, smoothstep(0.0, 0.45, vH));
      diffuseColor.rgb *= 0.85 + 0.3 * cnoise(vWPos * vec3(3.0, 0.7, 3.0));`,surface:`roughnessFactor = clamp(roughnessFactor + 0.18 * cnoise(vWPos * 5.0) - 0.05, 0.05, 1.0);`,occlusion:`mix(0.18, 1.0, smoothstep(0.0, 0.5, vH))`,final:F(e,t,2.4)});function tt(e,t,n){let r=[],i=[],a=(t,n)=>Array.from({length:e},(r,i)=>{let a=i/e*Math.PI*2;return new w(Math.cos(a)*n,t,Math.sin(a)*n)}),o=a(-.12,.5),s=a(1-t,.5*n),l=new w(.05,1,.03),u=(e,t,n)=>{for(let a of[e,t,n])r.push(a.x,a.y,a.z),i.push(Math.max(0,a.y))};for(let t=0;t<e;t++){let n=(t+1)%e;u(o[t],s[t],s[n]),u(o[t],s[n],o[n]),u(s[t],l,s[n])}let d=new g;return d.setAttribute(`position`,new c(r,3)),d.setAttribute(`aH`,new c(i,1)),d.computeVertexNormals(),d}function nt(e,t){let n=new m(1,0).getAttribute(`position`),r=[],i=[],a=new o,l=new w;for(let o=0;o<e;o++){let c=1-2*(o+.5)/e,u=Math.sqrt(1-c*c),d=o*2.39996323,f=new w(Math.cos(d)*u,c,Math.sin(d)*u),p=new y().setFromEuler(new s(t()*6,t()*6,t()*6)),m=1.9/Math.sqrt(e)*(.85+t()*.35);a.compose(f.multiplyScalar(.92+t()*.05),p,new w(m,m,m));for(let e=0;e<n.count;e++)l.fromBufferAttribute(n,e).applyMatrix4(a),r.push(l.x,l.y,l.z),i.push(l.length()*.5+.5*(l.y*.5+.5))}let u=new g;return u.setAttribute(`position`,new c(r,3)),u.setAttribute(`aH`,new c(i,1)),u.computeVertexNormals(),u}var H=new WeakMap,rt=[[2,.5],[5,.3],[11,.2]],it=[[1,0],[-1,0],[0,1],[0,-1],[.7,.7],[-.7,.7],[.7,-.7],[-.7,-.7]];async function at(e){let t=H.get(e);if(t)return t;let n=e.res,{data:r}=e,i=e.size/n,a=l.toHalfFloat,o=new Uint16Array(n*n*4),s=e=>(e%n+n)%n*n,c=e=>(e%n+n)%n,u=rt.flatMap(([e,t])=>it.map(([n,r])=>({i:Math.round(n*e),j:Math.round(r*e),near:1/(e*i),share:t*.125/1.5708})));for(let e=0;e<n;e++){let t=u.map(t=>s(e+t.j)),l=e*n,d=s(e+1),f=s(e-1);for(let e=0;e<n;e++){let n=r[l+e],s=(r[l+c(e+1)]-r[l+c(e-1)])/(2*i),p=(r[d+e]-r[f+e])/(2*i),m=1/Math.sqrt(s*s+1+p*p),h=0;for(let i=0;i<u.length;i++){let a=u[i],o=r[t[i]+c(e+a.i)]-n;o>0&&(h+=Math.atan(o*a.near)*a.share)}let g=(l+e)*4;o[g]=a(n),o[g+1]=a(-s*m),o[g+2]=a(-p*m),o[g+3]=a(Math.max(0,1-h*1.5)**1.4)}await x()}return H.set(e,o),o}async function ot(e){let t=new n(await at(e),e.res,e.res,O,i);return t.wrapS=t.wrapT=D,t.minFilter=u,t.magFilter=u,t.needsUpdate=!0,t}function st(e,t,n){let r=[0,0,0],i=[],a=4.6;for(let i=1;i<=e;i++){let o=n*(Math.exp(a*i/e)-1)/(Math.exp(a)-1);for(let e=0;e<t;e++){let n=(e+i%2*.5)/t*Math.PI*2;r.push(Math.cos(n)*o,0,Math.sin(n)*o)}}let o=(e,n)=>e===0?0:1+(e-1)*t+n%t;for(let e=0;e<t;e++)i.push(0,o(1,e+1),o(1,e));for(let n=1;n<e;n++)for(let e=0;e<t;e++)n%2?i.push(o(n,e),o(n,e+1),o(n+1,e+1),o(n,e),o(n+1,e+1),o(n+1,e)):i.push(o(n,e),o(n,e+1),o(n+1,e),o(n,e+1),o(n+1,e+1),o(n+1,e));let s=new g;s.setAttribute(`position`,new c(r,3));let l=new Float32Array(r.length);for(let e=1;e<l.length;e+=3)l[e]=1;return s.setAttribute(`normal`,new ne(l,3)),s.setIndex(i),s}var ct=class e{heightMap;mesh;static async create(t){return new e(t,await ot(t.field))}constructor(e,n){this.heightMap=n;let r=e.hooks??{},i={tHeight:{value:this.heightMap},tCol:{value:e.color},tDet:{value:e.detail},uRepeat:{value:1/e.repeat},uTint:{value:e.tint??new t(1,1,1)},uDesat:{value:e.desaturate??0},uRelief:{value:e.relief??1},uRough:{value:new T(...e.roughness??[0,1])},uClose:{value:e.close??0},...r.uniforms},a=N(new p({color:0xffffff,roughness:1,metalness:0}),{uniforms:i,vertexPars:`uniform sampler2D tHeight;
${r.vertexPars??``}`,vertexWorld:`
        wpos.xz += uEye.xz;
        vec4 hf = textureLod(tHeight, wpos.xz / uTile, 0.0);
        wpos.y = hf.r;
        ${r.vertexWorld??``}`,fragmentPars:`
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
        ${r.fragmentPars??``}`,albedo:`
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
          grain = mix(grain, clamp(cc.rgb / max(textureLod(tCol, uvc, 9.0).rgb, 0.05), 0.4, 1.7), nearK);
          pert.xz += (cd.xy * 2.0 - 1.0) * 0.75 * nearK;
          gDet.zw = mix(gDet.zw, gDet.zw * 0.5 + cd.zw * 0.5, nearK);
        }
        gN = normalize(baseN + pert * uRelief);
        vec3 a = gCol.rgb * gCol.rgb * grain * grain; // close to sRGB decode, cheaper
        a = mix(a, vec3(dot(a, vec3(0.3, 0.6, 0.1))), uDesat) * uTint;
        a *= 0.8 + 0.4 * vnoise(vWPos.xz * uRepeat * 0.23);
        diffuseColor.rgb = a;
        ${r.albedo??``}`,surface:`
        roughnessFactor = mix(uRough.x, uRough.y, gDet.z);
        ${r.surface??``}`,normal:`
        normal = normalize((viewMatrix * vec4(gN, 0.0)).xyz);
        ${r.normal??``}`,occlusion:`gOpen * mix(0.45, 1.0, gDet.w)`,...r.material?{material:r.material}:{},...r.sun?{sun:r.sun}:{},...r.final?{final:r.final}:{}});this.mesh=new E(st(120,144,e.far??130),a),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.heightMap.dispose()}},lt=60,U=24,ut=new y,dt=new y,W=new w,en=class{size;phase;way;pos;h;t=0;left=1;v=new w;to=new w(1,0,0);constructor(e,t,n,r,i,a,o){this.size=i,this.phase=a,this.way=o,this.pos=t.clone(),this.h=n.clone();let{cruise:s,turn:c,rise:l=0}=o;if(!s)return;let u=Math.atan2(n.z,n.x)+c,d=i*(e.stage.micro?1.2:.25),f=r.x-t.x,p=r.z-t.z,m=Math.hypot(f,p)||1,h=-1e9;for(let n=0;n<15;n++){let r=u+(n%2?.2:-.2)*Math.ceil(n/2),a=Math.cos(r),o=Math.sin(r),s=0;for(let n=i;n<46&&e.free(t.x+a*n,t.y+l*n,t.z+o*n,d);n+=Math.max(1.5,i))s=n;let c=Math.min(s,40)-n*1.2-60*Math.max(0,(a*f+o*p)/m-.45);c>h&&(h=c,this.to.set(a,l,o).normalize())}this.v.copy(this.to).multiplyScalar(s*.1)}get speed(){return this.v.length()}step(e,t,n,r){let{way:i,v:a,h:o,pos:s}=this;if(this.t+=n,i.cruise){this.t>(i.wait??0)&&this.v.lerp(W.copy(this.to).multiplyScalar(i.cruise),1-Math.exp(-n*.9));let t=a.length();t>.001&&o.applyQuaternion(ut.setFromUnitVectors(o,W.copy(a).divideScalar(t)).slerp(dt,Math.exp(-n*1.7))).normalize(),s.addScaledVector(a,n),this.phase+=n*Math.PI*2*(e.stage.micro?.5+.35*t:.35+1.5*t/this.size),r&&(s.y=Math.min(e.stage.ceiling,Math.max(s.y,e.layout.field.height(s.x,s.z)+this.size*(e.stage.micro?1.1:.2))))}return this.left=Math.min(1,Math.max(0,U-this.t)),s.distanceTo(t)<lt+this.size*2&&(this.t<U||!i.cruise)}},G=64;function K(e,t,n,r){let i=Math.imul(e,374761393)^Math.imul(t,668265263)^Math.imul(n,0x7fffffff)^Math.imul(r,0x4bf19f61);return i=Math.imul(i^i>>>13,0x4bf19f61),((i^=i>>>16)>>>0)/0xffffffff}var tn=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],q=(e,t)=>(e%t+t)%t;function J(e,t,n,r,i){let a=Math.floor(e),o=Math.floor(t),s=Math.floor(n),c=e-a,l=t-o,u=n-s,d=e=>e*e*e*(e*(e*6-15)+10),f=d(c),p=d(l),m=d(u),h=0;for(let e=0;e<8;e++){let t=e&1,n=e>>1&1,d=e>>2&1,g=tn[Math.floor(K(q(a+t,r),q(o+n,r),q(s+d,r),i)*11.999)],_=g[0]*(c-t)+g[1]*(l-n)+g[2]*(u-d);h+=_*(t?f:1-f)*(n?p:1-p)*(d?m:1-m)}return h}function Y(e,t,n,r,i){let a=Math.floor(e),o=Math.floor(t),s=Math.floor(n),c=9;for(let l=-1;l<=1;l++)for(let u=-1;u<=1;u++)for(let d=-1;d<=1;d++){let f=a+d,p=o+u,m=s+l,h=q(f,r),g=q(p,r),_=q(m,r),v=f+K(h,g,_,i)-e,y=p+K(h,g,_,i+1)-t,b=m+K(h,g,_,i+2)-n,x=v*v+y*y+b*b;x<c&&(c=x)}return Math.sqrt(c)}var X=null;function Z(){if(X)return X;let e=new Uint8Array(G**3*4),t=e=>Math.max(0,Math.min(255,Math.round(e*255))),n=0;for(let r=0;r<G;r++)for(let i=0;i<G;i++)for(let a=0;a<G;a++){let o=a/G,s=i/G,c=r/G,l=J(o*4,s*4,c*4,4,11)*.55+J(o*8,s*8,c*8,8,12)*.3+J(o*16,s*16,c*16,16,13)*.15,u=(1-Math.abs(J(o*6,s*6,c*6,6,21))*2.2)*.65+(1-Math.abs(J(o*12,s*12,c*12,12,22))*2.2)*.35;e[n++]=t(l*.9+.5),e[n++]=t(1-Y(o*5,s*5,c*5,5,31)),e[n++]=t(1-Y(o*11,s*11,c*11,11,41)*1.15),e[n++]=t(u)}return X=new r(e,G,G,G),X.format=O,X.type=b,X.minFilter=f,X.magFilter=u,X.wrapS=X.wrapT=X.wrapR=D,X.generateMipmaps=!0,X.needsUpdate=!0,X}var Q=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},$=e=>{let t=Math.sin(e*127.1)*43758.5453;return t-Math.floor(t)},nn=(e,t)=>e.of===`mud`&&t||rn[e.of],rn={sap:new t(.8,.82,.66),ash:new t(.4,.38,.37),bloom:new t(.36,.5,.17),mud:new t(.42,.34,.25),flesh:new t(.68,.5,.42)},an=class{pipeline;capacity;mesh;place;look;seed;sprites=[];constructor(t,n,r=360){this.pipeline=t,this.capacity=r;let i=new e;i.setAttribute(`position`,new c([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]);let a=(e,t)=>{let n=new k(new Float32Array(r*t),t).setUsage(ee);return i.setAttribute(e,n),n};this.place=a(`aPlace`,4),this.look=a(`aLook`,4),this.seed=a(`aSeed`,1),i.instanceCount=0;let o=new h({transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendEquation:100,blendSrc:201,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201,uniforms:{...S,tScene:{value:null},tNoise:{value:Z()},uResolution:t.resolution,uDir:{value:n.dir},uKey:{value:n.key},uFill:{value:n.fill},uLoss:{value:n.loss},uVeil:{value:n.veil}},vertexShader:`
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
        }`});this.mesh=new E(i,o),this.mesh.frustumCulled=!1,this.mesh.layers.set(v.particles)}begin(){this.sprites.length=0}add(e,t,n,r,i,a,o){i>.004&&this.sprites.length<this.capacity&&this.sprites.push({x:e,y:t,z:n,r,opacity:i,color:a,seed:o,far:0})}trace(e,t,n,r=1){let{age:i,life:a,r:o,seed:s}=e;if(e.kind===`spill`)return this.spill(e,t,n,r);let c=1-Q(a*.4,a,i),[l,u,d,f]=e.kind===`cloud`?[30,.34,.82,.3]:e.kind===`dust`?[4,.34,1.5,1.15]:e.kind===`blood`?[6,.5,1.7,1.5]:[4,.16,2,1.8],p=1-Math.exp(-i/a*(e.kind===`cloud`?7:4)),m=Q(0,e.kind===`cloud`?.35:.12,i);for(let i=0;i<l;i++){let a=$(s*91.7+i*1.618),h=i*2.39996+s*6.28,g=1-2*(i+.5)/l,_=Math.sqrt(1-g*g),v=o*d*p*(.3+.7*Math.sqrt($(a*17.3+.7))),y=e.kind===`dust`?.35*o*p*(1+a):e.kind===`blood`?.4*o*p:0;this.add(t.x+Math.cos(h)*_*v,t.y+g*v*(e.kind===`dust`?.35:1)+y,t.z+Math.sin(h)*_*v,o*f*(.3+.7*p)*(.7+.6*a),u*r*c*m,n,a)}}spill(e,t,n,r){let{age:i,life:a,r:o,seed:s}=e,c=.35+.65*(1-Math.exp(-i/5)),l=.5*r*Q(0,2.5,i)*(1-Q(a-14,a,i)),u=e.of===`ash`||e.of===`bloom`;for(let e=0;e<30;e++){let r=$(s*91.7+e*1.618),a=$(r*17.3+.7),d=e*2.39996+s*6.28+i*.012*(r-.5),f=o*c*Math.sqrt((e+.5)/30),p=u?o*1.1*(1-(i*(.03+.02*a)+r)%1*1.5):o*c*(a-.42)*1.1;this.add(t.x+Math.cos(d)*f,t.y+p,t.z+Math.sin(d)*f,o*(.3+.24*r)*(.5+.5*c),l*(u?Q(1.15,.7,Math.abs(p)/o):1)*(1.15-f/o*.5),n,r)}}end(e){let t=this.sprites,n=e.position;for(let e of t)e.far=(e.x-n.x)**2+(e.y-n.y)**2+(e.z-n.z)**2;t.sort((e,t)=>t.far-e.far),t.forEach((e,t)=>{this.place.setXYZW(t,e.x,e.y,e.z,e.r),this.look.setXYZW(t,e.color.r,e.color.g,e.color.b,e.opacity),this.seed.setX(t,e.seed)}),this.mesh.geometry.instanceCount=t.length,this.mesh.visible=t.length>0,this.place.needsUpdate=this.look.needsUpdate=this.seed.needsUpdate=!0,this.mesh.material.uniforms.tScene.value=this.pipeline.sceneTexture}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}};export{N as _,ct as a,oe as b,et as c,V as d,le as f,A as g,I as h,en as i,nt as l,ce as m,nn as n,ue as o,L as p,Z as r,tt as s,an as t,de as u,P as v,F as x,ae as y};