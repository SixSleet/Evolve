import { describe, expect, it } from 'vitest';
import { Rng } from '../../src/core/rng';
import { Behaviour } from '../../src/sim/behaviour';
import { wrap } from '../../src/sim/layout';
import { LINEAGE_LIST } from '../../src/sim/lineages';
import type { LineageId } from '../../src/sim/trees';
import { World, type GameEvent } from '../../src/sim/world';

const make = (lineage: LineageId, o: Partial<ConstructorParameters<typeof World>[0]> = {}) => new World({ lineage, genome: [], seed: 5, age: 0.3, start: 0.4, ...o });
const mind = () => { const r = new Rng(3); return new Behaviour(() => r.next()); };
/** Runs until `stop` says so. Returns the seconds it took and what happened. */
function live(w: World, b: Behaviour, seconds: number, stop: () => boolean = () => false): { t: number; events: GameEvent[] } {
  const events: GameEvent[] = [];
  let i = 0;
  for (; i < seconds * 60 && !stop(); i++) {
    w.step(b.act(w));
    events.push(...w.events.splice(0));
  }
  return { t: i / 60, events };
}
const flat = (w: World, x: number, z: number) => Math.hypot(wrap(w.you.x - x, w.tile), wrap(w.you.z - z, w.tile));

describe('going somewhere', () => {
  it.each(LINEAGE_LIST.map((l) => l.id).filter((id) => id !== 'arachnid' && id !== 'tetrapod'))('%s arrives where it is sent', (id) => {
    const w = make(id), b = mind();
    w.creatures.length = 0;
    const p = w.you, x = p.x + 17, z = p.z - 9;
    const floor = w.layout.field.height(x, z);
    b.give({ kind: 'go', x, y: floor + w.clearance() + 1, z });
    const { t } = live(w, b, 40, () => !b.order);
    expect(b.order).toBeNull();
    expect(flat(w, x, z)).toBeLessThan(w.traits.size * 1.2);
    expect(t).toBeLessThan((21 / w.traits.speed) * 2 + 4);
  });

  it.each(LINEAGE_LIST.map((l) => l.id).filter((id) => id !== 'arachnid' && id !== 'tetrapod'))('%s turns round at once when it is sent right back', (id) => {
    const w = make(id, id === 'archaeon' ? { start: 0.85 } : {}), b = mind();
    w.creatures.length = 0;
    // Under way, and then to a place exactly behind it.
    live(w, { act: () => ({ ...b.act(w), mx: w.you.hx, my: 0, mz: w.you.hz }) } as unknown as Behaviour, 1.5);
    const p = w.you, at = { x: p.x, y: p.y, z: p.z }, l = Math.hypot(p.hx, p.hz), hx = p.hx / l, hz = p.hz / l, far = 5 * w.traits.size;
    b.give({ kind: 'go', x: p.x - hx * far, y: p.y, z: p.z - hz * far });
    let wrong = 0;
    const { t } = live(w, b, 20, () => {
      wrong = Math.max(wrong, wrap(p.x - at.x, w.tile) * hx + wrap(p.z - at.z, w.tile) * hz);
      return !b.order;
    });
    expect(b.order).toBeNull();
    expect(wrong).toBeLessThan(w.traits.size * 1.6 + 1.2);
    expect(t).toBeLessThan((3 * far) / w.traits.speed + 2.5);
  });
  it('swims around a grain of sand instead of into it', () => {
    const w = make('protist'), b = mind();
    w.creatures.length = 0;
    // One with open water on both sides.
    const open = (x: number, y: number, z: number) => w.layout.rocks.every((r) => w.dist({ x, y, z }, { x: r.x, y: r.y + r.r * 0.5, z: r.z }) > r.r + 2);
    const rock = w.layout.rocks.find((r) => r.r > 7 && r.r < 12 && [-1, 1].every((s) => open(r.x + s * (r.r + 5), r.y + r.r * 0.7, r.z)))!;
    const y = rock.y + rock.r * 0.7, d = rock.r + 5;
    Object.assign(w.you, { x: rock.x - d, y, z: rock.z });
    b.give({ kind: 'go', x: rock.x + d, y, z: rock.z });
    const { t } = live(w, b, 40, () => !b.order);
    expect(flat(w, rock.x + d, rock.z)).toBeLessThan(2);
    expect(t).toBeLessThan(20);
  });

  it('keeps out of the scalding core of a plume on the way', () => {
    const w = make('luca'), b = mind();
    w.creatures.length = 0;
    const q = w.layout.plumes[0]!, y = w.layout.field.height(q.x, q.z) + 5;
    Object.assign(w.you, { x: q.x - 24, y, z: q.z });
    b.give({ kind: 'go', x: q.x + 24, y, z: q.z });
    let hot = 0;
    const { events } = live(w, b, 60, () => { hot = Math.max(hot, w.here.temperature); return !b.order; });
    expect(flat(w, q.x + 24, q.z)).toBeLessThan(3);
    expect(hot).toBeLessThan(w.traits.heat + 4);
    expect(events.filter((e) => e.type === 'hurt' && e.cause === 'heat').length).toBeLessThan(2);
  });

  it('stops beside a rock when sent inside it', () => {
    const w = make('protist'), b = mind();
    w.creatures.length = 0;
    const rock = w.layout.rocks.filter((r) => r.r > 7)[0]!;
    b.give({ kind: 'go', x: rock.x + 1, y: rock.y + rock.r * 0.8, z: rock.z });
    live(w, b, 120, () => !b.order);
    expect(b.order).toBeNull();
    expect(w.dist({ x: rock.x, y: rock.y + rock.r * 0.5, z: rock.z }, w.you) - rock.r).toBeLessThan(4);
  });

  it('climbs to a height and stays around there', () => {
    const w = make('luca'), b = mind();
    w.creatures.length = 0;
    b.give({ kind: 'level', y: 40 });
    live(w, b, 60, () => !b.order);
    expect(Math.abs(w.you.y - 40)).toBeLessThan(2);
    live(w, b, 25);
    expect(b.depth).toBe(40);
    expect(Math.abs(w.you.y - 40)).toBeLessThan(9);
  });
});

