/** All sound is made here, from noise and sine waves. Nothing is downloaded. */
type Bed = { gain: GainNode; stop: () => void };

export class Sound {
  volume = 0.7;
  private ctx: AudioContext | null = null;
  private out!: GainNode;
  private wet!: GainNode;
  private noise!: AudioBuffer;
  private bed: Bed | null = null;
  private place = '';

  /** Browsers only allow sound after a click. */
  wake(): void {
    if (!this.ctx) {
      try {
        this.ctx = new AudioContext();
      } catch {
        return;
      }
      const c = this.ctx;
      this.out = c.createGain();
      this.out.gain.value = this.volume;
      const lim = c.createDynamicsCompressor();
      this.out.connect(lim).connect(c.destination);
      this.noise = c.createBuffer(1, c.sampleRate * 4, c.sampleRate);
      const d = this.noise.getChannelData(0);
      let b = 0;
      for (let i = 0; i < d.length; i++) {
        b = b * 0.985 + (Math.random() * 2 - 1) * 0.12;
        d[i] = b;
      }
      // A short, dark echo: everything here happens under water.
      const conv = c.createConvolver();
      const ir = c.createBuffer(2, c.sampleRate * 1.8, c.sampleRate);
      for (let ch = 0; ch < 2; ch++) {
        const r = ir.getChannelData(ch);
        let lp = 0;
        for (let i = 0; i < r.length; i++) {
          lp += (Math.random() * 2 - 1 - lp) * 0.25;
          r[i] = lp * (1 - i / r.length) ** 3;
        }
      }
      conv.buffer = ir;
      this.wet = c.createGain();
      this.wet.gain.value = 0.5;
      this.wet.connect(conv).connect(this.out);
      if (this.place) this.ambience(this.place);
    }
    void this.ctx.resume();
  }
  setVolume(v: number): void {
    this.volume = v;
    if (this.ctx) this.out.gain.setTargetAtTime(v, this.ctx.currentTime, 0.05);
  }
  sleep(): void {
    void this.ctx?.suspend();
  }

  /** Background for a place: filtered noise that breathes, plus a very low chord. */
  ambience(place: string): void {
    this.place = place;
    const c = this.ctx;
    if (!c) return;
    const old = this.bed;
    if (old) {
      old.gain.gain.setTargetAtTime(0, c.currentTime, 0.8);
      setTimeout(old.stop, 4000);
    }
    const spec: Record<string, [number, number, number[]]> = {
      vent: [180, 0.5, [41, 61.5, 82.4]], mat: [420, 0.28, [55, 82.5, 110.3]], sand: [520, 0.3, [49, 73.5, 98.2]], seafloor: [340, 0.3, [46.2, 69.3, 92.8]],
      cambrian: [460, 0.3, [51.9, 77.8, 103.8]], reef: [620, 0.32, [58.3, 87.3, 116.5]], delta: [900, 0.34, [65.4, 98, 130.8]],
    };
    const [cut, level, tones] = spec[place] ?? spec.vent!;
    const gain = c.createGain();
    gain.gain.value = 0;
    gain.gain.setTargetAtTime(1, c.currentTime, 1.5);
    gain.connect(this.out);
    const src = c.createBufferSource();
    src.buffer = this.noise;
    src.loop = true;
    const lp = c.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = cut;
    const g = c.createGain();
    g.gain.value = level;
    src.connect(lp).connect(g).connect(gain);
    src.start();
    const lfo = c.createOscillator(), depth = c.createGain();
    lfo.frequency.value = 0.09;
    depth.gain.value = cut * 0.4;
    lfo.connect(depth).connect(lp.frequency);
    lfo.start();
    const voices = tones.map((f, i) => {
      const o = c.createOscillator(), v = c.createGain(), trem = c.createOscillator(), td = c.createGain();
      o.frequency.value = f;
      v.gain.value = 0.045 / (1 + i * 0.5);
      trem.frequency.value = 0.05 + i * 0.031;
      td.gain.value = 0.02 / (1 + i);
      trem.connect(td).connect(v.gain);
      o.connect(v).connect(gain);
      o.start();
      trem.start();
      return [o, trem];
    });
    this.bed = {
      gain,
      stop: () => {
        for (const n of [src, lfo, ...voices.flat()]) n.stop();
        gain.disconnect();
      },
    };
  }

