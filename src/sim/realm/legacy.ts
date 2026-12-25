/** What becomes of a habitat in the tree of life: who lives on, and as what today. */
import { kinIn, leave, relative, twig, type Twig } from '../branches';
import { kinOf, past } from '../heritage';
import type { Kin } from '../kin';
import type { Transition } from '../lineages';
import type { Run } from '../run';
import type { Realm } from './realm';

export interface Fate { twig: Twig; kin: Kin; look: number }

/** Everybody but the one you go on with stays behind, and is alive today as something else. `road`: the great step you take. */
export function part(r: Realm, road: Transition | null, all = false): Fate[] {
  r.plant();
  const { tree } = r.you.run, taken = kinIn(tree), out: Fate[] = [];
  for (const c of r.clades) {
    const t = twig(tree, c.twig);
    if (c.side === 'wild' || (c === r.you && !all) || c.gone || !t || t.till !== null) continue;
    const kin = relative(c.run, road?.id ?? null, taken);
    taken.add(kin.id);
    Object.assign(t, { till: 0, kin: kin.id }, c.side === 'you' && { left: leave(c.run) });
    out.push({ twig: t, kin, look: c.look });
  }
  return out.sort((a, b) => Number(b.twig.own) - Number(a.twig.own));
}
/** Your line has come to its end: it is something that lives today. */
export function settle(run: Run): Kin | null {
  const t = twig(run.tree, run.twig);
  if (!run.ending || !t) return null;
  const spells = past(run), last = spells[spells.length - 1]!, others = new Set([...kinIn(run.tree)].filter((id) => id !== t.kin));
  const kin = run.ending === 'stayed' ? relative({ ...last, path: spells.slice(0, -1) }, null, others) : kinOf(run.ending, spells);
  Object.assign(t, { till: 0, kin: kin.id });
  return run.ending === 'stayed' ? null : kin;
}