describe('food', () => {
  it('a protist catches the bacterium it is sent after', () => {
    const w = make('protist'), b = mind();
    const c = w.creatures.find((q) => q.sp.id === 'bacterium')!;
    w.creatures.length = 0;
    w.creatures.push(c);
    Object.assign(c, { x: w.you.x + 11, y: w.you.y + 1, z: w.you.z });
    b.give({ kind: 'eat', id: c.id });
    const { events } = live(w, b, 40, () => !b.order);
    expect(events.some((e) => e.type === 'kill' && e.what === 'bacterium')).toBe(true);
  });

  it('a fish bites an armoured animal to death', () => {
    const w = make('fish'), b = mind();
    const c = w.creatures.find((q) => q.sp.id === 'bothriolepis')!;
    w.creatures.length = 0;
    w.creatures.push(c);
    Object.assign(w.you, { x: c.x - 14, y: c.y + 2, z: c.z, grace: 1e9 });
    b.give({ kind: 'eat', id: c.id });
    const { events } = live(w, b, 90, () => !b.order);
    expect(events.filter((e) => e.type === 'bite' && e.hit).length).toBeGreaterThan(1);
    expect(events.some((e) => e.type === 'kill')).toBe(true);
  });

  it('collects the grain it is pointed at', () => {
    const w = make('luca'), b = mind();
    w.creatures.length = 0;
    const grain = w.particles.slice().sort((p, q) => w.dist(p, w.you) - w.dist(q, w.you)).find((q) => w.dist(q, w.you) > 5)!;
    b.give({ kind: 'take', grain });
    live(w, b, 30, () => !b.order);
    expect(w.particles.includes(grain)).toBe(false);
  });
});

