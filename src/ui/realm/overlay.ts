/** Everything that is written over the map: how many live where, who is on the way, what would happen there. Always as sharp as the screen. */
import { many, say } from '../../lang';
import * as THREE from 'three';
import { bandsOf, odds, type Band, type Orders } from '../../game/orders';
import type { News, Realm } from '../../sim/realm/realm';
import { mutation } from '../../sim/run';
import type { Perk, Spot } from '../../sim/realm/places';
import { whose } from '../../sim/realm/split';
import { lacks, NEED } from '../../sim/realm/stats';
import type { Turn } from '../../sim/realm/turns';
import type { Ground } from '../../view/realm/ground';
import type { MapCamera } from '../../view/realm/map-camera';
import { sideOf } from '../../view/realm/sides';
import { sign, type Sign } from '../icons';

const INK = 'rgb(7 22 26 / 0.84)', PAPER = '#edf3f0', SOFT = '#b4c8c5', GOOD = '#9adcae', BAD = '#ff9275', GOLD = '#ffc861';
export const PERK_SIGN: Record<Perk, Sign> = { cover: 'shield', food: 'food', dna: 'genome', nursery: 'egg', lookout: 'eye' };
/** What a turn of events looks like, by its kind. */
export const TURN_SIGN: Record<string, Sign> = { eruption: 'blast', surge: 'blast', fade: 'down', plague: 'virus', oxygen: 'air', mud: 'wave', bloom: 'leaf', storm: 'wave', ice: 'snow', stale: 'air', ash: 'cloud', slide: 'wave', dead: 'wave', drought: 'drop', rain: 'drop', flood: 'wave' };
export const omenInk = (t: Pick<Turn, 'kind'>): string => ({ good: GOOD, bad: BAD, mixed: GOLD })[t.kind.omen];
const cl = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
const v = new THREE.Vector3();

interface Dot { x: number; y: number; ok: boolean }
interface Float { x: number; y: number; z: number; text: string; ink: string; t: number; big: boolean }

export class Overlay {
  readonly el = document.createElement('canvas');
  private readonly c = this.el.getContext('2d')!;
  private w = 1;
  private h = 1;
  private ratio = 1;
  /** Size of the words, as the player likes it. */
  private k = 1;
  private floats: Float[] = [];
  private shown: number[] = [];

  constructor() {
    this.el.className = 'm-marks';
    this.el.setAttribute('aria-hidden', 'true');
  }
  resize(w: number, h: number, ratio: number, scale: number): void {
    this.w = w;
    this.h = h;
    this.ratio = ratio;
    this.k = scale;
    this.el.width = Math.round(w * ratio);
    this.el.height = Math.round(h * ratio);
  }

  // ── From the world to the screen ───────────────────────────────────────

  at(cam: MapCamera, x: number, y: number, z: number): Dot {
    cam.near(x, y, z, v).project(cam.camera);
    return { x: (v.x * 0.5 + 0.5) * this.w, y: (0.5 - v.y * 0.5) * this.h, ok: v.z < 1 && Math.abs(v.x) < 1.25 && Math.abs(v.y) < 1.25 };
  }
  /** A place on the screen: its middle, half its width and half its height. */
  spot(cam: MapCamera, p: Spot): Dot & { rx: number; ry: number } {
    const d = this.at(cam, p.x, p.y, p.z), { fov } = cam.camera, far = v.copy(cam.camera.position).distanceTo(cam.near(p.x, p.y, p.z, new THREE.Vector3()));
    const rx = ((p.r + 1.2) / far / Math.tan((fov * Math.PI) / 360)) * this.h * 0.5;
    return { ...d, rx, ry: rx * Math.sin(cam.pitch) };
  }
  /** Something that rises from a place and fades. */
  rise(at: { x: number; z: number }, y: number, text: string, ink = GOLD, big = false): void {
    this.floats.push({ x: at.x, z: at.z, y, text, ink, t: 0, big });
  }
  tell(n: News, r: Realm, ground: Ground): void {
    if (n.t === 'took' && (r.mine(n.by) || r.mine(n.from))) {
      const p = r.places[n.place]!;
      this.rise(p, ground.top(p.x, p.z) + 3, r.mine(n.by) ? say('Yours') : say('Lost'), r.mine(n.by) ? sideOf(r, n.by).css : BAD, true);
    } else if (n.t === 'point' && n.place !== undefined) {
      const p = r.places[n.place]!;
      this.rise(p, ground.top(p.x, p.z) + 6, `+${many(n.n, 'mutation')}`, '#9cc8ff', true);
    } else if (n.t === 'mutated' && r.clades[n.c]!.side === 'rival') {
      // Others evolve as well, where you can see them.
      const p = r.places.filter((q) => r.seen[q.i] && r.n[n.c]![q.i]).sort((a, b) => r.n[n.c]![b.i]! - r.n[n.c]![a.i]!)[0], id = [...n.ids].reverse().find((g) => !g.includes('.'));
      if (p && id) this.rise(p, ground.top(p.x, p.z) + 4, mutation(r.clades[n.c]!.lineage, id).name, sideOf(r, n.c).css);
    }
  }

