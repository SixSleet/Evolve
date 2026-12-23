import * as THREE from 'three';
import { FAR_DEPTH, LAYER } from '../gfx/pipeline';
import type { MicroWorld } from '../gfx/micro';
import { MICRO_LIGHT } from '../gfx/shaders/micro';

/**
 * Flagella, cilia, pili and tentacles: thin tubes whose centre line is computed on the GPU.
 *   mode 0  rotating helix (prokaryotic flagellum: a rigid corkscrew driven by a rotary motor)
 *   mode 1  planar bending wave (eukaryotic flagellum: the whole length is a motor)
 *   mode 2  stiff, slightly curved bristle (pili, protrusions)
 *   mode 3  cilium: fast straight power stroke, slow curled recovery
 */
export interface Filament {
  base: THREE.Vector3;
  dir: THREE.Vector3;
  side: THREE.Vector3;
  length: number;
  radius: number;
  amp: number;
  waves: number;
  rate: number;
  phase: number;
  mode: number;
  color: THREE.Color;
}


export class Filaments {
  readonly mesh: THREE.Mesh<THREE.InstancedBufferGeometry, THREE.ShaderMaterial>;
  private readonly a: THREE.InstancedBufferAttribute[] = [];
  private n = 0;

  /** `seg` is the number of tube segments: high for the hero's flagella, low for crowds. */
  constructor(world: MicroWorld, private readonly capacity: number, seg = 40, sides = 5) {
    const g = new THREE.InstancedBufferGeometry();
    const pos: number[] = [];
    const idx: number[] = [];
    for (let i = 0; i <= seg; i++)
      for (let j = 0; j < sides; j++) {
        const t = (j / sides) * Math.PI * 2;
        pos.push(i / seg, Math.cos(t), Math.sin(t));
      }
    for (let i = 0; i < seg; i++)
      for (let j = 0; j < sides; j++) {
        const k = (j + 1) % sides;
        const a = i * sides + j, b = i * sides + k, c = (i + 1) * sides + j, d = (i + 1) * sides + k;
        idx.push(a, c, b, b, c, d);
      }
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    for (const name of ['aBase', 'aDir', 'aSide', 'aWave', 'aTint']) {
      const at = new THREE.InstancedBufferAttribute(new Float32Array(capacity * 4), 4);
      at.setUsage(THREE.DynamicDrawUsage);
      g.setAttribute(name, at);
      this.a.push(at);
    }
    g.instanceCount = 0;
    const material = new THREE.ShaderMaterial({
      uniforms: { ...world.uniforms },
      defines: { FAR_DEPTH: FAR_DEPTH.toFixed(1) },
      vertexShader: /* glsl */ `
        attribute vec4 aBase;  // xyz, length
        attribute vec4 aDir;   // xyz, radius
        attribute vec4 aSide;  // xyz, mode
        attribute vec4 aWave;  // amplitude, waves, rate, phase
        attribute vec4 aTint;  // rgb, unused
        uniform float uTime, uPixel;
        varying vec3 vN, vW, vTint;
        varying float vU, vZ;
        vec3 centre(float u) {
          vec3 e1 = aSide.xyz;
          vec3 e2 = cross(aDir.xyz, e1);
          float L = aBase.w;
          float ph = aWave.w + uTime * aWave.z;
          float k = u * aWave.y * 6.2831853;
          float grow = 1.0 - exp(-u * u * 26.0);
          vec3 p = aBase.xyz + aDir.xyz * u * L;
          if (aSide.w < 0.5) {
            p += (e1 * cos(k - ph) + e2 * sin(k - ph)) * aWave.x * grow;
          } else if (aSide.w < 1.5) {
            float a = aWave.x * (1.0 - exp(-u * 5.0)) * (0.75 + 0.4 * u);
            p += e1 * sin(k - ph) * a + e2 * sin(k * 0.5 - ph * 0.5) * a * 0.18;
          } else if (aSide.w < 2.5) {
            p += (e1 * sin(ph * 0.6 + u * 2.0) + e2 * cos(ph * 0.43 + u * 2.6)) * aWave.x * u * u;
          } else {
            float c = fract(ph / 6.2831853);
            float power = smoothstep(0.0, 0.32, c) - smoothstep(0.32, 1.0, c);
            float bend = mix(-0.75, 0.95, power);
            float curl = smoothstep(0.32, 0.6, c) * (1.0 - smoothstep(0.75, 1.0, c));
            float a = bend * u + curl * u * u * 1.3;
            p = aBase.xyz + (aDir.xyz * cos(a) + e1 * sin(a)) * u * L * (1.0 - 0.12 * curl);
          }
          return p;
        }
        void main() {
          float u = position.x;
          vec3 c = centre(u);
          vec3 t = normalize(centre(u + 0.012) - centre(u - 0.012) + 1e-6);
          vec3 n1 = normalize(cross(t, vec3(0.21, 0.93, 0.3)));
          vec3 n2 = cross(t, n1);
          vec3 n = n1 * position.y + n2 * position.z;
          float r = aDir.w * (1.0 - 0.45 * u);
          vec4 mv = viewMatrix * vec4(c, 1.0);
          // Never thinner than about a pixel; fade instead of shimmering.
          float px = -mv.z * uPixel * 0.8;
          vU = min(1.0, r / px);
          r = max(r, px);
          vec3 w = c + n * r;
          mv = viewMatrix * vec4(w, 1.0);
          vZ = -mv.z;
          vN = n;
          vW = w;
          vTint = aTint.rgb;
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: /* glsl */ `
        varying vec3 vN, vW, vTint;
        varying float vU, vZ;
        ${MICRO_LIGHT}
        void main() {
          vec3 n = normalize(vN);
          vec3 v = normalize(cameraPosition - vW);
          float rim = pow(1.0 - abs(dot(n, v)), 1.6);
          float back = pow(max(dot(-v, uKeyDir), 0.0), 2.0);
          float wrap = dot(n, uKeyDir) * 0.5 + 0.5;
          vec3 light = uKeyColor * (0.16 + 0.42 * wrap * wrap + 0.75 * back) + mix(uGroundColor, uSkyColor, n.y * 0.5 + 0.5) * 0.9 + uGlowColor * 0.18 * max(dot(n, uGlowDir), 0.0);
          vec3 c = vTint * light * (0.5 + 0.9 * rim);
          gl_FragColor = vec4(mix(microBackground(-v), c, 0.25 + 0.75 * vU), vZ);
        }`,
    });
    this.mesh = new THREE.Mesh(g, material);
    this.mesh.frustumCulled = false;
    this.mesh.layers.set(LAYER.opaque);
  }

  begin(): void {
    this.n = 0;
  }

  add(f: Filament): void {
    if (this.n >= this.capacity) return;
    const [b, d, s, w, t] = this.a as [THREE.InstancedBufferAttribute, THREE.InstancedBufferAttribute, THREE.InstancedBufferAttribute, THREE.InstancedBufferAttribute, THREE.InstancedBufferAttribute];
    const i = this.n++;
    b.setXYZW(i, f.base.x, f.base.y, f.base.z, f.length);
    d.setXYZW(i, f.dir.x, f.dir.y, f.dir.z, f.radius);
    s.setXYZW(i, f.side.x, f.side.y, f.side.z, f.mode);
    w.setXYZW(i, f.amp, f.waves, f.rate, f.phase);
    t.setXYZW(i, f.color.r, f.color.g, f.color.b, 0);
  }

  end(): void {
    this.mesh.geometry.instanceCount = this.n;
    for (const a of this.a) a.needsUpdate = true;
  }

  dispose(): void {
    this.mesh.geometry.dispose();
    this.mesh.material.dispose();
  }
}
