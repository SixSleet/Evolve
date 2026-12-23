import * as THREE from 'three';
import { lit, litDepth, mergeHooks, TANGENT_FRAME, translucency, WORLD_WRAP, type LitHooks } from '../gfx/lit';
import { LAYER, type Pipeline } from '../gfx/pipeline';
import { paintSkin, type Skin, type SkinMaps } from './skin';

/** How a body moves. Shared by every individual of a species. */
export interface Motion {
  /** Waves along the body, amplitude at snout and tail (body lengths), growth exponent. */
  wave: [number, number, number, number];
  /** 0: side to side (fish). 1: up and down (worms, flapping arthropods). */
  vertical: number;
  /** Paired fins and flaps: amplitude (rad), cycles per tail beat, bias (rad), rear lag. */
  flap: [number, number, number, number];
  /** Limbs: swing, lift, knee bend (rad). */
  leg: [number, number, number];
  /** Grasping limbs: root and knee angle when closed (rad). */
  grab: [number, number];
  /** Median fin ripple: amplitude (body lengths), waves per body length. */
  ripple: [number, number];
  /** Soft parts: sway (rad at the tip), waves along them. */
  sway: [number, number];
}

export const defaultMotion = (): Motion => ({
  wave: [0.95, 0.012, 0.085, 1.9],
  vertical: 0,
  flap: [0.35, 0.5, 0, 0],
  leg: [0.5, 0.35, 0.5],
  grab: [0.9, 0.9],
  ripple: [0.006, 3],
  sway: [0.5, 0.6],
});

export interface CreatureModel {
  geometry: THREE.BufferGeometry;
  skin: Skin;
  girth: number[];
  motion: Motion;
  /** How see-through the thin parts are, 0..1. */
  clear?: number;
  /** What a see-through body holds: drawn before it, so that it shows through the skin. */
  core?: THREE.BufferGeometry;
}

export interface Pose {
  pos: THREE.Vector3;
  quat: THREE.Quaternion;
  /** Body length in world units. */
  size: number;
  /** Swimming cycle, radians. */
  phase: number;
  /** Wave amplitude, 0 (still) to about 1.5 (sprint). */
  amp: number;
  /** Whole-body curvature when turning, radians per body length. */
  yaw: number;
  pitch: number;
  jaw: number;
  grab: number;
  legPhase: number;
  legAmp: number;
  /** Limbs and feelers drawn in against the body, 0..1. */
  tuck: number;
  tint: THREE.Color;
}

export const restPose = (): Pose => ({
  pos: new THREE.Vector3(), quat: new THREE.Quaternion(), size: 1, phase: 0, amp: 1, yaw: 0, pitch: 0, jaw: 0, grab: 0, legPhase: 0, legAmp: 0, tuck: 0,
  tint: new THREE.Color(1, 1, 1),
});

const VERTEX_PARS = /* glsl */ `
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
}`;

export class Creature {
  readonly mesh: THREE.InstancedMesh;
  private readonly maps: SkinMaps;
  private readonly borrowed: boolean;
  private readonly anim: THREE.InstancedBufferAttribute;
  private readonly act: THREE.InstancedBufferAttribute;
  private readonly tint: THREE.InstancedBufferAttribute;
  private readonly material: THREE.MeshStandardMaterial;
  private readonly depth: THREE.MeshDepthMaterial;
  private readonly geometry: THREE.BufferGeometry;
  private readonly inner: Creature | null = null;
  private readonly m = new THREE.Matrix4();
  private readonly scale = new THREE.Vector3();

