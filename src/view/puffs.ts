import * as THREE from 'three';
import type { Lamp } from '../env/environment';
import { globals } from '../gfx/globals';
import { noiseVolume } from '../gfx/noise';
import { LAYER, type Pipeline } from '../gfx/pipeline';
import { BLOW, TALL } from '../sim/jets';

/** What is spilt when something happens. */
export type Cloud = 'sap' | 'ash' | 'bloom' | 'mud' | 'flesh';
/** Something that hangs in the water for a while. */
export interface Trace {
  kind: 'cloud' | 'blood' | 'spill' | 'gush';
  x: number; y: number; z: number;
  age: number;
  life: number;
  /** World units. */
  r: number;
  seed: number;
  of: Cloud;
}

interface Sprite { x: number; y: number; z: number; r: number; opacity: number; color: THREE.Color; seed: number; far: number }

const smooth = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const hash = (x: number) => { const s = Math.sin(x * 127.1) * 43758.5453; return s - Math.floor(s); };

/** What an event leaves hanging in the water. Mud has the colour of the ground, so it can be given. */
export const spilt = (t: Trace, mud?: THREE.Color): THREE.Color => (t.of === 'mud' && mud) || SPILT[t.of];
const SPILT: Record<Cloud, THREE.Color> = {
  sap: new THREE.Color(0.8, 0.82, 0.66), ash: new THREE.Color(0.4, 0.38, 0.37), bloom: new THREE.Color(0.36, 0.5, 0.17), mud: new THREE.Color(0.42, 0.34, 0.25), flesh: new THREE.Color(0.68, 0.5, 0.42),
};

/**
 * Clouds in the water: stirred-up mud, blood, poison, slime. Each is a heap of soft sprites with
 * billows cut out of the noise volume, lit from the side the light comes from, and drawn after
 * depth of field because they have no sharp edges to lose.
 */
export class Puffs {
  readonly mesh: THREE.Mesh<THREE.InstancedBufferGeometry, THREE.ShaderMaterial>;
  private readonly place: THREE.InstancedBufferAttribute;
  private readonly look: THREE.InstancedBufferAttribute;
  private readonly seed: THREE.InstancedBufferAttribute;
  private readonly sprites: Sprite[] = [];

  constructor(private readonly pipeline: Pipeline, lamp: Lamp, private readonly capacity = 360) {
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    const attr = (name: string, n: number) => {
      const a = new THREE.InstancedBufferAttribute(new Float32Array(capacity * n), n).setUsage(THREE.DynamicDrawUsage);
      g.setAttribute(name, a);
      return a;
    };
    this.place = attr('aPlace', 4);
    this.look = attr('aLook', 4);
    this.seed = attr('aSeed', 1);
    g.instanceCount = 0;
    const material = new THREE.ShaderMaterial({
      transparent: true,
      depthTest: false,
      depthWrite: false,
      blending: THREE.CustomBlending,
      blendEquation: THREE.AddEquation,
      blendSrc: THREE.OneFactor,
      blendDst: THREE.OneMinusSrcAlphaFactor,
      blendSrcAlpha: THREE.ZeroFactor,
      blendDstAlpha: THREE.OneFactor,
      uniforms: {
        ...globals,
        tScene: { value: null },
        tNoise: { value: noiseVolume() },
        uResolution: pipeline.resolution,
        uDir: { value: lamp.dir },
        uKey: { value: lamp.key },
        uFill: { value: lamp.fill },
        uLoss: { value: lamp.loss },
        uVeil: { value: lamp.veil },
      },
      vertexShader: /* glsl */ `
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
        }`,
      fragmentShader: /* glsl */ `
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
        }`,
    });
    this.mesh = new THREE.Mesh(g, material);
    this.mesh.frustumCulled = false;
    this.mesh.layers.set(LAYER.particles);
  }

  begin(): void {
    this.sprites.length = 0;
  }

  add(x: number, y: number, z: number, r: number, opacity: number, color: THREE.Color, seed: number): void {
    if (opacity > 0.004 && this.sprites.length < this.capacity) this.sprites.push({ x, y, z, r, opacity, color, seed, far: 0 });
  }

