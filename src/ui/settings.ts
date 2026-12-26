import { LANG, LANGS, later, say, type Lang } from '../lang';
import { DESKTOP } from '../desktop';
import { opened, packed, unpack, type Parcel } from '../game/carry';
import type { Quality } from '../gfx/pipeline';
import { LINEAGES } from '../sim/lineages';
import { LEVELS as MODES, type Mode } from '../sim/realm/realm';
import { load, yearOf } from '../sim/run';
import { h } from './dom';
import { ago } from './time';

/** Everything the player can choose. The game never changes any of it by itself. */
export interface Settings {
  /** Pixels drawn along each side, as a share of what the screen has. */
  resolution: number;
  /** Samples per pixel along edges. */
  smoothing: number;
  /** Width of the shadow map. */
  shadows: number;
  /** Steps through the rays of light in the water. 0 for none. */
  rays: number;
  /** Steps through a cell. */
  detail: number;
  /** Width of the scans on the ground, in pixels. */
  ground: number;
  /** Blur of what is out of focus, 0 for none. */
  blur: number;
  sharp: number;
  grain: number;
  bright: number;
  /** Most pictures per second, 0 for as many as the screen shows. */
  limit: number;
  showRate: boolean;
  /** Size of text and buttons. */
  size: number;
  /** On a screen wider than 16:9, keeps text and buttons in the middle. */
  middle: boolean;
  volume: number;
  /** How fast the map moves and turns. */
  sensitivity: number;
  /** How good the other species are at what they do. */
  rivals: Mode;
}

type Picture = Pick<Settings, 'resolution' | 'smoothing' | 'shadows' | 'rays' | 'detail' | 'ground'>;
export const PRESETS: Record<'low' | 'medium' | 'high' | 'ultra', Picture> = {
  low: { resolution: 0.75, smoothing: 0, shadows: 1024, rays: 8, detail: 12, ground: 1024 },
  medium: { resolution: 1, smoothing: 2, shadows: 1536, rays: 14, detail: 18, ground: 1024 },
  high: { resolution: 1, smoothing: 4, shadows: 2048, rays: 20, detail: 26, ground: DESKTOP ? 4096 : 2048 },
  // The version for the PC goes further here than the one for the browser.
  ultra: DESKTOP ? { resolution: 1.5, smoothing: 8, shadows: 4096, rays: 28, detail: 34, ground: 4096 } : { resolution: 1.25, smoothing: 4, shadows: 4096, rays: 28, detail: 34, ground: 2048 },
};
export const DEFAULTS: Settings = {
  ...PRESETS.high, blur: 0.5, sharp: 0.5, grain: 0.4, bright: 1, limit: 0, showRate: false, size: 1, middle: true,
  volume: 0.7, sensitivity: 1, rivals: 'normal',
};

/** Reads what was saved, also by versions that only knew presets. */
export function restore(text: string | null): Settings {
  let old: Partial<Settings> & { quality?: string } = {};
  try {
    old = JSON.parse(text ?? '{}') as typeof old;
  } catch {
    /* Unreadable, so the defaults apply. */
  }
  const { quality, ...rest } = old, s = { ...DEFAULTS, ...(quality ? PRESETS[quality as keyof typeof PRESETS] : undefined) };
  for (const k of Object.keys(DEFAULTS) as (keyof Settings)[]) if (typeof rest[k] === typeof DEFAULTS[k]) Object.assign(s, { [k]: rest[k] });
  if (!MODES[s.rivals]) s.rivals = DEFAULTS.rivals;
  return s;
}

const TAPS: Record<number, number> = { 12: 16, 18: 24, 26: 36, 34: 48 };
export const qualityOf = (s: Settings): Quality => ({ scale: 1, msaa: s.smoothing as Quality['msaa'], dofTaps: s.blur > 0 ? (TAPS[s.detail] ?? 36) : 0, shaftSteps: s.rays, shadowSize: s.shadows, cellSteps: s.detail });
/** Settings that are built into the scenery, so changing them means building it anew. */
export const builtIn = (s: Settings): string => [s.shadows, s.rays, s.detail].join();

