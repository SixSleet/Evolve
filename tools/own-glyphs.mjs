// Drawings for living things nobody else has drawn as a pictogram: one colour, 512 x 512, like the rest of the set.
const n = (v) => Number(v.toFixed(1));
const at = (cx, cy, r, a) => `${n(cx + r * Math.cos(a))} ${n(cy + r * Math.sin(a))}`;
const disc = (cx, cy, r, r2 = r, turn = 0) => {
  const c = Math.cos(turn), s = Math.sin(turn);
  return `M${n(cx - r * c)} ${n(cy - r * s)}a${n(r)} ${n(r2)} ${n((turn * 180) / Math.PI)} 1 0 ${n(2 * r * c)} ${n(2 * r * s)}a${n(r)} ${n(r2)} ${n((turn * 180) / Math.PI)} 1 0 ${n(-2 * r * c)} ${n(-2 * r * s)}z`;
};
const path = (d, rule = '') => `<path fill="currentColor"${rule ? ` fill-rule="${rule}"` : ''} d="${d}"/>`;
const line = (d, w) => `<path fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`;
const range = (k, f) => Array.from({ length: k }, (_, i) => f(i)).join('');
/** A closed outline from half of it: points (y, half width) down the middle, mirrored. */
const body = (rows, cx = 256) => `M${rows.map(([y, w]) => `${n(cx + w)} ${y}`).join('L')}L${[...rows].reverse().map(([y, w]) => `${n(cx - w)} ${y}`).join('L')}z`;

