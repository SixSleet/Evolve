import type { Mutation, Tree } from '../sim/genome';

/** A base pair: what sits on the left and on the right strand. */
export type Rung = [Mutation | null, Mutation | null];
export interface Seat { m: Mutation; x: number; y: number; side: -1 | 1 }
/** Half a turn of the helix, from one crossing to the next. Each branch of the tree has one. */
export interface Turn { id: string; name: string; top: number; bottom: number; reach: number; rungs: Rung[] }
export interface Helix { seats: Seat[]; turns: Turn[]; width: number; height: number; axis: number; row: number; r: number; label: number }

/** One branch as base pairs. What needs something else comes below it, on the same strand if possible. Rivals share a pair: it is one or the other. */
export function pairUp(tree: Tree, branch: string): Rung[] {
  const mine = tree.nodes.filter((n) => n.branch === branch), rungs: Rung[] = [], at = new Map<string, [number, 0 | 1]>();
  const needs = (m: Mutation) => mine.filter((x) => m.needs?.includes(x.id));
  const rival = (m: Mutation) => mine.find((x) => x !== m && (m.excludes?.includes(x.id) || x.excludes?.includes(m.id)));
  const depth = (m: Mutation): number => Math.max(0, ...needs(m).map((n) => 1 + depth(n)));
  const alone = (m: Mutation) => !needs(m).length && !rival(m) && !mine.some((x) => x.needs?.includes(m.id));
  const after = (m: Mutation) => Math.max(0, ...needs(m).map((n) => at.get(n.id)![0] + 1));
  const free = (from: number, ok: (r: Rung) => boolean) => {
    let i = from;
    while (i < rungs.length && !ok(rungs[i]!)) i++;
    return i;
  };
  const put = (m: Mutation, i: number, side: 0 | 1) => {
    (rungs[i] ??= [null, null])[side] = m;
    at.set(m.id, [i, side]);
  };
  const order = [...mine].sort((a, b) => Number(alone(a)) - Number(alone(b)) || depth(a) - depth(b) || Number(!rival(a)) - Number(!rival(b)));
  for (const m of order) {
    if (at.has(m.id)) continue;
    const other = rival(m), before = needs(m)[0], side = before ? at.get(before.id)![1] : 0;
    if (other && !at.has(other.id) && depth(other) === depth(m)) {
      const i = free(Math.max(after(m), after(other)), (r) => !r[0] && !r[1]);
      put(m, i, side);
      put(other, i, side ? 0 : 1);
      continue;
    }
    const same = free(after(m), (r) => !r[side]), across = free(after(m), (r) => !r[side ? 0 : 1]);
    if (across < same) put(m, across, side ? 0 : 1);
    else put(m, same, side);
  }
  return rungs;
}

const END = 40, GAP = 0.9;

/** The whole tree as one double helix, as large as the space allows. */
export function coil(tree: Tree, room: number, tall: number): Helix {
  const parts = tree.branches.map((b) => ({ id: b.id, name: b.name, rungs: pairUp(tree, b.id) }));
  const rows = parts.reduce((s, p) => s + p.rungs.length + GAP, 0);
  const row = Math.min(76, Math.max(27, (tall - 2 * END) / rows)), r = Math.min(29, row * 0.4);
  const most = Math.max(...parts.map((p) => p.rungs.length + GAP)) * row * 0.52;
  const reach = Math.min(most, 152, room * 0.2), label = Math.min(158, room / 2 - reach - r - 16);
  const axis = reach + r + label + 14, seats: Seat[] = [], turns: Turn[] = [];
  let y = END;
  for (const p of parts) {
    const height = (p.rungs.length + GAP) * row, turn: Turn = { id: p.id, name: p.name, top: y, bottom: y + height, reach: (reach * height) / (most / 0.52), rungs: p.rungs };
    turns.push(turn);
    p.rungs.forEach((pair, i) => {
      const v = y + (i + (1 + GAP) / 2) * row, x = turn.reach * Math.sin((Math.PI * (v - y)) / height);
      pair.forEach((m, k) => m && seats.push({ m, x: axis + (k ? x : -x), y: v, side: k ? 1 : -1 }));
    });
    y += height;
  }
  return { seats, turns, width: axis * 2, height: y + END, axis, row, r, label };
}

