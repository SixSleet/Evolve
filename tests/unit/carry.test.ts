import { describe, expect, it } from 'vitest';
import { opened, packed, unpack } from '../../src/game/carry';
import { load, newRun, save } from '../../src/sim/run';

const shelf = () => {
  const m = new Map<string, string>();
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k), m };
};

describe('a line in a file', () => {
  it('comes out of the file as it went in', () => {
    const here = shelf(), there = shelf(), run = { ...newRun(7), points: 12 };
    save(run, here);
    here.setItem('evolve.found.v1', '["coelacanth"]');
    here.setItem('evolve.settings.v1', '{"volume":0.2}');
    there.setItem('evolve.realm.v1', '{"of":"another line"}');
    const p = opened(packed(here)!)!;
    expect(p.run?.points).toBe(12);
    unpack(p, there);
    expect(load(there)).toEqual(load(here));
    expect(there.getItem('evolve.found.v1')).toBe('["coelacanth"]');
    // The habitat of the line that was there before does not belong to this one, and settings stay with the computer.
    expect(there.getItem('evolve.realm.v1')).toBeNull();
    expect(there.getItem('evolve.settings.v1')).toBeNull();
  });
  it('says so when there is nothing to save', () => {
    expect(packed(shelf())).toBeNull();
  });
  it('takes no file that holds something else', () => {
    for (const text of ['', 'hello', '{}', '[]', 'null', '{"evolve":1}', '{"evolve":1,"saved":{}}', '{"evolve":1,"saved":{"other":"1"}}', '{"evolve":1,"saved":{"evolve.run.v1":"{}"}}', '{"evolve":1,"saved":{"evolve.run.v1":"{"}}', '{"evolve":2,"saved":{"evolve.found.v1":"[]"}}'])
      expect(opened(text), text).toBeNull();
  });
});
