/** Any stage as the game shows it, with the bot playing for a while first. */
import { Rng } from '../core/rng';
import { Bot } from '../sim/bot';
import { LINEAGES } from '../sim/lineages';
import type { LineageId } from '../sim/trees';
import { wrap } from '../sim/layout';
import { idle, World } from '../sim/world';
import { createView } from '../view';
import { ChaseCamera } from '../view/camera';
import { frameOf } from '../view/stage-view';
import * as THREE from 'three';
import type { LabContext, LabScene } from './lab';

export async function create({ pipeline, camera, params }: LabContext): Promise<LabScene> {
  const num = (k: string, d: number) => Number(params.get(k) ?? d);
  const lineage = (params.get('l') ?? 'luca') as LineageId;
  const genome = (params.get('g') ?? '').split(',').filter(Boolean);
  const w = new World({ lineage, genome, seed: num('seed', 5), age: num('age', 0.3), start: num('day', 0.42), harm: 0 });
  const rng = new Rng(9), bot = new Bot(() => rng.next());
  bot.goal = LINEAGES[lineage].transitions[0]!.id;
  for (let i = 0; i < num('warm', 6) * 60; i++) w.step(num('still', 0) ? idle() : bot.act(w));
  if (params.has('cells')) for (w.stayTogether(); w.you.cells < num('cells', 1); ) { w.you.biomass = 1; w.step(idle()); }
  if (params.has('px')) Object.assign(w.you, { x: num('px', 0), z: num('pz', 0) });
  if (params.has('h')) w.you.y = w.layout.field.height(w.you.x, w.you.z) + num('h', 2);
  if (params.has('near')) {
    // Bring one animal in front of the camera.
    const c = w.creatures.find((q) => q.sp.id === params.get('near'));
    if (c) {
      Object.assign(w.you, { x: c.x + num('nx', 0), y: c.y + num('ny', 0), z: c.z + num('nz', c.size * 2) });
    }
  }
  // `use` does what a gene allows, `for` seconds long. `foe` brings a target within reach first.
  const able = w.abilities.find((a) => a.id === params.get('use'));
  const act = (n: number) => {
    const foe = w.creatures.find((q) => q.sp.id === params.get('foe'));
    if (foe) {
      const p = w.you, r = num('gap', 1.5) * w.traits.size + w.radius(foe);
      p.grace = 99;
      Object.assign(foe, { x: p.x + p.hx * r, y: p.y, z: p.z + p.hz * r, vx: 0, vy: 0, vz: 0, hx: -p.hz, hy: 0, hz: p.hx });
    }
    for (let i = 0; i < n * 60; i++) w.step({ ...idle(), hold: able!.posture ? able! : null, use: able!.strike && i === 0 ? able! : null, target: foe?.id ?? -2, link: params.get('use') === 'swap' ? (foe?.id ?? -2) : -2 });
  };
  if (able) act(num('for', 4));
  if (params.has('bio')) w.you.biomass = num('bio', 0.5);
  // `watch` puts the camera beside one animal and the player behind the camera.
  const seen = w.creatures.filter((q) => q.sp.id === params.get('watch'))[num('n', 0)];
  const eye = new THREE.Vector3(), look = new THREE.Vector3();
  if (seen) {
    const a = Math.atan2(seen.hz, seen.hx) + num('turn', 0.9), p = num('pitch', -0.14), d = num('zoom', 1) * 2 * seen.size;
    look.set(Math.cos(a) * Math.cos(p), Math.sin(p), Math.sin(a) * Math.cos(p));
    eye.copy(look).multiplyScalar(-d);
    Object.assign(w.you, { x: seen.x + eye.x - look.x * 9, y: seen.y + eye.y, z: seen.z + eye.z - look.z * 9 });
  }
  const view = await createView(pipeline, w);
  view.adopt(w, genome);
  const cam = new ChaseCamera(camera);
  const heading = Math.atan2(w.you.hz, w.you.hx);
  cam.yaw = params.has('yaw') ? num('yaw', 0) : heading + num('turn', 0.5);
  cam.pitch = num('pitch', -0.16);
  cam.zoom = num('zoom', 1);
  cam.aside = num('aside', 0);
  const pain = new THREE.Color(1, 0.3, 0.1);
  return {
    frame(t, dt) {
      if (num('live', 0)) w.step(bot.act(w));
      const mood = { lag: 0, time: t, dt, divide: num('divide', 0), pain: num('pain', 0), painTint: pain };
      view.update(w, camera, mood);
      for (let i = 0; i < 3; i++) cam.update(w, view.pos, view.framing, 1, t);
      if (seen) {
        const at = new THREE.Vector3(view.pos.x + wrap(seen.x - w.you.x, w.tile), seen.y + num('up', 0) * seen.size, view.pos.z + wrap(seen.z - w.you.z, w.tile));
        camera.position.copy(at).add(eye);
        camera.position.y = Math.max(camera.position.y, w.layout.field.height(camera.position.x, camera.position.z) + 0.3);
        camera.lookAt(at);
        camera.updateMatrixWorld();
        cam.focus = Math.max(0.3, camera.position.distanceTo(at) - seen.size * 0.15);
        view.update(w, camera, mood);
        view.env.update(camera, at, t, cam.focus);
        return frameOf(view, camera, t, cam.focus, 0, cam.depthOfField);
      }
      view.update(w, camera, mood);
      view.env.update(camera, view.pos, t, cam.focus);
      return frameOf(view, camera, t, cam.focus, 0, cam.depthOfField);
    },
  };
}
