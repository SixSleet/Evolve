/**
 * The map of a stage, painted the way geologists paint theirs: ground in the colour of its age, with
 * contour lines. Only what the line has seen is on it. The small one turns with the camera, the large
 * one shows everything, with the stories of the places found so far.
 */
import type { Behaviour, Order } from '../sim/behaviour';
import { CHART, seenShare } from '../sim/chart';
import { answer, geneName, wayOn, type Choice } from '../sim/choices';
import { hidden } from '../sim/explore';
import type { Happening } from '../sim/happenings';
import { wrap, type Layout } from '../sim/layout';
import { MOST_EXTRA, mutation } from '../sim/run';
import { describe, placeOf, type Site } from '../sim/sites';
import type { Find, World } from '../sim/world';
import { BAD, GOOD, left, STAR, WARNING } from './bulletin';
import { fill, h, uiScale } from './dom';
import { icon } from './icons';
import { metres } from './text';

/** Side of the painted tile in pixels. The world repeats itself, and so does the tile. */
const N = 320;
type RGB = readonly [number, number, number];
const PAPER: RGB = [237, 243, 240], DEEP: RGB = [13, 34, 39], GENE = '#9cc8ff';
const unit = (k: number): number => Math.min(1, Math.max(0, k));
const mix = (a: RGB, b: RGB, k: number): RGB => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const hex = (c: string): RGB => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)) as unknown as RGB;

/** The ground seen from above, blank where nobody of the line has been. */
export class Relief {
  readonly canvas = h('canvas', { width: N, height: N });
  private readonly c = this.canvas.getContext('2d')!;
  private readonly image = this.c.createImageData(N, N);
  private ground: Uint8ClampedArray = new Uint8ClampedArray(N * N * 4);
  private layout: Layout | null = null;
  private chart: Uint8Array | null = null;
  private era = '';
  private charted = -1;
  /** World units between two contour lines. */
  step = 1;

  update(w: World, era: string): void {
    if (this.layout !== w.layout || this.era !== era) {
      [this.layout, this.era, this.charted] = [w.layout, era, -1];
      this.survey(w, hex(era));
    }
    if (this.charted === w.charted && this.chart === w.chart) return;
    [this.charted, this.chart] = [w.charted, w.chart];
    this.cover(w.chart);
  }