export const OWN = {
  // Paramecium: a slipper with a fringe of oars, a groove for a mouth, and two nuclei.
  'own-ciliate': (() => {
    const edge = (a) => {
      const x = 196 * Math.cos(a), y = (92 + 26 * Math.cos(a)) * Math.sin(a), t = -0.62;
      return [256 + x * Math.cos(t) - y * Math.sin(t), 256 + x * Math.sin(t) + y * Math.cos(t)];
    };
    const ring = Array.from({ length: 72 }, (_, i) => edge((i / 72) * 2 * Math.PI));
    const hairs = ring.map(([x, y], i) => {
      const [u, v] = ring[(i + 3) % 72], d = Math.hypot(x - 256, y - 256), k = 1 + 32 / d;
      return i % 2 ? '' : `M${n(x)} ${n(y)}L${n(256 + (x - 256) * k + (u - x) * 0.4)} ${n(256 + (y - 256) * k + (v - y) * 0.4)}`;
    }).join('');
    return path(`M${ring.map((p) => p.map(n).join(' ')).join('L')}z${disc(300, 246, 54, 32, -0.6)}${disc(236, 290, 18)}${disc(158, 336, 20)}${disc(372, 160, 18)}`, 'evenodd') + line(hairs, 9);
  })(),
  // A pennate diatom: a glass box with ribs on either side of a slit.
  'own-diatom': (() => {
    const w = (x) => 92 * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(x) / 224, 2.6)), 0.7), pts = Array.from({ length: 41 }, (_, i) => -224 + i * 11.2);
    const rim = `M${pts.map((x) => `${n(256 + x)} ${n(256 - w(x))}`).join('L')}L${[...pts].reverse().map((x) => `${n(256 + x)} ${n(256 + w(x))}`).join('L')}z`;
    const ribs = range(15, (i) => {
      const x = -182 + i * 26, k = w(x) - 16;
      return k > 22 ? `M${256 + x} ${n(256 - 20)}V${n(256 - k)}M${256 + x} ${n(256 + 20)}V${n(256 + k)}` : '';
    });
    return `<g transform="rotate(-38 256 256)">${line(rim, 17)}${line(ribs, 11)}${line('M66 256H222M290 256H446', 10)}${path(disc(256, 256, 17))}</g>`;
  })(),
  // Volvox: a hollow ball of small swimmers with daughters inside.
  'own-volvox': line(disc(256, 256, 206), 9) + path(range(30, (i) => disc(...at(256, 256, 206, (i / 30) * 2 * Math.PI).split(' ').map(Number), 12)) + range(16, (i) => disc(...at(256, 256, 158, (i / 16) * 2 * Math.PI + 0.1).split(' ').map(Number), 7))
    + disc(196, 214, 50) + disc(318, 232, 42) + disc(248, 336, 46)),
  // The smallest of all, in the middle of dividing, and many of them.
  'own-drifters': path([[178, 176, 62, 0.5], [352, 150, 46, -0.4], [330, 322, 70, 0.9], [146, 362, 48, -0.8]].map(([x, y, r, a]) => disc(x - Math.cos(a) * r * 0.62, y - Math.sin(a) * r * 0.62, r * 0.72) + disc(x + Math.cos(a) * r * 0.62, y + Math.sin(a) * r * 0.62, r * 0.72)).join(''))
    + path([[258, 74, 17], [432, 238, 20], [70, 262, 18], [236, 438, 19], [430, 420, 15], [252, 252, 14], [90, 96, 14]].map(([x, y, r]) => disc(x, y, r)).join('')),
  // A lichen: lobes that grow outward from the middle, with cups on them.
  'own-lichen': path(range(11, (i) => {
    const a = (i / 11) * 2 * Math.PI + 0.2, r = 196 + (i % 3) * 14;
    return `M${at(256, 256, 40, a - 0.7)}L${at(256, 256, r * 0.72, a - 0.2)}Q${at(256, 256, r * 1.04, a - 0.34)} ${at(256, 256, r, a - 0.1)}Q${at(256, 256, r * 0.8, a)} ${at(256, 256, r, a + 0.1)}Q${at(256, 256, r * 1.04, a + 0.34)} ${at(256, 256, r * 0.72, a + 0.2)}L${at(256, 256, 40, a + 0.7)}z`;
  }) + disc(256, 256, 58)) + `<g fill="none" stroke="#000" stroke-width="13">${[[256, 256, 27], [330, 196, 19], [176, 214, 19], [226, 346, 19], [330, 316, 16]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`,
  // A sea squirt: a bag on a rock with one opening in and one out.
  'own-squirt': path('M150 470c-34-74-40-150-14-218 14-36 22-70 16-104l-16-66 34-12 16 26 26-34 24 38 32-14-4 66c22 22 44 32 70 34l20-34 24 24 34-16 2 40 34 14-26 26c-24 26-32 52-28 86 6 52-2 98-28 144z'
    + 'M196 180c-6 60-34 92-30 156 2 36 10 66 24 92h22c-20-46-24-88-16-132 8-42 22-74 22-112zM300 268c-28 22-44 54-44 92 0 26 4 48 12 68h22c-10-52 0-100 38-140z', 'evenodd') + path('M70 470h372l-26 30H96z'),
  // The largest sea scorpions: claws in front, paddles at the side, a tapering body.
  'own-giant': path(body([[118, 34], [128, 58], [160, 70], [196, 68], [206, 74], [230, 78], [262, 74], [294, 66], [326, 56], [356, 46], [384, 37], [410, 30], [432, 25], [444, 40], [470, 44], [496, 16]]))
    + line('M222 126C176 100 150 78 142 46M290 126c46-26 72-48 80-80M198 190c-40-2-66 12-86 34M314 190c40-2 66 12 86 34M192 166c-36-16-62-14-88-2M320 166c36-16 62-14 88-2', 15)
    + path('M146 54c-34-4-54-24-52-52 12 14 26 20 40 20-4-10-2-18 6-26 24 14 30 38 22 58zM366 54c34-4 54-24 52-52-12 14-26 20-40 20 4-10 2-18-6-26-24 14-30 38-22 58zM118 212c-42 4-74 34-80 78 34 8 74-12 98-52zM394 212c42 4 74 34 80 78-34 8-74-12-98-52z'),
  // Hibbertopterus: a wide plough of a head and a heavy body.
  'own-sweeper': path(body([[84, 60], [92, 108], [116, 146], [152, 164], [196, 168], [206, 132], [236, 128], [240, 120], [270, 116], [274, 108], [304, 102], [308, 94], [338, 86], [342, 78], [372, 68], [376, 58], [404, 48], [432, 34], [488, 6]]) + disc(214, 150, 15) + disc(298, 150, 15), 'evenodd')
    + line('M112 170c-34 8-54 26-64 54M400 170c34 8 54 26 64 54M126 206c-32 18-48 40-52 70M386 206c32 18 48 40 52 70M150 92c-16-20-34-32-58-36M362 92c16-20 34-32 58-36M136 240c-24 24-34 48-32 78M376 240c24 24 34 48 32 78', 14),
};
