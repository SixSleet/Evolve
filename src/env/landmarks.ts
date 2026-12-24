import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { breathe } from '../core/breath';
import { Rng } from '../core/rng';
import { lit, translucency, type LitHooks } from '../gfx/lit';
import { LAYER, type Pipeline } from '../gfx/pipeline';
import { onClear, wrap, type Layout, type Rock } from '../sim/layout';
import { grain } from './grains';
import { alignUp, crystalGeometry, framboidGeometry, instances, wrapped, type Placement } from './scatter';

/** What it takes to put a landmark into a microscopic world. */
interface Yard {
  pipeline: Pipeline;
  scene: THREE.Object3D;
  layout: Layout;
  noise: THREE.IUniform;
  own(d: { dispose(): void }): void;
}
interface Site extends Yard {
  rng: Rng;
}

const V = THREE.Vector3;
const C = (r: number, g: number, b: number) => new THREE.Color(r, g, b);
const UP = new V(0, 1, 0);
const any = (rng: Rng) => new V(rng.gauss(), rng.gauss(), rng.gauss()).normalize();
const even = (k: number) => new V(k, k, k);
const cl = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));

/** Cyanobacterial threads: discs of cells stacked like coins, each lit from within. */
export const threadHooks = (cell: number, glow: number): LitHooks => wrapped({
  vertexPars: 'attribute float aH; varying float vH;',
  vertexLocal: 'vH = aH;',
  // Living threads glide and sway.
  vertexWorld: `{ float sw = smoothstep(6.0, 60.0, aH); wpos.x += sin(uTime * 0.35 + ibase.x + aH * 0.05) * sw * 2.2; wpos.z += cos(uTime * 0.28 + ibase.z + aH * 0.06) * sw * 2.2; }`,
  fragmentPars: 'varying float vH;',
  albedo: `float dc = fract(vH / ${cell.toFixed(2)});
    float septum = smoothstep(0.0, 0.13, dc) * smoothstep(1.0, 0.87, dc);
    float cid = floor(vH / ${cell.toFixed(2)});
    float cr = fract(sin(cid * 12.9898) * 43758.5453);
    diffuseColor.rgb *= mix(1.7, 0.8 + 0.4 * cr, septum);
    if (cr > 0.965) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.5, 0.52, 0.3), 0.7);`,
  normal: `normal = normalize(normal + 0.0 * vViewPosition);`,
  surface: 'roughnessFactor = 0.22;',
  // A clear sheath around a pigmented core: pale at the edge, saturated in the middle.
  final: `float edge = 1.0 - abs(dot(normal, normalize(vViewPosition)));
    outgoingLight = outgoingLight * (1.15 - 0.45 * edge) + reflectedLight.indirectDiffuse * vec3(0.8, 0.95, 0.8) * pow(edge, 2.5) * 1.6;
    ${translucency(`${glow.toFixed(2)}`, 'diffuseColor.rgb * vec3(1.1, 1.25, 0.85)', 1.6)}`,
});

/** Lets a surface show what is behind it, bent as if by a lens. */
const glass = (p: Pipeline): LitHooks => ({
  uniforms: { tBackdrop: p.backdrop, uResolution: p.resolution },
  fragmentPars: `uniform sampler2D tBackdrop; uniform vec2 uResolution;
    vec3 through(vec2 bend, float blur) { return textureLod(tBackdrop, clamp(gl_FragCoord.xy / uResolution + bend * vec2(uResolution.y / uResolution.x, 1.0), 0.003, 0.997), blur).rgb; }`,
});
const join = (a: LitHooks, b: LitHooks): LitHooks => ({ ...a, ...b, uniforms: { ...a.uniforms, ...b.uniforms }, fragmentPars: `${a.fragmentPars ?? ''}\n${b.fragmentPars ?? ''}` });

/** A large crystal: fine lines along its length, clouds inside, and part of what you see is what stands behind it. */
const crystal = (s: Yard, clear: number, tint: string): LitHooks => wrapped(join(glass(s.pipeline), {
  uniforms: { tNoise3: s.noise },
  vertexPars: 'attribute float aH; varying float vH; varying vec3 vO, vOn;',
  vertexLocal: 'vH = aH; vO = position; vOn = normal;',
  fragmentPars: `varying float vH; varying vec3 vO, vOn; uniform highp sampler3D tNoise3;
    float hash1(float n) { return fract(sin(n * 12.9898) * 43758.5453); }
    float lines(float x) { float i = floor(x), f = smoothstep(0.55, 1.0, x - i); return mix(mix(hash1(i), hash1(i + 1.0), f), 0.5, smoothstep(0.4, 1.4, fwidth(x))); }`,
  albedo: `float across = dot(vO.xz, normalize(vec2(-vOn.z, vOn.x) + 1e-5));
    float line = lines(across * 24.0 + 7.0 * floor(atan(vOn.z, vOn.x) * 2.0)) * 0.6 + lines(across * 93.0) * 0.4;
    float cloud = smoothstep(0.42, 0.7, texture(tNoise3, vWPos * 0.05).r);
    diffuseColor.rgb *= mix(0.45, 1.0, smoothstep(0.0, 0.4, vH)) * (0.84 + 0.26 * line) * (1.0 + 0.18 * cloud);`,
  surface: 'roughnessFactor = clamp(roughnessFactor + 0.3 * line * line + 0.25 * cloud, 0.04, 1.0);',
  occlusion: 'mix(0.25, 1.0, smoothstep(0.0, 0.45, vH))',
  final: `float face = abs(dot(normal, normalize(vViewPosition)));
    // Cleavage planes: thin sheets inside that catch the light.
    float sheet = smoothstep(0.94, 1.0, sin(vO.y * 19.0 + vO.x * 9.0 - vO.z * 7.0 + 3.0 * cloud)) * 0.16;
    float milk = 1.0 - ${clear.toFixed(2)} * (1.0 - 0.45 * cloud) * (1.0 - 0.55 * pow(1.0 - face, 2.0));
    vec3 behind = through(-normal.xy * 0.09 + (line - 0.5) * 0.006, 0.8 + 1.4 * line) * mix(vec3(1.0), ${tint} * 1.2, 0.55);
    outgoingLight = mix(behind, outgoingLight, milk) + (0.35 + sheet) * outgoingLight * (1.0 - milk);
    ${translucency('0.25 + 0.4 * vH', tint, 2.4)}`,
}));