  /** Paints all of the ground. */
  private survey(w: World, era: RGB): void {
    const { field, rocks, plumes } = w.layout, s = w.tile / N, coast = w.stage.id === 'delta';
    let H = new Float32Array(N * N), low = 1e9, high = -1e9;
    for (let j = 0, k = 0; j < N; j++) for (let i = 0; i < N; i++) H[k++] = field.height((i + 0.5) * s, (j + 0.5) * s);
    const at = (i: number, j: number) => H[((j + N) % N) * N + ((i + N) % N)]!;
    // Small lumps would make the lines tremble.
    for (let pass = 0; pass < 2; pass++) {
      const next = new Float32Array(N * N);
      for (let j = 0, k = 0; j < N; j++) for (let i = 0; i < N; i++) next[k++] = (at(i, j) * 2 + at(i - 1, j) + at(i + 1, j) + at(i, j - 1) + at(i, j + 1)) / 6;
      H = next;
    }
    for (const y of H) [low, high] = [Math.min(low, y), Math.max(high, y)];
    const want = ((high - low) * w.lineage.unit) / 8, p10 = 10 ** Math.floor(Math.log10(want));
    this.step = ([5, 2, 1].find((k) => k * p10 <= want)! * p10) / w.lineage.unit;

    const px = this.image.data;
    for (let j = 0, k = 0; j < N; j++)
      for (let i = 0; i < N; i++, k++) {
        const y = H[k]!, g = Math.max(1e-4, Math.hypot(at(i + 1, j) - at(i - 1, j), at(i, j + 1) - at(i, j - 1)) / 2);
        let rgb = coast && y < 0 ? mix([14, 52, 66], [66, 138, 150], unit(1 + y / 11)) : mix(DEEP, era, 0.3 + 0.42 * ((y - low) / (high - low)));
        rgb = mix(rgb, DEEP, 0.4 * unit((g / s) * 1.1));
        // How many pixels it is to the next line. Every fifth is a strong one.
        const q = y / this.step, n = Math.round(q);
        rgb = mix(rgb, PAPER, unit(1.15 - (Math.abs(q - n) * this.step) / g) * (n % 5 ? 0.3 : 0.55));
        if (coast) rgb = mix(rgb, PAPER, unit(1.7 - Math.abs(y) / g) * 0.9);
        px.set(rgb, k * 4);
        px[k * 4 + 3] = 255;
      }
    const { c } = this;
    c.putImageData(this.image, 0, 0);
    const spot = (x: number, z: number, r: number, draw: (px: number, pz: number, r: number) => void) => {
      const u = (((x / s) % N) + N) % N, v = (((z / s) % N) + N) % N, k = r / s;
      // Whatever lies on the seam is there twice.
      for (const du of [-N, 0, N]) for (const dv of [-N, 0, N]) if (u + du > -k && u + du < N + k && v + dv > -k && v + dv < N + k) draw(u + du, v + dv, k);
    };
    for (const p of plumes)
      spot(p.x, p.z, p.width * 1.5, (u, v, r) => {
        const g = c.createRadialGradient(u, v, 0, u, v, r);
        g.addColorStop(0, 'rgb(255 190 110 / 0.95)');
        g.addColorStop(1, 'rgb(255 150 80 / 0)');
        c.fillStyle = g;
        c.fillRect(u - r, v - r, r * 2, r * 2);
      });
    c.fillStyle = 'rgb(13 34 39 / 0.5)';
    c.strokeStyle = 'rgb(237 243 240 / 0.34)';
    c.lineWidth = 0.8;
    for (const r of rocks)
      if (r.r > 0.5)
        spot(r.x, r.z, Math.max(r.r, s * 1.3), (u, v, k) => {
          c.beginPath();
          c.arc(u, v, k, 0, 7);
          c.fill();
          c.stroke();
        });
    this.ground = c.getImageData(0, 0, N, N).data;
  }

  /** Lets through what has been seen. */
  private cover(chart: Uint8Array): void {
    const M = CHART, raw = (i: number, j: number) => chart[((j + M) % M) * M + ((i + M) % M)]!, soft = new Float32Array(M * M);
    for (let j = 0, k = 0; j < M; j++)
      for (let i = 0; i < M; i++)
        soft[k++] = (raw(i, j) * 4 + (raw(i - 1, j) + raw(i + 1, j) + raw(i, j - 1) + raw(i, j + 1)) * 2 + raw(i - 1, j - 1) + raw(i + 1, j - 1) + raw(i - 1, j + 1) + raw(i + 1, j + 1)) / 16;
    const at = (i: number, j: number) => soft[((j + M) % M) * M + ((i + M) % M)]!, px = this.image.data, { ground } = this;
    for (let j = 0, k = 0; j < N; j++) {
      const v = ((j + 0.5) / N) * M - 0.5, b = Math.floor(v), t = v - b;
      for (let i = 0; i < N; i++, k += 4) {
        const u = ((i + 0.5) / N) * M - 0.5, a = Math.floor(u), f = u - a;
        const m = (at(a, b) * (1 - f) + at(a + 1, b) * f) * (1 - t) + (at(a, b + 1) * (1 - f) + at(a + 1, b + 1) * f) * t;
        const rim = unit(1 - Math.abs(m - 0.46) * 15) * 0.6;
        for (let n = 0; n < 3; n++) px[k + n] = ground[k + n]! + (PAPER[n]! - ground[k + n]!) * rim;
        px[k + 3] = 255 * Math.max(rim, unit((m - 0.44) * 12));
      }
    }
    this.c.putImageData(this.image, 0, 0);
  }
}

