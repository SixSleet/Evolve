/** Everybody on the map as they are drawn: they grow up, turn, catch fire when new genes reach them, and fade when they die. */
import { wrap } from '../../sim/layout';
import type { News, Realm, Unit } from '../../sim/realm/realm';
import type { Ground } from './ground';
import type { MapCamera } from './map-camera';

export interface Body {
  u: Unit;
  /** Where it is drawn. */
  x: number;
  y: number;
  z: number;
  /** Where it looks, and how fast it turns. */
  h: number;
  bend: number;
  /** How fast it moves. */
  v: number;
  /** Runs on while it moves. */
  phase: number;
  /** 0..1 */
  grown: number;
  /** Whether you can see it, 0..1. */
  seen: number;
  /** 1 at the moment new genes reach it, and the seconds until then. */
  flash: number;
  due: number;
  /** Seconds since it died. */
  gone: number;
  starved: boolean;
  /** Seconds since something bit it, and how hard it is at it itself. */
  hurt: number;
  bite: number;
}

/** Seconds a dead one is still there, and those in which one grows up. */
const FADE = 1.1, RAISE = 2.6;
/** Units a second at which new genes run through a species. */
const SWEEP = 90;

export class Crowd {
  readonly list: Body[] = [];
  private readonly by = new Map<number, Body>();
  private turn = 0;

  /** `floats` says how high somebody is above whatever is below: their own share of it, 0..1, is given. */
  constructor(private readonly ground: Ground, private readonly floats: (lift: number, c: number) => number, private readonly onTop: (c: number) => boolean) {}

  private meet(u: Unit, r: Realm, fresh: boolean): Body {
    const b: Body = { u, x: u.x, y: this.height(u), z: u.z, h: u.h, bend: 0, v: 0, phase: u.seed * 40, grown: fresh && r.time - u.born < 1 ? 0.35 : 1, seen: r.mine(u.c) || r.sees(u.x, u.z) ? 1 : 0, flash: 0, due: 0, gone: 0, starved: false, hurt: 9, bite: 0 };
    this.by.set(u.id, b);
    this.list.push(b);
    return b;
  }
  private height(u: Unit): number {
    return (this.onTop(u.c) ? this.ground.top(u.x, u.z) : this.ground.floor(u.x, u.z)) + this.floats(u.lift, u.c);
  }

  /** `dt`: time in the world, `real`: time in front of the screen. */
  update(r: Realm, cam: MapCamera, dt: number, real: number): void {
    const { size } = r, first = !this.list.length, step = this.turn++ % 6;
    for (const u of r.units) if (!this.by.has(u.id)) this.meet(u, r, !first);
    let n = 0;
    for (const b of this.list) {
      const { u } = b;
      if (u.dead) b.gone += real;
      if (b.gone > FADE) {
        this.by.delete(u.id);
        continue;
      }
      this.list[n++] = b;
      const k = 1 - Math.exp(-dt * 7);
      if (!u.dead) {
        const turn = wrap(u.h - b.h, Math.PI * 2) * k;
        b.h += turn;
        b.bend += ((dt > 0 ? turn / dt : 0) - b.bend) * (1 - Math.exp(-dt * 5));
        b.v += (Math.hypot(u.vx, u.vz) - b.v) * k;
        b.phase += dt * (1.1 + 0.62 * b.v);
        b.y += (this.height(u) - b.y) * (1 - Math.exp(-dt * 4));
        b.hurt = r.time - u.hit;
        const at = u.foe && !u.foe.dead ? u.foe : null;
        b.bite += ((at && Math.hypot(wrap(at.x - u.x, size), wrap(at.z - u.z, size)) < 2.8 ? 1 : 0) - b.bite) * (1 - Math.exp(-dt * 8));
      }
      const go = u.dead ? 0 : r.ahead;
      b.x = u.x + u.vx * go + size * Math.round((cam.at.x - u.x) / size);
      b.z = u.z + u.vz * go + size * Math.round((cam.at.z - u.z) / size);
      b.grown = Math.min(1, b.grown + dt / RAISE);
      if (r.mine(u.c)) b.seen = 1;
      else if (u.id % 6 === step) b.seen += ((r.sees(u.x, u.z) ? 1 : 0) - b.seen) * Math.min(1, real * 24);
      if (b.due > 0 && (b.due -= real) <= 0) b.flash = 1;
      b.flash = Math.max(0, b.flash - real / 1.1);
    }
    this.list.length = n;
  }

  /** New genes run through everybody of a species, from the middle of the picture or from where they are most. */
  sweep(r: Realm, c: number, cam: MapCamera): number {
    const from = r.mine(c) ? { x: cam.at.x, z: cam.at.z } : r.places[r.n[c]!.indexOf(Math.max(...r.n[c]!))] ?? { x: 0, z: 0 };
    let last = 0;
    for (const b of this.list) if (b.u.c === c && !b.gone) {
      b.due = 0.02 + r.apart(b.u, from) / SWEEP;
      last = Math.max(last, b.due);
    }
    return last;
  }
  tell(n: News): void {
    if (n.t === 'starved') {
      const b = this.by.get(n.u.id);
      if (b) b.starved = true;
    }
  }
  clear(): void {
    this.list.length = 0;
    this.by.clear();
  }
  of(id: number): Body | undefined {
    return this.by.get(id);
  }
}
/** 1 while alive, then on its way to 0. */
export const left = (b: Body): number => (b.gone ? Math.max(0, 1 - b.gone / FADE) : 1);
