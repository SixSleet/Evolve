import * as THREE from 'three';
import { breathe } from '../core/breath';
import type { Heightfield } from '../core/heightfield';
import { lit, type LitHooks } from '../gfx/lit';

const reliefs = new WeakMap<Heightfield, Uint16Array<ArrayBuffer>>();
/** Where a texel looks for whatever shuts out the light: distance in texels, share. */
const RINGS = [[2, 0.5], [5, 0.3], [11, 0.2]] as const;
const AROUND = [[1, 0], [-1, 0], [0, 1], [0, -1], [0.7, 0.7], [-0.7, 0.7], [0.7, -0.7], [-0.7, -0.7]] as const;

/** height, normal.x, normal.z, openness (1 = exposed, 0 = deep crevice) */
async function relief(h: Heightfield): Promise<Uint16Array<ArrayBuffer>> {
  const known = reliefs.get(h);
  if (known) return known;
  const n = h.res, { data } = h, e = h.size / n, half = THREE.DataUtils.toHalfFloat;
  const out = new Uint16Array(n * n * 4);
  const row = (j: number) => (((j % n) + n) % n) * n, col = (i: number) => ((i % n) + n) % n;
  const probes = RINGS.flatMap(([r, w]) => AROUND.map(([a, b]) => ({ i: Math.round(a * r), j: Math.round(b * r), near: 1 / (r * e), share: (w * 0.125) / 1.5708 })));
  for (let j = 0; j < n; j++) {
    const rows = probes.map((p) => row(j + p.j)), here = j * n, up = row(j + 1), down = row(j - 1);
    for (let i = 0; i < n; i++) {
      const c = data[here + i]!;
      const dx = (data[here + col(i + 1)]! - data[here + col(i - 1)]!) / (2 * e), dz = (data[up + i]! - data[down + i]!) / (2 * e);
      const l = 1 / Math.sqrt(dx * dx + 1 + dz * dz);
      let occ = 0;
      for (let k = 0; k < probes.length; k++) {
        const p = probes[k]!, d = data[rows[k]! + col(i + p.i)]! - c;
        if (d > 0) occ += Math.atan(d * p.near) * p.share;
      }
      const o = (here + i) * 4;
      out[o] = half(c);
      out[o + 1] = half(-dx * l);
      out[o + 2] = half(-dz * l);
      out[o + 3] = half(Math.max(0, 1 - occ * 1.5) ** 1.4);
    }
    await breathe();
  }
  reliefs.set(h, out);
  return out;
}
async function heightTexture(h: Heightfield): Promise<THREE.DataTexture> {
  const t = new THREE.DataTexture(await relief(h), h.res, h.res, THREE.RGBAFormat, THREE.HalfFloatType);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.minFilter = THREE.LinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.needsUpdate = true;
  return t;
}