interface View {
  /** Width of the disc, in the pixels of the page. */
  size: number;
  /** World units from the middle to the rim. */
  range: number;
  /** The camera looks towards the top. */
  yaw: number;
}
/** From the world to the disc, measured from its middle, and back. */
function lens(w: World, o: View) {
  const s = o.size / 2 / o.range, sin = Math.sin(o.yaw), cos = Math.cos(o.yaw), p = w.you;
  return {
    s,
    to(q: { x: number; z: number }): [number, number] {
      const dx = wrap(q.x - p.x, w.tile), dz = wrap(q.z - p.z, w.tile);
      return [(dz * cos - dx * sin) * s, -(dx * cos + dz * sin) * s];
    },
    from(X: number, Y: number): { x: number; z: number } {
      return { x: wrap(p.x + (-X * sin - Y * cos) / s, w.tile), z: wrap(p.z + (X * cos - Y * sin) / s, w.tile) };
    },
    /** Which way a heading points on the disc, clockwise from the top. */
    turn: (hx: number, hz: number) => Math.atan2(hz * cos - hx * sin, hx * cos + hz * sin),
  };
}

/** The ground and everything that moves on it. */
function paint(c: CanvasRenderingContext2D, k: number, relief: Relief, w: World, b: Behaviour, o: View & { aspect: number }): void {
  const R = o.size / 2, L = lens(w, o), { s } = L, p = w.you, sin = Math.sin(o.yaw), cos = Math.cos(o.yaw);
  c.setTransform(k, 0, 0, k, R * k, R * k);
  c.clearRect(-R, -R, R * 2, R * 2);
  c.save();
  c.beginPath();
  c.arc(0, 0, R, 0, 7);
  c.clip();
  c.fillStyle = 'rgb(9 26 30 / 0.84)';
  c.fill();
  // Blank paper has rings on it, so distances can be told before there is anything to see.
  c.strokeStyle = 'rgb(180 200 197 / 0.17)';
  c.lineWidth = 1;
  for (let r = 25; r < o.range; r += 25) {
    c.beginPath();
    c.arc(0, 0, r * s, 0, 7);
    c.stroke();
  }
  const ground = c.createPattern(relief.canvas, 'repeat')!, q = (s * w.tile) / N;
  ground.setTransform(new DOMMatrix([-q * sin, -q * cos, q * cos, -q * sin, s * (p.x * sin - p.z * cos), s * (p.x * cos + p.z * sin)]));
  c.fillStyle = ground;
  c.fillRect(-R, -R, R * 2, R * 2);

  // What the camera looks at.
  const half = Math.atan(Math.tan(0.3665) * o.aspect), beam = c.createRadialGradient(0, 0, 0, 0, 0, Math.min(R, 62 * s));
  beam.addColorStop(0, 'rgb(237 243 240 / 0.3)');
  beam.addColorStop(1, 'rgb(237 243 240 / 0)');
  c.fillStyle = beam;
  c.beginPath();
  c.moveTo(0, 0);
  c.arc(0, 0, R, -Math.PI / 2 - half, -Math.PI / 2 + half);
  c.fill();

  const dot = (q: { x: number; z: number }, r: number, fill: string, corners = 0) => {
    const [x, y] = L.to(q);
    if (Math.hypot(x, y) > R + r) return;
    c.beginPath();
    if (corners) for (let i = 0; i < corners; i++) c.lineTo(x + Math.sin((i / corners) * 6.2832) * r, y - Math.cos((i / corners) * 6.2832) * r);
    else c.arc(x, y, r, 0, 7);
    c.closePath();
    c.fillStyle = fill;
    c.fill();
    c.stroke();
  };
  c.strokeStyle = 'rgb(9 26 30 / 0.9)';
  c.lineWidth = 1.6;
  for (const f of w.scents) if (f.kind !== 'danger' && f.kind !== 'deed') dot(f, 2.6, f.kind === 'food' ? '#ffd58a' : '#fff6c9');
  for (const f of w.scents) if (f.kind === 'danger') dot(f, 6.4, '#ff5a3c', 3);

  // Where it has been told to go.
  let last: [number, number] = [0, 0];
  c.strokeStyle = '#edf3f0';
  c.lineWidth = 1.6;
  c.setLineDash([2, 4]);
  for (const a of b.queue) {
    const to = goal(w, a);
    if (!to) continue;
    const [x, y] = L.to(to);
    c.beginPath();
    c.moveTo(...last);
    c.lineTo(x, y);
    c.stroke();
    last = [x, y];
  }
  c.setLineDash([]);
  if (last[0] || last[1]) {
    c.beginPath();
    c.arc(...last, 4.5, 0, 7);
    c.stroke();
  }
  const on = wayOn(w);
  if (on) {
    c.strokeStyle = 'rgb(9 26 30 / 0.9)';
    dot(on, 6.5, '#9adcae', 4);
  }
  // You.
  c.rotate(L.turn(p.hx, p.hz));
  c.beginPath();
  for (const [x, y] of [[0, -9.5], [6.6, 6.5], [0, 3.2], [-6.6, 6.5]] as const) c.lineTo(x, y);
  c.closePath();
  c.fillStyle = '#edf3f0';
  c.strokeStyle = 'rgb(9 26 30 / 0.95)';
  c.lineWidth = 2.4;
  c.stroke();
  c.fill();
  c.restore();
}

