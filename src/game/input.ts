import type { ChaseCamera } from '../view/camera';
import type { Input } from '../sim/world';

const KEYS: Record<string, string> = {
  KeyW: 'fwd', ArrowUp: 'fwd', KeyS: 'back', ArrowDown: 'back', KeyA: 'left', ArrowLeft: 'left', KeyD: 'right', ArrowRight: 'right',
  Space: 'up', KeyC: 'down', ControlLeft: 'down', ShiftLeft: 'burst', ShiftRight: 'burst',
};

/** Keyboard and mouse, touch, and gamepad, all turned into a direction in the world. */
export class Controls {
  /** Someone is steering: the pointer is captured, dragging or on a touch screen. */
  active = false;
  sensitivity = 1;
  touch = matchMedia('(pointer: coarse)').matches;
  /** Reproduce, or accept whatever the prompt offers. */
  onConfirm: () => void = () => {};
  onPause: () => void = () => {};
  private readonly held = new Set<string>();
  private act = false;
  private dragging = false;
  private stick = { id: -1, x: 0, y: 0, dx: 0, dy: 0 };
  private looker = { id: -1, x: 0, y: 0, moved: 0, t: 0 };
  private padAct = false;
  private padConfirm = false;
  readonly pad: HTMLElement;
  private readonly knob: HTMLElement;

  constructor(private readonly surface: HTMLElement, private readonly cam: ChaseCamera) {
    this.pad = document.createElement('div');
    this.pad.className = 'stick';
    this.knob = document.createElement('i');
    this.pad.append(this.knob);
    addEventListener('keydown', (e) => {
      if (!this.active || (e.target instanceof Element && e.target.closest('input, select'))) return;
      const k = KEYS[e.code];
      if (k) {
        this.held.add(k);
        e.preventDefault();
      }
      if (e.repeat) return;
      if (e.code === 'KeyF') this.act = true;
      if (e.code === 'KeyE' || e.code === 'Enter') this.onConfirm();
      if (e.code === 'KeyP' || e.code === 'Escape') this.onPause();
    });
    addEventListener('keyup', (e) => {
      const k = KEYS[e.code];
      if (k) this.held.delete(k);
    });
    addEventListener('blur', () => this.release());
    surface.addEventListener('mousedown', (e) => {
      if (!this.active || this.touch) return;
      if (document.pointerLockElement === surface) {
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
      if (!this.active || (document.pointerLockElement !== surface && !this.dragging)) return;
      this.look(e.movementX * 0.0024, e.movementY * 0.0024);
    });
    surface.addEventListener('wheel', (e) => {
      cam.zoom = Math.min(1.9, Math.max(0.6, cam.zoom * Math.exp(e.deltaY * 0.0008)));
      e.preventDefault();
    }, { passive: false });
    document.addEventListener('pointerlockchange', () => {
      if (!this.locked && this.active && !this.touch && this.wasLocked) this.onPause();
      this.wasLocked = this.locked;
    });
    for (const type of ['touchstart', 'touchmove', 'touchend', 'touchcancel'] as const) surface.addEventListener(type, (e) => this.touches(e), { passive: false });
  }
  private wasLocked = false;
  get locked(): boolean {
    return document.pointerLockElement === this.surface;
  }

  capture(): void {
    if (this.touch || this.locked) return;
    // Refused inside some frames: dragging still works there.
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
    this.stick.id = this.looker.id = -1;
    this.stick.dx = this.stick.dy = 0;
    this.pad.classList.remove('on');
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

  private touches(e: TouchEvent): void {
    if (!this.active) return;
    this.touch = true;
    e.preventDefault();
    for (const t of Array.from(e.changedTouches)) {
      if (e.type === 'touchstart') {
        if (t.clientX < innerWidth * 0.45 && this.stick.id < 0) {
          Object.assign(this.stick, { id: t.identifier, x: t.clientX, y: t.clientY, dx: 0, dy: 0 });
          this.pad.style.transform = `translate(${t.clientX}px, ${t.clientY}px)`;
          this.knob.style.transform = '';
          this.pad.classList.add('on');
        } else if (this.looker.id < 0) Object.assign(this.looker, { id: t.identifier, x: t.clientX, y: t.clientY, moved: 0, t: performance.now() });
      } else if (e.type === 'touchmove') {
        if (t.identifier === this.stick.id) {
          const dx = t.clientX - this.stick.x, dy = t.clientY - this.stick.y;
          const l = Math.hypot(dx, dy), k = Math.min(1, 56 / (l || 1));
          this.stick.dx = (dx * k) / 56;
          this.stick.dy = (dy * k) / 56;
          this.knob.style.transform = `translate(${dx * k}px, ${dy * k}px)`;
        } else if (t.identifier === this.looker.id) {
          const dx = t.clientX - this.looker.x, dy = t.clientY - this.looker.y;
          this.looker.moved += Math.abs(dx) + Math.abs(dy);
          this.looker.x = t.clientX;
          this.looker.y = t.clientY;
          this.look(dx * 0.0055, dy * 0.0055);
        }
      } else if (t.identifier === this.stick.id) {
        this.stick.id = -1;
        this.stick.dx = this.stick.dy = 0;
        this.pad.classList.remove('on');
      } else if (t.identifier === this.looker.id) {
        if (this.looker.moved < 9 && performance.now() - this.looker.t < 260) this.act = true;
        this.looker.id = -1;
      }
    }
  }

  hold(what: string, on: boolean): void {
    if (on) this.held.add(what);
    else this.held.delete(what);
  }
  strike(): void {
    this.act = true;
  }

  read(dt: number): Input {
    const h = this.held;
    let fwd = (h.has('fwd') ? 1 : 0) - (h.has('back') ? 1 : 0) - this.stick.dy;
    let side = (h.has('right') ? 1 : 0) - (h.has('left') ? 1 : 0) + this.stick.dx;
    let rise = (h.has('up') ? 1 : 0) - (h.has('down') ? 1 : 0);
    let burst = h.has('burst');
    const g = navigator.getGamepads?.().find((p) => p && p.connected && p.mapping === 'standard');
    if (g) {
      const dead = (v: number | undefined) => (Math.abs(v ?? 0) < 0.14 ? 0 : v!);
      fwd -= dead(g.axes[1]);
      side += dead(g.axes[0]);
      this.look(dead(g.axes[2]) * dt * 2.6, dead(g.axes[3]) * dt * 2);
      const b = (i: number) => !!g.buttons[i]?.pressed;
      rise += (b(5) ? 1 : 0) - (b(4) ? 1 : 0);
      burst ||= b(7) || b(6);
      if (b(0) && !this.padAct) this.act = true;
      if (b(3) && !this.padConfirm) this.onConfirm();
      this.padAct = b(0);
      this.padConfirm = b(3);
    }
    const f = this.cam.forward();
    const sx = -Math.sin(this.cam.yaw), sz = Math.cos(this.cam.yaw);
    const out: Input = { mx: f.x * fwd + sx * side, my: f.y * fwd + rise, mz: f.z * fwd + sz * side, burst, act: this.act };
    this.act = false;
    return out;
  }
}
