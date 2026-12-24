import { expect } from 'vitest';
import { Rng } from '../../src/core/rng';
import { Behaviour } from '../../src/sim/behaviour';
import { Bot } from '../../src/sim/bot';
import { LINEAGES } from '../../src/sim/lineages';
import { bear, die, heir, newRun, part, spread } from '../../src/sim/run';
import type { LineageId } from '../../src/sim/trees';
import { STEP, World } from '../../src/sim/world';

/**
 * Plays one body plan to one of its ways on, in a world where everything happens that can happen. The family does
 * what it is told in the game with two clicks: first to feed, and to do the next step as soon as its genes allow it.
 */
export function playTo(lineage: LineageId, transition: string, maxMinutes = 30): { minutes: number; deaths: number; most: number } {
  const goal = LINEAGES[lineage].transitions.find((t) => t.id === transition)!;
  for (const seed of [100, 113, 126]) {
    const run = { ...newRun(seed), lineage, population: 72 }, r = new Rng(seed);
    const w = new World({ lineage, ...heir(run), seed, lively: true });
    const mind = new Behaviour(() => r.next()), bot = new Bot(() => r.next());
    const ready = () => goal.needs.every((n) => run.genome.includes(n));
    let most = 1;
    for (let secs = 0; secs < maxMinutes * 60; secs += STEP) {
      if (!mind.order) mind.give(ready() ? { kind: 'deed', id: goal.id } : { kind: 'feed' });
      w.step(mind.act(w));
      for (const e of w.events) {
        if (e.type !== 'birth') continue;
        if (e.left) part(run);
        if (!bear(run, w.variety) || ready()) continue;
        spread(run, bot.choose(run, goal));
        w.evolve(heir(run, w.finds.map((f) => f.gene)));
        mind.clear();
      }
      w.events.length = 0;
      most = Math.max(most, w.family.length);
      if (w.done.some((d) => d.id === goal.id)) return { minutes: secs / 60, deaths: run.deaths, most };
      if (w.you.alive) continue;
      die(run);
      w.elsewhere(heir(run, [], true));
      mind.clear();
    }
  }
  expect.fail(`${lineage} could not complete ${transition}`);
}
