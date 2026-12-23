/** Paints the web with the graphics card: water, strands of DNA, spots. What it shows is decided by the screen. */
import { TREES, type LineageId } from '../../sim/trees';
import { THEMES, WEB, type Bond, type Ring, type Spot } from '../../sim/web/build';
import { ENDS, GLYPHS, STRANDS } from '../glyphs';
import { HUE } from '../line';
import { LINEAGES, type EndingId } from '../../sim/lineages';
import { STAGES } from '../../sim/stages';
import { Is, type Standing } from '../../sim/web/standing';
import { eraAt } from '../time';
import { atlas, COLS, ROWS, SIDE, slotOf } from './atlas';
import forms from './forms.webp?url';
import { GROUND, SPOT, STRAND } from './shaders';

/** What part of the web is on screen: the middle, and how many pixels (of the page, not of the monitor) one unit takes. */
export interface Lens { x: number; y: number; zoom: number }

/** What is said about it at the moment. */
export const Mark = { picked: 1, under: 2, found: 4, dim: 8 } as const;

export interface Look {
  at: Standing;
  marks(s: Spot): number;
  /** How much of a ring is the line's own, 0 to 1. */
  ring(r: Ring): number;
  /** How much light falls on a body plan's part of the web. */
  light(l: LineageId): number;
  /** The way to what the player has in mind, strand by strand. */
  way: readonly (readonly [string, string])[];
}

/** From far away spots are drawn no smaller than this, in pixels of the page: radius. */
export const LEAST: Record<Spot['tier'], number> = { letter: 1.6, gene: 3, class: 6.5, form: 25, end: 10 };