  // ── The picture ────────────────────────────────────────────────────────

  draw(r: Realm, cam: MapCamera, ground: Ground, o: Orders, time: number, real: number, hint: { from: number; to: number } | null): void {
    const { c, k } = this;
    c.setTransform(this.ratio, 0, 0, this.ratio, 0, 0);
    c.clearRect(0, 0, this.w, this.h);
    c.lineCap = c.lineJoin = 'round';
    const bands = bandsOf(r, (i) => i !== r.wild.i);
    for (const b of bands) this.band(r, cam, ground, o, b, time);
    if (hint && !o.drag) this.hint(r, cam, hint, time);
    if (o.drag) this.arrows(r, cam, ground, o, time);
    // The names of what is far away give way to those in front.
    const spots = r.places.map((p) => ({ p, d: this.spot(cam, p) })).filter((s) => s.d.ok && r.known[s.p.i]).sort((a, b) => a.d.y - b.d.y);
    for (const s of spots) this.place(r, cam, o, s.p, s.d, time, real);
    this.floats = this.floats.filter((f) => (f.t += real) < 1.8);
    for (const f of this.floats) {
      const d = this.at(cam, f.x, f.y, f.z), a = cl((1.8 - f.t) * 2);
      if (d.ok) this.words(f.text, d.x, d.y - 26 * k - 34 * k * (1 - (1 - f.t / 1.8) ** 2), f.big ? 17 : 14, f.ink, 'center', a, 650);
    }
    if (o.box) {
      const { x0, y0, x1, y1 } = o.box;
      c.fillStyle = 'rgb(111 227 220 / 0.1)';
      c.strokeStyle = sideOf(r, r.lead).css;
      c.lineWidth = 1.5;
      c.fillRect(x0, y0, x1 - x0, y1 - y0);
      c.strokeRect(x0, y0, x1 - x0, y1 - y0);
    }
  }

  private words(text: string, x: number, y: number, size: number, ink: string, align: CanvasTextAlign = 'left', alpha = 1, weight = 600): number {
    const { c, k } = this;
    c.font = `${weight} ${size * k}px 'Archivo Variable', system-ui, sans-serif`;
    c.textAlign = align;
    c.textBaseline = 'middle';
    c.globalAlpha = alpha;
    c.lineWidth = 3.2 * k;
    c.strokeStyle = 'rgb(5 16 19 / 0.78)';
    c.strokeText(text, x, y);
    c.fillStyle = ink;
    c.fillText(text, x, y);
    c.globalAlpha = 1;
    return c.measureText(text).width;
  }
  private icon(id: Sign, x: number, y: number, size: number, ink: string, width = 2): void {
    const { c, k } = this, s = (size * k) / 24;
    c.save();
    c.translate(x - 12 * s, y - 12 * s);
    c.scale(s, s);
    c.lineWidth = width;
    c.strokeStyle = ink;
    c.stroke(sign(id));
    c.restore();
  }

