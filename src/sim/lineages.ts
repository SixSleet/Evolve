import { allTold, told } from '../lang';
import { CLASSES } from './classes';
import type { StageId } from './stages';
import { BASE, type Traits } from './traits';
import type { LineageId } from './trees';

export type EndingId = 'plants' | 'jellies' | 'sharks' | 'rayfins' | 'tetrapods' | 'landArthropods'
  | 'vents' | 'mud' | 'salt' | 'drifters' | 'mats' | 'ciliates' | 'diatoms' | 'volvox' | 'lichens' | 'squirts' | 'lampreys' | 'insects' | 'trilobites' | 'giants' | 'sweepers' | 'amphibians' | 'rivers' | 'scorpions' | 'harvestmen';

export interface Transition {
  id: string;
  /** Mutations that make it possible. */
  needs: string[];
  /** What you do, as a button would say it. */
  name: string;
  to?: LineageId;
  ending?: EndingId;
  /** What your species does to get there. */
  how: string;
  /** Told once it has happened. */
  story: string;
}

export interface Lineage {
  id: LineageId;
  stage: StageId;
  name: string;
  /** Who you are, in one or two sentences. */
  what: string;
  base: Traits;
  /** Lives off light. */
  light?: boolean;
  transitions: Transition[];
}

const t = (o: Partial<Traits>): Traits => ({ ...BASE, ...o });

