/**
 * Field notes: what a thing is in real life. `role` completes a hover label, `text` answers
 * "What is it?". Where the fossils leave a gap, the note says so.
 */
import { PART, PLACES } from './sites';

export interface Note {
  role: string;
  text: string;
}

export const NOTES: Record<string, Note> = {
  // vent and mat
  rod: { role: 'A neighbour', text: 'LUCA was not alone. Reconstructions of its genome point to a whole community around it, some living on what others gave off. None of these neighbours left descendants that we know of.' },
  coccus: { role: 'A neighbour', text: 'The simplest shape a cell can have: a bag of membrane pulled round by its own surface tension. It has no skeleton and no motor, so it goes where the water goes.' },
  phage: { role: 'Infects cells it bumps into', text: 'A virus has no energy of its own and cannot swim. It drifts until it touches a cell with the right surface, then injects its genes. In sea water today there are often ten viruses for every cell, and LUCA already carried genes to fight them.' },
  rival: { role: 'Poisons what it touches', text: 'Where cells live close together they fight over food and room. Many bacteria carry a spear for it that only works on touch, the type VI secretion system, and take up the DNA of those they kill. Such a fight has no clever moves: the side with more cells on the spot wins. That rivals like these lived beside your ancestors is a guess, but a safe one.' },
  chain: { role: 'Makes oxygen in sunlight', text: 'Cyanobacteria split water with light and throw the oxygen away. By about 2.4 billion years ago there was enough of it to rust the oceans and poison most of what lived without it.' },
  partner: { role: 'Lives on your hydrogen', text: 'Prometheoarchaeum, an Asgard archaeon grown in a laboratory in 2020, only lives together with a microbe that takes away its hydrogen. Partnerships like that are thought to have come before the first complex cell.' },
  aerobe: { role: 'Breathes oxygen', text: 'A relative of the bacteria that became mitochondria. It burns food with oxygen and gets many times more energy out of it than cells that ferment.' },
  host: { role: 'Swallows cells', text: 'An early cell with a skeleton, able to wrap itself around others. One like it swallowed a cyanobacterium and did not digest it. Every chloroplast in every plant goes back to that meal.' },
  // sand
  bacterium: { role: 'A bacterium', text: 'Bacteria coat every grain of sand on the sea floor, up to hundreds of millions of them in a gram. They are the bottom of this food web.' },
  greenAlga: { role: 'Lives on light', text: 'A cell with a chloroplast, two whips and a red eyespot that tells it where the light comes from. Green algae were common by about 1 billion years ago.' },
  flagellate: { role: 'Swallows smaller cells', text: 'It beats a whip to drive water past its body, and swallows what the current brings. About half of the bacteria in the sea still end this way.' },
  amoeba: { role: 'Flows around its prey', text: 'It has no fixed shape. Its skeleton melts behind and sets in front, so the whole cell flows, and closes around whatever does not get away. Shells of testate amoebae are known from rocks about 750 million years old.' },
  ciliate: { role: 'A fast hunter', text: 'Thousands of short hairs beat in waves and make it one of the fastest single cells. It swallows prey whole through a permanent mouth.' },
  // Ediacaran
  dickinsonia: { role: 'Lies on the mat and digests it', text: 'It grew to 1.4 metres without a mouth or a gut, and probably took up the mat through its underside. Traces of cholesterol in its fossils, reported in 2018, show that it was an animal.' },
  kimberella: { role: 'Scrapes the mat', text: 'Fans of scratch marks beside its fossils show how it fed: it reached out and raked the mat towards itself. It may be an early relative of snails and squid.' },
  spriggina: { role: 'Harmless', text: 'Three to five centimetres long, with something like a head and rows of segments that do not quite match left to right. Nobody knows what it was related to.' },
  tribrachidium: { role: 'Harmless', text: 'Three arms wound around each other: no animal alive has this symmetry. Models of the water flow over it suggest that it slowed the current and let food settle into its pits.' },
  frond: { role: 'Harmless', text: 'Arborea looked like a leaf and was not a plant. A bulb in the mat held it upright in the current, where its branches caught food.' },
  auroralumina: { role: 'Catches what brushes against it', text: 'Described in 2022 from Charnwood Forest in England and about 560 million years old. Two stiff cups with a crown of tentacles: a relative of jellyfish, and the oldest animal known that looks like a predator.' },
  worm: { role: 'A small burrower', text: 'Ikaria, from South Australia, was the size of a grain of rice and is among the oldest animals with a front, a back and two sides alike. Burrows in the sand show it moving towards food.' },
  hunterWorm: { role: 'Hunts by smell', text: 'No fossil shows the body of this animal. What shows that hunters were about is their work: neat holes drilled into the tubes of Cloudina, about 550 million years ago.' },
  // Cambrian
  anomalocaris: { role: 'The largest hunter of its time', text: 'Two spiny arms swept prey to a round mouth. A related species had more than 16,000 lenses in each eye, so little on the shelf went unseen. The arms were too delicate for hard shells: it took soft, quick prey.' },
  haikouichthys: { role: 'A relative, about your size', text: 'Two and a half centimetres long and 518 million years old, from Chengjiang in China. It had a notochord, gills and a small head with eyes: one of the oldest vertebrates known.' },
  marrella: { role: 'Swims just above the mud', text: 'The most common animal in the Burgess Shale, with more than 25,000 specimens collected. Fine grooves on its horns look as if they split light, so it may have shimmered.' },
  trilobite: { role: 'Armoured', text: 'Its shell and even the lenses of its eyes were calcite, the mineral of limestone. Trilobites lasted for 270 million years and left more than 20,000 species.' },
  opabinia: { role: 'Hunts with a claw on a hose', text: 'Five eyes on stalks, and a flexible trunk with a claw that carried food to a mouth facing backwards. When it was first shown at a meeting in 1972, the audience laughed.' },
  jelly: { role: 'Stings what touches it', text: 'Comb jellies row with plates of fused hairs that scatter light into rainbows. The Cambrian ones had more rows than any alive today.' },
  // Devonian
  dunkleosteus: { role: 'Bites through armour', text: 'Its jaws were self-sharpening blades of bone. They opened in a fiftieth of a second, which sucked prey in, and closed with one of the strongest bites of any fish. New estimates make it about 3.4 metres long.' },
  cladoselache: { role: 'A fast hunter', text: 'One of the first sharks, up to about two metres long. Fossils from Ohio still hold its last meal, fish swallowed tail first, so it caught them from behind.' },
  acanthodian: { role: 'Has a spine before every fin', text: 'Spiny sharks were not true sharks, though they lie on the way to them. A stout spine stood in front of every fin and made them a hard thing to swallow.' },
  rayfin: { role: 'Quick and small', text: 'An early ray-finned fish. In the Devonian they were a minor group. Today they are half of all vertebrate species, from herring to seahorses.' },
  bothriolepis: { role: 'Armoured, with jointed arms', text: 'A box of bone with a soft tail and two arms in armour. More than a hundred species are known, from every continent. It sifted the mud for food.' },
  ammonoid: { role: 'Leaves with a jet of water', text: 'The first ammonoids appeared about 410 million years ago. Gas in the coiled shell kept them afloat, and water squeezed through a funnel drove them backwards.' },
  eurypterid: { role: 'Seizes prey with its claws', text: 'A sea scorpion. The largest, Jaekelopterus, reached about 2.5 metres and is one of the largest arthropods that ever lived.' },
  // the shore
  hyneria: { role: 'An ambush hunter', text: 'A lobe-finned fish of about three metres with fangs behind its teeth, from river deposits in Pennsylvania.' },
  smallfish: { role: 'Food, if you can catch it', text: 'Young lobe-finned fish. Shallow water full of plants was the safest place for them, because the largest hunters could not follow.' },
  millipede: { role: 'Eats rotting plants', text: 'Millipedes were among the first animals on land. Pneumodesmus, from Scotland, is 414 or 428 million years old, depending on who dates it, and has openings in its sides that only make sense for breathing air.' },
  trigonotarbid: { role: 'A small hunter', text: 'It looked like a spider but could not spin silk. Specimens from the Rhynie chert in Scotland, about 410 million years old, are so well kept that the leaves of their book lungs can be counted.' },
  mite: { role: 'Feeds on decay', text: 'A springtail. Rhyniella, from the Rhynie chert, is about 410 million years old and one of the oldest six-legged animals known.' },
  landScorpion: { role: 'Stings and holds', text: 'Scorpions go back about 435 million years. Which of them lived in water, on land or in both is still argued over.' },
  // fixed things
  grain: { role: 'A grain of sand', text: 'Quartz, worn round by water. To a cell this is a hill. Its surface is coated with bacteria, and the gaps between grains are a world of their own that still teems today.' },
  rock: { role: 'Good cover', text: 'Hard ground is rare on a muddy sea floor, so everything that has to hold on to something settles here.' },
  sponge: { role: 'Filters the water', text: 'Sponges are among the oldest animals. Cells with tiny whips pump water through the body and keep what is edible.' },
  tube: { role: 'A worm lives inside', text: 'Many Cambrian worms built tubes on the sea floor and stretched only a crown of tentacles into the water.' },
  dome: { role: 'A colony of corals', text: 'Tabulate corals: thousands of small animals, each in its own limestone cup. The whole group died out 252 million years ago.' },
  stromatoporoid: { role: 'A reef-building sponge', text: 'Sponges with limestone skeletons built the great reefs of the Devonian, in belts more than a thousand kilometres long.' },
  horn: { role: 'A single coral', text: 'A horn coral: one animal in one cup. Fine daily growth lines on Devonian ones show about 400 days in a year, because the Earth turned faster.' },
  crinoid: { role: 'An animal, not a plant', text: 'A sea lily is a relative of starfish on a stalk, with its arms spread to comb the current for food.' },
  boulder: { role: 'Good cover', text: 'Carried here by a flood and left when the river changed its bed.' },
  trunk: { role: 'Shade', text: 'Archaeopteris had wood like a conifer and leaves like a fern, on trunks more than twenty metres tall. Under the first forests the ground stays damp, and that is what a wet skin needs.' },
  column: { role: 'The tallest thing on land', text: 'A trunk without leaves, up to eight metres tall, in a world where most plants reach no higher than your knee. It was long taken for a giant fungus. A study from 2026 found none of the chitin a fungus is built with, and suggests a branch of life that has died out.' },
  log: { role: 'Good cover', text: 'A trunk of Archaeopteris, among the first real trees: wood like a conifer, leaves like a fern. Its forests changed the rivers, the soil and the air.' },
  plume: { role: 'Hydrogen, and heat', text: 'Water reacts with rock below the sea floor and rises again, warm, alkaline and full of hydrogen. Vents of this kind, such as Lost City in the Atlantic, are a favourite candidate for the place where life began.' },
};

NOTES['dna'] = { role: 'Genes set free by a cell that burst', text: 'When a cell bursts, its chromosome spills into the water in long loops. Other cells take up pieces of it and sometimes build them into their own genome. Resistance to antibiotics still spreads this way.' };
NOTES['mate'] = { role: 'It comes from another line', text: 'Two mutations that turned up in different lines can only come together when these lines meet. That is what sex is good for: the young get genes from both sides.' };

// What stands at a landmark tells the story of the place.
for (const p of Object.values(PLACES).flat()) for (const [kind] of p.parts) NOTES[kind] ??= { role: PART[kind]!.role, text: p.text };
