/** The portraits of the body plans lie four in a row on one sheet, each this many pixels wide. */
export const FORM = 512;

/** Everything in the web is drawn by formula, so it is as sharp from close up as from far away. `px` is the size of a pixel in the web. */
const HEAD = `#version 300 es
precision highp float;
uniform vec4 view;
uniform float px, time;
const float TAU = 6.2831853;
`;
/** DNA, lit from the top left: two strands around each other, with a coloured pair of letters on every step between them. */
const DNA = `
const vec3 PAPER = vec3(.93, .953, .941), SUN = vec3(-.458, -.595, .66);
const vec3 BASE[4] = vec3[4](vec3(.561, .780, .635), vec3(.553, .706, .867), vec3(.890, .788, .514), vec3(.867, .616, .573));
float hash(float x) { return fract(sin(x * 91.345) * 47453.5453); }
vec4 over(vec4 a, vec4 b) { return a + b * (1. - a.a); }
/** A round thing seen from the side: \`k\` is how far off its middle. */
vec3 rounded(float k, vec2 n, vec3 col, float z) {
  k = clamp(k, -1., 1.);
  vec3 N = vec3(n * k, sqrt(1. - k * k));
  return (col * (.34 + .8 * max(0., dot(N, SUN))) + .22 * pow(max(0., dot(N, normalize(SUN + vec3(0., 0., 1.)))), 22.)) * (.68 + .32 * z);
}
/** s: along the strand, v: across it, n: which way across is, P: length of a turn, A: half its width, R: thickness, lit: 0 asleep to 1 in use. */
vec4 dna(float s, float v, vec2 n, float P, float A, float R, float lit, float seed) {
  float aa = px * .6, w = TAU / P, t = s * w + seed, G = 2.35;
  float y1 = A * sin(t), y2 = A * sin(t + G), z1 = cos(t), z2 = cos(t + G);
  float d1 = (v - y1) / sqrt(1. + pow(A * w * z1, 2.)), d2 = (v - y2) / sqrt(1. + pow(A * w * z2, 2.));
  vec3 rail = mix(vec3(.27, .44, .465), PAPER, lit);
  vec4 a = vec4(rounded(d1 / R, n, rail, z1), 1.) * (1. - smoothstep(R - aa, R + aa, abs(d1)));
  vec4 b = vec4(rounded(d2 / R, n, rail, z2), 1.) * (1. - smoothstep(R - aa, R + aa, abs(d2)));
  float S = P / 7., i = floor(s / S), m = (i + .5) * S, u = m * w + seed, ya = A * sin(u), yb = A * sin(u + G), lo = min(ya, yb), hi = max(ya, yb), W = R * .72;
  int k = int(floor(hash(i + seed * 17.) * 4.));
  vec3 pair = abs(v - ya) < abs(v - yb) ? BASE[k] : BASE[3 - k];
  float across = clamp((v - ya) / (yb - ya + .0001), 0., 1.);
  vec3 step_ = rounded((s - m) / W, vec2(n.y, -n.x), mix(pair * .46 + vec3(.02, .05, .06), pair * 1.08, lit), mix(cos(u), cos(u + G), across));
  vec4 r = vec4(step_, 1.) * (1. - smoothstep(W - aa, W + aa, abs(s - m))) * smoothstep(lo - aa, lo + aa, v) * smoothstep(hi + aa, hi - aa, v);
  return z1 > z2 ? over(a, over(r, b)) : over(b, over(r, a));
}
`;

/** The water around a body plan, in the colour of its time, with rings like those in a stromatolite or the ear stone of a fish. */
export const GROUND = {
  vert: `${HEAD}
in vec2 corner; in vec4 place; in vec3 tint;
out vec2 p; flat out vec4 look; flat out vec3 hue;
void main() {
  p = corner * 640.;
  look = place; hue = tint;
  gl_Position = vec4((place.xy + p - view.xy) * view.zw, 0., 1.);
}`,
  frag: `${HEAD}
in vec2 p; flat in vec4 look; flat in vec3 hue;
out vec4 o;
float h2(vec2 q) { return fract(sin(dot(q, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 q) {
  vec2 i = floor(q), f = fract(q);
  f = f * f * (3. - 2. * f);
  return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y);
}
float ring(float g, float S, float w) {
  float q = abs(fract(g / S) - .5) * S;
  return (1. - smoothstep(w, w + px * 1.5, q)) * smoothstep(S * .32, S * .12, px);
}
void main() {
  float d = length(p), w = (noise(p * .0052 + look.w * 9.) - .5) * 120. + (noise(p * .019 + look.w * 5.) - .5) * 22., g = d + w;
  float m = smoothstep(620., 90., g), deep = noise(p * .011 - look.w * 3.);
  float rings = ring(g, 58., .9) * .55 + ring(g + 9., 58., .4) * .4 + ring(g, 14.5, .28) * .3 * smoothstep(.35, .7, deep);
  o = vec4(hue * look.z * (m * (.12 + .10 * deep) + rings * .26 * smoothstep(600., 330., g)), 0.);
}`,
};

