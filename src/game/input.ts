/** Turns the mouse and the keyboard into what the game understands. */
import { DESKTOP } from '../desktop';

export interface Mods {
  shift: boolean;
  ctrl: boolean;
}
export type Key = 'pause' | 'faster' | 'slower' | 'card1' | 'card2' | 'card3' | 'power1' | 'power2' | 'power3' | 'power4' | 'few' | 'half' | 'all' | 'everyone' | 'next' | 'home' | 'web' | 'split' | 'tree' | 'settings' | 'menu' | 'closer' | 'away' | 'save';
export interface Hands {
  /** The pointer is here, with no button held. */
  hover(x: number, y: number): void;
  leave(): void;
  /** The left button goes down, moves, and comes up. `drawn`: it has moved far enough to be more than a click. */
  press(x: number, y: number, m: Mods): void;
  draw(x: number, y: number, m: Mods): void;
  release(x: number, y: number, m: Mods, drawn: boolean): void;
  /** Lets go of whatever the left button was doing. */
  cancel(): void;
  /** A short click with the right button. */
  order(x: number, y: number, m: Mods): void;
  /** The map is moved, or turned. */
  pan(dx: number, dy: number, x: number, y: number): void;
  turn(dx: number, dy: number): void;
  zoom(steps: number, x: number, y: number): void;
  key(k: Key, m: Mods): void;
}

/** So many pixels turn a click into something else. In a browser F5 loads the page anew, and stays free for that. */
const SLOP = 6;
const KEYS: Record<string, Key> = {
  Space: 'pause', NumpadAdd: 'faster', NumpadSubtract: 'slower', Period: 'faster', Comma: 'slower', Digit1: 'card1', Digit2: 'card2', Digit3: 'card3', Numpad1: 'card1', Numpad2: 'card2', Numpad3: 'card3',
  KeyQ: 'power1', KeyW: 'power2', KeyE: 'power3', KeyR: 'power4', KeyZ: 'few', KeyX: 'half', KeyC: 'all', KeyA: 'everyone', Tab: 'next', KeyH: 'home', Home: 'home', KeyG: 'web', KeyS: 'split', KeyT: 'tree', KeyO: 'settings', Escape: 'menu', PageUp: 'closer', PageDown: 'away',
  ...(DESKTOP && { F5: 'save' }),
};
const ARROWS: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] };

export class Controls {
  /** Off while something else has the floor. */
  active = false;
  private down: { button: number; x: number; y: number; at: [number, number]; drawn: boolean } | null = null;
  private readonly held = new Set<string>();

  constructor(private readonly canvas: HTMLElement, private readonly to: Hands) {
    const mods = (e: MouseEvent | KeyboardEvent): Mods => ({ shift: e.shiftKey, ctrl: e.ctrlKey || e.metaKey });
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    canvas.addEventListener('pointerdown', (e) => {
      if (!this.active || this.down) return;
      // Otherwise the middle button would scroll.
      e.preventDefault();
      (document.activeElement as HTMLElement | null)?.blur?.();
      canvas.setPointerCapture(e.pointerId);
      this.down = { button: e.button, x: e.clientX, y: e.clientY, at: [e.clientX, e.clientY], drawn: false };
      if (e.button === 0) to.press(e.clientX, e.clientY, mods(e));
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!this.active) return;
      const { down } = this, { clientX: x, clientY: y } = e;
      if (!down) return to.hover(x, y);
      down.drawn ||= Math.hypot(x - down.x, y - down.y) > SLOP;
      if (!down.drawn) return;
      const [lx, ly] = down.at;
      down.at = [x, y];
      if (down.button === 0) to.draw(x, y, mods(e));
      else if (down.button === 1) to.turn(x - lx, y - ly);
      else to.pan(x - lx, y - ly, x, y);
    });
    const up = (e: PointerEvent) => {
      const { down } = this;
      if (!down || e.button !== down.button) return;
      this.down = null;
      if (!this.active) return;
      if (down.button === 0) to.release(e.clientX, e.clientY, mods(e), down.drawn);
      else if (down.button === 2 && !down.drawn) to.order(e.clientX, e.clientY, mods(e));
      to.hover(e.clientX, e.clientY);
    };
    canvas.addEventListener('pointerup', up);
    canvas.addEventListener('pointercancel', () => this.release());
    canvas.addEventListener('pointerleave', () => !this.down && to.leave());
    canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      if (!this.active) return;
      // A notch of a wheel is one step, a touchpad sends many small ones.
      const step = e.deltaY / (e.deltaMode === 1 ? 3 : 100);
      to.zoom(Math.max(-3, Math.min(3, step)), e.clientX, e.clientY);
    }, { passive: false });
    addEventListener('keydown', (e) => {
      if (!this.active || e.target instanceof HTMLInputElement) return;
      if (ARROWS[e.code]) {
        e.preventDefault();
        return void this.held.add(e.code);
      }
      const k = KEYS[e.code];
      // What the browser does with Ctrl stays with the browser.
      if (!k || e.altKey || ((e.ctrlKey || e.metaKey) && k !== 'everyone')) return;
      if (k === 'pause' && e.target instanceof HTMLButtonElement) (e.target as HTMLElement).blur();
      e.preventDefault();
      if (k === 'menu' && this.down?.button === 0) return this.release();
      if (!e.repeat || k === 'closer' || k === 'away') to.key(k, mods(e));
    });
    addEventListener('keyup', (e) => this.held.delete(e.code));
    addEventListener('blur', () => this.release());
  }

  /** Where the arrow keys push the map, -1..1. */
  get push(): [number, number] {
    let x = 0, y = 0;
    for (const k of this.held) [x, y] = [x + ARROWS[k]![0], y + ARROWS[k]![1]];
    return [x, y];
  }
  /** Lets go of everything. */
  release(): void {
    if (this.down?.button === 0) this.to.cancel();
    this.down = null;
    this.held.clear();
  }
  cursor(name: string): void {
    if (this.canvas.style.cursor !== name) this.canvas.style.cursor = name;
  }
}