/** Where on the map an order leads. */
function goal(w: World, o: Order): { x: number; z: number } | null {
  switch (o.kind) {
    case 'go': case 'travel': return o;
    case 'take': return o.grain;
    case 'gather': return w.finds.find((f) => f.id === o.id) ?? null;
    case 'visit': return w.happenings?.now.find((e) => e.id === o.id) ?? null;
    case 'eat': case 'meet': case 'follow': case 'swap': return w.creatures.find((c) => c.id === o.id) ?? null;
    default: return null;
  }
}

/** What can be pointed at on the map: landmarks, known or not, genes to pick up, and what is going on. */
interface Mark { at: { x: number; z: number }; name: string; order: Order; d: number; site?: Site; find?: Find; event?: Happening; hard: boolean }
const flat = (w: World, q: { x: number; z: number }) => Math.hypot(wrap(q.x - w.you.x, w.tile), wrap(q.z - w.you.z, w.tile));
const place = (w: World, s: Site): Mark => ({ at: s, name: w.found.has(s.id) ? describe(s.place, w.lineage.id).name : 'Something you have not seen yet', order: { kind: 'travel', x: s.x, z: s.z, site: s.id }, d: flat(w, s), site: s, hard: false });
/** `most`: how many landmarks nobody has found yet are given away, the nearest first. */
function marksOf(w: World, most: number): Mark[] {
  const now = (w.happenings?.now ?? []).filter((e) => !e.kind.everywhere);
  return [
    ...w.layout.sites.filter((s) => w.found.has(s.id)).map((s) => place(w, s)),
    ...hidden(w).slice(0, most).map((x) => ({ ...place(w, x.site), hard: x.hard })),
    ...w.finds.filter((f) => f.going === undefined && !now.some((e) => e.find === f)).map((f): Mark => ({ at: f, name: `${f.kind === 'dna' ? 'Loose DNA' : 'A stranger of your kind'}: ${geneName(w, f.gene).toLowerCase()}`, order: { kind: 'gather', id: f.id }, d: flat(w, f), find: f, hard: false })),
    ...now.map((e): Mark => ({ at: e, name: e.name, order: answer(w, e)?.order ?? { kind: 'travel', x: e.x, z: e.z }, d: flat(w, e), event: e, hard: false })),
  ];
}
/** A landmark that was found is no goal any more: go to the middle of it. */
const going = (w: World, m: Mark): Choice => ({ id: m.event ? 'answer' : 'explore', label: 'Go there', icon: 'go', order: m.site && w.found.has(m.site.id) ? { kind: 'travel', x: m.at.x, z: m.at.z } : m.order });