const STEPS = later(['Low', 'Medium', 'High', 'Ultra']);
const RIVALS: [Mode, string][] = [['calm', later('Calm: they leave you time')], ['normal', later('Normal')], ['hard', later('Hard: as fast as you')]];
const LEVELS: { key: 'smoothing' | 'shadows' | 'rays' | 'detail' | 'ground'; name: string; of: [number, string][] }[] = [
  { key: 'smoothing', name: later('Smooth edges'), of: [[0, later('Off')], [2, later('2 samples')], [4, later('4 samples')], ...(DESKTOP ? [[8, later('8 samples')] as [number, string]] : [])] },
  { key: 'shadows', name: later('Shadows'), of: [1024, 1536, 2048, 4096].map((v, i) => [v, STEPS[i]!]) },
  { key: 'rays', name: later('Rays of light'), of: [[0, later('Off')], ...[8, 14, 20, 28].map((v, i): [number, string] => [v, STEPS[i]!])] },
  { key: 'detail', name: later('Detail of cells'), of: [12, 18, 26, 34].map((v, i) => [v, STEPS[i]!]) },
  { key: 'ground', name: later('Detail of the ground'), of: (DESKTOP ? [1024, 2048, 4096] : [1024, 2048]).map((v, i) => [v, STEPS[i ? i + 1 : 0]!]) },
];

/** Your line in a file, out of the game and back into it. The PC version has this among its saved games. */
function filing(): HTMLElement {
  const note = h('p', { class: 'dim', role: 'status' }, say('To take your line to the PC version or to another computer, or to keep a copy.')), sure = h('div', { class: 'choices' });
  const bring = (p: Parcel) => {
    unpack(p, localStorage);
    location.reload();
  };
  const file = h('input', { type: 'file', accept: '.json,application/json', hidden: true, onchange: () => {
    const [f] = file.files ?? [];
    file.value = '';
    void f?.text().then((text) => {
      const p = opened(text), now = load(localStorage);
      sure.replaceChildren();
      if (!p) note.textContent = say('This file holds no line of Evolve.');
      else if (!now) bring(p);
      else {
        note.textContent = say('It takes the place of the line you have here: {name}, {when}.', { name: LINEAGES[now.lineage].name, when: ago(yearOf(now)) });
        sure.append(h('button', { type: 'button', class: 'quiet', onclick: () => bring(p) }, say('Replace it')));
        sure.querySelector('button')!.focus();
      }
    });
  } });
  const keep = () => {
    const text = packed(localStorage);
    if (!text) return void (note.textContent = say('There is no line to save yet.'));
    const link = h('a', { href: URL.createObjectURL(new Blob([text], { type: 'application/json' })), download: 'evolve.json' });
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 60000);
  };
  return h('section', { class: 'filing' }, h('h2', {}, say('Your line in a file')), h('div', { class: 'choices' }, h('button', { type: 'button', class: 'quiet', onclick: keep }, say('Save to a file')), h('button', { type: 'button', class: 'quiet', onclick: () => file.click() }, say('Load from a file'))), file, note, sure);
}

