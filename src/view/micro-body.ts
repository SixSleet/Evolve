/** Turns a genome into a visible cell. Everything here is in cell space: radius 1, front towards +x. */
import * as THREE from 'three';
import { defaultForm, ORGANELLE, type CellForm, type Organelle } from '../bio/cell';
import { Rng } from '../core/rng';
import type { LineageId } from '../sim/trees';

export interface Hair {
  base: THREE.Vector3;
  dir: THREE.Vector3;
  side: THREE.Vector3;
  length: number;
  radius: number;
  amp: number;
  waves: number;
  /** Radians per unit of locomotion phase. */
  rate: number;
  /** Radians per second even when resting. */
  idle: number;
  phase: number;
  mode: 0 | 1 | 2 | 3;
  color: THREE.Color;
}

export interface Satellite {
  pos: THREE.Vector3;
  axis: THREE.Vector3;
  radius: number;
  half: number;
  color: THREE.Color;
  core: THREE.Color;
  density: number;
}

export interface MicroBody {
  form: CellForm;
  organelles: Organelle[];
  hairs: Hair[];
  /** Other cells that travel with this one. */
  others: Satellite[];
  /** Strength of crawling with blunt arms, 0..1. */
  pods: number;
  /** Where the main cell sits relative to the centre of the body, and its share of the body's radius. */
  at: THREE.Vector3;
  scale: number;
  /** Rolls around its long axis while swimming. */
  spin: number;
}

const C = (r: number, g: number, b: number) => new THREE.Color(r, g, b);
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const X = V(1, 0, 0);

/** Point on the surface of a round-ended rod, with its outward normal. */
function onSurface(form: CellForm, u: number, a: number, sink = 0.94): { p: THREE.Vector3; n: THREE.Vector3 } {
  const x = (u * 2 - 1) * (form.halfAxis + 1);
  const over = Math.max(0, Math.abs(x) - form.halfAxis);
  const r = Math.sqrt(Math.max(0, 1 - over * over));
  const n = V(Math.sign(x) * over, Math.cos(a) * r, Math.sin(a) * r).normalize();
  const taper = x > 0 ? 1 - form.taperFront * (x / (form.halfAxis + 1)) : 1 + form.taperRear * (x / (form.halfAxis + 1));
  return { p: V(x, Math.cos(a) * r * taper, Math.sin(a) * r * taper).multiplyScalar(sink), n };
}

function perpendicular(d: THREE.Vector3, a = 0): THREE.Vector3 {
  const s = Math.abs(d.y) < 0.9 ? V(0, 1, 0) : V(0, 0, 1);
  return s.addScaledVector(d, -s.dot(d)).normalize().applyAxisAngle(d, a);
}

const hair = (base: THREE.Vector3, dir: THREE.Vector3, o: Partial<Hair>): Hair => ({
  base, dir: dir.clone().normalize(), side: perpendicular(dir.clone().normalize()), length: 1, radius: 0.03, amp: 0.1, waves: 1, rate: 1, idle: 0, phase: 0, mode: 2, color: C(1, 0.96, 0.88), ...o,
});

const org = (kind: number, pos: THREE.Vector3, radius: number, color: THREE.Color, axis = X.clone(), stretch = 1): Organelle => ({ kind, pos, radius, axis, stretch, color });

/** A tuft of rotating corkscrews at the rear pole, fanned out: how archaea carry theirs. */
function tuft(b: MicroBody, count: number, o: Partial<Hair>): void {
  for (let i = 0; i < count; i++) {
    const a = i * 2.39996 + 0.4, open = 0.3 + 0.5 * Math.sqrt((i + 0.5) / count);
    const base = V(-(b.form.halfAxis + 0.8), Math.cos(a) * 0.3, Math.sin(a) * 0.3);
    b.hairs.push(hair(base, V(-1, Math.cos(a) * open, Math.sin(a) * open), { mode: 0, phase: i * 0.7, ...o }));
  }
}

