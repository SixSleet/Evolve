import * as THREE from 'three';
import { restPose, type CreatureModel, type Pose } from '../bio/creature';
import { Flock, Sight, softAt } from '../bio/flock';
import { crinoid, domeCoral, hornCorals, seaweed, sponge } from '../bio/soft';
import { Rng } from '../core/rng';
import { scan } from '../gfx/assets';
import { globals } from '../gfx/globals';
import type { LitHooks } from '../gfx/lit';
import { mergeHooks } from '../gfx/lit';
import { defaultLook, LAYER, type Pipeline } from '../gfx/pipeline';
import { underwater, WaterWorld, type WaterSpec } from '../gfx/water';
import { deadWater, type Clock } from '../sim/conditions';
import { wrap, type Layout } from '../sim/layout';
import type { StageId } from '../sim/stages';
import type { World } from '../sim/world';
import { Dust } from './dust';
import type { Environment } from './environment';
import { alignUp } from './scatter';
import { Stones, type Prop, type StoneOptions } from './stones';
import { Terrain } from './terrain';

type Sea = Extract<StageId, 'seafloor' | 'cambrian' | 'reef'>;
const C = (r: number, g: number, b: number) => new THREE.Color(r, g, b);
const smooth = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };

interface Ground {
  scan: string;
  repeat: number;
  tint: THREE.Color;
  desaturate: number;
  relief: number;
  roughness: [number, number];
  /** What shows through where `mask` (GLSL, 0..1) says so. */
  under: { scan: string; repeat: number; tint: THREE.Color; relief: number; mask: string };
}

interface Preset {
  water: Omit<WaterSpec, 'sun' | 'surfaceY'>;
  /** Highest position of the sun, as a fraction of straight up. */
  noon: number;
  ground: Ground;
  ambient: number;
  bounce: THREE.Color;
  exposure: number;
  dust: { count: number; brightness: number; size: [number, number]; a: THREE.Color; b: THREE.Color };
  aperture: number;
}

