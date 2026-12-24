import type { LineageId } from './trees';
import type { StageId } from './stages';

export type Way = 'swim' | 'crawl' | 'fixed' | 'drift' | 'tumble';

/** Everyone else. Numbers are for an average adult; individuals carry their own genes. */
export interface Species {
  id: string;
  /** Common name, or the genus in italics when `latin` is set. */
  name: string;
  latin?: boolean;
  count: number;
  /** Body length (cell radius in the microscopic stages), world units. */
  size: [number, number];
  way: Way;
  speed: number;
  burst: number;
  turn: number;
  /** Height above the seabed they keep to. */
  band: [number, number];
  /** What they swallow or bite: species ids, and 'you'. */
  hunts?: string[];
  /** Largest prey they can take, as a fraction of their own size. */
  gape: number;
  bite: number;
  health: number;
  armour?: number;
  /** Damage dealt on touch. */
  sting?: number;
  sense: number;
  /** Notices you from this far away and swims off. */
  wary?: number;
  shoal?: number;
  /** Food value for whoever eats an average adult. */
  energy: number;
  matter: number;
  /** Seconds a hunter rests after a meal. */
  digest?: number;
  /** How many of your size it takes in at once. */
  takes?: number;
  /** Only in the worlds of these lineages. */
  only?: LineageId[];
  /** Appears after this share of the stage has passed. */
  after?: number;
  /** Phototactic, oxygen-loving and so on. */
  likes?: 'light' | 'oxygen' | 'dark';
  /** Can follow you out of the water, or lives there. */
  land?: boolean;
  /** So many of them that the ones out of sight can be moved to where you are going. */
  crowd?: boolean;
}

const microbe = { way: 'tumble', turn: 3, gape: 0, bite: 0, health: 10, sense: 0 } as const;
/** They turn up in families of their own, see `rivals.ts`. */
const rival: Species = { ...microbe, id: 'rival', name: 'Rival cell', count: 0, size: [0.78, 0.98], speed: 5, burst: 1, band: [0.8, 60], health: 84, energy: 0, matter: 0 };