/** Corkscrews all over the body, swept back by swimming: how most bacteria carry theirs. */
function spread(b: MicroBody, count: number, o: Partial<Hair>): void {
  for (let i = 0; i < count; i++) {
    const { p, n } = onSurface(b.form, 0.12 + 0.72 * ((i + 0.5) / count), i * 2.39996);
    b.hairs.push(hair(p, n.clone().multiplyScalar(0.75).add(V(-1, 0, 0)), { mode: 0, phase: i * 0.9, ...o }));
  }
}

function pili(b: MicroBody, rng: Rng, count: number, o: Partial<Hair>, from = 0.7, to = 1.5): void {
  for (let i = 0; i < count; i++) {
    // Even cover: a spiral from pole to pole, slightly out of order.
    const u = 0.5 - 0.5 * Math.cos(Math.acos(1 - 2 * ((i + rng.next()) / count)));
    const { p, n } = onSurface(b.form, u, i * 2.39996 + rng.range(-0.3, 0.3));
    b.hairs.push(hair(p, n.clone().add(V(rng.gauss(), rng.gauss(), rng.gauss()).multiplyScalar(0.22)), { mode: 2, phase: rng.range(0, 6), idle: 1, rate: 0, length: rng.range(from, to), radius: 0.018, amp: 0.16, ...o }));
  }
}

const NUCLEUS = C(0.72, 0.62, 0.95), MITO = C(1.0, 0.56, 0.3), CHLORO = C(0.2, 0.72, 0.16), THYLA = C(0.16, 0.62, 0.4);

/** Organelles of a cell with a nucleus, scattered but never overlapping much. */
function furnish(b: MicroBody, rng: Rng, o: { mito: number; vesicles: number; chloro: number; lipid: number; nucleus?: number }): void {
  const h = b.form.halfAxis;
  const taken: { p: THREE.Vector3; r: number }[] = [];
  const put = (kind: number, r: number, color: THREE.Color, stretch: number, rim = false) => {
    let best = V(0, 0, 0), score = -1e9;
    for (let k = 0; k < 24; k++) {
      const p = V(rng.range(-h - 0.62, h + 0.62), rng.gauss() * 0.4, rng.gauss() * 0.4);
      const over = Math.max(0, Math.abs(p.x) - h);
      const d = Math.hypot(over, p.y, p.z);
      if (d + r * 0.8 > 0.86) continue;
      const s = Math.min(...taken.map((t) => t.p.distanceTo(p) - t.r - r), 1) + (rim ? d * 0.5 : 0);
      if (s > score) [score, best] = [s, p];
    }
    taken.push({ p: best, r });
    b.organelles.push(org(kind, best, r, color.clone().multiplyScalar(rng.range(0.85, 1.12)), V(rng.gauss() + 1, rng.gauss(), rng.gauss()).normalize(), stretch));
  };
  const n = o.nucleus ?? 0.4;
  if (n > 0) {
    const p = V(-0.12 - h * 0.25, 0.08, 0.05);
    taken.push({ p, r: n });
    b.organelles.push(org(ORGANELLE.nucleus, p, n, NUCLEUS.clone(), X.clone(), 1.12));
  }
  for (let i = 0; i < o.chloro; i++) put(ORGANELLE.chloroplast, rng.range(0.24, 0.31), CHLORO, 1.5, true);
  for (let i = 0; i < o.mito; i++) put(ORGANELLE.mitochondrion, rng.range(0.13, 0.17), MITO, 1.9);
  for (let i = 0; i < o.vesicles; i++) put(ORGANELLE.vacuole, rng.range(0.12, 0.22), C(0.8, 0.95, 1), 1);
  for (let i = 0; i < o.lipid; i++) put(ORGANELLE.lipid, rng.range(0.06, 0.1), C(1, 0.88, 0.45), 1);
}

const blank = (form: CellForm): MicroBody => ({ form, organelles: [], hairs: [], others: [], pods: 0, at: V(0, 0, 0), scale: 1, spin: 1 });