  /** Spreads one out around `at`. */
  trace(t: Trace, at: THREE.Vector3, color: THREE.Color, dense = 1): void {
    const { age, life, r, seed } = t;
    if (t.kind === 'spill') return this.spill(t, at, color, dense);
    if (t.kind === 'gush') return this.gush(t, at, color, dense);
    const out = 1 - smooth(life * 0.4, life, age);
    const [n, thick, wide, grain] = t.kind === 'cloud' ? [30, 0.34, 0.82, 0.3] : [6, 0.5, 1.7, 1.5];
    const ease = 1 - Math.exp((-age / life) * (t.kind === 'cloud' ? 7 : 4));
    const start = smooth(0, t.kind === 'cloud' ? 0.35 : 0.12, age);
    for (let i = 0; i < n; i++) {
      const s = hash(seed * 91.7 + i * 1.618), a = i * 2.39996 + seed * 6.28;
      const y = 1 - (2 * (i + 0.5)) / n, k = Math.sqrt(1 - y * y);
      const d = r * wide * ease * (0.3 + 0.7 * Math.sqrt(hash(s * 17.3 + 0.7)));
      const lift = t.kind === 'blood' ? 0.4 * r * ease : 0;
      this.add(at.x + Math.cos(a) * k * d, at.y + y * d + lift, at.z + Math.sin(a) * k * d, r * grain * (0.3 + 0.7 * ease) * (0.7 + 0.6 * s), thick * dense * out * start, color, s);
    }
  }

  /** Large, thin, and there for a minute: seen from afar it shows where something is going on. */
  private spill(t: Trace, at: THREE.Vector3, color: THREE.Color, dense: number): void {
    const { age, life, r, seed } = t, open = 0.35 + 0.65 * (1 - Math.exp(-age / 5)), thick = 0.5 * dense * smooth(0, 2.5, age) * (1 - smooth(life - 14, life, age));
    // Ash and dead algae come down from above, everything else spreads from where it was let out.
    const falls = t.of === 'ash' || t.of === 'bloom';
    for (let i = 0; i < 30; i++) {
      const s = hash(seed * 91.7 + i * 1.618), q = hash(s * 17.3 + 0.7), a = i * 2.39996 + seed * 6.28 + age * 0.012 * (s - 0.5), d = r * open * Math.sqrt((i + 0.5) / 30);
      const y = falls ? r * 1.1 * (1 - ((age * (0.03 + 0.02 * q) + s) % 1) * 1.5) : r * open * (q - 0.42) * 1.1;
      this.add(at.x + Math.cos(a) * d, at.y + y, at.z + Math.sin(a) * d, r * (0.3 + 0.24 * s) * (0.5 + 0.5 * open), thick * (falls ? smooth(1.15, 0.7, Math.abs(y) / r) : 1) * (1.15 - 0.5 * (d / r)), color, s);
    }
  }

  /** Minerals turn black where the hot fluid meets the cold water. It shoots up, rolls out at the top and hangs there. */
  private gush(t: Trace, at: THREE.Vector3, color: THREE.Color, dense: number): void {
    const { age, life, r, seed } = t, out = 1 - smooth(BLOW + 0.4, life, age);
    for (let i = 0; i < 46; i++) {
      const s = hash(seed * 91.7 + i * 1.618), q = hash(s * 17.3 + 0.7), a = age - (i / 46) * BLOW * 0.9;
      if (a <= 0) continue;
      const h = (1 - Math.exp(-a * 1.7)) * (0.62 + 0.5 * q), d = r * (0.2 + 0.95 * h ** 1.5) * Math.sqrt(s), w = i * 2.39996 + seed * 6.28 + a * 0.6 * (q - 0.5);
      this.add(at.x + Math.cos(w) * d, at.y + TALL * h, at.z + Math.sin(w) * d, r * (0.3 + 0.95 * h), 0.6 * dense * smooth(0, 0.1, a) * out * (1 - 0.45 * h), color, s);
    }
  }

  end(camera: THREE.PerspectiveCamera): void {
    const l = this.sprites, e = camera.position;
    for (const s of l) s.far = (s.x - e.x) ** 2 + (s.y - e.y) ** 2 + (s.z - e.z) ** 2;
    l.sort((a, b) => b.far - a.far);
    l.forEach((s, i) => {
      this.place.setXYZW(i, s.x, s.y, s.z, s.r);
      this.look.setXYZW(i, s.color.r, s.color.g, s.color.b, s.opacity);
      this.seed.setX(i, s.seed);
    });
    this.mesh.geometry.instanceCount = l.length;
    this.mesh.visible = l.length > 0;
    this.place.needsUpdate = this.look.needsUpdate = this.seed.needsUpdate = true;
    this.mesh.material.uniforms.tScene!.value = this.pipeline.sceneTexture;
  }

  dispose(): void {
    this.mesh.removeFromParent();
    this.mesh.geometry.dispose();
    this.mesh.material.dispose();
  }
}
