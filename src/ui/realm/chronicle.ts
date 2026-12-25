/**
 * What has been and what is coming, on one line. On the left, how large each species was next to the others: a Muller
 * plot, the way biologists draw evolution in a flask. On the right, what the Earth is about to do.
 */
import { say } from '../../lang';
import type { Realm } from '../../sim/realm/realm';
import type { Turn } from '../../sim/realm/turns';
import { sideOf } from '../../view/realm/sides';
import { fill, h, uiScale } from '../dom';
import { icon, sign } from '../icons';
import { ago, eraAt } from '../time';
import { omenInk, TURN_SIGN } from './overlay';

/** Pixels for a second, seconds between two samples, and where the present is. */
const PPS = 5, BEAT = 0.5, NOW = 0.74, HIGH = 50;
/** From the bottom up: yours grow from the ground, those who were here first lie on top. */
const RANK = { you: 0, rival: 1, wild: 2 };
interface Mark { t: number; ink: string; c: number; gone?: true }

export class Chronicle {
  readonly el: HTMLElement;
  private readonly canvas = h('canvas');
  private readonly c = this.canvas.getContext('2d')!;
  private readonly year = h('span', { class: 'm-year' });
  private readonly soon = h('span', { class: 'm-soon' });
  private samples: { t: number; n: number[] }[] = [];
  private marks: Mark[] = [];
  private next = 0;
  private w = 0;
  private ratio = 1;
  private said = '';

  constructor(private readonly go: (t: Turn) => void) {
    this.el = h('div', { class: 'm-chron' }, this.canvas, h('div', { class: 'm-foot' }, this.year, this.soon));
  }
  begin(): void {
    this.samples = [];
    this.marks = [];
    this.next = 0;
    this.said = '';
  }
  mark(r: Realm, c: number, ink: string, gone = false): void {
    this.marks.push({ t: r.time, c, ink, ...(gone && { gone: true as const }) });
  }
  sample(r: Realm): void {
    if (r.time < this.next) return;
    this.next = r.time + BEAT;
    const n = r.clades.map(() => 0);
    for (const u of r.units) n[u.c]!++;
    this.samples.push({ t: r.time, n });
    if (this.samples.length > 700) this.samples.splice(0, 200);
  }
  set(ma: number): void {
    const era = eraAt(ma), text = `${ago(ma)}, ${era.name}`;
    if (this.year.textContent !== text) this.year.textContent = text;
  }