function prokaryote(lineage: 'luca' | 'archaeon' | 'cyano', has: (id: string) => boolean, rng: Rng): MicroBody {
  const f = defaultForm();
  const b = blank(f);
  f.halfAxis = lineage === 'luca' ? 0.2 : lineage === 'archaeon' ? 0.06 : 0.3;
  if (lineage === 'luca') {
    // A soft, uneven lump, crowded with ribosomes around one loose tangle of DNA. The brown comes from
    // iron and sulphur in its enzymes.
    f.wobble = 0.46;
    f.wobbleFreq = 1.5;
    f.taperFront = f.taperRear = 0.04;
    f.tint = C(1.0, 0.66, 0.34);
    f.absorb = C(0.2, 0.42, 0.7);
    f.rim = C(1.05, 1.12, 1.05);
    f.density = 1.7;
    f.granules = 2;
    f.nucleoid = 2.6;
    f.nucleoidColor = C(0.55, 0.95, 1.25);
    f.bump = 0.26;
    f.gloss = 0.7;
    if (has('etherLipids')) { f.rim = C(1.12, 0.92, 0.6); f.wobble = 0.3; f.gloss = 0.8; }
    if (has('esterLipids')) { f.rim = C(0.75, 0.98, 1.2); f.wobble = 0.55; }
    if (has('tetraether')) { f.rim = C(1.3, 0.8, 0.35); f.wobble = 0.16; f.gloss = 0.95; }
    if (has('hydFast')) f.tint = C(0.9, 0.78, 0.6);
    if (has('hydScarce')) f.tint = C(0.7, 0.8, 0.85);
    if (has('hyd2')) f.density += 0.12;
    if (has('carbon')) { f.density += 0.15; f.noiseScale = 1.25; }
    if (has('ribosomes')) f.granules = 3.4;
    if (has('sLayer')) { f.lattice = 1; f.wobble = 0.07; }
    if (has('murein')) { f.halfAxis += 0.42; f.wobble = 0.02; f.taperFront = f.taperRear = 0.02; f.gloss = 0.75; }
    if (has('skeleton')) { f.halfAxis += 0.3; f.taperFront = 0.16; }
    if (has('photosystem')) { f.tint = C(0.5, 0.86, 0.45); f.absorb = C(0.42, 0.12, 0.4); b.organelles.push(org(ORGANELLE.thylakoid, V(0, 0, 0), 0.86, C(0.3, 0.75, 0.32), X.clone(), 1 + f.halfAxis)); }
    if (has('gyrase')) { f.tint = C(1.15, 0.4, 0.2); f.absorb = C(0.1, 0.52, 0.8); f.nucleoid = 3.4; f.nucleoidColor = C(1.35, 0.8, 0.35); }
    if (has('sulfur')) for (let i = 0; i < 7; i++) b.organelles.push(org(ORGANELLE.granule, V((i / 3 - 1) * (0.5 + f.halfAxis), Math.cos(i * 2.4) * 0.5, Math.sin(i * 2.4) * 0.5), 0.15, C(1.3, 1.1, 0.25)));
    if (has('clasps')) { f.lattice = Math.max(f.lattice ?? 0, 0.5); f.gloss = 0.95; }
    if (has('lamp')) f.tint.lerp(C(0.45, 0.62, 0.3), 0.5);
    // A coat of fine hairs all round, with which it clings and crawls. Nothing about it is a tail.
    pili(b, rng, 92, { radius: 0.013, amp: 0.1 }, 0.22, 0.62);
    if (has('pili')) pili(b, rng, 22, { radius: 0.022, amp: 0.3 }, 1.1, 2);
    if (has('archaellum')) tuft(b, 5, { length: 3.6, radius: 0.026, amp: 0.2, waves: 2.6, rate: 5, idle: 5, color: C(1, 0.86, 0.6) });
    if (has('flagellum')) spread(b, 8, { length: 4.6, radius: 0.03, amp: 0.3, waves: 2.4, rate: 7, idle: 6 });
    if (has('chemo')) for (let i = 0; i < 4; i++) b.organelles.push(org(ORGANELLE.granule, V(f.halfAxis + 0.7, Math.cos(i * 1.57) * 0.24, Math.sin(i * 1.57) * 0.24), 0.09, C(0.6, 0.9, 1)));
  } else if (lineage === 'archaeon') {
    // An Asgard archaeon: a small coccus with knobs and long, branching arms.
    f.rim = C(1.2, 1.0, 0.86);
    f.tint = C(1.0, 0.62, 0.52);
    f.absorb = C(0.16, 0.5, 0.56);
    f.wobble = 0.5;
    f.wobbleFreq = 2.1;
    f.density = 1.5;
    f.granules = 1.6;
    f.nucleoid = 2;
    f.nucleoidColor = C(0.7, 0.86, 1.25);
    if (has('actin')) { f.wobble = 0.75; b.pods = 0.25; }
    if (has('tubulin')) { f.halfAxis += 0.35; f.taperFront = 0.2; }
    if (has('coat')) { f.lattice = 1; f.wobble = 0.08; f.halfAxis += 0.2; f.bump = 0.3; }
    if (has('sugars')) f.capsule = 0.7;
    if (has('peptides')) f.density += 0.4;
    if (has('slow')) f.granules = 0.5;
    if (has('sod') || has('catalase')) { f.tint = C(1, 0.72, 0.36); f.absorb = C(0.12, 0.36, 0.7); }
    if (has('breathe')) { f.tint = C(1, 0.4, 0.34); f.absorb = C(0.1, 0.8, 0.8); }
    if (has('histones')) { f.nucleoid = 3; f.nucleoidColor = C(0.86, 0.66, 1.3); }
    pili(b, rng, 34, { radius: 0.014, amp: 0.14 }, 0.25, 0.7);
    // A few knobs and one or two thin arms: the start of what the arms gene makes of it.
    for (let i = 0; i < 5; i++) {
      const { n } = onSurface(f, rng.range(0.1, 0.9), i * 2.5 + 0.7);
      b.others.push({ pos: n.clone().multiplyScalar(rng.range(0.98, 1.1)), axis: n, radius: rng.range(0.14, 0.24), half: 0, color: C(1, 0.7, 0.58), core: C(0.9, 0.7, 0.6), density: 0.9 });
    }
    if (!has('arms')) pili(b, rng, 3, { radius: 0.05, amp: 0.5, color: C(1, 0.8, 0.68) }, 1.2, 1.9);
    if (has('arms'))
      for (let i = 0; i < 9; i++) {
        const { p, n } = onSurface(f, rng.range(0.1, 0.9), i * 2.4);
        b.hairs.push(hair(p, n, { mode: 2, length: rng.range(2.2, 3.6), radius: 0.085, amp: 0.55, idle: 0.8, rate: 0.2, phase: rng.range(0, 6), color: C(1, 0.88, 0.68) }));
      }
    if (has('escrt'))
      for (let i = 0; i < 7; i++) {
        const { n } = onSurface(f, rng.next(), i * 1.9);
        b.others.push({ pos: n.clone().multiplyScalar(rng.range(1.3, 2.4)), axis: n, radius: rng.range(0.13, 0.24), half: 0, color: C(1, 0.9, 0.7), core: C(0.9, 0.8, 0.6), density: 0.3 });
      }
    if (has('syntrophy'))
      for (let i = 0; i < 4; i++) {
        const { n } = onSurface(f, rng.range(0.2, 0.8), i * 1.57 + 0.5);
        b.others.push({ pos: n.clone().multiplyScalar(1.42), axis: perpendicular(n, i), radius: 0.42, half: 0.9, color: C(0.6, 0.85, 0.9), core: C(0.5, 0.75, 1), density: 0.8 });
      }
  } else {
    // A cyanobacterium: blue-green, wrapped in sheets of thylakoid membrane.
    f.tint = C(0.36, 0.82, 0.66);
    f.absorb = C(0.72, 0.1, 0.34);
    f.rim = C(0.72, 1, 1);
    f.density = 0.72;
    f.wobble = 0.03;
    f.gloss = 0.8;
    const lamella = has('antenna') ? C(0.1, 0.7, 0.62) : THYLA;
    if (has('antenna')) { f.tint = C(0.24, 0.78, 0.74); f.absorb = C(0.95, 0.12, 0.26); }
    if (has('carotenoids')) { f.tint = C(0.8, 0.72, 0.26); f.absorb = C(0.3, 0.18, 0.75); f.rim = C(1.1, 0.95, 0.6); }
    if (has('sunscreen')) { f.absorb = C(0.35, 0.3, 0.8); f.rim = C(1.15, 0.85, 0.4); f.capsule = Math.max(f.capsule, 0.5); }
    if (has('slime')) f.capsule = 1;
    if (has('survive')) { f.bump = 0.05; f.gloss = 1; f.rim.multiplyScalar(1.2); }
    if (has('copies')) f.nucleoid = 1.7;
    if (has('lens')) { f.gloss = 1; f.halfAxis = 0.05; }
    b.organelles.push(org(ORGANELLE.thylakoid, V(0, 0, 0), 0.88, lamella, X.clone(), 1 + f.halfAxis));
    if (has('carboxysome')) for (let i = 0; i < 5; i++) b.organelles.push(org(ORGANELLE.granule, V((i - 2) * 0.24, rng.gauss() * 0.2, rng.gauss() * 0.2), 0.11, C(0.9, 0.95, 0.6)));
    if (has('vesicles')) for (let i = 0; i < 6; i++) b.organelles.push(org(ORGANELLE.vacuole, V(rng.gauss() * 0.4, rng.gauss() * 0.34, rng.gauss() * 0.34), 0.15, C(1, 1, 1), X.clone(), 2.2));
    if (has('leaky')) for (let i = 0; i < 6; i++) b.others.push({ pos: V(rng.gauss(), rng.gauss(), rng.gauss()).normalize().multiplyScalar(rng.range(1.25, 1.7)), axis: X.clone(), radius: 0.08, half: 0, color: C(1, 0.95, 0.8), core: C(1, 1, 0.9), density: 0.4 });
    if (has('filament') || has('nitrogen')) {
      b.spin = 0;
      const n = has('filament') ? 7 : 3;
      for (let i = 1; i <= n; i++) {
        const fix = has('nitrogen') && i === 2;
        b.others.push({
          pos: V(-i * (2 * f.halfAxis + 1.72), 0.05 * i * Math.sin(i), 0.12 * i * Math.cos(i * 0.7)), axis: X.clone(), radius: fix ? 1.15 : 1, half: f.halfAxis,
          color: fix ? C(0.85, 0.9, 0.5) : f.tint.clone(), core: fix ? C(0.9, 0.9, 0.6) : lamella.clone(), density: fix ? 0.35 : 1.15,
        });
      }
    }
    if (has('toxin')) for (let i = 0; i < 5; i++) b.organelles.push(org(ORGANELLE.granule, V(rng.gauss() * 0.4, rng.gauss() * 0.3, rng.gauss() * 0.3), 0.08, C(0.85, 0.4, 1)));
    pili(b, rng, 12, { length: 0.7, radius: 0.012, color: C(0.8, 1, 0.95) });
  }
  if (has('granules') || has('hoard')) for (let i = 0; i < 4; i++) b.organelles.push(org(ORGANELLE.granule, V((i - 1.5) * 0.42 * (0.5 + f.halfAxis), rng.gauss() * 0.24, rng.gauss() * 0.24), rng.range(0.11, 0.17), C(1, 0.86, 0.5)));
  return b;
}

