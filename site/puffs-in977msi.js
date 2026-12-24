import{$ as e,B as t,C as n,D as r,F as i,G as a,H as o,I as s,L as c,M as l,O as u,S as d,U as f,W as p,X as m,Z as h,c as g,ct as _,dt as v,f as y,g as b,h as x,it as ee,k as S,lt as C,m as w,q as te,tt as T,ut as E,w as ne,y as D,z as O}from"./index-D-fyxnWE.js";var re=`
  if (uCut.w > 0.0) {
    vec3 cr = vWPos - cameraPosition, ca = uCut.xyz - cameraPosition;
    float cl = length(ca);
    ca /= cl;
    float cs = dot(cr, ca), cd = length(cr - ca * cs) * cl / max(cs, 0.05);
    float ck = smoothstep(uCut.w * 1.14, uCut.w * 0.9, cd) * smoothstep(cl - uCut.w * 0.3, cl - uCut.w * 0.9, cs);
    if (ck > 0.02 + 0.96 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))))) discard;
  }`,k=`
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
${t.material}`)),t.sun&&(n=n.replace(`#include <lights_fragment_begin>`,w.lights_fragment_begin.replace(/getDirectionalLightInfo\( directionalLight, directLight \);/,`getDirectionalLightInfo( directionalLight, directLight );
${t.sun}`))),t.occlusion&&(n=n.replace(`#include <aomap_fragment>`,`{ float occ = ${t.occlusion}; reflectedLight.indirectDiffuse *= occ; reflectedLight.indirectSpecular *= occ; }`)),n=n.replace(`#include <opaque_fragment>`,`${t.final??``}
  gl_FragColor = vec4(min(outgoingLight, vec3(400.0)), max(vViewPosition.z, 0.02));`),n=n.replace(`#include <tonemapping_fragment>`,``).replace(`#include <colorspace_fragment>`,``)}function j(e,t){let n=0x811c9dc5,r=16777619,i=0;for(let e of[`vertexPars`,`vertexLocal`,`vertexWorld`,`fragmentPars`,`albedo`,`surface`,`normal`,`material`,`sun`,`occlusion`,`final`]){let a=`${e}:${t[e]??``};`;i+=a.length;for(let e=0;e<a.length;e++){let t=a.charCodeAt(e);n=Math.imul(n^t,16777619),r=Math.imul(r+t,0x5bd1e995)^r>>>13}}return`${e}${t.cut?`c`:``}-${i}-${(n>>>0).toString(36)}-${(r>>>0).toString(36)}`}function M(e,t={}){let n=j(`lit`,t);return e.onBeforeCompile=e=>{Object.assign(e.uniforms,y,t.uniforms),e.vertexShader=A(e.vertexShader,t,!1),e.fragmentShader=ie(e.fragmentShader,t)},e.customProgramCacheKey=()=>n,e}function N(e,t={}){let n=new p(t),{vertexPars:r,vertexLocal:i,vertexWorld:a}=e,o=j(`depth`,{...r?{vertexPars:r}:{},...i?{vertexLocal:i}:{},...a?{vertexWorld:a}:{}});return n.onBeforeCompile=t=>{Object.assign(t.uniforms,y,e.uniforms),t.vertexShader=A(t.vertexShader,e,!0)},n.customProgramCacheKey=()=>o,n}var P=(e,t,n=3)=>`
  #if NUM_DIR_LIGHTS > 0
  {
    vec3 Lt = normalize(directionalLights[0].direction + normal * 0.35);
    float through = pow(clamp(dot(normalize(vViewPosition), -Lt), 0.0, 1.0), ${n.toFixed(2)}) + 0.12;
    outgoingLight += directionalLights[0].color * RECIPROCAL_PI * through * (${e}) * (${t});
  }
  #endif`;function ae(...e){let t={uniforms:{}},n=[`vertexPars`,`vertexLocal`,`vertexWorld`,`fragmentPars`,`albedo`,`surface`,`normal`,`material`,`sun`,`final`],r=[];for(let i of e){Object.assign(t.uniforms,i.uniforms);for(let e of n)i[e]&&(t[e]=t[e]?`${t[e]}
${i[e]}`:i[e]);i.occlusion&&r.push(`(${i.occlusion})`),i.cut&&(t.cut=!0)}return r.length&&(t.occlusion=r.join(` * `)),t}var F=`
mat3 frame(vec3 n, vec3 p, vec2 uv) {
  vec3 dp1 = dFdx(p), dp2 = dFdy(p);
  vec2 du1 = dFdx(uv), du2 = dFdy(uv);
  vec3 dp2p = cross(dp2, n), dp1p = cross(n, dp1);
  vec3 t = dp2p * du1.x + dp1p * du2.x;
  vec3 b = dp2p * du1.y + dp1p * du2.y;
  float inv = inversesqrt(max(max(dot(t, t), dot(b, b)), 1e-20));
  return mat3(t * inv, b * inv, n);
}`;function oe(e,t,n={}){return{uniforms:{tScanC:{value:e},tScanN:{value:t},uScanTint:{value:n.tint??new D(1,1,1)},uScan:{value:new C(n.desaturate??0,n.relief??1)}},vertexPars:`varying vec2 vScan;`,vertexLocal:`vScan = uv;`,fragmentPars:`varying vec2 vScan; uniform sampler2D tScanC, tScanN; uniform vec3 uScanTint; uniform vec2 uScan; vec4 sCol, sDet;
${F}`,albedo:`sCol = texture2D(tScanC, vScan); sDet = texture2D(tScanN, vScan);
      ${n.cutout?`if (sCol.a < 0.45) discard;`:``}
      vec3 sa = sCol.rgb * sCol.rgb;
      diffuseColor.rgb *= mix(sa, vec3(dot(sa, vec3(0.3, 0.6, 0.1))), uScan.x) * uScanTint;`,surface:`roughnessFactor = sDet.b;`,normal:`vec2 sxy = (sDet.xy * 2.0 - 1.0) * uScan.y; normal = normalize(frame(normal, -vViewPosition, vScan) * vec3(sxy, sqrt(max(0.05, 1.0 - dot(sxy, sxy)))));`,occlusion:`sDet.a`}}var I=`./public/assets/`,L=new Map,R=new ee;function z(n,r=!0){let i=L.get(n);return i||(i=R.loadAsync(`${I}${n}`).then(n=>(n.colorSpace=``,r&&(n.wrapS=n.wrapT=e),n.anisotropy=4,n.generateMipmaps=!0,n.minFilter=t,n.premultiplyAlpha=!1,n)),L.set(n,i)),i}async function se(e){let[t,n]=await Promise.all([z(`tex/${e}_c.webp`),z(`tex/${e}_n.webp`)]);return{color:t,detail:n}}var ce=class{pipeline;mesh;material;constructor(e,t){this.pipeline=e;let n=new s;n.setAttribute(`position`,new S([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]);let r=new Float32Array(t.count*4);for(let e=0;e<r.length;e++)r[e]=Math.random();n.setAttribute(`aSeed`,new i(r,4)),n.instanceCount=t.count,this.material=new T({transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:201,blendDst:201,blendEquation:100,uniforms:{...y,tScene:{value:null},uResolution:e.resolution,uRange:{value:t.range},uSize:{value:new C(...t.size)},uA:{value:t.colorA},uB:{value:t.colorB},uDrift:{value:t.drift},uSwirl:{value:t.swirl},uBright:{value:t.brightness},uSun:{value:t.sun},uHaze:{value:t.haze},uDof:{value:new v},uPxPerUnit:{value:1}},vertexShader:`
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
        }`}),this.mesh=new f(n,this.material),this.mesh.frustumCulled=!1,this.mesh.layers.set(g.particles)}update(e,t,n){let r=this.material.uniforms;r.tScene.value=this.pipeline.sceneTexture,r.uDof.value.set(t,n.aperture*y.uBlur.value,n.maxBlur,1),r.uPxPerUnit.value=this.pipeline.height/(2*Math.tan(e.fov*Math.PI/360))}dispose(){this.mesh.geometry.dispose(),this.material.dispose()}},B=new E(0,1,0);function V(e,t,n=new m){return n.setFromUnitVectors(B,e).multiply(new m().setFromAxisAngle(B,t))}function H(e){return{...e,vertexWorld:`${k}
${e.vertexWorld??``}`}}function U(e,t,n,r={}){let i=new c(e,t,n.length),a=new o;return n.forEach((e,t)=>{a.compose(e.pos,e.quat,e.scale),i.setMatrixAt(t,a),e.color&&i.setColorAt(t,e.color)}),i.instanceMatrix.needsUpdate=!0,i.frustumCulled=!1,i.castShadow=r.cast??!0,i.receiveShadow=r.receive??!0,i.castShadow&&r.hooks&&(i.customDepthMaterial=N(r.hooks)),i}var W=(e,t)=>H({cut:!0,vertexPars:`attribute float aH; varying float vH;`,vertexLocal:`vH = aH;`,fragmentPars:`varying float vH;
      float cnoise(vec3 p) { return fract(sin(dot(floor(p), vec3(12.9, 78.2, 37.7))) * 43758.5); }`,albedo:`diffuseColor.rgb *= mix(0.35, 1.0, smoothstep(0.0, 0.45, vH));
      diffuseColor.rgb *= 0.85 + 0.3 * cnoise(vWPos * vec3(3.0, 0.7, 3.0));`,surface:`roughnessFactor = clamp(roughnessFactor + 0.18 * cnoise(vWPos * 5.0) - 0.05, 0.05, 1.0);`,occlusion:`mix(0.18, 1.0, smoothstep(0.0, 0.5, vH))`,final:P(e,t,2.4)});function le(e,t,n){let r=[],i=[],a=(t,n)=>Array.from({length:e},(r,i)=>{let a=i/e*Math.PI*2;return new E(Math.cos(a)*n,t,Math.sin(a)*n)}),o=a(-.12,.5),s=a(1-t,.5*n),c=new E(.05,1,.03),l=(e,t,n)=>{for(let a of[e,t,n])r.push(a.x,a.y,a.z),i.push(Math.max(0,a.y))};for(let t=0;t<e;t++){let n=(t+1)%e;l(o[t],s[t],s[n]),l(o[t],s[n],o[n]),l(s[t],c,s[n])}let u=new b;return u.setAttribute(`position`,new S(r,3)),u.setAttribute(`aH`,new S(i,1)),u.computeVertexNormals(),u}function ue(e,t){let n=new te(1,0).getAttribute(`position`),r=[],i=[],a=new o,s=new E;for(let o=0;o<e;o++){let c=1-2*(o+.5)/e,l=Math.sqrt(1-c*c),d=o*2.39996323,f=new E(Math.cos(d)*l,c,Math.sin(d)*l),p=new m().setFromEuler(new u(t()*6,t()*6,t()*6)),h=1.9/Math.sqrt(e)*(.85+t()*.35);a.compose(f.multiplyScalar(.92+t()*.05),p,new E(h,h,h));for(let e=0;e<n.count;e++)s.fromBufferAttribute(n,e).applyMatrix4(a),r.push(s.x,s.y,s.z),i.push(s.length()*.5+.5*(s.y*.5+.5))}let c=new b;return c.setAttribute(`position`,new S(r,3)),c.setAttribute(`aH`,new S(i,1)),c.computeVertexNormals(),c}function de(t){let r=t.res,i=new Uint16Array(r*r*4),a=ne.toHalfFloat,o=t.size/r,s=(e,n)=>t.data[(n%r+r)%r*r+(e%r+r)%r];for(let e=0;e<r;e++)for(let t=0;t<r;t++){let n=s(t,e),c=(s(t+1,e)-s(t-1,e))/(2*o),l=(s(t,e+1)-s(t,e-1))/(2*o),u=1/Math.hypot(c,1,l),d=0;for(let[r,i]of[[2,.5],[5,.3],[11,.2]])for(let[a,c]of[[1,0],[-1,0],[0,1],[0,-1],[.7,.7],[-.7,.7],[.7,-.7],[-.7,-.7]]){let l=s(Math.round(t+a*r),Math.round(e+c*r))-n;d+=Math.max(0,Math.atan2(l,r*o))/1.5708*i*.125}let f=(e*r+t)*4;i[f]=a(n),i[f+1]=a(-c*u),i[f+2]=a(-l*u),i[f+3]=a(Math.max(0,1-d*1.5)**1.4)}let c=new n(i,r,r,h,l);return c.wrapS=c.wrapT=e,c.minFilter=O,c.magFilter=O,c.needsUpdate=!0,c}function et(e,t,n){let r=[0,0,0],i=[],a=4.6;for(let i=1;i<=e;i++){let o=n*(Math.exp(a*i/e)-1)/(Math.exp(a)-1);for(let e=0;e<t;e++){let n=(e+i%2*.5)/t*Math.PI*2;r.push(Math.cos(n)*o,0,Math.sin(n)*o)}}let o=(e,n)=>e===0?0:1+(e-1)*t+n%t;for(let e=0;e<t;e++)i.push(0,o(1,e+1),o(1,e));for(let n=1;n<e;n++)for(let e=0;e<t;e++)n%2?i.push(o(n,e),o(n,e+1),o(n+1,e+1),o(n,e),o(n+1,e+1),o(n+1,e)):i.push(o(n,e),o(n,e+1),o(n+1,e),o(n,e+1),o(n+1,e+1),o(n+1,e));let s=new b;s.setAttribute(`position`,new S(r,3));let c=new Float32Array(r.length);for(let e=1;e<c.length;e+=3)c[e]=1;return s.setAttribute(`normal`,new x(c,3)),s.setIndex(i),s}var tt=class{mesh;heightMap;constructor(e){this.heightMap=de(e.field);let t=e.hooks??{},n={tHeight:{value:this.heightMap},tCol:{value:e.color},tDet:{value:e.detail},uRepeat:{value:1/e.repeat},uTint:{value:e.tint??new D(1,1,1)},uDesat:{value:e.desaturate??0},uRelief:{value:e.relief??1},uRough:{value:new C(...e.roughness??[0,1])},uClose:{value:e.close??0},...t.uniforms},r=M(new a({color:0xffffff,roughness:1,metalness:0}),{uniforms:n,vertexPars:`uniform sampler2D tHeight;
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
        ${t.normal??``}`,occlusion:`gOpen * mix(0.45, 1.0, gDet.w)`,...t.material?{material:t.material}:{},...t.sun?{sun:t.sun}:{},...t.final?{final:t.final}:{}});this.mesh=new f(et(120,144,e.far??130),r),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.heightMap.dispose()}},G=64;function K(e,t,n,r){let i=Math.imul(e,374761393)^Math.imul(t,668265263)^Math.imul(n,0x7fffffff)^Math.imul(r,0x4bf19f61);return i=Math.imul(i^i>>>13,0x4bf19f61),((i^=i>>>16)>>>0)/0xffffffff}var nt=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],q=(e,t)=>(e%t+t)%t;function J(e,t,n,r,i){let a=Math.floor(e),o=Math.floor(t),s=Math.floor(n),c=e-a,l=t-o,u=n-s,d=e=>e*e*e*(e*(e*6-15)+10),f=d(c),p=d(l),m=d(u),h=0;for(let e=0;e<8;e++){let t=e&1,n=e>>1&1,d=e>>2&1,g=nt[Math.floor(K(q(a+t,r),q(o+n,r),q(s+d,r),i)*11.999)],_=g[0]*(c-t)+g[1]*(l-n)+g[2]*(u-d);h+=_*(t?f:1-f)*(n?p:1-p)*(d?m:1-m)}return h}function Y(e,t,n,r,i){let a=Math.floor(e),o=Math.floor(t),s=Math.floor(n),c=9;for(let l=-1;l<=1;l++)for(let u=-1;u<=1;u++)for(let d=-1;d<=1;d++){let f=a+d,p=o+u,m=s+l,h=q(f,r),g=q(p,r),_=q(m,r),v=f+K(h,g,_,i)-e,y=p+K(h,g,_,i+1)-t,b=m+K(h,g,_,i+2)-n,x=v*v+y*y+b*b;x<c&&(c=x)}return Math.sqrt(c)}var X=null;function Z(){if(X)return X;let n=new Uint8Array(G**3*4),r=e=>Math.max(0,Math.min(255,Math.round(e*255))),i=0;for(let e=0;e<G;e++)for(let t=0;t<G;t++)for(let a=0;a<G;a++){let o=a/G,s=t/G,c=e/G,l=J(o*4,s*4,c*4,4,11)*.55+J(o*8,s*8,c*8,8,12)*.3+J(o*16,s*16,c*16,16,13)*.15,u=(1-Math.abs(J(o*6,s*6,c*6,6,21))*2.2)*.65+(1-Math.abs(J(o*12,s*12,c*12,12,22))*2.2)*.35;n[i++]=r(l*.9+.5),n[i++]=r(1-Y(o*5,s*5,c*5,5,31)),n[i++]=r(1-Y(o*11,s*11,c*11,11,41)*1.15),n[i++]=r(u)}return X=new d(n,G,G,G),X.format=h,X.type=_,X.minFilter=t,X.magFilter=O,X.wrapS=X.wrapT=X.wrapR=e,X.generateMipmaps=!0,X.needsUpdate=!0,X}var Q=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},$=e=>{let t=Math.sin(e*127.1)*43758.5453;return t-Math.floor(t)},rt=(e,t)=>e.of===`mud`&&t||it[e.of],it={sap:new D(.8,.82,.66),ash:new D(.4,.38,.37),bloom:new D(.36,.5,.17),mud:new D(.42,.34,.25),flesh:new D(.68,.5,.42)},at=class{pipeline;capacity;mesh;place;look;seed;sprites=[];constructor(e,t,n=360){this.pipeline=e,this.capacity=n;let a=new s;a.setAttribute(`position`,new S([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),a.setIndex([0,1,2,0,2,3]);let o=(e,t)=>{let o=new i(new Float32Array(n*t),t).setUsage(r);return a.setAttribute(e,o),o};this.place=o(`aPlace`,4),this.look=o(`aLook`,4),this.seed=o(`aSeed`,1),a.instanceCount=0;let c=new T({transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendEquation:100,blendSrc:201,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201,uniforms:{...y,tScene:{value:null},tNoise:{value:Z()},uResolution:e.resolution,uDir:{value:t.dir},uKey:{value:t.key},uFill:{value:t.fill},uLoss:{value:t.loss},uVeil:{value:t.veil}},vertexShader:`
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
        }`});this.mesh=new f(a,c),this.mesh.frustumCulled=!1,this.mesh.layers.set(g.particles)}begin(){this.sprites.length=0}add(e,t,n,r,i,a,o){i>.004&&this.sprites.length<this.capacity&&this.sprites.push({x:e,y:t,z:n,r,opacity:i,color:a,seed:o,far:0})}trace(e,t,n,r=1){let{age:i,life:a,r:o,seed:s}=e;if(e.kind===`spill`)return this.spill(e,t,n,r);let c=1-Q(a*.4,a,i),[l,u,d,f]=e.kind===`cloud`?[30,.34,.82,.3]:e.kind===`dust`?[4,.34,1.5,1.15]:e.kind===`blood`?[6,.5,1.7,1.5]:[4,.16,2,1.8],p=1-Math.exp(-i/a*(e.kind===`cloud`?7:4)),m=Q(0,e.kind===`cloud`?.35:.12,i);for(let i=0;i<l;i++){let a=$(s*91.7+i*1.618),h=i*2.39996+s*6.28,g=1-2*(i+.5)/l,_=Math.sqrt(1-g*g),v=o*d*p*(.3+.7*Math.sqrt($(a*17.3+.7))),y=e.kind===`dust`?.35*o*p*(1+a):e.kind===`blood`?.4*o*p:0;this.add(t.x+Math.cos(h)*_*v,t.y+g*v*(e.kind===`dust`?.35:1)+y,t.z+Math.sin(h)*_*v,o*f*(.3+.7*p)*(.7+.6*a),u*r*c*m,n,a)}}spill(e,t,n,r){let{age:i,life:a,r:o,seed:s}=e,c=.35+.65*(1-Math.exp(-i/5)),l=.5*r*Q(0,2.5,i)*(1-Q(a-14,a,i)),u=e.of===`ash`||e.of===`bloom`;for(let e=0;e<30;e++){let r=$(s*91.7+e*1.618),a=$(r*17.3+.7),d=e*2.39996+s*6.28+i*.012*(r-.5),f=o*c*Math.sqrt((e+.5)/30),p=u?o*1.1*(1-(i*(.03+.02*a)+r)%1*1.5):o*c*(a-.42)*1.1;this.add(t.x+Math.cos(d)*f,t.y+p,t.z+Math.sin(d)*f,o*(.3+.24*r)*(.5+.5*c),l*(u?Q(1.15,.7,Math.abs(p)/o):1)*(1.15-f/o*.5),n,r)}}end(e){let t=this.sprites,n=e.position;for(let e of t)e.far=(e.x-n.x)**2+(e.y-n.y)**2+(e.z-n.z)**2;t.sort((e,t)=>t.far-e.far),t.forEach((e,t)=>{this.place.setXYZW(t,e.x,e.y,e.z,e.r),this.look.setXYZW(t,e.color.r,e.color.g,e.color.b,e.opacity),this.seed.setX(t,e.seed)}),this.mesh.geometry.instanceCount=t.length,this.mesh.visible=t.length>0,this.place.needsUpdate=this.look.needsUpdate=this.seed.needsUpdate=!0,this.mesh.material.uniforms.tScene.value=this.pipeline.sceneTexture}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}};export{N as _,V as a,P as b,ue as c,ce as d,I as f,M as g,k as h,tt as i,U as l,F as m,rt as n,le as o,se as p,Z as r,W as s,at as t,H as u,ae as v,oe as y};