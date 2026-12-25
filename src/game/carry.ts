/** A line in a file: to take it along to the program or to another PC, or to keep it safe. */
import { parse, type Run } from '../sim/run';

type Kept = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;
const RUN = 'evolve.run.v1', KEYS = [RUN, 'evolve.realm.v1', 'evolve.found.v1', 'evolve.laws.v1'];

export interface Parcel {
  run: Run | null;
  saved: Record<string, string>;
}

/** Everything that belongs to a line, as text. Nothing when there is none yet. */
export function packed(store: Kept): string | null {
  const saved = Object.fromEntries(KEYS.flatMap((k) => (store.getItem(k) ? [[k, store.getItem(k)!]] : [])));
  return Object.keys(saved).length ? JSON.stringify({ evolve: 1, saved }) : null;
}
/** What a file holds. Nothing when it is not one of ours, or when its line can no longer be read. */
export function opened(text: string): Parcel | null {
  try {
    const got = JSON.parse(text) as { evolve?: unknown; saved?: Record<string, unknown> };
    if (got?.evolve !== 1 || !got.saved) return null;
    const saved: Record<string, string> = {};
    for (const k of KEYS) {
      const v = got.saved[k];
      if (typeof v !== 'string') continue;
      JSON.parse(v);
      saved[k] = v;
    }
    const run = saved[RUN] ? parse(saved[RUN]) : null;
    return Object.keys(saved).length && !(saved[RUN] && !run) ? { run, saved } : null;
  } catch {
    return null;
  }
}
/** Puts it in the place of whatever is there. */
export function unpack({ saved }: Parcel, store: Kept): void {
  for (const k of KEYS) {
    if (saved[k]) store.setItem(k, saved[k]);
    else store.removeItem(k);
  }
}
