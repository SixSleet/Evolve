/**
 * The player's family of cells. Every one of them is drawn as what it is at this moment: it grows, pinches
 * in two, changes when new genes run through the family, falls ill and dies, while the others go on.
 */
import * as THREE from 'three';
import type { Filaments } from '../bio/filaments';
import type { Microbe } from '../bio/microbes';
import type { MicroWorld } from '../gfx/micro';
import type { Pipeline } from '../gfx/pipeline';
import { wrap } from '../sim/layout';
import type { Player, World } from '../sim/world';
import { Actor, SHUT, smooth } from './actor';
import { breakAt, GROWTH, halves } from './fission';
import { Leaver } from './leaver';
import { microBody, type MicroBody } from './micro-body';
import { Follow, type Anchor, type Mood } from './stage-view';

const X = new THREE.Vector3(1, 0, 0);
const tv = new THREE.Vector3();
const FLASH = new THREE.Color(0.5, 0.85, 1.3);
/** Seconds in which a daughter takes on the body her genes give her, and in which a young colony grows up. */
const CHANGE = 2.4, RAISE = 5;
/** Size of a young colony next to its parent when it leaves. */
const BUD = 0.3;
/** Seconds a dead cell takes to come apart, those that swim off stay in the picture, and how many of those there are at most. */
const FADE = 0.7, LEAVE = 5, LEAVERS = 6;
/** Units per second at which new genes run through the family, and the seconds within which everyone has them. */
const SWEEP = 6, LAST = 1.6;
/** Distance of the lens from a body, in sizes of the body. */
const lensFor = (b: MicroBody) => 7 + b.form.halfAxis * 2.6 * b.scale;

/** One of them, as drawn. */
interface Member {
  p: Player;
  actor: Actor;
  /** Where it was drawn last, and from where the body is to where it is drawn: they differ right after a birth. */
  at: THREE.Vector3;
  slip: THREE.Vector3;
  /** Drawn size, 1 when grown up. */
  grown: number;
  detail: number;
  /** Births the picture has shown. */
  young: number;
  /** The body its new genes give it, the seconds until they show, and those they take. */
  next: MicroBody | null;
  due: number;
  secs: number;
  flash: number;
  meal: number;
  /** Seconds since it died. */
  gone: number;
}

export class MicroFamily {
  /** Where the one that leads is, and what the lens follows. */
  readonly follow = new Follow();
  /** Distance of the lens, in sizes of the body. */
  reach = 7;
  private readonly members = new Map<number, Member>();
  /** On their way out of the picture: daughters there was no room for. */
  private leavers: { way: Leaver; actor: Actor }[] = [];
  /** Actors out of work. Making new ones takes longer. */
  private readonly spare: Actor[] = [];
  private body: MicroBody | null = null;
  /** Size of a grown body as drawn: it follows when the genes change it. */
  private size = NaN;

  constructor(private readonly pipeline: Pipeline, private readonly scene: THREE.Scene, private readonly world: MicroWorld) {}

  private actor(b: MicroBody, hue: number, seed: number): Actor {
    let a = this.spare.pop();
    if (!a) {
      a = new Actor(this.pipeline, this.world, b, true);
      this.scene.add(a.cell.mesh);
    }
    return a.begin(b, hue, seed);
  }
  private release(a: Actor): void {
    a.hide();
    this.spare.push(a);
  }
  private member(p: Player, actor: Actor): Member {
    const m: Member = { p, actor, at: new THREE.Vector3(), slip: new THREE.Vector3(), grown: 1, detail: 0.25, young: p.young, next: null, due: 0, secs: 0, flash: 0, meal: 1, gone: 0 };
    this.members.set(p.id, m);
    return m;
  }

