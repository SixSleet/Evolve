/**
 * Building a place takes about a second of work. While someone is playing it is done in pieces that
 * fit between two pictures. When everyone is waiting for it, the pieces are larger or there are none.
 */
export type Haste = 'gentle' | 'quick' | 'once';
/** Milliseconds of work at a time. */
const GENTLE = 5, QUICK = 12, MOST = 120;
let haste: Haste = 'gentle', since = 0, piece = GENTLE;

const idle: (go: () => void) => void = typeof requestIdleCallback === 'function' ? (go) => void requestIdleCallback(go, { timeout: 60 }) : (go) => void setTimeout(go, 8);

export function setHaste(h: Haste): void {
  haste = h;
  piece = h === 'quick' ? QUICK : GENTLE;
}

/** Ends the present piece of work if it has gone on for long enough. */
export function breathe(): Promise<void> | void {
  const now = performance.now();
  if (haste === 'once' || now - since < piece) return;
  return new Promise((go) => {
    const on = () => {
      since = performance.now();
      // Where pictures take long, pieces as short as this would take for ever.
      if (haste === 'quick') piece = Math.min(MOST, Math.max(QUICK, since - now));
      go();
    };
    if (haste === 'quick') setTimeout(on, 0);
    else idle(on);
  });
}
