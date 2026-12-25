import { say, told } from '../../lang';
import { CLASSES } from '../classes';
import type { Mutation, Tree } from '../genome';
import { ARTHROPOD, CHORDATE } from './cambrian';
import { ARACHNID, TETRAPOD } from './delta';
import { ARCHAEON, CYANO } from './mat';
import { FISH, SCORPION } from './reef';
import { HEIR_NODES } from './heirs';
import { MORE } from './paths';
import { ALGA, PROTIST } from './sand';
import { ANIMAL } from './seafloor';
import { LUCA } from './vent';

const PLAIN = {
  luca: LUCA,
  archaeon: ARCHAEON,
  cyano: CYANO,
  protist: PROTIST,
  alga: ALGA,
  animal: ANIMAL,
  chordate: CHORDATE,
  arthropod: ARTHROPOD,
  fish: FISH,
  scorpion: SCORPION,
  tetrapod: TETRAPOD,
  arachnid: ARACHNID,
} as const satisfies Record<string, Tree>;

export type LineageId = keyof typeof PLAIN;

const both = (a: readonly string[] | undefined, b: readonly string[]) => [...new Set([...(a ?? []), ...b])];

/** Sorts a tree by class: what serves every path comes first, then each class with the mutation that decides it on top. */
function byClass(id: LineageId): Tree {
  const classes = CLASSES[id]!, signs = classes.map((c) => c.sign), all: Mutation[] = [...PLAIN[id].nodes, ...(MORE[id] ?? []).map((m) => ({ ...m, branch: '' })), ...(HEIR_NODES[id] ?? []).map((m) => ({ ...m, branch: '' }))].map((m) => told(m, 'name', 'gene', 'gain', 'cost', 'closes', 'evidence', 'becomes'));
  const nodes = all.map((m): Mutation => {
    const c = classes.find((k) => k.steps.includes(m.id));
    if (!c) return { ...m, branch: 'every' };
    const own: Mutation = { ...m, branch: c.road };
    if (m.id === c.sign) own.excludes = both(m.excludes, signs.filter((s) => s !== m.id));
    else if (c.steps.indexOf(m.id) > c.steps.indexOf(c.sign)) own.needs = both(m.needs, [c.sign]);
    return own;
  });
  const place = (m: Mutation) => classes.findIndex((c) => c.road === m.branch) * 100 + (classes.find((c) => c.road === m.branch)?.steps.indexOf(m.id) ?? 0);
  return { id, branches: [{ id: 'every', name: say('For every class') }, ...classes.map((c) => ({ id: c.road, name: c.name }))], nodes: nodes.map((m, i) => ({ m, i })).sort((a, b) => place(a.m) - place(b.m) || a.i - b.i).map((x) => x.m) };
}

export const TREES = Object.fromEntries((Object.keys(PLAIN) as LineageId[]).map((id) => [id, byClass(id)])) as Record<LineageId, Tree>;
