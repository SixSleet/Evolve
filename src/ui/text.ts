import type { Cause, World } from '../sim/world';
import type { Species } from '../sim/species';
import type { TraitKey } from '../sim/traits';

export const CAUSE: Record<Cause, { title: string; short: string; tint: [number, number, number]; helps: TraitKey[] }> = {
  heat: { title: 'You cooked', short: 'Too hot', tint: [1, 0.35, 0.08], helps: ['heat', 'repair', 'speed'] },
  starved: { title: 'You starved', short: 'No energy left', tint: [0.6, 0.6, 0.65], helps: ['uptake', 'affinity', 'storage', 'yield', 'light', 'digest', 'sense'] },
  virus: { title: 'A virus burst you', short: 'Infected', tint: [1, 0.25, 0.75], helps: ['immunity', 'repair'] },
  oxygen: { title: 'Oxygen burned you from the inside', short: 'Oxygen poisoning', tint: [0.4, 0.75, 1], helps: ['oxygen', 'repair', 'speed'] },
  uv: { title: 'Sunlight broke your DNA', short: 'Ultraviolet burn', tint: [0.75, 0.5, 1], helps: ['shade', 'repair'] },
  eaten: { title: 'You were eaten', short: 'Bitten', tint: [1, 0.15, 0.1], helps: ['speed', 'burst', 'stealth', 'armour', 'sense', 'vision', 'size'] },
  stung: { title: 'You were stung to death', short: 'Stung', tint: [1, 0.3, 0.3], helps: ['armour', 'speed', 'sense'] },
  suffocated: { title: 'You suffocated', short: 'No oxygen', tint: [0.35, 0.45, 0.8], helps: ['gills', 'lungs', 'upkeep'] },
  dried: { title: 'You dried out', short: 'Drying out', tint: [0.95, 0.75, 0.4], helps: ['skin', 'support', 'speed'] },
  rival: { title: 'Rivals killed you', short: 'Poisoned by rivals', tint: [1, 0.36, 0.2], helps: ['armour', 'repair', 'growth'] },
  digested: { title: 'You were digested', short: 'Being digested', tint: [0.9, 0.8, 0.3], helps: ['speed', 'burst', 'armour'] },
};

/** "an amoeba", "a Dunkleosteus" */
export const anOf = (sp: Pick<Species, 'name' | 'latin'>): string => `${/^[AEIOU]/i.test(sp.name) ? 'an' : 'a'} ${sp.latin ? sp.name : sp.name.toLowerCase()}`;

/** What went wrong, with the numbers. */
export function explain(w: World, cause: Cause, by?: string): string {
  const t = w.traits, c = w.here;
  const who = by ? w.creatures.find((q) => q.sp.id === by)?.sp : undefined;
  const name = who ? anOf(who) : 'something larger';
  switch (cause) {
    case 'heat': return `The fluid around you reached ${Math.round(c.temperature)} °C. Your proteins and membrane hold up to ${Math.round(t.heat)} °C.`;
    case 'starved': return w.lineage.fuel ? `You burned your last reserves. There was too little ${w.lineage.fuel} where you were.` : w.lineage.light ? 'You burned your last reserves. There was too little light where you were.' : 'You burned your last reserves before you found another meal.';
    case 'virus': return `It copied itself inside you until you broke open. Your defences stop about ${Math.round(t.immunity * 100)} in 100 infections.`;
    case 'oxygen': return `Oxygen reached ${Math.round(c.oxygen * 100)}% of a modern sunlit mat. Your enzymes tolerate ${Math.round(t.oxygen * 100)}%.`;
    case 'uv': return 'There is no ozone layer yet. Near the surface, ultraviolet light cuts DNA faster than you can mend it.';
    case 'eaten': return `You were caught by ${name}.`;
    case 'stung': return `You touched ${name}.`;
    case 'suffocated': return `The water held ${Math.round(c.oxygen * 100)}% of the oxygen it could, and your body needed more.`;
    case 'dried': return 'Your skin lost water faster than you could replace it.';
    case 'rival': return 'Cells of another family touched you, and their poison works on contact. The side with more cells on the spot wins.';
    case 'digested': return `You were swallowed by ${name}, and its enzymes did the rest.`;
  }
}

/** 0.0000012 -> "1.2 µm" */
export function metres(m: number): string {
  const f = (v: number, u: string) => `${v >= 100 ? Math.round(v / 10) * 10 : v >= 10 ? Math.round(v) : Math.round(v * 10) / 10} ${u}`;
  if (m < 1e-6) return f(m * 1e9, 'nm');
  if (m < 1e-3) return f(m * 1e6, 'µm');
  if (m < 1e-2) return f(m * 1e3, 'mm');
  if (m < 1) return f(m * 100, 'cm');
  return f(m, 'm');
}
