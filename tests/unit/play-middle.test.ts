import { expect, it } from 'vitest';
import { playTo } from './playthrough';

it.each([
  ['protist', 'toAnimal'],
  ['alga', 'toPlants'],
  ['animal', 'toChordate'],
  ['animal', 'toArthropod'],
  ['animal', 'toJellies'],
] as const)('%s can be played through to %s', (lineage, transition) => {
  expect(playTo(lineage, transition).minutes).toBeGreaterThan(1);
}, 120_000);
