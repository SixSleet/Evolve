import type { Family } from '../sim/heritage';
import type { EndingId } from '../sim/lineages';
import type { LineageId } from '../sim/trees';
import { svg } from './dom';
import sheet from './glyphs.svg?url';

/**
 * A picture for every mutation. The drawings are from game-icons.net (CC BY 3.0), by Lorc, Delapouite and others.
 * `npm run glyphs` puts the ones named here into glyphs.svg. A number after @ turns the drawing.
 */
export const GLYPHS: Record<LineageId, Record<string, string>> = {
  luca: {
    hyd2: 'molecule', hydFast: 'power-lightning', hydScarce: 'magnet', carbon: 'nested-hexagons', granules: 'grouped-drops', photosystem: 'sunbeams',
    etherLipids: 'linked-rings', esterLipids: 'bubbles', tetraether: 'shieldcomb', sLayer: 'crystal-growth', murein: 'brick-wall',
    pili: 'floating-tentacles', archaellum: 'whiplash', flagellum: 'boat-propeller', chemo: 'echo-ripples', skeleton: 'circle-cage',
    crispr: 'virus', repair: 'dna1', mutator: 'breaking-chain', ribosomes: 'gears',
    gyrase: 'twirl-center', sulfur: 'gas-stove', clasps: 'padlock', lamp: 'candle-light',
    sticky: 'honey-jar',
  },
  archaeon: {
    actin: 'rope-coil', arms: 'interlaced-tentacles', escrt: 'scissors', coat: 'honeycomb', tubulin: 'straight-pipe',
    syntrophy: 'divided-spiral', peptides: 'gooey-molecule', sugars: 'sugar-cane', slow: 'snail',
    sod: 'lightning-dome', catalase: 'boiling-bubbles', aerophobe: 'radar-sweep', breathe: 'bubbles',
    histones: 'wire-coil', hoard: 'dna2', antiviral: 'virus',
    dormant: 'night-sleep', saltIn: 'salt-shaker', purple: 'sunset',
    glycans: 'cotton-flower', bridges: 'rope-bridge', hooks: 'grapple',
  },
  cyano: {
    antenna: 'sun-radiations', carboxysome: 'nested-hexagons', clock: 'solar-time', lens: 'microscope-lens',
    filament: 'pearl-necklace', tiny: 'scissors', vesicles: 'bubbles',
    sunscreen: 'eclipse-flare', carotenoids: 'carrot', slime: 'dripping-goo', toxin: 'poison-cloud',
    nitrogen: 'atom', copies: 'dna2', leaky: 'dripping-honey', survive: 'egg-defense',
    handOver: 'hand', blueLight: 'light-bulb', thrifty: 'feather', glide: 'trail', heterocyst: 'cage',
    chalk: 'stone-pile', parcels: 'cardboard-box', grains: 'grain', microcins: 'poison-bottle',
  },
  protist: {
    whip: 'whiplash', pseudopods: 'slow-blob', cilia: 'eyelashes',
    collar: 'funnel', mouth: 'worm-mouth', lysosome: 'acid-blob', mitochondria: 'power-lightning', stolen: 'solid-leaf',
    shell: 'fish-scales', harpoons: 'harpoon-chain', sterols: 'shieldcomb', cyst: 'egg-pod',
    sex: 'hearts', signals: 'chat-bubble', glue: 'gooey-molecule', matrix: 'mesh-network',
    kinase: 'radio-tower', twoNuclei: 'eclipse', glass: 'glass-ball', oil: 'oil-drum',
    loops: 'snake-spiral', alarm: 'ringing-alarm', rosette: 'flower-emblem', punch: 'drill',
  },
  alga: {
    chlB: 'solid-leaf', pyrenoid: 'nested-hexagons', eyespot: 'eyeball', starch: 'wheat',
    twin: 'whiplash', cellulose: 'brick-wall', clump: 'raspberry', joined: 'honeycomb', apical: 'sprout', rolling: 'mesh-ball',
    soma: 'family-tree', screen: 'eclipse-flare', bitter: 'tongue', scavenge: 'magnet', eggs: 'egg-clutch', zygote: 'spiked-ball',
    cutin: 'drop', fungus: 'mushrooms', inversion: 'recycle', lichen: 'rock', ribitol: 'sugar-cane', dryOut: 'desert',
    valve: 'valve', vitamins: 'medicines',
  },
  animal: {
    bilateral: 'earth-worm', radial: 'sea-star', stingers: 'thorny-tentacle', medusa: 'jellyfish', cuticle: 'layered-armor', segments: 'caterpillar', legs: 'centipede', notochord: 'spinal-coil',
    rasp: 'lamprey-mouth', gut: 'stomach', nerves: 'lightning-branches', eyespots: 'eyeball', muscle: 'biceps', blocks: 'fishbone',
    burrow: 'dig-hole', flat: 'leaf-skeleton', blood: 'drop',
    nerveCord: 'spine-arrow', gillSlits: 'fish-scales', hox: 'dna1', balance: 'scales', guests: 'three-leaves',
    slime: 'dripping-goo', young: 'plant-seed', crowd: 'backup', microrna: 'lever',
  },
  chordate: {
    tailfin: 'whale-tail@90', keel: 'shark-fin', shoal: 'school-of-fish', heart: 'heart-organ',
    lensEye: 'eyeball', ear: 'sound-waves', brain: 'brain',
    crest: 'lightning-tree', arches: 'ribcage', jaws: 'shark-jaws', filter: 'funnel',
    doubling: 'dna2', bone: 'fish-scales', mucus: 'gooey-impact', countershade: 'eclipse',
    pairedFins: 'manta-ray', tunic: 'cloak', settle: 'anchor', sucker: 'lamprey-mouth', toothTongue: 'tongue',
    memory: 'archive-research', throatTeeth: 'fangs', pouch: 'swap-bag',
  },
  arthropod: {
    biramous: 'feather', graspers: 'grasping-claws', mandibles: 'insect-jaws', legbases: 'spikes', flaps: 'paddles',
    calcite: 'trilobite', enroll: 'swirled-shell', spines: 'spiked-shell', moult: 'beetle-shell',
    compound: 'octogonal-eye', antennae: 'long-antennae-bug', headshield: 'bordered-shield',
    plough: 'dig-hole', giant: 'resize', blueBlood: 'drop', bookGills: 'open-book',
    larva: 'shrimp', gillLobes: 'feathered-wing', stoneEyes: 'cut-diamond',
    wave: 'wavy-chains', queue: 'footsteps', spring: 'spring', splicing: 'film-strip',
  },
  fish: {
    innerBone: 'fishbone', cartilage: 'broken-bone', denticles: 'fish-scales', plates: 'layered-armor', antibodies: 'healing-shield',
    rayFins: 'tropical-fish', lobeFins: 'skeletal-hand', crescent: 'whale-tail@90', myelin: 'lightning-arc',
    airSac: 'bubbles', lungs: 'lungs', swimBladder: 'life-buoy', bigGills: 'ribcage',
    toothRows: 'shark-jaws', electro: 'electric', suction: 'angler-fish',
    armBones: 'arm', splitHeart: 'heart-organ', liver: 'liver', shootJaws: 'shark-jaws', thinScales: 'fish-scales',
    redMuscle: 'leg', team: 'three-friends', fat: 'muscle-fat', again: 'duality',
  },
  scorpion: {
    pincers: 'crab-claw', spinyArms: 'spiked-tentacle', telson: 'spiked-tail', venom: 'scorpion-tail',
    paddles: 'paddles', walkers: 'crab', slits: 'static-waves', sharpEyes: 'hunter-eyes',
    gillTracts: 'bubbles', bookLungs: 'open-book', chamber: 'oyster',
    waxy: 'honeycomb', colossus: 'resize', compact: 'convergence-target', mottled: 'chameleon-glyph', thick: 'layered-armor',
    toeClaws: 'claws', clawTeeth: 'insect-jaws', combs: 'comb', river: 'river',
    rudder: 'ship-wheel', hunger: 'hourglass', clots: 'bandage-roll', company: 'meeple-circle', doubled: 'twin-shell',
  },
  tetrapod: {
    wrist: 'paw-print', digits: 'skeletal-hand', hips: 'pelvis-bone', eel: 'eel', finTail: 'whale-tail@90',
    ribs: 'ribcage', throatPump: 'frog', spiracles: 'wind-hole', noGills: 'lungs',
    neck: 'spinal-coil', topEyes: 'evil-eyes', snout: 'croc-jaws', stapes: 'sound-waves',
    keratin: 'dorsal-scales', moistSkin: 'salamander', urea: 'kidneys',
    amnion: 'big-egg', metamorph: 'transform', tongue: 'lizard-tongue', cocoon: 'sleeping-bag', toothPlates: 'tooth',
    thirdEye: 'third-eye', regrow: 'regeneration', voice: 'sonic-shout', tusks: 'walrus-head', bladder: 'waterskin', jumping: 'frog-foot',
  },
  arachnid: {
    stance: 'long-legged-spider', hydraulic: 'water-bolt', claws: 'claws',
    sealedLungs: 'open-book', tubes: 'lightning-branches', wax: 'honeycomb', dryWaste: 'crystal-cluster',
    hairs: 'hair-strands', soup: 'acid-blob', fangs: 'fangs', stinger: 'scorpion-tail', silk: 'spider-web',
    packets: 'grouped-drops', brood: 'egg-clutch', tough: 'beetle-shell', big: 'resize',
    web: 'angular-spider', pedipalps: 'crab-claw', glow: 'aura', oneBody: 'spider-alt', dropLeg: 'leg', stink: 'poison-gas',
    defensins: 'antibody', tolerance: 'peace-dove',
  },
};
/** One picture for each family of genes. */
const STRANDS: Record<Family, string> = {
  sense: 'eyeball', move: 'whiplash', cover: 'layered-armor', power: 'power-lightning', guard: 'healing-shield', bond: 'linked-rings', hunt: 'fangs', store: 'honey-jar', copy: 'dna2',
};

