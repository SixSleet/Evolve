import { reproduce, take, type Run } from '../../src/sim/run';
import { nextSteps, route } from '../../src/sim/web/rules';
import type { Rng } from '../../src/core/rng';

/** Has the next offspring carry these genes, with every step in the web that leads to them. */
export function grow(run: Run, ...genes: string[]): string[] {
  const steps = route(run, genes);
  if (!steps) throw new Error(`no way to ${genes.join(' and ')}`);
  run.points += steps.length;
  return reproduce(run, steps);
}
/** Spends mutations at random. Returns how many could be used. */
export function wander(run: Run, rng: Rng, n: number): number {
  for (let i = 0; i < n; i++) {
    const all = nextSteps(run);
    if (!all.length) return i;
    run.points++;
    take(run, rng.pick(all));
  }
  return n;
}
