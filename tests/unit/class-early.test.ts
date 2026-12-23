import { expect, it } from 'vitest';
import { playTo } from './playthrough';

it.each([
  ['luca', 'toVents'],
  ['archaeon', 'toMud'],
  ['archaeon', 'toSalt'],
  ['cyano', 'toDrifters'],
  ['cyano', 'toMats'],
] as const)('%s can be played through to %s', (lineage, transition) => {
  expect(playTo(lineage, transition).minutes).toBeGreaterThan(1);
}, 120_000);
