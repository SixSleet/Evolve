import { describe, expect, it } from 'vitest';
import { Rng } from '../../src/core/rng';
import { Behaviour } from '../../src/sim/behaviour';
import type { LineageId } from '../../src/sim/trees';
import { World } from '../../src/sim/world';

/** Nobody touches the mouse: the body has to look after itself, though not brilliantly. */
export function instinct(list: LineageId[]): void {
  describe.each(list)('instinct of %s', (id) => {
    it('keeps most bodies alive and growing for two minutes', () => {
      let alive = 0, grown = 0;
      for (const seed of [2, 7, 19]) {
        const w = new World({ lineage: id, genome: [], seed, age: 0.1, start: 0.35 });
        const r = new Rng(seed), b = new Behaviour(() => r.next());
        let most = 0;
        for (let i = 0; i < 120 * 60 && w.you.alive; i++) {
          w.step(b.act(w));
          w.events.length = 0;
          most = Math.max(most, w.you.biomass);
        }
        if (w.you.alive) alive++;
        grown += most;
      }
      expect(alive).toBeGreaterThanOrEqual(2);
      expect(grown / 3).toBeGreaterThan(0.3);
    });
  });
}
