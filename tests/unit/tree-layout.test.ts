import { describe, expect, it } from 'vitest';
import { TREES } from '../../src/sim/trees';
import { arrange } from '../../src/ui/evolve';

describe('mutation tree layout', () => {
  for (const [id, tree] of Object.entries(TREES))
    for (const room of [860, 1080, 1480]) {
      it(`${id} fits ${room} px without overlaps`, () => {
        const { spots, width, height, box, heads } = arrange(tree, room);
        expect(spots.length).toBe(tree.nodes.length);
        expect(width).toBeLessThanOrEqual(room + 1);
        for (const [i, a] of spots.entries()) {
          expect(a.x - box / 2).toBeGreaterThanOrEqual(0);
          expect(a.x + box / 2).toBeLessThanOrEqual(width);
          expect(a.y).toBeGreaterThan(20);
          expect(a.y).toBeLessThan(height);
          for (const b of spots.slice(i + 1)) expect(Math.abs(a.x - b.x) >= box || Math.abs(a.y - b.y) >= 46, `${a.m.id} over ${b.m.id}`).toBe(true);
          for (const h of heads) expect(a.y + 23 <= h.y + 0.5 || a.y - 23 >= h.y + 20 || a.x + box / 2 <= h.x || a.x - box / 2 >= h.x + h.w, `${a.m.id} over label ${h.name}`).toBe(true);
        }
      });
    }
});
