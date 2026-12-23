import * as THREE from 'three';
import type { LineageId } from '../sim/trees';
import type { World } from '../sim/world';
import { fill, h } from './dom';
import { metres } from './text';
import { ago, Column, eraAt } from './time';

interface Gauge { row: HTMLElement; bar: HTMLElement; limit: HTMLElement; label: HTMLElement; value: HTMLElement }

/** One line per thing that can kill you here, with your own limit marked on it. */
function gauge(name: string): Gauge {
  const bar = h('i'), limit = h('u'), label = h('span', {}, name), value = h('b');
  return { bar, limit, label, value, row: h('div', { class: 'gauge' }, label, value, h('div', { class: 'track' }, bar, limit)) };
}

const HAZARD: Partial<Record<LineageId, 'heat' | 'oxygen' | 'uv'>> = { luca: 'heat', archaeon: 'oxygen', cyano: 'uv', alga: 'uv' };
const v = new THREE.Vector3();

export class Hud {
  readonly el: HTMLElement;
  readonly column = new Column();
  private readonly who = h('h2');
  private readonly when = h('p');
  private readonly goal = h('p', { class: 'goal' });
  private readonly road = h('div', { class: 'road' });
  private readonly health = gauge('Health');
  private readonly energy = gauge('Energy');
  private readonly growth = gauge('Growth');
  private readonly hazard = gauge('');
  private readonly food = gauge('');
  private readonly breath = gauge('Oxygen in the body');
  private readonly moist = gauge('Moisture');
  private readonly virus = gauge('Virus copies');
  private readonly notes = h('div', { class: 'notes', role: 'status', 'aria-live': 'polite' });
  private readonly prompt = h('button', { class: 'prompt', type: 'button' });
  private readonly scale = h('div', { class: 'scale' }, h('span'));
  private readonly ring = h('div', { class: 'ring', 'aria-hidden': 'true' });
  private readonly marks: HTMLElement[] = [];
  private readonly flash = h('div', { class: 'flash' });
  private shown = new Map<HTMLElement, boolean>();
  onPrompt: () => void = () => {};

  constructor() {
    this.prompt.addEventListener('click', () => this.onPrompt());
    this.prompt.hidden = true;
    for (let i = 0; i < 9; i++) {
      const m = h('i');
      this.marks.push(m);
      this.ring.append(m);
    }
    this.growth.row.classList.add('growth');
    this.el = h('div', { class: 'hud' },
      this.flash, this.ring,
      h('div', { class: 'top' }, h('div', { class: 'who' }, this.who, this.when), h('div', { class: 'aim' }, this.goal, this.road)),
      this.notes, this.prompt,
      h('div', { class: 'vitals' }, this.health.row, this.energy.row, this.growth.row),
      h('div', { class: 'around' }, this.virus.row, this.breath.row, this.moist.row, this.hazard.row, this.food.row),
      this.scale);
  }

  begin(w: World, name: string, year: number, generation: number): void {
    fill(this.who, name);
    fill(this.when, `Generation ${generation + 1}, ${ago(year)}`);
    this.column.set(year);
    document.documentElement.style.setProperty('--era', eraAt(year).color);
    const deed = w.deeds[0]?.t;
    fill(this.goal, deed ? deed.how : w.lineage.goal);
    this.road.hidden = !deed;
    if (deed) fill(this.road, h('span', {}, deed.name), h('div', { class: 'track' }, h('i')));
    this.notes.replaceChildren();
  }

  private show(g: Gauge, on: boolean): void {
    if (this.shown.get(g.row) === on) return;
    this.shown.set(g.row, on);
    g.row.hidden = !on;
  }
  private set(g: Gauge, k: number, text: string, limit?: number, bad = false): void {
    g.bar.style.transform = `scaleX(${Math.min(1, Math.max(0, k)).toFixed(3)})`;
    if (g.value.textContent !== text) g.value.textContent = text;
    g.limit.hidden = limit === undefined;
    if (limit !== undefined) g.limit.style.left = `${Math.min(100, limit * 100).toFixed(1)}%`;
    g.row.classList.toggle('bad', bad);
  }

