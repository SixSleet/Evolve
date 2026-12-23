import type { StageId } from './stages';
import { BASE, type Traits } from './traits';
import type { LineageId } from './trees';

/** Something you do in the world to turn a set of mutations into a new way of life. */
export type Deed =
  | { kind: 'rise'; height: number; seconds: number }
  | { kind: 'engulf'; species: string; seconds: number }
  | { kind: 'swallowed'; species: string }
  | { kind: 'cells'; count: number }
  | { kind: 'strand'; seconds: number }
  | { kind: 'float'; seconds: number }
  | { kind: 'hunt'; count: number; ratio: number }
  | { kind: 'evade'; seconds: number }
  | { kind: 'gulp'; count: number }
  | { kind: 'walk'; distance: number };

export type EndingId = 'plants' | 'jellies' | 'sharks' | 'rayfins' | 'tetrapods' | 'landArthropods';

export interface Transition {
  id: string;
  /** Mutations that make it possible. */
  needs: string[];
  /** What you do, as a button would say it. */
  name: string;
  to?: LineageId;
  ending?: EndingId;
  how: string;
  /** Told once it has happened. */
  story: string;
  deed: Deed;
}

export interface Particle {
  id: 'organic' | 'mineral' | 'plankton' | 'detritus';
  name: string;
  count: number;
  energy: number;
  matter: number;
  radius: [number, number];
  band: [number, number];
  /** Gathers around plumes. */
  plume?: boolean;
}

export interface Lineage {
  id: LineageId;
  stage: StageId;
  name: string;
  /** Who you are, in one or two sentences. */
  what: string;
  /** Metres per world unit. */
  unit: number;
  base: Traits;
  /** Chemical fuel in the water feeds you. */
  fuel?: string;
  light?: boolean;
  /** Eats the mat it crawls over. */
  graze?: boolean;
  particles: Particle[];
  /** Oxygen poisons you, feeds you, or neither. */
  oxygen: 'poison' | 'need' | 'none';
  /** How strongly upkeep grows with body mass (DeLong et al. 2010). */
  scaling: number;
  /** What to do, for the first minute. */
  goal: string;
  transitions: Transition[];
}

const t = (o: Partial<Traits>): Traits => ({ ...BASE, ...o });

