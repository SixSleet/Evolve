/**
 * The language of the game. Everything is written in English in the code. Any other language is one table from the
 * English text to its own, loaded before anything else, so that whatever is built when the game starts is right at once.
 */
export type Lang = 'en' | 'it';
export const LANGS: Record<Lang, string> = { en: 'English', it: 'Italiano' };
const KEY = 'evolve.lang.v1', LOCALE: Record<Lang, string> = { en: 'en-US', it: 'it-IT' };

/** What the player has chosen, or else what the browser speaks. */
function wanted(): Lang {
  const known = (l: unknown): l is Lang => typeof l === 'string' && l in LANGS;
  try {
    const saved = localStorage.getItem(KEY);
    if (known(saved)) return saved;
  } catch {
    /* Without storage the browser decides. */
  }
  if (typeof document === 'undefined') return 'en';
  return (navigator.languages ?? [navigator.language]).map((l) => l.slice(0, 2)).find(known) ?? 'en';
}
export const LANG: Lang = wanted();
/** From now on another language. What is on screen was built in the old one, so the page starts over. */
export function speak(l: Lang): void {
  try {
    localStorage.setItem(KEY, l);
  } catch {
    return;
  }
  location.reload();
}

export type Words = Record<string, string>;
const TABLE: Words = LANG === 'it' ? (await import('./it')).default : {};
/** Names that stand in sentences come with their article, and with the preposition for being there: "la|Fonte tiepida", "il|Bordo di pietra|su". */
const ARTICLE = new Map<string, { article: string; at: string }>();
const NOUN = /^(il|lo|la|i|gli|le|l')\|([^|]+)(?:\|(in|su|tra))?$/;
for (const [k, v] of Object.entries(TABLE)) {
  const m = NOUN.exec(v);
  if (!m) continue;
  ARTICLE.set(m[2]!, { article: m[1]!, at: m[3] ?? 'in' });
  TABLE[k] = m[2]!;
}
/** Text that should have been in the table and is not. The tests look at it. */
export const missing = new Set<string>();

/** in + la = nella */
const JOINED: Record<string, Record<string, string>> = {
  in: { il: 'nel', lo: 'nello', la: 'nella', i: 'nei', gli: 'negli', le: 'nelle', "l'": "nell'" }, su: { il: 'sul', lo: 'sullo', la: 'sulla', i: 'sui', gli: 'sugli', le: 'sulle', "l'": "sull'" },
  a: { il: 'al', lo: 'allo', la: 'alla', i: 'ai', gli: 'agli', le: 'alle', "l'": "all'" }, di: { il: 'del', lo: 'dello', la: 'della', i: 'dei', gli: 'degli', le: 'delle', "l'": "dell'" },
  da: { il: 'dal', lo: 'dallo', la: 'dalla', i: 'dai', gli: 'dagli', le: 'dalle', "l'": "dall'" },
};
function joined(how: string, name: string): string {
  const m = /^(il |lo |la |i |gli |le |l')(.*)$/.exec(name);
  if (!m) return `${how} ${name}`;
  const article = m[1]!.trim(), at = how === 'in' ? (WHERE.get(name) ?? 'in') : how, word = JOINED[at]?.[article];
  return word ? `${word}${word.endsWith("'") ? '' : ' '}${m[2]}` : `${at} ${name}`;
}
const WHERE = new Map<string, string>();

/** What an Italian name stands after in a sentence: "la stirpe rossa", and not "la Stirpe rossa". */
const INSIDE = LANG === 'it' ? /(?:^|\s)(?:la|della|dalla|tua) $/i : /(?!)/;

type Values = Record<string, string | number>;
/**
 * A text in the language of the game. `{name}` stands for a value. Where a language melts prepositions and articles into
 * one word, its table can ask for that: `{in:place}`.
 */
export function say(text: string, values?: Values): string {
  let out = text;
  if (LANG !== 'en' && text) {
    const there = TABLE[text];
    if (there === undefined) missing.add(text);
    else out = there;
  }
  return values ? out.replace(/\{(?:(\w+):)?(\w+)\}/g, (all, how: string | undefined, key: string, at: number) => {
    const v = values[key];
    if (v === undefined) return all;
    return how ? joined(how, String(v)) : INSIDE.test(out.slice(0, at)) ? small(String(v)) : String(v);
  }) : out;
}
/** Marks text in a table that is only translated when it is shown. */
export const later = <T>(text: T): T => text;
/** So many of something: "1 mutation", "4 mutations". */
export const many = (n: number, one: string, more = `${one}s`): string => say(`{n} ${n === 1 ? one : more}`, { n: num(n) });
export const num = (n: number): string => n.toLocaleString(LOCALE[LANG]);
export const date = (at: number, how: Intl.DateTimeFormatOptions): string => new Date(at).toLocaleString(LOCALE[LANG], how);
/** "a, b and c" */
export const list = (names: readonly string[]): string => (names.length < 2 ? names.join('') : say('{list} and {last}', { list: names.slice(0, -1).join(', '), last: names.at(-1)! }));
/** With a small letter, as it stands inside a sentence. Names and abbreviations stay as they are. */
export const small = (text: string): string => (/^([A-Z]{2}|[A-Z]\d|Prototaxites|Archaeopteris|Asgard|Paramecium|Volvox|Hibbertopterus)/.test(text) ? text : text.replace(/^./, (c) => c.toLowerCase()));
/** The name of a place with its article, as it stands inside a sentence. */
export function the(name: string): string {
  const own = name.replace(/^The /, ''), a = ARTICLE.get(name);
  if (LANG === 'en' || !a) return `${LANG === 'en' ? 'the ' : ''}${small(own)}`;
  const out = `${a.article}${a.article === "l'" ? '' : ' '}${small(name)}`;
  WHERE.set(out, a.at);
  return out;
}
/** Every text field of something out of a table, in the language of the game. */
export function told<T extends object>(of: T, ...fields: (keyof T)[]): T {
  if (LANG === 'en') return of;
  const out = { ...of };
  for (const f of fields) if (typeof out[f] === 'string') out[f] = say(out[f] as string) as T[keyof T];
  return out;
}
/** The same for a whole table of them. */
export const allTold = <K extends string, T extends object>(of: Record<K, T>, ...fields: (keyof T)[]): Record<K, T> =>
  LANG === 'en' ? of : (Object.fromEntries((Object.entries(of) as [K, T][]).map(([k, v]) => [k, told(v, ...fields)])) as Record<K, T>);