  /** The family has these genes now. With `secs` the change runs from the one that leads to the others. */
  adopt(w: World, genome: readonly string[], secs: number, from?: MicroFamily): void {
    const body = (this.body = microBody(w.lineage.id, genome)), lead = this.members.get(w.you.id);
    if (from && !this.members.size) {
      // They arrive as what they were, and lie as they lay around the one that leads.
      const was = [...from.members.values()].filter((m) => !m.gone).sort((a, b) => a.at.distanceToSquared(from.follow.pos) - b.at.distanceToSquared(from.follow.pos)), you = w.you;
      for (const [i, p] of w.family.entries()) {
        const old = was[i];
        if (!old) break;
        const m = this.member(p, this.actor(old.actor.body, p.hue, p.id).like(old.actor));
        m.actor.stuff.copy(old.actor.stuff);
        m.grown = old.grown;
        if (i) m.slip.copy(old.at).sub(was[0]!.at).sub(tv.set(wrap(p.x - you.x, w.tile), p.y - you.y, wrap(p.z - you.z, w.tile)));
      }
      Object.assign(this, { size: w.traits.size, reach: from.reach });
    }
    for (const m of this.members.values()) {
      m.next = secs ? body : null;
      m.secs = secs;
      m.due = lead ? Math.min(LAST, m.at.distanceTo(lead.at) / SWEEP / w.traits.size) : 0;
      if (!secs) m.actor.become(body);
    }
    if (secs && !Number.isNaN(this.size)) return;
    this.size = w.traits.size;
    this.reach = this.wide(w);
    for (const m of this.members.values()) m.grown = 1;
  }
  /** How far off the lens should be: far enough for all of them. */
  private wide(w: World): number {
    return Math.max(lensFor(this.body!), 1.95 * w.flock.loose);
  }

  /** Who has divided, who is new, and who is no longer there. */
  private roll(w: World, anchor: Anchor): void {
    const { members } = this, body = this.body!;
    for (const m of [...members.values()]) {
      if (m.gone || m.p.young === m.young) continue;
      const twin = w.family.find((p) => p.mother === m.p.id && !members.has(p.id));
      m.young = m.p.young;
      this.part(w, anchor, m, twin);
    }
    for (const p of w.family) if (!members.has(p.id)) this.member(p, this.actor(body, p.hue, p.id)).detail = 0;
    if (members.size === w.family.length) return;
    const here = new Set(w.family.map((p) => p.id));
    for (const [id, m] of members) {
      if (here.has(id) || m.gone) continue;
      // Whoever has lost the others lives on out of sight.
      if (!m.p.alive) m.gone = 1e-3;
      else this.drop(id);
    }
  }
  private drop(id: number): void {
    this.release(this.members.get(id)!.actor);
    this.members.delete(id);
  }

  /** One becomes two, where it is. Without a twin the daughter has to look for a place elsewhere. */
  private part(w: World, anchor: Anchor, m: Member, twin: Player | undefined): void {
    const { actor, p, at } = m, b = actor.body, full = m.next ?? this.body!, size = this.size * m.grown, h = tv.set(p.hx, p.hy, p.hz).clone(), side = Math.sin(p.phase * 7 + p.id) < 0 ? -1 : 1;
    if (!twin && this.leavers.length >= LEAVERS) this.release(this.leavers.shift()!.actor);
    const hue = twin?.hue ?? p.hue, seed = twin?.id ?? p.id + 0.5, other = this.actor(b, hue, seed).like(actor), from = at.clone();
    let grown = m.grown, young = size;
    if (b.way === 'bud') {
      // A small colony that has grown inside or on the side of the old one.
      from.addScaledVector(tv.copy(X).applyQuaternion(actor.quat), size * 1.4);
      other.become(full);
      young = size * BUD;
      grown = BUD;
    } else if (b.way === 'break') {
      // A thread lets go of its rear half. The first cell of that one leads it from now on.
      const n = breakAt(b), first = b.others[n]?.pos.x ?? -1;
      from.addScaledVector(tv.copy(X).applyQuaternion(actor.quat), (first - 1.3 * b.scale) * size);
      other.become({ ...b, others: b.others.slice(0, Math.max(0, b.others.length - n - 1)) });
      actor.become({ ...b, others: b.others.slice(0, n) });
      other.become(full, CHANGE);
      actor.become(full, CHANGE);
    } else {
      const step = halves(b.form.halfAxis + GROWTH, 1).c * size * b.scale, whole = { body: b, stuff: actor.stuff.clone() };
      other.halve(-1, 0, whole);
      actor.halve(1, 0, whole);
      m.slip.addScaledVector(h, step);
      from.addScaledVector(h, -step);
      other.become(full, CHANGE);
      actor.become(full, CHANGE);
    }
    if (m.next) Object.assign(m, { next: null, flash: 1 });
    if (twin) {
      const t = this.member(twin, other);
      Object.assign(t, { grown, detail: m.detail, young: twin.young });
      // Where it is drawn stays the same, wherever it is now.
      t.slip.copy(from).sub(anchor.at(twin, tv));
      return;
    }
    const speed = 3.4 + size;
    this.leavers.push({ way: new Leaver(w, from, h, this.follow.eye, young, p.phase, { cruise: speed, turn: 2.6 * side, rise: 0.14, wait: 0.3 }), actor: other });
  }

