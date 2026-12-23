import * as THREE from 'three';
import { CellBody, defaultForm, ORGANELLE } from '../bio/cell';
import { MicroWorld } from '../gfx/micro';
import { defaultLook } from '../gfx/pipeline';
import type { LabContext, LabScene } from './lab';

export function create({ pipeline, camera, params }: LabContext): LabScene {
  const scene = new THREE.Scene();
  const world = new MicroWorld({
    keyDir: [0.45, 0.62, -0.64],
    key: new THREE.Color(1.5, 1.42, 1.25).multiplyScalar(2.1),
    sky: new THREE.Color(0.1, 0.24, 0.32),
    ground: new THREE.Color(0.03, 0.045, 0.06),
    glow: new THREE.Color(1.5, 0.62, 0.2),
    glowDir: [-0.8, -0.5, -0.4],
    haze: 0.03,
  });
  const kind = params.get('kind') ?? 'archaeon';
  const form = defaultForm();
  const cell = new CellBody(pipeline, world, form);
  if (kind === 'protist') {
    form.halfAxis = 0.55;
    form.taperFront = 0.32;
    form.taperRear = 0.15;
    form.nucleoid = 0;
    form.tint.set(0.8, 0.86, 0.7);
    const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
    const add = (k: number, p: THREE.Vector3, r: number, ax: THREE.Vector3, s: number, c: [number, number, number]) =>
      cell.organelles.push({ kind: k, pos: p, radius: r, axis: ax.normalize(), stretch: s, color: new THREE.Color(...c) });
    add(ORGANELLE.nucleus, V(0.22, 0.05, 0.02), 0.4, V(1, 0, 0), 1.12, [0.62, 0.7, 0.9]);
    const m: [number, number, number] = [0.95, 0.55, 0.26];
    add(ORGANELLE.mitochondrion, V(-0.35, 0.42, 0.25), 0.13, V(1, 0.3, 0.2), 2.1, m);
    add(ORGANELLE.mitochondrion, V(-0.6, -0.2, 0.35), 0.12, V(0.4, 1, 0.1), 2.0, m);
    add(ORGANELLE.mitochondrion, V(0.1, -0.55, 0.2), 0.12, V(1, 0.1, 0.5), 2.2, m);
    add(ORGANELLE.mitochondrion, V(0.65, 0.35, 0.2), 0.11, V(0.7, -0.5, 0.4), 2.0, m);
    add(ORGANELLE.mitochondrion, V(-0.2, -0.3, -0.5), 0.12, V(0.2, 0.3, 1), 2.0, m);
    add(ORGANELLE.vacuole, V(-0.75, 0.15, -0.1), 0.26, V(1, 0, 0), 1, [0.8, 0.95, 1]);
    add(ORGANELLE.prey, V(-0.72, 0.14, -0.08), 0.08, V(0.4, 0.4, 1), 2.2, [0.35, 0.75, 0.4]);
    add(ORGANELLE.lipid, V(0.5, -0.35, 0.35), 0.09, V(1, 0, 0), 1, [1, 0.85, 0.45]);
    add(ORGANELLE.lipid, V(-0.05, 0.6, 0.05), 0.07, V(1, 0, 0), 1, [1, 0.85, 0.45]);
    add(ORGANELLE.granule, V(-0.9, -0.3, 0.1), 0.06, V(1, 0, 0), 1, [1, 0.9, 0.7]);
  }
  cell.divide = Number(params.get('divide') ?? 0);
  cell.split = Number(params.get('split') ?? 0);
  form.lattice = Number(params.get('lattice') ?? 0);
  scene.add(cell.mesh);
  const look = defaultLook();
  look.aperture = 0.03;
  look.maxBlur = 0.03;
  const pos = new THREE.Vector3();
  const quat = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0.5, 0.18));
  const yaw = Number(params.get('yaw') ?? 0.35);
  const pitch = Number(params.get('pitch') ?? 0.15);
  const dist = Number(params.get('dist') ?? 5.2);
  return {
    frame(t) {
      camera.position.set(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch)).multiplyScalar(dist);
      camera.lookAt(0, 0, 0);
      camera.updateMatrixWorld();
      world.update(camera, t);
      cell.update(pos, quat, 1, camera);
      return { scene, camera, time: t, focus: dist - 0.7, look, background: world.background, medium: world.medium };
    },
  };
}