  update(w: World, camera: THREE.PerspectiveCamera, at: THREE.Vector3, unwrap: (o: { x: number; y: number; z: number }, out: THREE.Vector3) => THREE.Vector3): void {
    const y = w.you, t = w.traits, c = w.here, L = w.lineage;
    this.set(this.health, y.health / w.body.maxHealth, `${Math.ceil(y.health)}`, undefined, y.health < w.body.maxHealth * 0.35);
    this.set(this.energy, y.energy / w.body.storage, `${Math.ceil(y.energy)}`, undefined, y.energy < w.body.storage * 0.18);
    const waiting = y.biomass < 1 && y.pool < 1 ? 'needs food' : `${Math.floor(y.biomass * 100)}%`;
    this.set(this.growth, y.biomass, waiting);

    const danger = HAZARD[L.id];
    this.show(this.hazard, !!danger);
    if (danger === 'heat') {
      this.hazard.label.textContent = 'Temperature';
      this.set(this.hazard, (c.temperature - 20) / 110, `${Math.round(c.temperature)} °C`, (t.heat - 20) / 110, c.temperature > t.heat);
    } else if (danger === 'oxygen') {
      this.hazard.label.textContent = 'Oxygen in the water';
      this.set(this.hazard, c.oxygen / 1.4, `${Math.round(c.oxygen * 100)}%`, t.oxygen / 1.4, c.oxygen > t.oxygen);
    } else if (danger === 'uv') {
      this.hazard.label.textContent = 'Ultraviolet';
      this.set(this.hazard, c.uv, c.uv < 0.02 ? 'none' : `${Math.round(c.uv * 100)}%`, 0.1, c.uv > 0.1);
    }
    this.show(this.food, !!L.fuel || !!L.light);
    if (L.fuel) {
      this.food.label.textContent = 'Hydrogen';
      this.set(this.food, c.fuel, c.fuel < 0.05 ? 'trace' : `${Math.round(c.fuel * 100)}%`);
    } else if (L.light) {
      this.food.label.textContent = w.clock.sun < 0 ? 'Light (night)' : 'Light';
      this.set(this.food, c.light, `${Math.round(c.light * 100)}%`);
    }
    this.show(this.breath, L.oxygen === 'need');
    if (L.oxygen === 'need') this.set(this.breath, y.oxygen, `${Math.round(y.oxygen * 100)}%`, undefined, y.oxygen < 0.25);
    this.show(this.moist, w.stage.id === 'delta');
    this.set(this.moist, y.moisture, `${Math.round(y.moisture * 100)}%`, undefined, y.moisture < 0.25);
    this.show(this.virus, y.virus > 0);
    if (y.virus > 0) this.set(this.virus, y.virus / 4, `${Math.ceil(2 ** Math.min(8, y.virus * 2))}`, undefined, true);

    const d = w.deeds[0];
    if (d) (this.road.querySelector('i') as HTMLElement).style.transform = `scaleX(${Math.min(1, d.progress)})`;

    // Smell, felt as a direction: marks on a ring around the body.
    const dist = Math.max(0.01, camera.position.distanceTo(at));
    const px = innerHeight / (2 * Math.tan((camera.fov * Math.PI) / 360) * dist);
    const centre = v.copy(at).project(camera);
    const cx = (centre.x * 0.5 + 0.5) * innerWidth, cy = (-centre.y * 0.5 + 0.5) * innerHeight;
    const r = Math.min(innerWidth, innerHeight) * 0.27;
    this.ring.style.transform = `translate(${cx.toFixed(1)}px, ${cy.toFixed(1)}px)`;
    this.marks.forEach((m, i) => {
      const s = w.scents[i];
      if (!s) {
        m.style.opacity = '0';
        return;
      }
      unwrap(s, v).sub(at).transformDirection(camera.matrixWorldInverse);
      const a = Math.atan2(-v.y, v.x);
      const side = Math.hypot(v.x, v.y);
      m.className = s.kind;
      // Straight ahead needs no arrow.
      m.style.opacity = (Math.min(1, 0.25 + s.strength) * (v.z < 0 ? Math.min(1, Math.max(0, side * 2.2 - 0.35)) : 1)).toFixed(2);
      m.style.transform = `rotate(${a.toFixed(3)}rad) translateX(${r.toFixed(0)}px)`;
    });

    // A scale bar, as on every micrograph.
    const mpp = L.unit / px;
    const want = mpp * 110;
    const p10 = 10 ** Math.floor(Math.log10(want));
    const nice = [5, 2, 1].find((k) => k * p10 <= want)! * p10;
    this.scale.style.width = `${(nice / mpp).toFixed(1)}px`;
    this.scale.firstElementChild!.textContent = metres(nice);
  }

  note(text: string, kind: 'plain' | 'warn' | 'good' = 'plain', seconds = 5): void {
    for (const n of Array.from(this.notes.children)) if (n.textContent === text) return;
    const n = h('p', { class: kind }, text);
    this.notes.append(n);
    while (this.notes.children.length > 4) this.notes.firstElementChild!.remove();
    setTimeout(() => n.classList.add('gone'), seconds * 1000);
    setTimeout(() => n.remove(), seconds * 1000 + 500);
  }

  ask(text: string | null, key = 'E'): void {
    this.prompt.hidden = !text;
    if (text) fill(this.prompt, h('kbd', {}, key), text);
  }

  hit(tint: THREE.Color, k: number): void {
    this.flash.style.background = `radial-gradient(ellipse at center, transparent 45%, rgb(${Math.round(tint.r * 255)} ${Math.round(tint.g * 255)} ${Math.round(tint.b * 255)}) 140%)`;
    this.flash.style.opacity = Math.min(0.85, k).toFixed(2);
  }
}