const list: Lineage[] = [
  {
    id: 'luca', stage: 'vent', name: 'LUCA',
    what: 'You are the last universal common ancestor: one of many cells at this vent, and the only one whose descendants are still here. All of them are.',
    base: t({ size: 1, speed: 5, burst: 1.6, turn: 5, heat: 74, uptake: 1, sense: 16, immunity: 0.14, growth: 0.021, repair: 2 }),
    transitions: [
      {
        id: 'toArchaeon', needs: ['etherLipids', 'skeleton', 'granules'], name: 'Leave the vent', to: 'archaeon',
        how: 'Gather a crowd at the edge of the vent. The next strong current carries it out to sea.',
        story: 'Currents carry you far from the vent. Over a billion years your line spreads through mud and sea floor, living off the leftovers of others. Then the air begins to change.',
      },
      {
        id: 'toCyano', needs: ['esterLipids', 'photosystem', 'granules'], name: 'Rise to the light', to: 'cyano',
        how: 'Gather a crowd where the warm water rises. It carries you up to the light.',
        story: 'At the surface light is everywhere and hydrogen is not. Your line links two reaction centres together and learns to tear electrons from water. The waste is oxygen.',
      },
    ],
  },
  {
    id: 'archaeon', stage: 'mat', name: 'Asgard archaeon',
    what: 'You live off the scraps of a microbial mat. Oxygen burns you, and by day the green cells above you make more of it than ever before.',
    base: t({ size: 1, speed: 4.4, burst: 1.6, turn: 4.5, heat: 200, oxygen: 0.26, uptake: 0.85, sense: 17, immunity: 0.2, growth: 0.021, repair: 2.2, gape: 0.1 }),
    transitions: [
      {
        id: 'toProtist', needs: ['arms', 'escrt', 'catalase'], name: 'Take in a partner', to: 'protist',
        how: 'Gather where the oxygen breathers live. Side by side for long enough, one of them ends up inside one of you.',
        story: 'It does not die. It divides inside you, burns oxygen for you, and hands over the energy: about thirty ATP from a sugar that used to give you two. It becomes the mitochondrion. Every animal, plant and fungus descends from this one merger.',
      },
    ],
  },
  {
    id: 'cyano', stage: 'mat', name: 'Cyanobacterium',
    what: 'You eat light and breathe out poison. The rust-red sea and the orange sky are about to change colour because of you.',
    base: t({ size: 1, speed: 3.4, burst: 1.5, turn: 4, heat: 200, oxygen: 2, light: 3.4, sense: 16, immunity: 0.2, growth: 0.021, repair: 2, shade: 0.1 }),
    light: true,
    transitions: [
      {
        id: 'toAlga', needs: ['clock', 'leaky', 'survive'], name: 'Be swallowed, and live', to: 'alga',
        how: 'Gather where the large hunting cells feed. Sooner or later one of them swallows you and cannot digest you.',
        story: 'It swallows you and nothing happens. You leak sugar, it keeps you. After a few thousand generations neither of you can live alone. You are the chloroplast now, and the two of you are one green cell.',
      },
    ],
  },
  {
    id: 'protist', stage: 'sand', name: 'Hunting protist',
    what: 'You are a thousand times larger than a bacterium and you can swallow one whole. You are not the largest thing between these grains.',
    base: t({ size: 1, speed: 5, burst: 1.7, turn: 3.6, heat: 200, oxygen: 3, gape: 0.42, bite: 2, sense: 18, immunity: 0.4, growth: 0.021, repair: 2.4, storage: 100 }),
    transitions: [
      {
        id: 'toAnimal', needs: ['glue', 'matrix'], name: 'Stay together', to: 'animal',
        how: 'Gather in one place. From now on those that divide there stay together.',
        story: 'Sixteen cells, then hundreds. Some take over eating, some moving, some nothing but making eggs. Most of them will never have descendants of their own. That deal is what an animal is.',
      },
    ],
  },
  {
    id: 'alga', stage: 'sand', name: 'Green alga',
    what: 'A cell within a cell. You carry the sun’s work inside you, and everything around you would like a share of it.',
    base: t({ size: 1, speed: 4.6, burst: 1.6, turn: 3.6, heat: 200, oxygen: 3, light: 3.6, sense: 17, immunity: 0.4, growth: 0.021, repair: 2.2, shade: 0.4, skin: 0.05 }),
    light: true,
    transitions: [
      {
        id: 'toPlants', needs: ['apical', 'zygote'], name: 'Survive on the shore', ending: 'plants',
        how: 'Gather at the edge of the water and let the tide leave you behind.',
        story: 'The tide leaves, and you do not die. Your armoured spores wait for rain.',
      },
    ],
  },
  {
    id: 'animal', stage: 'seafloor', name: 'First animal',
    what: 'You are as long as a grain of rice, and one of the first bodies on Earth that can go somewhere on purpose. The giants around you graze or stand still.',
    base: t({ size: 2.6, speed: 3, burst: 1.7, turn: 2.6, swim: 0, heat: 200, oxygen: 3, gills: 0.72, sense: 16, vision: 3, gape: 0.3, growth: 0.02, repair: 2, immunity: 0.98 }),
    transitions: [
      {
        id: 'toChordate', needs: ['notochord', 'blocks'], name: 'Swim', to: 'chordate',
        how: 'Gather in one place, push off from the sea floor and stay up.',
        story: 'A rod down the back, a nerve cord above it, muscle in blocks on either side. Everything with a backbone starts from this plan, and so did you.',
      },
      {
        id: 'toArthropod', needs: ['cuticle', 'legs'], name: 'Walk out of the mats', to: 'arthropod',
        how: 'Gather at the edge of the mats. From there your line walks out over bare sea floor.',
        story: 'The legs harden and grow joints. Joints turn out to be good for everything: walking, breathing, chewing, killing. More than four in five animal species will be built like you.',
      },
      {
        id: 'toJellies', needs: ['stingers', 'medusa'], name: 'Let go of the sea floor', ending: 'jellies',
        how: 'Gather in one place, turn over, and let go of the sea floor.',
        story: 'You drift up into water that nobody has claimed yet, trailing harpoons.',
      },
    ],
  },
  {
    id: 'chordate', stage: 'cambrian', name: 'Early chordate',
    what: 'Two centimetres of muscle around a flexible rod. No bones, no jaws, no weapons. Your one talent is leaving.',
    base: t({ size: 2.5, speed: 6.4, burst: 2, turn: 3, heat: 200, oxygen: 3, gills: 1, sense: 18, vision: 16, gape: 0.34, digest: 1, growth: 0.02, repair: 2, immunity: 0.98 }),
    transitions: [
      {
        id: 'toFish', needs: ['jaws'], name: 'Become the hunter', to: 'fish',
        how: 'Take a hunting ground and keep it. From now on the others are the ones who hide.',
        story: 'Half a billion years of being eaten, and now you bite back. Nearly every backboned animal alive descends from the few that had jaws.',
      },
    ],
  },
  {
    id: 'arthropod', stage: 'cambrian', name: 'Early arthropod',
    what: 'You wear your skeleton on the outside, and every one of your legs is a tool waiting for a job.',
    base: t({ size: 3.4, speed: 5, burst: 1.7, turn: 2.6, swim: 0.55, heat: 200, oxygen: 3, gills: 0.95, sense: 17, vision: 14, gape: 0.42, bite: 9, armour: 0.18, growth: 0.02, repair: 2, immunity: 0.98 }),
    transitions: [
      {
        id: 'toScorpion', needs: ['graspers', 'bookGills'], name: 'Hunt with your claws', to: 'scorpion',
        how: 'Take a hunting ground and keep it with your claws.',
        story: 'Your line grows claws, gills like pages, and an appetite. For a hundred million years it will be the largest thing on legs in the sea.',
      },
    ],
  },
  {
    id: 'fish', stage: 'reef', name: 'Jawed fish',
    what: 'Jaws, paired fins, a body the length of your forearm. In this sea that makes you medium-sized.',
    base: t({ size: 4, speed: 8.6, burst: 1.95, turn: 2.7, heat: 200, oxygen: 3, gills: 1.05, sense: 26, vision: 24, gape: 0.42, bite: 17, armour: 0.12, growth: 0.02, repair: 2.2, immunity: 0.98 }),
    transitions: [
      {
        id: 'toTetrapod', needs: ['lobeFins', 'lungs'], name: 'Follow the fresh water', to: 'tetrapod',
        how: 'Gather where the river comes in. From there your line goes up into fresh water.',
        story: 'You push up warm, weedy rivers that no reef hunter can breathe in. The water is shallow, and full of branches. Strong fins help.',
      },
      {
        id: 'toSharks', needs: ['cartilage', 'toothRows'], name: 'Rule the open water', ending: 'sharks',
        how: 'Take a hunting ground and keep every other hunter out of it.',
        story: 'No bone, no brakes, and a new tooth for every one you lose.',
      },
      {
        id: 'toRayfins', needs: ['rayFins', 'swimBladder'], name: 'Outswim them all', ending: 'rayfins',
        how: 'Gather where the large hunters pass, and be quicker than they are.',
        story: 'You are small and light, and you can stop, hover and turn in your own length. That turns out to be the best idea any backboned animal has had.',
      },
    ],
  },
  {
    id: 'scorpion', stage: 'reef', name: 'Sea scorpion',
    what: 'A eurypterid: claws in front, a spike behind, and gills hidden under your belly plates.',
    base: t({ size: 4.4, speed: 6.6, burst: 1.8, turn: 2.4, swim: 0.75, heat: 200, oxygen: 3, gills: 1.05, sense: 24, vision: 20, gape: 0.5, bite: 20, reach: 0.45, armour: 0.3, growth: 0.02, repair: 2.2, immunity: 0.98, support: 0.1, skin: 0.15 }),
    transitions: [
      {
        id: 'toArachnid', needs: ['walkers', 'bookLungs'], name: 'Breathe at the shore', to: 'arachnid',
        how: 'Gather close to the shore. At low tide some of you climb out.',
        story: 'Each generation goes a little further up the beach: to mate, to escape, to eat what the tide leaves. Smaller bodies last longer out there. In the end one of them does not go back.',
      },
    ],
  },
  {
    id: 'tetrapod', stage: 'delta', name: 'Lobe-finned fish',
    what: 'A flat-headed fish, over a metre long, with lungs, and with bones in its fins like the bones in your arms.',
    base: t({ size: 6, speed: 8, burst: 1.8, turn: 2.3, heat: 200, oxygen: 3, gills: 0.95, lungs: 0.7, sense: 22, vision: 20, gape: 0.42, bite: 22, armour: 0.14, support: 0.22, skin: 0.12, growth: 0.02, repair: 2.2, immunity: 0.98 }),
    transitions: [
      {
        id: 'toLand', needs: ['digits', 'throatPump'], name: 'Walk to the trees', ending: 'tetrapods',
        how: 'Gather on dry ground, near the plants. Whoever can stay there has left the water.',
        story: 'You reach the shade of the first trees. Nothing here has ever seen anything like you.',
      },
    ],
  },
  {
    id: 'arachnid', stage: 'delta', name: 'Shore arachnid',
    what: 'A small armoured hunter at the water’s edge, with one set of organs that breathes water and another that is learning to breathe air.',
    base: t({ size: 4, speed: 6.4, burst: 1.8, turn: 3, swim: 0.4, heat: 200, oxygen: 3, gills: 0.85, lungs: 0.7, sense: 22, vision: 14, gape: 0.5, bite: 18, armour: 0.26, support: 0.3, skin: 0.3, growth: 0.02, repair: 2.2, immunity: 0.98 }),
    transitions: [
      {
        id: 'toLandArthropods', needs: ['stance', 'sealedLungs'], name: 'Stay on land', ending: 'landArthropods',
        how: 'Gather inland, among the plants, and do not go back.',
        story: 'You do not go back.',
      },
    ],
  },
];