export const SPECIES: Record<StageId, Species[]> = {
  vent: [
    rival,
    { ...microbe, id: 'rod', name: 'Rod-shaped cell', crowd: true, count: 34, size: [0.3, 0.5], speed: 3, burst: 1, band: [0.8, 22], energy: 0, matter: 0 },
    { ...microbe, id: 'coccus', name: 'Round cell', crowd: true, count: 24, size: [0.45, 0.75], speed: 0.8, burst: 1, band: [0.6, 14], energy: 0, matter: 0 },
    { ...microbe, id: 'phage', name: 'Virus', crowd: true, count: 34, size: [0.09, 0.11], speed: 1.1, burst: 1, band: [0.5, 26], energy: 0, matter: 0, way: 'drift' },
  ],
  mat: [
    rival,
    { ...microbe, id: 'chain', name: 'Cyanobacterium', count: 30, size: [0.9, 1.3], speed: 0.5, burst: 1, band: [0, 3], energy: 0, matter: 0, way: 'crawl', likes: 'light' },
    { ...microbe, id: 'partner', name: 'Hydrogen eater', crowd: true, count: 26, size: [0.35, 0.55], speed: 1.2, burst: 1, band: [0.5, 8], energy: 0, matter: 0, likes: 'dark', only: ['archaeon'] },
    { ...microbe, id: 'aerobe', name: 'Oxygen breather', count: 16, size: [0.42, 0.55], speed: 4, burst: 1.4, band: [3, 22], energy: 6, matter: 6, wary: 5, likes: 'oxygen', only: ['archaeon'] },
    { ...microbe, id: 'rod', name: 'Rod-shaped cell', crowd: true, count: 22, size: [0.3, 0.5], speed: 3, burst: 1, band: [0.8, 24], energy: 0, matter: 0 },
    { ...microbe, id: 'phage', name: 'Virus', crowd: true, count: 34, size: [0.09, 0.11], speed: 1.1, burst: 1, band: [0.5, 26], energy: 0, matter: 0, way: 'drift' },
    { id: 'host', name: 'Early complex cell', count: 5, size: [4.4, 6], way: 'swim', speed: 2.6, burst: 1.5, turn: 1.4, band: [3, 34], hunts: ['you', 'rod'], gape: 0.5, bite: 34, health: 200, sense: 17, energy: 0, matter: 0, digest: 14, takes: 3, only: ['cyano'] },
  ],
  sand: [
    rival,
    { ...microbe, id: 'bacterium', name: 'Bacterium', crowd: true, count: 150, size: [0.16, 0.26], speed: 1.8, burst: 1.5, band: [0.6, 20], energy: 11, matter: 8, wary: 2.2, only: ['protist'] },
    { ...microbe, id: 'bacterium', name: 'Bacterium', crowd: true, count: 40, size: [0.16, 0.26], speed: 1.8, burst: 1.5, band: [0.6, 30], energy: 0, matter: 0, only: ['alga'] },
    { id: 'greenAlga', name: 'Green alga', crowd: true, count: 16, size: [0.4, 0.62], way: 'swim', speed: 2.4, burst: 1.3, turn: 2, band: [6, 44], gape: 0, bite: 0, health: 14, sense: 5, wary: 4, energy: 20, matter: 17, likes: 'light' },
    { id: 'flagellate', name: 'Flagellate', count: 11, size: [0.8, 1.2], way: 'swim', speed: 5, burst: 1.5, turn: 2.4, band: [3, 40], hunts: ['bacterium', 'greenAlga', 'you'], gape: 0.72, bite: 22, health: 50, sense: 13, wary: 6, energy: 42, matter: 34, digest: 9 },
    { id: 'amoeba', name: 'Giant amoeba', count: 5, size: [5, 7.5], way: 'crawl', speed: 2.1, burst: 1.7, turn: 1, band: [0, 0], hunts: ['you', 'flagellate', 'greenAlga', 'bacterium'], gape: 0.5, bite: 44, health: 400, sense: 15, energy: 340, matter: 320, digest: 12, takes: 5 },
    { id: 'ciliate', name: 'Ciliate', count: 4, size: [3.2, 4.4], way: 'swim', speed: 6.4, burst: 1.5, turn: 1.7, band: [5, 46], hunts: ['you', 'flagellate', 'greenAlga'], gape: 0.5, bite: 34, health: 180, sense: 19, energy: 190, matter: 170, digest: 11, takes: 3, after: 0.25 },
  ],
  seafloor: [
    { id: 'dickinsonia', name: 'Dickinsonia', latin: true, count: 12, size: [9, 30], way: 'crawl', speed: 0.12, burst: 1, turn: 0.1, band: [0, 0], gape: 0, bite: 0, health: 400, sense: 0, energy: 0, matter: 0 },
    { id: 'kimberella', name: 'Kimberella', latin: true, count: 9, size: [6, 13], way: 'crawl', speed: 0.8, burst: 1, turn: 0.4, band: [0, 0], gape: 0, bite: 0, health: 200, armour: 0.5, sense: 0, energy: 0, matter: 0 },
    { id: 'spriggina', name: 'Spriggina', latin: true, count: 11, size: [6, 11], way: 'crawl', speed: 2.2, burst: 1.4, turn: 0.9, band: [0, 0], gape: 0, bite: 0, health: 90, sense: 5, wary: 5, energy: 0, matter: 0 },
    { id: 'tribrachidium', name: 'Tribrachidium', latin: true, count: 16, size: [5, 11], way: 'fixed', speed: 0, burst: 1, turn: 0, band: [0, 0], gape: 0, bite: 0, health: 300, sense: 0, energy: 0, matter: 0 },
    { id: 'frond', name: 'Arborea', latin: true, count: 24, size: [16, 46], way: 'fixed', speed: 0, burst: 1, turn: 0, band: [0, 0], gape: 0, bite: 0, health: 500, sense: 0, energy: 0, matter: 0 },
    { id: 'auroralumina', name: 'Auroralumina', latin: true, count: 9, size: [15, 26], way: 'fixed', speed: 0, burst: 1, turn: 0, band: [0, 0], hunts: ['you'], gape: 0.4, bite: 15, health: 500, sting: 16, sense: 7, energy: 0, matter: 0, digest: 4 },
    { id: 'worm', name: 'Small bilaterian', count: 26, size: [1.4, 2.4], way: 'crawl', speed: 1.4, burst: 1.8, turn: 1.6, band: [0, 0], gape: 0, bite: 0, health: 12, sense: 4, wary: 5, energy: 16, matter: 14 },
    { id: 'hunterWorm', name: 'Hunting worm', count: 7, size: [6, 9], way: 'crawl', speed: 3.2, burst: 1.5, turn: 1.3, band: [0, 0], hunts: ['you', 'worm'], gape: 0.5, bite: 24, health: 120, sense: 19, energy: 150, matter: 150, digest: 14, after: 0.12 },
  ],
  cambrian: [
    { id: 'anomalocaris', name: 'Anomalocaris', latin: true, count: 2, size: [30, 42], way: 'swim', speed: 7.6, burst: 1.7, turn: 0.95, band: [5, 34], hunts: ['you', 'haikouichthys', 'marrella', 'trilobite', 'opabinia'], gape: 0.24, bite: 44, health: 900, sense: 36, energy: 700, matter: 620, digest: 26, takes: 3 },
    { id: 'haikouichthys', name: 'Haikouichthys', latin: true, count: 44, size: [2.2, 3], way: 'swim', speed: 5, burst: 2, turn: 3, band: [3, 24], gape: 0.2, bite: 0, health: 14, sense: 12, wary: 9, shoal: 1, energy: 34, matter: 22 },
    { id: 'marrella', name: 'Marrella', latin: true, count: 30, size: [1.4, 2.2], way: 'swim', speed: 2.6, burst: 2, turn: 2.2, band: [0.6, 9], gape: 0, bite: 0, health: 13, sense: 6, wary: 6, energy: 26, matter: 18 },
    { id: 'trilobite', name: 'Trilobite', count: 22, size: [2.6, 5.4], way: 'crawl', speed: 1.7, burst: 1.7, turn: 1.4, band: [0, 0], gape: 0, bite: 0, health: 46, armour: 0.45, sense: 6, wary: 6, energy: 48, matter: 38 },
    { id: 'opabinia', name: 'Opabinia', latin: true, count: 8, size: [5, 7], way: 'swim', speed: 5.4, burst: 1.6, turn: 1.6, band: [1.5, 12], hunts: ['you', 'worm', 'marrella'], gape: 0.42, bite: 20, health: 120, sense: 16, energy: 150, matter: 130, digest: 14 },
    { id: 'worm', name: 'Burrowing worm', count: 34, size: [1.2, 2.2], way: 'crawl', speed: 0.9, burst: 1.8, turn: 1.6, band: [0, 0], gape: 0, bite: 0, health: 8, sense: 4, wary: 4, energy: 20, matter: 15 },
    { id: 'jelly', name: 'Comb jelly and medusa', count: 9, size: [3, 6], way: 'drift', speed: 0.9, burst: 1, turn: 0.4, band: [12, 40], gape: 0, bite: 0, health: 60, sting: 6, sense: 0, energy: 0, matter: 0 },
  ],
  reef: [
    { id: 'dunkleosteus', name: 'Dunkleosteus', latin: true, count: 2, size: [30, 36], way: 'swim', speed: 8.6, burst: 1.7, turn: 0.8, band: [5, 28], hunts: ['you', 'cladoselache', 'acanthodian', 'bothriolepis', 'rayfin', 'ammonoid'], gape: 0.4, bite: 60, health: 1800, armour: 0.6, sense: 38, energy: 1100, matter: 900, digest: 30, takes: 3 },
    { id: 'cladoselache', name: 'Cladoselache', latin: true, count: 4, size: [10, 14], way: 'swim', speed: 10, burst: 1.7, turn: 1.3, band: [4, 34], hunts: ['you', 'acanthodian', 'rayfin'], gape: 0.42, bite: 28, health: 240, sense: 30, energy: 260, matter: 230, digest: 22, takes: 2 },
    { id: 'acanthodian', name: 'Spiny shark', count: 30, size: [1.4, 2.3], way: 'swim', speed: 7, burst: 1.9, turn: 3, band: [2.5, 26], gape: 0.2, bite: 0, health: 14, sting: 3, sense: 14, wary: 10, shoal: 1, energy: 56, matter: 26 },
    { id: 'rayfin', name: 'Early ray-finned fish', count: 34, size: [0.9, 1.6], way: 'swim', speed: 6, burst: 2, turn: 3.4, band: [2, 30], gape: 0.2, bite: 0, health: 10, sense: 13, wary: 8.5, shoal: 1, energy: 44, matter: 19 },
    { id: 'bothriolepis', name: 'Bothriolepis', latin: true, count: 10, size: [2.4, 3.6], way: 'crawl', speed: 2.4, burst: 1.8, turn: 1.4, band: [0.3, 1.2], gape: 0, bite: 0, health: 60, armour: 0.55, sense: 8, wary: 7, energy: 84, matter: 46 },
    { id: 'trilobite', name: 'Trilobite', count: 14, size: [0.7, 1.3], way: 'crawl', speed: 1.2, burst: 1.6, turn: 1.4, band: [0, 0], gape: 0, bite: 0, health: 14, armour: 0.3, sense: 5, wary: 4, energy: 36, matter: 19 },
    { id: 'ammonoid', name: 'Early ammonoid', count: 12, size: [1.2, 2.4], way: 'swim', speed: 1.8, burst: 2.2, turn: 1.2, band: [4, 30], gape: 0, bite: 0, health: 30, armour: 0.35, sense: 8, wary: 7, energy: 60, matter: 28 },
    { id: 'eurypterid', name: 'Eurypterid', count: 4, size: [6, 9], way: 'crawl', speed: 5, burst: 1.7, turn: 1.4, band: [0, 0], hunts: ['you', 'trilobite', 'bothriolepis'], gape: 0.5, bite: 26, health: 160, armour: 0.35, sense: 18, energy: 170, matter: 160, digest: 14, only: ['fish'] },
  ],
  delta: [
    { id: 'hyneria', name: 'Hyneria', latin: true, count: 4, size: [13, 17], way: 'swim', speed: 9.5, burst: 1.7, turn: 1.05, band: [1.5, 9], hunts: ['you', 'smallfish'], gape: 0.6, bite: 52, health: 700, armour: 0.2, sense: 30, energy: 420, matter: 380, digest: 26, takes: 2 },
    { id: 'smallfish', name: 'Juvenile lobe-finned fish', count: 40, size: [1.2, 2.3], way: 'swim', speed: 5.6, burst: 1.9, turn: 3, band: [0.8, 9], gape: 0.2, bite: 0, health: 12, sense: 11, wary: 8, shoal: 1, energy: 46, matter: 20, crowd: true },
    { id: 'millipede', name: 'Millipede', count: 22, size: [1.3, 2.4], way: 'crawl', speed: 0.8, burst: 1.4, turn: 1, band: [0, 0], gape: 0, bite: 0, health: 12, armour: 0.15, sense: 3, wary: 3, energy: 44, matter: 26, land: true, crowd: true },
    { id: 'trigonotarbid', name: 'Trigonotarbid', count: 16, size: [0.9, 1.7], way: 'crawl', speed: 3, burst: 1.8, turn: 2.4, band: [0, 0], hunts: ['mite'], gape: 0.5, bite: 6, health: 10, sense: 7, wary: 6, energy: 30, matter: 22, land: true, crowd: true },
    { id: 'mite', name: 'Springtail', count: 46, size: [0.4, 0.8], way: 'crawl', speed: 1.6, burst: 2.6, turn: 3, band: [0, 0], gape: 0, bite: 0, health: 4, sense: 4, wary: 4, energy: 18, matter: 13, land: true, only: ['arachnid'], crowd: true },
    { id: 'landScorpion', name: 'Early scorpion', count: 4, size: [5, 7], way: 'crawl', speed: 4.4, burst: 1.6, turn: 1.6, band: [0, 0], hunts: ['you', 'millipede', 'trigonotarbid', 'mite'], gape: 0.55, bite: 26, health: 110, armour: 0.3, sting: 8, sense: 15, energy: 60, matter: 60, digest: 16, land: true, only: ['arachnid'] },
  ],
};

/** What a species is called, also when none of them is left. */
export const speciesName = (stage: StageId, id: string): string => SPECIES[stage].find((s) => s.id === id)?.name ?? id;
