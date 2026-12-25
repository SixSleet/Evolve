/** The whole habitat on a small map, painted like a geologist's: ground in the colour of its age, with contour lines. */
import { say } from '../../lang';
import * as THREE from 'three';
import type { Orders } from '../../game/orders';
import type { Realm } from '../../sim/realm/realm';
import type { MapCamera } from '../../view/realm/map-camera';
import { sideOf } from '../../view/realm/sides';
import { h, uiScale } from '../dom';
import { omenInk } from './overlay';

type RGB = readonly [number, number, number];
const N = 240, PAPER: RGB = [237, 243, 240], DEEP: RGB = [11, 30, 35];
const unit = (k: number) => Math.min(1, Math.max(0, k));
const mix = (a: RGB, b: RGB, k: number): RGB => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const hex = (c: string): RGB => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)) as unknown as RGB;

/** The ground from above. North is up. */
export function relief(r: Realm, era: string): HTMLCanvasElement {
  const canvas = h('canvas', { width: N, height: N }), c = canvas.getContext('2d')!, image = c.createImageData(N, N), { field } = r.layout, s = r.size / N, coast = r.stage.id === 'delta', tint = hex(era);
  let H = new Float32Array(N * N), low = 1e9, high = -1e9;
  for (let j = 0, k = 0; j < N; j++) for (let i = 0; i < N; i++) H[k++] = field.height((i + 0.5) * s - r.size / 2, (j + 0.5) * s - r.size / 2);
  const at = (i: number, j: number) => H[((j + N) % N) * N + ((i + N) % N)]!;
  for (let pass = 0; pass < 2; pass++) {
    const next = new Float32Array(N * N);
    for (let j = 0, k = 0; j < N; j++) for (let i = 0; i < N; i++) next[k++] = (at(i, j) * 2 + at(i - 1, j) + at(i + 1, j) + at(i, j - 1) + at(i, j + 1)) / 6;
    H = next;
  }
  for (const y of H) [low, high] = [Math.min(low, y), Math.max(high, y)];
  const step = (high - low) / 7;
  for (let j = 0, k = 0; j < N; j++) for (let i = 0; i < N; i++, k++) {
    const y = H[k]!, g = Math.max(1e-4, Math.hypot(at(i + 1, j) - at(i - 1, j), at(i, j + 1) - at(i, j - 1)) / 2);
    let rgb = coast && y < 0 ? mix([14, 52, 66], [58, 126, 140], unit(1 + y / 11)) : mix(DEEP, tint, 0.14 + 0.36 * ((y - low) / (high - low)));
    rgb = mix(rgb, DEEP, 0.4 * unit((g / s) * 1.1));
    const q = y / step, n = Math.round(q);
    rgb = mix(rgb, PAPER, unit(1.1 - (Math.abs(q - n) * step) / g) * (n % 3 ? 0.12 : 0.26));
    image.data.set([rgb[0], rgb[1], rgb[2], 255], k * 4);
  }
  c.putImageData(image, 0, 0);
  return canvas;
}

export class MiniMap {
  readonly el: HTMLElement;
  private readonly canvas = h('canvas', { 'aria-label': say('Map. Click to go there.') });
  private readonly c = this.canvas.getContext('2d')!;
  private ground: HTMLCanvasElement | null = null;
  private side = 0;
  private ratio = 1;
  private r!: Realm;