  /** The flag of a place: who lives there and how many, how full it is, what is special about it. */
  private place(r: Realm, cam: MapCamera, o: Orders, p: Spot, d: Dot & { rx: number; ry: number }, time: number, real: number): void {
    const { c, k } = this, i = p.i, seen = r.seen[i]!, mine = r.our[i]!, y = d.y - d.ry - 15 * k, lead = whose(r, i) ?? r.you;
    const here = r.clades.map((q) => ({ q, n: r.n[q.i]![i]! })).filter((s) => s.n > 0 && (seen || s.q.side === 'you'));
    const over = o.over.place === i, picked = o.places.has(i), asked = over || picked || !!o.drag || o.any;
    const items: { w: number; draw: (x: number) => void }[] = [];
    // Numbers grow for a moment when they change.
    for (const { q, n } of here) {
      const text = String(n), ink = sideOf(r, q.i).css, size = q.side === 'you' ? 20 : q.side === 'wild' ? 14 : 18;
      c.font = `700 ${size * k}px 'Archivo Variable', system-ui, sans-serif`;
      const w = c.measureText(text).width + 3 * k;
      items.push({ w, draw: (x) => {
        c.font = `700 ${size * k}px 'Archivo Variable', system-ui, sans-serif`;
        c.textAlign = 'left';
        c.fillStyle = q.side === 'wild' ? SOFT : ink;
        c.fillText(text, x, y + 0.5 * k);
      } });
    }
    if (!seen && !mine) {
      const who = r.told[i]!, ink = who >= 0 ? sideOf(r, who).css : SOFT;
      items.push({ w: 10 * k, draw: (x) => { c.font = `700 ${16 * k}px 'Archivo Variable', system-ui, sans-serif`; c.textAlign = 'left'; c.fillStyle = ink; c.fillText('?', x, y + 0.5 * k); } });
    }
    if (p.perk) items.push({ w: 16 * k, draw: (x) => this.icon(PERK_SIGN[p.perk!], x + 8 * k, y, 17, '#cfe0dd', 1.9) });
    if (items.length) {
      const fight = mine > 0 && here.some((s) => s.q.side !== 'you'), ring = mine > 0 && !fight ? 13 * k : 0, gap = 7 * k, w = items.reduce((s, q) => s + q.w + gap, -gap) + (ring ? ring * 2 + 5 * k : 0), h = 27 * k, x0 = d.x - w / 2 - 9 * k;
      c.fillStyle = INK;
      c.beginPath();
      c.roundRect(x0, y - h / 2, w + 18 * k, h, 4 * k);
      c.fill();
      if (picked || over) {
        c.lineWidth = 2 * k;
        c.strokeStyle = picked ? PAPER : 'rgb(237 243 240 / 0.55)';
        c.stroke();
      }
      let x = x0 + 9 * k;
      if (ring) {
        // How many more it feeds.
        const room = r.room[lead.i]![i]!, load = r.load(lead.i, i), full = cl(load / Math.max(1, room)), at = (this.shown[i] = (this.shown[i] ?? full) + (full - (this.shown[i] ?? full)) * (1 - Math.exp(-real * 6))), ink = load > room + 1 ? BAD : at > 0.93 ? GOLD : sideOf(r, lead.i).css;
        c.lineWidth = 3.4 * k;
        c.strokeStyle = 'rgb(237 243 240 / 0.16)';
        c.beginPath();
        c.arc(x + ring - 3 * k, y, 8 * k, 0, 6.284);
        c.stroke();
        c.strokeStyle = ink;
        c.beginPath();
        c.arc(x + ring - 3 * k, y, 8 * k, -1.571, -1.571 + 6.283 * Math.max(0.03, at));
        c.stroke();
        x += ring * 2;
      }
      c.textBaseline = 'middle';
      for (const q of items) {
        q.draw(x);
        x += q.w + gap;
      }
      if (fight) this.balance(r, p, x0, y + h / 2 + 3 * k, w + 18 * k);
    }
    if (over || picked || cam.dist < 40) this.words(p.name, d.x, y - 23 * k, 14, PAPER, 'center', 1, 620);
    // Why they could not live there.
    if (asked && !(o.drag && over)) {
      const no = lacks(r.asks(p), r.you.traits), fit = r.fits[r.lead]![i]!;
      if (no && !mine) this.words(NEED[no.need].lacks, d.x, y + 23 * k, 13, fit < 0 ? BAD : GOLD, 'center', 1, 620);
    }
    this.warnings(r, p, d, y, time);
  }
  /** Who is winning: both sides of a bar, by strength and not by number. */
  private balance(r: Realm, p: Spot, x: number, y: number, w: number): void {
    const { c, k } = this, might = r.clades.map((q) => (r.n[q.i]![p.i]! ? r.might(q.i, r.n[q.i]![p.i]!) ** 2 : 0)), all = might.reduce((a, b) => a + b, 0) || 1;
    let at = x;
    might.forEach((m, i) => {
      const part = (m / all) * w;
      c.fillStyle = sideOf(r, i).css;
      c.fillRect(at, y, part, 4 * k);
      at += part;
    });
  }
  private warnings(r: Realm, p: Spot, d: Dot & { rx: number; ry: number }, y: number, time: number): void {
    const { c, k } = this, list = r.turns.list.filter((t) => t.places.includes(p.i) && (t.state === 'warn' || t.state === 'on') && t.places.length < 9);
    list.forEach((t, j) => {
      const ink = omenInk(t), left = t.state === 'warn' ? t.at - r.time : t.at + t.kind.life - r.time, warn = t.state === 'warn', x = d.x + (j - (list.length - 1) / 2) * 60 * k, at = y - 47 * k;
      c.strokeStyle = ink;
      c.globalAlpha = warn ? 0.55 + 0.45 * Math.sin(time * (left < 5 ? 12 : 5)) ** 2 : 0.9;
      c.lineWidth = 2.5 * k;
      c.setLineDash(warn ? [9 * k, 7 * k] : []);
      c.beginPath();
      c.ellipse(d.x, d.y, d.rx + (6 + j * 6) * k, d.ry + (5 + j * 5) * k, 0, 0, 6.284);
      c.stroke();
      c.setLineDash([]);
      c.globalAlpha = 1;
      c.fillStyle = ink;
      c.beginPath();
      c.roundRect(x - 27 * k, at - 13 * k, 54 * k, 26 * k, 4 * k);
      c.fill();
      this.icon(TURN_SIGN[t.kind.id] ?? 'about', x - 13 * k, at, 18, '#0d2227', 2.2);
      c.font = `700 ${15 * k}px 'Archivo Variable', system-ui, sans-serif`;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillStyle = '#0d2227';
      c.fillText(String(Math.max(0, Math.ceil(left))), x + 11 * k, at + 0.5 * k);
    });
  }

