import * as THREE from 'three';
import { globals, LANDS } from './globals';

/**
 * Physically based materials with hooks.
 * Differences from stock three.js: world position is computed first (so it can be wrapped and
 * animated), view depth goes to alpha, and sunlight can be modulated (caustics) or leak through
 * thin tissue.
 */
export interface LitHooks {
  uniforms?: Record<string, THREE.IUniform>;
  /** Declarations for both vertex passes (colour and shadow). */
  vertexPars?: string;
  /** Edit `transformed` and `objectNormal` in object space, before instancing. */
  vertexLocal?: string;
  /** Edit `wpos` (vec3) in world space. `ibase` is the instance origin. */
  vertexWorld?: string;
  fragmentPars?: string;
  /** Edit `diffuseColor`. */
  albedo?: string;
  /** Edit `roughnessFactor` and `metalnessFactor`. */
  surface?: string;
  /** Edit `normal` (view space). */
  normal?: string;
  /** Edit `material` (specular reflectance and so on). */
  material?: string;
  /** Edit `directLight.color`. */
  sun?: string;
  /** Float expression: how much ambient light reaches this point. */
  occlusion?: string;
  /** Edit `outgoingLight`. */
  final?: string;
  /** Opens like a cutaway drawing where it would hide the player's body from the lens. */
  cut?: boolean;
  /** Part of the landscape: shows whose ground it is, and lies in the dark where nobody of yours can see it. */
  land?: boolean;
}

const LAND_PARS = /* glsl */ `
uniform vec4 uLand[${LANDS}], uLandHas[${LANDS}], uLandGets[${LANDS}];
uniform float uLandLine;
uniform sampler2D tSeen;`;
/** A film of cells in the colour of its holder, with a bright line around it. Whoever takes it closes the line bit by bit. */
const LAND = /* glsl */ `
  {
    float seen = smoothstep(0.1, 0.9, texture2D(tSeen, vWPos.xz / uTile + 0.5).r);
    outgoingLight = mix(vec3(dot(outgoingLight, vec3(0.3, 0.59, 0.11))) * vec3(0.8, 0.95, 1.1), outgoingLight, 0.35 + 0.65 * seen) * (0.3 + 0.7 * seen);
    for (int i = 0; i < ${LANDS}; i++) {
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
  }`;

/** A hole of constant size on screen, only through what is nearer than the body. Shadows stay whole. */
const CUTAWAY = /* glsl */ `
  if (uCut.w > 0.0) {
    vec3 cr = vWPos - cameraPosition, ca = uCut.xyz - cameraPosition;
    float cl = length(ca);
    ca /= cl;
    float cs = dot(cr, ca), cd = length(cr - ca * cs) * cl / max(cs, 0.05);
    float ck = smoothstep(uCut.w * 1.14, uCut.w * 0.9, cd) * smoothstep(cl - uCut.w * 0.3, cl - uCut.w * 0.9, cs);
    if (ck > 0.02 + 0.96 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))))) discard;
  }`;

const WRAP = /* glsl */ `
  // Draw the copy of this instance that is nearest to the viewer.
  wpos.xz -= uTile * floor((ibase.xz - uEye.xz) / uTile + 0.5);`;

export const WORLD_WRAP = WRAP;

function patchVertex(shader: string, h: LitHooks, shadowPass: boolean): string {
  let s = shader;
  s = s.replace(
    '#include <common>',
    `#include <common>
uniform float uTime;
uniform vec3 uEye;
uniform float uTile;
varying vec3 vWPos;
${h.vertexPars ?? ''}`,
  );
  // three only computes the normal before the position in the colour pass; expose it in both.
  if (shadowPass) {
    s = s.replace(
      '#include <begin_vertex>',
      `#ifndef USE_DISPLACEMENTMAP
  vec3 objectNormal = normal;
#endif
#include <begin_vertex>
${h.vertexLocal ?? ''}`,
    );
  } else {
    s = s.replace(
      '#include <beginnormal_vertex>',
      `#include <beginnormal_vertex>
  vec3 transformed = vec3(position);
${h.vertexLocal ?? ''}`,
    );
    s = s.replace('#include <begin_vertex>', '');
  }
  s = s.replace(
    '#include <project_vertex>',
    `vec4 wpos4 = vec4(transformed, 1.0);
  vec3 ibase = vec3(0.0);
#ifdef USE_INSTANCING
  wpos4 = instanceMatrix * wpos4;
  ibase = instanceMatrix[3].xyz;
#endif
  wpos4 = modelMatrix * wpos4;
  ibase = (modelMatrix * vec4(ibase, 1.0)).xyz;
  vec3 wpos = wpos4.xyz;
${h.vertexWorld ?? ''}
  vWPos = wpos;
  vec4 mvPosition = viewMatrix * vec4(wpos, 1.0);
  gl_Position = projectionMatrix * mvPosition;`,
  );
  s = s.replace('#include <worldpos_vertex>', 'vec4 worldPosition = vec4(wpos, 1.0);');
  return s;
}