const road = (id: string, ending: EndingId, name: string, needs: string, how: string, story: string): Transition => ({ id, ending, name, needs: needs.split(' '), how, story });

/** The roads of the classes that end here: each leads to a group that is really out there, or was. */
const ROADS: Record<LineageId, Transition[]> = {
  luca: [road('toVents', 'vents', 'Stay where it is hot', 'sulfur', 'Take one good place among the plumes and keep it for yourselves.', 'Others leave for the open sea. You stay in the oldest home there is.')],
  archaeon: [
    road('toMud', 'mud', 'Sink into the mud', 'syntrophy', 'Settle in one place and let the mud cover you.', 'Mud settles on you, a millimetre in a thousand years. You are in no hurry.'),
    road('toSalt', 'salt', 'Dry up with the lagoon', 'purple', 'Settle in one place and stay, while the sun turns the water into brine.', 'The lagoon shrinks, salt falls out of the water, and everything around you dies. You turn it pink.'),
  ],
  cyano: [
    road('toDrifters', 'drifters', 'Drift out to sea', 'thrifty', 'Gather where the current leaves the mat. It takes you out to sea.', 'The current takes you out to where there is almost nothing to live on. Almost nothing is enough.'),
    road('toMats', 'mats', 'Build a reef', 'slime', 'Settle in one place and let sand and slime build up around you.', 'Sand sticks to your slime. You climb through it to the light, and the next layer begins.'),
  ],
  protist: [
    road('toCiliates', 'ciliates', 'Hunt as one cell', 'mouth', 'Take one good hunting ground and keep it for yourselves.', 'Others join up into bodies. You stay one cell and become as good as a cell can be.'),
    road('toDiatoms', 'diatoms', 'Live on light alone', 'glass', 'Gather where there is light, close your glass box and stop hunting.', 'You close your glass box and stop hunting. From now on the sun comes to you.'),
  ],
  alga: [
    road('toVolvox', 'volvox', 'Roll into open water', 'inversion', 'Gather in one place and let go of the ground together.', 'You turn, and turn, and steer towards the light: one body made of many.'),
    road('toLichens', 'lichens', 'Settle on bare rock', 'dryOut', 'Gather on bare rock and let the tide leave you behind.', 'The rock is bare, dry and hot. The two of you take it anyway.'),
  ],
  animal: [],
  chordate: [
    road('toSquirts', 'squirts', 'Choose a rock', 'settle', 'Take one good rock and stay on it.', 'You glue your head to the rock. The tail goes first, then most of the brain. You will not need them.'),
    road('toLampreys', 'lampreys', 'Hold on and rasp', 'toothTongue', 'Take a place where larger animals pass by, and hold on to them.', 'The others grow jaws. You hold on with your lips and take what you need.'),
  ],
  arthropod: [
    road('toInsects', 'insects', 'Eat everything', 'larva', 'Gather where there is something to eat in every crack. From there your line goes everywhere.', 'Leaf, wood, blood, dust: there is a pair of jaws for everything, and they are all made of legs.'),
    road('toTrilobites', 'trilobites', 'Outlast the hunters', 'enroll', 'Take one place and stay in it, whatever comes by.', 'Something large turns you over, finds only stone, and gives up.'),
  ],
  fish: [],
  scorpion: [
    road('toGiants', 'giants', 'Rule the lagoon', 'colossus', 'Take the best hunting ground of the lagoon and keep everyone else out.', 'You are longer than a human is tall. Nothing on legs in the sea will ever be larger.'),
    road('toSweepers', 'sweepers', 'Go up the river', 'combs', 'Gather where the river comes in. From there your line walks upstream.', 'You leave the reef to the hunters and comb your way up the river, one slow step after the other.'),
  ],
  tetrapod: [
    road('toAmphibians', 'amphibians', 'Climb out, and come back', 'digits metamorph', 'Gather on the bank, close to the water that your eggs need.', 'You sit in the wet grass and breathe through your skin. In spring you will go back to lay your eggs.'),
    road('toRivers', 'rivers', 'Breathe, and stay', 'cocoon', 'Gather in water that is running dry, and stay when it does.', 'The river falls. The others lie on their sides and gasp. You take a breath and dig in.'),
  ],
  arachnid: [
    road('toScorpions', 'scorpions', 'Hunt at night', 'stance sealedLungs', 'Gather inland, among the stones, and hunt when it gets dark.', 'You go from stone to stone in the dark. Whatever you touch stops moving.'),
    road('toHarvestmen', 'harvestmen', 'Stride away', 'stance dropLeg', 'Gather inland, where the moss is deep, and stride over it.', 'Eight long legs carry you over moss and mud. You will never need another plan.'),
  ],
};