type RGB = [number, number, number];
export interface Look {
  /** What a mutation is right now. */
  state: (m: Mutation) => string;
  picked: string | null;
  /** Colour of the era, for what the line already carries. */
  own: RGB;
}
const BASES: RGB[] = [[143, 199, 162], [221, 157, 146], [141, 180, 221], [227, 201, 131]];
const DEEP: RGB = [24, 62, 70], PALE: RGB = [186, 214, 209], PAPER: RGB = [237, 243, 240], BAD: RGB = [255, 146, 117];
const mix = (a: RGB, b: RGB, k: number): RGB => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const css = (c: RGB, a = 1) => `rgb(${c[0] | 0} ${c[1] | 0} ${c[2] | 0} / ${a})`;

/** Draws the two strands and their base pairs. `t` in seconds lets light run along the strands, each in its own direction. */
export function paint(c: CanvasRenderingContext2D, q: Helix, look: Look, t: number): void {
  const { turns, axis, row, seats } = q, first = turns[0]!, last = turns[turns.length - 1]!;
  c.clearRect(0, 0, q.width, q.height);
  c.lineCap = 'round';
  const owned = seats.filter((s) => look.state(s.m) === 'have');
  const fade = (y: number) => Math.min(1, Math.max(0, Math.min(y, q.height - y) / (END * 0.9)));
  // Both strands in short pieces. In a right-handed helix the strand that rises to the right passes in front.
  const back: (() => void)[] = [], front: (() => void)[] = [];
  const run = (y0: number, height: number, reach: number, index: number, from: number, to: number) => {
    const n = Math.max(4, Math.round(((to - from) * height) / 7));
    for (const side of [-1, 1] as const) {
      const strand = (index % 2 ? 1 : -1) === side ? 0 : 1;
      const at = (k: number): [number, number] => [axis + side * reach * Math.sin(Math.PI * k), y0 + k * height];
      for (let i = 0; i < n; i++) {
        const k0 = from + ((to - from) * i) / n, k1 = from + ((to - from) * (i + 1)) / n, mid = (k0 + k1) / 2;
        const [x0, a] = at(k0), [x1, b] = at(k1), z = -side * Math.cos(Math.PI * mid), y = (a + b) / 2;
        const goes = ((t * 95 + strand * 170) % (q.height + 260)) - 130, light = strand ? goes : q.height - goes;
        const shine = Math.exp(-(((y - light) / 34) ** 2));
        let warm = 0;
        for (const s of owned) if (s.side === side) warm = Math.max(warm, 1 - Math.abs(s.y - y) / (row * 0.85));
        const base = mix(mix(DEEP, PALE, 0.36 + 0.3 * z + 0.34 * shine), look.own, warm * 0.85), w = 6.2 + 2.2 * z;
        (z > 0 ? front : back).push(() => {
          const line = (width: number, colour: string, dx = 0) => {
            c.strokeStyle = colour;
            c.lineWidth = width;
            c.beginPath();
            c.moveTo(x0 + dx, a);
            c.lineTo(x1 + dx, b);
            c.stroke();
          };
          if (z > 0.55) line(w + 7, css([9, 26, 30], 0.5 * fade(y)));
          line(w, css(base, fade(y)));
          line(w * 0.3, css(mix(base, PAPER, 0.35 + 0.4 * shine), (0.35 + 0.35 * z) * fade(y)), -w * 0.18);
        });
      }
    }
  };
  run(first.top - 70, 70, 34, 1, 0.45, 1);
  turns.forEach((u, i) => run(u.top, u.bottom - u.top, u.reach, i, 0, 1));
  run(last.bottom, 70, 34, turns.length, 0, 0.55);
  for (const f of back) f();

  let seed = q.seats.length * 7 + 3;
  const dice = () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) >> 16) & 3;
  for (const u of turns) {
    const height = u.bottom - u.top, n = Math.round(height / (row / 4));
    for (let i = 1; i < n; i++) {
      const y = u.top + (i * height) / n, x = u.reach * Math.sin((Math.PI * (y - u.top)) / height), b = dice();
      const near = Math.min(...u.rungs.map((_, k) => Math.abs(u.top + (k + (1 + GAP) / 2) * row - y)));
      if (x < 12 || near < row * 0.13) continue;
      const rail = (from: number, to: number, colour: RGB) => {
        c.strokeStyle = css(colour, 0.42);
        c.lineWidth = 2.4;
        c.beginPath();
        c.moveTo(axis + from, y);
        c.lineTo(axis + to, y);
        c.stroke();
      };
      rail(-x + 4, -2.5, BASES[b]!);
      rail(2.5, x - 4, BASES[b ^ 1]!);
    }
    u.rungs.forEach((pair, k) => {
      const y = u.top + (k + (1 + GAP) / 2) * row, x = u.reach * Math.sin((Math.PI * (y - u.top)) / height), b = dice();
      const rivals = pair[0] && pair[1] && (pair[0].excludes?.includes(pair[1].id) || pair[1].excludes?.includes(pair[0].id));
      pair.forEach((m, side) => {
        const s = m ? look.state(m) : 'none', dir = side ? 1 : -1, blink = 0.75 + 0.25 * Math.sin(t * 2.6);
        const colour = s === 'have' ? look.own : s === 'offer' ? PAPER : BASES[side ? b ^ 1 : b]!;
        const end = rivals ? 13 : 3;
        if (s === 'have' || s === 'offer') {
          c.shadowColor = css(colour, 0.9);
          c.shadowBlur = s === 'have' ? 12 : 9 * blink;
        }
        c.strokeStyle = css(colour, s === 'have' ? 1 : s === 'offer' ? blink : s === 'closed' ? 0.16 : 0.5);
        c.lineWidth = s === 'have' ? 6 : 4.6;
        c.setLineDash(s === 'closed' ? [2, 7] : []);
        c.beginPath();
        c.moveTo(axis + dir * end, y);
        c.lineTo(axis + dir * Math.max(end, x - q.r), y);
        c.stroke();
        c.setLineDash([]);
        c.shadowBlur = 0;
      });
      if (rivals) {
        c.fillStyle = css(BAD);
        c.font = `640 13px 'Archivo Variable', sans-serif`;
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillText('or', axis, y + 0.5);
      }
    });
  }
  for (const f of front) f();

  // What the selected mutation needs, leads to and rules out.
  const chosen = seats.find((s) => s.m.id === look.picked);
  if (!chosen) return;
  for (const s of seats) {
    const up = chosen.m.needs?.includes(s.m.id), on = s.m.needs?.includes(chosen.m.id);
    const against = s.m.excludes?.includes(chosen.m.id) || chosen.m.excludes?.includes(s.m.id);
    if ((!up && !on && !against) || (against && Math.abs(s.y - chosen.y) < 2)) continue;
    const [a, b] = up ? [s, chosen] : [chosen, s], dy = b.y - a.y, bow = a.side === b.side ? -a.side * Math.min(90, 20 + Math.abs(dy) * 0.22) : 0;
    c.strokeStyle = css(against ? BAD : PAPER, 0.95);
    c.lineWidth = 2.2;
    c.setLineDash(against ? [3, 6] : [9, 6]);
    c.lineDashOffset = against ? 0 : -t * 26;
    c.beginPath();
    c.moveTo(a.x, a.y);
    c.bezierCurveTo(a.x + bow, a.y + dy * 0.3, b.x + bow, b.y - dy * 0.3, b.x, b.y);
    c.stroke();
    c.setLineDash([]);
  }
}