function patchFragment(shader: string, h: LitHooks): string {
  let s = shader;
  s = s.replace(
    '#include <common>',
    `#include <common>
uniform float uTime;
uniform vec3 uEye;
uniform float uTile;
varying vec3 vWPos;
${h.cut ? 'uniform vec4 uCut;' : ''}
${h.land ? LAND_PARS : ''}
${h.fragmentPars ?? ''}`,
  );
  if (h.cut) s = s.replace('#include <clipping_planes_fragment>', CUTAWAY);
  if (h.albedo) s = s.replace('#include <alphamap_fragment>', `${h.albedo}\n#include <alphamap_fragment>`);
  if (h.surface) s = s.replace('#include <normal_fragment_begin>', `${h.surface}\n#include <normal_fragment_begin>`);
  if (h.normal) s = s.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n${h.normal}`);
  if (h.material) s = s.replace('#include <lights_physical_fragment>', `#include <lights_physical_fragment>\n${h.material}`);
  if (h.sun) {
    s = s.replace(
      '#include <lights_fragment_begin>',
      THREE.ShaderChunk.lights_fragment_begin.replace(
        /getDirectionalLightInfo\( directionalLight, directLight \);/,
        `getDirectionalLightInfo( directionalLight, directLight );\n${h.sun}`,
      ),
    );
  }
  if (h.occlusion) {
    s = s.replace(
      '#include <aomap_fragment>',
      `{ float occ = ${h.occlusion}; reflectedLight.indirectDiffuse *= occ; reflectedLight.indirectSpecular *= occ; }`,
    );
  }
  s = s.replace(
    '#include <opaque_fragment>',
    `${h.final ?? ''}
  ${h.land ? LAND : ''}
  gl_FragColor = vec4(min(outgoingLight, vec3(400.0)), max(vViewPosition.z, 0.02));`,
  );
  s = s.replace('#include <tonemapping_fragment>', '').replace('#include <colorspace_fragment>', '');
  return s;
}

/** Materials with the same code share one compiled program, whatever their uniforms hold. */
function codeKey(kind: string, hooks: LitHooks): string {
  let a = 0x811c9dc5, b = 0x1000193, n = 0;
  for (const k of ['vertexPars', 'vertexLocal', 'vertexWorld', 'fragmentPars', 'albedo', 'surface', 'normal', 'material', 'sun', 'occlusion', 'final'] as const) {
    const s = `${k}:${hooks[k] ?? ''};`;
    n += s.length;
    for (let i = 0; i < s.length; i++) {
      const c = s.charCodeAt(i);
      a = Math.imul(a ^ c, 0x01000193);
      b = Math.imul(b + c, 0x5bd1e995) ^ (b >>> 13);
    }
  }
  return `${kind}${hooks.cut ? 'c' : ''}${hooks.land ? 'l' : ''}-${n}-${(a >>> 0).toString(36)}-${(b >>> 0).toString(36)}`;
}

export function lit(material: THREE.MeshStandardMaterial, hooks: LitHooks = {}): THREE.MeshStandardMaterial {
  const key = codeKey('lit', hooks);
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, globals, hooks.uniforms);
    shader.vertexShader = patchVertex(shader.vertexShader, hooks, false);
    shader.fragmentShader = patchFragment(shader.fragmentShader, hooks);
  };
  material.customProgramCacheKey = () => key;
  return material;
}