const PRESET: Record<Sea, Preset> = {
  // Two millimetres to the unit: warm, still, slightly green water a hand's breadth deep over living mat.
  seafloor: {
    water: {
      sunColor: C(1, 0.94, 0.82).multiplyScalar(5.4), deep: C(0.016, 0.085, 0.082), up: C(0.1, 0.38, 0.35), extinction: [0.024, 0.0125, 0.0145], scatter: [0.011, 0.0155, 0.014], kd: [0.004, 0.0012, 0.0015],
      causticScale: 58, causticGain: 0.62, shaftGain: 0.7, shaftRange: 80, waveTile: 120, steep: 0.05, skyTop: C(0.42, 0.62, 0.92), skyLow: C(0.95, 0.9, 0.82),
    },
    noon: 0.86,
    ground: {
      scan: 'brown_mud_03', repeat: 23, tint: C(0.98, 0.94, 0.56), desaturate: 0.45, relief: 1.1, roughness: [0.34, 0.75],
      under: { scan: 'aerial_beach_01', repeat: 15, tint: C(1.5, 1.26, 0.92), relief: 0.9, mask: '1.0 - texture2D(tMat, vWPos.xz / uTile).r' },
    },
    ambient: 1.6, bounce: C(0.1, 0.1, 0.06), exposure: 1.28,
    dust: { count: 800, brightness: 0.8, size: [0.008, 0.07], a: C(0.9, 1, 0.85), b: C(1, 0.9, 0.7) }, aperture: 0.007,
  },
  // One centimetre to the unit: the muddy shelf below the waves.
  cambrian: {
    water: {
      sunColor: C(0.92, 0.98, 0.95).multiplyScalar(4.7), deep: C(0.006, 0.066, 0.108), up: C(0.045, 0.32, 0.42), extinction: [0.036, 0.0152, 0.0135], scatter: [0.0105, 0.0165, 0.018], kd: [0.012, 0.003, 0.0024],
      causticScale: 30, causticGain: 0.5, shaftGain: 0.85, shaftRange: 78, waveTile: 84, steep: 0.05, skyTop: C(0.35, 0.6, 1.0), skyLow: C(0.8, 0.95, 1.08),
    },
    noon: 0.8,
    ground: {
      scan: 'damp_beach_sand', repeat: 34, tint: C(1.75, 1.72, 1.5), desaturate: 0.35, relief: 1.5, roughness: [0.55, 1],
      under: { scan: 'coral_mud_01', repeat: 24, tint: C(0.62, 0.6, 0.5), relief: 1.1, mask: 'smoothstep(0.5, 0.74, vnoise(vWPos.xz * 0.055 + 3.7) * 0.7 + vnoise(vWPos.xz * 0.19) * 0.3)' },
    },
    ambient: 1.65, bounce: C(0.12, 0.13, 0.11), exposure: 1.32,
    dust: { count: 1000, brightness: 0.9, size: [0.006, 0.055], a: C(0.8, 1, 1), b: C(1, 0.95, 0.8) }, aperture: 0.005,
  },
  // Ten centimetres to the unit: a clear tropical reef.
  reef: {
    water: {
      sunColor: C(1, 0.95, 0.85).multiplyScalar(5.2), deep: C(0.006, 0.085, 0.15), up: C(0.05, 0.4, 0.56), extinction: [0.05, 0.0165, 0.0135], scatter: [0.012, 0.018, 0.0205], kd: [0.011, 0.003, 0.0022],
      causticScale: 21, causticGain: 0.85, shaftGain: 1, shaftRange: 75, waveTile: 70, steep: 0.055, skyTop: C(0.35, 0.62, 1.05), skyLow: C(0.8, 0.95, 1.1),
    },
    noon: 0.88,
    ground: {
      scan: 'aerial_beach_01', repeat: 30, tint: C(1.55, 1.42, 1.2), desaturate: 0.25, relief: 1, roughness: [0.55, 1],
      // Broken coral gathers on and around the mounds.
      under: { scan: 'coral_mud_01', repeat: 17, tint: C(0.72, 0.66, 0.52), relief: 1.25, mask: 'smoothstep(2.0, 7.5, vWPos.y + 7.0 * (vnoise(vWPos.xz * 0.12) - 0.5) + 4.0 * (vnoise(vWPos.xz * 0.47) - 0.5))' },
    },
    ambient: 1.7, bounce: C(0.12, 0.13, 0.1), exposure: 1.25,
    dust: { count: 900, brightness: 0.9, size: [0.006, 0.05], a: C(0.8, 1, 1), b: C(1, 0.95, 0.8) }, aperture: 0.004,
  },
};

/** A second ground scan that shows where the mask says so, meeting the first along the relief of both. */
async function layered(g: Ground['under'], light: LitHooks, mat: THREE.Texture, living: boolean): Promise<LitHooks> {
  const s = await scan(g.scan);
  return mergeHooks(light, {
    uniforms: {
      tUnderC: { value: s.color }, tUnderN: { value: s.detail }, uUnder: { value: new THREE.Vector2(1 / g.repeat, g.relief) }, uUnderTint: { value: g.tint }, tMat: { value: mat },
    },
    fragmentPars: 'uniform sampler2D tUnderC, tUnderN, tMat; uniform vec2 uUnder; uniform vec3 uUnderTint;',
    albedo: /* glsl */ `
      {
        float bare = ${g.mask};
        vec4 uc = texture2D(tUnderC, vWPos.xz * uUnder.x), ud = texture2D(tUnderN, vWPos.xz * uUnder.x);
        ${living ? `
        // Skin of the mat: green on top, a rim of purple bacteria where it is torn, black sulfide below.
        float grit = vnoise(vWPos.xz * 1.9) * 0.6 + vnoise(vWPos.xz * 5.3) * 0.4;
        float edge = bare + (grit - 0.5) * 0.42 + (uc.a - gCol.a) * 0.25;
        float k = smoothstep(0.56, 0.7, edge);
        float rim = smoothstep(0.4, 0.56, edge) * (1.0 - k);
        float age = vnoise(vWPos.xz * 0.043 + 9.0);
        diffuseColor.rgb *= mix(vec3(0.66, 1.0, 0.42), vec3(1.25, 0.82, 0.62), smoothstep(0.3, 0.75, age));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.13, 0.035, 0.055), rim * 0.75);` : `
        float k = smoothstep(0.32, 0.62, bare + (uc.a - gCol.a) * 0.5);`}
        vec3 un = normalize(baseN + vec3(ud.x * 2.0 - 1.0, 0.0, ud.y * 2.0 - 1.0) * uUnder.y);
        diffuseColor.rgb = mix(diffuseColor.rgb, uc.rgb * uc.rgb * uUnderTint, k);
        gN = normalize(mix(gN, un, k));
        gDet = mix(gDet, ud, k);
      }`,
  });
}

