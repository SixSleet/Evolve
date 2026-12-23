/** Headless playthrough for tuning: node dist-play.mjs <lineage> <transition> [runs] */
import { Rng } from '../src/core/rng';
import { Bot } from '../src/sim/bot';
import { LINEAGES } from '../src/sim/lineages';
import { ageOf, conceive, die, legacyOf, newRun, reproduce } from '../src/sim/run';
import type { LineageId } from '../src/sim/trees';
import { STEP, World } from '../src/sim/world';

const [, , only, runsArg] = process.argv;
const runs = Number(runsArg ?? 3);
for (const L of Object.values(LINEAGES)) {
  if (only && only !== 'all' && L.id !== only) continue;
  for (const goal of L.transitions) {
    let won = 0, total = 0, deaths = 0, ext = 0;
    const causes: Record<string, number> = {};
    const t0 = performance.now();
    let steps = 0;
    for (let s = 0; s < runs; s++) {
      const run = newRun(100 + s * 13);
      run.lineage = L.id as LineageId;
      run.population = 72;
      let secs = 0, done = false;
      const gens: string[] = [];
      while (secs < 60 * 25 && !done) {
        const w = new World({ lineage: run.lineage, genome: run.genome, legacy: legacyOf(run), seed: run.seed + run.generation * 31 + run.path.length, age: ageOf(run) });
        const r = new Rng(run.seed + run.generation);
        const bot = new Bot(() => r.next());
        const ready = goal.needs.every((n) => run.genome.includes(n));
        bot.goal = ready ? goal.id : null;
        let born = 0;
        for (;;) {
          w.step(bot.act(w));
          steps++;
          born += STEP;
          secs += STEP;
          if (ready && goal.deed.kind === 'cells') w.stayTogether();
          if (w.done.some((d) => d.id === goal.id)) {
            done = true;
            gens.push(`[deed ${born.toFixed(0)}s]`);
            break;
          }
          if (!w.you.alive) {
            const e = w.events.findLast((q) => q.type === 'death') as { cause: string; by?: string };
            const c = e.by ? `${e.cause}:${e.by}` : e.cause;
            causes[c] = (causes[c] ?? 0) + 1;
            const l = die(run);
            deaths++;
            if (l.extinct) ext++;
            gens.push(`x${born.toFixed(0)}(${c})`);
            break;
          }
          if (w.you.biomass >= 1 && !ready) {
            const offered = conceive(run, w.traits.mutation);
            const pick = bot.choose(w, run.genome, offered, goal);
            reproduce(run, pick);
            gens.push(`${born.toFixed(0)}:${pick}`);
            break;
          }
          if (born > 400) {
            gens.push(`stuck E${w.you.energy.toFixed(0)} M${w.you.pool.toFixed(0)} B${w.you.biomass.toFixed(2)}`);
            secs += 1e9;
            break;
          }
          w.events.length = 0;
        }
      }
      if (done) won++;
      total += Math.min(secs, 9999);
      console.log(`   ${L.id}>${goal.id} ${done ? 'ok ' : 'NO '} ${(secs % 1e9 / 60).toFixed(1)}min  ${gens.join(' ')}`);
    }
    console.log(`${L.id} -> ${goal.id}: ${won}/${runs}, ${(total / runs / 60).toFixed(1)} min, ${deaths} deaths, ${ext} extinct, ${(steps / ((performance.now() - t0) / 1000) / 60).toFixed(0)}x realtime`, JSON.stringify(causes));
  }
}
