import { expect, it } from 'vitest';
import { playTo } from './playthrough';

it.each([
  ['luca', 'toArchaeon'],
  ['luca', 'toCyano'],
  ['archaeon', 'toProtist'],
  ['cyano', 'toAlga'],
] as const)('%s can be played through to %s', (lineage, transition) => {
  expect(playTo(lineage, transition).minutes).toBeGreaterThan(1);
}, 120_000);