interface Growth {
  flock: Flock;
  poses: Pose[];
  home: THREE.Vector3[];
}

export interface Marine extends Environment {
  readonly light: LitHooks;
  readonly sight: Sight;
  /** Shows how much of the mat is left. */
  graze(w: World): void;
}

/** Sea floor of the three marine stages: water, sky, ground, everything that grows and lies on it. */
export async function createMarine(pipeline: Pipeline, scene: THREE.Scene, stage: Sea, layout: Layout, ceiling: number): Promise<Marine> {
  const p = PRESET[stage];
  const { field } = layout;
  const tile = field.size;
  globals.uTile.value = tile;
  const rng = new Rng(77);
  const spec: WaterSpec = { ...p.water, sunColor: p.water.sunColor.clone(), deep: p.water.deep.clone(), up: p.water.up.clone(), skyTop: p.water.skyTop.clone(), skyLow: p.water.skyLow.clone(), sun: [0.4, 0.85, -0.36], surfaceY: ceiling + 0.4 };
  const water = new WaterWorld(pipeline, spec);
  const uw = underwater(water);
  scene.environment = water.environment(p.bounce);
  scene.environmentIntensity = p.ambient;

  const sun = new THREE.DirectionalLight(0xffffff, 1);
  sun.castShadow = true;
  sun.shadow.mapSize.setScalar(pipeline.quality.shadowSize);
  const box = 32;
  Object.assign(sun.shadow.camera, { left: -box, right: box, top: box, bottom: -box, near: 1, far: 260 });
  sun.shadow.bias = -0.0009;
  sun.shadow.normalBias = 0.05;
  sun.layers.enableAll();
  scene.add(sun, sun.target);

  const matTex = new THREE.DataTexture(new Uint8Array(64 * 64).fill(255), 64, 64, THREE.RedFormat);
  matTex.wrapS = matTex.wrapT = THREE.RepeatWrapping;
  matTex.magFilter = matTex.minFilter = THREE.LinearFilter;
  matTex.needsUpdate = true;
  const [top, hooks] = await Promise.all([scan(p.ground.scan), layered(p.ground.under, uw, matTex, stage === 'seafloor')]);
  const terrain = new Terrain({ field, color: top.color, detail: top.detail, repeat: p.ground.repeat, tint: p.ground.tint, desaturate: p.ground.desaturate, relief: p.ground.relief, roughness: p.ground.roughness, far: 190, close: 0.85, hooks });
  terrain.mesh.layers.set(LAYER.opaque);
  water.surface.layers.set(LAYER.opaque);
  scene.add(terrain.mesh, water.surface);

  const sight = new Sight();
  sight.range = Math.min(tile / 2, 3.6 / Math.min(...p.water.extinction));

  // --- what lies on the ground ---
  const n = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  const stand = (x: number, z: number, lean: number, spin: number) => {
    field.normal(x, z, n);
    return alignUp(n.clone().lerp(up, 1 - lean).normalize(), spin);
  };
  const stones: { s: Stones; items: Prop[] }[] = [];
  const stone = async (name: string, capacity: number, o: StoneOptions, fill: (s: Stones) => Prop[]) => {
    const s = await Stones.create(scene, name, uw, capacity, o);
    stones.push({ s, items: fill(s) });
  };
  const rocks = layout.rocks.filter((r) => r.kind === 'rock');
  const jobs: Promise<void>[] = [];
  if (rocks.length)
    jobs.push(stone('rock_moss_set_01', 16, { tint: stage === 'reef' ? C(3.1, 2.8, 2.4) : C(2.6, 2.6, 2.5), desaturate: 0.5, relief: 1.1 }, (s) => rocks.map((r) => {
      const part = r.variant % s.sizes.length, [a, h, b] = s.sizes[part]!;
      const k = (r.size * 0.98) / Math.max(a, b);
      return { pos: new THREE.Vector3(r.x, r.y, r.z), quat: stand(r.x, r.z, 0.3, r.spin), scale: new THREE.Vector3(k, (r.size * 0.62) / h, k), size: r.size, part, tint: new THREE.Color().setScalar(0.8 + 0.4 * rng.next()) };
    })));
  // Pebbles and shell hash.
  const loose = stage === 'seafloor' ? 90 : stage === 'cambrian' ? 230 : 330;
  jobs.push(stone('namaqualand_stones_01', 90, { tint: stage === 'reef' ? C(1.5, 1.4, 1.25) : C(1.15, 1.12, 1.0), desaturate: 0.35, cast: false, nearLod: 0 }, (s) => Array.from({ length: loose }, () => {
    const x = rng.range(-tile / 2, tile / 2), z = rng.range(-tile / 2, tile / 2);
    const part = rng.int(s.sizes.length), size = 0.35 + 1.5 * rng.next() ** 3;
    const k = size / Math.max(...s.sizes[part]!);
    return { pos: new THREE.Vector3(x, field.height(x, z) - size * 0.12, z), quat: stand(x, z, 1, rng.range(0, 6.28)), scale: new THREE.Vector3(k, k, k), size, part, tint: new THREE.Color().setScalar(0.6 + 0.6 * rng.next()) };
  })));
  await Promise.all(jobs);

  // --- what grows ---
  const growths: Growth[] = [];
  const grow = (make: () => CreatureModel, places: { x: number; y: number; z: number; size: number; spin: number }[], texture = 512, lean = 0.4) => {
    if (!places.length) return;
    const flock = new Flock(pipeline, scene, softAt(make), places.length, { ...uw, cut: true }, texture);
    const poses = places.map((q) => {
      const pose = restPose();
      pose.amp = 0;
      pose.size = q.size;
      pose.quat.copy(stand(q.x, q.z, lean, q.spin));
      pose.tint.setRGB(0.82 + 0.36 * rng.next(), 0.84 + 0.32 * rng.next(), 0.82 + 0.36 * rng.next());
      return pose;
    });
    growths.push({ flock, poses, home: places.map((q) => new THREE.Vector3(q.x, q.y, q.z)) });
  };
  const planted = (kind: string, of: number, k: number) => layout.rocks.filter((r) => r.kind === kind && r.variant % of === k);
  /** Loose growth in clumps, clear of the start. */
  const strewn = (count: number, size: [number, number], clump: number, min = -1e9) => {
    const out: { x: number; y: number; z: number; size: number; spin: number }[] = [];
    let cx = 0, cz = 0;
    for (let i = 0; i < count; i++) {
      if (i % 7 === 0) for (let t = 0; t < 30; t++) {
        cx = rng.range(-tile / 2, tile / 2);
        cz = rng.range(-tile / 2, tile / 2);
        if (field.height(cx, cz) > min) break;
      }
      const x = cx + rng.gauss() * clump, z = cz + rng.gauss() * clump;
      if (layout.rocks.some((r) => r.r > 0 && Math.hypot(wrap(x - r.x, tile), wrap(z - r.z, tile)) < r.r * 0.9)) continue;
      out.push({ x, y: field.height(x, z) - 0.02, z, size: size[0] + (size[1] - size[0]) * rng.next() ** 1.7, spin: rng.range(0, 6.28) });
    }
    return out;
  };
  if (stage === 'seafloor') {
    // Funisia: thickets of upright ropes, 30 cm tall in life, here still young.
    grow(() => seaweed(21, { blades: 13, width: 0.022, tint: [0.42, 0.3, 0.2] }), strewn(46, [6, 15], 9), 256);
    grow(() => seaweed(22, { blades: 26, width: 0.012, fork: true, tint: [0.16, 0.22, 0.07] }), strewn(40, [2.4, 6], 7), 256);
  } else if (stage === 'cambrian') {
    grow(() => sponge(31, { tubes: 6, slim: 1.35, tint: [0.62, 0.4, 0.13] }), planted('sponge', 3, 0));
    grow(() => sponge(32, { tubes: 2, slim: 1.1, tint: [0.5, 0.42, 0.3] }), planted('sponge', 3, 1));
    grow(() => sponge(34, { tubes: 9, slim: 2.3, tint: [0.5, 0.2, 0.12] }), planted('sponge', 3, 2));
    grow(() => seaweed(35, { blades: 30, width: 0.014, fork: true, tint: [0.3, 0.09, 0.08] }), planted('tube', 2, 0), 256);
    grow(() => seaweed(36, { blades: 15, width: 0.045, tint: [0.18, 0.24, 0.07] }), planted('tube', 2, 1), 256);
    grow(() => seaweed(37, { blades: 22, width: 0.018, fork: true, tint: [0.2, 0.2, 0.06] }), strewn(80, [1.2, 3.4], 6), 256);
  } else {
    grow(() => domeCoral(41, true), planted('dome', 2, 0));
    grow(() => domeCoral(42, true), planted('dome', 2, 1));
    grow(() => domeCoral(43, false), planted('stromatoporoid', 2, 0));
    grow(() => domeCoral(44, false), planted('stromatoporoid', 2, 1));
    grow(() => hornCorals(45), planted('horn', 2, 0));
    grow(() => hornCorals(46), planted('horn', 2, 1));
    grow(() => crinoid(47, 16), planted('crinoid', 3, 0), 256);
    grow(() => crinoid(48, 12), planted('crinoid', 3, 1), 256);
    grow(() => crinoid(50, 20), planted('crinoid', 3, 2), 256);
    grow(() => sponge(51, { tubes: 5, tint: [0.6, 0.24, 0.1] }), planted('sponge', 2, 0));
    grow(() => sponge(52, { tubes: 3, slim: 0.8, tint: [0.42, 0.3, 0.42] }), planted('sponge', 2, 1));
    grow(() => seaweed(53, { blades: 24, width: 0.02, fork: true, tint: [0.28, 0.09, 0.1] }), strewn(110, [1, 3], 5, 2), 256);
    grow(() => seaweed(54, { blades: 18, width: 0.05, tint: [0.13, 0.2, 0.05] }), strewn(90, [1.2, 4], 6, 0), 256);
    grow(() => domeCoral(55, true), strewn(70, [0.7, 2.6], 5, 2), 256);
  }

  const dust = new Dust(pipeline, {
    count: p.dust.count, range: 30, size: p.dust.size, colorA: p.dust.a, colorB: p.dust.b, drift: new THREE.Vector3(0.25, -0.05, 0.1), swirl: 0.8, brightness: p.dust.brightness,
    sun: water.uniforms.uSunDir.value, haze: 0.03,
  });
  scene.add(dust.mesh);

  const look = defaultLook();
  look.aperture = p.aperture;
  look.maxBlur = 0.012;
  look.aberration = 0.0003;
  look.power.setScalar(1.36);
  look.saturation = 1.3;

  // --- time of day ---
  const base = p.water;
  const dusk = C(1, 0.52, 0.26), moon = C(0.5, 0.68, 1), warm = new THREE.Color();
  const clock = (c: Clock) => {
    const day = smooth(-0.04, 0.34, c.sun), glow = smooth(-0.14, 0.5, c.sun);
    // The sun runs from east to west; after it has set, the moon takes over from the other side.
    const night = c.sun < -0.03;
    const a = (c.day - 0.25) * Math.PI * 2;
    const h = night ? 0.62 : Math.max(0.05, c.sun) * p.noon;
    const side = Math.sqrt(1 - h * h);
    spec.sun = night ? [-0.6 * side, h, 0.8 * side] : [Math.cos(a) * side * 0.85, h, (-0.35 - 0.4 * (1 - Math.abs(Math.cos(a)))) * side];
    warm.setRGB(1, 1, 1).lerp(dusk, (1 - smooth(0.08, 0.62, c.sun)) * 0.8);
    if (night) spec.sunColor.copy(base.sunColor).multiply(moon).multiplyScalar(0.05 * smooth(-0.03, -0.3, c.sun));
    else spec.sunColor.copy(base.sunColor).multiply(warm).multiplyScalar(day);
    const amb = 0.05 + 0.95 * glow;
    spec.deep.copy(base.deep).multiplyScalar(amb);
    spec.up.copy(base.up).multiplyScalar(amb);
    if (!night) spec.up.multiply(warm.lerp(C(1, 1, 1), 0.45));
    spec.skyTop.copy(base.skyTop).multiplyScalar(0.02 + 0.98 * glow);
    spec.skyLow.copy(base.skyLow).multiplyScalar(0.02 + 0.98 * glow);
    if (!night) spec.skyLow.multiply(warm);
    water.apply();
    sun.color.copy(spec.sunColor);
    scene.environmentIntensity = p.ambient * amb;
    // Eyes adapt, though never all the way.
    look.exposure = p.exposure * (1 + 2.5 * (1 - glow) ** 2);
    if (stage === 'reef') {
      const { line, pulse } = deadWater(c.t, c.age);
      water.murk.value.set(line - 1, 2.6, 0.16, smooth(0, 0.12, pulse));
      water.murkColor.value.setRGB(0.036, 0.047, 0.026).multiplyScalar(0.35 + 0.65 * amb);
    }
  };
  clock({ t: 0, day: 0.5, sun: 1, age: 0 });

  let seen = -99;
  return {
    light: uw,
    sight,
    look,
    background: water.background,
    medium: water.medium,
    shafts: water.shafts,
    clock,
    graze(w) {
      if (w.matVersion - seen < 6 && w.matVersion >= seen) return;
      seen = w.matVersion;
      const d = matTex.image.data as Uint8Array;
      for (let i = 0; i < d.length; i++) d[i] = Math.round(w.mat[i]! * 255);
      matTex.needsUpdate = true;
    },
    update(camera, target, time, focus) {
      globals.uTime.value = time;
      globals.uEye.value.copy(camera.position);
      water.update(camera);
      sun.target.position.copy(target);
      sun.position.copy(target).addScaledVector(water.uniforms.uSunDir.value, 110);
      sun.target.updateMatrixWorld();
      sun.updateMatrixWorld();
      sight.look(camera, pipeline.height);
      for (const { s, items } of stones) s.draw(items, sight, tile);
      for (const g of growths) {
        g.flock.begin();
        g.poses.forEach((pose, i) => {
          const q = g.home[i]!;
          pose.pos.set(sight.eye.x + wrap(q.x - sight.eye.x, tile), q.y, sight.eye.z + wrap(q.z - sight.eye.z, tile));
          g.flock.add(pose, sight);
        });
        g.flock.end();
      }
      dust.update(camera, focus, look);
    },
    dispose() {
      water.dispose();
      terrain.dispose();
      dust.dispose();
      matTex.dispose();
      sun.dispose();
      for (const { s } of stones) s.dispose();
      for (const g of growths) g.flock.dispose();
    },
  };
}