/** Rings that grow with distance: dense under the camera, sparse at the horizon. */
function polarGrid(rings: number, segments: number, far: number): THREE.BufferGeometry {
  const pos: number[] = [0, 0, 0];
  const idx: number[] = [];
  const k = 4.6;
  for (let r = 1; r <= rings; r++) {
    const rad = (far * (Math.exp((k * r) / rings) - 1)) / (Math.exp(k) - 1);
    for (let s = 0; s < segments; s++) {
      const a = ((s + (r % 2) * 0.5) / segments) * Math.PI * 2;
      pos.push(Math.cos(a) * rad, 0, Math.sin(a) * rad);
    }
  }
  const v = (r: number, s: number) => (r === 0 ? 0 : 1 + (r - 1) * segments + (s % segments));
  for (let s = 0; s < segments; s++) idx.push(0, v(1, s + 1), v(1, s));
  for (let r = 1; r < rings; r++)
    for (let s = 0; s < segments; s++) {
      if (r % 2) idx.push(v(r, s), v(r, s + 1), v(r + 1, s + 1), v(r, s), v(r + 1, s + 1), v(r + 1, s));
      else idx.push(v(r, s), v(r, s + 1), v(r + 1, s), v(r, s + 1), v(r + 1, s + 1), v(r + 1, s));
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  const nrm = new Float32Array(pos.length);
  for (let i = 1; i < nrm.length; i += 3) nrm[i] = 1;
  g.setAttribute('normal', new THREE.BufferAttribute(nrm, 3));
  g.setIndex(idx);
  return g;
}

export interface TerrainOptions {
  field: Heightfield;
  color: THREE.Texture;
  detail: THREE.Texture;
  /** World units per texture repeat. */
  repeat: number;
  tint?: THREE.Color;
  /** Pull the scan's own colour towards grey before tinting (0..1). */
  desaturate?: number;
  relief?: number;
  roughness?: [number, number];
  far?: number;
  /** Strength of a finer copy of the scan right in front of the lens, 0..1. */
  close?: number;
  hooks?: LitHooks;
}

export class Terrain {
  readonly mesh: THREE.Mesh;

  static async create(o: TerrainOptions): Promise<Terrain> {
    return new Terrain(o, await heightTexture(o.field));
  }

  private constructor(o: TerrainOptions, readonly heightMap: THREE.DataTexture) {
    const h = o.hooks ?? {};
    const uniforms: Record<string, THREE.IUniform> = {
      tHeight: { value: this.heightMap },
      tCol: { value: o.color },
      tDet: { value: o.detail },
      uRepeat: { value: 1 / o.repeat },
      uTint: { value: o.tint ?? new THREE.Color(1, 1, 1) },
      uDesat: { value: o.desaturate ?? 0 },
      uRelief: { value: o.relief ?? 1 },
      uRough: { value: new THREE.Vector2(...(o.roughness ?? [0, 1])) },
      uClose: { value: o.close ?? 0 },
      ...h.uniforms,
    };
    const material = lit(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, metalness: 0 }), {
      land: true,
      uniforms,
      vertexPars: `uniform sampler2D tHeight;\n${h.vertexPars ?? ''}`,
      vertexWorld: /* glsl */ `
        wpos.xz += uEye.xz;
        vec4 hf = textureLod(tHeight, wpos.xz / uTile, 0.0);
        wpos.y = hf.r;
        ${h.vertexWorld ?? ''}`,
      fragmentPars: /* glsl */ `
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
        ${h.fragmentPars ?? ''}`,
      albedo: /* glsl */ `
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
          grain = mix(grain, clamp(cc.rgb / max(textureLod(tCol, uvc, log2(float(textureSize(tCol, 0).x)) - 1.0).rgb, 0.05), 0.4, 1.7), nearK);
          pert.xz += (cd.xy * 2.0 - 1.0) * 0.75 * nearK;
          gDet.zw = mix(gDet.zw, gDet.zw * 0.5 + cd.zw * 0.5, nearK);
        }
        gN = normalize(baseN + pert * uRelief);
        vec3 a = gCol.rgb * gCol.rgb * grain * grain; // close to sRGB decode, cheaper
        a = mix(a, vec3(dot(a, vec3(0.3, 0.6, 0.1))), uDesat) * uTint;
        a *= 0.8 + 0.4 * vnoise(vWPos.xz * uRepeat * 0.23);
        diffuseColor.rgb = a;
        ${h.albedo ?? ''}`,
      surface: /* glsl */ `
        roughnessFactor = mix(uRough.x, uRough.y, gDet.z);
        ${h.surface ?? ''}`,
      normal: /* glsl */ `
        normal = normalize((viewMatrix * vec4(gN, 0.0)).xyz);
        ${h.normal ?? ''}`,
      occlusion: `gOpen * mix(0.45, 1.0, gDet.w)`,
      ...(h.material ? { material: h.material } : {}),
      ...(h.sun ? { sun: h.sun } : {}),
      ...(h.final ? { final: h.final } : {}),
    });
    this.mesh = new THREE.Mesh(polarGrid(120, 144, o.far ?? 130), material);
    this.mesh.frustumCulled = false;
    this.mesh.receiveShadow = true;
  }

  dispose(): void {
    this.mesh.geometry.dispose();
    (this.mesh.material as THREE.Material).dispose();
    this.heightMap.dispose();
  }
}
