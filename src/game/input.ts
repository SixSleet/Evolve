import type { ChaseCamera } from '../view/camera';
import type { Input } from '../sim/world';

/**
 * Keys by position, so W A S D works on any layout. Ctrl is left out on purpose:
 * Ctrl + W, down and forward, would close the tab.
 */
const KEYS: Record<string, string> = {
  KeyW: 'fwd', ArrowUp: 'fwd', KeyS: 'back', ArrowDown: 'back', KeyA: 'left', ArrowLeft: 'left', KeyD: 'right', ArrowRight: 'right',
  Space: 'up', KeyC: 'down', KeyQ: 'down', ShiftLeft: 'burst', ShiftRight: 'burst',
};

/** Keyboard and mouse, or a gamepad, turned into a direction in the world. */
export class Controls {
  /** Someone is steering. */
  active = false;
  sensitivity = 1;
  /** Reproduce, or accept whatever the prompt offers. */
  onConfirm: () => void = () => {};
  onPause: () => void = () => {};
  onGenome: () => void = () => {};
  private readonly held = new Set<string>();
  private act = false;
  private dragging = false;
  private wasLocked = false;
  private padHeld = 0;

  constructor(private readonly surface: HTMLElement, private readonly cam: ChaseCamera) {
    addEventListener('keydown', (e) => {
      if (!this.active || e.ctrlKey || e.metaKey || e.altKey || (e.target instanceof Element && e.target.closest('input, select'))) return;
      const k = KEYS[e.code];
      if (k) this.held.add(k);
      if (k || e.code === 'Tab') e.preventDefault();
      if (e.repeat) return;
      if (e.code === 'KeyF') this.act = true;
      if (e.code === 'KeyE' || e.code === 'Enter') this.onConfirm();
      if (e.code === 'KeyG' || e.code === 'Tab') this.onGenome();
      if (e.code === 'KeyP' || e.code === 'Escape') this.onPause();
    });
    addEventListener('keyup', (e) => {
      const k = KEYS[e.code];
      if (k) this.held.delete(k);
    });
    addEventListener('blur', () => this.release());
    surface.addEventListener('mousedown', (e) => {
      if (!this.active) return;
      if (this.locked) {
        if (e.button === 0) this.act = true;
        if (e.button === 2) this.held.add('burst');
        return;
      }
      this.dragging = true;
      this.capture();
    });
    addEventListener('mouseup', (e) => {
      this.dragging = false;
      if (e.button === 2) this.held.delete('burst');
    });
    surface.addEventListener('contextmenu', (e) => e.preventDefault());
    addEventListener('mousemove', (e) => {
      if (!this.active || (!this.locked && !this.dragging)) return;
      // Some browsers report one huge jump when the pointer is captured.
      if (Math.abs(e.movementX) > 400 || Math.abs(e.movementY) > 400) return;
      this.look(e.movementX * 0.0024, e.movementY * 0.0024);
    });
    surface.addEventListener('wheel', (e) => {
      cam.zoom = Math.min(1.9, Math.max(0.6, cam.zoom * Math.exp(e.deltaY * 0.0008)));
      e.preventDefault();
    }, { passive: false });
    document.addEventListener('pointerlockchange', () => {
      if (!this.locked && this.active && this.wasLocked) this.onPause();
      this.wasLocked = this.locked;
    });
  }

  get locked(): boolean {
    return document.pointerLockElement === this.surface;
  }
  /** Takes the mouse. Refused inside some frames, and for a second after Esc: dragging still works then. */
  capture(): void {
    if (this.locked) return;
    try {
      const p = this.surface.requestPointerLock() as unknown as Promise<void> | undefined;
      p?.catch?.(() => {});
    } catch {
      /* Dragging it is. */
    }
  }
  release(): void {
    this.held.clear();
    this.dragging = false;
    this.act = false;
  }
  letGo(): void {
    this.release();
    this.wasLocked = false;
    if (this.locked) document.exitPointerLock();
  }

  private look(dx: number, dy: number): void {
    this.cam.yaw += dx * this.sensitivity;
    this.cam.pitch = Math.min(1.35, Math.max(-1.35, this.cam.pitch - dy * this.sensitivity));
  }

  read(dt: number): Input {
    const h = this.held;
    let fwd = (h.has('fwd') ? 1 : 0) - (h.has('back') ? 1 : 0);
    let side = (h.has('right') ? 1 : 0) - (h.has('left') ? 1 : 0);
    let rise = (h.has('up') ? 1 : 0) - (h.has('down') ? 1 : 0);
    let burst = h.has('burst');
    const g = navigator.getGamepads?.().find((p) => p && p.connected && p.mapping === 'standard');
    if (g) {
      const dead = (v: number | undefined) => (Math.abs(v ?? 0) < 0.14 ? 0 : v!);
      fwd -= dead(g.axes[1]);
      side += dead(g.axes[0]);
      this.look(dead(g.axes[2]) * dt * 2.6, dead(g.axes[3]) * dt * 2);
      const b = (i: number) => !!g.buttons[i]?.pressed;
      const now = [0, 3, 8, 9].reduce((m, i) => m | (b(i) ? 1 << i : 0), 0), fresh = now & ~this.padHeld;
      this.padHeld = now;
      rise += (b(5) ? 1 : 0) - (b(4) ? 1 : 0);
      burst ||= b(7) || b(6);
      if (fresh & 1) this.act = true;
      if (fresh & (1 << 3)) this.onConfirm();
      if (fresh & (1 << 8)) this.onGenome();
      if (fresh & (1 << 9)) this.onPause();
    }
    const f = this.cam.forward();
    const sx = -Math.sin(this.cam.yaw), sz = Math.cos(this.cam.yaw);
    const out: Input = { mx: f.x * fwd + sx * side, my: f.y * fwd + rise, mz: f.z * fwd + sz * side, burst, act: this.act };
    this.act = false;
    return out;
  }
}
