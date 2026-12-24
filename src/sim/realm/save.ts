/** Keeps the habitat you are in, so that you go on where you left. The genes of your line are saved on their own. */
import type { Run, Store } from '../run';
import type { Frozen, Realm } from './realm';

const KEY = 'evolve.realm.v1';
/** Which habitat of which line a save belongs to. */
const place = (run: Run): string => [run.seed, run.path.length, run.lineage, run.deaths].join(':');

export function keepRealm(r: Realm, store: Store): void {
  try {
    store.setItem(KEY, JSON.stringify({ of: place(r.you.run), f: r.freeze() }));
  } catch {
    /* No room left: the line itself is saved elsewhere. */
  }
}
/** Restores what was saved into a realm that has just been made. */
export function restoreRealm(r: Realm, store: Store): boolean {
  try {
    const got = JSON.parse(store.getItem(KEY) ?? 'null') as { of: string; f: Frozen } | null;
    return !!got && got.of === place(r.you.run) && r.thaw(got.f);
  } catch {
    return false;
  }
}
export function dropRealm(store: Store): void {
  store.removeItem(KEY);
}