type RGB = [number, number, number];
const rgb = (hex: string): RGB => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255) as RGB;
const PALE = rgb('#c3d9d5'), MINT = rgb('#9adcae');
const LIST = [...WEB.spots.values()], ALL = Object.keys(TREES) as LineageId[];
const KIND: Record<Spot['tier'], number> = { letter: 0, gene: 1, class: 2, form: 3, end: 4 };
/** Phases, so that not everything beats at once. */
const phase = (x: number, y: number) => Math.abs(Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1;
export const eraOf = (l: LineageId): string => eraAt(STAGES[LINEAGES[l].stage].from).color;

function slot(s: Spot): number {
  if (s.tier === 'letter') return slotOf(s.letter!.is);
  if (s.tier === 'form') return ALL.indexOf(s.lineage);
  if (s.tier === 'end') return slotOf(ENDS[LINEAGES[s.lineage].transitions.find((t) => t.id === s.id)!.ending as EndingId]);
  return slotOf(GLYPHS[s.lineage][s.id] ?? 'dna1');
}
const hueOf = (s: Spot): RGB => (s.family ? rgb(HUE[s.family]) : s.tier === 'form' ? rgb(eraOf(s.lineage)) : MINT);
/** Large things lie on top of small ones. */
const SPOTS = LIST.sort((a, b) => KIND[a.tier] - KIND[b.tier]).map((s) => ({ s, slot: slot(s), hue: hueOf(s), phase: phase(s.x, s.y) }));

function length(c: Bond['curve']): number {
  let sum = 0, x = c[0], y = c[1];
  for (let i = 1; i <= 24; i++) {
    const t = i / 24, u = 1 - t, nx = u * u * u * c[0] + 3 * u * u * t * c[2] + 3 * u * t * t * c[4] + t * t * t * c[6], ny = u * u * u * c[1] + 3 * u * u * t * c[3] + 3 * u * t * t * c[5] + t * t * t * c[7];
    sum += Math.hypot(nx - x, ny - y);
    x = nx;
    y = ny;
  }
  return sum;
}
const BONDS = WEB.bonds.map((b) => {
  const p = WEB.spots.get(b.a)!, q = WEB.spots.get(b.b)!, one = p.family ? rgb(HUE[p.family]) : null, two = q.family ? rgb(HUE[q.family]) : null;
  const hue = one && two ? (one.map((v, i) => (v + two[i]!) / 2) as RGB) : one ?? two ?? PALE;
  return { b, hue, length: length(b.curve), phase: phase(p.x + q.x, p.y + q.y) };
});

const BEND = 20;
interface Layer { program: WebGLProgram; vao: WebGLVertexArrayObject; buffer: WebGLBuffer; data: Float32Array<ArrayBuffer>; size: number; corners: number; strip: boolean; at: Record<string, WebGLUniformLocation | null> }

export class Painter {
  private readonly gl: WebGL2RenderingContext;
  private readonly ground: Layer;
  private readonly strand: Layer;
  private readonly spot: Layer;
  private readonly since = new Map<string, number>();
  private readonly was = new Map<string, number>();
  private now = 0;
  /** The drawings are on the graphics card. */
  ready = false;

  constructor(readonly canvas: HTMLCanvasElement) {
    const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false, powerPreference: 'high-performance' });
    if (!gl || gl.isContextLost()) throw new Error('no WebGL 2 for the web of DNA');
    this.gl = gl;
    const square = new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), band = new Float32Array(Array.from({ length: BEND + 1 }, (_, i) => [i / BEND, -1, i / BEND, 1]).flat());
    this.ground = this.layer(GROUND, square, ALL.length, [['place', 4], ['tint', 3]]);
    this.strand = this.layer(STRAND, band, BONDS.length, [['ab', 4], ['cd', 4], ['look', 4], ['tint', 4]]);
    this.spot = this.layer(SPOT(COLS, ROWS, SIDE), square, SPOTS.length + WEB.rings.length, [['place', 4], ['tint', 4], ['more', 4], ['since', 1]]);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(0.03, 0.09, 0.108, 1);
    void this.load();
  }

  private layer(source: { vert: string; frag: string }, corners: Float32Array<ArrayBuffer>, count: number, parts: [string, number][]): Layer {
    const { gl } = this, program = gl.createProgram();
    for (const [type, text] of [[gl.VERTEX_SHADER, source.vert], [gl.FRAGMENT_SHADER, source.frag]] as const) {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, text);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(`web shader: ${gl.getShaderInfoLog(s) ?? ''}`);
      gl.attachShader(program, s);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(`web shader: ${gl.getProgramInfoLog(program) ?? ''}`);
    const vao = gl.createVertexArray(), fixed = gl.createBuffer(), buffer = gl.createBuffer(), size = parts.reduce((n, [, k]) => n + k, 0), data = new Float32Array(count * size);
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, fixed);
    gl.bufferData(gl.ARRAY_BUFFER, corners, gl.STATIC_DRAW);
    const corner = gl.getAttribLocation(program, 'corner');
    gl.enableVertexAttribArray(corner);
    gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, data.byteLength, gl.DYNAMIC_DRAW);
    let from = 0;
    for (const [name, k] of parts) {
      const at = gl.getAttribLocation(program, name);
      if (at >= 0) {
        gl.enableVertexAttribArray(at);
        gl.vertexAttribPointer(at, k, gl.FLOAT, false, size * 4, from * 4);
        gl.vertexAttribDivisor(at, 1);
      }
      from += k;
    }
    gl.bindVertexArray(null);
    return { program, vao, buffer, data, size, corners: corners.length / 2, strip: true, at: Object.fromEntries(['view', 'px', 'time', 'icons', 'forms', 'least'].map((n) => [n, gl.getUniformLocation(program, n)])) };
  }

  private async load(): Promise<void> {
    const img = new Image();
    img.src = forms;
    const [sheet] = await Promise.all([atlas(), img.decode()]), { gl } = this;
    if (gl.isContextLost()) return;
    [sheet, img].forEach((source, i) => {
      gl.activeTexture(gl.TEXTURE0 + i);
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      if (i) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB8, gl.RGB, gl.UNSIGNED_BYTE, source);
      else gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, source);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    });
    this.ready = true;
  }

  /** Something has changed. Spots that became the line's own flash once, unless `quiet`. */
  set(look: Look, quiet = false): void {
    ALL.forEach((l, i) => {
      const s = WEB.spots.get(`${l}/`)!;
      this.ground.data.set([s.x, s.y, look.light(l), phase(s.x, s.y), ...rgb(eraOf(l))], i * 7);
    });
    // Along the way light runs from one strand to the next: how far from the start each begins, and which way round it lies.
    const on = new Map<Bond, [number, number]>(), far = new Map<string, number>();
    for (const [p, q] of look.way) {
      const e = BONDS.find((x) => (x.b.a === p && x.b.b === q) || (x.b.a === q && x.b.b === p));
      if (!e) continue;
      const from = far.get(p) ?? 0;
      on.set(e.b, e.b.a === p ? [from, 1] : [from + e.length, -1]);
      far.set(q, from + e.length);
    }
    // What is lit lies on top of what is not.
    const rank = (b: Bond) => (on.has(b) ? 9 : 0) + look.at.bonds.get(b)!;
    [...BONDS].sort((a, b) => rank(a.b) - rank(b.b)).forEach((e, i) => {
      this.strand.data.set([...e.b.curve, e.length, look.at.bonds.get(e.b)!, ...(on.get(e.b) ?? [0, 0]), ...e.hue, e.phase], i * 16);
    });
    WEB.rings.forEach((r, i) => {
      const hue = rgb(HUE[THEMES[r.theme]!.families[0]]);
      this.spot.data.set([r.x, r.y, r.r * 0.46, 5, ...hue, phase(r.x, r.y), 1, slotOf(STRANDS[THEMES[r.theme]!.families[0]]), 0, look.ring(r), -99], i * 13);
    });
    SPOTS.forEach(({ s, slot: n, hue, phase: ph }, i) => {
      const state = look.at.spots.get(s.key)!, before = this.was.get(s.key);
      if (state === Is.fresh && before !== Is.fresh && !quiet) this.since.set(s.key, this.now);
      this.was.set(s.key, state);
      this.spot.data.set([s.x, s.y, s.r, KIND[s.tier], ...hue, ph, state, n, look.marks(s), 0, this.since.get(s.key) ?? -99], (WEB.rings.length + i) * 13);
    });
    const { gl } = this;
    for (const l of [this.ground, this.strand, this.spot]) {
      gl.bindBuffer(gl.ARRAY_BUFFER, l.buffer);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, l.data);
    }
  }

  /** One picture. `width` and `height` in pixels of the page, `ratio` real pixels for each of them. */
  draw(lens: Lens, width: number, height: number, ratio: number, time: number): void {
    const { gl, canvas } = this, w = Math.max(1, Math.round(width * ratio)), h = Math.max(1, Math.round(height * ratio));
    this.now = time;
    if (canvas.width !== w || canvas.height !== h) Object.assign(canvas, { width: w, height: h });
    gl.viewport(0, 0, w, h);
    gl.clear(gl.COLOR_BUFFER_BIT);
    for (const l of [this.ground, this.strand, this.spot]) {
      if (l === this.spot && !this.ready) break;
      gl.useProgram(l.program);
      gl.uniform4f(l.at.view!, lens.x, lens.y, (2 * lens.zoom) / width, (-2 * lens.zoom) / height);
      gl.uniform1f(l.at.px!, 1 / (lens.zoom * ratio));
      gl.uniform1f(l.at.time!, time);
      if (l.at.least) gl.uniform1fv(l.at.least, [LEAST.letter, LEAST.gene, LEAST.class, LEAST.form, LEAST.end, 0].map((n) => n / lens.zoom));
      if (l.at.icons) gl.uniform1i(l.at.icons, 0);
      if (l.at.forms) gl.uniform1i(l.at.forms, 1);
      gl.bindVertexArray(l.vao);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, l.corners, l.data.length / l.size);
    }
  }
}
