import{$ as e,B as t,C as n,D as r,F as i,G as a,H as o,I as s,J as c,L as l,O as u,P as d,R as f,S as p,U as m,V as h,Y as g,Z as _,ct as v,h as y,j as b,lt as x,m as S,nt as C,p as w,s as T,st as E,v as D}from"./index-BD9FIAwP.js";var O={uTime:{value:0},uEye:{value:new v},uTile:{value:240}},k=`
  // Draw the copy of this instance that is nearest to the viewer.
  wpos.xz -= uTile * floor((ibase.xz - uEye.xz) / uTile + 0.5);`;function A(e,t,n){let r=e;return r=r.replace(`#include <common>`,`#include <common>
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
  gl_Position = projectionMatrix * mvPosition;`),r=r.replace(`#include <worldpos_vertex>`,`vec4 worldPosition = vec4(wpos, 1.0);`)}function j(e,t){let n=e;return n=n.replace(`#include <common>`,`#include <common>
uniform float uTime;
uniform vec3 uEye;
uniform float uTile;
varying vec3 vWPos;
${t.fragmentPars??``}`),t.albedo&&(n=n.replace(`#include <alphamap_fragment>`,`${t.albedo}
#include <alphamap_fragment>`)),t.surface&&(n=n.replace(`#include <normal_fragment_begin>`,`${t.surface}
#include <normal_fragment_begin>`)),t.normal&&(n=n.replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
${t.normal}`)),t.material&&(n=n.replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
${t.material}`)),t.sun&&(n=n.replace(`#include <lights_fragment_begin>`,w.lights_fragment_begin.replace(/getDirectionalLightInfo\( directionalLight, directLight \);/,`getDirectionalLightInfo( directionalLight, directLight );
${t.sun}`))),t.occlusion&&(n=n.replace(`#include <aomap_fragment>`,`{ float occ = ${t.occlusion}; reflectedLight.indirectDiffuse *= occ; reflectedLight.indirectSpecular *= occ; }`)),n=n.replace(`#include <opaque_fragment>`,`${t.final??``}
  gl_FragColor = vec4(min(outgoingLight, vec3(400.0)), max(vViewPosition.z, 0.02));`),n=n.replace(`#include <tonemapping_fragment>`,``).replace(`#include <colorspace_fragment>`,``)}function M(e,t){let n=0x811c9dc5,r=16777619,i=0;for(let e of[`vertexPars`,`vertexLocal`,`vertexWorld`,`fragmentPars`,`albedo`,`surface`,`normal`,`material`,`sun`,`occlusion`,`final`]){let a=`${e}:${t[e]??``};`;i+=a.length;for(let e=0;e<a.length;e++){let t=a.charCodeAt(e);n=Math.imul(n^t,16777619),r=Math.imul(r+t,0x5bd1e995)^r>>>13}}return`${e}-${i}-${(n>>>0).toString(36)}-${(r>>>0).toString(36)}`}function N(e,t={}){let n=M(`lit`,t);return e.onBeforeCompile=e=>{Object.assign(e.uniforms,O,t.uniforms),e.vertexShader=A(e.vertexShader,t,!1),e.fragmentShader=j(e.fragmentShader,t)},e.customProgramCacheKey=()=>n,e}function P(e,t={}){let n=new o(t),{vertexPars:r,vertexLocal:i,vertexWorld:a}=e,s=M(`depth`,{...r?{vertexPars:r}:{},...i?{vertexLocal:i}:{},...a?{vertexWorld:a}:{}});return n.onBeforeCompile=t=>{Object.assign(t.uniforms,O,e.uniforms),t.vertexShader=A(t.vertexShader,e,!0)},n.customProgramCacheKey=()=>s,n}var F=(e,t,n=3)=>`
  #if NUM_DIR_LIGHTS > 0
  {
    vec3 Lt = normalize(directionalLights[0].direction + normal * 0.35);
    float through = pow(clamp(dot(normalize(vViewPosition), -Lt), 0.0, 1.0), ${n.toFixed(2)}) + 0.12;
    outgoingLight += directionalLights[0].color * RECIPROCAL_PI * through * (${e}) * (${t});
  }
  #endif`;function I(...e){let t={uniforms:{}},n=[`vertexPars`,`vertexLocal`,`vertexWorld`,`fragmentPars`,`albedo`,`surface`,`normal`,`material`,`sun`,`final`],r=[];for(let i of e){Object.assign(t.uniforms,i.uniforms);for(let e of n)i[e]&&(t[e]=t[e]?`${t[e]}
${i[e]}`:i[e]);i.occlusion&&r.push(`(${i.occlusion})`)}return r.length&&(t.occlusion=r.join(` * `)),t}var L=`
mat3 frame(vec3 n, vec3 p, vec2 uv) {
  vec3 dp1 = dFdx(p), dp2 = dFdy(p);
  vec2 du1 = dFdx(uv), du2 = dFdy(uv);
  vec3 dp2p = cross(dp2, n), dp1p = cross(n, dp1);
  vec3 t = dp2p * du1.x + dp1p * du2.x;
  vec3 b = dp2p * du1.y + dp1p * du2.y;
  float inv = inversesqrt(max(max(dot(t, t), dot(b, b)), 1e-20));
  return mat3(t * inv, b * inv, n);
}`;function R(e,t,n={}){return{uniforms:{tScanC:{value:e},tScanN:{value:t},uScanTint:{value:n.tint??new D(1,1,1)},uScan:{value:new E(n.desaturate??0,n.relief??1)}},vertexPars:`varying vec2 vScan;`,vertexLocal:`vScan = uv;`,fragmentPars:`varying vec2 vScan; uniform sampler2D tScanC, tScanN; uniform vec3 uScanTint; uniform vec2 uScan; vec4 sCol, sDet;
${L}`,albedo:`sCol = texture2D(tScanC, vScan); sDet = texture2D(tScanN, vScan);
      ${n.cutout?`if (sCol.a < 0.45) discard;`:``}
      vec3 sa = sCol.rgb * sCol.rgb;
      diffuseColor.rgb *= mix(sa, vec3(dot(sa, vec3(0.3, 0.6, 0.1))), uScan.x) * uScanTint;`,surface:`roughnessFactor = sDet.b;`,normal:`vec2 sxy = (sDet.xy * 2.0 - 1.0) * uScan.y; normal = normalize(frame(normal, -vViewPosition, vScan) * vec3(sxy, sqrt(max(0.05, 1.0 - dot(sxy, sxy)))));`,occlusion:`sDet.a`}}var z=`./public/assets/`,B=new Map,V=new C;function H(e,t=!0){let n=B.get(e);return n||(n=V.loadAsync(`${z}${e}`).then(e=>(e.colorSpace=``,t&&(e.wrapS=e.wrapT=_),e.anisotropy=4,e.generateMipmaps=!0,e.minFilter=f,e.premultiplyAlpha=!1,e)),B.set(e,n)),n}async function U(e){let[t,n]=await Promise.all([H(`tex/${e}_c.webp`),H(`tex/${e}_n.webp`)]);return{color:t,detail:n}}var W=class{pipeline;mesh;material;constructor(t,n){this.pipeline=t;let r=new i;r.setAttribute(`position`,new u([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),r.setIndex([0,1,2,0,2,3]);let a=new Float32Array(n.count*4);for(let e=0;e<a.length;e++)a[e]=Math.random();r.setAttribute(`aSeed`,new d(a,4)),r.instanceCount=n.count,this.material=new e({transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:201,blendDst:201,blendEquation:100,uniforms:{...O,tScene:{value:null},uResolution:t.resolution,uRange:{value:n.range},uSize:{value:new E(...n.size)},uA:{value:n.colorA},uB:{value:n.colorB},uDrift:{value:n.drift},uSwirl:{value:n.swirl},uBright:{value:n.brightness},uSun:{value:n.sun},uHaze:{value:n.haze},uDof:{value:new x},uPxPerUnit:{value:1}},vertexShader:`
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
        }`}),this.mesh=new h(r,this.material),this.mesh.frustumCulled=!1,this.mesh.layers.set(T.particles)}update(e,t,n){let r=this.material.uniforms;r.tScene.value=this.pipeline.sceneTexture,r.uDof.value.set(t,n.aperture,n.maxBlur,1),r.uPxPerUnit.value=this.pipeline.height/(2*Math.tan(e.fov*Math.PI/360))}dispose(){this.mesh.geometry.dispose(),this.material.dispose()}},G=new v(0,1,0);function K(e,t,n=new c){return n.setFromUnitVectors(G,e).multiply(new c().setFromAxisAngle(G,t))}function q(e){return{...e,vertexWorld:`${k}
${e.vertexWorld??``}`}}function J(e,n,r,i={}){let a=new s(e,n,r.length),o=new t;return r.forEach((e,t)=>{o.compose(e.pos,e.quat,e.scale),a.setMatrixAt(t,o),e.color&&a.setColorAt(t,e.color)}),a.instanceMatrix.needsUpdate=!0,a.frustumCulled=!1,a.castShadow=i.cast??!0,a.receiveShadow=i.receive??!0,a.castShadow&&i.hooks&&(a.customDepthMaterial=P(i.hooks)),a}function Y(e,t,n){let r=[],i=[],a=(t,n)=>Array.from({length:e},(r,i)=>{let a=i/e*Math.PI*2;return new v(Math.cos(a)*n,t,Math.sin(a)*n)}),o=a(-.12,.5),s=a(1-t,.5*n),c=new v(.05,1,.03),l=(e,t,n)=>{for(let a of[e,t,n])r.push(a.x,a.y,a.z),i.push(Math.max(0,a.y))};for(let t=0;t<e;t++){let n=(t+1)%e;l(o[t],s[t],s[n]),l(o[t],s[n],o[n]),l(s[t],c,s[n])}let d=new y;return d.setAttribute(`position`,new u(r,3)),d.setAttribute(`aH`,new u(i,1)),d.computeVertexNormals(),d}function X(e,n){let i=new a(1,0).getAttribute(`position`),o=[],s=[],l=new t,d=new v;for(let t=0;t<e;t++){let a=1-2*(t+.5)/e,u=Math.sqrt(1-a*a),f=t*2.39996323,p=new v(Math.cos(f)*u,a,Math.sin(f)*u),m=new c().setFromEuler(new r(n()*6,n()*6,n()*6)),h=1.9/Math.sqrt(e)*(.85+n()*.35);l.compose(p.multiplyScalar(.92+n()*.05),m,new v(h,h,h));for(let e=0;e<i.count;e++)d.fromBufferAttribute(i,e).applyMatrix4(l),o.push(d.x,d.y,d.z),s.push(d.length()*.5+.5*(d.y*.5+.5))}let f=new y;return f.setAttribute(`position`,new u(o,3)),f.setAttribute(`aH`,new u(s,1)),f.computeVertexNormals(),f}function Z(e){let t=e.res,r=new Uint16Array(t*t*4),i=n.toHalfFloat,a=e.size/t,o=(n,r)=>e.data[(r%t+t)%t*t+(n%t+t)%t];for(let e=0;e<t;e++)for(let n=0;n<t;n++){let s=o(n,e),c=(o(n+1,e)-o(n-1,e))/(2*a),l=(o(n,e+1)-o(n,e-1))/(2*a),u=1/Math.hypot(c,1,l),d=0;for(let[t,r]of[[2,.5],[5,.3],[11,.2]])for(let[i,c]of[[1,0],[-1,0],[0,1],[0,-1],[.7,.7],[-.7,.7],[.7,-.7],[-.7,-.7]]){let l=o(Math.round(n+i*t),Math.round(e+c*t))-s;d+=Math.max(0,Math.atan2(l,t*a))/1.5708*r*.125}let f=(e*t+n)*4;r[f]=i(s),r[f+1]=i(-c*u),r[f+2]=i(-l*u),r[f+3]=i(Math.max(0,1-d*1.5)**1.4)}let s=new p(r,t,t,g,b);return s.wrapS=s.wrapT=_,s.minFilter=l,s.magFilter=l,s.needsUpdate=!0,s}function Q(e,t,n){let r=[0,0,0],i=[],a=4.6;for(let i=1;i<=e;i++){let o=n*(Math.exp(a*i/e)-1)/(Math.exp(a)-1);for(let e=0;e<t;e++){let n=(e+i%2*.5)/t*Math.PI*2;r.push(Math.cos(n)*o,0,Math.sin(n)*o)}}let o=(e,n)=>e===0?0:1+(e-1)*t+n%t;for(let e=0;e<t;e++)i.push(0,o(1,e+1),o(1,e));for(let n=1;n<e;n++)for(let e=0;e<t;e++)n%2?i.push(o(n,e),o(n,e+1),o(n+1,e+1),o(n,e),o(n+1,e+1),o(n+1,e)):i.push(o(n,e),o(n,e+1),o(n+1,e),o(n,e+1),o(n+1,e+1),o(n+1,e));let s=new y;s.setAttribute(`position`,new u(r,3));let c=new Float32Array(r.length);for(let e=1;e<c.length;e+=3)c[e]=1;return s.setAttribute(`normal`,new S(c,3)),s.setIndex(i),s}var $=class{mesh;heightMap;constructor(e){this.heightMap=Z(e.field);let t=e.hooks??{},n={tHeight:{value:this.heightMap},tCol:{value:e.color},tDet:{value:e.detail},uRepeat:{value:1/e.repeat},uTint:{value:e.tint??new D(1,1,1)},uDesat:{value:e.desaturate??0},uRelief:{value:e.relief??1},uRough:{value:new E(...e.roughness??[0,1])},uClose:{value:e.close??0},...t.uniforms},r=N(new m({color:0xffffff,roughness:1,metalness:0}),{uniforms:n,vertexPars:`uniform sampler2D tHeight;
${t.vertexPars??``}`,vertexWorld:`
        wpos.xz += uEye.xz;
        vec4 hf = textureLod(tHeight, wpos.xz / uTile, 0.0);
        wpos.y = hf.r;
        ${t.vertexWorld??``}`,fragmentPars:`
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
        ${t.albedo??``}`,surface:`
        roughnessFactor = mix(uRough.x, uRough.y, gDet.z);
        ${t.surface??``}`,normal:`
        normal = normalize((viewMatrix * vec4(gN, 0.0)).xyz);
        ${t.normal??``}`,occlusion:`gOpen * mix(0.45, 1.0, gDet.w)`,...t.material?{material:t.material}:{},...t.sun?{sun:t.sun}:{},...t.final?{final:t.final}:{}});this.mesh=new h(Q(120,144,e.far??130),r),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.heightMap.dispose()}};export{O as _,J as a,z as c,k as d,N as f,F as g,R as h,X as i,U as l,I as m,K as n,q as o,P as p,Y as r,W as s,$ as t,L as u};