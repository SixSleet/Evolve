import * as THREE from 'three';
import { globals } from '../gfx/globals';
import { LAYER, type Pipeline } from '../gfx/pipeline';

/** Half the box that it falls in, and how fast, seen from 16 metres away. */
const RANGE = 18, SPEED = 42;

/** Rain over water and land. Each drop is drawn as long as the way it falls while the shutter is open. */
export class Rain {
  readonly mesh: THREE.Mesh<THREE.InstancedBufferGeometry, THREE.ShaderMaterial>;
  /** 0 dry, 1 pouring. */
  readonly amount = { value: 0 };
  /** Drops, streaks and the box they fall in grow with the distance, so that it pours just as hard seen from far above. */
  private readonly scale = { value: 1 };

  constructor(private readonly pipeline: Pipeline, sky: THREE.Color, count = 18000) {
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    const seed = new Float32Array(count * 4);
    for (let i = 0; i < seed.length; i++) seed[i] = Math.random();
    g.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seed, 4));
    g.instanceCount = count;
    const material = new THREE.ShaderMaterial({
      // A streak runs downwards, so its quad faces away.
      transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide,
      blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor,
      uniforms: { ...globals, tScene: { value: null }, uResolution: pipeline.resolution, uSky: { value: sky }, uAmount: this.amount, uScale: this.scale },
      vertexShader: /* glsl */ `
        attribute vec4 aSeed;
        uniform float uTime, uAmount, uScale;
        uniform vec3 uEye;
        uniform vec2 uResolution;
        varying vec2 vP;
        varying float vZ, vA;
        void main() {
          float w = aSeed.w;
          vec3 fall = vec3(3.2, -${SPEED.toFixed(1)}, 1.4) * (0.82 + 0.36 * w);
          vec3 p = mod(aSeed.xyz * ${(2 * RANGE).toFixed(1)} + fall * uTime - uEye / uScale + ${RANGE.toFixed(1)}, ${(2 * RANGE).toFixed(1)}) - ${RANGE.toFixed(1)};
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
          vA = min(px / wide, 1.0) * step(aSeed.x * 0.999, uAmount) * smoothstep(1.2, 3.4, near) * (1.0 - smoothstep(${(RANGE * 0.7).toFixed(1)}, ${RANGE.toFixed(1)}, length(p)));
          if (vA < 0.004 || at.y < 0.05 || a.w < 0.1 || b.w < 0.1) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        }`,
      fragmentShader: /* glsl */ `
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
        }`,
    });
    this.mesh = new THREE.Mesh(g, material);
    this.mesh.frustumCulled = false;
    this.mesh.layers.set(LAYER.particles);
    this.mesh.visible = false;
  }

  /** Sets it for a lens so far away from what it looks at. */
  from(dist: number): void {
    this.scale.value = Math.max(1, dist / 16);
  }
  update(above: boolean): void {
    this.mesh.visible = above && this.amount.value > 0.01;
    this.mesh.material.uniforms.tScene!.value = this.pipeline.sceneTexture;
  }
  dispose(): void {
    this.mesh.removeFromParent();
    this.mesh.geometry.dispose();
    this.mesh.material.dispose();
  }
}

/** Slope of the rings that drops leave on the water. */
export const RINGS = /* glsl */ `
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
}`;