/** Uneven colour and a rough skin, from noise that is fixed to the body. */
const rough = (noise: THREE.IUniform, o: { scale: number; bump: number; dark: string; light: string }): LitHooks => ({
  uniforms: { tNoise3: noise },
  vertexPars: 'varying vec3 vO;',
  vertexLocal: 'vO = position;',
  fragmentPars: 'varying vec3 vO; uniform highp sampler3D tNoise3; vec3 gGrit;',
  albedo: `gGrit = texture(tNoise3, vO * ${o.scale.toFixed(3)}).rgb * 0.6 + texture(tNoise3, vO * ${(o.scale * 3.7).toFixed(3)} + 0.31).rgb * 0.4;
    diffuseColor.rgb *= mix(vec3(${o.dark}), vec3(${o.light}), smoothstep(0.32, 0.68, gGrit.r));`,
  normal: `normal = normalize(normal + (viewMatrix * vec4(gGrit - 0.5, 0.0)).xyz * ${o.bump.toFixed(2)});`,
  occlusion: 'smoothstep(0.2, 0.55, gGrit.g + 0.12)',
});

function put(s: Site, geo: THREE.BufferGeometry, look: THREE.MeshStandardMaterialParameters, hooks: LitHooks, items: Placement[], o: { glass?: boolean; cast?: boolean } = {}): void {
  if (!items.length) {
    geo.dispose();
    return;
  }
  const h: LitHooks = { cut: true, ...hooks }, mat = lit(new THREE.MeshStandardMaterial({ metalness: 0, roughness: 0.4, ...look }), h);
  const mesh = instances(geo, mat, items, { hooks: h, cast: o.cast ?? true });
  if (o.glass) mesh.layers.set(LAYER.translucent);
  s.scene.add(mesh);
  s.own({ dispose: () => { geo.dispose(); mat.dispose(); mesh.dispose(); } });
}

/** Without the attributes that differ from shape to shape, so that parts can be joined. */
function bare(g: THREE.BufferGeometry): THREE.BufferGeometry {
  const f = g.index ? g.toNonIndexed() : g;
  for (const k of Object.keys(f.attributes)) if (k !== 'position' && k !== 'normal') f.deleteAttribute(k);
  return f;
}

/** Whether a spot is outside every landmark and every place to live. Nothing else grows there, so that what does can be seen. */
export function outside(l: Layout, x: number, z: number, share = 0.92): boolean {
  return !onClear(l, x, z, 3.5 * share) && l.sites.every((s) => Math.hypot(wrap(s.x - x, l.field.size), wrap(s.z - z, l.field.size)) > s.r * share);
}

/** Middle of a thing as the simulation sees it: where bodies bump into it. */
const middle = (r: Rock) => new V(r.x, r.y + r.r * 0.5, r.z);

