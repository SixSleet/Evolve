import * as THREE from 'three';
import type { Heightfield } from '../core/heightfield';
import type { Rng } from '../core/rng';
import { scan } from '../gfx/assets';
import { globals } from '../gfx/globals';
import { lit, mergeHooks, scannedHooks } from '../gfx/lit';
import { scanMesh } from '../gfx/meshes';
import { defaultLook, LAYER, type Pipeline } from '../gfx/pipeline';
import { underwater, WaterWorld } from '../gfx/water';
import { Dust } from './dust';
import type { Environment } from './environment';
import { alignUp, instances, wrapped, type Placement } from './scatter';
import { Terrain } from './terrain';

/** Sunlit seabed shared by the macroscopic marine stages. */
export async function createSeabed(pipeline: Pipeline, scene: THREE.Scene, field: Heightfield, rng: Rng, rocks = true): Promise<Environment> {
  const water = new WaterWorld(pipeline, {
    sun: [0.42, 0.82, -0.38],
    sunColor: new THREE.Color(1.0, 0.95, 0.85).multiplyScalar(5.2),
    deep: new THREE.Color(0.006, 0.085, 0.15),
    up: new THREE.Color(0.05, 0.4, 0.56),
    extinction: [0.05, 0.0165, 0.0135],
    scatter: [0.012, 0.018, 0.0205],
    kd: [0.011, 0.003, 0.0022],
    surfaceY: 46,
    causticScale: 21,
    causticGain: 0.85,
    shaftGain: 1.0,
    shaftRange: 75,
    waveTile: 70,
    steep: 0.055,
    skyTop: new THREE.Color(0.35, 0.62, 1.05),
    skyLow: new THREE.Color(0.8, 0.95, 1.1),
  });
  const uw = underwater(water);
  scene.environment = water.environment(new THREE.Color(0.12, 0.13, 0.1));
  scene.environmentIntensity = 1.7;

  const sun = new THREE.DirectionalLight(0xffffff, 1);
  sun.color.copy(water.spec.sunColor);
  sun.castShadow = true;
  sun.shadow.mapSize.setScalar(pipeline.quality.shadowSize);
  const box = 30;
  Object.assign(sun.shadow.camera, { left: -box, right: box, top: box, bottom: -box, near: 1, far: 260 });
  sun.shadow.bias = -0.0009;
  sun.shadow.normalBias = 0.05;
  sun.layers.enableAll();
  scene.add(sun, sun.target);

  const sand = await scan('aerial_beach_01');
  const terrain = await Terrain.create({
    field,
    color: sand.color,
    detail: sand.detail,
    repeat: 30,
    tint: new THREE.Color(1.55, 1.42, 1.2),
    desaturate: 0.25,
    relief: 1.0,
    roughness: [0.55, 1],
    far: 190,
    hooks: uw,
  });
  scene.add(terrain.mesh, water.surface);

  const half = field.size / 2;
  const n = new THREE.Vector3();
  for (const name of rocks ? ['rock_moss_set_01', 'namaqualand_boulder_04'] : []) {
    const [parts, tex] = await Promise.all([scanMesh(name), scan(name)]);
    for (const part of parts) {
      const items: Placement[] = [];
      for (let i = 0; i < 26; i++) {
        const x = rng.range(-half, half), z = rng.range(-half, half);
        field.normal(x, z, n);
        const s = rng.range(0.5, 1.5) ** 2 * 2.6;
        items.push({
          pos: new THREE.Vector3(x, field.height(x, z) - part.size[1] * s * 0.22, z),
          quat: alignUp(n.clone().lerp(new THREE.Vector3(0, 1, 0), 0.4).normalize(), rng.range(0, 6.28)),
          scale: new THREE.Vector3(s, s * rng.range(0.8, 1.2), s),
        });
      }
      const hooks = wrapped(mergeHooks(uw, scannedHooks(tex.color, tex.detail, { tint: new THREE.Color(3.2, 3.0, 2.7), desaturate: 0.5, relief: 1.1 })));
      scene.add(instances(part.near, lit(new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0 }), hooks), items, { hooks }));
    }
  }

  const dust = new Dust(pipeline, {
    count: 900,
    range: 30,
    size: [0.006, 0.05],
    colorA: new THREE.Color(0.8, 1, 1),
    colorB: new THREE.Color(1, 0.95, 0.8),
    drift: new THREE.Vector3(0.25, -0.05, 0.1),
    swirl: 0.8,
    brightness: 0.9,
    sun: water.uniforms.uSunDir.value,
    haze: 0.03,
  });
  scene.add(dust.mesh);

  const look = defaultLook();
  look.aperture = 0.004;
  look.maxBlur = 0.012;
  look.power.setScalar(1.36);
  look.saturation = 1.3;
  look.exposure = 1.25;

  scene.traverse((o) => {
    if (o instanceof THREE.Mesh && o !== dust.mesh && o.layers.mask === 1) o.layers.set(LAYER.opaque);
  });

  return {
    light: uw,
    look,
    background: water.background,
    medium: water.medium,
    shafts: water.shafts,
    update(camera, target, time, focus) {
      globals.uTile.value = field.size;
      globals.uTime.value = time;
      globals.uEye.value.copy(camera.position);
      water.update(camera);
      sun.target.position.copy(target);
      sun.position.copy(target).addScaledVector(water.uniforms.uSunDir.value, 110);
      sun.target.updateMatrixWorld();
      sun.updateMatrixWorld();
      dust.update(camera, focus, look);
    },
    dispose() {
      water.dispose();
      terrain.dispose();
      dust.dispose();
    },
  };
}
