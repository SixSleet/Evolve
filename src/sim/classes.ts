import { told } from '../lang';

/**
 * Every line can become one of three things. Each class is a way through the web of DNA with one mutation that
 * decides it (`sign`): taking it closes the other two. The path ends in a transition of the same id as `road`.
 */
export interface Class {
  road: string;
  name: string;
  /** What you evolve into. */
  becomes: string;
  text: string;
  sign: string;
  /** The mutations of this path. Those after the sign only make sense with it. */
  steps: string[];
}

const c = (road: string, name: string, becomes: string, sign: string, steps: string, text: string): Class => told({ road, name, becomes, sign, steps: steps.split(' '), text }, 'name', 'becomes', 'text');

export const CLASSES: Record<string, Class[]> = {
  luca: [
    c('toArchaeon', 'Archaeon', 'Asgard archaea', 'etherLipids', 'etherLipids tetraether sLayer skeleton archaellum', 'A tough membrane, a flexible skeleton and a slow life in the mud. This road leads to every cell with a nucleus.'),
    c('toCyano', 'Light eater', 'Cyanobacteria', 'esterLipids', 'esterLipids murein photosystem flagellum lamp', 'A soft membrane behind a firm wall, and pigments that turn light into food. This road leads to green plants.'),
    c('toVents', 'Heat lover', 'The life of hot springs', 'gyrase', 'gyrase hydFast hydScarce sulfur clasps', 'You stay where life began and master it. Nothing else can stand the heat you live in.'),
  ],
  archaeon: [
    c('toProtist', 'Embracer', 'Cells with a nucleus', 'arms', 'arms escrt tubulin hoard', 'Long arms that reach around others. One day you take somebody in and do not digest it.'),
    c('toMud', 'Slow liver', 'Archaea of the deep sea floor', 'coat', 'coat slow syntrophy dormant', 'A hard coat, a neighbour to trade with, and all the time in the world.'),
    c('toSalt', 'Oxygen breather', 'The archaea of salt lakes', 'breathe', 'breathe saltIn purple', 'You learn to burn the new poison yourself, and move to brine where nobody follows.'),
  ],
  cyano: [
    c('toAlga', 'Guest', 'Chloroplasts', 'survive', 'survive leaky handOver', 'You let yourself be swallowed, pay rent in sugar, and never leave.'),
    c('toDrifters', 'Drifter', 'The smallest cells that live on light', 'tiny', 'tiny blueLight thrifty', 'You throw out every gene you can spare and fill the open ocean.'),
    c('toMats', 'Mat builder', 'Stromatolites', 'filament', 'filament slime glide heterocyst', 'Threads, slime and sand, layer on layer, until you are a rock that lives.'),
  ],
  protist: [
    c('toAnimal', 'Colony builder', 'Animals', 'glue', 'glue matrix collar signals kinase', 'Cells that hold on to each other, talk, and share the work.'),
    c('toCiliates', 'Ciliate', 'Paramecium and its kin', 'cilia', 'cilia mouth harpoons twoNuclei', 'One cell with thousands of oars, a throat and weapons. As complex as a single cell gets.'),
    c('toDiatoms', 'Sun thief', 'Diatoms and kelp', 'stolen', 'stolen shell glass oil', 'You keep the chloroplasts of your prey and stop hunting.'),
  ],
  alga: [
    c('toPlants', 'Shore plant', 'Land plants', 'joined', 'joined apical zygote cutin fungus', 'Cells joined by doors, growing from the tip, sealed against the dry air.'),
    c('toVolvox', 'Rolling colony', 'Volvox', 'rolling', 'rolling clump soma inversion', 'A hollow ball of swimmers that rolls through ponds towards the light.'),
    c('toLichens', 'Fungus partner', 'Lichens', 'lichen', 'lichen screen ribitol dryOut', 'A fungus builds the house, you do the cooking. Together you can live on bare rock.'),
  ],
  animal: [
    c('toChordate', 'Swimmer', 'Animals with a backbone', 'notochord', 'notochord blocks nerveCord gillSlits', 'A springy rod to bend against. This road leads to fish, and to you.'),
    c('toArthropod', 'Walker', 'Arthropods', 'cuticle', 'cuticle segments legs hox', 'A skin that hardens, a body in segments, and a pair of legs for each.'),
    c('toJellies', 'Stinger', 'Jellyfish and corals', 'radial', 'radial stingers medusa balance guests', 'No front, no back, no brain, and harpoons on every side.'),
  ],
  chordate: [
    c('toFish', 'Jawed hunter', 'Jawed fish', 'jaws', 'arches jaws pairedFins bone', 'A gill arch folds forward and bites. Nearly everything with a backbone comes from here.'),
    c('toSquirts', 'Settler', 'Sea squirts', 'filter', 'filter tunic settle', 'You swim as a child, choose a rock, and never move again.'),
    c('toLampreys', 'Sucker', 'Lampreys and hagfish', 'sucker', 'sucker mucus toothTongue', 'No jaws, and no need for them. You hold on and rasp.'),
  ],
  arthropod: [
    c('toScorpion', 'Claw hunter', 'Sea scorpions', 'graspers', 'graspers legbases bookGills giant', 'Front limbs that seize. This road leads to sea scorpions and spiders.'),
    c('toInsects', 'Jaw maker', 'Crabs, shrimps and insects', 'mandibles', 'mandibles antennae flaps larva gillLobes', 'A pair of legs becomes jaws. More animal species take this road than all others together.'),
    c('toTrilobites', 'Stone back', 'Trilobites', 'calcite', 'calcite enroll spines stoneEyes', 'You wear a shell of rock, see through crystal, and roll up when it gets dangerous.'),
  ],
  fish: [
    c('toTetrapod', 'Air breather', 'The first four-legged animals', 'lobeFins', 'lobeFins lungs armBones splitHeart', 'Fins with bones in them, and lungs that work. This road leads out of the water.'),
    c('toSharks', 'Shark', 'Sharks and rays', 'cartilage', 'cartilage toothRows denticles electro crescent liver', 'Light, fast and never short of teeth. You outlive the dinosaurs without changing much.'),
    c('toRayfins', 'Ray-finned fish', 'Nearly every fish there is', 'rayFins', 'rayFins swimBladder shootJaws thinScales', 'Fins like fans, a float, and jaws that shoot forward.'),
  ],
  scorpion: [
    c('toArachnid', 'Shore walker', 'Arachnids', 'walkers', 'walkers bookLungs chamber waxy compact toeClaws', 'Strong legs, small bodies, and gills folded away from the dry air.'),
    c('toGiants', 'Giant hunter', 'The largest arthropods that ever lived', 'pincers', 'pincers colossus paddles sharpEyes clawTeeth', 'Two and a half metres of armour, with claws longer than a human arm.'),
    c('toSweepers', 'Mud sweeper', 'Hibbertopterus', 'spinyArms', 'spinyArms thick combs river', 'You comb the river bed for small things, and carry your weight from pool to pool.'),
  ],
  tetrapod: [
    c('toLand', 'Dry walker', 'Reptiles, birds and mammals', 'keratin', 'keratin neck stapes urea amnion', 'Horny skin and an egg that holds its own pond. You no longer need the water.'),
    c('toAmphibians', 'Amphibian', 'Frogs, newts and salamanders', 'moistSkin', 'moistSkin topEyes metamorph tongue', 'Born in the water, grown up on land, breathing through the skin in both.'),
    c('toRivers', 'River lurker', 'Lungfish', 'eel', 'eel finTail snout cocoon toothPlates', 'You keep your lungs and give up on walking. When the river dries, you sleep.'),
  ],
  arachnid: [
    c('toLandArthropods', 'Weaver', 'Spiders', 'silk', 'silk fangs claws web', 'Silk for the eggs, for the house, and at last for the trap.'),
    c('toScorpions', 'Tail fighter', 'Scorpions', 'stinger', 'stinger brood tough pedipalps glow', 'Claws in front, poison behind, and the young on your back.'),
    c('toHarvestmen', 'Long-legged walker', 'Harvestmen', 'oneBody', 'oneBody dropLeg stink', 'One round body on stilts. You walk away from trouble and leave a leg behind.'),
  ],
};

/** The class a genome has decided on, if any. */
export const classOf = (lineage: string, genome: readonly string[]): Class | null => CLASSES[lineage]?.find((k) => genome.includes(k.sign)) ?? null;
export const classTo = (lineage: string, road: string): Class | null => CLASSES[lineage]?.find((k) => k.road === road) ?? null;
