import { say } from '../lang';
import type { Family } from './heritage';
import type { EndingId } from './lineages';

/** A real species at the end of a line. The two gene families it owes most to decide which one a line becomes. */
export interface Kin {
  id: string;
  name: string;
  latin: string;
  by: [Family, Family];
  text: string;
}
const k = (name: string, latin: string, a: Family, b: Family, text: string): Kin => ({ id: latin.toLowerCase().replace(/[^a-z]+/g, '-'), name: say(name), latin, by: [a, b], text: say(text) });

export const KIN: Record<EndingId, Kin[]> = {
  tetrapods: [
    k('Barn owl', 'Tyto alba', 'sense', 'move', 'It catches a mouse in complete darkness, by ear alone.'),
    k('Peregrine falcon', 'Falco peregrinus', 'move', 'hunt', 'Nothing alive is faster: over 300 kilometres an hour in a dive.'),
    k('Pangolin', 'Smutsia temminckii', 'cover', 'store', 'It wears overlapping scales of horn, and rolls up when a lion comes.'),
    k('Leatherback turtle', 'Dermochelys coriacea', 'cover', 'move', 'Its shell is like leather, and it crosses whole oceans for jellyfish.'),
    k('Bee hummingbird', 'Mellisuga helenae', 'power', 'move', 'The smallest bird there is, with a heart that beats a thousand times a minute.'),
    k('Blue whale', 'Balaenoptera musculus', 'power', 'store', 'The largest animal that has ever lived. It feeds on krill no longer than your finger.'),
    k('Naked mole-rat', 'Heterocephalus glaber', 'guard', 'bond', 'It lives underground in large families, hardly ever gets cancer, and lives more than 30 years.'),
    k('African elephant', 'Loxodonta africana', 'bond', 'sense', 'The oldest mother leads the family, and remembers where the water is.'),
    k('Human', 'Homo sapiens', 'bond', 'copy', 'It shares food, work and stories, and asks where it came from.'),
    k('Tiger', 'Panthera tigris', 'hunt', 'sense', 'It hunts alone, by night, and brings down animals far heavier than itself.'),
    k('Dromedary', 'Camelus dromedarius', 'store', 'cover', 'It lives on the fat in its hump, and drinks a hundred litres at one go.'),
    k('Emperor penguin', 'Aptenodytes forsteri', 'store', 'bond', 'Thousands of fathers stand close together through the polar night, without a meal for months.'),
    k('Tuatara', 'Sphenodon punctatus', 'store', 'sense', 'It lives for a hundred years, and has a third eye on top of its head.'),
    k('Platypus', 'Ornithorhynchus anatinus', 'copy', 'sense', 'It lays eggs, gives milk, feels electricity, and has ten sex chromosomes.'),
  ],
  amphibians: [
    k('Golden poison frog', 'Phyllobates terribilis', 'hunt', 'cover', 'One frog the size of your thumb carries enough poison for ten people.'),
    k('Axolotl', 'Ambystoma mexicanum', 'guard', 'copy', 'It never quite grows up, and grows back legs, heart and parts of its brain.'),
    k('Wood frog', 'Rana sylvatica', 'store', 'guard', 'In winter it freezes, heart and all. In spring it thaws and hops away.'),
    k('Red-eyed tree frog', 'Agalychnis callidryas', 'move', 'sense', 'It climbs with sticky toes. Its eggs feel a snake coming, and hatch early.'),
    k('Olm', 'Proteus anguinus', 'sense', 'store', 'Blind, in caves without light. It smells its way, and can wait years for a meal.'),
    k('Strawberry poison frog', 'Oophaga pumilio', 'bond', 'sense', 'The mother carries each tadpole to a pool of its own, and brings it food.'),
    k('Ringed caecilian', 'Siphonops annulatus', 'cover', 'bond', 'It digs like a worm, and lets its young eat its own skin.'),
    k('Red-backed salamander', 'Plethodon cinereus', 'power', 'cover', 'No lungs, no gills. It breathes through its damp skin alone.'),
    k('African clawed frog', 'Xenopus laevis', 'copy', 'guard', 'Its genome doubled 17 million years ago, and it still carries both halves.'),
  ],
  rivers: [
    k('West African lungfish', 'Protopterus annectens', 'store', 'guard', 'When the river dries it sleeps in a cocoon of slime, for years if it must.'),
    k('South American lungfish', 'Lepidosiren paradoxa', 'copy', 'power', 'It has the largest genome of any animal, thirty times yours.'),
    k('Australian lungfish', 'Neoceratodus forsteri', 'hunt', 'move', 'It crushes mussels with tooth plates that have not changed in 100 million years.'),
  ],
  landArthropods: [
    k('Garden spider', 'Araneus diadematus', 'sense', 'bond', 'It sits in the middle and reads the trembling of its web with eight feet.'),
    k('Portia jumping spider', 'Portia fimbriata', 'sense', 'hunt', 'It hunts other spiders, plans detours, and arrives even when it loses sight of them.'),
    k('Goliath birdeater', 'Theraphosa blondi', 'store', 'cover', 'The heaviest spider there is. Females live for twenty years.'),
    k('Wolf spider', 'Pardosa amentata', 'move', 'bond', 'It runs its prey down, and carries its young on its back.'),
    k('Sydney funnel-web', 'Atrax robustus', 'hunt', 'guard', 'Few spiders have a venom as dangerous to people.'),
    k('Diving bell spider', 'Argyroneta aquatica', 'power', 'store', 'It lives under water in a bubble of air that works like a gill.'),
    k('Trapdoor spider', 'Gaius villosus', 'guard', 'store', 'One female lived in the same burrow for 43 years.'),
    k('Peacock spider', 'Maratus volans', 'copy', 'sense', 'Every species has its own colours, and its own dance.'),
    k('Social spider', 'Anelosimus eximius', 'bond', 'store', 'Thousands share one web, and pull in the prey together.'),
    k('Spiny orb-weaver', 'Gasteracantha cancriformis', 'cover', 'sense', 'A hard shell with six red spikes. Birds find nothing soft to bite.'),
  ],
  scorpions: [
    k('Emperor scorpion', 'Pandinus imperator', 'bond', 'cover', 'Large claws, a mild sting, and families that share a burrow.'),
    k('Deathstalker', 'Leiurus quinquestriatus', 'hunt', 'move', 'Thin claws, quick legs, and one of the strongest venoms of all scorpions.'),
    k('Fat-tailed scorpion', 'Androctonus australis', 'cover', 'hunt', 'It sits out sandstorms in the open. Tiny grooves keep the sand from wearing down its shell.'),
    k('Sand scorpion', 'Smeringurus mesaensis', 'sense', 'store', 'It finds a beetle by the ripples that its steps send through the sand.'),
  ],
  harvestmen: [
    k('Common harvestman', 'Phalangium opilio', 'move', 'store', 'Eight thin legs carry it over grass and walls. It eats what it finds.'),
    k('Clustering harvestman', 'Leiobunum rotundum', 'bond', 'sense', 'By day hundreds cling together in one dark, trembling clump.'),
    k('Nest-building harvestman', 'Zygopachylus albomarginis', 'guard', 'copy', 'The father builds a nest of mud, and guards the eggs alone.'),
    k('Bunny harvestman', 'Metagryne bicolumnata', 'cover', 'power', 'Its hard back looks like the head of a rabbit. Nobody knows why.'),
  ],
  sharks: [
    k('Great hammerhead', 'Sphyrna mokarran', 'sense', 'hunt', 'With its wide head it feels the heartbeat of a ray under the sand.'),
    k('Great white shark', 'Carcharodon carcharias', 'hunt', 'power', 'Rows of new teeth for life, and muscles warmer than the sea.'),
    k('Shortfin mako', 'Isurus oxyrinchus', 'move', 'power', 'The fastest of all sharks. It leaps metres high out of the water.'),
    k('Greenland shark', 'Somniosus microcephalus', 'store', 'guard', 'It swims more slowly than you walk, and lives for centuries.'),
    k('Whale shark', 'Rhincodon typus', 'cover', 'store', 'The largest fish of all, with skin ten centimetres thick, and it eats plankton.'),
    k('Lemon shark', 'Negaprion brevirostris', 'bond', 'sense', 'It grows up in a group, learns from the others, and prefers those it knows.'),
    k('Epaulette shark', 'Hemiscyllium ocellatum', 'guard', 'move', 'It walks over the dry reef on its fins, and can last an hour without oxygen.'),
    k('Smalltooth sawfish', 'Pristis pectinata', 'copy', 'sense', 'Some of its young have no father. The egg copies itself.'),
  ],
  rayfins: [
    k('Atlantic bluefin tuna', 'Thunnus thynnus', 'move', 'power', 'Warm muscles take it across the Atlantic and back.'),
    k('Atlantic herring', 'Clupea harengus', 'bond', 'sense', 'Shoals of hundreds of millions turn as if they were one.'),
    k('Zebrafish', 'Danio rerio', 'guard', 'copy', 'It can grow back a missing piece of its heart.'),
    k('Northern pike', 'Esox lucius', 'hunt', 'move', 'It waits without moving, and then nobody sees it move.'),
    k('Yellow boxfish', 'Ostracion cubicum', 'cover', 'hunt', 'Scales grown together into a box, and poison in the slime on top.'),
    k('Four-eyed fish', 'Anableps anableps', 'sense', 'cover', 'Each eye is split in two. It sees above and below the water at once.'),
    k('Turquoise killifish', 'Nothobranchius furzeri', 'store', 'copy', 'Its eggs wait in dry mud until it rains, for years if they must.'),
    k('Zebra cichlid', 'Maylandia zebra', 'copy', 'sense', 'One of hundreds of species that arose in a single African lake.'),
    k('Electric eel', 'Electrophorus voltai', 'power', 'hunt', 'Its muscles have become a battery with 860 volts.'),
  ],
  insects: [
    k('Honey bee', 'Apis mellifera', 'bond', 'sense', 'Tens of thousands of sisters, and a dance that says where the flowers are.'),
    k('Emperor dragonfly', 'Anax imperator', 'hunt', 'sense', 'Dragonflies catch almost everything they go after.'),
    k('Peacock mantis shrimp', 'Odontodactylus scyllarus', 'hunt', 'power', 'Its clubs strike so fast that the water between them boils.'),
    k('Monarch butterfly', 'Danaus plexippus', 'move', 'store', 'It weighs half a gram, and flies 4,000 kilometres for the winter.'),
    k('Star-gazing dung beetle', 'Scarabaeus satyrus', 'sense', 'store', 'It rolls its ball in a straight line by the light of the Milky Way.'),
    k('Diabolical ironclad beetle', 'Nosoderma diabolicum', 'cover', 'guard', 'A car can drive over it, and it walks on.'),
    k('American cockroach', 'Periplaneta americana', 'guard', 'power', 'Hundreds of its genes do nothing but taste and break down poisons.'),
    k('Fruit fly', 'Drosophila melanogaster', 'copy', 'sense', 'A new generation every ten days. Much of what we know about genes, it told us.'),
    k('Antarctic krill', 'Euphausia superba', 'store', 'bond', 'Swarms you can see from space. When food is short, each of them shrinks.'),
    k('Coconut crab', 'Birgus latro', 'power', 'cover', 'It breathes air, climbs palms, and is the heaviest arthropod on land.'),
  ],
  trilobites: [
    k('Eldredgeops', 'Eldredgeops rana', 'sense', 'guard', 'It saw through lenses of solid crystal, and rolled up when it saw too much.'),
    k('Walliserops', 'Walliserops trifurcatus', 'hunt', 'cover', 'It carried a trident on its head, probably to fight for mates.'),
    k('Isotelus', 'Isotelus rex', 'store', 'move', 'The largest of them all, 70 centimetres long.'),
    k('Elrathia', 'Elrathia kingii', 'bond', 'power', 'It lived in crowds where there was hardly any oxygen, and nobody else could.'),
    k('Pseudophillipsia', 'Pseudophillipsia obtusicauda', 'guard', 'store', 'One of the last. Its kind held on until 252 million years ago.'),
    k('Dicranurus', 'Dicranurus monstrosus', 'cover', 'sense', 'Spines on every side, and two that curled like the horns of a ram.'),
  ],
  giants: [
    k('Jaekelopterus', 'Jaekelopterus rhenaniae', 'hunt', 'store', 'Two and a half metres long. No arthropod before or since was larger.'),
    k('Pterygotus', 'Pterygotus anglicus', 'sense', 'move', 'Large eyes that looked ahead, and claws to match.'),
    k('Slimonia', 'Slimonia acuminata', 'move', 'cover', 'A broad flat tail with a spike at the end.'),
  ],
  sweepers: [
    k('Hibbertopterus', 'Hibbertopterus scouleri', 'store', 'move', 'It left a track a metre wide in what is now Scotland, dragging its tail over wet sand.'),
    k('Cyrtoctenus', 'Cyrtoctenus wittebergensis', 'hunt', 'sense', 'It combed the mud of icy lakes in southern Africa.'),
    k('Woodwardopterus', 'Woodwardopterus freemanorum', 'guard', 'cover', 'The last sea scorpion we know of. It lived in Australia 252 million years ago.'),
  ],
  plants: [
    k('Giant sequoia', 'Sequoiadendron giganteum', 'cover', 'store', 'Bark half a metre thick. Fires have passed it by for three thousand years.'),
    k('Venus flytrap', 'Dionaea muscipula', 'hunt', 'sense', 'It counts to two before it snaps shut.'),
    k('Sunflower', 'Helianthus annuus', 'sense', 'power', 'While it is young, it follows the sun from east to west.'),
    k('Sugar cane', 'Saccharum officinarum', 'power', 'copy', 'Few plants turn more light into sugar.'),
    k('Dandelion', 'Taraxacum officinale', 'move', 'copy', 'Its seeds sail for kilometres under a ring of swirling air.'),
    k('Quaking aspen', 'Populus tremuloides', 'bond', 'store', 'One in Utah has 47,000 trunks, and a single root.'),
    k('Bread wheat', 'Triticum aestivum', 'copy', 'bond', 'Three grasses in one. It carries the whole genome of each.'),
    k('Date palm', 'Phoenix dactylifera', 'store', 'move', 'A seed from the fortress of Masada sprouted after 2,000 years.'),
    k('Resurrection plant', 'Selaginella lepidophylla', 'guard', 'store', 'It dries up into a brown ball, and unrolls green when it rains.'),
  ],
  volvox: [
    k('Volvox', 'Volvox carteri', 'bond', 'copy', 'Two thousand cells that swim, and sixteen that have children.'),
    k('Eudorina', 'Eudorina elegans', 'move', 'bond', 'Thirty-two cells in a ball of jelly, all rowing the same way.'),
    k('Gonium', 'Gonium pectorale', 'store', 'cover', 'Sixteen cells in a flat plate. The first step is a small one.'),
    k('Giant volvox', 'Volvox barberi', 'power', 'move', 'Up to 50,000 cells. No other colony of this kind swims faster.'),
  ],
  lichens: [
    k('Reindeer lichen', 'Cladonia rangiferina', 'bond', 'store', 'Whole herds live on it through the Arctic winter.'),
    k('Map lichen', 'Rhizocarpon geographicum', 'store', 'cover', 'It grows less than a millimetre a year, for thousands of years.'),
    k('Elegant sunburst lichen', 'Xanthoria elegans', 'guard', 'cover', 'It spent 18 months outside the space station, and came back alive.'),
    k('Tree lungwort', 'Lobaria pulmonaria', 'power', 'bond', 'A fungus, an alga, and a bacterium that takes nitrogen from the air.'),
  ],
  jellies: [
    k('Immortal jellyfish', 'Turritopsis dohrnii', 'guard', 'copy', 'When it is hurt or old it turns back into a child, and starts again.'),
    k('Sea wasp', 'Chironex fleckeri', 'hunt', 'move', 'Tentacles three metres long, with a venom that stops a heart within minutes.'),
    k('Caribbean box jelly', 'Tripedalia cystophora', 'sense', 'move', 'Twenty-four eyes and no brain, and still it learns from its mistakes.'),
    k('Moon jelly', 'Aurelia aurita', 'move', 'store', 'No other animal swims so far on so little.'),
    k('Staghorn coral', 'Acropora cervicornis', 'bond', 'power', 'Tiny animals with algae under the skin. Together they build reefs.'),
    k('Black coral', 'Leiopathes glaberrima', 'store', 'cover', 'One colony near Hawaii was more than 4,000 years old.'),
    k('Golden jelly', 'Mastigias papua', 'power', 'sense', 'It follows the sun across its lake every day, to feed the algae inside it.'),
  ],
  squirts: [
    k('Vase tunicate', 'Ciona intestinalis', 'store', 'copy', 'It swims as a child. Then it settles down, and digests most of its brain.'),
    k('Chain tunicate', 'Botrylloides leachii', 'guard', 'bond', 'From one scrap of blood vessel it grows a whole new body.'),
    k('Pyrosome', 'Pyrosoma atlanticum', 'bond', 'power', 'Thousands of them form a hollow tube that glows blue in the dark.'),
    k('Common salp', 'Salpa fusiformis', 'move', 'power', 'It gave up settling down, and jets through the open sea in long chains.'),
    k('Giant larvacean', 'Bathochordaeus charon', 'cover', 'sense', 'It builds a house of slime a metre wide, and moves out every day.'),
  ],
  lampreys: [
    k('Sea lamprey', 'Petromyzon marinus', 'hunt', 'sense', 'It holds on to a salmon and drinks its blood.'),
    k('Brook lamprey', 'Lampetra planeri', 'store', 'bond', 'Once it is grown up it never eats again.'),
    k('Pacific hagfish', 'Eptatretus stoutii', 'guard', 'cover', 'Bite it, and your gills are full of slime within half a second.'),
    k('Pacific lamprey', 'Entosphenus tridentatus', 'move', 'power', 'It climbs waterfalls with its mouth.'),
  ],
  ciliates: [
    k('Slipper animalcule', 'Paramecium caudatum', 'move', 'cover', 'Thousands of oars, and a corkscrew path through every pond.'),
    k('Trumpet animalcule', 'Stentor coeruleus', 'sense', 'guard', 'One cell that can change its mind. Cut it in two, and both halves live.'),
    k('Didinium', 'Didinium nasutum', 'hunt', 'move', 'It swallows cells larger than itself, whole.'),
    k('Tetrahymena', 'Tetrahymena thermophila', 'copy', 'guard', 'It comes in seven sexes.'),
    k('Bell animalcule', 'Vorticella campanula', 'bond', 'power', 'A bell on a spring that snaps shut faster than any muscle.'),
  ],
  diatoms: [
    k('Giant kelp', 'Macrocystis pyrifera', 'power', 'bond', 'It can grow half a metre in a day.'),
    k('Thalassiosira', 'Thalassiosira pseudonana', 'cover', 'power', 'A glass box with holes so regular that engineers study them.'),
    k('Pseudo-nitzschia', 'Pseudo-nitzschia australis', 'hunt', 'bond', 'Its poison once drove the seabirds of a Californian town mad, and Hitchcock read about it.'),
    k('Ice diatom', 'Fragilariopsis cylindrus', 'guard', 'store', 'It lives inside the sea ice, with antifreeze of its own.'),
    k('Folding-rule diatom', 'Bacillaria paxillifera', 'move', 'bond', 'Its cells slide along each other like a carpenter’s rule.'),
  ],
  mud: [
    k('Promethearchaeum', 'Promethearchaeum syntrophicum', 'bond', 'store', 'It took twelve years to grow in a laboratory. It has long arms, and lives off its partners.'),
    k('Lokiarchaeum', 'Lokiarchaeum ossiferum', 'move', 'copy', 'It has a skeleton of actin, like you, and no nucleus.'),
    k('Bathyarchaeia', 'Bathyarchaeia', 'power', 'store', 'Among the most numerous microbes on Earth. They eat what is left of wood.'),
  ],
  salt: [
    k('Square archaeon', 'Haloquadratum walsbyi', 'cover', 'power', 'Flat, thin and perfectly square, like a stamp.'),
    k('Halobacterium', 'Halobacterium salinarum', 'power', 'guard', 'It colours salt lakes pink, and mends DNA that radiation has shattered.'),
    k('Haloferax', 'Haloferax volcanii', 'copy', 'bond', 'It keeps about twenty copies of its genome, and swaps parts with its neighbours.'),
    k('Deep Lake archaeon', 'Halorubrum lacusprofundi', 'store', 'guard', 'It lives in an Antarctic lake that is too salty to freeze.'),
  ],
  drifters: [
    k('Prochlorococcus', 'Prochlorococcus marinus', 'store', 'power', 'The smallest cell that lives on light, and the most numerous.'),
    k('Nitroplast', 'Atelocyanobacterium thalassa', 'bond', 'store', 'It moved in with an alga, and is now a part of its cell.'),
    k('Swimming Synechococcus', 'Synechococcus sp. WH8102', 'move', 'sense', 'It swims without any whip. How, nobody knows for sure.'),
    k('Crocosphaera', 'Crocosphaera watsonii', 'sense', 'copy', 'Light by day, nitrogen by night. Its clock keeps the two apart.'),
  ],
  mats: [
    k('Star jelly', 'Nostoc commune', 'guard', 'store', 'A dried piece came back to life after 107 years in a collection.'),
    k('Microcoleus', 'Microcoleus vaginatus', 'move', 'cover', 'Its threads hold the sand of whole deserts together.'),
    k('Spirulina', 'Limnospira platensis', 'power', 'store', 'A green spiral from soda lakes. People eat it by the tonne.'),
    k('Entophysalis', 'Entophysalis major', 'cover', 'bond', 'It builds cushions of stone in Shark Bay, as its kind did two billion years ago.'),
  ],
  vents: [
    k('Thermus', 'Thermus aquaticus', 'copy', 'guard', 'Its copying enzyme works in laboratories all over the world. Without it there would be no PCR.'),
    k('Aquifex', 'Aquifex aeolicus', 'power', 'store', 'Hydrogen, a trace of oxygen and minerals: it needs nothing else, at 95 °C.'),
    k('Thermotoga', 'Thermotoga maritima', 'cover', 'sense', 'It wears its outer coat loose, like a toga.'),
    k('Methanopyrus', 'Methanopyrus kandleri', 'guard', 'cover', 'It still grows at 122 °C. Nothing has been found that stands more.'),
    k('Pyrococcus', 'Pyrococcus furiosus', 'move', 'power', 'Its name means rushing fireball. It doubles every 37 minutes.'),
    k('Nanoarchaeum', 'Nanoarchaeum equitans', 'bond', 'store', 'A dwarf that rides on another cell, with one of the smallest genomes there are.'),
  ],
};

export const ALL_KIN: { ending: EndingId; kin: Kin }[] = (Object.entries(KIN) as [EndingId, Kin[]][]).flatMap(([ending, list]) => list.map((kin) => ({ ending, kin })));

const KEY = 'evolve.found.v1';
type Store = Pick<Storage, 'getItem' | 'setItem'>;
/** Species that earlier lines have ended as, in the order they were found. */
export function found(store: Store): string[] {
  try {
    const list: unknown = JSON.parse(store.getItem(KEY) ?? '[]');
    return Array.isArray(list) ? list.filter((id): id is string => ALL_KIN.some((x) => x.kin.id === id)) : [];
  } catch {
    return [];
  }
}
/** True if nobody had become this before. */
export function remember(store: Store, id: string): boolean {
  const list = found(store);
  if (list.includes(id)) return false;
  try {
    store.setItem(KEY, JSON.stringify([...list, id]));
  } catch {
    /* Private mode: it counts for today. */
  }
  return true;
}