describe('orders', () => {
  it('replaces the list, or adds to it when asked', () => {
    const b = mind();
    b.give({ kind: 'rest' });
    b.give({ kind: 'feed' });
    expect(b.queue.map((o) => o.kind)).toEqual(['feed']);
    b.give({ kind: 'hide' }, true);
    b.give({ kind: 'rest' }, true);
    expect(b.queue.map((o) => o.kind)).toEqual(['feed', 'hide', 'rest']);
    b.drop(0);
    expect(b.order!.kind).toBe('hide');
  });

  it('works through the list', () => {
    const w = make('luca'), b = mind();
    w.creatures.length = 0;
    const { x, y, z } = w.you;
    b.give({ kind: 'go', x: x + 8, y, z });
    b.give({ kind: 'go', x: x + 8, y, z: z + 8 }, true);
    live(w, b, 40, () => !b.order);
    expect(flat(w, x + 8, z + 8)).toBeLessThan(1.5);
  });

  it('does nothing by itself with instinct off', () => {
    const w = make('fish'), b = mind();
    w.creatures.length = 0;
    b.instinct = false;
    const { x, z } = w.you;
    live(w, b, 6);
    expect(b.doing.what).toBe('wait');
    expect(flat(w, x, z)).toBeLessThan(4);
  });
});

describe('danger', () => {
  const chased = (instinct: boolean) => {
    const w = make('chordate'), b = mind();
    b.instinct = instinct;
    const c = w.creatures.find((q) => q.sp.id === 'opabinia')!;
    w.creatures.length = 0;
    w.creatures.push(c);
    w.you.grace = 0;
    Object.assign(c, { x: w.you.x + 9, y: w.you.y, z: w.you.z, state: 'hunt', target: -1, notice: 1.2, full: 0, stamina: 1 });
    b.give({ kind: 'rest' });
    live(w, b, 0.6);
    return { w, b, c };
  };
  it('interrupts a rest to run from a hunter', () => {
    const { b } = chased(true);
    expect(b.doing).toMatchObject({ what: 'flee', of: 'opabinia', by: 'instinct' });
    expect(b.order!.kind).toBe('rest');
  });
  it('stays put when instinct is off', () => {
    expect(chased(false).b.doing.what).toBe('rest');
  });
  it('gets away from an animal it is told to avoid', () => {
    const w = make('animal'), b = mind();
    const c = w.creatures.find((q) => q.sp.id === 'auroralumina')!;
    w.creatures.length = 0;
    w.creatures.push(c);
    Object.assign(w.you, { x: c.x + c.size * 0.3, z: c.z, y: c.y });
    b.give({ kind: 'avoid', id: c.id });
    live(w, b, 30, () => !b.order);
    // Out of reach of its tentacles.
    expect(flat(w, c.x, c.z)).toBeGreaterThan(c.size * 0.36 + w.body.radius + 1);
  });
  it('hides beside a rock and keeps still', () => {
    const w = make('fish'), b = mind();
    w.creatures.length = 0;
    b.give({ kind: 'hide' });
    live(w, b, 16);
    const near = Math.min(...w.layout.rocks.filter((r) => r.r > 1.2).map((r) => w.dist({ x: r.x, y: r.y + r.r * 0.5, z: r.z }, w.you) - r.r));
    expect(near).toBeLessThan(w.traits.size);
    expect(w.you.cover).toBeGreaterThan(0.5);
  });
});

describe('steered by hand', () => {
  it.each(['luca', 'cyano', 'protist', 'chordate', 'fish'] as LineageId[])('%s swims after the pointer, up as well as sideways', (id) => {
    const w = make(id), b = mind();
    w.creatures.length = 0;
    w.you.y = w.layout.field.height(w.you.x, w.you.z) + 12;
    const { x, y, z } = w.you;
    b.lead({ x: x + 40, y, z });
    live(w, b, 2);
    expect(b.doing).toMatchObject({ what: 'steer', by: 'order' });
    expect(wrap(w.you.x - x, w.tile)).toBeGreaterThan(w.traits.speed);
    const low = w.you.y;
    b.lead({ x: w.you.x, y: w.you.y + 40, z: w.you.z });
    live(w, b, 2.5);
    expect(w.you.y - low).toBeGreaterThan(w.traits.speed);
  });
  it('forgets its orders, and stays where it is let go', () => {
    const w = make('luca'), b = mind();
    w.creatures.length = 0;
    b.give({ kind: 'feed' });
    b.lead({ x: w.you.x + 30, y: w.you.y + 6, z: w.you.z });
    expect(b.order).toBeNull();
    live(w, b, 2);
    b.lead(null);
    const { x, y, z } = w.you;
    live(w, b, 30);
    expect(w.dist(w.you, { x, y, z })).toBeLessThan(9);
  });
  it('eats what it is led to', () => {
    const w = make('fish'), b = mind();
    const c = w.creatures.find((q) => w.edible(q) && w.fits(q) && !q.sp.sting)!;
    w.creatures.length = 0;
    w.creatures.push(c);
    Object.assign(c, { x: w.you.x + 7, y: w.you.y, z: w.you.z });
    let ate = false;
    for (let i = 0; i < 60 * 12 && !ate; i++) {
      b.lead({ x: c.x, y: c.y, z: c.z, id: c.id });
      w.step(b.act(w));
      ate = w.events.splice(0).some((e) => e.type === 'eat');
    }
    expect(ate).toBe(true);
  });
});

