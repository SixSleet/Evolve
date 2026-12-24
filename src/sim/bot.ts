/**
 * Plays the game without a screen. It only uses what a player can perceive: the scents within
 * its own senses, the state of its body, and the water around it. Tests use it to prove that
 * every road can be walked; the title screen uses it to keep the world alive.
 */
import { idle, type Creature, type Input, type World } from './world';
import type { Transition } from './lineages';
import { wrap } from './layout';
import { take, type Run } from './run';
import { isLetter, nextSteps, route } from './web/rules';

/** So many of a family go for something larger than themselves. */
export const PACK = 5;

export class Bot {
  private heading = 0;
  private rise = 0;
  private timer = 0;
  private readonly input = idle();
  /** Seconds it has pushed against something, seconds left of going another way, and which way that is. */
  private stuck = 0;
  private detour = 0;
  private other = 0;
  /** Which side it passes stones on. */
  private side = 0;
  /** Seconds until it looks for fresh ground again. */
  private look = 0;
  /** Called the others close in the step before. */
  private held = false;
  /** Set when the bot should work on this transition. */
  goal: string | null = null;
  /** Keeps to this height when set, instead of wherever feeding is best. */
  depth: number | null = null;

  constructor(private readonly rnd: () => number) {}

  act(w: World): Input {
    const p = w.you, t = w.traits, L = w.lineage, c = w.here;
    const i = this.input;
    i.act = i.burst = i.close = false;
    i.prey = -2;
    this.timer -= 1 / 60;
    if (this.timer <= 0) {
      // With nothing to follow, long straight stretches find more than turning about.
      const lost = !w.scents.some((s) => s.kind === 'food' || s.kind === 'fuel');
      this.timer = (2 + this.rnd() * 4) * (lost ? 2.5 : 1);
      this.heading += (this.rnd() - 0.5) * (lost ? 1.1 : 1.8);
      this.rise = (this.rnd() - 0.5) * 0.5;
    }
    if (L.graze) this.pasture(w);
    else if (!w.scents.some((s) => s.kind === 'food' || s.kind === 'fuel')) this.roam(w);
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
    const want = { food: w.family.some((q) => q.pool < w.body.matter * 0.7) ? 2.4 : 0.9, fuel: rich < 0.85 ? 2.2 : 0.6 };
    let eaten = false;
    // Nobody goes for something larger than itself without company.
    const mark = deed?.kind === 'hunt' && p.health > w.body.maxHealth * 0.35 && (deed.ratio < 1 || w.family.length >= PACK) ? this.game(w) : null;
    for (const s of w.scents) {
      if (s.kind === 'food' && !eaten && !mark) {
        eaten = true;
        const d = add(s.x, s.y, s.z, want.food + (rich < 0.4 ? 1.5 : 0));
        // Too large to go down whole? Then it takes a bite first.
        if (micro ? t.bite > 0 && d < t.size * 1.6 : d < t.size * 1.1) i.act = p.bite <= 0;
        if (!micro && d < t.size * 6 && p.stamina > 0.5) i.burst = true;
      } else if (s.kind === 'fuel') add(s.x, s.y, s.z, want.fuel);
      else if (s.kind === 'deed' && deed && (deed.kind === 'engulf' || deed.kind === 'swallowed')) add(s.x, s.y, s.z, 4);
    }
    if (mark) {
      const d = add(mark.x, mark.y, mark.z, 4);
      if (!w.fits(mark)) i.prey = mark.id;
      if (d < t.size * 1.2 + 1) i.act = p.bite <= 0;
      if (d < t.size * 6 && p.stamina > 0.4) i.burst = true;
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
      if (s.kind !== 'danger' || (mark && s.of === mark)) continue;
      const dx = wrap(p.x - s.x, w.tile), dy = p.y - s.y, dz = wrap(p.z - s.z, w.tile);
      const d = Math.hypot(dx, dy, dz) || 1;
      const near = s.strength > 0.5 || d < t.size * 3 + 3;
      const k = near ? 7 * s.strength : 1.6 * s.strength;
      if (deed?.kind === 'swallowed') continue;
      if (deed?.kind === 'evade' && d > t.size * 3) continue;
      // Slip sideways: long hunters turn slowly. Pick the side away from where it is looking.
      const c0 = s.of;
      const side = c0 && c0.hx * dz - c0.hz * dx < 0 ? -1 : 1;
      const slip = d < 16 ? 1.3 : 0.4;
      x += (dx / d) * k - (dz / d) * k * slip * side;
      y += (dy / d) * k * 0.7;
      z += (dz / d) * k + (dx / d) * k * slip * side;
      if (d < 26 && !micro && s.strength > 0.3) hide = true;
      if (near && p.stamina > 0.1 && !(micro && s.strength < 0.7)) i.burst = true;
    }
    // Enough of them: close ranks and hold still.
    if (deed?.kind === 'cells' && w.family.length >= deed.count) {
      i.close = true;
      x *= 0.1;
      y *= 0.1;
      z *= 0.1;
    }
    // A hunter takes aim: out of its line, all at once, when it can no longer turn.
    if (w.hunters.some((q) => (q.poise > 0 && q.poise < 0.2) || q.lunge > 0.4) && w.flock.wait <= 0) i.close = !this.held;
    this.held = i.close;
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
    if (!i.close && deed?.kind !== 'swallowed' && deed?.kind !== 'engulf') [x, z] = this.pass(w, x, z);
    const n = Math.hypot(x, y, z) || 1;
    i.mx = x / n;
    i.my = y / n;
    i.mz = z / n;
    return i;
  }