/** `drawing` says what is on screen right now. It is asked again whenever something changes, and once a second. `together`: whatever would load the page anew has to wait. */
export function settingsPage(o: { settings: Settings; changed: () => void; drawing: () => string; speak: (l: Lang) => void; together: boolean; back: () => void }): HTMLElement & { tick: () => void } {
  const s = o.settings, page = h('div', { class: 'sheetpage' }), now = h('p', { class: 'dim' }), files = o.together || DESKTOP ? null : filing();
  const tick = () => void (now.textContent = o.drawing());
  const changed = (redraw = false) => {
    o.changed();
    if (redraw) draw();
    tick();
  };
  const row = (name: string, ...control: Parameters<typeof h>[2][]) => h('label', {}, h('span', {}, say(name)), ...control);
  const pick = (name: string, value: number, of: [number, string][], set: (v: number) => void) => {
    const el = h('select', { onchange: () => { set(Number(el.value)); changed(true); } }, of.map(([v, t]) => h('option', { value: v, selected: Math.abs(v - value) < 1e-6 }, /^\d/.test(t) && !t.includes('samples') ? t : say(t))));
    return row(name, el);
  };
  const slide = (name: string, key: 'blur' | 'sharp' | 'grain' | 'bright' | 'size' | 'volume' | 'sensitivity', min: number, max: number) =>
    row(name, h('input', { type: 'range', min, max, step: 0.05, value: s[key], oninput: (e: Event) => { s[key] = Number((e.target as HTMLInputElement).value); changed(); } }));
  const tick_ = (name: string, key: 'showRate' | 'middle') =>
    h('label', { class: 'check' }, h('input', { type: 'checkbox', checked: s[key], onchange: (e: Event) => { s[key] = (e.target as HTMLInputElement).checked; changed(); } }), h('span', {}, say(name)));
  const same = (p: Picture) => (Object.keys(p) as (keyof Picture)[]).every((k) => s[k] === p[k]);

  function draw(): void {
    const top = page.scrollTop, W = innerWidth * (devicePixelRatio || 1), H = innerHeight * (devicePixelRatio || 1);
    const sizes = [...new Set([0.5, 0.6, 0.67, 0.75, 0.85, 1, 1.25, 1.5, s.resolution])].sort((a, b) => a - b).map((k): [number, string] => [k, `${Math.round(k * 100)}%, ${Math.round(W * k)} × ${Math.round(H * k)}`]);
    page.replaceChildren(h('div', { class: 'card choosing' },
      h('h1', {}, say('Settings')), now,
      h('section', {}, h('h2', {}, say('Picture')),
        h('div', { class: 'seg', role: 'group', 'aria-label': say('Presets') }, (Object.keys(PRESETS) as (keyof typeof PRESETS)[]).map((k, i) =>
          h('button', { type: 'button', 'aria-pressed': String(same(PRESETS[k])), onclick: () => { Object.assign(s, PRESETS[k]); changed(true); } }, say(STEPS[i]!)))),
        pick('Resolution', s.resolution, sizes, (v) => (s.resolution = v)),
        LEVELS.map((l) => pick(l.name, s[l.key], l.of, (v) => (s[l.key] = v))),
        pick('Frame rate', s.limit, [[0, 'As fast as the screen'], [144, 'Up to 144'], [120, 'Up to 120'], [60, 'Up to 60'], [30, 'Up to 30']], (v) => (s.limit = v)),
        slide('Lens blur', 'blur', 0, 1), slide('Sharpness', 'sharp', 0, 1), slide('Film grain', 'grain', 0, 1), slide('Brightness', 'bright', 0.6, 1.6),
        tick_('Show the frame rate while playing', 'showRate')),
      h('section', {}, h('h2', {}, say('Text and buttons')),
        o.together ? null : row('Language', h('select', { onchange: (e: Event) => o.speak((e.target as HTMLSelectElement).value as Lang) }, (Object.keys(LANGS) as Lang[]).map((l) => h('option', { value: l, lang: l, selected: l === LANG }, LANGS[l])))),
        slide('Size', 'size', 0.8, 1.6), tick_('Keep them in the middle of an ultrawide screen', 'middle')),
      h('section', {}, h('h2', {}, say('Sound and game')), slide('Volume', 'volume', 0, 1), slide('Speed of the map', 'sensitivity', 0.2, 2.5),
        o.together ? null : pick('Other species', RIVALS.findIndex(([m]) => m === s.rivals), RIVALS.map(([, name], i) => [i, name]), (v) => (s.rivals = RIVALS[v]![0]))),
      files,
      h('div', { class: 'choices' }, h('button', { type: 'button', class: 'go', onclick: o.back }, say('Done')),
        h('button', { type: 'button', class: 'quiet', onclick: () => { Object.assign(s, DEFAULTS); changed(true); } }, say('Back to the defaults')))));
    page.scrollTop = top;
  }
  draw();
  tick();
  return Object.assign(page, { tick });
}
