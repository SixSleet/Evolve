/**
 * Plays the game without a screen. It only uses what a player can perceive: the scents within
 * its own senses, the state of its body, and the water around it. Tests use it to prove that
 * every road can be walked; the title screen uses it to keep the world alive.
 */
import { pathTo } from './genome';
import { idle, type Input, type World } from './world';
import { TREES } from './trees';
import type { Transition } from './lineages';
import { wrap } from './layout';

export class Bot {
  private heading = 0;
  private rise = 0;
  private timer = 0;
  private readonly input = idle();
  /** Set when the bot should work on this transition. */
  goal: string | null = null;
  /** Keeps to this height when set, instead of wherever feeding is best. */
  depth: number | null = null;

  constructor(private readonly rnd: () => number) {}

  act(w: World): Input {
    const p = w.you, t = w.traits, L = w.lineage, c = w.here;
    const i = this.input;
    i.act = false;
    i.burst = false;
    this.timer -= 1 / 60;
    if (this.timer <= 0) {
      // With nothing to follow, long straight stretches find more than turning about.
      const lost = !w.scents.some((s) => s.kind === 'food' || s.kind === 'fuel');
      this.timer = (2 + this.rnd() * 4) * (lost ? 2.5 : 1);
      this.heading += (this.rnd() - 0.5) * (lost ? 1.1 : 1.8);
      this.rise = (this.rnd() - 0.5) * 0.5;
    }
    let x = Math.cos(this.heading) * 0.8, y = this.rise, z = Math.sin(this.heading) * 0.8;
    const floor = w.layout.field.height(p.x, p.z);
    const h = p.y - floor;
    const micro = w.stage.micro;
    const deed = w.deeds.find((d) => d.t.id === this.goal && d.progress < 1)?.t.deed;
    const add = (tx: number, ty: number, tz: number, k: number) => {
      const dx = wrap(tx - p.x, w.tile), dy = ty - p.y, dz = wrap(tz - p.z, w.tile);
      const d = Math.hypot(dx, dy, dz) || 1;
      x += (dx / d) * k;
      y += (dy / d) * k;
      z += (dz / d) * k;
      return d;
    };

    const rich = p.energy / w.body.storage;
    const want = { food: p.pool < 30 ? 2.4 : 0.9, fuel: rich < 0.85 ? 2.2 : 0.6 };
    let eaten = false;
    for (const s of w.scents) {
      if (s.kind === 'food' && !eaten) {
        eaten = true;
        const d = add(s.x, s.y, s.z, want.food + (rich < 0.4 ? 1.5 : 0));
        if (!micro && d < t.size * 1.1) i.act = p.bite <= 0;
        if (!micro && d < t.size * 6 && p.stamina > 0.5) i.burst = true;
      } else if (s.kind === 'fuel') add(s.x, s.y, s.z, want.fuel);
      else if (s.kind === 'deed' && deed && (deed.kind === 'engulf' || deed.kind === 'swallowed')) add(s.x, s.y, s.z, 4);
      else if (s.kind === 'deed' && deed?.kind === 'hunt' && !eaten && p.health > w.body.maxHealth * 0.35) {
        eaten = true;
        const d = add(s.x, s.y, s.z, 4);
        if (d < t.size * 1.2 + 1) i.act = p.bite <= 0;
        if (d < t.size * 6 && p.stamina > 0.4) i.burst = true;
      }
    }

    // Keep to livable water.
    if (c.temperature > t.heat - 6) y += 0, (x = -x * 0.2), this.flee(w, i);
    const free = this.depth === null;
    if (!free) y += Math.max(-2.5, Math.min(2.5, (this.depth! - p.y) * 0.25));
    else if (L.light) {
      const best = this.lightHeight(w);
      y += Math.max(-1.6, Math.min(1.6, (best - p.y) * 0.12));
    }
    if (L.oxygen === 'poison') {
      if (c.oxygen > t.oxygen * 0.85 && !(deed?.kind === 'engulf' && p.health > 50)) {
        const e = 9;
        const f = w.layout.field;
        const gx = f.height(p.x + e, p.z) - f.height(p.x - e, p.z), gz = f.height(p.x, p.z + e) - f.height(p.x, p.z - e);
        const l = Math.hypot(gx, gz) || 1;
        x -= (gx / l) * 2.6;
        z -= (gz / l) * 2.6;
        y -= 1.6;
      }
    } else if (micro && !L.light && free && h > 16) y -= 0.7;
    if (L.graze && free && deed?.kind !== 'float') y = -0.8;
    else if (!micro && !deed && free) {
      if (h > t.size * 5) y -= 0.5;
      if (h < t.size * 0.6 && t.swim > 0.5) y += 0.4;
    }
    if (w.stage.id === 'reef') {
      if (c.oxygen < 0.6) y += 1.8;
      if (t.lungs > 0.3 && (p.oxygen < 0.55 || deed?.kind === 'gulp')) y += 3;
    }
    if (w.stage.id === 'delta') this.delta(w, (a, b, q) => { x += a; y += b; z += q; }, deed?.kind === 'walk');
    else if (deed?.kind === 'walk') { x *= 1.5; y = -1; z *= 1.5; }
    if (deed?.kind === 'rise') { y += 6; }
    if (deed?.kind === 'strand') { y += 6; }
    if (deed?.kind === 'settle') { y = h > t.size * 1.6 ? -4 : -0.6; }
    if (deed?.kind === 'float') { y += h < t.size * 4 ? 3 : 0.2; }

    // Danger beats everything else.
    let hide = false;
    for (const s of w.scents) {
      if (s.kind !== 'danger') continue;
      const dx = wrap(p.x - s.x, w.tile), dy = p.y - s.y, dz = wrap(p.z - s.z, w.tile);
      const d = Math.hypot(dx, dy, dz) || 1;
      const near = s.strength > 0.5 || d < t.size * 3 + 3;
      const k = near ? 7 * s.strength : 1.6 * s.strength;
      if (deed?.kind === 'swallowed') continue;
      if (deed?.kind === 'evade' && d > t.size * 3) continue;
      // Slip sideways: long hunters turn slowly. Pick the side away from where it is looking.
      const c0 = w.creatures.find((q) => q.x === s.x && q.z === s.z);
      const side = c0 && c0.hx * dz - c0.hz * dx < 0 ? -1 : 1;
      const slip = d < 16 ? 1.3 : 0.4;
      x += (dx / d) * k - (dz / d) * k * slip * side;
      y += (dy / d) * k * 0.7;
      z += (dz / d) * k + (dx / d) * k * slip * side;
      if (d < 26 && !micro && s.strength > 0.3) hide = true;
      if (near && p.stamina > 0.1 && !(micro && s.strength < 0.7)) i.burst = true;
    }
    if (hide) {
      let best = 30, bx = 0, bz = 0;
      for (const r of w.layout.rocks) {
        if (r.r < t.size * 0.3) continue;
        const dx = wrap(r.x - p.x, w.tile), dz = wrap(r.z - p.z, w.tile), d = Math.hypot(dx, dz);
        if (d < best) [best, bx, bz] = [d, dx, dz];
      }
      if (best < 30) {
        x += (bx / best) * 3;
        z += (bz / best) * 3;
        y -= 1;
      }
    }
    const n = Math.hypot(x, y, z) || 1;
    i.mx = x / n;
    i.my = y / n;
    i.mz = z / n;
    return i;
  }