  /** Of all the prey that counts for the next step the easiest: close by, slow, soon dead, and the one it is after already. */
  private game(w: World): Creature | null {
    const { you: p, traits: t } = w;
    let best: Creature | null = null, least = 1e9;
    for (const s of w.scents) {
      const c = s.kind === 'deed' ? s.of : undefined;
      if (!c) continue;
      const fast = (c.sp.speed * c.sp.burst) / (t.speed * t.burst), secs = w.fits(c) || !t.bite ? 0 : c.health / (t.bite * (1 - w.armour(c)) * w.family.length);
      const cost = w.dist(c, p) * (fast > 0.9 ? 1 + 2 * fast : 1) + secs * t.speed - (c.id === this.after ? 9 : 0);
      if (cost < least) [least, best] = [cost, c];
    }
    this.after = best?.id ?? -1;
    return best;
  }
  private after = -1;

  /** Round what is in the way: past stones ahead on one side, and off in another direction when nothing moves any more. */
  private pass(w: World, x: number, z: number): [number, number] {
    const p = w.you, r = w.body.radius, dt = 1 / 60, m = Math.hypot(x, z);
    if (m < 0.05) return [x, z];
    if (this.detour > 0) {
      this.detour -= dt;
      return [Math.cos(this.other) * m, Math.sin(this.other) * m];
    }
    this.stuck = Math.hypot(p.vx, p.vz) < w.traits.speed * 0.2 && !p.handling ? this.stuck + dt : 0;
    if (this.stuck > 0.8) {
      this.stuck = 0;
      this.detour = 0.8 + this.rnd();
      this.other = this.heading = Math.atan2(z, x) + (this.side || 1) * (1.5 + this.rnd());
    }
    const far = r * 2 + w.traits.speed * 0.7;
    let near = far, nx = 0, nz = 0;
    for (const q of w.layout.rocks) {
      if (q.r <= 0) continue;
      const dx = wrap(q.x - p.x, w.tile), dz = wrap(q.z - p.z, w.tile);
      if (Math.abs(dx) > q.r + r + far || Math.abs(dz) > q.r + r + far) continue;
      const d = Math.hypot(dx, dz) || 1, gap = Math.hypot(dx, p.y - (q.y + q.r * 0.5), dz) - q.r - r;
      if (gap < near && (x * dx + z * dz) / (m * d) > 0.25) [near, nx, nz] = [gap, dx / d, dz / d];
    }
    if (near >= far) {
      this.side = 0;
      return [x, z];
    }
    this.side ||= nx * z - nz * x >= 0 ? 1 : -1;
    const k = Math.min(1, 1.25 - Math.max(0, near) / far), s = this.side * k * 1.6 * m;
    return [x * (1 - 0.7 * k) - nz * s, z * (1 - 0.7 * k) + nx * s];
  }

  /** Grazers head for where the mat is thick, and leave behind what they have eaten bare. */
  private pasture(w: World): void {
    if ((this.look -= 1 / 60) > 0) return;
    this.look = 1.2;
    const { x, z } = w.you;
    let best = -1e9, to = this.heading;
    for (let k = 0; k < 16; k++) {
      const a = (k / 16) * Math.PI * 2;
      let s = 0.4 * Math.cos(a - this.heading);
      for (const r of [3, 7, 13, 21]) s += w.mat[w.matCell(x + Math.cos(a) * r, z + Math.sin(a) * r)]! / (1 + r * 0.06);
      if (s > best) [best, to] = [s, a];
    }
    this.heading = to;
    this.timer = 3;
  }

  /** With nothing within its senses it follows the faintest trace of food, along the shore and round hunters instead of against them. */
  private roam(w: World): void {
    if ((this.look -= 1 / 60) > 0) return;
    this.look = 0.7;
    const p = w.you, F = w.layout.field, to = w.trail(), delta = w.stage.id === 'delta', legs = w.lineage.id === 'arachnid';
    const goal = to ? Math.atan2(wrap(to.z - p.z, w.tile), wrap(to.x - p.x, w.tile)) : this.heading;
    const shore = -w.clearance() - w.traits.size * 0.2;
    let best = -1e9, way = goal;
    for (let k = 0; k < 24; k++) {
      const a = goal + (k / 24) * Math.PI * 2;
      // Once it has chosen a way round, it stays with it.
      let s = Math.cos(a - goal) + 0.6 * Math.cos(a - this.heading);
      if (delta)
        for (const r of [4, 9, 15]) {
          const y = F.height(p.x + Math.cos(a) * r, p.z + Math.sin(a) * r);
          if (legs ? y < -1.5 : y > shore && w.traits.support < 0.3) s -= 2.4 / (1 + r * 0.12);
        }
      for (const q of w.scents) {
        if (q.kind !== 'danger') continue;
        const ahead = Math.cos(a - Math.atan2(wrap(q.z - p.z, w.tile), wrap(q.x - p.x, w.tile)));
        if (ahead > 0) s -= ahead * ahead * (0.6 + 1.6 * q.strength);
      }
      if (s > best) [best, way] = [s, a];
    }
    this.heading = way;
    this.timer = 2;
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

  /** What to do with the mutations there are: straight towards the goal, then letters around the body plan. */
  choose(run: Run, target: Transition): string[] {
    const now = structuredClone(run), out: string[] = [];
    while (now.points > 0) {
      const next = route(now, target.needs)?.[0] ?? nextSteps(now).find(isLetter);
      if (!next) break;
      take(now, next);
      out.push(next);
    }
    return out;
  }
}
