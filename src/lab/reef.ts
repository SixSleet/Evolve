import * as THREE from 'three';
import { Rng } from '../core/rng';
import { Heightfield } from '../core/heightfield';
import { reefField } from '../env/fields';
import { createSeabed } from '../env/seabed';
import type { LabContext, LabScene } from './lab';

export async function create({ pipeline, camera, params }: LabContext): Promise<LabScene> {
  const num = (k: string, d: number) => Number(params.get(k) ?? d);
  const scene = new THREE.Scene();
  const field = new Heightfield(reefField());
  const env = await createSeabed(pipeline, scene, field, new Rng(4));
  const x = num('x', 10), z = num('z', 20);
  const pos = new THREE.Vector3(x, field.height(x, z) + num('h', 5), z);
  const yaw = num('yaw', 0.3), pitch = num('pitch', 0.12), dist = num('dist', 9);
  return {
    frame(t) {
      camera.position.set(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch)).multiplyScalar(dist).add(pos);
      camera.position.y = Math.max(camera.position.y, field.height(camera.position.x, camera.position.z) + 1);
      camera.lookAt(pos.x, pos.y + num('up', 0.3), pos.z);
      camera.updateMatrixWorld();
      env.update(camera, pos, t, dist);
      return { scene, camera, time: t, focus: dist, look: env.look, background: env.background, medium: env.medium, shafts: env.shafts };
    },
  };
}