const STAR_PATH = new Path2D(STAR), WARNING_PATH = new Path2D(WARNING);
/** Known places are diamonds, unknown ones a question, genes two strands. What is going on has a ring that runs out. */
function sign(c: CanvasRenderingContext2D, w: World, m: Mark, x: number, y: number): void {
  c.strokeStyle = 'rgb(9 26 30 / 0.95)';
  c.lineWidth = 2;
  c.beginPath();
  if (m.event) {
    const bad = m.event.kind.omen === 'bad', tone = bad ? BAD : GOOD;
    c.arc(x, y, 9.6, 0, 7);
    c.fillStyle = '#0d2227';
    c.lineWidth = 5;
    c.stroke();
    c.fill();
    c.strokeStyle = tone;
    c.lineWidth = 2.6;
    c.beginPath();
    c.arc(x, y, 9.6, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * left(m.event));
    c.stroke();
    c.save();
    c.translate(x, y);
    c.scale(0.68, 0.68);
    c.lineCap = 'round';
    c.stroke(bad ? WARNING_PATH : STAR_PATH);
    return c.restore();
  }
  if (m.site && w.found.has(m.site.id)) {
    for (let i = 0; i < 4; i++) c.lineTo(x + [0, 6.4, 0, -6.4][i]!, y + [-6.4, 0, 6.4, 0][i]!);
    c.closePath();
    c.fillStyle = '#edf3f0';
    c.stroke();
    return c.fill();
  }
  c.arc(x, y, 8.8, 0, 7);
  c.fillStyle = m.find ? GENE : '#0d2227';
  c.stroke();
  c.fill();
  if (!m.find) {
    c.strokeStyle = '#edf3f0';
    c.lineWidth = 1.7;
    c.stroke();
    c.fillStyle = m.hard ? '#8aa5a3' : '#edf3f0';
    c.font = "700 13px 'Archivo Variable', sans-serif";
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    return c.fillText('?', x, y + 1);
  }
  c.strokeStyle = '#0d2227';
  c.lineWidth = 1.5;
  for (const way of [1, -1]) {
    c.beginPath();
    for (let t = -5.6; t <= 5.6; t += 0.7) c.lineTo(x + way * 2.9 * Math.sin(t * 0.78), y + t);
    c.stroke();
  }
}

export interface MapHands { choose(c: Choice, later: boolean): void; map(): void }

/** Always on screen: what is around you, which way it lies, and how much there is left to find. */
export class MiniMap {
  readonly relief = new Relief();
  private readonly disc = h('canvas', { class: 'disc' });
  private readonly c = this.disc.getContext('2d')!;
  private readonly says = h('span', { class: 'under', hidden: true });
  private readonly count = h('span');
  private readonly bonus = h('small', { hidden: true });
  readonly el = h('section', { class: 'chart', 'aria-label': 'Map' }, this.says, this.disc);
  private era = '#888888';
  private wait = 0;
  private settled = 0;
  private view: View & { aspect: number } = { size: 0, range: 74, yaw: 0, aspect: 1.8 };
  private marks: { m: Mark; x: number; y: number }[] = [];
  private w: World | null = null;
  private pointer: [number, number] | null = null;

  constructor(hands: MapHands) {
    this.el.append(h('button', { type: 'button', class: 'places', title: 'The whole map, and what you have found (M)', onclick: () => hands.map() }, icon('map'), this.count, h('kbd', {}, 'M'), this.bonus));
    const where = (e: MouseEvent): [number, number] => {
      const r = this.disc.getBoundingClientRect(), k = this.view.size / r.width;
      return [(e.clientX - r.left - r.width / 2) * k, (e.clientY - r.top - r.height / 2) * k];
    };
    this.disc.addEventListener('click', (e) => {
      const [x, y] = where(e), w = this.w;
      if (!w || Math.hypot(x, y) > this.view.size / 2) return;
      const m = this.near(x, y);
      hands.choose(m ? going(w, m) : { id: 'explore', label: 'Go there', icon: 'go', order: { kind: 'travel', ...lens(w, this.view).from(x, y) } }, e.shiftKey);
    });
    this.disc.addEventListener('mousemove', (e) => (this.pointer = where(e)));
    this.disc.addEventListener('mouseleave', () => (this.pointer = null));
  }