const list: Lineage[] = [
  {
    id: 'luca', stage: 'vent', name: 'LUCA', unit: 1e-6, scaling: 1.1,
    what: 'You are the last universal common ancestor: one of many cells at this vent, and the only one whose descendants are still here. All of them are.',
    base: t({ size: 1, speed: 5, burst: 1.6, turn: 5, heat: 74, uptake: 1, sense: 16, immunity: 0.14, growth: 0.021, repair: 2 }),
    fuel: 'hydrogen',
    particles: [{ id: 'organic', name: 'Building blocks', count: 170, energy: 0, matter: 6, radius: [0.1, 0.2], band: [0.4, 20], plume: true }],
    oxygen: 'none',
    goal: 'Stay where the plume is warm but not scalding, and collect building blocks.',
    transitions: [
      {
        id: 'toArchaeon', needs: ['etherLipids', 'skeleton', 'granules'], name: 'Leave the vent', to: 'archaeon', deed: { kind: 'rise', height: 52, seconds: 4 },
        how: 'Swim up out of the pore, away from the plumes, and into the open ocean.',
        story: 'Currents carry you far from the vent. Over a billion years your line spreads through mud and sea floor, living off the leftovers of others. Then the air begins to change.',
      },
      {
        id: 'toCyano', needs: ['esterLipids', 'photosystem', 'granules'], name: 'Rise to the light', to: 'cyano', deed: { kind: 'rise', height: 60, seconds: 4 },
        how: 'Swim up out of the pore and keep going. There is light at the top of the ocean.',
        story: 'At the surface light is everywhere and hydrogen is not. Your line links two reaction centres together and learns to tear electrons from water. The waste is oxygen.',
      },
    ],
  },
  {
    id: 'archaeon', stage: 'mat', name: 'Asgard archaeon', unit: 1e-6, scaling: 1.1,
    what: 'You live off the scraps of a microbial mat. Oxygen burns you, and by day the green cells above you make more of it than ever before.',
    base: t({ size: 1, speed: 4.4, burst: 1.6, turn: 4.5, heat: 200, oxygen: 0.26, uptake: 0.85, sense: 17, immunity: 0.2, growth: 0.021, repair: 2.2, gape: 0.1 }),
    fuel: 'hydrogen and formate',
    particles: [{ id: 'organic', name: 'Scraps of protein', count: 150, energy: 5, matter: 6, radius: [0.1, 0.2], band: [0.4, 18] }],
    oxygen: 'poison',
    goal: 'Feed at night. When the sun comes up, hide in the dark hollows of the mat.',
    transitions: [
      {
        id: 'toProtist', needs: ['arms', 'escrt', 'catalase'], name: 'Take in a partner', to: 'protist', deed: { kind: 'engulf', species: 'aerobe', seconds: 6 },
        how: 'Find an oxygen breather, a quick copper-coloured cell near the surface. Wrap your arms around it, hold on, and do not digest it.',
        story: 'It does not die. It divides inside you, burns oxygen for you, and hands over the energy: about thirty ATP from a sugar that used to give you two. It becomes the mitochondrion. Every animal, plant and fungus descends from this one merger.',
      },
    ],
  },
  {
    id: 'cyano', stage: 'mat', name: 'Cyanobacterium', unit: 1e-6, scaling: 1.1,
    what: 'You eat light and breathe out poison. The rust-red sea and the orange sky are about to change colour because of you.',
    base: t({ size: 1, speed: 3.4, burst: 1.5, turn: 4, heat: 200, oxygen: 2, light: 3.4, sense: 16, immunity: 0.2, growth: 0.021, repair: 2, shade: 0.1 }),
    light: true,
    particles: [{ id: 'mineral', name: 'Phosphate and iron', count: 230, energy: 0, matter: 6, radius: [0.1, 0.19], band: [0.4, 34] }],
    oxygen: 'none',
    goal: 'Climb towards the light by day, but not too far: there is no ozone layer. Collect minerals.',
    transitions: [
      {
        id: 'toAlga', needs: ['clock', 'leaky', 'survive'], name: 'Be swallowed, and live', to: 'alga', deed: { kind: 'swallowed', species: 'host' },
        how: 'Let one of the large hunting cells swallow you.',
        story: 'It swallows you and nothing happens. You leak sugar, it keeps you. After a few thousand generations neither of you can live alone. You are the chloroplast now, and the two of you are one green cell.',
      },
    ],
  },
  {
    id: 'protist', stage: 'sand', name: 'Hunting protist', unit: 1e-5, scaling: 1,
    what: 'You are a thousand times larger than a bacterium and you can swallow one whole. You are not the largest thing between these grains.',
    base: t({ size: 1, speed: 5, burst: 1.7, turn: 3.6, heat: 200, oxygen: 3, gape: 0.42, sense: 18, immunity: 0.4, growth: 0.021, repair: 2.4, storage: 100 }),
    particles: [],
    oxygen: 'none',
    goal: 'Swallow bacteria. Keep away from anything larger than you.',
    transitions: [
      {
        id: 'toAnimal', needs: ['glue', 'matrix'], name: 'Stay together', to: 'animal', deed: { kind: 'cells', count: 16 },
        how: 'Keep feeding. From now on every division adds a cell to your body instead of sending it away. Reach 16 cells.',
        story: 'Sixteen cells, then hundreds. Some take over eating, some moving, some nothing but making eggs. Most of them will never have descendants of their own. That deal is what an animal is.',
      },
    ],
  },
  {
    id: 'alga', stage: 'sand', name: 'Green alga', unit: 1e-5, scaling: 1,
    what: 'A cell within a cell. You carry the sun’s work inside you, and everything around you would like a share of it.',
    base: t({ size: 1, speed: 4.6, burst: 1.6, turn: 3.6, heat: 200, oxygen: 3, light: 3.6, sense: 17, immunity: 0.4, growth: 0.021, repair: 2.2, shade: 0.4, skin: 0.05 }),
    light: true,
    particles: [{ id: 'mineral', name: 'Phosphate and nitrate', count: 240, energy: 0, matter: 6, radius: [0.1, 0.2], band: [0.4, 40] }],
    oxygen: 'none',
    goal: 'Stay in the light, collect minerals, and keep out of reach of hunters.',
    transitions: [
      {
        id: 'toPlants', needs: ['apical', 'zygote'], name: 'Survive on the shore', ending: 'plants', deed: { kind: 'strand', seconds: 24 },
        how: 'Rise to the very surface and let the tide leave you behind. Hold on in the dry air.',
        story: 'The tide leaves, and you do not die. Your armoured spores wait for rain.',
      },
    ],
  },
  {
    id: 'animal', stage: 'seafloor', name: 'First animal', unit: 2e-3, scaling: 0.75,
    what: 'You are as long as a grain of rice, and one of the first bodies on Earth that can go somewhere on purpose. The giants around you graze or stand still.',
    base: t({ size: 2.6, speed: 3, burst: 1.7, turn: 2.6, swim: 0, heat: 200, oxygen: 3, gills: 0.72, sense: 16, vision: 3, gape: 0.3, growth: 0.02, repair: 2, immunity: 1 }),
    graze: true, particles: [],
    oxygen: 'need',
    goal: 'Graze fresh mat and keep moving. By day the greenest mat gives off oxygen.',
    transitions: [
      {
        id: 'toChordate', needs: ['notochord', 'blocks'], name: 'Swim', to: 'chordate', deed: { kind: 'float', seconds: 25 },
        how: 'Push off from the sea floor and stay in open water.',
        story: 'A rod down the back, a nerve cord above it, muscle in blocks on either side. Everything with a backbone starts from this plan, and so did you.',
      },
      {
        id: 'toArthropod', needs: ['cuticle', 'legs'], name: 'Walk out of the mats', to: 'arthropod', deed: { kind: 'walk', distance: 150 },
        how: 'Leave on foot. Cover 150 body lengths of sea floor.',
        story: 'The legs harden and grow joints. Joints turn out to be good for everything: walking, breathing, chewing, killing. More than four in five animal species will be built like you.',
      },
      {
        id: 'toJellies', needs: ['stingers', 'medusa'], name: 'Let go of the sea floor', ending: 'jellies', deed: { kind: 'float', seconds: 30 },
        how: 'Turn over, pulse, and stay in open water.',
        story: 'You drift up into water that nobody has claimed yet, trailing harpoons.',
      },
    ],
  },
  {
    id: 'chordate', stage: 'cambrian', name: 'Early chordate', unit: 1e-2, scaling: 0.75,
    what: 'Two centimetres of muscle around a flexible rod. No bones, no jaws, no weapons. Your one talent is leaving.',
    base: t({ size: 2.5, speed: 6.4, burst: 2, turn: 3, heat: 200, oxygen: 3, gills: 1, sense: 18, vision: 16, gape: 0.34, digest: 1, growth: 0.02, repair: 2, immunity: 1 }),
    particles: [{ id: 'plankton', name: 'Plankton', count: 320, energy: 5.5, matter: 5, radius: [0.06, 0.14], band: [0.6, 30] }],
    oxygen: 'need',
    goal: 'Filter plankton from the water. When something large turns towards you, leave.',
    transitions: [
      {
        id: 'toFish', needs: ['jaws'], name: 'Become the hunter', to: 'fish', deed: { kind: 'hunt', count: 3, ratio: 0.45 },
        how: 'Use your jaws: catch three animals at least half your size.',
        story: 'Half a billion years of being eaten, and now you bite back. Nearly every backboned animal alive descends from the few that had jaws.',
      },
    ],
  },
  {
    id: 'arthropod', stage: 'cambrian', name: 'Early arthropod', unit: 1e-2, scaling: 0.75,
    what: 'You wear your skeleton on the outside, and every one of your legs is a tool waiting for a job.',
    base: t({ size: 3.4, speed: 5, burst: 1.7, turn: 2.6, swim: 0.55, heat: 200, oxygen: 3, gills: 0.95, sense: 17, vision: 14, gape: 0.42, bite: 9, armour: 0.18, growth: 0.02, repair: 2, immunity: 1 }),
    particles: [{ id: 'detritus', name: 'Detritus', count: 200, energy: 6, matter: 5.5, radius: [0.08, 0.17], band: [0.05, 0.4] }],
    oxygen: 'need',
    goal: 'Search the mud for scraps and worms. Watch the water above you.',
    transitions: [
      {
        id: 'toScorpion', needs: ['graspers', 'bookGills'], name: 'Hunt with your claws', to: 'scorpion', deed: { kind: 'hunt', count: 3, ratio: 0.6 },
        how: 'Catch three animals at least 60% of your own size.',
        story: 'Your line grows claws, gills like pages, and an appetite. For a hundred million years it will be the largest thing on legs in the sea.',
      },
    ],
  },
  {
    id: 'fish', stage: 'reef', name: 'Jawed fish', unit: 0.1, scaling: 0.75,
    what: 'Jaws, paired fins, a body the length of your forearm. In this sea that makes you medium-sized.',
    base: t({ size: 4, speed: 8.6, burst: 1.95, turn: 2.7, heat: 200, oxygen: 3, gills: 1.05, sense: 26, vision: 24, gape: 0.42, bite: 17, armour: 0.12, growth: 0.02, repair: 2.2, immunity: 1 }),
    particles: [],
    oxygen: 'need',
    goal: 'Hunt what fits in your mouth. Avoid Dunkleosteus and stay out of the dead water below.',
    transitions: [
      {
        id: 'toTetrapod', needs: ['lobeFins', 'lungs'], name: 'Follow the fresh water', to: 'tetrapod', deed: { kind: 'gulp', count: 4 },
        how: 'Water is running out of oxygen. Rise to the surface and breathe air four times.',
        story: 'You push up warm, weedy rivers that no reef hunter can breathe in. The water is shallow, and full of branches. Strong fins help.',
      },
      {
        id: 'toSharks', needs: ['cartilage', 'toothRows'], name: 'Rule the open water', ending: 'sharks', deed: { kind: 'hunt', count: 3, ratio: 0.45 },
        how: 'Take three animals at least 45% of your own size.',
        story: 'No bone, no brakes, and a new tooth for every one you lose.',
      },
      {
        id: 'toRayfins', needs: ['rayFins', 'swimBladder'], name: 'Outswim them all', ending: 'rayfins', deed: { kind: 'evade', seconds: 14 },
        how: 'Let hunters chase you, and stay ahead of them for 14 seconds in all.',
        story: 'You are small and light, and you can stop, hover and turn in your own length. That turns out to be the best idea any backboned animal has had.',
      },
    ],
  },
  {
    id: 'scorpion', stage: 'reef', name: 'Sea scorpion', unit: 0.1, scaling: 0.75,
    what: 'A eurypterid: claws in front, a spike behind, and gills hidden under your belly plates.',
    base: t({ size: 4.4, speed: 6.6, burst: 1.8, turn: 2.4, swim: 0.75, heat: 200, oxygen: 3, gills: 1.05, sense: 24, vision: 20, gape: 0.5, bite: 20, reach: 0.45, armour: 0.3, growth: 0.02, repair: 2.2, immunity: 1, support: 0.1, skin: 0.15 }),
    particles: [],
    oxygen: 'need',
    goal: 'Ambush fish and trilobites. You are armoured, but Dunkleosteus bites through armour.',
    transitions: [
      {
        id: 'toArachnid', needs: ['walkers', 'bookLungs'], name: 'Breathe at the shore', to: 'arachnid', deed: { kind: 'gulp', count: 4 },
        how: 'Climb or swim to the surface and breathe air four times.',
        story: 'Each generation goes a little further up the beach: to mate, to escape, to eat what the tide leaves. Smaller bodies last longer out there. In the end one of them does not go back.',
      },
    ],
  },
  {
    id: 'tetrapod', stage: 'delta', name: 'Lobe-finned fish', unit: 0.2, scaling: 0.75,
    what: 'A flat-headed fish, over a metre long, with lungs, and with bones in its fins like the bones in your arms.',
    base: t({ size: 6, speed: 8, burst: 1.8, turn: 2.3, heat: 200, oxygen: 3, gills: 0.95, lungs: 0.7, sense: 22, vision: 20, gape: 0.42, bite: 22, armour: 0.14, support: 0.22, skin: 0.12, growth: 0.02, repair: 2.2, immunity: 1 }),
    particles: [],
    oxygen: 'need',
    goal: 'Hunt in the shallows and breathe at the surface. On the mud nothing can follow you, but you dry out.',
    transitions: [
      {
        id: 'toLand', needs: ['digits', 'throatPump'], name: 'Walk to the trees', ending: 'tetrapods', deed: { kind: 'walk', distance: 9 },
        how: 'Leave the water and cross the mudflat to the forest.',
        story: 'You reach the shade of the first trees. Nothing here has ever seen anything like you.',
      },
    ],
  },
  {
    id: 'arachnid', stage: 'delta', name: 'Shore arachnid', unit: 0.02, scaling: 0.75,
    what: 'A small armoured hunter at the water’s edge, with one set of organs that breathes water and another that is learning to breathe air.',
    base: t({ size: 4, speed: 6.4, burst: 1.8, turn: 3, swim: 0.4, heat: 200, oxygen: 3, gills: 0.85, lungs: 0.7, sense: 22, vision: 14, gape: 0.5, bite: 18, armour: 0.26, support: 0.3, skin: 0.3, growth: 0.02, repair: 2.2, immunity: 1 }),
    particles: [],
    oxygen: 'need',
    goal: 'Hunt millipedes and springtails on the mud. Go back to the water before you dry out.',
    transitions: [
      {
        id: 'toLandArthropods', needs: ['stance', 'sealedLungs'], name: 'Stay on land', ending: 'landArthropods', deed: { kind: 'walk', distance: 20 },
        how: 'Leave the water behind and walk inland, where the plants are.',
        story: 'You do not go back.',
      },
    ],
  },
];

