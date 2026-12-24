/** What the web says about its spots. */
import type { Mutation } from '../../sim/genome';
import type { Lineage } from '../../sim/lineages';
import { TRAIT_LABEL, type TraitKey, type Traits } from '../../sim/traits';
import type { Letter } from '../../sim/web/letters';
import { h } from '../dom';

export const KIND: Record<Mutation['kind'], string> = {
  point: 'Point mutation', duplication: 'Gene duplication', regulatory: 'Change in a gene switch', loss: 'Gene loss', transfer: 'Gene picked up from a neighbour', symbiosis: 'Living partner taken in', genome: 'Whole genome copied',
};
const SHARE = new Set<TraitKey>(['armour', 'stealth', 'immunity', 'shade', 'support', 'skin', 'swim', 'oxygen']);
export const upper = (s: string): string => s.replace(/^./, (c) => c.toUpperCase());
/** "1 mutation", "4 mutations" */
export const many = (n: number, one: string, more = `${one}s`): string => `${n} ${n === 1 ? one : more}`;

/** Traits that change, in units that mean something, and whether that is good for you. */
export function changes(before: Traits, after: Traits): { label: string; text: string; good: boolean }[] {
  const out = [];
  for (const [k, [label, better]] of Object.entries(TRAIT_LABEL) as [TraitKey, [string, 'more' | 'less']][]) {
    const a = before[k], b = after[k];
    if (Math.abs(a - b) < 1e-6) continue;
    const pct = (v: number) => `${Math.round(v * 100)}%`;
    const text = k === 'heat' ? `${Math.round(a)} to ${Math.round(b)} °C` : SHARE.has(k) ? `${pct(a)} to ${pct(b)}` : a < 0.02 ? 'new' : `${b > a ? '+' : '−'}${Math.max(1, Math.round(Math.abs(b / a - 1) * 100))}%`;
    out.push({ label, text, good: (b > a) === (better === 'more') });
  }
  return out;
}
/** What one letter does, as short as it gets: "Speed +3%". */
export function effect(l: Letter, lineage: Lineage): string {
  const [key, by] = Object.entries(l.fx)[0] as [string, number], times = key.endsWith('*'), base = lineage.base[l.trait];
  const share = times ? by - 1 : SHARE.has(l.trait) || !base ? by : by / base, n = Math.round(Math.abs(share) * 1000) / 10;
  return `${upper(TRAIT_LABEL[l.trait]![0])} ${l.trait === 'heat' && !times ? `+${by} °C` : `${share < 0 ? '−' : '+'}${n >= 4 ? Math.round(n) : n}%`}`;
}

/** A stretch of the gene, letter by letter. Illustrative: the letters are not the real sequence. */
export function strand(m: Pick<Mutation, 'id' | 'gene' | 'kind'>, one?: Letter): HTMLElement {
  let s = 0;
  for (const ch of m.id + m.gene) s = (s * 31 + ch.charCodeAt(0)) >>> 0;
  const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32);
  const base = () => 'ACGT'[Math.floor(rnd() * 4)]!;
  const seq = Array.from({ length: 30 }, () => ({ b: base(), c: '' }));
  const at = 11;
  switch (m.kind) {
    case 'point': seq[at]!.c = 'new'; seq[at]!.b = one?.is ?? base(); break;
    case 'duplication': for (let i = 0; i < 7; i++) { seq[at + i] = { b: seq[at - 7 + i]!.b, c: 'new' }; seq[at - 7 + i]!.c = 'src'; } break;
    case 'regulatory': for (let i = 1; i < 6; i++) seq[i]!.c = 'new'; break;
    case 'loss': for (let i = 0; i < 9; i++) seq[at + i]!.c = 'cut'; break;
    case 'transfer': case 'symbiosis': for (let i = 0; i < 13; i++) seq[at + i - 2]!.c = 'new'; break;
    case 'genome': for (let i = 0; i < 15; i++) seq[15 + i] = { b: seq[i]!.b, c: 'new' }; break;
  }
  return h('div', { class: 'strand', 'aria-hidden': 'true' }, seq.map((q, i) => h('i', { class: `${q.b} ${q.c}`, style: { '--i': String(i) } }, q.b)));
}

/** What a road leads to, in the middle of a sentence. */
export const inline = (becomes: string): string => (/^(Asgard|Paramecium|Volvox|Hibbertopterus)/.test(becomes) ? becomes : becomes.replace(/^./, (c) => c.toLowerCase()));
