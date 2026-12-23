import type { Fx } from './traits';

/** How geneticists would classify the change. */
export type MutationKind = 'point' | 'duplication' | 'regulatory' | 'loss' | 'transfer' | 'symbiosis' | 'genome';

export interface Mutation {
  id: string;
  /** Column in the tree. */
  branch: string;
  name: string;
  kind: MutationKind;
  /** Gene or gene family that changes. */
  gene: string;
  /** All of these must already be in the genome. */
  needs?: string[];
  /** Taking this one rules these out for good, and the other way round. */
  excludes?: string[];
  gain: string;
  cost: string;
  /** What this choice rules out, in words. */
  closes?: string;
  /** If this shuts every road onward: the real group that lives (or lived) this way. */
  becomes?: string;
  /** The real-world evidence. */
  evidence: string;
  fx: Fx;
  /** Smaller effect that stays with every later descendant. */
  legacy?: Fx;
  /** Out of reach for this line because of its past. Set in the tree of a run, never in the tables. */
  barred?: true;
}

export interface Tree {
  id: string;
  branches: { id: string; name: string }[];
  nodes: Mutation[];
}

export const has = (genome: readonly string[], id: string) => genome.includes(id);

export function blockedBy(tree: Tree, genome: readonly string[], m: Mutation): Mutation | null {
  for (const g of genome) {
    const other = tree.nodes.find((n) => n.id === g);
    if (other && (other.excludes?.includes(m.id) || m.excludes?.includes(g))) return other;
  }
  return null;
}

/** Closed directly, or because something it needs is closed. */
export function isClosed(tree: Tree, genome: readonly string[], m: Mutation): Mutation | null {
  if (m.barred) return m;
  const direct = blockedBy(tree, genome, m);
  if (direct) return direct;
  for (const id of m.needs ?? []) {
    if (has(genome, id)) continue;
    const need = tree.nodes.find((n) => n.id === id);
    const c = need && isClosed(tree, genome, need);
    if (c) return c;
  }
  return null;
}

/** Genes whose conditions are met. Whether they are near enough is up to the web. */
export function reachable(tree: Tree, genome: readonly string[]): Mutation[] {
  return tree.nodes.filter((m) => !m.barred && !has(genome, m.id) && (m.needs ?? []).every((n) => has(genome, n)) && !blockedBy(tree, genome, m));
}

/** Every node needed, directly or not, to reach these. */
export function pathTo(tree: Tree, ids: readonly string[]): string[] {
  const out = new Set<string>();
  const visit = (id: string) => {
    if (out.has(id)) return;
    const n = tree.nodes.find((x) => x.id === id);
    if (!n) throw new Error(`unknown mutation ${id}`);
    n.needs?.forEach(visit);
    out.add(id);
  };
  ids.forEach(visit);
  return [...out];
}