function eukaryote(lineage: 'protist' | 'alga', has: (id: string) => boolean, rng: Rng, cells: number): MicroBody {
  const f = defaultForm();
  const b = blank(f);
  f.nucleoid = 0;
  f.wobble = 0.1;
  f.density = 0.34;
  f.noiseScale = 1.5;
  f.halfAxis = 0.25;
  if (lineage === 'protist') {
    f.tint = C(0.9, 0.86, 0.68);
    f.absorb = C(0.14, 0.14, 0.24);
    f.halfAxis = 0.5;
    f.taperRear = 0.42;
    f.wobble = 0.34;
    f.density = 0.62;
    b.pods = 0.42;
    b.spin = 0.15;
    furnish(b, rng, {
      mito: has('mitochondria') ? 9 : 4, vesicles: has('lysosome') ? 4 : 1, chloro: has('stolen') ? 4 : 0, lipid: has('cyst') ? 5 : 1,
    });
    if (has('stolen')) f.absorb = C(0.3, 0.06, 0.26);
    if (has('sterols')) { f.wobble = 0.55; f.rim = C(0.9, 1.05, 1.1); }
    if (has('mouth')) { f.taperFront = 0.3; f.halfAxis = 0.6; }
    if (has('shell')) { b.pods = 0; f.lattice = 1; f.bump = 0.4; f.wobble = 0; f.tint = C(1, 0.76, 0.42); f.rim = C(1.2, 0.95, 0.6); f.density = 0.6; }
    if (has('matrix')) f.capsule = 0.8;
    if (has('cyst')) f.gloss = 0.9;
    if (has('harpoons'))
      for (let i = 0; i < 26; i++) {
        const { p, n } = onSurface(f, rng.range(0.05, 0.95), i * 2.4, 0.9);
        b.hairs.push(hair(p, n, { length: 0.3, radius: 0.04, amp: 0, phase: i, color: C(1, 1, 0.9) }));
      }
    if (has('pseudopods')) { b.pods = 1; f.wobble = 0.2; b.spin = 0; }
    if (has('glue')) for (let i = 0; i < 8; i++) { const { p, n } = onSurface(f, rng.next(), i * 0.8); b.hairs.push(hair(p, n, { length: 0.24, radius: 0.06, amp: 0.05, phase: i, color: C(1, 0.85, 0.7) })); }
    if (has('cilia')) {
      b.spin = 0.5;
      b.pods = 0;
      f.wobble = 0.12;
      for (let r = 0; r < 13; r++)
        for (let k = 0; k < 14; k++) {
          const u = (r + 0.5) / 13;
          const { p, n } = onSurface(f, u, ((k + (r % 2) * 0.5) / 14) * 6.283);
          const back = X.clone().multiplyScalar(-1).addScaledVector(n, n.x).normalize();
          b.hairs.push({ ...hair(p, n, { mode: 3, length: 0.52, radius: 0.017, rate: 3, idle: 9, phase: -u * 9 - k * 0.12 }), side: back });
        }
    } else {
      if (has('collar'))
        for (let i = 0; i < 30; i++) {
          const a = (i / 30) * 6.283;
          b.hairs.push(hair(V(f.halfAxis + 0.72, Math.cos(a) * 0.52, Math.sin(a) * 0.52), V(1, Math.cos(a) * 0.42, Math.sin(a) * 0.42), { length: 1.1, radius: 0.022, amp: 0.03, phase: i, color: C(0.95, 1, 1) }));
        }
      if (!has('pseudopods') || has('whip')) {
        const long = has('whip') ? 1.45 : 1;
        if (has('collar')) {
          // A choanoflagellate beats in the middle of its collar.
          b.hairs.push(hair(V(f.halfAxis + 0.85, 0, 0), X, { mode: 1, length: 3, radius: 0.045, amp: 0.42, waves: 1.6, rate: 4, idle: 7 }));
        } else {
          // Two whips from a groove near the front: one feels ahead, the other trails along the side.
          const root = V(f.halfAxis + 0.45, 0.2, 0.74);
          b.hairs.push(hair(root, V(0.95, 0.5, 0.3), { mode: 1, length: 2.5 * long, radius: 0.04, amp: 0.36, waves: 1.3, rate: 4, idle: 7 }));
          b.hairs.push(hair(root, V(-0.62, 0.2, 0.85), { mode: 1, length: 3 * long, radius: 0.045, amp: 0.3, waves: 1.5, rate: 4, idle: 6, phase: 2 }));
        }
      }
    }
  } else {
    f.tint = C(0.55, 0.85, 0.38);
    f.absorb = C(0.55, 0.06, 0.62);
    f.rim = C(0.9, 1.1, 0.85);
    f.wobble = 0.04;
    const leaf = has('chlB') ? C(0.14, 0.78, 0.1) : has('screen') ? C(0.46, 0.55, 0.14) : CHLORO;
    furnish(b, rng, { mito: 3, vesicles: 1, chloro: 0, lipid: has('bitter') ? 4 : 1, nucleus: 0.3 });
    // One cup-shaped chloroplast fills most of the cell.
    b.organelles.unshift(org(ORGANELLE.chloroplast, V(-0.22, 0, 0), 0.78, leaf, X.clone(), 1.06));
    b.organelles.push(org(ORGANELLE.vacuole, V(f.halfAxis + 0.5, 0.18, 0), 0.13, C(1, 1, 1)));
    if (has('pyrenoid')) b.organelles.push(org(ORGANELLE.granule, V(-0.5, 0.05, 0), 0.24, C(0.8, 0.95, 0.6)));
    if (has('starch')) for (let i = 0; i < 6; i++) b.organelles.push(org(ORGANELLE.granule, V(rng.gauss() * 0.35, rng.gauss() * 0.3, rng.gauss() * 0.3), 0.1, C(1, 1, 0.95)));
    if (has('eyespot')) b.organelles.push(org(ORGANELLE.lipid, V(0.18, 0.55, 0.5), 0.13, C(1, 0.25, 0.05)));
    if (has('screen')) f.absorb = C(0.3, 0.2, 0.75);
    if (has('cellulose')) { f.wobble = 0; f.gloss = 0.95; f.rim = C(1.1, 1.25, 1); f.bump = 0.06; }
    if (has('zygote')) { f.bump = 0.5; f.lattice = 0.6; f.rim = C(1.3, 0.95, 0.5); f.tint = C(0.75, 0.72, 0.25); }
    if (has('eggs')) f.halfAxis = 0.1;
    const whips = has('twin') ? 2 : 1;
    for (let i = 0; i < whips; i++) {
      const s = whips === 1 ? 0 : i ? 1 : -1;
      // A single one sits at the side and curls back, as in Pedinomonas.
      const [base, dir] = whips === 1 ? [V(f.halfAxis + 0.4, 0.1, 0.76), V(-0.3, 0.2, 1)] : [V(f.halfAxis + 0.9, 0, s * 0.14), V(0.75, 0, s * 0.8)];
      b.hairs.push(hair(base, dir, { mode: 1, length: has('twin') ? 3.4 : 2.3, radius: 0.045, amp: 0.4, waves: 1.1, rate: 3, idle: 6, phase: i * Math.PI }));
    }
    const kin = (pos: THREE.Vector3, r: number, axis = X.clone(), half = 0.12): Satellite => ({ pos, axis, radius: r, half, color: C(0.6, 0.9, 0.4), core: leaf.clone(), density: 1.2 });
    if (has('rolling')) {
      // A hollow ball of cells with daughters inside.
      b.spin = 0.35;
      const n = 90;
      b.scale = 0.2;
      b.at.set(0.95, 0, 0);
      for (let i = 0; i < n; i++) {
        const y = 1 - (2 * (i + 0.5)) / n, r = Math.sqrt(1 - y * y), a = i * 2.39996;
        const p = V(Math.cos(a) * r, y, Math.sin(a) * r);
        b.others.push(kin(p.clone().multiplyScalar(1.05), has('soma') && i % 9 === 0 ? 0.13 : 0.075, p, 0));
      }
      for (let i = 0; i < 4; i++) b.others.push(kin(V(rng.gauss() * 0.3, rng.gauss() * 0.3, rng.gauss() * 0.3), 0.24, X.clone(), 0));
      b.hairs.length = 0;
    } else if (has('joined') || has('clump')) {
      const thread = has('joined');
      const n = has('apical') ? 13 : thread ? 7 : 7;
      b.scale = thread ? 0.62 : 0.6;
      b.spin = 0;
      for (let i = 1; i <= n; i++) {
        if (!thread) {
          const a = i * 2.4, y = 1 - (2 * i) / (n + 1), r = Math.sqrt(1 - y * y);
          b.others.push(kin(V(Math.cos(a) * r, y, Math.sin(a) * r).multiplyScalar(0.98), 0.56));
        } else if (i <= 7) b.others.push(kin(V(-i * 1.32, Math.sin(i * 0.5) * 0.12 * i, 0), 0.6 - i * 0.01, X.clone(), 0.45));
        else {
          // Side branches: growth in three dimensions from cells at the tips.
          const k = i - 7, s = k % 2 ? 1 : -1, at = 2 + Math.floor(k / 2) * 2;
          const dir = V(0.6, 0.75 * s, 0.35 * s).normalize();
          b.others.push(kin(V(-at * 1.32, 0.2, 0).addScaledVector(dir, 1.1 + (k > 3 ? 1.1 : 0)), 0.5, dir, 0.4));
        }
      }
    }
  }
  if (cells > 1) {
    // A rosette: every cell faces outwards, whips on the outside.
    b.scale = 1 / Math.cbrt(cells) ** 0.85;
    const R = 1 - b.scale * 0.35;
    b.at.set(R, 0, 0);
    b.spin = 0;
    const own = b.hairs.filter((q) => q.mode === 1)[0];
    for (let i = 1; i < cells; i++) {
      const y = 1 - (2 * i) / cells, r = Math.sqrt(Math.max(0, 1 - y * y)), a = i * 2.39996;
      const p = V(y, Math.cos(a) * r, Math.sin(a) * r);
      b.others.push({ pos: p.clone().multiplyScalar(R), axis: p.clone(), radius: b.scale * 0.98, half: f.halfAxis, color: f.tint.clone().multiplyScalar(1.1), core: C(1, 0.62, 0.38), density: 0.75 });
      if (own) b.hairs.push(hair(p.clone().multiplyScalar(R + b.scale * 1.15).sub(b.at).divideScalar(b.scale), p, { mode: 1, length: own.length * 0.8, radius: own.radius, amp: own.amp, waves: own.waves, rate: own.rate, idle: own.idle, phase: i * 1.7, color: own.color }));
    }
  }
  return b;
}