  draw(r: Realm, time: number): void {
    const { c, canvas } = this, k = uiScale(), w = this.el.clientWidth, ratio = Math.min(3, (devicePixelRatio || 1) * k);
    if (w !== this.w || ratio !== this.ratio) {
      [this.w, this.ratio] = [w, ratio];
      canvas.width = Math.round(w * ratio);
      canvas.height = Math.round(HIGH * ratio);
      canvas.style.height = `${HIGH}px`;
    }
    c.setTransform(ratio, 0, 0, ratio, 0, 0);
    c.clearRect(0, 0, w, HIGH);
    const now = Math.round(w * NOW), x = (t: number) => now + (t - r.time) * PPS, list = this.samples.filter((s) => x(s.t) > -PPS * 2);
    c.fillStyle = 'rgb(9 26 30 / 0.66)';
    c.fillRect(0, 0, w, HIGH);

    // Who there was, one band on top of the other.
    const live = r.clades.map(() => 0);
    for (const u of r.units) live[u.c]!++;
    const all = [...list, { t: r.time, n: live }], sum = all.map((s) => s.n.reduce((a, b) => a + b, 0) || 1), base = all.map(() => 0);
    for (const { i, side } of [...r.clades].sort((a, b) => RANK[a.side] - RANK[b.side] || (a.side === 'you' ? a.i - b.i : b.i - a.i))) {
      c.beginPath();
      all.forEach((s, j) => {
        const y = HIGH * (1 - base[j]!);
        if (j) c.lineTo(x(s.t), y);
        else c.moveTo(x(s.t), y);
      });
      for (let j = all.length - 1; j >= 0; j--) c.lineTo(x(all[j]!.t), HIGH * (1 - (base[j] = base[j]! + (all[j]!.n[i] ?? 0) / sum[j]!)));
      c.closePath();
      c.globalAlpha = side === 'wild' ? 0.2 : side === 'you' ? 0.95 : 0.74;
      c.fillStyle = sideOf(r, i).css;
      c.fill();
    }
    c.globalAlpha = 1;
    // When a gene of yours began to spread, and when somebody died out.
    for (const m of this.marks) {
      const at = x(m.t);
      if (at < 0) continue;
      if (m.gone) {
        c.strokeStyle = '#edf3f0';
        c.lineWidth = 2;
        c.beginPath();
        c.moveTo(at - 4, 4);
        c.lineTo(at + 4, 12);
        c.moveTo(at + 4, 4);
        c.lineTo(at - 4, 12);
        c.stroke();
        continue;
      }
      c.fillStyle = m.ink;
      c.strokeStyle = '#0d2227';
      c.lineWidth = 1.5;
      c.beginPath();
      c.arc(at, HIGH - 7, 3.6, 0, 6.284);
      c.fill();
      c.stroke();
    }
    this.marks = this.marks.filter((m) => x(m.t) > -20);

    // What is coming, and what is still going on.
    c.fillStyle = 'rgb(9 26 30 / 0.5)';
    c.fillRect(now, 0, w - now, HIGH);
    c.strokeStyle = 'rgb(237 243 240 / 0.14)';
    c.lineWidth = 1;
    for (let s = 10; now + s * PPS < w; s += 10) {
      c.beginPath();
      c.moveTo(now + s * PPS + 0.5, HIGH - 6);
      c.lineTo(now + s * PPS + 0.5, HIGH);
      c.stroke();
    }
    for (const t of r.turns.list) {
      if (t.state === 'over') continue;
      const ink = omenInk(t), from = Math.max(now, x(t.at)), end = Math.min(w, x(t.at + t.kind.life));
      if (end <= now) continue;
      c.fillStyle = ink;
      c.globalAlpha = t.state === 'on' ? 0.42 : 0.24;
      c.fillRect(from, 0, end - from, HIGH);
      c.globalAlpha = 1;
      c.fillRect(from, 0, 2.5, HIGH);
      const cx = Math.min(w - 13, from + 17);
      c.beginPath();
      c.arc(cx, HIGH / 2, 11.5 + (t.state === 'warn' ? 1.2 * Math.sin(time * 6) : 0), 0, 6.284);
      c.fill();
      c.save();
      c.translate(cx - 8.4, HIGH / 2 - 8.4);
      c.scale(0.7, 0.7);
      c.strokeStyle = '#0d2227';
      c.lineWidth = 2.4;
      c.lineCap = c.lineJoin = 'round';
      c.stroke(sign(TURN_SIGN[t.kind.id] ?? 'about'));
      c.restore();
    }
    c.fillStyle = '#edf3f0';
    c.fillRect(now - 1, 0, 2, HIGH);
    this.tell(r);
  }
  private tell(r: Realm): void {
    const t = [...r.turns.list].filter((q) => q.state === 'warn' || q.state === 'on').sort((a, b) => Number(a.state === 'on') - Number(b.state === 'on') || a.at - b.at)[0];
    const left = t ? Math.max(0, Math.ceil(t.state === 'warn' ? t.at - r.time : t.at + t.kind.life - r.time)) : 0, key = t ? `${t.id}${t.state}${left}` : '';
    if (key === this.said) return;
    this.said = key;
    if (!t) return fill(this.soon);
    fill(this.soon, h('button', { type: 'button', style: { '--f': omenInk(t) }, title: t.kind.note, onclick: () => this.go(t) }, icon(TURN_SIGN[t.kind.id] ?? 'about'), t.kind.name, h('b', {}, say(t.state === 'warn' ? '{n} s' : '{n} s left', { n: left }))));
  }
}