/** Shadow-pass material with the same vertex animation as its lit partner. */
export function litDepth(hooks: LitHooks, params: THREE.MeshDepthMaterialParameters = {}): THREE.MeshDepthMaterial {
  const m = new THREE.MeshDepthMaterial(params);
  // The shadow pass only sees the vertex code.
  const { vertexPars, vertexLocal, vertexWorld } = hooks;
  const key = codeKey('depth', { ...(vertexPars ? { vertexPars } : {}), ...(vertexLocal ? { vertexLocal } : {}), ...(vertexWorld ? { vertexWorld } : {}) });
  m.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, globals, hooks.uniforms);
    shader.vertexShader = patchVertex(shader.vertexShader, hooks, true);
  };
  m.customProgramCacheKey = () => key;
  return m;
}

/**
 * Cheap translucency (Barre-Brisebois 2011): light bends around and through thin tissue.
 * Uses the first directional light. `thin` is 0..1.
 */
export const translucency = (thin: string, tint: string, power = 3.0) => /* glsl */ `
  #if NUM_DIR_LIGHTS > 0
  {
    vec3 Lt = normalize(directionalLights[0].direction + normal * 0.35);
    float through = pow(clamp(dot(normalize(vViewPosition), -Lt), 0.0, 1.0), ${power.toFixed(2)}) + 0.12;
    outgoingLight += directionalLights[0].color * RECIPROCAL_PI * through * (${thin}) * (${tint});
  }
  #endif`;

/** Combine hooks: code is concatenated in order, occlusion terms multiply. */
export function mergeHooks(...list: LitHooks[]): LitHooks {
  const out: LitHooks = { uniforms: {} };
  const keys = ['vertexPars', 'vertexLocal', 'vertexWorld', 'fragmentPars', 'albedo', 'surface', 'normal', 'material', 'sun', 'final'] as const;
  const occ: string[] = [];
  for (const h of list) {
    Object.assign(out.uniforms!, h.uniforms);
    for (const k of keys) if (h[k]) out[k] = out[k] ? `${out[k]}\n${h[k]}` : h[k]!;
    if (h.occlusion) occ.push(`(${h.occlusion})`);
    if (h.cut) out.cut = true;
    if (h.land) out.land = true;
  }
  if (occ.length) out.occlusion = occ.join(' * ');
  return out;
}

/** Tangent frame from screen-space derivatives (Schueler 2013), so scans need no tangent data. */
export const TANGENT_FRAME = /* glsl */ `
mat3 frame(vec3 n, vec3 p, vec2 uv) {
  vec3 dp1 = dFdx(p), dp2 = dFdy(p);
  vec2 du1 = dFdx(uv), du2 = dFdy(uv);
  vec3 dp2p = cross(dp2, n), dp1p = cross(n, dp1);
  vec3 t = dp2p * du1.x + dp1p * du2.x;
  vec3 b = dp2p * du1.y + dp1p * du2.y;
  float inv = inversesqrt(max(max(dot(t, t), dot(b, b)), 1e-20));
  return mat3(t * inv, b * inv, n);
}`;

/** Surface from a packed photogrammetry pair (see tools/fetch-models.mjs). */
export function scannedHooks(color: THREE.Texture, detail: THREE.Texture, o: { tint?: THREE.Color; desaturate?: number; relief?: number; cutout?: boolean } = {}): LitHooks {
  return {
    uniforms: {
      tScanC: { value: color },
      tScanN: { value: detail },
      uScanTint: { value: o.tint ?? new THREE.Color(1, 1, 1) },
      uScan: { value: new THREE.Vector2(o.desaturate ?? 0, o.relief ?? 1) },
    },
    vertexPars: 'varying vec2 vScan;',
    vertexLocal: 'vScan = uv;',
    fragmentPars: `varying vec2 vScan; uniform sampler2D tScanC, tScanN; uniform vec3 uScanTint; uniform vec2 uScan; vec4 sCol, sDet;\n${TANGENT_FRAME}`,
    albedo: `sCol = texture2D(tScanC, vScan); sDet = texture2D(tScanN, vScan);
      ${o.cutout ? 'if (sCol.a < 0.45) discard;' : ''}
      vec3 sa = sCol.rgb * sCol.rgb;
      diffuseColor.rgb *= mix(sa, vec3(dot(sa, vec3(0.3, 0.6, 0.1))), uScan.x) * uScanTint;`,
    surface: 'roughnessFactor = sDet.b;',
    normal: 'vec2 sxy = (sDet.xy * 2.0 - 1.0) * uScan.y; normal = normalize(frame(normal, -vViewPosition, vScan) * vec3(sxy, sqrt(max(0.05, 1.0 - dot(sxy, sxy)))));',
    occlusion: 'sDet.a',
  };
}
