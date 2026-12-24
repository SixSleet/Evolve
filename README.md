# Evolve

**Play it in your browser: https://sixsleet.github.io/Evolve/**

A browser game about the evolution of life. You start as a single cell at a hydrothermal vent, 4.2 billion years ago. After a few seconds it divides, and from then on you are both of them: a swarm that feeds, fights and flees as one. Later that swarm grows together into the first body, and as a fish you lead a shoal.

Every birth copies your DNA with a few mistakes, and you choose where they lead. They all lie in one web of DNA, from the first cell to birds, trees and spiders. Most are small. A few decide what you become, and close other ways for good. Every one of them, from the very first, changes what your line can turn into billions of years later.

Runs entirely in the browser with WebGL 2. No server, no account, no tracking. Progress is saved on your own machine.

## Play it locally

```sh
npm install
npm run dev      # opens a development server
npm run build    # writes the finished site to dist/
npm run pages    # rebuilds the version the link above serves
npm test         # tests of the simulation, the behaviour and the web of DNA
npm run test:e2e # plays the built game with a real mouse (needs Playwright)
```

## You play the whole family

- **Births never stop the game.** Every daughter stays with you: up to 32 cells, 24 early chordates, 20 fish, 8 of the first four-legged animals. You lead them with the mouse, and everything they do, they do together
- **You go on for as long as one of you is left.** When the one you lead is eaten, you are its sister. Only when all of you are gone do relatives elsewhere take over
- **Together you bring down what is far larger than any of you**, the hunters that used to eat you included. Click one, and everyone bites. Its menu says first how many bites that takes
- **A hunter shows where it is going to strike**: a red lane that fills up. Swim out of it, or hold Space so that all of you draw close and let go: you burst apart, and it bites into nothing
- **Other families of cells** live there too. Cells that touch poison each other, and usually the side with more of them wins. The losers leave food, two mutations and sometimes a gene. Attack when you are more, stay close or lead everyone away when you are fewer
- **Births bring the mutations.** The first birth brings the first one, later ones take more. Pick one of three goals in the corner, or any spot in the web, and every new mutation goes there by itself