  private flee(w: World, i: Input): void {
    // Out of the scalding core, away from the nearest plume axis.
    let best = 1e9, bx = 0, bz = 0;
    for (const q of w.layout.plumes) {
      const dx = wrap(w.you.x - q.x, w.tile), dz = wrap(w.you.z - q.z, w.tile);
      const d = Math.hypot(dx, dz);
      if (d < best) [best, bx, bz] = [d, dx / (d || 1), dz / (d || 1)];
    }
    this.heading = Math.atan2(bz, bx);
    this.timer = 0.6;
    i.burst = w.you.stamina > 0.2;
  }

  private lightHeight(w: World): number {
    // As high as sunscreen allows.
    const p = w.you;
    let best = p.y, score = -1e9;
    for (let y = 6; y < w.stage.ceiling - 2.5; y += 4) {
      const q = w.at(p.x, y, p.z);
      const s = q.light * 3 - Math.max(0, q.uv * 15 - 1.4) * (1 - w.traits.shade) * 1.2 - Math.abs(y - p.y) * 0.004;
      if (s > score) [score, best] = [s, y];
    }
    return w.clock.sun < 0 ? Math.min(best, w.stage.ceiling * 0.35) : best;
  }

  private delta(w: World, push: (x: number, y: number, z: number) => void, walking: boolean): void {
    const p = w.you, F = w.layout.field, e = 5;
    const gx = F.height(p.x + e, p.z) - F.height(p.x - e, p.z), gz = F.height(p.x, p.z + e) - F.height(p.x, p.z - e);
    const l = Math.hypot(gx, gz) || 1;
    const hunts = w.scents.some((s) => s.kind === 'food');
    const land = w.lineage.id === 'arachnid';
    const dry = p.moisture < 0.45 || (w.here.water === 0 && p.oxygen < 0.35);
    let up = 0;
    if (walking) up = p.moisture > 0.25 && p.oxygen > 0.2 ? 5 : -5;
    else if (dry) up = -6;
    else if (land && !hunts) up = p.moisture > 0.8 ? 2.2 : 0;
    // A fish that lies aground wriggles back to the channel.
    else if (!land && (w.here.water === 0 || (p.onLand && w.traits.support < 0.3 && !hunts))) up = -3;
    push((gx / l) * up, w.here.water && p.oxygen < 0.6 ? 2.5 : w.here.water && w.layout.field.height(p.x, p.z) < -3 ? -0.2 : 0, (gz / l) * up);
  }

  /** Mutation to pick: straight towards the goal, then whatever keeps it alive. */
  choose(w: World, genome: readonly string[], offered: readonly string[], target: Transition): string | null {
    const tree = TREES[w.lineage.id];
    const path = pathTo(tree, target.needs);
    const onPath = offered.filter((id) => path.includes(id));
    const barred = (id: string) => {
      const m = tree.nodes.find((n) => n.id === id)!;
      return path.some((q) => !genome.includes(q) && (m.excludes?.includes(q) || tree.nodes.find((n) => n.id === q)!.excludes?.includes(id)));
    };
    if (onPath.length) return onPath[0]!;
    const free = offered.filter((id) => !barred(id));
    return free[0] ?? null;
  }
}