const MAKERS: Record<string, (s: Site, rocks: Rock[]) => void> = {
  /** One tall needle with a spray of shorter ones at its foot. */
  aragonite(s, rocks) {
    const { rng } = s, { field } = s.layout, items: Placement[] = [];
    for (const r of rocks) {
      const warm = rng.next(), n = 9 + (r.variant % 6);
      for (let i = 0; i < n; i++) {
        const a = i * 2.4 + r.spin, d = i ? 0.35 + 0.65 * rng.next() : 0, len = r.size * (i ? rng.range(0.28, 0.82) * (1.15 - 0.45 * d) : 1.03);
        const x = r.x + Math.cos(a) * d * r.r * 0.95, z = r.z + Math.sin(a) * d * r.r * 0.95, w = r.r * (i ? rng.range(0.42, 0.85) : 1.32);
        items.push({
          pos: new V(x, field.height(x, z) - 0.5, z),
          quat: alignUp(new V(Math.cos(a) * d * 0.62, 1, Math.sin(a) * d * 0.62).add(new V(rng.gauss(), 0, rng.gauss()).multiplyScalar(0.05)).normalize(), rng.range(0, 6.28)),
          scale: new V(w, len, w * rng.range(0.62, 1)),
          color: C(0.95, 0.91 - warm * 0.1, 0.85 - warm * 0.24).multiplyScalar(rng.range(0.82, 1)),
        });
      }
    }
    put(s, crystalGeometry(6, 0.14, 0.74), { roughness: 0.1 }, crystal(s, 0.5, 'diffuseColor.rgb'), items, { glass: true });
  },

  /** Thin plates that grow through one another like the petals of a rose. */
  brucite(s, rocks) {
    const { rng } = s, items: Placement[] = [];
    for (const r of rocks) {
      const c = new V(r.x, r.y + r.size * 0.3, r.z), n = 13 + (r.variant % 7);
      for (let i = 0; i < n; i++) {
        const a = i * 2.4 + r.spin, tilt = rng.range(0.05, 0.75), k = r.size * rng.range(0.24, 0.42) * (1.1 - tilt * 0.35);
        // The face of a petal looks outwards, more or less upright.
        const n3 = new V(Math.cos(a), tilt, Math.sin(a)).normalize(), out = new V(Math.cos(a), 0, Math.sin(a)).multiplyScalar(r.size * rng.range(0.02, 0.17));
        items.push({ pos: c.clone().add(out).add(new V(0, r.size * rng.range(-0.12, 0.08), 0)), quat: alignUp(n3, rng.range(0, 6.28)), scale: new V(k, r.size * rng.range(0.012, 0.024), k), color: C(0.7, 0.86, 0.79).multiplyScalar(rng.range(0.72, 1.02)) });
      }
    }
    const geo = new THREE.CylinderGeometry(1, 1, 1, 6, 1).toNonIndexed();
    geo.computeVertexNormals();
    geo.setAttribute('aH', new THREE.Float32BufferAttribute(new Float32Array(geo.getAttribute('position').count).fill(0.7), 1));
    put(s, geo, { roughness: 0.1 }, crystal(s, 0.42, 'diffuseColor.rgb * vec3(0.8, 1.0, 0.94)'), items, { glass: true });
  },

  framboid(s, rocks) {
    const { rng } = s;
    const h = wrapped({ vertexPars: 'attribute float aH; varying float vH;', vertexLocal: 'vH = aH;', fragmentPars: 'varying float vH;', occlusion: 'smoothstep(0.5, 1.02, vH)' });
    put(s, framboidGeometry(460, () => rng.next()), { color: C(0.8, 0.61, 0.32), roughness: 0.24, metalness: 0.96 }, h,
      rocks.map((r) => ({ pos: middle(r), quat: alignUp(any(rng), rng.range(0, 6)), scale: even(r.r * 1.04), color: C(1, 1, 1).multiplyScalar(rng.range(0.75, 1.1)) })));
  },

  /** Octahedra with steps on their faces, where one layer of atoms after another stopped growing. */
  magnetite(s, rocks) {
    const { rng } = s, items: Placement[] = [];
    for (const r of rocks) {
      const c = middle(r), n = 2 + (r.variant % 3);
      for (let i = 0; i < n; i++) {
        const k = r.r * (i ? rng.range(0.55, 0.9) : 1.34), d = any(rng);
        d.y = Math.abs(d.y) * 0.6;
        items.push({ pos: i ? c.clone().addScaledVector(d, r.r * 0.85) : c, quat: alignUp(any(rng), rng.range(0, 6.28)), scale: even(k), color: C(1, 1, 1).multiplyScalar(rng.range(0.7, 1.15)) });
      }
    }
    put(s, steppedOctahedron(), { color: C(0.2, 0.2, 0.225), roughness: 0.25, metalness: 0.92 }, wrapped({
      ...rough(s.noise, { scale: 0.7, bump: 0.12, dark: '0.8, 0.8, 0.8', light: '1.15, 1.12, 1.1' }),
      surface: 'roughnessFactor = clamp(0.16 + 0.4 * smoothstep(0.45, 0.7, gGrit.b), 0.1, 1.0);', occlusion: '1.0',
    }), items);
  },

  /** Bubbles of nothing but membrane, some of them with another one inside. */
  vesicle(s, rocks) {
    const { rng } = s;
    const bob = 'wpos.y += sin(uTime * 0.5 + ibase.x * 0.7 + ibase.z) * 0.16; wpos.xz += vec2(sin(uTime * 0.31 + ibase.z), cos(uTime * 0.27 + ibase.x)) * 0.12;';
    const wobble = 'transformed += normal * 0.022 * (sin(uTime * 1.1 + position.y * 5.0 + position.x * 3.0) + sin(uTime * 0.8 + position.z * 6.0));';
    put(s, new THREE.SphereGeometry(1, 48, 32), { color: C(0.05, 0.06, 0.06), roughness: 0.05 }, wrapped(join(glass(s.pipeline), {
      vertexLocal: wobble,
      vertexWorld: bob,
      final: `float face = abs(dot(normal, normalize(vViewPosition))), rim = smoothstep(0.62, 0.05, face), skin = smoothstep(0.34, 0.1, face) * smoothstep(-0.02, 0.06, face);
        vec3 lipid = mix(vec3(1.0, 0.86, 0.6), vec3(0.66, 0.92, 1.0), 0.5 + 0.5 * sin(vWPos.x * 0.6 + vWPos.y * 0.9 + uTime * 0.4));
        outgoingLight = through(-normal.xy * 0.045 * (1.0 - face), 0.4) * (1.0 - 0.3 * rim) + outgoingLight * (0.55 + 0.8 * rim) + lipid * (0.035 * rim + 0.2 * skin);`,
    })), rocks.map((r) => ({ pos: middle(r), quat: alignUp(any(rng), 0), scale: even(r.r * 1.02) })), { glass: true, cast: false });
    // Only the rim of an inner bubble shows.
    const inner = rocks.filter((r) => r.variant % 5 < 2).flatMap((r) => Array.from({ length: 1 + (r.variant % 3) }, (): Placement => {
      const k = rng.range(0.2, 0.42);
      return { pos: middle(r).addScaledVector(any(rng), r.r * (0.85 - k)), quat: new THREE.Quaternion(), scale: even(r.r * k) };
    }));
    put(s, new THREE.SphereGeometry(1, 28, 20), { color: C(0.8, 0.78, 0.68), roughness: 0.3 }, wrapped({
      vertexLocal: wobble, vertexWorld: bob, final: 'if (abs(dot(normal, normalize(vViewPosition))) > 0.32) discard;',
    }), inner, { cast: false });
  },

  /** Gas under water: a mirror at the rim, where light cannot leave the water, and a window in the middle. */
  gasbubble(s, rocks) {
    const { rng } = s;
    put(s, new THREE.SphereGeometry(1, 72, 48), { color: C(1, 1, 1), roughness: 0.025, metalness: 1 }, wrapped(join(glass(s.pipeline), {
      vertexLocal: 'transformed.y *= 0.94; transformed += normal * 0.012 * sin(uTime * 0.9 + position.x * 4.0 + position.z * 3.0);',
      final: `float face = abs(dot(normal, normalize(vViewPosition))), mirror = smoothstep(0.72, 0.6, face);
        vec3 inside = through(normal.xy * 0.2 * (1.0 - face * face), 0.6) * vec3(0.93, 1.0, 0.97) + outgoingLight * 0.05;
        outgoingLight = mix(inside, outgoingLight * (0.75 + 0.5 * smoothstep(0.6, 0.1, face)) + inside * 0.12, mirror) + vec3(0.006, 0.012, 0.01);`,
    })), rocks.map((r) => ({ pos: middle(r), quat: new THREE.Quaternion(), scale: even(r.r) })), { glass: true, cast: false });
    // The threads that hold it down.
    const big = rocks.filter((r) => r.size > 16);
    if (!big.length) return;
    const R = big[0]!.r, geos = Array.from({ length: 17 }, () => overBall(rng, R * 1.025, rng.range(0.16, 0.36)));
    const geo = mergeGeometries(geos);
    for (const g of geos) g.dispose();
    put(s, geo, { roughness: 0.25 }, threadHooks(0.8, 0.7), big.map((r) => ({ pos: middle(r), quat: new THREE.Quaternion(), scale: even(r.r / R), color: C(0.12, 0.36, 0.16) })));
  },

  /** Lumps of rust, and the twisted stalks that iron bacteria leave behind. */
  rust(s, rocks) {
    const { rng } = s, { field } = s.layout;
    const tone = () => C(0.62, 0.17, 0.035).lerp(rng.next() < 0.3 ? C(0.16, 0.05, 0.025) : C(0.85, 0.36, 0.08), rng.next() * 0.75);
    for (let k = 0; k < 3; k++)
      put(s, grain(rng, 13), { roughness: 0.9 }, wrapped(rough(s.noise, { scale: 0.42, bump: 1.5, dark: '0.42, 0.3, 0.26', light: '1.35, 1.2, 1.1' })),
        rocks.filter((_, i) => i % 3 === k).map((r) => ({ pos: middle(r), quat: alignUp(any(rng), rng.range(0, 6)), scale: new V(r.r * 1.12, r.r * rng.range(0.85, 1.05), r.r * 1.06), color: tone() })));
    const stalks: Placement[] = [];
    for (const r of rocks)
      for (let i = 0; i < 3; i++) {
        const a = rng.range(0, 6.28), d = r.r * rng.range(0.7, 1.7), x = r.x + Math.cos(a) * d, z = r.z + Math.sin(a) * d, k = rng.range(5, 12);
        stalks.push({ pos: new V(x, field.height(x, z) - 0.3, z), quat: alignUp(new V(rng.gauss() * 0.7, 1, rng.gauss() * 0.7).normalize(), rng.range(0, 6.28)), scale: new V(k * 0.62, k, k * 0.62), color: tone().multiplyScalar(1.15) });
      }
    put(s, twistedStalk(rng), { roughness: 0.7, side: THREE.DoubleSide }, wrapped({ final: translucency('0.5', 'diffuseColor.rgb * vec3(1.3, 0.9, 0.6)', 2) }), stalks);
  },

  /** Clear blades, each cluster from one root. */
  gypsum(s, rocks) {
    const { rng } = s, { field } = s.layout, items: Placement[] = [];
    for (const r of rocks) {
      const n = 6 + (r.variant % 5), honey = rng.next();
      for (let i = 0; i < n; i++) {
        const a = i * 2.4 + r.spin, d = i ? 0.3 + 0.7 * rng.next() : 0, len = r.size * (i ? rng.range(0.3, 0.8) : 1.04), w = r.r * (i ? rng.range(0.8, 1.35) : 1.75);
        const x = r.x + Math.cos(a) * d * r.r * 0.8, z = r.z + Math.sin(a) * d * r.r * 0.8;
        items.push({
          pos: new V(x, field.height(x, z) - 0.5, z), quat: alignUp(new V(Math.cos(a) * d * 0.85, 1, Math.sin(a) * d * 0.85).normalize(), a + rng.range(-0.5, 0.5)),
          scale: new V(w, len, w * rng.range(0.24, 0.4)), color: C(0.95, 0.93 - 0.1 * honey, 0.84 - 0.3 * honey).multiplyScalar(rng.range(0.8, 1)),
        });
      }
    }
    put(s, crystalGeometry(6, 0.17, 0.9), { roughness: 0.05 }, crystal(s, 0.86, 'diffuseColor.rgb'), items, { glass: true });
  },

  /** Threads that climb on one another until they stand. */
  tuft(s, rocks) {
    const { rng } = s;
    for (let k = 0; k < 2; k++) {
      const mine = rocks.filter((_, i) => i % 2 === k);
      if (!mine.length) continue;
      put(s, tuftGeometry(rng), { roughness: 0.25 }, threadHooks(1.3, 0.75), mine.map((r) => ({ pos: new V(r.x, r.y, r.z), quat: alignUp(UP, r.spin), scale: even(r.size), color: C(0.09, 0.3, 0.15).lerp(C(0.3, 0.24, 0.06), rng.next() * 0.6).multiplyScalar(rng.range(0.9, 1.3)) })));
    }
  },

  /** Vases of organic glue and mineral scales. One in three has been drilled. */
  testate(s, rocks) {
    const { rng } = s;
    put(s, vaseGeometry(), { roughness: 0.5, side: THREE.DoubleSide }, wrapped({
      uniforms: { tNoise3: s.noise },
      vertexPars: 'varying vec3 vO; varying float vHole;',
      vertexLocal: 'vO = position;',
      vertexWorld: 'vHole = step(0.62, fract(ibase.x * 3.17 + ibase.z * 1.73));',
      fragmentPars: `varying vec3 vO; varying float vHole; uniform highp sampler3D tNoise3;
        float gRim; vec2 gCell;
        // Scales laid edge to edge: distance to the nearest and to the second nearest centre.
        vec2 scales(vec2 p) {
          vec2 i = floor(p), f = fract(p); vec2 d = vec2(8.0);
          for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
            vec2 g = vec2(float(x), float(y)); vec2 q = mod(i + g, vec2(22.0, 256.0));
            vec2 o = 0.5 + 0.38 * sin(6.2831 * fract(sin(vec2(dot(q, vec2(127.1, 311.7)), dot(q, vec2(269.5, 183.3)))) * 43758.5));
            float e = length(g + o - f);
            if (e < d.x) d = vec2(e, d.x); else if (e < d.y) d.y = e;
          }
          return d;
        }`,
      albedo: `vec2 hp = vec2(atan(vO.z, vO.x) - 0.6, (vO.y - 0.42) * 3.0);
        float hole = length(hp) + 0.03 * sin(atan(hp.y, hp.x) * 5.0);
        if (vHole > 0.5 && hole < 0.3) discard;
        gRim = vHole * smoothstep(0.42, 0.3, hole);
        gCell = scales(vec2((atan(vO.z, vO.x) / 6.2831853 + 0.5) * 22.0, vO.y * 21.0));
        float seam = smoothstep(0.0, 0.16, gCell.y - gCell.x);
        diffuseColor.rgb *= mix(0.4, 0.85 + 0.4 * texture(tNoise3, vO * 0.9).r, seam) * (gl_FrontFacing ? 1.0 : 0.3) * (1.0 + 0.8 * gRim);`,
      surface: 'roughnessFactor = 0.34 + 0.4 * (1.0 - smoothstep(0.0, 0.16, gCell.y - gCell.x));',
      normal: 'normal = normalize(normal + (texture(tNoise3, vec3(floor(vO.xy * 11.0) * 0.17, floor(vO.z * 11.0) * 0.17)).rgb - 0.5) * 0.35);',
      occlusion: 'mix(0.45, 1.0, smoothstep(0.0, 0.2, gCell.y - gCell.x))',
      final: translucency('gl_FrontFacing ? 0.5 : 0.8', 'diffuseColor.rgb * vec3(1.2, 0.95, 0.6)', 1.8),
    }), rocks.map((r) => {
      // Most of them lie on their side, some still stand on their mouth.
      const lying = r.variant % 10 < 7, dir = lying ? new V(Math.cos(r.spin), rng.range(-0.1, 0.32), Math.sin(r.spin)).normalize() : new V(Math.cos(r.spin) * 0.3, r.variant % 2 ? 1 : -1, Math.sin(r.spin) * 0.3).normalize();
      const at = middle(r).addScaledVector(dir, -r.size * 0.42);
      return { pos: at, quat: alignUp(dir, rng.range(0, 6.28)), scale: even(r.size), color: C(0.74, 0.5, 0.24).lerp(C(0.62, 0.6, 0.5), rng.next() * 0.8) };
    }));
  },

  /** Books of sheets thinner than a cell, with the colours of a soap film. */
  mica(s, rocks) {
    const { rng } = s, books: Placement[] = [];
    for (const r of rocks) {
      const dark = r.variant % 4 === 0, tone = () => (dark ? C(0.17, 0.1, 0.045) : C(0.74, 0.7, 0.6)).multiplyScalar(rng.range(0.85, 1.1));
      const lean = new V(Math.cos(r.spin) * rng.range(0.15, 0.55), 1, Math.sin(r.spin) * rng.range(0.15, 0.55)).normalize();
      books.push({ pos: middle(r), quat: alignUp(lean, rng.range(0, 6.28)), scale: new V(r.size * 0.5, r.size * 0.42, r.size * 0.44), color: tone() });
      for (let i = 0; i < 2; i++) {
        const a = rng.range(0, 6.28), k = r.size * rng.range(0.18, 0.3), x = r.x + Math.cos(a) * r.size * 0.5, z = r.z + Math.sin(a) * r.size * 0.5;
        books.push({ pos: new V(x, s.layout.field.height(x, z) + k * 0.25, z), quat: alignUp(new V(rng.gauss() * 0.5, 1, rng.gauss() * 0.5).normalize(), a), scale: new V(k, k * 0.25, k), color: tone() });
      }
    }
    put(s, bookGeometry(rng), { roughness: 0.14 }, wrapped({
      uniforms: { tNoise3: s.noise },
      vertexPars: 'varying vec3 vO, vOn;',
      vertexLocal: 'vO = position; vOn = normal;',
      fragmentPars: `varying vec3 vO, vOn; uniform highp sampler3D tNoise3; float gLine, gStain;
        // Cracks run in three directions, sixty degrees apart, because the atoms lie in hexagons.
        float crack(vec2 p, float a, float n) { float x = dot(p, vec2(cos(a), sin(a))) * n, i = floor(x), f = abs(fract(x) - 0.5), k = fract(sin(i * 91.7 + a * 7.0) * 43758.5), w = fwidth(x); return step(0.72, k) * smoothstep(0.03 + w, 0.03, f) * smoothstep(0.35, 0.6, texture(tNoise3, vec3(p * 0.7, i * 0.17 + a)).r); }`,
      albedo: `float side = 1.0 - abs(normalize(vOn).y);
        vec2 mp = vO.xz; vec3 grit = texture(tNoise3, vec3(mp * 1.1, vO.y * 9.0)).rgb, fine = texture(tNoise3, vec3(mp * 5.0, vO.y * 9.0)).rgb;
        gLine = max(max(crack(mp, 0.3, 9.0), crack(mp, 1.347, 11.0)), crack(mp, 2.394, 8.0));
        gStain = smoothstep(0.54, 0.72, grit.g * 0.75 + fine.g * 0.25);
        diffuseColor.rgb *= mix((0.7 + 0.5 * grit.r) * (0.85 + 0.3 * fine.r) * (1.0 - 0.6 * gLine), 0.45 + 0.75 * fract(sin(floor(vO.y * 150.0) * 12.99) * 43758.5), side);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.62, 0.42, 0.24), gStain * 0.7);`,
      surface: 'roughnessFactor = mix(0.09 + 0.3 * gStain + 0.25 * fine.b * fine.b, 0.5, side);',
      normal: 'normal = normalize(normal + (viewMatrix * vec4((grit - 0.5) * 0.22 + (fine - 0.5) * 0.1, 0.0)).xyz * (1.0 - side));',
      occlusion: '(1.0 - 0.5 * gLine)',
      final: `float face = abs(dot(normal, normalize(vViewPosition)));
        // Light mirrored by the top and by the bottom of a sheet meets again, and some colours cancel.
        vec3 film = 0.5 + 0.5 * cos(6.2831 * (1.6 * face + 0.35 * sin(vO.x * 2.1 + vO.z * 1.3) + vec3(0.0, 0.33, 0.67)));
        outgoingLight += (reflectedLight.indirectSpecular + reflectedLight.directSpecular) * film * 1.5 * (1.0 - side) + film * reflectedLight.indirectDiffuse * 0.16 * (1.0 - side);
        ${translucency('0.45', 'diffuseColor.rgb', 2)}`,
    }), books);
  },

  /** Loose clumps of dead cells and slime. */
  snow(s, rocks) {
    const { rng } = s;
    for (let k = 0; k < 2; k++)
      put(s, flakeGeometry(rng), { roughness: 0.85, vertexColors: true }, wrapped({
        ...rough(s.noise, { scale: 1.4, bump: 0.9, dark: '0.62, 0.6, 0.5', light: '1.2, 1.15, 1.05' }),
        vertexWorld: 'wpos += (wpos - ibase) * 0.02 * sin(uTime * 0.6 + ibase.x + wpos.y * 0.4);',
        final: translucency('0.85', 'diffuseColor.rgb * vec3(1.05, 1.0, 0.85)', 1.6),
      }), rocks.filter((_, i) => i % 2 === k).map((r) => ({ pos: new V(r.x, r.y + r.size * 0.06, r.z), quat: alignUp(new V(rng.gauss() * 0.15, 1, rng.gauss() * 0.15).normalize(), r.spin), scale: new V(r.size * 0.52, r.size * 0.36, r.size * 0.48), color: C(1, 1, 1).multiplyScalar(rng.range(0.85, 1.1)) })));
  },

  /** Hollow coats with spines. Whoever slept in them may still be inside. */
  cyst(s, rocks) {
    const { rng } = s;
    put(s, spinyCyst(), { roughness: 0.28 }, wrapped(join(join(rough(s.noise, { scale: 0.8, bump: 0.25, dark: '0.75, 0.68, 0.6', light: '1.15, 1.1, 1.0' }), glass(s.pipeline)), {
      final: `float face = abs(dot(normal, normalize(vViewPosition))), body = smoothstep(0.8, 0.74, length(vO));
        // The cell inside: a dark ball in the middle of the clear coat.
        float core = body * smoothstep(0.55, 0.85, face);
        vec3 wall = outgoingLight * (0.7 + 0.9 * pow(1.0 - face, 1.5));
        outgoingLight = mix(wall + through(-normal.xy * 0.05, 1.5) * diffuseColor.rgb * 0.95, outgoingLight * vec3(0.5, 0.6, 0.3), core * 0.7);
        ${translucency('0.7', 'diffuseColor.rgb * vec3(1.2, 1.0, 0.6)', 1.6)}`,
    })), rocks.map((r) => ({ pos: middle(r), quat: alignUp(any(rng), rng.range(0, 6)), scale: even(r.r * 1.28), color: C(0.78, 0.52, 0.18).lerp(C(0.5, 0.56, 0.2), rng.next() * 0.7) })), { glass: true });
  },
};