export const STRAND = {
  vert: `${HEAD}
in vec2 corner; in vec4 ab, cd, look; in vec4 tint;
out float along, across; flat out vec4 l; flat out vec4 hue; out vec2 side;
void main() {
  float t = corner.x, u = 1. - t, w = max(15., 5. * px);
  vec2 p = u * u * u * ab.xy + 3. * u * u * t * ab.zw + 3. * u * t * t * cd.xy + t * t * t * cd.zw;
  vec2 d = normalize(u * u * (ab.zw - ab.xy) + 2. * u * t * (cd.xy - ab.zw) + t * t * (cd.zw - cd.xy));
  side = vec2(-d.y, d.x);
  along = t * look.x; across = corner.y * w;
  l = look; hue = tint;
  gl_Position = vec4((p + side * across - view.xy) * view.zw, 0., 1.);
}`,
  // look: length, state (0 closed, 1 not yet, 2 within reach, 3 yours), where the route begins to count, its direction (0: no route)
  frag: `${HEAD}${DNA}
in float along, across; flat in vec4 l; flat in vec4 hue; in vec2 side;
out vec4 o;
void main() {
  float own = step(2.5, l.y), near = step(1.5, l.y) * (1. - own), shut = 1. - step(.5, l.y), lit = own + near * .3, a = abs(across);
  float thick = max(1.8, .85 * px);
  vec4 far = vec4(mix(mix(vec3(.31, .49, .51), vec3(.50, .70, .70), near), mix(PAPER, hue.rgb, .35), own), 1.) * (1. - smoothstep(thick - px * .5, thick + px * .5, a));
  o = far;
  float close = smoothstep(2.7, 1.5, px);
  if (close > 0.) o = mix(far, dna(along, across, side, 36., 4.7, 1.5, lit, hue.a * 6.), close);
  o *= 1. - .62 * shut;
  // Light travels along the way to the goal.
  if (l.w != 0.) {
    float f = fract((l.z + along * l.w) / 84. - time * .85), dash = smoothstep(0., .5, f) * smoothstep(1., .86, f);
    float core = 1. - smoothstep(max(1.9, px) , max(3.1, 2.2 * px), a);
    o = mix(o, vec4(.72, .96, .80, 1.), core * (.25 + .75 * dash) * .8);
    o.rgb += vec3(.42, .86, .60) * exp(-a / max(3.4, 1.6 * px)) * (.10 + .55 * dash);
  }
  o.rgb += own * hue.rgb * exp(-a / max(4.2, 1.4 * px)) * .42;
  o *= smoothstep(max(15., 5. * px), max(11., 3.6 * px), a);
}`,
};

