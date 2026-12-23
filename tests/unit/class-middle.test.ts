import { expect, it } from 'vitest';
import { playTo } from './playthrough';

it.each([
  ['protist', 'toCiliates'],
  ['protist', 'toDiatoms'],
  ['alga', 'toVolvox'],
  ['alga', 'toLichens'],
] as const)('%s can be played through to %s', (lineage, transition) => {
  expect(playTo(lineage, transition).minutes).toBeGreaterThan(1);
}, 120_000);
