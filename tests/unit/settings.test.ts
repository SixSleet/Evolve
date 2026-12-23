import { describe, expect, it } from 'vitest';
import { Meter } from '../../src/game/meter';
import { DEFAULTS, PRESETS, qualityOf, restore } from '../../src/ui/settings';

describe('settings', () => {
  it('starts sharp: every pixel of the screen is drawn', () => {
    expect(restore(null).resolution).toBe(1);
    expect(restore('not json')).toEqual(DEFAULTS);
  });

  it('keeps what the player chose', () => {
    const s = { ...DEFAULTS, ...PRESETS.ultra, blur: 0, limit: 60, middle: false, size: 1.2 };
    expect(restore(JSON.stringify(s))).toEqual(s);
  });

  it('understands what older versions saved, and drops what it does not know', () => {
    expect(restore('{"quality":"low","volume":0.2,"free":true}')).toEqual({ ...DEFAULTS, ...PRESETS.low, volume: 0.2, free: true });
    expect(restore('{"quality":"auto","shadows":"many","magic":1}')).toEqual(DEFAULTS);
  });

  it('switches the lens blur off altogether at zero', () => {
    expect(qualityOf({ ...DEFAULTS, blur: 0 }).dofTaps).toBe(0);
    expect(qualityOf(DEFAULTS).dofTaps).toBeGreaterThan(16);
  });
});

describe('the frame meter', () => {
  const run = (m: Meter, seconds: number, ms: number) => {
    for (let t = 0; t < seconds; t += ms / 1000) m.frame(ms);
  };

  it('counts pictures per second', () => {
    const m = new Meter();
    run(m, 3, 1000 / 60);
    expect(m.rate).toBeCloseTo(60, 0);
  });

  it('calls a machine slow only when it stays slow, and not while a stage loads', () => {
    const m = new Meter();
    run(m, 5, 100);
    expect(m.slow).toBe(false);
    run(m, 30, 16);
    m.frame(900);
    expect(m.slow).toBe(false);
    run(m, 8, 100);
    expect(m.slow).toBe(true);
  });
});