export const LINEAGES = Object.fromEntries(list.map((l) => [l.id, l])) as Record<LineageId, Lineage>;
export const LINEAGE_LIST: readonly Lineage[] = list;

export interface Ending {
  id: EndingId;
  title: string;
  text: string;
  living: string;
}

export const ENDINGS: Record<EndingId, Ending> = {
  plants: {
    id: 'plants', title: 'You became every green thing',
    text: 'About 470 million years ago your descendants cover wet rock at the edge of the water. Then come stems, roots, wood, seeds, flowers. They pull so much carbon out of the air that the planet cools, and they build the soil that everything else will walk on.',
    living: 'Mosses, ferns, conifers, grasses, orchids and oaks. About four fifths of the living mass on Earth.',
  },
  jellies: {
    id: 'jellies', title: 'You became jellyfish and corals',
    text: 'No brain, no blood, no bones, and none of the five great extinctions could finish you off. Some of your line settle down, build stone houses, and invite algae to live in their skin.',
    living: 'Jellyfish, sea anemones, corals and the reefs that a quarter of all sea species depend on.',
  },
  sharks: {
    id: 'sharks', title: 'You became sharks',
    text: 'Dunkleosteus and all its kind are gone 359 million years ago. You are not. You outlast the first forests, the dinosaurs and the asteroid, and you hardly change, because hardly anything needs changing.',
    living: 'Sharks, rays and chimaeras: more than 1,200 species.',
  },
  rayfins: {
    id: 'rayfins', title: 'You became nearly every fish there is',
    text: 'Light fins, a float instead of lungs, and jaws that shoot forward. Your line fills every water there is, from desert springs to the deepest trenches.',
    living: 'Salmon, eels, seahorses, tuna, goldfish. More than 30,000 species, about half of all animals with backbones.',
  },
  tetrapods: {
    id: 'tetrapods', title: 'You walked out of the water',
    text: 'It is 365 million years ago. In your body are the bones of every arm, wing, hoof and hand to come. The neck you use to look around, the lungs you breathe with, the ear that hears the wind: all of it was made by a fish that needed it for something else.',
    living: 'Frogs, turtles, birds, whales, and the one animal that would work out this story and tell it.',
  },
  landArthropods: {
    id: 'landArthropods', title: 'You were first on land',
    text: 'Your line hunts among plants no taller than a finger, long before any fish looks over the edge of the water. Whatever comes ashore later will find you already there.',
    living: 'Spiders, scorpions, mites and harvestmen: over 100,000 named species, and one within a few metres of you right now.',
  },
};