  private tone(f0: number, f1: number, dur: number, level: number, type: OscillatorType = 'sine', delay = 0): void {
    const c = this.ctx;
    if (!c || c.state !== 'running') return;
    const t = c.currentTime + delay;
    const o = c.createOscillator(), g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(level, t + Math.min(0.02, dur * 0.2));
    g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    o.connect(g);
    g.connect(this.out);
    g.connect(this.wet);
    o.start(t);
    o.stop(t + dur + 0.05);
  }
  private hiss(freq: number, q: number, dur: number, level: number, delay = 0): void {
    const c = this.ctx;
    if (!c || c.state !== 'running') return;
    const t = c.currentTime + delay;
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = this.noise;
    s.loop = true;
    f.type = 'bandpass';
    f.frequency.setValueAtTime(freq, t);
    f.frequency.exponentialRampToValueAtTime(freq * 0.5, t + dur);
    f.Q.value = q;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(level, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    s.connect(f).connect(g);
    g.connect(this.out);
    g.connect(this.wet);
    s.start(t, Math.random() * 3);
    s.stop(t + dur + 0.05);
  }
  /** Something a mutation made possible. */
  use(kind: 'stun' | 'pull' | 'cloud' | 'reel' | 'dash'): void {
    if (kind === 'stun') {
      this.hiss(3200, 1.4, 0.1, 0.5);
      this.tone(420, 90, 0.16, 0.12, 'triangle');
    } else if (kind === 'pull') {
      this.hiss(700, 0.9, 0.16, 0.7);
      this.tone(170, 60, 0.2, 0.16);
    } else if (kind === 'cloud') {
      this.hiss(900, 0.5, 1.3, 0.55);
      this.tone(120, 70, 0.9, 0.08);
    } else if (kind === 'reel') this.hiss(1500, 2.4, 0.7, 0.35);
    else {
      this.hiss(520, 0.7, 0.32, 0.9);
      this.tone(95, 50, 0.22, 0.16);
    }
  }

  private lastEat = 0;
  /** The hungrier they get for more, the higher it sounds. What the others eat is heard from further away. */
  eat(big: boolean, frenzy = 0, mine = true): void {
    const now = performance.now(), lift = 1 + 0.75 * frenzy, level = mine ? 1 : 0.42;
    if (!big && now - this.lastEat < 45) return;
    this.lastEat = now;
    if (big) {
      this.tone(210 * lift, 70 * lift, 0.32, 0.3 * level);
      this.hiss(500 * lift, 1.5, 0.22, 0.6 * level);
    } else this.tone((420 + Math.random() * 160) * lift, (760 + Math.random() * 200) * lift, 0.09, 0.065 * level);
  }
  /** One more of you. Many in a row make a tune. */
  born(n: number): void {
    const f = 262 * 2 ** ([0, 2, 4, 7, 9][n % 5]! / 12);
    this.tone(f * 0.62, f, 0.13, 0.13);
    this.tone(f * 2, f * 2.02, 0.28, 0.035, 'sine', 0.07);
    this.hiss(620, 1.2, 0.1, 0.22);
  }
  /** One less. */
  fell(led: boolean): void {
    this.tone(240, 88, 0.36, led ? 0.26 : 0.13);
    this.hiss(420, 0.8, 0.22, led ? 0.6 : 0.28);
  }
  /** Something large holds its breath, for as long as it takes aim. */
  poise(): void {
    this.tone(64, 205, 0.84, 0.24, 'triangle');
    this.tone(66, 214, 0.84, 0.16, 'triangle');
    this.hiss(240, 0.7, 0.8, 0.2);
  }
  /** The ground trembles, and then hot fluid breaks out of it. `near`: 1 right here, 0 far away. */
  jet(blows: boolean, near: number): void {
    const k = 0.25 + 0.75 * near;
    if (blows) {
      this.hiss(1500, 0.35, 2.1, 0.9 * k);
      this.hiss(260, 0.5, 2.4, 0.9 * k);
      this.tone(58, 34, 1.6, 0.34 * k);
    } else {
      this.tone(38, 74, 3, 0.26 * k, 'triangle');
      this.hiss(140, 0.8, 3, 0.4 * k);
    }
  }
  /** All of them, in every direction. */
  scatter(): void {
    this.hiss(1900, 0.5, 0.34, 0.85);
    this.tone(330, 130, 0.2, 0.13);
  }
  /** Some of them set out. */
  send(n: number): void {
    const k = Math.min(1, n / 40);
    this.hiss(700 + 500 * k, 0.7, 0.24, 0.3 + 0.4 * k);
    this.tone(250 - 60 * k, 390, 0.13, 0.07 + 0.05 * k);
  }
  /** A place is yours. The more there are, the higher it sounds. */
  claim(n: number): void {
    const f = 196 * 2 ** ([0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24][Math.min(10, n)]! / 12);
    [1, 1.5, 2].forEach((k, i) => this.tone(f * k, f * k * 1.003, 1.1, 0.085, 'sine', i * 0.09));
    this.hiss(800, 0.9, 0.4, 0.2);
  }
  /** Something far larger than you goes down. */
  felled(): void {
    this.tone(74, 36, 0.8, 0.42);
    this.hiss(240, 0.6, 0.7, 0.8);
    [196, 293.7, 392, 493.9].forEach((f, i) => this.tone(f, f * 1.003, 1.9, 0.075, 'sine', 0.14 + i * 0.07));
  }
  hurt(k: number): void {
    this.tone(130, 48, 0.35, 0.18 + 0.25 * k);
    this.hiss(260, 0.8, 0.25, 0.7 * k);
  }
  warn(): void {
    this.tone(78, 74, 0.9, 0.3);
    this.tone(82.5, 78, 0.9, 0.3);
  }
  bite(): void {
    this.hiss(1500, 2, 0.09, 0.9);
    this.tone(170, 60, 0.13, 0.35);
  }
  ready(): void {
    [220, 330, 440].forEach((f, i) => this.tone(f, f * 1.003, 1.4, 0.1, 'sine', i * 0.11));
  }
  mutate(): void {
    [196, 246.9, 293.7, 392].forEach((f, i) => this.tone(f, f * 1.002, 1.7, 0.09, 'sine', i * 0.09));
    this.hiss(900, 1.2, 0.8, 0.25);
  }
  /** One step in the web: a drop, a little higher every time in a row. */
  take(): void {
    const now = performance.now();
    this.streak = now - this.took < 2500 ? Math.min(9, this.streak + 1) : 0;
    this.took = now;
    const f = 330 * 2 ** ([0, 2, 4, 7, 9, 12, 14, 16, 19, 21][this.streak]! / 12);
    this.tone(f, f * 1.004, 0.7, 0.1);
    this.tone(f * 2, f * 2.01, 0.4, 0.035, 'sine', 0.03);
    this.hiss(1500, 0.16, 0.9, 0.12);
  }
  private streak = 0;
  private took = -1e9;
  giveBack(): void {
    this.tone(290, 205, 0.3, 0.08);
  }
  /** Something is going on out there. */
  news(): void {
    [293.7, 440].forEach((f, i) => this.tone(f, f * 1.003, 1.3, 0.075, 'sine', i * 0.15));
    this.hiss(700, 0.8, 0.7, 0.16);
  }
  /** A place nobody of the line has seen. */
  discover(): void {
    [196, 293.7, 440, 587.3].forEach((f, i) => this.tone(f, f * 1.003, 2.6, 0.075, 'sine', i * 0.17));
    this.hiss(420, 0.6, 1.8, 0.3);
  }
  death(): void {
    [146.8, 138.6, 110].forEach((f, i) => this.tone(f, f * 0.94, 2.6, 0.14, 'sine', i * 0.28));
  }
  cross(): void {
    [98, 146.8, 196, 293.7, 392, 587.3].forEach((f, i) => this.tone(f, f * 1.004, 4.2, 0.08, 'sine', i * 0.26));
  }
  tick(): void {
    this.tone(900, 700, 0.04, 0.05);
  }
  heart(): void {
    this.tone(58, 40, 0.16, 0.3);
    this.tone(50, 36, 0.18, 0.22, 'sine', 0.19);
  }
}