  begin(w: World, era: string): void {
    this.w = w;
    this.era = era;
    this.relief.update(w, era);
    this.settled = 0;
    this.disc.setAttribute('aria-label', 'Map of what your line has seen. Click it to go somewhere.');
  }
  /** `extra` mutations more than usual at the next division. */
  reward(w: World, extra: number): void {
    const { sites } = w.layout;
    this.count.textContent = `${sites.filter((s) => w.found.has(s.id)).length} of ${sites.length} places found`;
    this.bonus.hidden = !extra;
    this.bonus.textContent = `Next ${w.stage.micro ? 'division' : 'brood'}: ${extra + 1} mutations`;
  }
  private near(x: number, y: number): Mark | null {
    return this.marks.map((q) => ({ m: q.m, d: Math.hypot(q.x - x, q.y - y) })).filter((q) => q.d < 13).sort((a, b) => a.d - b.d)[0]?.m ?? null;
  }

  update(w: World, b: Behaviour, yaw: number, aspect: number, dt: number): void {
    this.w = w;
    if ((this.wait -= dt) > 0) return;
    this.wait = 1 / 40;
    const { view, disc } = this;
    if ((this.settled -= 1) <= 0) {
      // Reading the size makes the browser lay out the page, so not every time.
      this.settled = 20;
      view.size = disc.clientWidth;
      const px = Math.round(view.size * uiScale() * Math.min(3, devicePixelRatio || 1));
      if (px && disc.width !== px) disc.width = disc.height = px;
    }
    if (!view.size) return;
    view.yaw = yaw;
    view.aspect = aspect;
    this.relief.update(w, this.era);
    paint(this.c, disc.width / view.size, this.relief, w, b, view);
    const L = lens(w, view), rim = view.size / 2 - 11;
    this.marks = marksOf(w, 2).map((m) => {
      let [x, y] = L.to(m.at);
      const d = Math.hypot(x, y), k = d > rim ? rim / d : 1;
      return { m, x: x * k, y: y * k, off: k < 1 };
    }).filter((q) => !(q.off && q.m.site && w.found.has(q.m.site.id)));
    this.c.setTransform(disc.width / view.size, 0, 0, disc.width / view.size, disc.width / 2, disc.width / 2);
    for (const q of this.marks) sign(this.c, w, q.m, q.x, q.y);

    const at = this.pointer, on = at && Math.hypot(...at) < view.size / 2, m = on ? this.near(...at) : null;
    this.says.hidden = !on;
    if (!on) return;
    const text = `${m ? m.name : 'Go here'}, ${metres((m ? m.d : flat(w, L.from(...at))) * w.lineage.unit)} away`;
    if (this.says.textContent !== text) this.says.textContent = text;
  }
}

