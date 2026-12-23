import { expect, it } from 'vitest';
import { playTo } from './playthrough';

it.each([
  ['chordate', 'toFish'],
  ['arthropod', 'toScorpion'],
  ['fish', 'toTetrapod'],
] as const)('%s can be played through to %s', (lineage, transition) => {
  expect(playTo(lineage, transition).minutes).toBeGreaterThan(1);
}, 120_000);