export const SPOT = (cols: number, rows: number, side: number) => ({
  vert: `${HEAD}
in vec2 corner; in vec4 place, tint, more; in float since;
uniform float least[6];
out vec2 p; flat out vec4 a; flat out vec4 b; flat out vec4 c;
void main() {
  float r = max(place.z, least[int(place.w + .5)]);
  p = corner * (r * 1.5 + 16. + 3. * px + (time - since < 1. ? 46. : 0.));
  a = vec4(r, place.w, more.xy); b = tint; c = vec4(more.zw, place.z, since);
  gl_Position = vec4((place.xy + p - view.xy) * view.zw, 0., 1.);
}`,
  // a: radius, kind (0 letter, 1 gene, 2 class, 3 body plan, 4 living end, 5 heart of a ring), state, drawing
  // state: 0 closed, 1 not yet, 2 within reach, 3 yours, 4 born with it, 5 taken just now, 6 would come with you
  // c: flags (1 selected, 2 under the mouse, 4 searched for, 8 dimmed), share of the ring
  frag: `${HEAD}${DNA}
in vec2 p; flat in vec4 a; flat in vec4 b; flat in vec4 c;
uniform sampler2D icons, forms;
out vec4 o;
const vec3 INK = vec3(.030, .098, .118), MINT = vec3(.604, .863, .682);
float icon(vec2 q, float slot, float half_) {
  vec2 u = q / half_ * .5 + .5;
  float lod = log2(max(1., px * ${(side * 0.96).toFixed(1)} / (2. * half_)));
  vec2 cell = vec2(mod(slot, ${cols}.), floor(slot / ${cols}.));
  float m = textureLod(icons, (cell + clamp(u, .02, .98)) / vec2(${cols}., ${rows}.), lod).r;
  return m * step(0., u.x) * step(u.x, 1.) * step(0., u.y) * step(u.y, 1.);
}
bool flag(float n) { return mod(floor(c.x / n), 2.) > .5; }
void put(vec3 col, float m) { o = vec4(col, 1.) * m + o * (1. - m); }
void main() {
  float r = a.x, kind = a.y, st = a.z, L = length(p), d = L - r, aa = px * .75, ph = b.a;
  vec3 hue = b.rgb;
  vec2 n = p / max(L, .001);
  float own = step(2.5, st) * step(st, 5.5), near = step(1.5, st) * step(st, 2.5), shut = 1. - step(.5, st), gift = step(5.5, st), fresh = step(4.5, st) * step(st, 5.5);
  float beat = .5 + .5 * sin(time * 2.6 + ph * TAU);
  o = vec4(0.);
  if (kind > 4.5) {
    // The heart of a ring: what its genes are about. It wakes up when the ring is complete.
    float full = step(.99, c.y), m = icon(p, a.w, r) ;
    float g = exp(-L * L / (r * r * 1.1));
    o = vec4(mix(vec3(.30, .47, .50), hue, .25 + .75 * full), 1.) * m * mix(.34 + .4 * c.y, .95, full);
    o.rgb += hue * g * (full * (.26 + .08 * beat) + c.y * .08);
    return;
  }
  // A little dark water around everything, so that strands stop short of it.
  o = vec4(INK * .5, 1.) * smoothstep(6., -2., d) * (kind < .5 ? .5 : .8);
  float glow = own * .5 + near * (.16 + .30 * beat) + gift * (.18 + .18 * beat);
  if (flag(4.)) glow += .9;
  o.rgb += hue * glow * exp(-max(d, 0.) / (5. + r * .22)) * step(-2., d);
  float inside = 1. - smoothstep(-aa, aa, d);

  if (kind < .5) {
    // One letter: a small bead.
    float k = L / r;
    vec3 N = vec3(n * k, sqrt(max(0., 1. - k * k)));
    float light = .5 + .62 * max(0., dot(N, SUN));
    vec3 plate = mix(mix(vec3(.105, .215, .24), hue * .36 + vec3(.03, .06, .07), .65), hue, own);
    put(plate * light, inside);
    float rim = 1. - smoothstep(.95 - aa, .95 + aa, abs(d + 1.15));
    put(mix(mix(hue * .62 + vec3(.04, .08, .09), hue, near), PAPER, own), rim * (.75 + .25 * max(near, own)));
    float m = icon(p, a.w, r * .82) * smoothstep(1.8, 1.25, px);
    put(mix(mix(hue * .55 + vec3(.08), PAPER, near), INK, own), m);
  } else if (kind < 2.5 || kind > 3.5) {
    float big = step(1.5, kind) * step(kind, 2.5), last = step(3.5, kind), in_ = big * 7.5 + last * 3.;
    float e = d + in_;
    // The plate: dark glass, or the colour of the family when it is yours.
    float body = 1. - smoothstep(-aa, aa, e), shade = clamp(-e / r, 0., 1.);
    vec3 dark = mix(vec3(.052, .150, .172), vec3(.085, .205, .232), .5 - .5 * p.y / r) + hue * near * .10;
    vec3 bright = hue * mix(.80, 1.10, .5 - .5 * dot(p, vec2(.5, .8)) / r);
    vec3 plate = mix(dark, bright, own) * mix(.78, 1., smoothstep(0., .22, shade));
    put(plate, body);
    float m = icon(p, a.w, r * (big > .5 ? .60 : .70));
    vec3 lines = mix(mix(mix(vec3(.42, .59, .60), hue * .8, .28), mix(hue, PAPER, .72), max(near, gift)), INK, own);
    put(mix(lines, vec3(.20, .31, .33), shut), m * body);
    // The rim is round like a wire and catches the light.
    float w = 1.25 + .35 * max(near, own), ring = 1. - smoothstep(w - aa, w + aa, abs(e + w)), k = (e + w) / w;
    vec3 wire = mix(mix(hue * .60 + vec3(.05, .09, .10), hue, max(near, gift)), mix(PAPER, hue, .25), own);
    put(rounded(k, n, mix(wire, vec3(.17, .28, .30), shut), 1.) * 1.15, ring);
    if (big > .5) {
      // It decides what you become: a whole ring of DNA around it.
      float turns = floor(TAU * r / 25. + .5), P = TAU * r / turns;
      vec4 h = dna(atan(p.y, p.x) * r + time * (own + near) * 5., d + 1.2, n, P, 3.6, 1.2, max(own, near * .45), ph);
      o = over(h * (1. - .55 * shut), o);
    }
    if (last > .5) put(mix(vec3(.24, .42, .42), MINT, max(own, near)) , (1. - smoothstep(.8 - aa, .8 + aa, abs(d - 2.))) * (1. - .6 * shut));
  } else {
    // A body plan, seen through the eyepiece.
    float e = d + 9., body = 1. - smoothstep(-aa, aa, e), R = r - 9.;
    vec2 cell = vec2(mod(a.w, 4.), floor(a.w / 4.)), u = (cell + clamp(p / R * .5 + .5, .004, .996)) / vec2(4., 3.);
    vec3 pic = textureLod(forms, u, log2(max(1., px * ${FORM}. / (2. * R)))).rgb;
    float lum = dot(pic, vec3(.3, .6, .1));
    pic = mix(pic, mix(vec3(lum) * vec3(.66, .88, .92), pic, .6) * .80, 1. - max(own, near)) * mix(1., .42, shut);
    pic *= mix(.42, 1.06, smoothstep(0., .34, -e / R));
    pic += .16 * smoothstep(.62, .98, dot(normalize(vec3(p / R, .8)), normalize(vec3(-.5, -.7, .75)))) * vec3(.8, .95, 1.);
    put(pic, body);
    float ring = 1. - smoothstep(1.7 - aa, 1.7 + aa, abs(e - .5));
    put(rounded((e - .5) / 1.7, n, mix(hue * .5 + vec3(.08, .13, .14), mix(hue, PAPER, .35), max(own, near)), 1.) * mix(1.15, .6, shut), ring);
    float turns = floor(TAU * (r - 1.5) / 30. + .5), P = TAU * (r - 1.5) / turns;
    vec4 h = dna(atan(p.y, p.x) * (r - 1.5) + time * own * 6., d + 1.5, n, P, 4.4, 1.5, max(own, near * .5), ph);
    o = over(h * (1. - .6 * shut), o);
  }

  // Born with it, and what would be born with it: a broken ring. Just taken: one that turns.
  if (kind < 3.5 && (st > 3.5)) {
    float q = atan(p.y, p.x) / TAU * (kind < .5 ? 6. : 14.) + time * fresh * .8, dash = smoothstep(.12, .18, abs(fract(q) - .5) * .74);
    put(mix(hue, PAPER, .55), (1. - smoothstep(.75 - aa, .75 + aa, abs(d - (kind < .5 ? 3.2 : 4.6)))) * dash);
  }
  if (flag(1.) || flag(2.)) put(PAPER, (1. - smoothstep(1.2 - aa, 1.2 + aa, abs(d - (kind < .5 ? 5. : 7.5)))) * (flag(1.) ? 1. : .55));
  // Taken: a ring of light runs outwards.
  float age = time - c.w;
  if (age < 1.) o.rgb += mix(hue, PAPER, .4) * exp(-pow((d - age * 44.) / (2.5 + age * 5.), 2.)) * (1. - age) * (1. - age) * 1.3 * step(0., d);
  if (flag(8.)) o *= .22;
}`,
});