  update(w: World, anchor: Anchor, camera: THREE.PerspectiveCamera, mood: Mood, lead: Filaments, rest: Filaments, swarm: Microbe[]): void {
    const { members, follow } = this, { dt } = mood, you = w.you;
    follow.begin(anchor, camera);
    if (!this.body) return;
    this.roll(w, anchor);
    const ease = 1 - Math.exp(-dt * 1.4);
    this.size += (w.traits.size - this.size) * ease;
    this.reach += (this.wide(w) - this.reach) * ease;

    // Those close to the lens are drawn with more of their hairs.
    const near = [...members.values()].sort((a, b) => a.at.distanceToSquared(camera.position) - b.at.distanceToSquared(camera.position)), few = members.size < 4;
    const act = w.posture?.id ?? '', fold = smooth(0, 1, w.fold), shut = SHUT[act];
    for (const [i, m] of near.entries()) {
      const { p, actor } = m, leads = p === you;
      if (m.next && (m.due -= dt) <= 0) {
        actor.become(m.next, m.secs);
        m.next = null;
        m.flash = 1;
      }
      m.flash = Math.max(0, m.flash - dt / 1.3);
      m.slip.multiplyScalar(Math.exp(-dt * 2.6));
      m.grown = Math.min(1, m.grown + (dt / RAISE) * (0.35 + m.grown));
      m.detail += ((leads || few ? 1 : i < 7 ? 0.5 : 0.25) - m.detail) * (1 - Math.exp(-dt * 3));
      if (m.gone) m.gone += dt;
      // Swallowed, or burst: that is quick.
      if (m.gone > (p.end === 'eaten' || p.end === 'virus' ? 0.16 : FADE)) {
        this.drop(p.id);
        continue;
      }
      if (leads) follow.shown.copy(m.at.copy(follow.pos).add(m.slip));
      else anchor.at(p, m.at).add(m.slip);
      if (p.handling > m.meal || p.handling === 0) m.meal = Math.max(0.2, p.handling);
      const dying = m.gone / FADE, dead = p.alive ? 0 : 1, hurt = leads ? mood.pain : 0, splits = actor.body.way === 'split' && !m.next && p.alive, held = w.held && w.holder === p;
      actor.draw({
        pos: m.at.clone(), h: [p.hx, p.hy, p.hz], size: this.size * m.grown * (1 + (p.hue - 0.5) * 0.14) * (1 - 0.85 * dying * dying) * (1 + 0.1 * Math.sin(Math.PI * p.gulp)), phase: p.phase, effort: p.effort, bend: p.bend, time: mood.time + p.id * 1.7, growth: p.biomass, divide: splits ? smooth(0.86, 1, p.biomass) : 0,
        glow: Math.max(hurt, dead * 0.5 * (1 - dying), 0.42 * Math.sin(Math.PI * m.flash) ** 2), tint: hurt > 0 || dead ? mood.painTint : FLASH, prey: held ? w.held!.size / w.traits.size : p.prey, digest: held ? 0.3 : 1 - p.handling / m.meal, virus: p.virus, detail: m.detail,
        ...(shut ? { shut: fold, ...shut } : {}), ...(act === 'vesicles' ? { swell: fold } : {}),
      }, camera, leads ? lead : rest, swarm);
    }
    follow.end(w, anchor, dt);
    this.leavers = this.leavers.filter(({ way, actor }) => {
      const left = Math.min(1, LEAVE - way.t);
      if (!way.step(w, camera.position, dt, true) || left <= 0) {
        this.release(actor);
        return false;
      }
      actor.draw({ pos: way.pos, h: [way.h.x, way.h.y, way.h.z], size: way.size * left, phase: way.phase, effort: Math.min(1, way.speed * 0.25), bend: 0, time: mood.time, growth: 0.12, detail: 0.25 }, camera, rest, swarm);
      return true;
    });
  }
  /** Size of a body as drawn, next to what the genes say. */
  scale(w: World): number {
    return this.size / w.traits.size;
  }

  dispose(): void {
    for (const a of [...[...this.members.values()].map((m) => m.actor), ...this.leavers.map((l) => l.actor), ...this.spare]) a.dispose();
    this.members.clear();
    this.leavers = [];
    this.spare.length = 0;
  }
}
