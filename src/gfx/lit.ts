import * as THREE from 'three';
import { globals } from './globals';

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
  /** Edit `directLight.color`. */
  sun?: string;
  /** Float expression: how much ambient light reaches this point. */
  occlusion?: string;
  /** Edit `outgoingLight`. */
  final?: string;
}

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
${h.fragmentPars ?? ''}`,
  );
  if (h.albedo) s = s.replace('#include <alphamap_fragment>', `${h.albedo}\n#include <alphamap_fragment>`);
  if (h.surface) s = s.replace('#include <normal_fragment_begin>', `${h.surface}\n#include <normal_fragment_begin>`);
  if (h.normal) s = s.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n${h.normal}`);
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
  gl_FragColor = vec4(outgoingLight, vViewPosition.z);`,
  );
  s = s.replace('#include <tonemapping_fragment>', '').replace('#include <colorspace_fragment>', '');
  return s;
}

let counter = 0;

export function lit(material: THREE.MeshStandardMaterial, hooks: LitHooks = {}): THREE.MeshStandardMaterial {
  const key = `lit${counter++}`;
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
  const key = `litDepth${counter++}`;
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
