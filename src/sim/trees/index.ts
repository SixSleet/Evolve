import type { Tree } from '../genome';
import { ARTHROPOD, CHORDATE } from './cambrian';
import { ARACHNID, TETRAPOD } from './delta';
import { ARCHAEON, CYANO } from './mat';
import { FISH, SCORPION } from './reef';
import { ALGA, PROTIST } from './sand';
import { ANIMAL } from './seafloor';
import { LUCA } from './vent';

export const TREES = {
  luca: LUCA,
  archaeon: ARCHAEON,
  cyano: CYANO,
  protist: PROTIST,
  alga: ALGA,
  animal: ANIMAL,
  chordate: CHORDATE,
  arthropod: ARTHROPOD,
  fish: FISH,
  scorpion: SCORPION,
  tetrapod: TETRAPOD,
  arachnid: ARACHNID,
} as const satisfies Record<string, Tree>;

export type LineageId = keyof typeof TREES;
