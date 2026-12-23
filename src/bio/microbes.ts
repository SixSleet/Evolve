import * as THREE from 'three';
import { LAYER, type Pipeline } from '../gfx/pipeline';
import type { MicroWorld } from '../gfx/micro';
import { MICRO_LIGHT } from '../gfx/shaders/micro';

/** Many small cells in one draw call: analytic capsules shaded like the hero cell, but cheaper. */
export interface Microbe {
  pos: THREE.Vector3;
  quat: THREE.Quaternion;
  radius: number;
  /** Half axis length in radii. 0 is a coccus. */
  half: number;
  color: THREE.Color;
  /** Interior colour, for example chlorophyll or a nucleoid. */
  core: THREE.Color;
  /** How full and opaque the cytoplasm is, 0..1. */
  density: number;
  seed: number;
  glow: number;
}

export class MicrobeSwarm {
  readonly mesh: THREE.Mesh<THREE.InstancedBufferGeometry, THREE.ShaderMaterial>;
  private readonly at: Record<'aPos' | 'aRot' | 'aCol' | 'aCore', THREE.InstancedBufferAttribute>;
  private items: Microbe[] = [];

  constructor(pipeline: Pipeline, world: MicroWorld, private readonly capacity: number) {
    const src = new THREE.IcosahedronGeometry(1.12, 1);
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute('position', src.getAttribute('position'));
    const make = () => new THREE.InstancedBufferAttribute(new Float32Array(capacity * 4), 4).setUsage(THREE.DynamicDrawUsage);
    this.at = { aPos: make(), aRot: make(), aCol: make(), aCore: make() };
    for (const [k, v] of Object.entries(this.at)) g.setAttribute(k, v);
    const ext = new THREE.InstancedBufferAttribute(new Float32Array(capacity * 3), 3).setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('aExt', ext);
    g.instanceCount = 0;
    const material = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      uniforms: { ...world.uniforms, tBackdrop: pipeline.backdrop, uResolution: pipeline.resolution },
      vertexShader: /* glsl */ `
        attribute vec4 aPos;  // xyz, radius
        attribute vec4 aRot;  // quaternion
        attribute vec4 aCol;  // rgb, density
        attribute vec4 aCore; // rgb, seed
        attribute vec3 aExt;  // half axis, glow, unused
        varying vec3 vRo, vRd;
        varying vec4 vCol, vCore, vRot;
        varying vec3 vExt;
        varying vec4 vPos;
        vec3 rot(vec4 q, vec3 v) { return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
        void main() {
          vec4 inv = vec4(-aRot.xyz, aRot.w);
          vec3 p = position;
          p.x += sign(p.x) * aExt.x;
          vRo = rot(inv, cameraPosition - aPos.xyz) / aPos.w;
          vRd = p - vRo;
          vCol = aCol; vCore = aCore; vExt = aExt; vRot = aRot; vPos = aPos;
          gl_Position = projectionMatrix * viewMatrix * vec4(aPos.xyz + rot(aRot, p) * aPos.w, 1.0);
        }`,
      fragmentShader: /* glsl */ `
        uniform sampler2D tBackdrop;
        uniform vec2 uResolution;
        uniform mat4 projectionMatrix;
        varying vec3 vRo, vRd;
        varying vec4 vCol, vCore, vRot;
        varying vec3 vExt;
        varying vec4 vPos;
        ${MICRO_LIGHT}
        vec3 rot(vec4 q, vec3 v) { return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
        /** Capsule along x, unit radius (Quilez). Returns entry and exit. */
        vec2 capsule(vec3 ro, vec3 rd, float h) {
          float a = 1.0 - rd.x * rd.x, b = dot(ro.yz, rd.yz), c = dot(ro.yz, ro.yz) - 1.0;
          vec2 t = vec2(1e5, -1e5);
          float d = b * b - a * c;
          if (d > 0.0 && a > 1e-4) {
            float s = sqrt(d);
            float t0 = (-b - s) / a, t1 = (-b + s) / a;
            if (abs(ro.x + rd.x * t0) < h) t.x = t0;
            if (abs(ro.x + rd.x * t1) < h) t.y = t1;
          }
          for (int i = 0; i < 2; i++) {
            vec3 o = ro; o.x += i == 0 ? h : -h;
            float bb = dot(o, rd), cc = dot(o, o) - 1.0, dd = bb * bb - cc;
            if (dd > 0.0) { float s = sqrt(dd); t.x = min(t.x, -bb - s); t.y = max(t.y, -bb + s); }
          }
          return t;
        }
        void main() {
          vec3 rd = normalize(vRd);
          float h = vExt.x;
          vec2 t = capsule(vRo, rd, h);
          if (t.y < t.x || t.y < 0.0) discard;
          t.x = max(t.x, 0.0);
          vec3 p = vRo + rd * t.x;
          vec3 n = p; n.x -= clamp(p.x, -h, h);
          n = normalize(n);
          float seed = vCore.a * 17.0;
          vec3 j = textureLod(tNoise, p * 0.9 + seed, 0.0).rgb - 0.5;
          n = normalize(n + (j - n * dot(j, n)) * 0.35);
          vec4 inv = vec4(-vRot.xyz, vRot.w);
          vec3 L = rot(inv, uKeyDir);
          vec3 U = rot(inv, vec3(0.0, 1.0, 0.0));
          float chord = t.y - t.x;
          float cosK = dot(rd, L);
          float phase = 0.35 + 1.4 * pow(max(cosK, 0.0), 3.0);
          vec3 scatter = vec3(0.0);
          float ext = 0.0;
          for (int i = 0; i < 4; i++) {
            float f = (float(i) + 0.5) * 0.25;
            vec3 q = p + rd * chord * f;
            vec3 qa = q; qa.x -= clamp(q.x, -h, h);
            float deep = 1.0 - length(qa);
            vec4 nz = textureLod(tNoise, q * 0.42 + seed, 0.0);
            float dens = vCol.a * (0.25 + 1.4 * nz.r * nz.r) * smoothstep(0.0, 0.25, deep);
            float core = smoothstep(0.35, 0.7, nz.a) * smoothstep(0.25, 0.6, deep);
            float dots = smoothstep(0.62, 0.78, textureLod(tNoise, q * 0.8 + seed, 0.0).b);
            float lit = exp(-max(deep - dot(q, L) * 0.4, 0.0) * 1.2);
            vec3 light = uKeyColor * lit * phase + mix(uGroundColor, uSkyColor, dot(q, U) * 0.5 + 0.5) * 0.8;
            scatter += (vCol.rgb * (dens + dots * 0.35) + vCore.rgb * core * 1.2) * light * exp(-ext) * chord * 0.25;
            ext += (dens + core * 0.7) * chord * 0.25;
          }
          vec2 uv = gl_FragCoord.xy / uResolution;
          vec3 nView = (viewMatrix * vec4(rot(vRot, n), 0.0)).xyz;
          vec3 wp = vPos.xyz + rot(vRot, p) * vPos.w;
          float z = -(viewMatrix * vec4(wp, 1.0)).z;
          vec2 bend = -nView.xy * 0.12 * vPos.w / max(z, 0.2) * projectionMatrix[1][1] * vec2(uResolution.y / uResolution.x, 1.0);
          vec3 behind = textureLod(tBackdrop, clamp(uv + bend, 0.002, 0.998), 1.0).rgb;
          vec3 col = behind * exp(-ext * (1.2 - vCol.rgb * 0.7)) + scatter;
          float ndv = clamp(dot(n, -rd), 0.0, 1.0);
          float band = smoothstep(0.62, 0.38, ndv) * smoothstep(0.06, 0.3, ndv);
          col *= 1.0 - 0.38 * band;
          float fres = pow(1.0 - ndv, 3.2);
          float wrap = clamp(dot(n, L) * 0.6 + 0.4, 0.0, 1.0);
          vec3 rim = uKeyColor * (0.05 + wrap * wrap) + mix(uGroundColor, uSkyColor, dot(n, U) * 0.5 + 0.5) * 0.9;
          col = mix(col, rim, fres * 0.75);
          col += uKeyColor * pow(max(dot(n, normalize(L - rd)), 0.0), 90.0) * 0.9;
          col += vec3(1.0, 0.32, 0.12) * vExt.y * (0.15 + fres);
          // Soft last pixel at the silhouette.
          float edge = smoothstep(0.0, max(fwidth(ndv) * 1.2, 0.02), ndv);
          col = mix(textureLod(tBackdrop, uv, 0.0).rgb, col, edge);
          vec4 cp = projectionMatrix * viewMatrix * vec4(wp, 1.0);
          gl_FragDepth = clamp(cp.z / cp.w * 0.5 + 0.5, 0.0, 1.0);
          gl_FragColor = vec4(col, z);
        }`,
    });
    this.mesh = new THREE.Mesh(g, material);
    this.mesh.frustumCulled = false;
    this.mesh.layers.set(LAYER.translucent);
  }

  /** Upload this frame's cells, far to near so nearer ones cover farther ones. */
  update(items: readonly Microbe[], eye: THREE.Vector3): void {
    this.items = items.slice();
    this.items.sort((a, b) => b.pos.distanceToSquared(eye) - a.pos.distanceToSquared(eye));
    const n = Math.min(this.capacity, this.items.length);
    const ext = this.mesh.geometry.getAttribute('aExt') as THREE.InstancedBufferAttribute;
    for (let i = 0; i < n; i++) {
      const m = this.items[this.items.length - n + i]!;
      this.at.aPos.setXYZW(i, m.pos.x, m.pos.y, m.pos.z, m.radius);
      this.at.aRot.setXYZW(i, m.quat.x, m.quat.y, m.quat.z, m.quat.w);
      this.at.aCol.setXYZW(i, m.color.r, m.color.g, m.color.b, m.density);
      this.at.aCore.setXYZW(i, m.core.r, m.core.g, m.core.b, m.seed);
      ext.setXYZ(i, m.half, m.glow, 0);
    }
    for (const a of Object.values(this.at)) a.needsUpdate = true;
    ext.needsUpdate = true;
    this.mesh.geometry.instanceCount = n;
  }

  dispose(): void {
    this.mesh.geometry.dispose();
    this.mesh.material.dispose();
  }
}