  constructor(go: (x: number, z: number) => void) {
    this.el = h('div', { class: 'm-mini' }, this.canvas);
    const at = (e: PointerEvent) => {
      const b = this.canvas.getBoundingClientRect();
      go(((e.clientX - b.left) / b.width - 0.5) * this.r.size, ((e.clientY - b.top) / b.height - 0.5) * this.r.size);
    };
    this.canvas.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      this.canvas.setPointerCapture(e.pointerId);
      at(e);
    });
    this.canvas.addEventListener('pointermove', (e) => e.buttons & 1 && at(e));
    this.canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  }
  begin(r: Realm, era: string): void {
    this.r = r;
    this.ground = relief(r, era);
  }

  draw(r: Realm, cam: MapCamera, o: Orders, time: number): void {
    const { c, canvas, ground } = this, side = this.el.clientWidth, ratio = Math.min(3, (devicePixelRatio || 1) * uiScale());
    if (!ground || !side) return;
    if (side !== this.side || ratio !== this.ratio) {
      [this.side, this.ratio] = [side, ratio];
      canvas.width = canvas.height = Math.round(side * ratio);
    }
    const s = side / r.size, X = (x: number) => (x + r.size / 2) * s;
    c.setTransform(ratio, 0, 0, ratio, 0, 0);
    c.imageSmoothingQuality = 'high';
    c.drawImage(ground, 0, 0, side, side);
    // What you cannot see lies in the dark.
    c.fillStyle = 'rgb(7 20 24 / 0.5)';
    c.fillRect(0, 0, side, side);
    if (r.open360 < r.time) {
      c.save();
      c.beginPath();
      for (const e of r.eyes) for (const dx of [-1, 0, 1]) for (const dz of [-1, 0, 1]) {
        const x = X(e.x + dx * r.size), y = X(e.z + dz * r.size), q = e.r * s;
        if (x < -q || y < -q || x > side + q || y > side + q) continue;
        c.moveTo(x + q, y);
        c.arc(x, y, q, 0, 6.284);
      }
      c.clip();
    } else c.save();
    c.drawImage(ground, 0, 0, side, side);
    c.restore();

    for (const p of r.places) {
      const x = X(p.x), y = X(p.z);
      if (!r.known[p.i]) {
        c.fillStyle = 'rgb(237 243 240 / 0.28)';
        c.beginPath();
        c.arc(x, y, 1.8, 0, 6.284);
        c.fill();
        continue;
      }
      const who = r.told[p.i]!, ink = sideOf(r, who).css, q = Math.max(4.4, p.r * s * 0.95);
      c.globalAlpha = r.seen[p.i] ? 1 : 0.55;
      c.fillStyle = who < 0 ? 'rgb(195 205 196 / 0.3)' : ink;
      c.strokeStyle = o.places.has(p.i) || o.over.place === p.i ? '#fff' : 'rgb(7 20 24 / 0.9)';
      c.lineWidth = o.places.has(p.i) ? 2.2 : 1.2;
      c.beginPath();
      c.arc(x, y, q, 0, 6.284);
      c.fill();
      c.stroke();
      const { taker, hold } = r;
      if (taker[p.i]! >= 0 && hold[p.i]! > 0 && r.seen[p.i]) {
        c.strokeStyle = sideOf(r, taker[p.i]!).css;
        c.lineWidth = 2.4;
        c.beginPath();
        c.arc(x, y, q + 2.4, -1.57, -1.57 + 6.283 * Math.min(1, hold[p.i]!));
        c.stroke();
      }
      c.globalAlpha = 1;
    }
    for (const u of r.units) if (u.go && (r.mine(u.c) || (u.c !== r.wild.i && r.sees(u.x, u.z)))) {
      c.fillStyle = sideOf(r, u.c).css;
      c.fillRect(X(u.x) - 1, X(u.z) - 1, 2, 2);
    }
    for (const t of r.turns.list) if (t.state === 'warn' || t.state === 'on') for (const i of t.places.length < 9 ? t.places : []) {
      const p = r.places[i]!;
      c.strokeStyle = omenInk(t);
      c.globalAlpha = t.state === 'on' ? 0.9 : 0.5 + 0.5 * Math.sin(time * 6);
      c.lineWidth = 2;
      c.beginPath();
      c.arc(X(p.x), X(p.z), p.r * s + 4.5, 0, 6.284);
      c.stroke();
      c.globalAlpha = 1;
    }
    for (const g of r.gates.values()) {
      const p = r.places[g.place]!, q = p.r * s + 5 + 3 * ((time * 0.8) % 1);
      c.strokeStyle = '#ffc861';
      c.lineWidth = 2;
      c.beginPath();
      c.arc(X(p.x), X(p.z), q, 0, 6.284);
      c.stroke();
    }
    this.frame(r, cam, X, side);
  }
  /** What is on the screen right now. */
  private frame(r: Realm, cam: MapCamera, X: (x: number) => number, side: number): void {
    const { c } = this, far = cam.dist * 2.6, corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => cam.under(x!, y!) ?? { x: cam.at.x + new THREE.Vector2(Math.cos(cam.yaw), Math.sin(cam.yaw)).x * far, z: cam.at.z + Math.sin(cam.yaw) * far });
    const ox = -r.size * Math.round(cam.at.x / r.size), oz = -r.size * Math.round(cam.at.z / r.size);
    c.strokeStyle = 'rgb(255 255 255 / 0.9)';
    c.lineWidth = 1.4;
    for (const dx of [-1, 0, 1]) for (const dz of [-1, 0, 1]) {
      const p = corners.map((q) => [X(q.x + ox + dx * r.size), X(q.z + oz + dz * r.size)] as const);
      if (p.every((q) => q[0] < 0) || p.every((q) => q[0] > side) || p.every((q) => q[1] < 0) || p.every((q) => q[1] > side)) continue;
      c.beginPath();
      p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])));
      c.closePath();
      c.stroke();
    }
  }
}
