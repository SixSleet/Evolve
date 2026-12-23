import { describe, expect, it } from 'vitest';
import { cross, newRun, readyRoads } from '../../src/sim/run';
import { nextSteps } from '../../src/sim/web/rules';
import { grow } from './grow';
import { TREES, type LineageId } from '../../src/sim/trees';
import { HUE, lineAt, plan, stops } from '../../src/ui/line';
import { FAMILY_IDS } from '../../src/sim/heritage';

const when = (list: ReturnType<typeof stops>, l: LineageId) => list.find((s) => s.lineage === l)!.when;

describe('the DNA line', () => {
  it('shows all twelve stages from the start, all of them ahead', () => {
    const list = stops(newRun(1), null);
    expect(list).toHaveLength(12);
    expect(when(list, 'luca')).toBe('now');
    expect(list.filter((s) => s.when === 'lost')).toEqual([]);
  });
  it('marks what lies behind, what lies ahead, and what is out of reach', () => {
    const run = newRun(1);
    run.genome = ['etherLipids', 'skeleton', 'granules', 'pili'];
    expect(when(stops(run, null), 'cyano')).toBe('lost');
    cross(run, readyRoads(run)[0]!);
    const list = stops(run, null);
    expect(when(list, 'luca')).toBe('past');
    expect(when(list, 'archaeon')).toBe('now');
    expect(when(list, 'alga')).toBe('lost');
    expect(when(list, 'protist')).toBe('next');
    expect(['next', 'maybe']).toContain(when(list, 'chordate'));
    expect([when(list, 'chordate'), when(list, 'arthropod')].sort()).toEqual(['maybe', 'next']);
    expect(list.find((s) => s.lineage === 'luca')!.genes).toHaveLength(4);
    expect(list.find((s) => s.lineage === 'archaeon')!.born).toHaveLength(2);
  });
  it('stirs where one more gene changes something', () => {
    const run = newRun(1);
    run.genome = ['chemo', 'hyd2'];
    expect(stops(run, 'pili').filter((s) => s.stirs).length).toBeGreaterThan(2);
    expect(stops(run, null).filter((s) => s.stirs)).toEqual([]);
  });
  it('opens any stage: as it was, as it is, or as it would begin', () => {
    const run = newRun(1);
    run.genome = ['etherLipids', 'skeleton', 'granules', 'pili'];
    cross(run, readyRoads(run)[0]!);
    grow(run, nextSteps(run)[0]!);
    expect(lineAt(run, 'luca')).toMatchObject({ lineage: 'luca', genome: ['etherLipids', 'skeleton', 'granules', 'pili'] });
    expect(lineAt(run, 'archaeon')).toBe(run);
    const fish = lineAt(run, 'fish');
    expect(fish.genome).toHaveLength(2);
    expect(fish.born).toBe(2);
    expect(fish.path).toHaveLength(2);
  });
  it('fits its strip at any size, and no two stages overlap', () => {
    for (const [w, h] of [[560, 174], [1024, 230], [1500, 262]] as const) {
      const q = plan(w, h), all = Object.values(q.at);
      expect(Object.keys(q.at)).toHaveLength(Object.keys(TREES).length);
      for (const a of all) {
        expect(a.x0).toBeGreaterThanOrEqual(0);
        expect(a.x1).toBeLessThan(w);
        expect(a.y + q.amp).toBeLessThan((a.row + 1) * q.pitch);
        for (const b of all) if (a !== b && a.row === b.row) expect(a.x1 <= b.x0 + 1 || b.x1 <= a.x0 + 1 || Math.abs(a.x0 - b.x0) > q.cell * 0.9).toBe(true);
      }
    }
  });
  it('gives every family a colour of its own', () => {
    expect(new Set(FAMILY_IDS.map((f) => HUE[f])).size).toBe(FAMILY_IDS.length);
  });
});
