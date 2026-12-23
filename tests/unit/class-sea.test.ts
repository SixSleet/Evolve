import { expect, it } from 'vitest';
import { playTo } from './playthrough';

it.each([
  ['chordate', 'toSquirts'],
  ['chordate', 'toLampreys'],
  ['arthropod', 'toInsects'],
  ['arthropod', 'toTrilobites'],
] as const)('%s can be played through to %s', (lineage, transition) => {
  expect(playTo(lineage, transition).minutes).toBeGreaterThan(1);
}, 120_000);
