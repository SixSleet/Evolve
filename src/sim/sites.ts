/**
 * Landmarks: places worth a trip. What stands there is part of the layout, so it is solid, gives
 * cover, can be pointed at and is drawn like everything else. The first of a line to get there finds
 * room for more of its kind, and more offspring means more mutations to choose from.
 */
import type { StageId } from './stages';
import type { LineageId } from './trees';

/** What stands at a place: kind, how many, size, how deep it sits and how thick it is (in sizes), how far from the middle (share of the radius). */
export type Part = [kind: string, count: number, size: [number, number], sink: number, radius: number, from: number, to: number];

export interface Place {
  id: string;
  name: string;
  /** What it is in real life. */
  text: string;
  /** World units. */
  r: number;
  parts: Part[];
  /** Allowed floor heights. */
  floor?: [number, number];
  /** Food gathers here. */
  larder?: true;
  /** The same spot at another time. */
  instead?: { lineage: LineageId; name: string; text: string };
}

/** A place where it ended up. */
export interface Site {
  id: string;
  place: Place;
  x: number;
  /** Height of the ground. */
  y: number;
  z: number;
  r: number;
}

/** How a kind of thing that stands at a place is called, and what it is to you. */
export const PART: Record<string, { name: string; role: string }> = {
  aragonite: { name: 'Aragonite', role: 'Needles of limestone, good cover' },
  framboid: { name: 'Pyrite raspberry', role: 'Fool’s gold, good cover' },
  magnetite: { name: 'Magnetite', role: 'Iron oxide that speeds up reactions' },
  brucite: { name: 'Brucite', role: 'Thin plates, good cover' },
  vesicle: { name: 'Empty bubble', role: 'A membrane with nobody inside' },
  gasbubble: { name: 'Bubble of oxygen', role: 'Gas that the mat gave off' },
  rust: { name: 'Lump of rust', role: 'Iron that met oxygen' },
  gypsum: { name: 'Gypsum', role: 'Blades of crystal, good cover' },
  purple: { name: 'Purple sulfur bacterium', role: 'Lives on light and sulfide' },
  tuft: { name: 'Standing threads', role: 'Cyanobacteria on their way to the light' },
  testate: { name: 'Vase shell', role: 'The house of an amoeba' },
  mica: { name: 'Flake of mica', role: 'Good cover' },
  garnet: { name: 'Garnet', role: 'A heavy grain, good cover' },
  zircon: { name: 'Zircon', role: 'Older than anything alive' },
  snow: { name: 'Marine snow', role: 'Dead cells and slime: a feast' },
  cyst: { name: 'Resting cyst', role: 'A cell that waits' },
  grove: { name: 'Frond', role: 'Harmless' },
  rope: { name: 'Funisia', role: 'Harmless' },
  stromatolite: { name: 'Stromatolite', role: 'Built by microbes, good cover' },
  dropstone: { name: 'Stone from an iceberg', role: 'Good cover' },
  print: { name: 'Print of an animal', role: 'It lay here and moved on' },
  cup: { name: 'Cup sponge', role: 'Good cover' },
  moult: { name: 'Shed shell', role: 'Its owner has outgrown it' },
  carcass: { name: 'Dead Anomalocaris', role: 'Food for everybody' },
  spire: { name: 'Tall sponge', role: 'Filters the water' },
  orthocone: { name: 'Straight shell', role: 'Its owner is long gone' },
  skull: { name: 'Dead Dunkleosteus', role: 'Food for everybody' },
  driftwood: { name: 'Sunken trunk', role: 'Good cover' },
  stranded: { name: 'Stranded fish', role: 'It could not get away in time' },
  sinter: { name: 'Sinter', role: 'Silica left by the hot spring' },
  stalk: { name: 'Rhynia', role: 'One of the first plants with stems' },
};

