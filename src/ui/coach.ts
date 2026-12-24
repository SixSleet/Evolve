/** What to try next, one thing at a time, for whoever plays this for the first time. */
import type { Run } from '../sim/run';
import type { World } from '../sim/world';
import { fill, h } from './dom';

interface Lesson { id: string; text: (w: World) => string; when?: (w: World, run: Run) => boolean }

const LESSONS: Lesson[] = [
  { id: 'steer', text: () => 'Hold the left mouse button: it swims after the pointer.' },
  { id: 'eat', text: (w) => (w.lineage.graze ? 'Glide over the green mat. That is your food.' : `Swim through ${w.lineage.particles[0]?.name.toLowerCase() ?? 'what is smaller than you'}. That is your food.`) },
  { id: 'birth', text: (w) => (w.stage.micro ? 'Keep eating until it divides. From then on you are both of them.' : 'Keep eating until there are young. They stay with you.') },
  { id: 'goal', text: () => 'Choose a goal in the top right corner. Births bring mutations, and each one takes you a step closer.' },
  { id: 'close', text: () => 'Hold Space: all of you draw close. Let go: you shoot apart. That is how you get away from a hunter.', when: (w) => w.family.length > 2 },
  { id: 'look', text: () => 'Hold the right mouse button to look around. Turn the wheel to come closer.' },
  { id: 'explore', text: () => 'Press N to go where you have not been, or M for the map.' },
];

export class Coach {
  readonly el = h('section', { class: 'coach', 'aria-live': 'polite', hidden: true });
  private left: Lesson[] = [];
  private now: Lesson | null = null;
  private pause = 0;
  /** Called when all of it is done, or not wanted. */
  onDone: () => void = () => {};

  get on(): boolean {
    return this.left.length > 0;
  }
  start(): void {
    this.left = LESSONS.slice();
    this.now = null;
    this.pause = 0.8;
  }
  stop(): void {
    this.left = [];
    this.now = null;
    this.el.hidden = true;
  }
  private finish(): void {
    this.stop();
    this.onDone();
  }
  /** The player has just done this, asked for or not. */
  did(id: string): void {
    if (!this.left.some((l) => l.id === id)) return;
    this.left = this.left.filter((l) => l.id !== id);
    if (this.now?.id !== id) return;
    this.now = null;
    this.pause = 1.1;
    this.el.classList.add('done');
  }
  update(w: World, run: Run, dt: number): void {
    if (!this.on && this.el.hidden) return;
    if ((this.pause -= dt) > 0) return;
    if (!this.left.length) return this.finish();
    if (this.now) return;
    this.now = this.left.find((l) => !l.when || l.when(w, run)) ?? null;
    this.el.hidden = !this.now;
    if (!this.now) return;
    this.el.classList.remove('done');
    const at = LESSONS.length - this.left.length;
    fill(this.el, h('p', {}, this.now.text(w)), h('div', { class: 'row' }, h('span', { class: 'dots', 'aria-hidden': 'true' }, LESSONS.map((_, i) => h('i', { class: i < at ? 'was' : i === at ? 'is' : '' }))),
      h('button', { type: 'button', class: 'plainlink', onclick: () => this.finish() }, 'I know this')));
  }
}
