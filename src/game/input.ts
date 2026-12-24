/** Mouse and keyboard. The mouse points at things; keys are shortcuts for what the buttons do. */
export type Key =
  | 'pause' | 'speed1' | 'speed2' | 'speed3' | 'next' | 'genome' | 'camera' | 'feed' | 'hide' | 'rest' | 'avoid' | 'breathe' | 'instinct' | 'explore' | 'event' | 'map' | 'settings' | 'escape'
  | 'skill0' | 'skill1' | 'skill2' | 'skill3' | 'skill4' | 'skill5';

export interface Hands {
  /** Left button. `again`: a second click on the same spot. `later`: with Shift, after everything else. */
  click(x: number, y: number, o: { again: boolean; later: boolean }): void;
  /** Right button, without dragging. */
  ask(x: number, y: number): void;
  turn(dx: number, dy: number): void;
  drag(dx: number, dy: number): void;
  zoom(k: number): void;
  /** Space is held down, or let go. */
  close(on: boolean): void;
  key(k: Key): void;
}

/** Letters by what is printed on the key, so they match the hints on every layout. */
const LETTERS: Record<string, Key> = {
  tab: 'next', e: 'genome', g: 'genome', v: 'camera', f: 'feed', h: 'hide', r: 'rest', x: 'avoid', b: 'breathe', i: 'instinct', n: 'explore', c: 'event', m: 'map', p: 'pause', o: 'settings', escape: 'escape',
  q: 'skill0', w: 'skill1', t: 'skill2', a: 'skill3', s: 'skill4', d: 'skill5',
};
const CODES: Record<string, Key> = { Digit0: 'pause', Digit1: 'speed1', Digit2: 'speed2', Digit3: 'speed3', Numpad0: 'pause', Numpad1: 'speed1', Numpad2: 'speed2', Numpad3: 'speed3' };
const ARROWS: Record<string, [number, number]> = { ArrowUp: [0, 1], ArrowDown: [0, -1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] };
const CLICK = 6;
/** Seconds after which a press is no longer a click but a hand that leads. */
const HOLD = 0.17;

export class Controls {
  /** The world listens. */
  active = false;
  /** Pointer position, and whether it is over the world rather than over a button. */
  x = 0;
  y = 0;
  over = false;
  /** Which button is dragging the view, if any. */
  dragging: 'turn' | 'move' | null = null;
  /** The left button is held: the body follows the pointer, as fast as it can when `hurry` is set. */
  leading = false;
  hurry = false;
  private down: { button: number; x: number; y: number; t: number } | null = null;
  private last = { t: -1e9, x: 0, y: 0 };
  private readonly arrows = new Set<string>();
  private space = false;

  constructor(private readonly surface: HTMLElement, private readonly hands: Hands) {
    surface.addEventListener('pointerdown', (e) => {
      if (!this.active) return;
      this.x = e.clientX;
      this.y = e.clientY;
      this.over = true;
      const now = performance.now(), l = this.last;
      this.down = { button: e.button, x: e.clientX, y: e.clientY, t: now };
      if (e.button === 0) this.hurry = e.shiftKey || (now - l.t < 420 && Math.hypot(e.clientX - l.x, e.clientY - l.y) < 9);
      // The hand keeps leading when it moves across a button.
      surface.setPointerCapture(e.pointerId);
      e.preventDefault();
    });
    surface.addEventListener('pointermove', (e) => {
      const dx = e.clientX - this.x, dy = e.clientY - this.y;
      this.x = e.clientX;
      this.y = e.clientY;
      this.over = true;
      const d = this.down;
      if (!this.active || !d) return;
      if (d.button === 0) {
        if (Math.hypot(e.clientX - d.x, e.clientY - d.y) > CLICK * 2) this.lead();
        return;
      }
      if (!this.dragging && Math.hypot(e.clientX - d.x, e.clientY - d.y) > CLICK) {
        this.dragging = d.button === 2 ? 'turn' : 'move';
        surface.style.cursor = 'grabbing';
      }
      if (this.dragging === 'turn') hands.turn(dx, dy);
      else if (this.dragging) hands.drag(dx, dy);
    });
    const up = (e: PointerEvent) => {
      const d = this.down, was = this.dragging || this.leading;
      this.down = this.dragging = null;
      this.leading = false;
      if (was) surface.style.cursor = '';
      if (!this.active || !d || was || e.type === 'pointercancel' || Math.hypot(e.clientX - d.x, e.clientY - d.y) > CLICK * 2) return;
      if (d.button === 2) return hands.ask(e.clientX, e.clientY);
      if (d.button !== 0) return;
      const now = performance.now(), l = this.last;
      const again = now - l.t < 420 && Math.hypot(e.clientX - l.x, e.clientY - l.y) < 9;
      this.last = { t: again ? -1e9 : now, x: e.clientX, y: e.clientY };
      hands.click(e.clientX, e.clientY, { again, later: e.shiftKey });
    };
    const shift = (e: KeyboardEvent) => {
      if (e.key === 'Shift' && this.leading) this.hurry = e.type === 'keydown';
    };
    addEventListener('keydown', shift);
    addEventListener('keyup', shift);
    surface.addEventListener('pointerup', up);
    surface.addEventListener('pointercancel', up);
    surface.addEventListener('pointerleave', () => (this.over = false));
    addEventListener('contextmenu', (e) => e.preventDefault());
    surface.addEventListener('wheel', (e) => {
      // A notch is 100 px in one browser and 3 lines in another.
      if (this.active) hands.zoom(Math.exp(Math.max(-60, Math.min(60, e.deltaMode ? e.deltaY * 20 : e.deltaY * 0.6)) * 0.0032));
      e.preventDefault();
    }, { passive: false });
    addEventListener('keydown', (e) => {
      if (!this.active || e.ctrlKey || e.metaKey || e.altKey || (e.target instanceof Element && e.target.closest('input, select'))) return;
      if (ARROWS[e.key]) {
        // Inside a menu the arrows move between its entries.
        if (e.target instanceof Element && e.target.closest('.pie')) return;
        this.arrows.add(e.key);
        return e.preventDefault();
      }
      if (e.key === ' ') {
        // Always the same, even when a button has the focus. Enter presses buttons.
        e.preventDefault();
        if (!e.repeat) this.hold(true);
        return;
      }
      const k = CODES[e.code] ?? LETTERS[e.key.toLowerCase()];
      if (!k) return;
      e.preventDefault();
      if (!e.repeat) hands.key(k);
    });
    addEventListener('keyup', (e) => {
      this.arrows.delete(e.key);
      if (e.key !== ' ' || !this.space) return;
      e.preventDefault();
      this.hold(false);
    });
    addEventListener('blur', () => this.release());
  }

  private hold(on: boolean): void {
    if (this.space === on) return;
    this.space = on;
    this.hands.close(on);
  }
  private lead(): void {
    this.leading = true;
    this.surface.style.cursor = 'crosshair';
  }
  /** Once per picture: a button that stays down without moving leads as well. */
  tick(): void {
    if (this.active && !this.leading && this.down?.button === 0 && performance.now() - this.down.t > HOLD * 1000) this.lead();
  }

  /** Arrow keys held down: right, ahead. */
  get pan(): [number, number] {
    let x = 0, y = 0;
    for (const k of this.arrows) {
      x += ARROWS[k]![0];
      y += ARROWS[k]![1];
    }
    return [x, y];
  }

  release(): void {
    this.arrows.clear();
    this.hold(false);
    this.down = this.dragging = null;
    this.leading = false;
    this.surface.style.cursor = '';
  }
}
