/** Any stage as the game shows it, with the bot playing for a while first. */
import { Rng } from '../core/rng';
import { Bot } from '../sim/bot';
import { LINEAGES } from '../sim/lineages';
import type { LineageId } from '../sim/trees';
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
  if (params.has('bio')) w.you.biomass = num('bio', 0.5);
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
      view.update(w, camera, mood);
      view.env.update(camera, view.pos, t, cam.focus);
      return frameOf(view, camera, t, cam.focus);
    },
  };
}