Real families of cells do all of this. Algae that a flagellate feeds on turn into [colonies of eight within a hundred generations](https://bvbvf1.bib-bvb.de/vufind/PrimoRecord/cdi_proquest_miscellaneous_16518616), and cholera bacteria [stab their neighbours and take up the DNA that spills out](https://infoscience.epfl.ch/items/f2423201-c065-4620-a9a8-4681e8b9eca3).

## Where and when

There are no levels. When your line has what it takes and you have done what the step asks for, the water around you changes, millions of years pass, and all of you go on in the next body.

| Place | Time | You can be |
| --- | --- | --- |
| Hydrothermal vent | 4,200 million years ago | LUCA |
| Microbial mat | 2,450 million years ago | Asgard archaeon, cyanobacterium |
| Between sand grains | 1,260 million years ago | Hunting protist, green alga |
| Ediacaran sea floor | 560 million years ago | First animal: worm, polyp, jellyfish, lobopod |
| Cambrian shelf | 515 million years ago | Early chordate, early arthropod |
| Devonian reef | 380 million years ago | Jawed fish, sea scorpion |
| River delta | 410 to 365 million years ago | The first four-legged animal, the first land arthropod |

## Controls

Made for a PC with a mouse. You point at things and choose what to do; your body does the rest.

| | |
| --- | --- |
| Hold the left button | It swims after the pointer: up on the screen is up in the water. Press twice and hold, or add Shift, to hurry |
| Click in the water or on the ground | Go there and stay there. Double-click to hurry |
| Click on food, prey or weaker rivals | All of you go for it |
| Click on something else | A menu opens around it: attack it, follow it, keep away from it, hide behind it, ask what it is |
| Right-click | The menu for anything: a place, food, one of your sisters |
| Hold Space, or the first button | All of you draw close. Let go, and you burst apart |
| Tab, or a capsule at the bottom left | Go on as another one of you |
| Shift and click | Do it after everything else |
| Strip on the right edge | Rise or dive |
| Hold the right button and move | Turn the camera |
| Wheel | Closer or further away |
| Follow, Behind, Free (bottom right) | The camera stays on your body, stays on it and turns with it, or goes where you put it |
| V | Switches between a camera on your body and a free one |
| Arrow keys or middle button | Move a free camera |
| P, 1, 2, 3 | Stop time, or let it run faster. You can give orders while time stands still |
| N | Explore: go to the nearest place or gene you have not found yet |
| Round map (bottom right) | Click it to go there. It turns with the camera |
| C | Do something about what is going on: go there, hide, swim up |
| M | The whole map, and the stories of the places you have found |
| ? and DNA signs at the edge | Click one to go to what it stands for |
| F, H, R, X, B | Feed, hide, rest, get away, get air |
| Q, W, T, A, S, D | What your mutations let you do: fire poison darts, roll up, sting, dig in, light up a scent trail. The buttons appear once you carry the gene |
| G or E | Open the web of DNA: take what births have brought, look around, and set yourself a goal |
| I | Instinct on or off. With instinct on, it runs from hunters, leaves harmful water and eats what comes close, without being told |
| O | Settings |
| Esc | Menu |

## Places to find

Every place on the way has five landmarks that really exist or are known from fossils, 35 in all: a forest of aragonite needles at the vent, garnets in the sand, a reef of cup sponges, a sunken trunk hung with sea lilies, a hot spring that turns plants into stone. They lie somewhere else for every new line, and the map stays blank until you have been there.

- **Places**: the first of your line to reach one finds room for more of its kind. More offspring means more mutations: two of them at once
- **Loose DNA** (as a cell): the chromosome of a burst neighbour. Stay with it and all of you take up a gene, as bacteria do
- **Strangers of your kind** (as an animal): mate with one, and your young get a gene your own line never had

## Things that happen

Every minute or two something happens nearby. A card at the top says what it is and how much time is left, a sign shows where, and C (or the button on the card) does something about it.

- **A place with plenty to eat**, for about a minute: a vent surges with the tide, a dying cell draws bacteria, trilobites moult together and are soft enough to bite, a carcass sinks to the bottom, fish are trapped as the river falls. You grow up to twice as fast there
- **A hunter** picks up your trail. Hidden behind a rock, or in water too shallow for it, you often go unnoticed
- **A stranger** passes through with a gene your line never had, and does not stay
- **The place itself changes**: dead water rises over the reef and only the top layer can be breathed, mud slides over the mat and shuts out oxygen, rain keeps your skin wet on land

Nothing is made for it: what gathers there lived out of sight before, and goes its own way again afterwards.

## The web of DNA

All of evolution lies in one web: 1,024 spots, held together by strands of DNA. You begin in the middle, as the first cell, and grow outwards from what you have.

| | Spots | What they do |
| --- | --- | --- |
| **Letters** | 695 | One changed letter of DNA: a few percent of speed, sight, growth or strength. Six letters form a ring, and count twice once you have all of them |
| **Genes** | 256 | A new part or ability, each at a price |
| **Genes with a ring of DNA around them** | 36 | The major ones. They decide your class, and with it what you evolve into. The other two classes close for good |
| **Body plans** | 12 | What you can be, from the first cell to the first four-legged animal |
| **Living groups** | 25 | Where a line can end, from hot spring microbes to reptiles, birds and mammals |

Each mutation takes you to one spot next to those you have. With a goal set, new ones go there by themselves while you play. Without one they are kept until you open the web. There you can try things out and give them back: your body in the corner shows at once what you would look like, and "Pass them on" makes it real for all of you.

| | |
| --- | --- |
| Drag, wheel | Look around, come closer |
| Point at a spot | What it does, what it costs, how far away it is, and the way there |
| Click a glowing spot | Take it. Click it again to give it back |
| Click a spot further away | Take the whole way to it, if you have enough mutations |
| Make it my goal | Any spot, however far away. The way there stays lit, and the number of mutations to go stays on screen while you play |
| Search, or a family in the list | Shows where to find something |
| Arrow keys, Enter, Backspace | Go from spot to spot, take one, give the last one back |
| Home, End, + and − | Where you are, the whole web, closer and further away |

### What a gene changes later

Each spot belongs to one of nine gene families: senses, movement, cover, energy, defence, togetherness, weapons, thrift, genome. What stands out in your line compared with others that came the same way decides, in every later body plan:

- **what you are born with**: two genes, handed down by your two strongest families. 41 of them cannot be had any other way
- **which class comes easily**: choose it, and its next step is free
- **which class is out of reach** (never the only way on)
- **which species you turn into**: 147 real ones, from a heat-loving microbe to the barn owl. The ones you have found are kept in a list on the title page

Old genes count for more than new ones. Select a mutation and the panel says at once what it changes later on: exchanging a single gene of the first cell alters a class in more than 80% of all lines and the final species in more than half. The line under your name says what you are on course to become, and changes with every choice.

## Classes

From every body plan three ways lead on. One major gene decides which, and it closes the other two for good. The rest of that way lies behind it. The 25 living groups at the ends are alive today, or were for a long time.

| You are | Class 1 | Class 2 | Class 3 |
| --- | --- | --- | --- |
| LUCA | **Archaeon**: Asgard archaea (goes on as Asgard archaeon) | **Light eater**: cyanobacteria (goes on as cyanobacterium) | **Heat lover**: the life of hot springs |
| Asgard archaeon | **Embracer**: cells with a nucleus (goes on as hunting protist) | **Slow liver**: archaea of the deep sea floor | **Oxygen breather**: the archaea of salt lakes |
| Cyanobacterium | **Guest**: chloroplasts (goes on as green alga) | **Drifter**: the smallest cells that live on light | **Mat builder**: stromatolites |
| Hunting protist | **Colony builder**: animals (goes on as first animal) | **Ciliate**: Paramecium and its kin | **Sun thief**: diatoms and kelp |
| Green alga | **Shore plant**: land plants | **Rolling colony**: Volvox | **Fungus partner**: lichens |
| First animal | **Swimmer**: animals with a backbone (goes on as early chordate) | **Walker**: arthropods (goes on as early arthropod) | **Stinger**: jellyfish and corals |
| Early chordate | **Jawed hunter**: jawed fish (goes on as jawed fish) | **Settler**: sea squirts | **Sucker**: lampreys and hagfish |
| Early arthropod | **Claw hunter**: sea scorpions (goes on as sea scorpion) | **Jaw maker**: crabs, shrimps and insects | **Stone back**: trilobites |
| Jawed fish | **Air breather**: the first four-legged animals (goes on as lobe-finned fish) | **Shark**: sharks and rays | **Ray-finned fish**: nearly every fish there is |
| Sea scorpion | **Shore walker**: arachnids (goes on as shore arachnid) | **Giant hunter**: the largest arthropods that ever lived | **Mud sweeper**: Hibbertopterus |
| Lobe-finned fish | **Dry walker**: reptiles, birds and mammals | **Amphibian**: frogs, newts and salamanders | **River lurker**: lungfish |
| Shore arachnid | **Weaver**: spiders | **Tail fighter**: scorpions | **Long-legged walker**: harvestmen |

A class without "goes on as" ends your story with what became of that line. From there you can go back to any earlier fork and take another way.

## Settings

Nothing is guessed for you. The game starts at high, with every pixel your screen has, and changes nothing by itself. Open Settings on the title page, in the menu, or with O:

- Low, medium, high or ultra, or each thing on its own: resolution (50 to 150%), smooth edges, shadows, rays of light, detail of cells, frame rate limit, lens blur, sharpness, film grain, brightness
- Size of text and buttons, sound, camera speed, a gentler world

If it runs slowly, lower the resolution first, then the shadows. If the title page says that your browser is not using your graphics card, turn on hardware acceleration in the browser settings.

Ultrawide screens (21:9 and 32:9) show more of the world at the sides. Text and buttons stay in the middle, or go to the edges if you prefer.

## Hosting

https://sixsleet.github.io/Evolve/ is this repository, served by GitHub Pages as it is, for free. `index.html` and `site/` are the built game. After changing the code, run `npm run pages`, commit and push, and the link updates by itself.

`npm run build` makes a self-contained copy in `dist/` that works on any static host.

## Credits

Surface scans and rock models from [Poly Haven](https://polyhaven.com), CC0. Pictures of the mutations by Lorc, Delapouite and others at [game-icons.net](https://game-icons.net), [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). Typeface [Archivo](https://github.com/Omnibus-Type/Archivo), SIL Open Font License 1.1. Rendering with [Three.js](https://threejs.org), MIT.
