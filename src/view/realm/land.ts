/** Shows on the ground who holds what, and what you can see. */
import * as THREE from 'three';
import { globals, LANDS, SEE_ALL } from '../../gfx/globals';
import { wrap } from '../../sim/layout';
import type { Realm } from '../../sim/realm/realm';
import type { MapCamera } from './map-camera';
import { sideOf } from './sides';

const N = 64;
const cl = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v);

/** What the pointer does on the map. */
export interface Pointing {
  over: number;
  picked: ReadonlySet<number>;
  /** Just the world, without borders and without what cannot be seen from here: for the title page. */
  plain?: boolean;
}

export class Land {
  private readonly tex: THREE.DataTexture;
  private readonly want = new Float32Array(N * N);
  private readonly now = new Float32Array(N * N);
  private wait = 0;
  private readonly glow: number[] = [];
  private readonly tone: THREE.Color[] = [];

  constructor() {
    this.tex = new THREE.DataTexture(new Uint8Array(N * N), N, N, THREE.RedFormat);
    this.tex.wrapS = this.tex.wrapT = THREE.RepeatWrapping;
    this.tex.magFilter = this.tex.minFilter = THREE.LinearFilter;
  }

  update(r: Realm, cam: MapCamera, at: Pointing, real: number, first = false): void {
    if ((this.wait -= real) <= 0 || first) {
      this.wait = 0.2;
      if (at.plain) this.want.fill(1);
      else this.look(r);
      if (first) this.now.set(this.want);
    }
    const d = this.tex.image.data as Uint8Array, k = 1 - Math.exp(-real * 5), { now, want } = this;
    for (let i = 0; i < now.length; i++) d[i] = Math.round((now[i]! += (want[i]! - now[i]!) * k) * 255);
    this.tex.needsUpdate = true;
    globals.tSeen.value = this.tex;
    globals.uLandLine.value = 0.16 + 0.0034 * cam.dist;
    for (let i = 0; i < LANDS; i++) {
      const p = r.places[i], land = globals.uLand.value[i]!, has = globals.uLandHas.value[i]!, gets = globals.uLandGets.value[i]!;
      if (!p || !r.known[i] || at.plain) {
        land.set(0, 0, 0, 0);
        continue;
      }
      const owner = r.told[i]!, mine = r.mine(owner), side = sideOf(r, owner), tone = (this.tone[i] ??= side.ground.clone()).lerp(side.ground, k);
      const bright = (owner < 0 ? 0.5 : mine ? 1 : 0.9) * (r.seen[i] ? 1 : 0.55);
      this.glow[i] = (this.glow[i] ?? bright) + (bright - (this.glow[i] ?? bright)) * k;
      land.set(p.x, p.z, p.r + 1.2, r.taker[i]! >= 0 && r.seen[i] ? cl(r.hold[i]!) : 0);
      has.set(tone.r, tone.g, tone.b, this.glow[i]!);
      const by = r.taker[i]!, next = sideOf(r, by).ground;
      gets.set(next.r, next.g, next.b, (at.over === i ? 0.75 : 0) + (at.picked.has(i) ? 0.9 : 0));
    }
  }
  private look(r: Realm): void {
    const { want } = this, e = r.size / N;
    if (r.open360 > r.time) return void want.fill(1);
    want.fill(0);
    for (const o of r.eyes) {
      const n = Math.ceil(o.r / e) + 1, ci = Math.floor((o.x / r.size + 0.5) * N), cj = Math.floor((o.z / r.size + 0.5) * N);
      for (let b = -n; b <= n; b++) for (let a = -n; a <= n; a++) {
        const i = (((ci + a) % N) + N) % N, j = (((cj + b) % N) + N) % N;
        const s = Math.hypot(wrap((i + 0.5) * e - r.size / 2 - o.x, r.size), wrap((j + 0.5) * e - r.size / 2 - o.z, r.size)) / o.r;
        const v = cl((1.04 - s) / 0.2);
        if (v > want[j * N + i]!) want[j * N + i] = v;
      }
    }
  }
  /** Nothing is marked and nothing is hidden any more. */
  dispose(): void {
    for (const l of globals.uLand.value) l.set(0, 0, 0, 0);
    globals.tSeen.value = SEE_ALL;
    this.tex.dispose();
  }
}
