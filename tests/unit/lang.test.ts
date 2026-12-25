import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { parseSync } from 'vite';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import type { LineageId } from '../../src/sim/trees';

type Node = { type: string; [k: string]: unknown };
const isNode = (x: unknown): x is Node => !!x && typeof x === 'object' && typeof (x as Node).type === 'string';
/** Every piece of text that an expression can turn out to be. */
function texts(n: unknown): string[] {
  if (Array.isArray(n)) return n.flatMap(texts);
  if (!isNode(n)) return [];
  switch (n.type) {
    case 'Literal': return typeof n.value === 'string' ? [n.value] : [];
    case 'ConditionalExpression': return [...texts(n.consequent), ...texts(n.alternate)];
    case 'ParenthesizedExpression': case 'TSAsExpression': case 'TSSatisfiesExpression': return texts(n.expression);
    case 'LogicalExpression': return [...texts(n.left), ...texts(n.right)];
    case 'ArrayExpression': return texts(n.elements);
    case 'ObjectExpression': return texts(n.properties);
    case 'Property': return texts(n.value);
    case 'MemberExpression': return isNode(n.object) && n.object.type === 'ObjectExpression' ? texts(n.object) : [];
    default: return [];
  }
}
/** What the code says to the player, wherever it stands: everything that is handed to the language module. */
function written(): Map<string, string> {
  const out = new Map<string, string>(), root = 'src/';
  for (const file of readdirSync(root, { recursive: true }) as string[]) {
    if (!file.endsWith('.ts') || /^lang.it\.ts$/.test(file)) continue;
    const { program } = parseSync(file, readFileSync(root + file, 'utf8')), own = file === 'ui/settings.ts';
    const walk = (n: unknown): void => {
      if (Array.isArray(n)) return n.forEach(walk);
      if (!isNode(n)) return;
      if (n.type === 'CallExpression') {
        const name = (n.callee as Node).name as string, args = n.arguments as Node[];
        if (name === 'say' || name === 'later' || (own && ['pick', 'slide', 'tick_', 'row'].includes(name))) for (const t of [...texts(args[0]), ...(name === 'pick' ? texts(args[2]) : [])]) out.set(t, file);
        if (name === 'many') texts(args[1]).forEach((one, i) => { for (const t of [one, texts(args[2])[i] ?? `${one}s`]) out.set(`{n} ${t}`, file); });
      }
      for (const v of Object.values(n)) walk(v);
    };
    walk(program);
  }
  out.delete('');
  return out;
}
const gaps = (text: string) => [...text.matchAll(/\{(?:\w+:)?(\w+)\}/g)].map((m) => m[1]!).sort();

describe('in Italian', () => {
  let lang: typeof import('../../src/lang'), table: Record<string, string>, asked: string[];
  const code = written();

  beforeAll(async () => {
    vi.stubGlobal('localStorage', { getItem: (k: string) => (k === 'evolve.lang.v1' ? 'it' : null), setItem: () => {}, removeItem: () => {} });
    vi.resetModules();
    table = { ...(await import('../../src/lang/it')).default };
    lang = await import('../../src/lang');
    // Everything about living things, and about the places they live in.
    const { TREES } = await import('../../src/sim/trees'), { LINEAGES } = await import('../../src/sim/lineages'), lines = Object.keys(TREES) as LineageId[];
    await import('../../src/sim/kin');
    await import('../../src/sim/web/build');
    const { PLACES, describe: tell } = await import('../../src/sim/sites');
    for (const p of Object.values(PLACES).flat()) for (const l of lines) tell(p, l);
    const { TYPES, VENTS } = await import('../../src/sim/realm/places');
    for (const name of [...VENTS.map((v) => v[0]), ...Object.values(TYPES).flat().flatMap((q) => q.names)]) lang.say(name);
    const { stayedAs } = await import('../../src/sim/run'), { powerOf } = await import('../../src/sim/realm/powers');
    for (const l of lines) {
      stayedAs(l, []);
      for (const n of TREES[l].nodes) powerOf(l, n.id);
    }
    expect(Object.keys(LINEAGES)).toEqual(lines);
    await Promise.all([import('../../src/sim/realm/laws'), import('../../src/sim/realm/turns'), import('../../src/sim/realm/hunters'), import('../../src/sim/realm/stats'), import('../../src/ui/time')]);
    asked = [...lang.missing];
    // KEYS=file writes down what is still to be translated.
    const out = process.env.KEYS;
    if (out) writeFileSync(out, JSON.stringify([...asked.map((key) => ({ key, file: 'content' })), ...[...code].filter(([key]) => !(key in table) && !asked.includes(key)).map(([key, file]) => ({ key, file }))], null, 1));
    return () => {
      vi.unstubAllGlobals();
      vi.resetModules();
    };
  });

  it('knows a word for everything about living things and places', () => {
    expect(lang.LANG).toBe('it');
    expect(asked).toEqual([]);
  });
  it('knows a word for everything the interface says', () => {
    expect([...code.keys()].filter((k) => !(k in table))).toEqual([]);
  });
  it('writes the name of a species small inside a sentence, and only there', () => {
    expect(lang.say('The {name} has died out', { name: 'Stirpe rossa' })).toBe('La stirpe rossa si è estinta');
    expect(lang.say('{name} line', { name: 'Termofilo' })).toBe('Stirpe «Termofilo»');
  });
  it('leaves the gaps for numbers and names where they belong', () => {
    for (const [en, it_] of Object.entries(table)) expect(gaps(it_), en).toEqual(gaps(en));
  });
});
