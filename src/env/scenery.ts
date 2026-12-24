import * as THREE from 'three';
import { restPose, type CreatureModel, type Pose } from '../bio/creature';
import { Flock, Sight, softAt, type Maker } from '../bio/flock';
import { Rng } from '../core/rng';
import { globals } from '../gfx/globals';
import type { LitHooks } from '../gfx/lit';
import type { Pipeline } from '../gfx/pipeline';
import { onClear, wrap, type Layout } from '../sim/layout';
import { alignUp } from './scatter';
import { Stones, type Prop, type StoneOptions } from './stones';

export interface Place {
  x: number;
  y: number;
  z: number;
  size: number;
  spin: number;
}

const UP = new THREE.Vector3(0, 1, 0);

/** What lies on the ground of a stage and what grows there, drawn each frame with as much detail as it needs. */
export class Scenery {
  readonly sight = new Sight();
  private readonly stones: { s: Stones; items: Prop[] }[] = [];
  private readonly growths: { flock: Flock; poses: Pose[]; home: THREE.Vector3[]; stir?: (p: Pose, time: number, i: number) => void }[] = [];
  private readonly n = new THREE.Vector3();
  private readonly tile: number;

  constructor(private readonly pipeline: Pipeline, private readonly scene: THREE.Scene, private readonly layout: Layout, private readonly light: LitHooks, readonly rng = new Rng(77)) {
    this.tile = layout.field.size;
  }

  /** Turned by `spin` and upright, or leaning with the ground as far as `lean` says. */
  stand(x: number, z: number, lean: number, spin: number): THREE.Quaternion {
    this.layout.field.normal(x, z, this.n);
    return alignUp(this.n.clone().lerp(UP, 1 - lean).normalize(), spin);
  }

  async stone(name: string, capacity: number, o: StoneOptions, fill: (s: Stones) => Prop[]): Promise<void> {
    const s = await Stones.create(this.scene, name, this.light, capacity, o);
    this.stones.push({ s, items: fill(s) });
  }

  grow(make: () => CreatureModel, places: Place[], texture = 512, lean = 0.4): Promise<void> {
    return this.lay(softAt(make), places, { texture, lean });
  }

  /** Bodies that stay where they are. `set` changes how each of them lies, `stir` moves it a little every frame. */
  async lay(make: Maker, spots: readonly Place[], o: { texture?: number; lean?: number; set?: (p: Pose, q: Place, i: number) => void; stir?: (p: Pose, time: number, i: number) => void } = {}): Promise<void> {
    if (!spots.length) return;
    // Copies: the simulation goes by the originals.
    const { rng } = this, places = spots.map(({ x, y, z, size, spin }): Place => ({ x, y, z, size, spin }));
    const flock = await Flock.create(this.pipeline, this.scene, make, places.length, { ...this.light, cut: true, land: true }, o.texture ?? 512);
    const poses = places.map((q, i) => {
      const pose = restPose();
      pose.amp = 0;
      pose.size = q.size;
      pose.quat.copy(this.stand(q.x, q.z, o.lean ?? 0.4, q.spin));
      pose.tint.setRGB(0.82 + 0.36 * rng.next(), 0.84 + 0.32 * rng.next(), 0.82 + 0.36 * rng.next());
      o.set?.(pose, q, i);
      return pose;
    });
    this.growths.push({ flock, poses, home: places.map((q) => new THREE.Vector3(q.x, q.y, q.z)), ...(o.stir ? { stir: o.stir } : {}) });
  }

  /** Every `of`th thing of a kind that the simulation knows about. */
  planted(kind: string, of: number, k: number): Place[] {
    return this.layout.rocks.filter((r) => r.kind === kind && r.variant % of === k);
  }

  /** Loose growth in clumps, on ground between two heights and not inside a rock. */
  strewn(count: number, size: [number, number], clump: number, min = -1e9, max = 1e9): Place[] {
    const { rng, tile } = this, { field, rocks } = this.layout;
    const out: Place[] = [];
    let cx = 0, cz = 0;
    for (let i = 0; i < count; i++) {
      if (i % 7 === 0)
        for (let t = 0; t < 30; t++) {
          cx = rng.range(-tile / 2, tile / 2);
          cz = rng.range(-tile / 2, tile / 2);
          const h = field.height(cx, cz);
          if (h > min && h < max) break;
        }
      const x = cx + rng.gauss() * clump, z = cz + rng.gauss() * clump, y = field.height(x, z);
      if (y > max || onClear(this.layout, x, z, 0.5) || rocks.some((r) => r.r > 0 && Math.hypot(wrap(x - r.x, tile), wrap(z - r.z, tile)) < r.r * 0.9)) continue;
      out.push({ x, y: y - 0.02, z, size: size[0] + (size[1] - size[0]) * rng.next() ** 1.7, spin: rng.range(0, 6.28) });
    }
    return out;
  }

  draw(camera: THREE.PerspectiveCamera): void {
    const { sight, tile } = this, mid = globals.uEye.value;
    sight.look(camera, this.pipeline.height);
    for (const { s, items } of this.stones) s.draw(items, sight, tile);
    for (const g of this.growths) {
      g.flock.begin();
      g.poses.forEach((pose, i) => {
        const q = g.home[i]!;
        g.stir?.(pose, globals.uTime.value, i);
        pose.pos.set(mid.x + wrap(q.x - mid.x, tile), q.y, mid.z + wrap(q.z - mid.z, tile));
        g.flock.add(pose, sight);
      });
      g.flock.end();
    }
  }

  dispose(): void {
    for (const { s } of this.stones) s.dispose();
    for (const g of this.growths) g.flock.dispose();
  }
}