/** The large map, with the world standing still behind it. */
export function mapPage(o: { w: World; b: Behaviour; relief: Relief; era: string; yaw: number; aspect: number; extra: number; earlier: readonly string[]; where: string; choose: (c: Choice) => void; back: () => void }): HTMLElement {
  const { w } = o, { sites } = w.layout, all = marksOf(w, sites.length), known = sites.filter((s) => w.found.has(s.id)).length, micro = w.stage.micro;
  const disc = h('canvas', { class: 'disc', role: 'img', 'aria-label': 'Map of everything your line has seen here' }), spots = h('div', { class: 'spots' }), plate = h('div', { class: 'plate' }, disc, spots);
  const away = (m: Mark) => `${metres(m.d * w.lineage.unit)} away`;
  const go = (m: Mark) => h('button', { type: 'button', class: 'quiet', onclick: () => o.choose(going(w, m)) }, 'Go there');
  const entry = (m: Mark) => {
    const s = m.site, was = !!s && w.found.has(s.id);
    if (m.event) return h('li', { class: m.event.kind.omen }, h('h3', {}, m.name), h('p', {}, `${away(m)}. ${m.event.kind.text} ${m.event.kind.note}`), h('button', { type: 'button', class: 'quiet', onclick: () => o.choose(going(w, m)) }, answer(w, m.event)?.label ?? 'Go there'));
    if (m.find) {
      const g = mutation(w.lineage.id, m.find.gene);
      return h('li', { class: 'dna' }, h('h3', {}, m.name), h('p', {}, `${away(m)}. ${g.gain}`), go(m));
    }
    return h('li', { class: was ? '' : 'dim' }, h('h3', {}, was ? m.name : 'Not found yet'), h('p', {}, was ? describe(s!.place, w.lineage.id).text : m.hard ? `${away(m)}, where this body cannot live.` : `${away(m)}.`), go(m));
  };
  const older = o.earlier.filter((id) => !sites.some((s) => s.id === id)).map((id) => placeOf(id)!);
  const more = o.extra ? `Your next ${micro ? 'division' : 'brood'} brings ${o.extra + 1} mutations to keep instead of one.` : '';

  const draw = () => {
    const size = plate.clientWidth;
    if (!size) return;
    // Seen from where you are, the far corners of the world are not left out.
    const view = { size, range: w.tile * 0.71, yaw: o.yaw, aspect: o.aspect }, L = lens(w, view), k = Math.min(3, devicePixelRatio || 1);
    disc.width = disc.height = Math.round(size * k);
    o.relief.update(w, o.era);
    paint(disc.getContext('2d')!, disc.width / size, o.relief, w, o.b, view);
    fill(spots, all.map((m) => {
      const [x, y] = L.to(m.at), was = !!m.site && w.found.has(m.site.id), left = x > size * 0.2;
      const mark = h('canvas', { width: 26 * k, height: 26 * k }), c = mark.getContext('2d')!;
      c.setTransform(k, 0, 0, k, 13 * k, 13 * k);
      sign(c, w, m, 0, 0);
      return h('button', { type: 'button', class: `spot ${left ? 'left' : ''} ${m.find ? 'dna' : m.event ? m.event.kind.omen : ''}`, title: `${(m.event && answer(w, m.event)?.label) ?? 'Go there'}, ${away(m)}`, 'aria-label': `${m.name}, ${away(m)}. Go there`, style: { left: `${x + size / 2}px`, top: `${y + size / 2}px` }, onclick: (e: Event) => { e.stopPropagation(); o.choose(going(w, m)); } },
        mark, was || m.find || m.event ? h('span', {}, m.find ? geneName(w, m.find.gene) : m.name) : null);
    }));
  };
  plate.addEventListener('click', (e) => {
    const r = plate.getBoundingClientRect(), size = plate.clientWidth, x = ((e.clientX - r.left) / r.width - 0.5) * size, y = ((e.clientY - r.top) / r.height - 0.5) * size;
    if (Math.hypot(x, y) > size / 2) return;
    o.choose({ id: 'explore', label: 'Go there', icon: 'go', order: { kind: 'travel', ...lens(w, { size, range: w.tile * 0.71, yaw: o.yaw }).from(x, y) } });
  });
  new ResizeObserver(draw).observe(plate);

  return h('div', { class: 'mappage' }, plate,
    h('section', { class: 'guide' },
      h('h1', {}, o.where),
      h('p', {}, `${known} of ${sites.length} places found, ${Math.round(seenShare(w.chart) * 100)}% of the ground seen. Click anywhere on the map to go there.`),
      h('p', { class: 'dim' }, `${known < sites.length ? `Whoever reaches a new place first finds room for more of its kind, and more offspring means more mutations to choose from: one extra for every place, up to ${MOST_EXTRA} saved up.` : 'Your line knows every place there is to find here.'} ${more}`),
      h('div', { class: 'choices' }, h('button', { type: 'button', class: 'go', onclick: o.back }, 'Back')),
      h('ul', { class: 'found' }, all.slice().sort((a, b) => Number(!!b.event) - Number(!!a.event)).map(entry)),
      older.length ? h('details', {}, h('summary', {}, `Found in earlier stages: ${older.length}`), h('dl', {}, older.map((p) => [h('dt', {}, p.name), h('dd', {}, p.text)]))) : null,
      h('p', { class: 'dim' }, `Contour lines every ${metres(o.relief.step * w.lineage.unit)}.`)));
}
