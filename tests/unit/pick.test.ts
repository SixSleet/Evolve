import * as THREE from 'three';
import { beforeAll, describe, expect, it } from 'vitest';
import type { LineageId } from '../../src/sim/trees';
import { World } from '../../src/sim/world';
import { pick } from '../../src/view/pick';

const W = 1600, H = 900;
beforeAll(() => void Object.assign(globalThis, { innerWidth: W, innerHeight: H }));

/** A body `up` above the bottom, seen from the usual distance and angle. */
function scene(id: LineageId, up: number, tilt = 0.42) {
  const w = new World({ lineage: id, genome: [], seed: 5, age: 0.3, start: 0.4 });
  w.creatures.length = w.particles.length = 0;
  w.layout.rocks.length && Object.assign(w, { layout: { ...w.layout, rocks: [] } });
  w.you.y = w.layout.field.height(w.you.x, w.you.z) + up;
  const camera = new THREE.PerspectiveCamera(42, W / H, 0.05, 600), body = new THREE.Vector3(w.you.x, w.you.y, w.you.z);
  const far = w.traits.size * 13;
  // Yaw 0: the lens looks along +x, so +z is to the right.
  camera.position.set(body.x - Math.cos(tilt) * far, body.y + Math.sin(tilt) * far, body.z);
  camera.lookAt(body);
  camera.updateMatrixWorld();
  const at = (dx: number, dy: number) => {
    const t = pick(w, camera, body, W / 2 + dx, H / 2 - dy, 'place')!.thing;
    if (t.kind !== 'place') throw new Error('not a place');
    return { ahead: t.x - body.x, up: t.y - body.y, right: t.z - body.z };
  };
  return { w, at };
}

describe('where a click leads', () => {
  it.each(['luca', 'cyano', 'chordate', 'fish'] as LineageId[])('%s in open water: up on the screen is up in the water', (id) => {
    const { at } = scene(id, 25);
    const up = at(0, 260), down = at(0, -260), right = at(400, 0);
    expect(up.up).toBeGreaterThan(Math.abs(up.ahead) * 1.5);
    expect(up.up).toBeGreaterThan(2);
    expect(down.up).toBeLessThan(-Math.abs(down.ahead) * 1.5);
    expect(right.right).toBeGreaterThan(4);
    expect(Math.abs(right.up)).toBeLessThan(right.right * 0.15);
    expect(Math.abs(right.ahead)).toBeLessThan(right.right * 0.15);
  });
  it('close to the bottom: further up the screen is further away', () => {
    const { at } = scene('luca', 1.5);
    const far = at(0, 200), right = at(400, 0);
    expect(far.ahead).toBeGreaterThan(8);
    expect(right.right).toBeGreaterThan(4);
    expect(Math.abs(right.ahead)).toBeLessThan(right.right * 0.4);
  });
  it('close to the bottom, the top of the picture still leads up', () => {
    const { at } = scene('luca', 1.5), up = at(0, 440);
    expect(up.up).toBeGreaterThan(up.ahead * 0.8);
  });
  it.each([1.5, 5, 9, 25])('moves smoothly with the pointer, %s above the bottom', (up) => {
    const { at } = scene('luca', up);
    let last = at(0, -430);
    for (let y = -425; y <= 440; y += 5) {
      const now = at(0, y);
      expect(Math.hypot(now.ahead - last.ahead, now.up - last.up)).toBeLessThan(9);
      last = now;
    }
  });
  it('walkers go to the ground they are shown', () => {
    const { w, at } = scene('animal', 0.4), t = at(300, 100);
    expect(t.ahead).toBeGreaterThan(1);
    expect(t.right).toBeGreaterThan(2);
    expect(w.traits.swim).toBeLessThan(0.3);
  });
});