export function microBody(lineage: LineageId, genome: readonly string[], cells = 1): MicroBody {
  const has = (id: string) => genome.includes(id);
  const rng = new Rng(91);
  if (lineage === 'luca' || lineage === 'archaeon' || lineage === 'cyano') return prokaryote(lineage, has, rng);
  return eukaryote(lineage === 'alga' ? 'alga' : 'protist', has, rng, cells);
}

/** Bodies of the large neighbours. */
export function neighbour(id: string, seed: number): MicroBody {
  const rng = new Rng(seed);
  const has = (list: string[]) => (g: string) => list.includes(g);
  if (id === 'flagellate') {
    const b = eukaryote('protist', has(['whip', 'mouth']), rng, 1);
    b.form.tint = C(0.9, 0.78, 0.62);
    return b;
  }
  if (id === 'ciliate') {
    const b = eukaryote('protist', has(['cilia', 'mouth', 'lysosome', 'mitochondria']), rng, 1);
    b.form.halfAxis = 0.8;
    b.form.tint = C(0.8, 0.84, 0.72);
    b.form.density = 0.42;
    b.hairs.length = 0;
    for (let r = 0; r < 19; r++)
      for (let k = 0; k < 15; k++) {
        const u = (r + 0.5) / 19;
        const { p, n } = onSurface(b.form, u, ((k + (r % 2) * 0.5) / 15) * 6.283);
        b.hairs.push({ ...hair(p, n, { mode: 3, length: 0.34, radius: 0.012, rate: 3, idle: 10, phase: -u * 14 - k * 0.12 }), side: X.clone().multiplyScalar(-1).addScaledVector(n, n.x).normalize() });
      }
    return b;
  }
  if (id === 'amoeba') {
    const b = eukaryote('protist', has(['pseudopods', 'lysosome', 'mitochondria', 'cyst']), rng, 1);
    b.form.halfAxis = 0.3;
    b.form.flatten = 0.35;
    b.form.density = 0.4;
    b.form.granules = 1.5;
    b.hairs.length = 0;
    return b;
  }
  // The host: an early cell with a nucleus and mitochondria, on the prowl.
  const b = eukaryote('protist', has(['pseudopods', 'whip', 'lysosome', 'mitochondria']), rng, 1);
  b.form.tint = C(0.92, 0.8, 0.7);
  return b;
}
