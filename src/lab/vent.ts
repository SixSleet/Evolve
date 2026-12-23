import * as THREE from 'three';
import { CellBody, defaultForm } from '../bio/cell';
import { Filaments } from '../bio/filaments';
import { MicrobeSwarm, type Microbe } from '../bio/microbes';
import { Rng } from '../core/rng';
import { ventField } from '../env/fields';
import { createVent } from '../env/vent';
import type { LabContext, LabScene } from './lab';

export async function create({ pipeline, camera, params }: LabContext): Promise<LabScene> {
  const num = (k: string, d: number) => Number(params.get(k) ?? d);
  const scene = new THREE.Scene();
  const field = ventField();
  const env = await createVent(pipeline, scene, field);
  const world = env.world!;
  const x = num('x', 6), z = num('z', 14);
  const pos = new THREE.Vector3(x, field.height(x, z) + num('h', 5.5), z);
  for (let i = 0; i < 4; i++) {
    const a = i * 1.7 + 0.6;
    world.plumes[i]!.set(pos.x + Math.cos(a) * (18 + i * 13), pos.z + Math.sin(a) * (18 + i * 13), 5 + i, 0.16);
  }
  const form = defaultForm();
  form.halfAxis = 0.5;
  const cell = new CellBody(pipeline, world, form);
  scene.add(cell.mesh);
  const fil = new Filaments(world, 600);
  const own = new Filaments(world, 40, 110, 7);
  scene.add(fil.mesh, own.mesh);
  const swarm = new MicrobeSwarm(pipeline, world, 200);
  scene.add(swarm.mesh);
  const rng = new Rng(5);
  const microbes: Microbe[] = Array.from({ length: 70 }, (_, i) => {
    const p = new THREE.Vector3(pos.x + rng.gauss() * 13, pos.y + rng.range(-3, 9), pos.z + rng.gauss() * 13);
    p.y = Math.max(p.y, field.height(p.x, p.z) + 0.9);
    return {
      pos: p,
      quat: new THREE.Quaternion().setFromEuler(new THREE.Euler(rng.range(0, 6), rng.range(0, 6), rng.range(0, 6))),
      radius: rng.range(0.28, 0.55),
      half: i % 3 === 0 ? 0 : rng.range(0.8, 2.6),
      color: i % 3 === 0 ? new THREE.Color(0.95, 0.72, 0.5) : new THREE.Color(0.62, 0.85, 0.8),
      core: new THREE.Color(0.95, 0.75, 0.55),
      density: rng.range(0.6, 1.2),
      seed: rng.next(),
      glow: 0,
    };
  });
  const quat = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.1, num('head', 0.7), 0.16));
  const yaw = num('yaw', 0.3), pitch = num('pitch', 0.22), dist = num('dist', 7);
  const fwd = new THREE.Vector3(1, 0, 0).applyQuaternion(quat);
  const up = new THREE.Vector3(0, 1, 0).applyQuaternion(quat);
  return {
    frame(t) {
      camera.position.set(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch)).multiplyScalar(dist).add(pos);
      camera.lookAt(pos.x, pos.y + 0.3, pos.z);
      camera.updateMatrixWorld();
      const focus = dist - 0.8;
      env.update(camera, pos, t, focus);
      cell.update(pos, quat, 1, camera);
      fil.begin();
      own.begin();
      for (let i = 0; i < 4; i++) {
        const a = i * 1.57 + 0.4;
        const side = up.clone().applyAxisAngle(fwd, a);
        own.add({
          base: pos.clone().addScaledVector(fwd, -1.36).addScaledVector(side, 0.28),
          dir: fwd.clone().multiplyScalar(-1).addScaledVector(side, 0.1).normalize(),
          side, length: 6.5, radius: 0.035, amp: 0.34, waves: 3.1, rate: 22, phase: i * 0.35, mode: 0, color: new THREE.Color(1, 0.95, 0.86),
        });
      }
      for (const m of microbes) {
        if (m.half === 0) continue;
        const f = new THREE.Vector3(1, 0, 0).applyQuaternion(m.quat);
        const s = new THREE.Vector3(0, 1, 0).applyQuaternion(m.quat);
        fil.add({ base: m.pos.clone().addScaledVector(f, -m.radius * (m.half + 0.95)), dir: f.clone().negate(), side: s, length: 3.2, radius: 0.02, amp: 0.16, waves: 3, rate: 25, phase: m.seed * 9, mode: 0, color: new THREE.Color(0.9, 0.95, 0.95) });
      }
      fil.end();
      own.end();
      swarm.update(microbes, camera.position);
      return { scene, camera, time: t, focus, look: env.look, background: env.background, medium: env.medium };
    },
  };
}