  /** `skinFrom` is a texture size, or another body whose painted skin this one wears too. */
  constructor(pipeline: Pipeline, readonly model: CreatureModel, private readonly capacity: number, light: LitHooks, skinFrom: number | Creature = 1024) {
    const clear = model.clear ?? 0;
    const { motion: o, skin } = model;
    this.borrowed = typeof skinFrom !== 'number';
    this.maps = typeof skinFrom === 'number' ? paintSkin(pipeline.renderer, skin, model.girth, skinFrom) : skinFrom.maps;
    const g = (this.geometry = model.geometry);
    const attr = (n: number) => new THREE.InstancedBufferAttribute(new Float32Array(capacity * n), n).setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('iAnim', (this.anim = attr(4)));
    g.setAttribute('iAct', (this.act = attr(4)));
    g.setAttribute('iTint', (this.tint = attr(4)));
    const hooks = mergeHooks(light, {
      uniforms: {
        tSkinC: { value: this.maps.color },
        tSkinN: { value: this.maps.detail },
        uWave: { value: new THREE.Vector4(...o.wave) },
        uVertical: { value: o.vertical },
        uFlap: { value: new THREE.Vector4(...o.flap) },
        uLeg: { value: new THREE.Vector3(...o.leg) },
        uGrab: { value: new THREE.Vector2(...o.grab) },
        uRipple: { value: new THREE.Vector2(...o.ripple) },
        uSway: { value: new THREE.Vector2(...o.sway) },
        uSilver: { value: skin.silver },
      },
      vertexPars: VERTEX_PARS,
      vertexLocal: 'vSkin = uv; vTint = iTint.rgb; animate(transformed, objectNormal);',
      vertexWorld: WORLD_WRAP,
      fragmentPars: `varying vec2 vSkin; varying vec3 vTint; uniform sampler2D tSkinC, tSkinN; uniform float uSilver; vec4 kCol, kDet;\n${TANGENT_FRAME.replace('mat3(t * inv, b * inv, n)', 'mat3(normalize(t + 1e-12), normalize(b + 1e-12), n)')}`,
      albedo: 'kCol = texture2D(tSkinC, vSkin); kDet = texture2D(tSkinN, vSkin); diffuseColor.rgb = kCol.rgb * kCol.rgb * vTint;',
      surface: `roughnessFactor = kDet.b;
        metalnessFactor = vSkin.y < 0.5 ? uSilver * smoothstep(0.12, 0.26, vSkin.y) * (0.6 + 0.8 * kCol.g) : 0.0;`,
      normal: `vec2 kxy = kDet.xy * 2.0 - 1.0;
        normal = normalize(frame(normal, -vViewPosition, vSkin) * vec3(kxy, sqrt(max(0.04, 1.0 - dot(kxy, kxy)))));`,
      material: 'material.specularColor = mix(material.specularColor, vec3(0.06), smoothstep(0.2, 0.06, roughnessFactor)); material.specularColorBlended = mix(material.specularColor, diffuseColor.rgb, metalnessFactor);',
      occlusion: 'kDet.a',
      final:
        translucency('kCol.a', 'diffuseColor.rgb * vec3(1.15, 1.0, 0.85)', 2.2) +
        (clear > 0
          ? `
        // Glassy tissue: look through it at the scene behind, bent by the surface.
        vec2 suv = gl_FragCoord.xy / uResolution;
        vec3 behind = textureLod(tBackdrop, clamp(suv - normal.xy * 0.03 * vec2(uResolution.y / uResolution.x, 1.0), 0.002, 0.998), 0.6).rgb;
        float face = clamp(abs(dot(normal, normalize(vViewPosition))), 0.0, 1.0);
        float see = uClear * mix(mix(0.12, 0.6, uClear * uClear), 1.0, face * face) * smoothstep(0.15, 0.8, kCol.a);
        outgoingLight = mix(outgoingLight * 0.6, behind * mix(vec3(1.0), diffuseColor.rgb + 0.5, 0.45) + outgoingLight * 0.13, see);`
          : ''),
    });
    if (clear > 0) {
      Object.assign(hooks.uniforms!, { tBackdrop: pipeline.backdrop, uResolution: pipeline.resolution, uClear: { value: clear } });
      hooks.fragmentPars += '\nuniform sampler2D tBackdrop; uniform vec2 uResolution; uniform float uClear;';
    }
    this.material = lit(new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 1, metalness: 0 }), hooks);
    // Shadows from the far side of the body: no self-shadow speckle on the lit side.
    this.material.shadowSide = THREE.BackSide;
    this.depth = litDepth(hooks);
    this.mesh = new THREE.InstancedMesh(g, this.material, capacity);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.customDepthMaterial = this.depth;
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = true;
    this.mesh.receiveShadow = true;
    this.mesh.count = 0;
    this.mesh.layers.set(clear > 0 ? LAYER.translucent : LAYER.opaque);
    if (model.core && clear > 0) {
      this.inner = new Creature(pipeline, { geometry: model.core, skin, girth: model.girth, motion: o }, capacity, light, this);
      this.mesh.add(this.inner.mesh);
    }
  }

  begin(): void {
    this.mesh.count = 0;
    this.inner?.begin();
  }

  add(p: Pose): void {
    const i = this.mesh.count;
    if (i >= this.capacity) return;
    this.mesh.count = i + 1;
    this.m.compose(p.pos, p.quat, this.scale.setScalar(p.size));
    this.mesh.setMatrixAt(i, this.m);
    this.anim.setXYZW(i, p.phase, p.amp, p.yaw, p.pitch);
    this.act.setXYZW(i, p.jaw, p.grab, p.legPhase, p.legAmp);
    this.tint.setXYZW(i, p.tint.r, p.tint.g, p.tint.b, p.tuck);
    this.inner?.add(p);
  }

  end(): void {
    this.mesh.visible = this.mesh.count > 0;
    this.mesh.instanceMatrix.needsUpdate = true;
    this.anim.needsUpdate = this.act.needsUpdate = this.tint.needsUpdate = true;
    this.inner?.end();
  }

  dispose(): void {
    this.inner?.dispose();
    if (!this.borrowed) this.maps.dispose();
    this.geometry.dispose();
    this.material.dispose();
    this.depth.dispose();
    this.mesh.dispose();
  }
}