/** Three classes for each line. A road is open only to the class it belongs to. */
export const LINEAGES = Object.fromEntries(list.map((l) => [l.id, {
  ...told(l, 'name', 'what'),
  transitions: CLASSES[l.id]!.map((c) => {
    const t = [...l.transitions, ...ROADS[l.id]].find((q) => q.id === c.road)!;
    return { ...told(t, 'name', 'how', 'story'), needs: [...new Set([c.sign, ...t.needs])] };
  }),
}])) as Record<LineageId, Lineage>;
export const LINEAGE_LIST: readonly Lineage[] = list;

export interface Ending {
  id: EndingId;
  title: string;
  text: string;
  living: string;
}

const ENDS: Record<EndingId, Ending> = {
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
    living: 'Turtles, lizards, birds, whales, and the one animal that would work out this story and tell it.',
  },
  landArthropods: {
    id: 'landArthropods', title: 'You were first on land',
    text: 'Your line hunts among plants no taller than a finger, long before any fish looks over the edge of the water. Whatever comes ashore later will find you already there.',
    living: 'Spiders: over 50,000 named species, and one within a few metres of you right now.',
  },
  vents: {
    id: 'vents', title: 'You never left home',
    text: 'The air fills with oxygen, ice covers the seas, animals come and go, and none of it reaches you. Four billion years later you still live on hydrogen and sulphur in the hottest water there is.',
    living: 'Aquifex, Thermotoga, Pyrolobus and the other heat lovers of hot springs and black smokers.',
  },
  mud: {
    id: 'mud', title: 'You became the quiet half of life',
    text: 'Far below the sea floor your descendants wait in the mud. They live so slowly that a cell may divide only once in centuries. Nothing on the surface matters down there.',
    living: 'The archaea of deep sediment, among them Lokiarchaeota. A large share of all microbes on Earth lives below the sea floor.',
  },
  salt: {
    id: 'salt', title: 'You turned the lakes pink',
    text: 'Where sea water dries up everything else dies, and you begin. Your purple membrane turns sunlight into energy without chlorophyll, using the same pigment as your eyes, the ones reading this.',
    living: 'Halobacterium and its kin, in the Dead Sea, in salt pans and now and then in a grain of salt.',
  },
  drifters: {
    id: 'drifters', title: 'You became the most common cell that lives on light',
    text: 'Too small to see and too many to count: some three octillion of you drift in the warm oceans. Every breath anyone takes holds oxygen that you made.',
    living: 'Prochlorococcus and Synechococcus. They do about a quarter of all photosynthesis in the sea.',
  },
  mats: {
    id: 'mats', title: 'You became stone',
    text: 'Layer by layer you build reefs before there are animals to live in them. For two billion years nothing alive on Earth is larger than what you build.',
    living: 'Stromatolites. They still grow in Shark Bay in Australia, where the water is too salty for the snails that would eat them.',
  },
  ciliates: {
    id: 'ciliates', title: 'You stayed one cell, and became a masterpiece',
    text: 'You have a mouth, a throat, thousands of oars that beat in waves, and harpoons under the skin. No single cell is more complicated.',
    living: 'Paramecium, Stentor, Vorticella: about 8,000 named species. Some live in the stomachs of cows.',
  },
  diatoms: {
    id: 'diatoms', title: 'You became the glass forests of the sea',
    text: 'You live on light inside a box of glass. When you die you sink, and in millions of years your oil and your glass turn into rock.',
    living: 'Diatoms, which make about a fifth of the oxygen you breathe, and their cousins the brown algae, giant kelp among them.',
  },
  volvox: {
    id: 'volvox', title: 'You became a ball of light',
    text: 'Hundreds of cells in one hollow sphere. Most of them swim and then die, a few make the next generation. You invented the body, and dying of old age, all on your own.',
    living: 'Volvox, in ponds and ditches all over the world, every spring.',
  },
  lichens: {
    id: 'lichens', title: 'You became two lives in one',
    text: 'Bare rock, desert, ice, gravestones: where neither of you could live alone, the two of you can. Slowly you turn the stone into soil.',
    living: 'Lichens, about 20,000 species. They cover some 7% of the land.',
  },
  squirts: {
    id: 'squirts', title: 'You became sea squirts',
    text: 'As a child you have a rod along the back, a nerve cord and a tail, like every fish. Then you glue your head to a rock, digest most of your brain and filter water for the rest of your life.',
    living: 'Sea squirts and salps, about 3,000 species. No other animals without a backbone are closer relatives of people.',
  },
  lampreys: {
    id: 'lampreys', title: 'You became lampreys and hagfish',
    text: 'Jaws have been in fashion for 420 million years, and you never followed. You watch the armoured fish go, and the dinosaurs, holding on with your lips.',
    living: 'About 40 species of lamprey and 80 of hagfish, in rivers and on the deep sea floor.',
  },
  insects: {
    id: 'insects', title: 'You became most of the animals there are',
    text: 'Some of you stay in the sea as crabs, shrimps and krill. Others go ashore, keep only six legs, and become the first animals ever to fly.',
    living: 'Crabs, barnacles, beetles, bees, butterflies: over a million named species, and many more without a name.',
  },
  trilobites: {
    id: 'trilobites', title: 'You became trilobites',
    text: 'For 270 million years there is no sea without you. You come in more than 20,000 kinds, from the size of a grain of rice to longer than an arm. Then, 252 million years ago, comes the greatest extinction of all.',
    living: 'None. But your shells lie in rock on every continent, and people have worn them as jewellery since the Stone Age.',
  },
  giants: {
    id: 'giants', title: 'You became the largest arthropod of the sea',
    text: 'Two and a half metres long, with claws to match. For a while nothing with a backbone dares to pass. Then the fish grow larger and faster, and you are too big to hide.',
    living: 'None. A single claw found in Germany, 46 centimetres long, tells how large you were.',
  },
  sweepers: {
    id: 'sweepers', title: 'You became the last of the sea scorpions',
    text: 'The giants are gone, and you are still combing the mud of rivers and swamps, over a hundred million years later. The greatest extinction of all ends it, 252 million years ago.',
    living: 'None. A track in Scotland, six metres long and almost a metre wide, shows where one of you hauled itself across wet sand.',
  },
  amphibians: {
    id: 'amphibians', title: 'You became frogs, newts and salamanders',
    text: 'Half your life in water, half on land, and you breathe through your skin in both. You see the dinosaurs come, and you see them go.',
    living: 'Frogs, toads, newts, salamanders and caecilians: more than 8,000 species. No other animals with backbones are in greater danger today.',
  },
  rivers: {
    id: 'rivers', title: 'You became lungfish',
    text: 'The river dries up, and you sleep. The rain comes back, and so do you. In 400 million years you never see a reason to walk.',
    living: 'Six species of lungfish, in Africa, South America and Australia. No fish is a closer relative of people.',
  },
  scorpions: {
    id: 'scorpions', title: 'You became scorpions',
    text: 'Claws in front, a sting behind, the young on your back. The plan is ready more than 430 million years ago, and hardly anything about it ever has to change.',
    living: 'More than 2,500 species, on every continent except Antarctica.',
  },
  harvestmen: {
    id: 'harvestmen', title: 'You became harvestmen',
    text: 'Spiders spin and scorpions sting. You walk, on eight long legs, and look the same today as 400 million years ago.',
    living: 'More than 6,500 species, in almost every garden and forest. Many people know them as daddy longlegs.',
  },
};
export const ENDINGS = allTold(ENDS, 'title', 'text', 'living');
