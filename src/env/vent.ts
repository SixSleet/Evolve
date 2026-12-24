import * as THREE from 'three';
import { breathe } from '../core/breath';
import type { Heightfield } from '../core/heightfield';
import { Rng } from '../core/rng';
import { scan } from '../gfx/assets';
import { globals } from '../gfx/globals';
import { lit } from '../gfx/lit';
import { MicroWorld, PLUMES } from '../gfx/micro';
import { defaultLook, LAYER, type Pipeline } from '../gfx/pipeline';
import { strengthNow } from '../sim/conditions';
import { force, glow as warns, riches } from '../sim/jets';
import type { Layout } from '../sim/layout';
import { Dust } from './dust';
import type { Environment } from './environment';
import { landmarks, outside } from './landmarks';
import { MicroLamp } from './microkit';
import { alignUp, crystalGeometry, crystalHooks, framboidGeometry, instances, wrapped, type Placement } from './scatter';
import { Terrain } from './terrain';

/** Stage 1: inside a pore of an alkaline hydrothermal vent. One unit is one micrometre. */
export async function createVent(pipeline: Pipeline, scene: THREE.Scene, layout: Layout): Promise<Environment> {
  const field: Heightfield = layout.field;
  const rng = new Rng(77);
  const world = new MicroWorld({
    keyDir: [0.42, 0.7, -0.58],
    key: new THREE.Color(1.5, 1.4, 1.22).multiplyScalar(2.2),
    sky: new THREE.Color(0.07, 0.2, 0.27),
    ground: new THREE.Color(0.05, 0.035, 0.03),
    glow: new THREE.Color(1.6, 0.62, 0.2),
    glowDir: [-0.55, -0.62, -0.35],
    haze: 0.017,
  });
  world.plumeColor.value.set(1.0, 0.52, 0.2);
  scene.environment = world.environment(pipeline.renderer);
  scene.environmentIntensity = 0.9;

  const key = new THREE.DirectionalLight(0xffffff, 1);
  key.color.setRGB(1.5, 1.4, 1.22);
  key.intensity = 1.7 * Math.PI;
  key.castShadow = true;
  key.shadow.mapSize.setScalar(pipeline.quality.shadowSize);
  const box = 42;
  Object.assign(key.shadow.camera, { left: -box, right: box, top: box, bottom: -box, near: 1, far: 220 });
  key.shadow.bias = -0.0006;
  key.shadow.normalBias = 0.12;
  key.layers.enableAll();
  const glow = new THREE.HemisphereLight(0x000000, 0xff8a45, 0.5);
  glow.layers.enableAll();
  scene.add(key, key.target, glow);

  const crust = await scan('coral_mud_01');
  const terrain = await Terrain.create({
    field,
    color: crust.color,
    detail: crust.detail,
    repeat: 26,
    tint: new THREE.Color(0.46, 0.43, 0.4),
    desaturate: 0.55,
    relief: 1.15,
    roughness: [0.35, 0.95],
    hooks: {
      albedo: /* glsl */ `
        // Iron sulfide stains the hollows black, carbonate whitens the domes.
        float sul = smoothstep(0.62, 0.28, gOpen + (gCol.a - 0.5) * 0.7);
        diffuseColor.rgb = mix(diffuseColor.rgb * 1.25, vec3(0.018, 0.016, 0.017), sul * 0.92);
        float rust = smoothstep(0.5, 0.75, vnoise(vWPos.xz * 0.06)) * (1.0 - sul);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.35, 0.72, 0.34), rust * 0.6);`,
      surface: `float wet = smoothstep(0.62, 0.28, gOpen + (gCol.a - 0.5) * 0.7); roughnessFactor = mix(roughnessFactor, 0.3, wet * 0.8); metalnessFactor = wet * 0.55;`,
    },
  });
  scene.add(terrain.mesh);

  const n = new THREE.Vector3();
  const at = (x: number, z: number, sink: number) => {
    field.normal(x, z, n);
    return new THREE.Vector3(x, field.height(x, z) - sink, z);
  };
  const half = field.size / 2;
  const spot = (): readonly [number, number] => {
    const x = rng.range(-half, half), z = rng.range(-half, half);
    return outside(layout, x, z, 1.1) ? [x, z] : spot();
  };

  await breathe();
  // Aragonite: sprays of needles.
  const needles: Placement[] = [];
  for (let c = 0; c < 105; c++) {
    const [cx, cz] = spot();
    const big = rng.next() < 0.22 ? 2.1 : 1;
    const count = 12 + rng.int(24);
    field.normal(cx, cz, n);
    const axis = n.clone();
    const warm = rng.next();
    for (let i = 0; i < count; i++) {
      const a = rng.range(0, 6.283), r = Math.sqrt(rng.next()) * 2.2 * big;
      const p = at(cx + Math.cos(a) * r, cz + Math.sin(a) * r, 0.3);
      const lean = new THREE.Vector3(Math.cos(a) * r * 0.42, 1, Math.sin(a) * r * 0.42)
        .add(new THREE.Vector3(rng.gauss(), rng.gauss() * 0.4, rng.gauss()).multiplyScalar(0.2))
        .normalize()
        .lerp(axis, 0.45)
        .normalize();
      const len = rng.range(3.2, 10) * big * (1.15 - r / (3.6 * big));
      const w = rng.range(0.45, 1.05) * Math.sqrt(big);
      needles.push({
        pos: p,
        quat: alignUp(lean, rng.range(0, 6.28)),
        scale: new THREE.Vector3(w, len, w * rng.range(0.6, 1)),
        color: new THREE.Color(0.9, 0.84 - warm * 0.14, 0.76 - warm * 0.3).multiplyScalar(rng.range(0.75, 1)),
      });
    }
  }
  const needleHooks = crystalHooks('0.3 + 0.7 * vH', 'diffuseColor.rgb * vec3(1.05, 0.95, 0.8)');
  scene.add(
    instances(crystalGeometry(6, 0.16, 0.72), lit(new THREE.MeshStandardMaterial({ roughness: 0.2, metalness: 0 }), needleHooks), needles, { hooks: needleHooks }),
  );

  await breathe();
  // Brucite: rosettes of thin hexagonal plates.
  const plates: Placement[] = [];
  for (let c = 0; c < 62; c++) {
    const [cx, cz] = spot();
    const count = 9 + rng.int(14);
    for (let i = 0; i < count; i++) {
      const p = at(cx + rng.gauss() * 1.7, cz + rng.gauss() * 1.7, -0.5);
      const dir = new THREE.Vector3(rng.gauss(), rng.gauss() * 0.35, rng.gauss()).normalize();
      const s = rng.range(1.1, 3.1);
      plates.push({
        pos: p,
        quat: alignUp(dir, rng.range(0, 6.28)),
        scale: new THREE.Vector3(s, rng.range(0.12, 0.3), s),
        color: new THREE.Color(0.72, 0.86, 0.8).multiplyScalar(rng.range(0.7, 1)),
      });
    }
  }
  const plateGeo = new THREE.CylinderGeometry(1, 1, 1, 6, 1).toNonIndexed();
  plateGeo.computeVertexNormals();
  const pc = plateGeo.getAttribute('position').count;
  plateGeo.setAttribute('aH', new THREE.Float32BufferAttribute(new Float32Array(pc).fill(0.6), 1));
  const plateHooks = crystalHooks('0.75', 'diffuseColor.rgb * vec3(0.7, 1.0, 0.9)');
  scene.add(instances(plateGeo, lit(new THREE.MeshStandardMaterial({ roughness: 0.16, metalness: 0 }), plateHooks), plates, { hooks: plateHooks }));

  await breathe();
  // Pyrite framboids.
  const berries: Placement[] = [];
  for (let c = 0; c < 34; c++) {
    const [cx, cz] = spot();
    const count = 2 + rng.int(5);
    for (let i = 0; i < count; i++) {
      const r = rng.range(0.7, 2.2);
      const p = at(cx + rng.gauss() * 3, cz + rng.gauss() * 3, -r * 0.55);
      berries.push({ pos: p, quat: alignUp(new THREE.Vector3(rng.gauss(), rng.gauss(), rng.gauss()).normalize(), rng.range(0, 6)), scale: new THREE.Vector3(r, r, r) });
    }
  }
  const berryHooks = wrapped({
    vertexPars: 'attribute float aH; varying float vH;',
    vertexLocal: 'vH = aH;',
    fragmentPars: 'varying float vH;',
    occlusion: 'smoothstep(0.45, 1.05, vH)',
  });
  scene.add(
    instances(
      framboidGeometry(110, () => rng.next()),
      lit(new THREE.MeshStandardMaterial({ color: new THREE.Color(0.78, 0.6, 0.32), roughness: 0.28, metalness: 0.95 }), berryHooks),
      berries,
      { hooks: berryHooks },
    ),
  );

  const owned: { dispose(): void }[] = [];
  await breathe();
  await landmarks({ pipeline, scene, layout, noise: world.uniforms.tNoise, own: (d) => owned.push(d) });

  const dust = new Dust(pipeline, {
    count: 1500,
    range: 34,
    size: [0.012, 0.11],
    colorA: new THREE.Color(1, 0.9, 0.75),
    colorB: new THREE.Color(0.7, 0.9, 1),
    drift: new THREE.Vector3(0.12, 0.5, 0.05),
    swirl: 0.6,
    brightness: 1.5,
    sun: world.uniforms.uSunDir.value,
    haze: 0.02,
  });
  scene.add(dust.mesh);

  const look = defaultLook();
  look.aperture = 0.013;
  look.maxBlur = 0.02;
  look.bloom = 0.1;

  scene.traverse((o) => {
    if (o instanceof THREE.Mesh && o !== dust.mesh && o.layers.mask === 1) o.layers.set(LAYER.opaque);
  });

  const lamp = new MicroLamp(world);
  return {
    world,
    lamp,
    look,
    background: world.background,
    medium: world.medium,
    clock(c) {
      world.plumeTime.value = c.t;
      layout.plumes.forEach((p, i) => {
        // Draw the copy of each column that is nearest to the viewer.
        const x = p.x - field.size * Math.round((p.x - globals.uEye.value.x) / field.size);
        const z = p.z - field.size * Math.round((p.z - globals.uEye.value.z) / field.size);
        world.plumes[i]!.set(x, z, p.width, 0.16 * strengthNow(p, c));
        world.plumeSway[i]!.set(field.height(p.x, p.z), p.phase);
      });
      // Where the ground breaks open: a glow first, then a column of scalding fluid.
      const jets = c.turn?.jets ?? [], first = layout.plumes.length;
      for (let i = first; i < PLUMES; i++) {
        const j = jets[i - first], v = world.plumes[i]!;
        if (!j) {
          v.w = 0;
          continue;
        }
        const x = j.x - field.size * Math.round((j.x - globals.uEye.value.x) / field.size), z = j.z - field.size * Math.round((j.z - globals.uEye.value.z) / field.size);
        v.set(x, z, j.r * 0.52, 0.12 * warns(j) + 1.15 * force(j) + 0.1 * riches(j));
        world.plumeSway[i]!.set(j.y, -1);
      }
    },
    update(camera, target, time, focus) {
      world.update(camera, time);
      globals.uTile.value = field.size;
      globals.uTime.value = time;
      globals.uEye.value.copy(camera.position);
      key.target.position.copy(target);
      key.position.copy(target).addScaledVector(world.uniforms.uSunDir.value, 90);
      key.target.updateMatrixWorld();
      key.updateMatrixWorld();
      dust.update(camera, focus, look);
      lamp.update();
    },
    dispose() {
      world.dispose();
      terrain.dispose();
      dust.dispose();
      for (const d of owned) d.dispose();
    },
  };
}