/** Puts everything on the ground that belongs to the landmarks of this map. */
export async function landmarks(y: Yard): Promise<void> {
  const kinds = new Map<string, Rock[]>();
  for (const r of y.layout.rocks) if (MAKERS[r.kind]) kinds.set(r.kind, [...(kinds.get(r.kind) ?? []), r]);
  for (const [kind, rocks] of kinds) {
    MAKERS[kind]!({ ...y, rng: new Rng(rocks[0]!.variant * 31 + rocks.length) }, rocks);
    await breathe();
  }
}

function steppedOctahedron(): THREE.BufferGeometry {
  const src = new THREE.OctahedronGeometry(1, 0).getAttribute('position'), pos: number[] = [];
  const tri = (a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3) => pos.push(...a.toArray(), ...b.toArray(), ...c.toArray());
  for (let f = 0; f < src.count; f += 3) {
    let t = [0, 1, 2].map((i) => new V().fromBufferAttribute(src, f + i));
    const m = t[0]!.clone().add(t[1]!).add(t[2]!).divideScalar(3), n = m.clone().normalize();
    for (const [k, rise] of [[0.8, 0.028], [0.56, 0.026], [0.3, 0.024]] as const) {
      const foot = t.map((v) => v.clone().sub(m).multiplyScalar(k).add(m).addScaledVector(n, t[0]!.clone().sub(m).dot(n)));
      const top = foot.map((v) => v.clone().addScaledVector(n, rise));
      for (let i = 0; i < 3; i++) {
        const j = (i + 1) % 3;
        tri(t[i]!, t[j]!, foot[j]!);
        tri(t[i]!, foot[j]!, foot[i]!);
        tri(foot[i]!, foot[j]!, top[j]!);
        tri(foot[i]!, top[j]!, top[i]!);
      }
      t = top;
    }
    tri(t[0]!, t[1]!, t[2]!);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.computeVertexNormals();
  return g;
}

/** A tube along points, with rounded ends and its length in `aH`. */
function strand(pts: THREE.Vector3[], radius: number, seg: number, sides: number, scale = 1): THREE.BufferGeometry {
  const curve = new THREE.CatmullRomCurve3(pts), length = curve.getLength();
  const g = new THREE.TubeGeometry(curve, seg, radius, sides, false), pos = g.getAttribute('position'), h = new Float32Array(pos.count);
  const c = new V(), v = new V();
  for (let i = 0; i <= seg; i++) {
    const t = i / seg, end = Math.min(t, 1 - t) * length, k = end < radius ? Math.sqrt(Math.max(0.02, 1 - (1 - end / radius) ** 2)) : 1;
    curve.getPointAt(t, c);
    for (let j = 0; j <= sides; j++) {
      const o = i * (sides + 1) + j;
      v.fromBufferAttribute(pos, o).sub(c).multiplyScalar(k).add(c);
      pos.setXYZ(o, v.x, v.y, v.z);
      h[o] = t * length * scale;
    }
  }
  g.setAttribute('aH', new THREE.BufferAttribute(h, 1));
  return g;
}

/** A thread that lies over a ball. */
function overBall(rng: Rng, R: number, radius: number): THREE.BufferGeometry {
  const axis = any(rng);
  axis.y *= 0.35;
  axis.normalize();
  const side = new V(rng.gauss(), rng.gauss(), rng.gauss()).cross(axis).normalize(), third = new V().crossVectors(axis, side), pts: THREE.Vector3[] = [];
  const from = rng.range(0, 6.28), long = rng.range(1.6, 3.4), w1 = rng.range(0, 6), tilt = rng.range(-0.35, 0.35);
  for (let i = 0; i <= 12; i++) {
    const a = from + (long * i) / 12, off = tilt + 0.12 * Math.sin(i * 0.9 + w1);
    // It lets go of the ball at both ends.
    const lift = 1 + 0.1 * cl(Math.abs(i - 6) - 4, 0, 2);
    pts.push(new V().addScaledVector(side, Math.cos(a)).addScaledVector(third, Math.sin(a)).addScaledVector(axis, off).normalize().multiplyScalar(R * lift));
  }
  return strand(pts, radius, 60, 6);
}

function tuftGeometry(rng: Rng): THREE.BufferGeometry {
  const geos: THREE.BufferGeometry[] = [];
  for (let i = 0; i < 42; i++) {
    const a = i * 2.4, base = 0.3 * Math.sqrt((i + 0.5) / 42), h = rng.range(0.55, 1) * (1.05 - base * 0.9), turn = rng.range(0.7, 2.1), fan = rng.range(0, 0.09), pts: THREE.Vector3[] = [];
    for (let k = 0; k <= 9; k++) {
      const t = k / 9, r = base * (1 - t) ** 1.25 + 0.012 + fan * Math.max(0, t - 0.75) * 4, b = a + turn * t + 0.35 * Math.sin(t * 5 + i);
      pts.push(new V(Math.cos(b) * r + rng.gauss() * 0.006, t * h - 0.03, Math.sin(b) * r + rng.gauss() * 0.006));
    }
    geos.push(strand(pts, rng.range(0.009, 0.0145), 46, 6, 31));
  }
  const g = mergeGeometries(geos);
  for (const x of geos) x.dispose();
  return g;
}

/** Outside, lip and inside of a vase, one unit tall. */
function vaseGeometry(): THREE.BufferGeometry {
  const out = [[0.001, 0], [0.1, 0.008], [0.2, 0.05], [0.275, 0.14], [0.315, 0.27], [0.32, 0.4], [0.29, 0.54], [0.235, 0.67], [0.18, 0.78], [0.15, 0.86], [0.148, 0.92], [0.17, 0.975], [0.192, 0.995]];
  const inner = [...out].reverse().map(([r, y]) => [Math.max(0.001, r! - 0.024), y! < 0.05 ? y! + 0.026 : y!]);
  const curve = new THREE.CatmullRomCurve3([...out, [0.186, 1.006], ...inner].map(([r, y]) => new V(r, y, 0)), false, 'catmullrom', 0.35);
  const g = new THREE.LatheGeometry(curve.getPoints(110).map((p) => new THREE.Vector2(Math.max(0, p.x), p.y)), 72);
  return g;
}

/** A book of mica: ragged six-sided sheets, not quite on top of one another. */
function bookGeometry(rng: Rng): THREE.BufferGeometry {
  const pos: number[] = [], sheets = 13;
  const shape = Array.from({ length: 36 }, (_, i) => {
    const a = (i / 36) * 6.2832, six = 0.87 / Math.cos(((a + 0.52) % 1.0472) - 0.5236);
    return six * (1 + 0.05 * Math.sin(a * 2 + 1) + 0.035 * rng.gauss());
  });
  let ox = 0, oz = 0;
  const books: number[][] = [];
  for (let k = 0; k < sheets; k++) {
    const pos: number[] = [];
    const y0 = -0.11 + (0.22 * k) / sheets, y1 = y0 + 0.22 / sheets * rng.range(0.7, 0.97), size = 1 - 0.13 * Math.abs(rng.gauss()) * (k / sheets) - 0.05 * rng.next();
    ox += rng.gauss() * 0.012;
    oz += rng.gauss() * 0.012;
    // Now and then a corner has broken off.
    const chip = rng.next() < 0.4 ? rng.int(36) : -99;
    const at = shape.map((r, i) => {
      const a = (i / 36) * 6.2832, d = Math.min(Math.abs(i - chip), 36 - Math.abs(i - chip)), q = r * size * (d < 5 ? 0.72 + 0.055 * d : 1);
      return [Math.cos(a) * q + ox, Math.sin(a) * q + oz] as const;
    });
    // Of a sheet that lies under another only the rim can be seen.
    const inner = (x: number, z: number) => [ox + (x - ox) * 0.6, oz + (z - oz) * 0.6] as const;
    for (let i = 0; i < 36; i++) {
      const [ax, az] = at[i]!, [bx, bz] = at[(i + 1) % 36]!, [cx, cz] = inner(ax, az), [dx, dz] = inner(bx, bz);
      if (k === sheets - 1) pos.push(ox, y1, oz, bx, y1, bz, ax, y1, az);
      else pos.push(cx, y1, cz, dx, y1, dz, ax, y1, az, dx, y1, dz, bx, y1, bz, ax, y1, az);
      if (!k) pos.push(ox, y0, oz, ax, y0, az, bx, y0, bz);
      else pos.push(cx, y0, cz, ax, y0, az, dx, y0, dz, dx, y0, dz, ax, y0, az, bx, y0, bz);
      pos.push(ax, y0, az, ax, y1, az, bx, y1, bz, ax, y0, az, bx, y1, bz, bx, y0, bz);
    }
    books.push(pos);
  }
  // From the top down: what is covered is then never painted.
  for (const b of books.reverse()) pos.push(...b);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.computeVertexNormals();
  return g;
}

/** Marine snow: clumps on clumps, with a few threads that hold them together. */
function flakeGeometry(rng: Rng): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [], tint = [C(0.6, 0.53, 0.39), C(0.46, 0.36, 0.22), C(0.33, 0.38, 0.15), C(0.74, 0.71, 0.6)];
  const color = (g: THREE.BufferGeometry, c: THREE.Color) => {
    const n = g.getAttribute('position').count, a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) c.toArray(a, i * 3);
    g.setAttribute('color', new THREE.BufferAttribute(a, 3));
    return g;
  };
  const heads = Array.from({ length: 16 }, () => any(rng).multiplyScalar(0.72 * Math.cbrt(rng.next())));
  for (let i = 0; i < 620; i++) {
    const h = heads[i % heads.length]!, p = h.clone().addScaledVector(any(rng), 0.34 * rng.next() ** 0.7), k = 0.014 + 0.062 * rng.next() ** 3;
    const g = bare(new THREE.IcosahedronGeometry(1, k > 0.04 ? 2 : 1));
    const pos = g.getAttribute('position'), v = new V(), s1 = rng.range(0, 9);
    for (let j = 0; j < pos.count; j++) {
      v.fromBufferAttribute(pos, j);
      v.multiplyScalar(1 + 0.16 * Math.sin(v.x * 4 + s1) * Math.sin(v.y * 5 + s1 * 2) + 0.12 * Math.sin(v.z * 7 + s1));
      pos.setXYZ(j, v.x, v.y, v.z);
    }
    g.applyMatrix4(new THREE.Matrix4().compose(p, alignUp(any(rng), 0), new V(k * rng.range(0.8, 1.7), k * rng.range(0.6, 1), k)));
    parts.push(color(g, tint[Math.floor(rng.next() ** 1.4 * 4)]!.clone().multiplyScalar(rng.range(0.75, 1.15))));
  }
  for (let i = 0; i < 90; i++) {
    const a = heads[rng.int(heads.length)]!.clone().addScaledVector(any(rng), 0.2), b = heads[rng.int(heads.length)]!.clone().addScaledVector(any(rng), rng.range(0.2, 0.7));
    const mid = a.clone().lerp(b, 0.5).addScaledVector(any(rng), 0.2);
    parts.push(color(bare(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([a, mid, b]), 12, rng.range(0.0025, 0.007), 4)), C(0.8, 0.78, 0.66)));
  }
  const all = mergeGeometries(parts);
  for (const p of parts) p.dispose();
  // Little light gets into the middle of a clump.
  const at = all.getAttribute('position'), tone = all.getAttribute('color');
  for (let i = 0; i < at.count; i++) {
    const k = 0.22 + 0.78 * Math.min(1, Math.max(0, (Math.hypot(at.getX(i), at.getY(i), at.getZ(i)) - 0.25) / 0.7)) ** 1.3;
    tone.setXYZ(i, tone.getX(i) * k, tone.getY(i) * k, tone.getZ(i) * k);
  }
  const g = mergeVertices(all, 1e-4);
  all.dispose();
  g.computeVertexNormals();
  return g;
}