describe('left alone', () => {
  it.each(LINEAGE_LIST.map((l) => l.id).filter((id) => id !== 'arachnid' && id !== 'tetrapod'))('%s stays around where it was sent', (id) => {
    // By day the archaeon has to flee from oxygen.
    const w = make(id, id === 'archaeon' ? { start: 0.85 } : {}), b = mind();
    for (const c of w.creatures.slice()) if (c.sp.hunts?.includes('you') || c.sp.sting || c.sp.id === 'phage') w.creatures.splice(w.creatures.indexOf(c), 1);
    const x = w.you.x + 8, z = w.you.z + 5, y = w.you.y;
    b.give({ kind: 'go', x, y, z });
    live(w, b, 20, () => !b.order);
    w.you.energy = w.body.storage;
    let far = 0;
    live(w, b, 25, () => { far = Math.max(far, w.dist(w.you, { x, y: w.you.y, z })); w.you.energy = Math.max(w.you.energy, w.body.storage * 0.6); return false; });
    expect(far).toBeLessThan(w.stage.micro ? 14 : w.traits.size * 5);
  });
  it.each([0, 1, 2])('goes back to the water before it dries out on the shore (%i)', (map) => {
    const w = make('tetrapod', { map }), b = mind(), F = w.layout.field, half = w.tile / 2, r = new Rng(8);
    w.creatures.length = 0;
    // A dry spot some way from the water, where the last order led it.
    let spot = { x: 0, z: 0 };
    for (let k = 0; k < 4000; k++) {
      spot = { x: r.range(-half, half), z: r.range(-half, half) };
      const wet = (d: number) => Array.from({ length: 12 }, (_, i) => F.height(spot.x + Math.cos(i * 0.52) * d, spot.z + Math.sin(i * 0.52) * d)).some((y) => y < -1);
      if (F.height(spot.x, spot.z) > 0.6 && F.height(spot.x, spot.z) < 2 && wet(16) && !wet(8)) break;
    }
    Object.assign(w.you, { x: spot.x, z: spot.z, y: F.height(spot.x, spot.z) + w.clearance() });
    b.give({ kind: 'go', x: spot.x, y: w.you.y, z: spot.z });
    const { events } = live(w, b, 90);
    expect(events.filter((e) => e.type === 'hurt' && e.cause === 'dried')).toHaveLength(0);
    expect(w.you.moisture).toBeGreaterThan(0.4);
  });

  it('looks for food again when told to, or before it starves', () => {
    const w = make('archaeon', { start: 0.95 }), b = mind();
    w.creatures.length = 0;
    const away = () => { const { x, y, z } = w.you; live(w, b, 12); return w.dist(w.you, { x, y, z }); };
    b.lead({ x: w.you.x + 5, y: w.you.y, z: w.you.z });
    live(w, b, 1);
    b.lead(null);
    w.you.energy = w.body.storage * 0.1;
    live(w, b, 2);
    expect(b.doing.what).toBe('feed');
    w.you.energy = w.body.storage;
    b.give({ kind: 'feed' });
    expect(away()).toBeGreaterThan(9);
  });
});
