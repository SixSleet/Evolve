/** Nine families of genes. Every mutation belongs to one of them, from the first cell to the last. */
import { allTold } from '../lang';
import type { LineageId } from './trees';

export const FAMILY_IDS = ['sense', 'move', 'cover', 'power', 'guard', 'bond', 'hunt', 'store', 'copy'] as const;
export type Family = (typeof FAMILY_IDS)[number];

export const FAMILIES = allTold<Family, { name: string; what: string }>({
  sense: { name: 'Senses', what: 'taste, touch, sight and nerves' },
  move: { name: 'Movement', what: 'whips, muscles, fins and legs' },
  cover: { name: 'Cover', what: 'membranes, walls, shells and skin' },
  power: { name: 'Energy', what: 'more out of light, food and air' },
  guard: { name: 'Defence', what: 'repair, and resistance to germs and poison' },
  bond: { name: 'Togetherness', what: 'holding on to others and sharing with them' },
  hunt: { name: 'Weapons', what: 'gripping, biting and poisoning' },
  store: { name: 'Thrift', what: 'stores, and a life on little' },
  copy: { name: 'Genome', what: 'copying, shuffling and switching genes' },
}, 'name', 'what');

/** Which family each mutation belongs to. */
const TAGS: Record<LineageId, Partial<Record<Family, string>>> = {
  luca: {
    sense: 'chemo lamp', move: 'skeleton archaellum flagellum', cover: 'etherLipids esterLipids sLayer murein', power: 'hyd2 carbon photosystem hydFast sulfur',
    guard: 'crispr repair clasps tetraether', bond: 'sticky', hunt: 'pili', store: 'granules hydScarce', copy: 'mutator ribosomes gyrase',
  },
  archaeon: {
    sense: 'aerophobe purple', move: 'actin tubulin', cover: 'coat glycans', power: 'peptides breathe', guard: 'sod catalase antiviral saltIn',
    bond: 'syntrophy bridges', hunt: 'arms hooks', store: 'sugars slow dormant', copy: 'escrt histones hoard',
  },
  cyano: {
    sense: 'clock lens', move: 'vesicles glide', cover: 'slime chalk', power: 'antenna carboxysome nitrogen blueLight', guard: 'sunscreen carotenoids survive',
    bond: 'leaky filament heterocyst parcels', hunt: 'toxin microcins', store: 'thrifty grains', copy: 'copies handOver tiny',
  },
  protist: {
    sense: 'signals loops', move: 'whip pseudopods cilia', cover: 'sterols shell glass', power: 'lysosome mitochondria stolen', guard: 'alarm',
    bond: 'glue matrix rosette', hunt: 'collar mouth harpoons punch', store: 'cyst oil', copy: 'sex kinase twoNuclei',
  },
  alga: {
    sense: 'eyespot', move: 'twin rolling inversion', cover: 'cellulose zygote cutin', power: 'chlB pyrenoid', guard: 'screen dryOut valve',
    bond: 'joined clump lichen fungus vitamins', hunt: 'bitter', store: 'starch scavenge ribitol', copy: 'eggs apical soma',
  },
  animal: {
    sense: 'nerves eyespots nerveCord balance', move: 'muscle burrow notochord blocks legs medusa', cover: 'cuticle slime', power: 'gut blood gillSlits', guard: 'young',
    bond: 'radial guests crowd', hunt: 'rasp stingers', store: 'flat', copy: 'bilateral segments hox microrna',
  },
  chordate: {
    sense: 'lensEye ear brain', move: 'tailfin keel pairedFins', cover: 'countershade tunic bone', power: 'heart arches filter', guard: 'mucus memory',
    bond: 'shoal', hunt: 'jaws sucker toothTongue throatTeeth', store: 'settle pouch', copy: 'crest doubling',
  },
  arthropod: {
    sense: 'compound antennae stoneEyes', move: 'flaps wave', cover: 'headshield calcite spines', power: 'biramous blueBlood bookGills gillLobes', guard: 'moult enroll',
    bond: 'queue', hunt: 'graspers legbases mandibles spring', store: 'plough giant', copy: 'larva splicing',
  },
  fish: {
    sense: 'myelin electro', move: 'lobeFins armBones crescent rayFins redMuscle', cover: 'plates denticles thinScales', power: 'airSac bigGills lungs splitHeart', guard: 'antibodies',
    bond: 'team', hunt: 'suction toothRows shootJaws', store: 'innerBone cartilage liver swimBladder fat', copy: 'again',
  },
  scorpion: {
    sense: 'slits sharpEyes combs', move: 'walkers toeClaws paddles rudder', cover: 'mottled chamber waxy thick', power: 'gillTracts bookLungs', guard: 'river clots',
    bond: 'company', hunt: 'telson venom pincers clawTeeth spinyArms', store: 'compact colossus hunger', copy: 'doubled',
  },
  tetrapod: {
    sense: 'neck stapes topEyes thirdEye', move: 'wrist digits hips eel finTail', cover: 'ribs keratin amnion', power: 'throatPump spiracles moistSkin', guard: 'regrow',
    bond: 'voice', hunt: 'tongue snout toothPlates tusks', store: 'noGills urea cocoon bladder', copy: 'metamorph jumping',
  },
  arachnid: {
    sense: 'hairs web glow', move: 'stance hydraulic claws', cover: 'wax tough oneBody', power: 'sealedLungs tubes', guard: 'dropLeg stink defensins',
    bond: 'silk brood tolerance', hunt: 'soup fangs stinger pedipalps', store: 'dryWaste big', copy: 'packets',
  },
};
const FAMILY_OF = Object.fromEntries((Object.entries(TAGS) as [LineageId, Partial<Record<Family, string>>][]).map(([l, t]) =>
  [l, Object.fromEntries((Object.entries(t) as [Family, string][]).flatMap(([f, ids]) => ids.split(' ').map((id) => [id, f])))])) as Record<LineageId, Record<string, Family>>;