/** A ball with hollow spines that widen towards the root. */
function spinyCyst(): THREE.BufferGeometry {
  const parts = [bare(new THREE.IcosahedronGeometry(0.74, 9))], n = 46, q = new THREE.Quaternion();
  const profile = [[0.115, -0.04], [0.075, 0.03], [0.046, 0.1], [0.032, 0.2], [0.022, 0.3], [0.012, 0.37], [0.0005, 0.39]].map(([r, y]) => new THREE.Vector2(r, y));
  for (let i = 0; i < n; i++) {
    const y = 1 - (2 * (i + 0.5)) / n, r = Math.sqrt(1 - y * y), a = i * 2.39996, d = new V(Math.cos(a) * r, y, Math.sin(a) * r);
    parts.push(bare(new THREE.LatheGeometry(profile, 9)).applyMatrix4(new THREE.Matrix4().compose(d.clone().multiplyScalar(0.72), q.setFromUnitVectors(UP, d), new V(1, 0.85 + 0.3 * ((i * 0.37) % 1), 1))));
  }
  const g = mergeGeometries(parts);
  for (const p of parts) p.dispose();
  return g;
}

/** Two ribbons of rust wound around each other. */
function twistedStalk(rng: Rng): THREE.BufferGeometry {
  const pos: number[] = [], n = 60, bx = rng.range(-0.1, 0.1), bz = rng.range(-0.1, 0.1);
  const at = (t: number, s: number, w: number) => {
    const a = t * 19 + s * Math.PI, r = 0.05 * (1 - 0.45 * t), cx = bx * Math.sin(t * 3.1), cz = bz * Math.sin(t * 2.6 + 1);
    return [cx + Math.cos(a) * r + -Math.sin(a) * w, t, cz + Math.sin(a) * r + Math.cos(a) * w] as const;
  };
  for (const s of [0, 1])
    for (let i = 0; i < n; i++) {
      const w = 0.045 * (1 - 0.5 * (i / n)), t0 = i / n, t1 = (i + 1) / n;
      const [a, b, c, d] = [at(t0, s, -w), at(t0, s, w), at(t1, s, -w), at(t1, s, w)];
      pos.push(...a, ...b, ...c, ...b, ...d, ...c);
    }
  const raw = new THREE.BufferGeometry();
  raw.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  const g = mergeVertices(raw, 1e-5);
  g.computeVertexNormals();
  return g;
}
