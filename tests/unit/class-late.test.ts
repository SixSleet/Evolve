import { expect, it } from 'vitest';
import { playTo } from './playthrough';

it.each([
  ['scorpion', 'toGiants'],
  ['scorpion', 'toSweepers'],
  ['tetrapod', 'toAmphibians'],
  ['tetrapod', 'toRivers'],
  ['arachnid', 'toScorpions'],
  ['arachnid', 'toHarvestmen'],
] as const)('%s can be played through to %s', (lineage, transition) => {
  expect(playTo(lineage, transition).minutes).toBeGreaterThan(1);
}, 120_000);
