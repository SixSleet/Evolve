import * as THREE from 'three';
import { Creature, restPose } from '../bio/creature';
import { buildArthropod } from '../bio/arthropod';
import { buildFish } from '../bio/fish';
import { ARTHROPODS } from '../bio/species-arthropod';
import { SOFT } from '../bio/soft';
import { FISH } from '../bio/species-fish';
import { Rng } from '../core/rng';
import { Heightfield } from '../core/heightfield';
import { reefField } from '../env/fields';
import { createSeabed } from '../env/seabed';
import type { LabContext, LabScene } from './lab';

export async function create({ pipeline, camera, params }: LabContext): Promise<LabScene> {
  const num = (k: string, d: number) => Number(params.get(k) ?? d);
  const scene = new THREE.Scene();
  const field = new Heightfield(reefField());
  const env = await createSeabed(pipeline, scene, field, new Rng(4), !!num('rocks', 0));
  const name = params.get('sp') ?? 'dunkleosteus';
  const model = FISH[name] ? buildFish(FISH[name]!()) : ARTHROPODS[name] ? buildArthropod(ARTHROPODS[name]!()) : SOFT[name]!();
  const c = new Creature(pipeline, model, 8, env.light!, num('tex', 1024));
  scene.add(c.mesh);
  const x = num('x', 10), z = num('z', 20);
  const pos = new THREE.Vector3(x, field.height(x, z) + num('h', 6), z);
  const yaw = num('yaw', 0.35), pitch = num('pitch', 0.08), dist = num('dist', 13), size = num('size', 10);
  const look = pos.clone().add(new THREE.Vector3(num('ox', 0) * size, num('oy', 0) * size, 0));
  return {
    frame(t) {
      camera.position.set(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch)).multiplyScalar(dist).add(look);
      camera.position.y = Math.max(camera.position.y, field.height(camera.position.x, camera.position.z) + 1);
      camera.lookAt(look);
      camera.updateMatrixWorld();
      env.update(camera, pos, t, dist - 1);
      const p = restPose();
      p.pos.copy(pos);
      p.size = size;
      p.phase = t * 5;
      p.amp = num('amp', 0.7);
      p.jaw = num('jaw', 0.15);
      p.yaw = num('turn', 0);
      p.legAmp = num('leg', 0);
      p.legPhase = t * 5;
      p.grab = num('grab', 0);
      p.pitch = num('arch', 0);
      p.tuck = num('tuck', 0);
      c.begin();
      c.add(p);
      c.end();
      return { scene, camera, time: t, focus: dist - 1, look: env.look, background: env.background, medium: env.medium, shafts: env.shafts };
    },
  };
}