  // ── Who is on the way ──────────────────────────────────────────────────

  private band(r: Realm, cam: MapCamera, ground: Ground, o: Orders, b: Band, time: number): void {
    const own = r.mine(b.c);
    // You see only what your own can see.
    if (!own && !r.sees(b.x, b.z)) return;
    const { c, k } = this, ink = sideOf(r, b.c).css, y = ground.top(b.x, b.z) + 2, a = this.at(cam, b.x, y, b.z), to = r.places[b.to], going = Math.hypot(near(b.tx - b.x, r.size), near(b.tz - b.z, r.size)) > 3;
    const threat = !own && to && (r.mine(r.owner[b.to]!) || r.our[b.to]! > 0);
    if (going && (own || threat)) {
      const ex = b.x + near((to?.x ?? b.tx) - b.x, r.size), ez = b.z + near((to?.z ?? b.tz) - b.z, r.size), e = this.line(cam, b.x, y, b.z, ex, (to?.y ?? ground.floor(ex, ez)) + 1, ez);
      if (e) {
        c.strokeStyle = threat ? BAD : ink;
        c.lineWidth = 2.6 * k;
        c.globalAlpha = 0.85;
        c.setLineDash([2 * k, 9 * k]);
        c.lineDashOffset = -time * 46 * k;
        c.beginPath();
        c.moveTo(e[0].x, e[0].y);
        c.lineTo(e[1].x, e[1].y);
        c.stroke();
        c.setLineDash([]);
        c.globalAlpha = 1;
      }
    }
    if (!a.ok) return;
    const up = a.y - 24 * k, picked = o.bands.has(b.id) || o.over.band === b.id;
    c.font = `700 ${16 * k}px 'Archivo Variable', system-ui, sans-serif`;
    const w = c.measureText(String(b.n)).width + 14 * k;
    c.fillStyle = picked ? PAPER : INK;
    c.beginPath();
    c.roundRect(a.x - w / 2, up - 11 * k, w, 22 * k, 4 * k);
    c.fill();
    if (threat) {
      c.strokeStyle = BAD;
      c.lineWidth = 2 * k;
      c.stroke();
    }
    c.fillStyle = picked ? '#0d2227' : ink;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText(String(b.n), a.x, up + 0.5 * k);
  }
  /** Two points on the map as they are on the screen, the second one near the first. */
  private line(cam: MapCamera, x0: number, y0: number, z0: number, x1: number, y1: number, z1: number): [Dot, Dot] | null {
    const p = cam.near(x0, y0, z0, new THREE.Vector3()), q = new THREE.Vector3(p.x + x1 - x0, y1, p.z + z1 - z0), on = (o: THREE.Vector3): Dot => {
      o.project(cam.camera);
      return { x: (o.x * 0.5 + 0.5) * this.w, y: (0.5 - o.y * 0.5) * this.h, ok: o.z < 1 };
    };
    const a = on(p), b = on(q);
    return a.ok && b.ok ? [a, b] : null;
  }
  /** What the order would do, before it is given. */
  private arrows(r: Realm, cam: MapCamera, ground: Ground, o: Orders, time: number): void {
    const { c, k } = this, { drag, over } = o, to = over.place >= 0 ? r.places[over.place]! : null, end = to ?? over.ground;
    if (!drag || !end) return;
    const bands = bandsOf(r, (i) => r.mine(i)), from = [...drag.places.filter((p) => p !== over.place).map((p) => r.places[p]!), ...bands.filter((b) => drag.bands.includes(b.id))];
    if (!from.length) return;
    const troop = o.going(drag, this.shared, over.place), n = [...troop.values()].reduce((a, b) => a + b, 0), who = r.clades[[...troop].sort((a, b) => b[1] - a[1])[0]?.[0] ?? r.lead]!, plain = sideOf(r, who.i).css;
    const fit = to ? r.fits[who.i]![to.i]! : 1, foes = to && r.seen[to.i] && r.clades.some((q) => q.side !== 'you' && r.n[q.i]![to.i]), q = to && foes ? odds(r, troop, to.i) : Infinity;
    const ink = fit < 0 ? BAD : q < 0.75 ? BAD : q < 1.35 || fit < 1 ? GOLD : plain;
    let tip: Dot | null = null;
    for (const f of from) {
      const ex = f.x + near(end.x - f.x, r.size), ez = f.z + near(end.z - f.z, r.size), l = this.line(cam, f.x, ground.floor(f.x, f.z) + 1, f.z, ex, ground.floor(end.x, end.z) + 1, ez);
      if (!l) continue;
      const [a, b] = l, dx = b.x - a.x, dy = b.y - a.y, long = Math.hypot(dx, dy) || 1, ux = dx / long, uy = dy / long, bow = Math.min(60, long * 0.14);
      const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2 - bow, hx = b.x - ux * 4, hy = b.y - uy * 4, ang = Math.atan2(b.y - my, b.x - mx);
      c.strokeStyle = 'rgb(5 16 19 / 0.55)';
      c.lineWidth = 9 * k;
      const trace = () => { c.beginPath(); c.moveTo(a.x, a.y); c.quadraticCurveTo(mx, my, hx, hy); c.stroke(); };
      trace();
      c.strokeStyle = ink;
      c.lineWidth = 5 * k;
      trace();
      c.strokeStyle = 'rgb(255 255 255 / 0.75)';
      c.lineWidth = 2 * k;
      c.setLineDash([3 * k, 15 * k]);
      c.lineDashOffset = -time * 70 * k;
      trace();
      c.setLineDash([]);
      c.fillStyle = ink;
      c.beginPath();
      c.moveTo(b.x + Math.cos(ang) * 6 * k, b.y + Math.sin(ang) * 6 * k);
      for (const s of [2.55, -2.55]) c.lineTo(b.x + Math.cos(ang + s) * 19 * k, b.y + Math.sin(ang + s) * 19 * k);
      c.closePath();
      c.fill();
      tip = b;
    }
    if (!tip) return;
    // One line that says how it would end.
    const no = to ? lacks(r.asks(to), who.traits) : null, room = to ? Math.round(r.room[who.i]![to.i]! - r.load(who.i, to.i)) : 0;
    const word = !to ? say('Camp in the open') : no && fit < 0 ? say('{lacks}: they would die there', { lacks: NEED[no.need].lacks }) : foes ? say(q < 0.75 ? 'They are stronger' : q < 1.35 ? 'It could go either way' : 'You are stronger') : no ? say('{lacks}: feeds only a few', { lacks: NEED[no.need].lacks }) : r.mine(r.owner[to.i]!) ? (n > room ? say('Room for {n} more', { n: Math.max(0, room) }) : say('Join them')) : say(r.seen[to.i] ? 'Settle there' : 'Nobody knows who is there');
    this.words(String(n), tip.x, tip.y - 40 * k, 26, PAPER, 'center', 1, 720);
    this.words(word, tip.x, tip.y - 18 * k, 14, ink === plain ? PAPER : ink, 'center', 1, 640);
  }
  /** Share that goes with the keys that are held right now. */
  shared = 0.5;