export const familyOf = (lineage: LineageId, id: string): Family => FAMILY_OF[lineage][id]!;

/** The gene each family hands on to a new stage. */
const H = (sense: string, move: string, cover: string, power: string, guard: string, bond: string, hunt: string, store: string, copy: string): Record<Family, string> => ({ sense, move, cover, power, guard, bond, hunt, store, copy });
export const HEIRS: Record<Exclude<LineageId, 'luca'>, Record<Family, string>> = {
  archaeon: H('aerophobe', 'actin', 'glycans', 'peptides', 'sod', 'bridges', 'hooks', 'sugars', 'histones'),
  cyano: H('lens', 'vesicles', 'chalk', 'antenna', 'sunscreen', 'parcels', 'microcins', 'grains', 'copies'),
  protist: H('loops', 'whip', 'sterols', 'mitochondria', 'alarm', 'rosette', 'punch', 'cyst', 'sex'),
  alga: H('eyespot', 'twin', 'cellulose', 'chlB', 'valve', 'vitamins', 'bitter', 'starch', 'eggs'),
  animal: H('nerves', 'muscle', 'slime', 'blood', 'young', 'crowd', 'rasp', 'flat', 'microrna'),
  chordate: H('ear', 'tailfin', 'countershade', 'heart', 'memory', 'shoal', 'throatTeeth', 'pouch', 'doubling'),
  arthropod: H('compound', 'wave', 'headshield', 'blueBlood', 'moult', 'queue', 'spring', 'plough', 'splicing'),
  fish: H('myelin', 'redMuscle', 'plates', 'airSac', 'antibodies', 'team', 'suction', 'fat', 'again'),
  scorpion: H('slits', 'rudder', 'mottled', 'gillTracts', 'clots', 'company', 'telson', 'hunger', 'doubled'),
  tetrapod: H('thirdEye', 'wrist', 'ribs', 'throatPump', 'regrow', 'voice', 'tusks', 'bladder', 'jumping'),
  arachnid: H('hairs', 'stance', 'wax', 'tubes', 'defensins', 'tolerance', 'soup', 'dryWaste', 'packets'),
};

/** Every class grows out of two families. */
export const ROOTS: Record<LineageId, Record<string, [Family, Family]>> = {
  luca: { toArchaeon: ['move', 'copy'], toCyano: ['power', 'sense'], toVents: ['guard', 'store'] },
  archaeon: { toProtist: ['move', 'hunt'], toMud: ['store', 'cover'], toSalt: ['power', 'guard'] },
  cyano: { toAlga: ['bond', 'guard'], toDrifters: ['store', 'power'], toMats: ['cover', 'move'] },
  protist: { toAnimal: ['bond', 'copy'], toCiliates: ['move', 'hunt'], toDiatoms: ['power', 'cover'] },
  alga: { toPlants: ['cover', 'copy'], toVolvox: ['move', 'bond'], toLichens: ['store', 'guard'] },
  animal: { toChordate: ['move', 'sense'], toArthropod: ['cover', 'copy'], toJellies: ['hunt', 'bond'] },
  chordate: { toFish: ['hunt', 'power'], toSquirts: ['store', 'cover'], toLampreys: ['guard', 'sense'] },
  arthropod: { toScorpion: ['hunt', 'power'], toInsects: ['sense', 'copy'], toTrilobites: ['cover', 'guard'] },
  fish: { toTetrapod: ['move', 'power'], toSharks: ['hunt', 'sense'], toRayfins: ['store', 'copy'] },
  scorpion: { toArachnid: ['cover', 'power'], toGiants: ['hunt', 'sense'], toSweepers: ['store', 'move'] },
  tetrapod: { toLand: ['cover', 'sense'], toAmphibians: ['power', 'copy'], toRivers: ['store', 'hunt'] },
  arachnid: { toLandArthropods: ['bond', 'sense'], toScorpions: ['hunt', 'cover'], toHarvestmen: ['guard', 'move'] },
};
