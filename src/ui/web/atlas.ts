/** Every drawing of the web on one sheet for the graphics card, large enough to stay sharp when somebody looks closely. */
import { ENDS, GLYPH_SHEET, GLYPHS, STRANDS } from '../glyphs';

const NAMES = [...new Set([...Object.values(GLYPHS).flatMap((g) => Object.values(g)), ...Object.values(STRANDS), ...Object.values(ENDS)])], BASES = ['A', 'C', 'G', 'T'];
export const SIDE = 192, COLS = 16, ROWS = Math.ceil((NAMES.length + BASES.length) / COLS);
const at = new Map([...NAMES, ...BASES].map((n, i) => [n, i]));
export const slotOf = (name: string): number => at.get(name) ?? -1;

let sheet: Promise<HTMLCanvasElement> | null = null;
/** White drawings on black. Made once, best before anybody waits for it. */
export const atlas = (): Promise<HTMLCanvasElement> => (sheet ??= draw());

async function draw(): Promise<HTMLCanvasElement> {
  const source = new DOMParser().parseFromString(await (await fetch(GLYPH_SHEET)).text(), 'image/svg+xml');
  const inside = new Map(Array.from(source.querySelectorAll('symbol')).map((s) => [s.id, s.innerHTML.replaceAll(' xmlns="http://www.w3.org/2000/svg"', '')])), gap = 6, W = COLS * SIDE, H = ROWS * SIDE;
  const cells = NAMES.map((name, i) => {
    const [id, turn] = name.split('@') as [string, string?], x = (i % COLS) * SIDE + gap, y = Math.floor(i / COLS) * SIDE + gap, side = SIDE - 2 * gap;
    return `<svg x="${x}" y="${y}" width="${side}" height="${side}" viewBox="0 0 512 512"><g${turn ? ` transform="rotate(${turn} 256 256)"` : ''}>${inside.get(id) ?? ''}</g></svg>`;
  });
  const url = URL.createObjectURL(new Blob([`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" color="#fff">${cells.join('')}</svg>`], { type: 'image/svg+xml' }));
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const canvas = document.createElement('canvas'), c = canvas.getContext('2d')!;
    canvas.width = W;
    canvas.height = H;
    c.fillStyle = '#000';
    c.fillRect(0, 0, W, H);
    c.drawImage(img, 0, 0);
    c.fillStyle = '#fff';
    c.textAlign = 'center';
    c.textBaseline = 'alphabetic';
    c.font = `700 ${SIDE * 0.86}px "Archivo Variable", sans-serif`;
    BASES.forEach((b) => {
      const i = slotOf(b);
      c.fillText(b, ((i % COLS) + 0.5) * SIDE, (Math.floor(i / COLS) + 0.8) * SIDE);
    });
    return canvas;
  } finally {
    URL.revokeObjectURL(url);
  }
}
