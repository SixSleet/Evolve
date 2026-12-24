/** Seconds: haze closes in, the body changes, the haze lifts. */
export const CLOSE = 1.5, TURN = 2.4, OPEN = 2.4;
/** Share of the years that have passed when the haze has closed, and where they slow down while the next place is not ready. */
const SOON = 0.3, LATE = 0.72;
const ease = (k: number) => k * k * (3 - 2 * k);

/**
 * A great step of evolution takes millions of years. The haze closes around the body, the years run,
 * the body changes, and when the haze lifts it is somewhere else. Nothing here waits for a click.
 */
export class Leap {
  /** How thick the haze is, 0..1. */
  haze = 0;
  /** How far the new picture has taken over from the old one, 0..1. */
  turn = 0;
  part: 'close' | 'wait' | 'turn' | 'open' | 'over' = 'close';
  private t = 0;
  private gone = 0;
  private base = 0;

  /** Million years ago, at the beginning and at the end. */
  constructor(readonly from: number, readonly to: number) {}

  get year(): number {
    return this.from + (this.to - this.from) * this.gone;
  }

  /** `ready`: the next place can be shown. Returns what is due now: show it, hand over the controls, or clear up. */
  step(dt: number, ready: boolean): 'arrive' | 'land' | 'over' | null {
    this.t += dt;
    switch (this.part) {
      case 'close': {
        const k = Math.min(1, this.t / CLOSE);
        this.haze = ease(k);
        this.gone = SOON * k * k;
        if (k === 1) this.next('wait');
        return null;
      }
      case 'wait':
        this.gone += (LATE - this.gone) * (1 - Math.exp(-dt * 0.95));
        if (!ready) return null;
        this.base = this.gone;
        this.next('turn');
        return 'arrive';
      case 'turn': {
        const k = Math.min(1, this.t / TURN);
        this.turn = k;
        this.gone = this.base + (1 - this.base) * (1 - (1 - k) ** 2);
        if (k < 1) return null;
        this.next('open');
        return 'land';
      }
      case 'open': {
        const k = Math.min(1, this.t / OPEN);
        this.haze = 1 - ease(k);
        if (k < 1) return null;
        this.next('over');
        return 'over';
      }
      case 'over': return null;
    }
  }
  private next(part: Leap['part']): void {
    this.part = part;
    this.t = 0;
  }
}
