import { describe, expect, it } from 'vitest';
import { blockedBy, isClosed, pathTo, reachable } from '../../src/sim/genome';
import { LINEAGES } from '../../src/sim/lineages';
import { applyFx, BASE, type Fx } from '../../src/sim/traits';
import { TREES, type LineageId } from '../../src/sim/trees';

const ids = Object.keys(TREES) as LineageId[];

describe.each(ids)('mutation tree: %s', (id) => {
  const tree = TREES[id];
  const byId = new Map(tree.nodes.map((n) => [n.id, n]));

  it('has unique nodes on declared branches', () => {
    expect(byId.size).toBe(tree.nodes.length);
    const branches = tree.branches.map((b) => b.id);
    for (const n of tree.nodes) expect(branches, n.id).toContain(n.branch);
  });

  it('gives every mutation a price and a real-life reason', () => {
    for (const n of tree.nodes) {
      expect(n.gain.length, n.id).toBeGreaterThan(10);
      expect(n.cost.length, n.id).toBeGreaterThan(10);
      expect(n.evidence.length, n.id).toBeGreaterThan(20);
      expect(n.gene.length, n.id).toBeGreaterThan(1);
      expect(Object.keys(n.fx).length, n.id).toBeGreaterThan(0);
    }
  });

  it('refers only to nodes that exist, and exclusions go both ways', () => {
    for (const n of tree.nodes) {
      for (const k of [...(n.needs ?? []), ...(n.excludes ?? [])]) expect(byId.has(k), `${n.id} -> ${k}`).toBe(true);
      for (const x of n.excludes ?? []) expect(byId.get(x)!.excludes ?? [], `${x} excludes ${n.id}`).toContain(n.id);
    }
  });

  it('can reach every node from an empty genome', () => {
    for (const n of tree.nodes) {
      if (n.heir) continue;
      const path = pathTo(tree, [n.id]);
      const genome: string[] = [];
      for (let guard = 0; guard < 20 && !genome.includes(n.id); guard++) {
        const next = path.find((p) => !genome.includes(p) && reachable(tree, genome).some((m) => m.id === p));
        expect(next, `stuck on the way to ${n.id} with ${genome}`).toBeTruthy();
        genome.push(next!);
      }
      expect(genome).toContain(n.id);
    }
  });

  it('can satisfy each major transition without contradicting itself', () => {
    for (const t of LINEAGES[id].transitions) {
      const path = pathTo(tree, t.needs);
      for (const a of path) for (const b of path) expect(blockedBy(tree, [a], byId.get(b)!) ?? null, `${t.id}: ${a} blocks ${b}`).toBeNull();
      for (const n of t.needs) expect(isClosed(tree, path.filter((p) => p !== n), byId.get(n)!), `${t.id}: ${n}`).toBeFalsy();
    }
  });
});

describe('phenotype', () => {
  it('does not depend on the order of mutations', () => {
    for (const id of ids) {
      const fx = TREES[id].nodes.map((n) => n.fx);
      const a = applyFx(LINEAGES[id].base, fx), b = applyFx(LINEAGES[id].base, [...fx].reverse());
      for (const k of Object.keys(a) as (keyof typeof a)[]) expect(a[k], `${id}.${k}`).toBeCloseTo(b[k], 9);
    }
  });
  it('keeps shares between their limits', () => {
    const fx: Fx = { 'armour+': 3, 'gape+': -5, 'skin+': 2 };
    const t = applyFx(BASE, [fx]);
    expect(t.armour).toBe(0.85);
    expect(t.gape).toBe(0.05);
    expect(t.skin).toBe(0.95);
  });
});
