import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import type { LineageId } from '../../src/sim/trees';
import { TREES } from '../../src/sim/trees';
import { GLYPHS } from '../../src/ui/glyphs';
import { coil, pairUp } from '../../src/ui/helix';

const all = Object.entries(TREES);

describe('the mutation tree as a double helix', () => {
  it.each(all)('%s: every mutation has one place, below what it needs', (_, tree) => {
    const at = new Map<string, number>();
    for (const b of tree.branches) pairUp(tree, b.id).forEach((pair, i) => pair.forEach((m) => {
      if (!m) return;
      expect(at.has(m.id)).toBe(false);
      at.set(m.id, i);
    }));
    expect(at.size).toBe(tree.nodes.length);
    for (const m of tree.nodes) for (const n of m.needs ?? []) if (tree.nodes.find((x) => x.id === n)!.branch === m.branch) expect(at.get(n)!).toBeLessThan(at.get(m.id)!);
  });

  it.each(all)('%s: rivals of one branch that open together share a base pair', (_, tree) => {
    for (const m of tree.nodes) for (const x of m.excludes ?? []) {
      const other = tree.nodes.find((n) => n.id === x)!;
      if (other.branch !== m.branch || m.needs?.length || other.needs?.length) continue;
      expect(pairUp(tree, m.branch).some((p) => p.includes(m) && p.includes(other))).toBe(true);
    }
  });

  it.each(all)('%s: beads and names keep clear of each other in small, large and ultrawide windows', (_, tree) => {
    for (const [room, tall] of [[660, 520], [900, 600], [1500, 860], [2200, 1300]] as const) {
      const q = coil(tree, room, tall);
      expect(q.width).toBeLessThanOrEqual(room + 1);
      expect(q.label).toBeGreaterThan(84);
      for (const a of q.seats) {
        expect(Math.abs(a.x - q.axis)).toBeGreaterThan(q.r + 6);
        for (const b of q.seats) if (a !== b && a.side === b.side) expect(Math.abs(a.y - b.y)).toBeGreaterThan(q.r * 2 + 4);
      }
    }
  });

  it('has a picture for every mutation', () => {
    const drawn = new Set([...readFileSync('src/ui/glyphs.svg', 'utf8').matchAll(/symbol id="([^"]+)"/g)].map((m) => m[1]));
    for (const [l, tree] of all) {
      expect(Object.keys(GLYPHS[l as LineageId]).sort()).toEqual(tree.nodes.map((n) => n.id).sort());
      for (const name of Object.values(GLYPHS[l as LineageId])) expect(drawn.has(name.split('@')[0]!), name).toBe(true);
    }
  });
});
