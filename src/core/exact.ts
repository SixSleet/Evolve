/**
 * Angles, waves and powers that come out the same to the last bit in every browser. The standard leaves the last digits
 * of `Math.sin` and its kind open, but not those of + − × ÷ and square roots, so these are built from nothing else.
 * When several people share a world, each computer works it out for itself, and all of them have to agree.
 */
const HALF_PI = Math.PI / 2;

/** 1/2, 1/6, 1/24 and so on. */
const F = Array.from({ length: 19 }, () => 1);
for (let n = 1; n < F.length; n++) F[n] = F[n - 1]! / n;

/** Both for small angles, up to an eighth of a turn. */
function sine(r: number): number {
  const z = r * r;
  let s = 0;
  for (let n = 17; n > 1; n -= 2) s = z * ((n % 4 === 1 ? F[n]! : -F[n]!) + s);
  return r + r * s;
}
function cosine(r: number): number {
  const z = r * r;
  let s = 0;
  for (let n = 18; n > 0; n -= 2) s = z * ((n % 4 === 0 ? F[n]! : -F[n]!) + s);
  return 1 + s;
}
/** `quarter`: how many quarter turns ahead of the sine. */
function wave(x: number, quarter: number): number {
  const k = Math.round(x / HALF_PI), r = x - k * HALF_PI, q = (((k + quarter) % 4) + 4) % 4, v = q % 2 ? cosine(r) : sine(r);
  return q < 2 ? v : -v;
}
export const sin = (x: number): number => wave(x, 0);
export const cos = (x: number): number => wave(x, 1);

function atan(x: number): number {
  // Half the angle, twice: what is left is so small that a few terms are enough.
  const a = x / (1 + Math.sqrt(1 + x * x)), b = a / (1 + Math.sqrt(1 + a * a)), z = b * b;
  let s = 0;
  for (let n = 23; n > 0; n -= 2) s = (n % 4 === 1 ? 1 : -1) / n + z * s;
  return 4 * b * s;
}
export function atan2(y: number, x: number): number {
  if (x === 0 && y === 0) return 0;
  // Divided by the larger of the two.
  if (Math.abs(y) > Math.abs(x)) return (y > 0 ? HALF_PI : -HALF_PI) - atan(x / y);
  return atan(y / x) + (x > 0 ? 0 : y < 0 ? -Math.PI : Math.PI);
}
export const hypot = (x: number, y: number): number => Math.sqrt(x * x + y * y);

const LN2 = 0.6931471805599453;
export function log(x: number): number {
  let e = 0, m = x;
  while (m > 1.4142135623730951) [m, e] = [m / 2, e + 1];
  while (m < 0.7071067811865476) [m, e] = [m * 2, e - 1];
  const s = (m - 1) / (m + 1), z = s * s;
  let t = 0;
  for (let n = 21; n > 0; n -= 2) t = 1 / n + z * t;
  return e * LN2 + 2 * s * t;
}
function exp(x: number): number {
  const k = Math.round(x / LN2), r = x - k * LN2;
  let s = 0;
  for (let n = 15; n >= 0; n--) s = F[n]! + r * s;
  for (let i = Math.abs(k); i > 0; i--) s = k > 0 ? s * 2 : s / 2;
  return s;
}
/** `x` to the power of `y`, for `x` of 0 and more. */
export function pow(x: number, y: number): number {
  if (y === 0 || x === 1) return 1;
  if (x <= 0) return 0;
  if (y === 0.5) return Math.sqrt(x);
  if (y > 0 && y < 10 && Number.isInteger(y)) {
    let v = x;
    for (let i = 1; i < y; i++) v *= x;
    return v;
  }
  return exp(y * log(x));
}
