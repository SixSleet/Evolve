import * as THREE from 'three';
import type { Sight } from '../bio/flock';
import { arthropodAt, fishAt } from '../bio/flock';
import { archaeocyath, funisia, helmet, orthocone, stromatolite } from '../bio/relics';
import { crinoid, dickinsonia, domeCoral, frond, hornCorals, seaweed, sponge } from '../bio/soft';
import { anomalocaris, trilobite } from '../bio/species-arthropod';
import { dunkleosteus } from '../bio/species-fish';
import { Rng } from '../core/rng';
import { scan } from '../gfx/assets';
import { scanMesh } from '../gfx/meshes';
import { globals } from '../gfx/globals';
import type { LitHooks } from '../gfx/lit';
import { mergeHooks } from '../gfx/lit';
import { defaultLook, LAYER, type Pipeline } from '../gfx/pipeline';
import { underwater, WaterWorld, type WaterSpec } from '../gfx/water';
import { deadWater, type Clock } from '../sim/conditions';
import type { Layout } from '../sim/layout';
import type { StageId } from '../sim/stages';
import { Dust } from './dust';
import type { Environment } from './environment';
import { daytime } from './daytime';
import { Scenery } from './scenery';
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
export async function layered(g: Ground['under'], light: LitHooks, mat: THREE.Texture, living: boolean): Promise<LitHooks> {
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

/** Where something flat has lain on the mat and digested it: the shape of its body, ribs and all. */
function prints(marks: Layout['rocks']): LitHooks {
  return {
    uniforms: { uPrint: { value: marks.map((r) => new THREE.Vector4(r.x, r.z, r.spin, r.size)) } },
    fragmentPars: `uniform vec4 uPrint[${marks.length}];`,
    albedo: /* glsl */ `
      for (int i = 0; i < ${marks.length}; i++) {
        vec2 d = vWPos.xz - uPrint[i].xy;
        d -= uTile * floor(d / uTile + 0.5);
        float L = uPrint[i].w;
        if (dot(d, d) > L * L * 0.4) continue;
        float c = cos(uPrint[i].z), s = sin(uPrint[i].z);
        vec2 q = vec2(c * d.x - s * d.y, s * d.x + c * d.y) / L;
        q += 0.012 * (vec2(vnoise(vWPos.xz * 1.7), vnoise(vWPos.zx * 1.9)) - 0.5);
        float half_ = 0.4 * sqrt(max(0.0, 1.0 - pow(abs(q.x * 2.0), 2.5))) * (1.0 + 0.24 * q.x);
        float e = half_ - abs(q.y), in_ = smoothstep(-0.004, 0.03, e), lip = smoothstep(-0.05, -0.012, e) * smoothstep(0.022, -0.006, e);
        // Older prints are already growing over.
        float fresh = 0.35 + 0.65 * float(i + 1) / ${marks.length}.0;
        float rib = (q.x - 0.5 * abs(q.y) * (0.4 - q.x)) * 34.0 * 6.2832;
        vec2 px = fwidth(q);
        float seen = in_ * fresh * smoothstep(0.02, 0.006, max(px.x, px.y));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(dot(diffuseColor.rgb, vec3(0.4, 0.5, 0.1))) * vec3(1.55, 1.24, 0.86) * (0.86 + 0.2 * sin(rib) * seen), in_ * 0.82 * fresh);
        diffuseColor.rgb *= 1.0 - 0.42 * lip * fresh;
        vec3 ax = vec3(c, 0.0, -s), ay = vec3(s, 0.0, c);
        gN = normalize(gN + ax * cos(rib) * 0.42 * seen + ay * sign(q.y) * (lip * 0.7 + exp(-abs(q.y) * 60.0) * in_ * 0.5) * fresh);
      }`,
  };
}

const UP = new THREE.Vector3(0, 1, 0);

export interface Marine extends Environment {
  readonly light: LitHooks;
  readonly sight: Sight;
  /** How thick the living mat lies, on a grid over the whole tile, 0..1. */
  graze(mat: ArrayLike<number>): void;
  /** Clears the water or the air so that everything can be made out from so far away. Until the clock runs again. */
  clear(dist: number): void;
}

/** Sea floor of the three marine stages: water, sky, ground, everything that grows and lies on it. */
export async function createMarine(pipeline: Pipeline, scene: THREE.Scene, stage: Sea, layout: Layout, ceiling: number): Promise<Marine> {
  const p = PRESET[stage];
  const { field } = layout;
  const tile = field.size;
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
  const [top, ground] = await Promise.all([scan(p.ground.scan), layered(p.ground.under, uw, matTex, stage === 'seafloor')]);
  const marks = layout.rocks.filter((r) => r.kind === 'print');
  const hooks = marks.length ? mergeHooks(ground, prints(marks)) : ground;
  const terrain = await Terrain.create({ field, color: top.color, detail: top.detail, repeat: p.ground.repeat, tint: p.ground.tint, desaturate: p.ground.desaturate, relief: p.ground.relief, roughness: p.ground.roughness, far: 190, close: 0.85, hooks });
  terrain.mesh.layers.set(LAYER.opaque);
  water.surface.layers.set(LAYER.opaque);
  scene.add(terrain.mesh, water.surface);

  const yard = new Scenery(pipeline, scene, layout, uw, rng);
  const { sight } = yard;
  sight.range = Math.min(tile / 2, 3.6 / Math.min(...p.water.extinction));

  // --- what lies on the ground ---
  const rocks = layout.rocks.filter((r) => r.kind === 'rock');
  const jobs: Promise<void>[] = [];
  if (rocks.length)
    jobs.push(yard.stone('rock_moss_set_01', 32, { tint: stage === 'reef' ? C(3.1, 2.8, 2.4) : C(2.6, 2.6, 2.5), desaturate: 0.5, relief: 1.1 }, (s) => rocks.map((r) => {
      const part = r.variant % s.sizes.length, [a, h, b] = s.sizes[part]!;
      const k = (r.size * 0.98) / Math.max(a, b);
      return { pos: new THREE.Vector3(r.x, r.y, r.z), quat: yard.stand(r.x, r.z, 0.3, r.spin), scale: new THREE.Vector3(k, (r.size * 0.62) / h, k), size: r.size, part, tint: new THREE.Color().setScalar(0.8 + 0.4 * rng.next()) };
    })));
  // Pebbles and shell hash.
  const loose = stage === 'seafloor' ? 90 : stage === 'cambrian' ? 230 : 330;
  jobs.push(yard.stone('namaqualand_stones_01', 90, { tint: stage === 'reef' ? C(1.5, 1.4, 1.25) : C(1.15, 1.12, 1.0), desaturate: 0.35, cast: false, nearLod: 0 }, (s) => Array.from({ length: loose }, () => {
    const x = rng.range(-tile / 2, tile / 2), z = rng.range(-tile / 2, tile / 2);
    const part = rng.int(s.sizes.length), size = 0.35 + 1.5 * rng.next() ** 3;
    const k = size / Math.max(...s.sizes[part]!);
    return { pos: new THREE.Vector3(x, field.height(x, z) - size * 0.12, z), quat: yard.stand(x, z, 1, rng.range(0, 6.28)), scale: new THREE.Vector3(k, k, k), size, part, tint: new THREE.Color().setScalar(0.6 + 0.6 * rng.next()) };
  })));
  const shade = (a: number, b: number) => new THREE.Color().setScalar(a + b * rng.next());
  const strange = layout.rocks.filter((r) => r.kind === 'dropstone');
  if (strange.length)
    jobs.push(yard.stone('namaqualand_boulder_04', 8, { tint: C(1.5, 1.32, 1.26), desaturate: 0.35, relief: 1.1 }, (s) => strange.map((r) => {
      const [a, , b] = s.sizes[0]!, k = r.size / Math.max(a, b);
      return { pos: new THREE.Vector3(r.x, r.y, r.z), quat: yard.stand(r.x, r.z, 0.3, r.spin), scale: new THREE.Vector3(k, k * 0.95, k), size: r.size, part: 0, tint: shade(0.7, 0.4) };
    })));
  const sunk = layout.rocks.filter((r) => r.kind === 'driftwood');
  if (sunk.length)
    jobs.push(yard.stone('dead_tree_trunk_02', 8, { tint: C(0.8, 0.72, 0.6), desaturate: 0.25 }, (s) => sunk.map((r) => {
      const k = r.size / s.sizes[0]![0];
      return { pos: new THREE.Vector3(r.x, r.y, r.z), quat: new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), r.spin), scale: new THREE.Vector3(k, k * 0.7, k * 0.7), size: r.size, part: 0, tint: shade(0.6, 0.4) };
    })));
  await Promise.all(jobs);

  // --- what grows ---
  const over = new THREE.Quaternion(), ahead = new THREE.Vector3(1, 0, 0);
  if (stage === 'seafloor') {
    for (const [i, n] of [17, 13, 21].entries()) await yard.grow(() => frond(61 + i, n), yard.planted('grove', 3, i));
    for (let i = 0; i < 2; i++) await yard.grow(() => funisia(64 + i), yard.planted('rope', 2, i), 256);
    for (let i = 0; i < 2; i++) await yard.grow(() => stromatolite(66 + i), yard.planted('stromatolite', 2, i), 1024, 0.2);
    // Whoever left the prints is still lying on the last one.
    await yard.grow(dickinsonia, marks.slice(-1).map((r) => ({ ...r, y: r.y + r.size * 0.02 })), 1024, 1);
    // Funisia: thickets of upright ropes, 30 cm tall in life, here still young.
    await yard.grow(() => seaweed(21, { blades: 13, width: 0.022, tint: [0.42, 0.3, 0.2] }), yard.strewn(46, [6, 15], 9), 256);
    await yard.grow(() => seaweed(22, { blades: 26, width: 0.012, fork: true, tint: [0.16, 0.22, 0.07] }), yard.strewn(40, [2.4, 6], 7), 256);
  } else if (stage === 'cambrian') {
    for (let i = 0; i < 2; i++) await yard.grow(() => archaeocyath(71 + i), yard.planted('cup', 2, i), 1024, 0.3);
    await yard.grow(() => sponge(73, { tubes: 3, slim: 2.3, tint: [0.56, 0.46, 0.3] }), yard.planted('spire', 2, 0), 512, 0.15);
    await yard.grow(() => sponge(74, { tubes: 5, slim: 3, tint: [0.62, 0.34, 0.16] }), yard.planted('spire', 2, 1), 512, 0.15);
    // Shed shells: pale and empty, some of them upside down.
    await yard.lay(arthropodAt(trilobite), yard.planted('moult', 1, 0), {
      lean: 1,
      set: (pose, q, i) => {
        if (i % 3 === 0) pose.quat.multiply(over.setFromAxisAngle(ahead, Math.PI * 0.93));
        pose.pitch = 0.25 * Math.sin(i * 2.1);
        pose.tuck = 1;
        pose.tint.setRGB(2.1, 1.85, 1.5).multiplyScalar(0.8 + 0.35 * rng.next());
        q.y += q.size * (i % 3 === 0 ? 0.12 : 0.05);
      },
    });
    await yard.lay(arthropodAt(anomalocaris), yard.planted('carcass', 1, 0), {
      texture: 2048, lean: 0.8,
      set: (pose, q) => {
        pose.quat.multiply(over.setFromAxisAngle(ahead, 0.85));
        Object.assign(pose, { yaw: 0.35, pitch: -0.12, grab: 0.15, jaw: 0.3 });
        pose.tint.setRGB(1.08, 0.98, 0.94);
        q.y += q.size * 0.1;
      },
    });
    await yard.grow(() => sponge(31, { tubes: 6, slim: 1.35, tint: [0.62, 0.4, 0.13] }), yard.planted('sponge', 3, 0));
    await yard.grow(() => sponge(32, { tubes: 2, slim: 1.1, tint: [0.5, 0.42, 0.3] }), yard.planted('sponge', 3, 1));
    await yard.grow(() => sponge(34, { tubes: 9, slim: 2.3, tint: [0.5, 0.2, 0.12] }), yard.planted('sponge', 3, 2));
    await yard.grow(() => seaweed(35, { blades: 30, width: 0.014, fork: true, tint: [0.3, 0.09, 0.08] }), yard.planted('tube', 2, 0), 256);
    await yard.grow(() => seaweed(36, { blades: 15, width: 0.045, tint: [0.18, 0.24, 0.07] }), yard.planted('tube', 2, 1), 256);
    await yard.grow(() => seaweed(37, { blades: 22, width: 0.018, fork: true, tint: [0.2, 0.2, 0.06] }), yard.strewn(80, [1.2, 3.4], 6), 256);
  } else {
    for (let i = 0; i < 2; i++) await yard.grow(() => orthocone(81 + i), yard.planted('orthocone', 2, i), 512, 0.9);
    await yard.lay((lod) => helmet(fishAt(dunkleosteus)(lod), 0.355), yard.planted('skull', 1, 0), {
      texture: 2048, lean: 0.8,
      set: (pose, q) => {
        pose.quat.multiply(over.setFromAxisAngle(ahead, 0.42));
        pose.jaw = 0.34;
        pose.tint.setRGB(1.1, 1.05, 1);
        q.y += q.size * 0.095;
      },
    });
    // Sea lilies that hung from the trunks while they drifted, each where the bent trunk really is.
    if (sunk.length) {
      const trunk = (await scanMesh('dead_tree_trunk_02'))[0]!, bark = trunk.near.getAttribute('position'), at = new THREE.Vector3(), turn = new THREE.Quaternion();
      const top = (u: number) => {
        let y = -1, z = 0;
        for (let i = 0; i < bark.count; i++) if (Math.abs(bark.getX(i) / trunk.size[0] - u) < 0.015 && bark.getY(i) > y) [y, z] = [bark.getY(i), bark.getZ(i)];
        return [Math.max(0, y), z] as const;
      };
      const seats = [-0.36, -0.14, 0.12, 0.3].map((u) => [u * trunk.size[0], ...top(u)] as const);
      await yard.grow(() => crinoid(49, 14), sunk.flatMap((r) => seats.map(([x, y, z], i) => {
        const k = r.size / trunk.size[0];
        at.set(x * k, y * k * 0.7 - 0.25, z * k * 0.7).applyQuaternion(turn.setFromAxisAngle(UP, r.spin));
        return { x: r.x + at.x, y: r.y + at.y, z: r.z + at.z, size: r.size * (0.2 + 0.05 * ((i * 7 + r.variant) % 4)), spin: i * 2 };
      })), 256, 0);
    }
    const old = (r: { size: number }) => r.size > 24;
    await yard.grow(() => domeCoral(45, true, true), layout.rocks.filter((r) => r.kind === 'dome' && old(r)), 2048);
    for (let i = 0; i < 2; i++) await yard.grow(() => domeCoral(41 + i, true), yard.planted('dome', 2, i).filter((r) => !old(r)));
    await yard.grow(() => domeCoral(43, false), yard.planted('stromatoporoid', 2, 0));
    await yard.grow(() => domeCoral(44, false), yard.planted('stromatoporoid', 2, 1));
    await yard.grow(() => hornCorals(45), yard.planted('horn', 2, 0));
    await yard.grow(() => hornCorals(46), yard.planted('horn', 2, 1));
    await yard.grow(() => crinoid(47, 16), yard.planted('crinoid', 3, 0), 256);
    await yard.grow(() => crinoid(48, 12), yard.planted('crinoid', 3, 1), 256);
    await yard.grow(() => crinoid(50, 20), yard.planted('crinoid', 3, 2), 256);
    await yard.grow(() => sponge(51, { tubes: 5, tint: [0.6, 0.24, 0.1] }), yard.planted('sponge', 2, 0));
    await yard.grow(() => sponge(52, { tubes: 3, slim: 0.8, tint: [0.42, 0.3, 0.42] }), yard.planted('sponge', 2, 1));
    await yard.grow(() => seaweed(53, { blades: 24, width: 0.02, fork: true, tint: [0.28, 0.09, 0.1] }), yard.strewn(110, [1, 3], 5, 2), 256);
    await yard.grow(() => seaweed(54, { blades: 18, width: 0.05, tint: [0.13, 0.2, 0.05] }), yard.strewn(90, [1.2, 4], 6, 0), 256);
    await yard.grow(() => domeCoral(55, true), yard.strewn(70, [0.7, 2.6], 5, 2), 256);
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
  const lamp = { dir: water.uniforms.uSunDir.value, key: new THREE.Color(), fill: new THREE.Color(), loss: water.uniforms.uExtinction.value, veil: new THREE.Color() };
  const clock = (c: Clock) => {
    const { amb, glow } = daytime(c, spec, p.water, p.noon);
    water.apply();
    sun.color.copy(spec.sunColor);
    lamp.key.copy(spec.sunColor).multiplyScalar(0.17);
    lamp.fill.copy(spec.up).multiplyScalar(0.8).add(spec.deep).lerp(C(0.2, 0.24, 0.23).multiplyScalar(amb), 0.35);
    lamp.veil.copy(spec.up).multiplyScalar(0.3).add(spec.deep);
    scene.environmentIntensity = p.ambient * amb;
    // Eyes adapt, though never all the way.
    look.exposure = p.exposure * (1 + 2.5 * (1 - glow) ** 2);
    if (stage === 'reef') {
      const { line, pulse } = deadWater(c.t, c.age);
      water.murk.value.set(Math.min(line - 1, spec.surfaceY - 6.5), 2.6, 0.085, smooth(0, 0.12, pulse));
      water.murkColor.value.setRGB(0.06, 0.082, 0.04).multiplyScalar(0.35 + 0.65 * amb);
    }
  };
  clock({ t: 0, day: 0.5, sun: 1, age: 0 });

  return {
    light: uw,
    lamp,
    sight,
    look,
    background: water.background,
    medium: water.medium,
    shafts: water.shafts,
    clock,
    graze(mat) {
      const d = matTex.image.data as Uint8Array;
      for (let i = 0; i < d.length; i++) d[i] = Math.round(mat[i]! * 255);
      matTex.needsUpdate = true;
    },
    clear(dist) {
      const k = Math.min(1, 11 / dist), u = water.uniforms;
      u.uExtinction.value.multiplyScalar(k);
      u.uScatter.value.multiplyScalar(k * 0.8);
      // Most of the picture is ground now, and hardly any of it bright water.
      look.exposure *= 1 + 0.22 * smooth(20, 70, dist);
      sight.range = Math.max(sight.range, dist * 2.4);
    },
    update(camera, target, time, focus) {
      globals.uTile.value = tile;
      globals.uTime.value = time;
      globals.uEye.value.copy(target);
      water.update(camera);
      sun.target.position.copy(target);
      sun.position.copy(target).addScaledVector(water.uniforms.uSunDir.value, 110);
      sun.target.updateMatrixWorld();
      sun.updateMatrixWorld();
      yard.draw(camera);
      dust.update(camera, focus, look);
    },
    dispose() {
      water.dispose();
      terrain.dispose();
      dust.dispose();
      matTex.dispose();
      sun.dispose();
      yard.dispose();
    },
  };
}