  /** Shows a newcomer where to draw. */
  private hint(r: Realm, cam: MapCamera, h: { from: number; to: number }, time: number): void {
    const { c, k } = this, f = r.places[h.from]!, t = r.places[h.to]!, l = this.line(cam, f.x, f.y + 1, f.z, f.x + near(t.x - f.x, r.size), t.y + 1, f.z + near(t.z - f.z, r.size));
    if (!l) return;
    const [a, b] = l, u = (time * 0.42) % 1.25, e = cl(u * 1.1), at = 1 - (1 - e) ** 2, x = a.x + (b.x - a.x) * at, y = a.y + (b.y - a.y) * at, fade = u > 1 ? 1 - (u - 1) * 4 : 1;
    c.globalAlpha = 0.9 * cl(fade);
    c.strokeStyle = PAPER;
    c.lineWidth = 3 * k;
    c.setLineDash([1, 9 * k]);
    c.beginPath();
    c.moveTo(a.x, a.y);
    c.lineTo(x, y);
    c.stroke();
    c.setLineDash([]);
    // A pointer that draws.
    c.fillStyle = PAPER;
    c.strokeStyle = '#0d2227';
    c.lineWidth = 1.6 * k;
    c.beginPath();
    [[0, 0], [0, 21], [5, 16.5], [8.6, 24.5], [12, 23], [8.6, 15.4], [15, 15]].forEach(([px, py], i) => (i ? c.lineTo(x + px! * k, y + py! * k) : c.moveTo(x, y)));
    c.closePath();
    c.fill();
    c.stroke();
    c.globalAlpha = 1;
  }
}
const near = (d: number, size: number) => d - size * Math.round(d / size);
