import { expect } from 'vitest';
import { Rng } from '../../src/core/rng';
import { Bot } from '../../src/sim/bot';
import { LINEAGES } from '../../src/sim/lineages';
import { ageOf, conceive, die, lettersOf, newRun, reproduce } from '../../src/sim/run';
import type { LineageId } from '../../src/sim/trees';
import { STEP, World } from '../../src/sim/world';

/** Lets the bot play one lineage to one of its transitions, using only what a player can perceive. */
export function playTo(lineage: LineageId, transition: string, maxMinutes = 30): { minutes: number; deaths: number } {
  const goal = LINEAGES[lineage].transitions.find((t) => t.id === transition)!;
  for (const seed of [100, 113, 126]) {
    const run = { ...newRun(seed), lineage, population: 72 };
    for (let secs = 0; secs < maxMinutes * 60; ) {
      const w = new World({ lineage, genome: run.genome, small: lettersOf(run), seed: run.seed + run.generation * 31, age: ageOf(run) });
      const r = new Rng(run.seed + run.generation);
      const bot = new Bot(() => r.next());
      const ready = goal.needs.every((n) => run.genome.includes(n));
      bot.goal = ready ? goal.id : null;
      for (let t = 0; t < 400; t += STEP, secs += STEP) {
        w.step(bot.act(w));
        w.events.length = 0;
        if (ready && goal.deed.kind === 'cells') w.stayTogether();
        if (w.done.some((d) => d.id === goal.id)) return { minutes: secs / 60, deaths: run.deaths };
        if (!w.you.alive) {
          die(run);
          break;
        }
        if (w.you.biomass >= 1 && !ready) {
          conceive(run, w.variety);
          reproduce(run, bot.choose(run, goal));
          break;
        }
      }
    }
  }
  expect.fail(`${lineage} could not complete ${transition}`);
}