export const PLACES: Record<StageId, Place[]> = {
  vent: [
    {
      id: 'needles', name: 'The needle forest', r: 17, parts: [['aragonite', 11, [13, 30], 0.02, 0.13, 0, 1]],
      text: 'Where water from the vent meets the sea, limestone grows into needles of aragonite. At Lost City in the Atlantic they have built white chimneys sixty metres tall.',
    },
    {
      id: 'raspberries', name: 'Fool’s gold', r: 14, parts: [['framboid', 15, [4, 13], 0.12, 0.45, 0, 1]],
      text: 'Iron and sulfur settle into balls of tiny crystals called framboids, after the French for raspberry. Clusters of iron and sulfur still do the same work inside your enzymes that minerals may have done before there were any.',
    },
    {
      id: 'magnetite', name: 'The metal kitchen', r: 14, parts: [['magnetite', 17, [4, 13], 0.18, 0.4, 0, 1]],
      text: 'In 2020 chemists left hydrogen and carbon dioxide overnight in hot alkaline water with grains of magnetite, greigite and awaruite. In the morning there was formate, acetate and pyruvate in it: the first steps of your own metabolism, without a single enzyme.',
    },
    {
      id: 'roses', name: 'The brucite roses', r: 15, parts: [['brucite', 11, [8, 17], 0.1, 0.32, 0, 1]],
      text: 'Brucite, a hydroxide of magnesium, grows in thin plates on young chimneys, where the fluid is most alkaline. Once the vent goes cold, sea water dissolves it again.',
    },
    {
      id: 'bubbles', name: 'The empty bubbles', r: 15, parts: [['vesicle', 26, [2, 9], -0.38, 0.5, 0, 1]], larder: true,
      text: 'Fatty molecules close up into hollow bubbles by themselves. In 2019 a laboratory found that warm, salty and alkaline water like this helps them do it. A cell is more than a bubble, but it had to start with one.',
    },
  ],
  mat: [
    {
      id: 'bubble', name: 'The great bubble', r: 15, parts: [['gasbubble', 1, [21, 21], -0.36, 0.5, 0, 0], ['gasbubble', 12, [2, 8], -0.36, 0.5, 0.6, 1]],
      text: 'Oxygen from the mat, caught under a film of threads. Bubbles like this bend the layers at the tips of cone-shaped mats. Similar marks have been found in stone that is up to 2.7 billion years old.',
    },
    {
      id: 'rust', name: 'The rust bank', r: 16, parts: [['rust', 26, [3, 11], 0.2, 0.42, 0, 1]],
      text: 'The young sea was full of dissolved iron. Oxygen turned it into rust, which sank and piled up in red layers. Most of the iron and steel in use today comes from them.',
    },
    {
      id: 'gypsum', name: 'The gypsum blades', r: 17, parts: [['gypsum', 15, [11, 27], 0.06, 0.16, 0, 1]],
      text: 'Gypsum needs sulfate, and sulfate needs oxygen. Thick beds of salt and gypsum two billion years old lie under Karelia in Russia: proof in stone that the sea had changed.',
    },
    {
      id: 'purple', name: 'The purple colony', r: 13, parts: [['purple', 46, [2, 4.4], -0.34, 0, 0, 1]], floor: [-30, 4], larder: true,
      text: 'Purple sulfur bacteria use light, but they take hydrogen sulfide where others take water. So they give off no oxygen, and keep the sulfur as bright grains inside the cell.',
    },
    {
      id: 'tuft', name: 'The standing threads', r: 14, parts: [['tuft', 6, [22, 40], 0.03, 0.09, 0, 1]],
      text: 'Threads that glide get tangled, and tangles that climb towards the light become tufts and cones. Mats still build these shapes in hot springs, and cones of stone show that they did so billions of years ago.',
    },
  ],
  sand: [
    {
      id: 'vases', name: 'The vase shells', r: 17, parts: [['testate', 13, [8, 15], 0.08, 0.32, 0, 1]],
      text: 'Some amoebae live in a shell with one opening. Fossils of them, between 780 and 740 million years old, look like tiny vases. Some have a neat round hole in the side: somebody got in.',
    },
    {
      id: 'mica', name: 'The mica stack', r: 18, parts: [['mica', 9, [18, 34], 0.02, 0.2, 0, 0.9]],
      text: 'Mica splits into sheets thinner than a cell. A flake sinks slowly for its weight, so it comes to rest where the water is stillest.',
    },
    {
      id: 'heavy', name: 'The heavy sand', r: 17, parts: [['garnet', 12, [8, 15], 0.2, 0.44, 0, 1], ['zircon', 5, [9, 15], 0.1, 0.24, 0.1, 0.9]],
      text: 'Garnet, magnetite and zircon are heavier than quartz, so the waves leave them behind in dark streaks. The oldest grain of zircon known, from Jack Hills in Australia, is 4.4 billion years old, almost as old as the Earth.',
    },
    {
      id: 'snow', name: 'The fallen flake', r: 15, parts: [['snow', 7, [10, 20], -0.18, 0, 0, 0.8]], larder: true,
      text: 'Dead cells, slime and droppings stick together and sink as marine snow. Every flake is a feast, so bacteria crowd on it, and whatever eats bacteria follows them.',
    },
    {
      id: 'cysts', name: 'The sleeping cysts', r: 16, parts: [['cyst', 13, [6, 12], -0.28, 0.42, 0, 1]],
      text: 'When times are bad, some cells wrap themselves in a tough coat and wait. Coats with spines, more than 1.4 billion years old, are among the oldest fossils of complex cells.',
    },
  ],
  seafloor: [
    {
      id: 'fronds', name: 'The garden of fronds', r: 21, parts: [['grove', 17, [20, 46], 0, 0, 0, 1]],
      text: 'At Mistaken Point in Newfoundland, ash from a volcano buried a whole garden like this about 565 million years ago. It lies there today just as it stood, thousands of them on one surface of rock.',
    },
    {
      id: 'ropes', name: 'The rope thicket', r: 18, parts: [['rope', 26, [13, 27], 0.02, 0, 0, 1]], larder: true,
      text: 'Funisia grew in clumps of ropes that are all the same size, as if they had settled at the same moment. Corals do that after spawning together. It may be the oldest sign of sex in animals.',
    },
    {
      id: 'stromatolites', name: 'The stone cushions', r: 20, parts: [['stromatolite', 9, [11, 25], 0.05, 0.42, 0, 1]],
      text: 'Stromatolites are built by mats of microbes, one thin layer after another. For most of the history of life nothing else that was alive could be seen from a distance. Once animals began to graze, they became rare.',
    },
    {
      id: 'dropstones', name: 'The dropped stones', r: 19, parts: [['dropstone', 7, [9, 25], 0.22, 0.38, 0, 1]],
      text: 'Boulders from distant mountains, alone on soft mud. Icebergs carried them and let go as they melted. The last ice age before you was here about 580 million years ago.',
    },
    {
      id: 'prints', name: 'The row of prints', r: 20, parts: [['print', 5, [9.2, 9.6], 0, 0, 0, 1]],
      text: 'Something flat lay on the mat, digested it, moved on by its own length and lay down again. Rows of such prints are known from South Australia and Russia, in some cases with the animal at the end.',
    },
  ],
  cambrian: [
    {
      id: 'cups', name: 'The cup reef', r: 18, parts: [['cup', 26, [6, 18], 0.02, 0.2, 0, 1]],
      text: 'Archaeocyaths were sponges shaped like a cup inside a cup. They built the first reefs that animals ever made. After some ten to fifteen million years, almost all of them were gone.',
    },
    {
      id: 'moults', name: 'The shed armour', r: 13, parts: [['moult', 26, [2.4, 5.6], -0.02, 0, 0, 1]],
      text: 'To grow, a trilobite had to climb out of its shell and wait, soft and helpless, for the next one to harden. Most trilobites in museums are not dead animals but clothes they left behind.',
    },
    {
      id: 'carcass', name: 'The dead giant', r: 17, parts: [['carcass', 1, [36, 36], -0.05, 0.06, 0, 0]], larder: true,
      text: 'A dead Anomalocaris feeds the neighbourhood for days. Soft bodies almost never last. The few we know were buried by a mudslide before anyone could eat them.',
    },
    {
      id: 'spires', name: 'The sponge forest', r: 20, parts: [['spire', 24, [15, 33], 0.05, 0.06, 0, 1]],
      text: 'Sponges were the tallest things on the Cambrian sea floor. They pump water through their walls and keep what is edible. Between them the current is slow, and small animals find shelter.',
    },
    {
      id: 'slide', name: 'The mudslide', r: 18, parts: [['rock', 12, [6, 15], 0.24, 0.36, 0, 1]],
      text: 'Now and then the edge of the shelf gives way, and mud buries everything below within minutes. The fossils of Chengjiang and of the Burgess Shale are the victims of such slides, down to their eyes and guts.',
    },
  ],
  reef: [
    {
      id: 'head', name: 'The old coral head', r: 21, parts: [['dome', 1, [36, 36], 0.03, 0.42, 0, 0], ['dome', 7, [6, 13], 0.02, 0.42, 0.8, 1]],
      text: 'Corals like these grew by about a centimetre a year, often by less. A head this size is hundreds of years old, and every animal on it lives on the houses of its ancestors.',
    },
    {
      id: 'shells', name: 'The shell bed', r: 17, parts: [['orthocone', 34, [4, 15], -0.03, 0, 0, 1]],
      text: 'Straight shells of nautiloids, relatives of squid. When the animals died the shells sank, and the current lined them up. In Morocco whole beds of them are cut and polished into table tops.',
    },
    {
      id: 'lilies', name: 'The lily meadow', r: 20, parts: [['crinoid', 40, [7, 17], 0.01, 0, 0, 1]], larder: true,
      text: 'Sea lilies stood in meadows of thousands. Their stems fell apart into rings after death, so many of them that whole layers of limestone consist of little else.',
    },
    {
      id: 'skull', name: 'The fallen tyrant', r: 19, parts: [['skull', 1, [34, 34], 0, 0.09, 0, 0]], larder: true,
      text: 'Only the head and shoulders of Dunkleosteus were armoured, and only they became fossils. The rest rotted away, so its length is still a matter of debate. It was long put at up to ten metres. A study from 2023 makes it about 3.4.',
    },
    {
      id: 'wreck', name: 'The sunken trees', r: 18, parts: [['driftwood', 5, [20, 33], 0.0, 0.06, 0, 0.8]],
      text: 'The first forests stood about 385 million years ago, and rivers carried their trunks out to sea. Some have been found with sea lilies still attached, which had hung from them as they drifted.',
    },
  ],
  delta: [
    {
      id: 'pool', name: 'The drying pool', r: 13, parts: [['stranded', 12, [1.3, 3.2], -0.06, 0, 0, 0.9]], floor: [-1.5, 0.35], larder: true,
      text: 'Pools shrink when the rains fail. For a long time people thought that legs evolved for walking from one pool to the next. The fossils say otherwise: legs came first, in the water, and only later proved useful on land.',
    },
    {
      id: 'jam', name: 'The log jam', r: 16, parts: [['log', 6, [18, 31], 0.03, 0.05, 0, 0.8]], floor: [-9, -2.4],
      text: 'Trunks lie where the last flood left them. Behind them the water is slow and dark, full of twigs and leaves: a bad place to swim fast, and a good one for a body that can push itself along with its fins.',
    },
    {
      id: 'bar', name: 'The boulder bar', r: 15, parts: [['boulder', 13, [3, 10], 0.24, 0.36, 0, 1]], floor: [-7, -1.2],
      text: 'Only the strongest floods move stones of this size. The rest of the time they lie still, break the current, and give cover to whoever is small.',
    },
    {
      id: 'grove', name: 'The old grove', r: 20, parts: [['trunk', 13, [38, 60], 0.02, 0.03, 0, 1]], floor: [3, 9.5],
      text: 'Archaeopteris had the wood of a conifer and the leaves of a fern. Its roots went deep, broke rock into soil and washed plant food into the rivers. The air changed, and so did the sea.',
      instead: { lineage: 'arachnid', name: 'The Prototaxites grove', text: 'The tallest things on land, up to eight metres high, in a world where plants reach no higher than a knee. They had no leaves and no roots, and what they were has been argued about for more than 150 years.' },
    },
    {
      id: 'spring', name: 'The hot spring', r: 14, parts: [['sinter', 1, [19, 19], 0.03, 0.34, 0, 0], ['sinter', 9, [3, 7.5], 0.08, 0.34, 0.78, 1.15], ['stalk', 36, [1.6, 3.4], 0, 0, 0.75, 1.2]], floor: [1, 4.6],
      text: 'At Rhynie in Scotland a spring like this one flooded its banks 407 million years ago with hot water full of silica. It turned plants, springtails and relatives of spiders into stone so fast that single cells can still be seen.',
    },
  ],
};

export const placeOf = (id: string): Place | undefined => Object.values(PLACES).flat().find((p) => p.id === id);
/** Name and story of a place as this line finds it. */
export function describe(p: Place, lineage: LineageId): { name: string; text: string } {
  return p.instead?.lineage === lineage ? p.instead : p;
}