/** One for everything alive today that a line can end up as. */
export const ENDS: Record<EndingId, string> = {
  vents: 'smoking-volcano', mud: 'swamp', salt: 'salt-shaker', drifters: 'own-drifters', mats: 'stone-stack', ciliates: 'own-ciliate', diatoms: 'own-diatom', plants: 'oak', volvox: 'own-volvox', lichens: 'own-lichen',
  jellies: 'jellyfish', lampreys: 'lamprey-mouth', squirts: 'own-squirt', insects: 'dragonfly', trilobites: 'trilobite', sharks: 'shark-bite', rayfins: 'clownfish', giants: 'own-giant', sweepers: 'own-sweeper',
  tetrapods: 'gecko', amphibians: 'frog', rivers: 'eel', landArthropods: 'hanging-spider', scorpions: 'scorpion', harvestmen: 'long-legged-spider',
};

const draw = (name: string): SVGSVGElement => {
  const [id, turn] = name.split('@');
  return svg('svg', { viewBox: '0 0 512 512', class: 'glyph', 'aria-hidden': 'true' }, svg('use', { href: `${sheet}#${id}`, ...(turn ? { transform: `rotate(${turn} 256 256)` } : {}) }));
};
/** Out of sight on the page from the start. The browser keeps the sheet for as long as something on the page uses it, so later drawings are there at once. */
export function keepGlyphs(): SVGSVGElement {
  const el = draw('dna1');
  el.style.cssText = 'position:absolute;width:1px;height:1px;opacity:0;pointer-events:none';
  return el;
}
export const glyph = (lineage: LineageId, id: string): SVGSVGElement => draw(GLYPHS[lineage][id] ?? 'dna1');
/** One out of the sheet by its own name. */
export const picture = (name: string): SVGSVGElement => draw(name);
export const strandGlyph = (f: Family): SVGSVGElement => draw(STRANDS[f]);
export const endGlyph = (id: EndingId): SVGSVGElement => draw(ENDS[id]);
export { STRANDS, sheet as GLYPH_SHEET };
