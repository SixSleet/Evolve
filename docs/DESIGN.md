# Evolve: design

You start with a handful of cells at a hydrothermal vent four billion years ago, and lead them from above: where
they go, what they become, whom they fight, when they get out of the way. You are the species, not one of its
bodies. Mutations turn up all the time, and you choose which of them spread. Those choices have costs, close some
doors for good, and decide what you become: the first animal to walk on land, a sea scorpion, a shark, a
jellyfish, or the ancestor of every plant.

## Intent

The request: a browser game where the player starts as a cell and evolves gradually, with
realistic graphics *and* realistic logic, set in real places and times, free to host.

What that means here:

1. **You choose how the DNA changes, from the very first cell.** Mutations form a tree with
   branches, prerequisites, and either/or forks. Every mutation has consequences: a cost
   you feel straight away, and paths it closes later.
2. **Individuals never evolve; species do.** So the species is what you play. Nothing anyone does changes a gene:
   births do, and what is worth keeping spreads. The one thing shortened is time.
3. **The branches are the real tree of life.** The big forks are the ones that actually
   happened. What you did not become is named (sharks, corals, plants, insects...).
4. **The rules come from biology and physics**, not from game convention (see "Simulation").
5. **It has to look like a nature documentary**, not a cartoon.

### Non-goals

- Land ecosystems after the first landfall, dinosaurs, mammals, humans. Procedural fur,
  forests and faces would miss the realism bar. The story ends at the shoreline.
- Accounts, servers of our own, analytics.
- Magic: no money, no levels, no powers without a gene behind them.

### Failure modes to avoid

- **A game that plays itself.** The first two versions put you in one body, then in a small family. You fed, waited, and
  chose from a list, and moving felt indirect. That core was thrown away. Now everything that matters is an order you
  give, and something needs deciding every few seconds.
- Winning and losing that feel like nothing. Every place taken, gene spread and rival outlived shows at once.
- Anachronisms (diatoms in the Proterozoic, birdsong in the Devonian).
- A beautiful page that runs at 10 fps.

## Decisions

| Question | Choice | Why, and what was rejected |
| --- | --- | --- |
| Core | Real-time strategy on a map of places, with pause | One body to steer made evolution a side show: what evolves is a species. Turns would have made the crowds stand still |
| Rendering | Three.js on WebGL2 with a custom HDR pipeline | WebGPU is not everywhere yet; a full engine export (Unity/Godot WASM) costs 20-40 MB and looks generic |
| Language / build | TypeScript, Vite | Static output, relative paths, works from any folder |
| Hosting | GitHub Pages, straight from the branch | Free for public repos. `npm run pages` commits the built game next to its source, so no workflow has to run; `dist/` also works on any static host |
| Platform | PC with a mouse | Pointing at things needs precision, and the picture needs a real graphics card. A phone gets a message instead of a poor version |
| Backend | None | Saves stay on the player's computer, and players connect to each other directly; nothing to maintain or pay for |
| Environment assets | CC0 scans from Poly Haven, self-hosted | Real photogrammetry is the cheapest route to real-looking rock, mud and sky |
| Organisms | Procedural, generated from the genome | No scans exist of extinct animals, and bodies must morph with every mutation |
| Game space | Real 3D, seen from above, from the whole map down to one eye | A flat board would be easier and would show nothing of what evolved |
| Simulation | Pure TypeScript, no rendering imports | Lets a headless bot play every body plan in tests |

## Places and times

There are seven of them. The code calls them stages; the player never meets that word. One world unit is a different real
length in each, so the same camera and movement code runs from a micrometre to a metre. The surroundings are shared; the
body, the diet and part of the web of DNA depend on the lineage that arrives there.

| # | Chapter | Time | Place | The crisis that drives selection |
| --- | --- | --- | --- | --- |
| 1 | First cells | 4.2-3.5 Ga | Alkaline hydrothermal vent | Scalding fluid, vents that erupt and die, viruses |
| 2 | The great poisoning | 2.45-1.9 Ga | Sunlit microbial mat | Oxygen, a new and lethal gas, rises every day |
| 3 | Hunters | 1.6-0.75 Ga | Between sand grains on a shallow seabed | Being eaten; the arms race for size |
| 4 | First animals | 635-550 Ma | Ediacaran seafloor, Nilpena | Oxygen cannot diffuse into a thick body |
| 5 | The arms race | 530-500 Ma | Cambrian shelf | Predators with eyes |
| 6 | Giants | 425-385 Ma | Devonian reef | Armoured giants, then suffocating water |
| 7 | Landfall | 410-365 Ma | River delta | Weight, drying out, breathing air |

### Lineages

```
1 vent       LUCA ---+--------------------------------+
                     | archaeal membrane, cytoskeleton | photosystem
2 mat             archaeon                       cyanobacterium
                     | swallow an oxygen-breather      | be swallowed, and live
3 sand        hunting protist                     green alga
                     | stay together                   +--> PLANTS
4 seafloor     first animal ----------------------------> JELLYFISH AND CORALS
                     | notochord           | cuticle, segments, limbs
5 Cambrian        chordate              arthropod
                     | jaws                | grasping limbs
6 Devonian    jawed fish --> SHARKS      sea scorpion
                     |    --> RAY-FINNED FISH |
                     | lobe fins, lungs    | walking legs, book lungs
7 delta       FOUR-LEGGED ANIMALS       LAND ARTHROPODS
```

Names in capitals are endings. Each one closes with what that line became.

### From one body to the next

A great step does not lead through a menu (`src/game/leap.ts`, `src/game/next.ts`). As soon as its place is known, the
habitat after it is built in idle moments. When the step is done, the view rises, haze closes in, the years run on the
column of time, and the haze lifts somewhere else, over the same species in its next body.

## The loop

A habitat takes two to five minutes, and there are seven on the way from the first cell to land.

1. **Spread.** Send groups to places that would feed them. Where there is room, they multiply.
2. **Mutate.** The more of you there are, the more often a mutation worth keeping turns up. Three cards show what could
   become of it (`src/sim/offers.ts`): better, worse, which places it opens, which roads it closes.
3. **Branch.** Those who live in one place become a species of their own, set apart by one gene. You lead both.
4. **Hold on.** Others want the same food, hunters follow the crowds, and the Earth does what it does.
5. **Take the great step.** With the genes for it, one landmark becomes the way on. Hold it with 16, and with nobody else
   there, for 30 seconds in all. What is reached is not lost when you are driven out.

A body plan's part of the web holds far more than one line can take, so two runs differ.

**Losing.** When none of you are left, a few that had drifted off carry on in a fresh copy of the habitat, with all genes
and three mutations on top. The same goes for a hopeless position: a rival holds two thirds of the map while
you are down to one place, or to a handful, for 20 seconds. From the second time on calmer species are offered.

## Species on a map

`src/sim/realm/` is the whole game without a picture. A habitat (`realm.ts`) is 17 places on a map without edges, and up to
620 individuals of up to seven species: up to three of yours, those who were there before, and two or three rivals.

- **Places** (`places.ts`). Each feeds so many, less so if it does not suit the body, and asks for something: heat, oxygen,
  shade, gills, lungs, support, skin, a foothold, protection. Where they lie follows from the ground: hollows hold
  little oxygen, high ground has sun, and every vent has a heat of its own. Up to 24 ways to lay them out are
  tried until the start has two good neighbours. Five are landmarks, and each of those gives something to whoever holds
  it: cover, food in plenty, loose DNA, a nursery, a lookout.
- **Births and hunger.** Logistic growth: few double in 8 seconds, and growth stops at what the place feeds. Above that the
  weakest starve. Who shares a place with others hardly multiplies.
- **Fights.** Whoever is in the same place goes for the nearest enemy, and each blow takes health by attack over defence.
  Nothing more is needed for Lanchester's square law: twice as many are worth four times as much. The defenders of a
  place are 15% harder to kill.
- **Holding.** Once only one species is left in a place, it takes about a second to make it its own.
- **Mutations.** Each species gets `0.0145 sqrt(n)` of them per second, times how often its genes change. Settling at a
  landmark for the first time brings you two more, outliving a rival three.
- **What a gene means** (`stats.ts`). Eight numbers are worked out of the 31 traits of a body: growth, numbers, attack,
  defence, speed, sight, mutations, virus defence. The cards show those, and what the body can stand.
- **Sight.** You see what lives within sight of yours, and what you last saw elsewhere.

### Your own species

A species that is cut in two goes two ways: that is how most of them begin
([Berkeley on speciation as it happens](https://evolution.berkeley.edu/evo-news/speciation-in-real-time)). So does yours (`split.ts`).
Whoever lives in one place, at least 8 of them, can be split off, and one gene sets them apart. Three are offered: the major
genes of ways your line did not take, and whichever opens up most ground around that place. The mother pays for it out of
her mutations. If the gene does not go with one the line has, the daughter gives that one up, unless she was born with it.

- Up to three species are yours at once. Each has its own genes, mutations and goal; the cards, powers and the great step
  are those of whichever you touched last. None of them plays by itself.
- Sisters never fight. They get in each other's way only by half where they share a place, since they do not eat quite the same.
- Two smaller species find more mutations than one large one, because those grow with the square root of the number. They
  also have less of a crowd each, and a rival fights whoever stands in one place, not all of you.
- A virus lives in one species only.
- When the one you lead dies out, you go on with a sister. It is over only when none of them is left.
- Whichever completes a great step first is the one you go on with.

### The tree of life

`src/sim/branches.ts` keeps one twig for every species that ever parted from your line: your own, and the rivals, who
went their own way while the years ran. It is part of the saved line. At a great step (`legacy.ts`) everyone who stays behind is
sealed: they are alive today, as a real species. Which one follows from the same nine gene families that decide your own end,
among the living groups that lie nearest to that body plan and are not yours. Nobody is there twice. Those who died out in
the habitat keep the year of their death.

A species of yours also keeps its genes, so it can be led on later (`leadOn` in `run.ts`). Going back to an earlier fork adds
a branch as well, instead of erasing what has been.

The page (`src/ui/tree.ts`) stands the tree in the rock it grew through, in the colours of the stratigraphic chart. The years are not to
scale: every habitat you have seen gets the same room. Whoever parted first stands furthest out, so no branch ever crosses another
(`tree-plan.ts`, and a test for it).

### The others

Two rival species in the first three habitats, three later on. They descend from the same ancestor, start with the same
genes as you, get mutations the same way and choose from the same web (`clade.ts`).

- `mind.ts` thinks for them every few seconds: help where it is needed, leave before a disaster, send those who can be
  spared to whatever is worth most for the least. They go for whoever is weakest, not for you in particular. One
  spreads, one raids, one hoards.
- Calm, normal and hard, chosen on the title page or in the settings, change how often they think, how many mutations they get and how fast they multiply. In the first
  110, 70 or 35 seconds they leave your places alone.
- **Whoever wins too much falls apart.** A rival that holds 60% of the map for 28 seconds splits in two, if there is room for
  another species. Far-flung populations do that, and it ends the slow defeats.

### Hunters

`hunters.ts`: nine large animals known from their time go where most prey is, take one after another and move on. Seven of
yours in one place turn against one by themselves. Whoever brings it down gets three mutations and a feast.

### What the Earth does

`turns.ts`: 29 kinds of events. The first is announced after about 50 seconds, later ones every 38 to 54, each with 12 to 22
seconds to do something about it. They change what a place asks for, what it feeds, or do harm, and some leave more
behind than there was before.

- **Real causes only.** Tides, oxygen whiffs, ash falls, stagnant water, ice ages, droughts. Each has a note that says what
  lies behind it.
- **Sickness** starts where most of the most common species live, and passes on by contact. About one in six is born safe,
  and most of the others that fall ill die. So a crowd is a risk, spreading out helps, and after a while the place is full
  again, of those who are safe.
- **They are drawn in the chronicle** at the top, on the time axis where they will happen.

What it rests on: [viruses kill about a fifth of all microbes in the sea every day](https://www.doi.org/10.1038/NRMICRO1750), and
[resistance is there before the virus comes](https://pmc.ncbi.nlm.nih.gov/articles/PMC1209226). [*Vibrio* kills its neighbours to take up
their DNA](https://infoscience.epfl.ch/items/f2423201-c065-4620-a9a8-4681e8b9eca3), [swarms of *Proteus* fight by touch where they
meet](https://pmc.ncbi.nlm.nih.gov/articles/PMC3764213), and [how such fights go depends, among other things, on how densely the cells stand at the
start](https://pmc.ncbi.nlm.nih.gov/articles/PMC6839403). Sickness in animals is as old as their fossils: [parasites on Cambrian
lampshells](https://pmc.ncbi.nlm.nih.gov/articles/PMC7266813) and [on armoured fish](https://fr.copernicus.org/articles/4/101/2001/).

### Powers

43 genes each let a species do something at a moment of its choice (`powers.ts`): fire harpoons, roll up, release poison, sit and
strain, dash, listen in. There are seven kinds: hurry, poison, strike, shut in, feed, see everything, close ranks. Two genes
of the same kind make it ready sooner. Each one follows something a living or fossil relative does. Rivals use them too.

### How evolution works

Goals beyond the next great step, made of what really happens to species (`laws.ts`). There are 17, from the founder effect to the living
fossil. Each has something to do ("Hold twelve places at once"), and a short true story from outside of the game that is told when it has been
done. The first time in a line pays one mutation. All species of yours share the list, it is kept with the line, and everything ever seen on
this computer is listed on the title page.

`Watch` finds them in the news of the map and in a look at it three times a second. It changes nothing: the rules of the map do not know about it.
None of them is a prize for playing well only. Overshoot and extinction are on the list too, so that a mistake teaches something.

## Heritage: one line of DNA

What happens in the first cell has to matter at the end (`src/sim/heritage.ts`).

- Every mutation belongs to one of **nine gene families**. Where a family has few mutations to offer in
  a body plan, each counts for more, and a gene gains weight with every body plan it is carried through.
- A family's **lead** is how far a line stands out from what is usual for lines that took the same
  roads with as many mutations, in standard deviations. Counting genes alone would not do: every fish
  has jaws, so jaws say nothing about this fish. Only free choices shape a line.
- In every later body plan the two leading gene families each **hand on a gene** the line is born with (`HEIRS`).
  Each class has two families as its roots (`ROOTS`): the best rooted class **comes easily** and brings
  its next step for free, the worst rooted one is **closed**. The only way on is never closed, and
  no two inherited genes shut a class, so a line cannot get stuck. Tests check every pair.
- At the end, the families that lead choose the **living species** among those of that ending
  (`src/sim/kin.ts`).
- All families together give the body small standing bonuses.
- `forecast` follows a line's strengths as far as it can go, and `ripples` lists what one more gene
  changes in every later body plan. Both run live while the player looks at a mutation. Measured on random lines,
  one exchanged gene of the first cell changes a class later on in over 80% of them and the species in over 55%.
- Inherited genes do not count again, survive an extinction and come back when a body plan is replayed.

## Simulation

Steps of a thirtieth of a second or less, deterministic for a given seed. Pausing stops the steps and nothing else, so orders, the
cards and the web work while time stands still.

- **Traits** (`traits.ts`) are what a body can do, in shares of a plain body of its kind: speed, uptake, affinity, yield, upkeep, size,
  armour, and so on. Every gene changes some of them, always at a price.
- **From traits to a species** the relations follow biology where it is known: large bodies need more and breed less, thrift feeds more
  mouths, senses help to escape, a mutation rate that is too high costs growth.
- **What a body can bear** is a limit with some slack: a little short of it, fewer can live there; far short of it, they die.
- **Mutations** are typed the way geneticists type them: point mutation, gene duplication,
  regulatory change, loss of function, horizontal gene transfer, endosymbiosis, whole-genome
  duplication. Only spots next to the current genome can be reached.

### On the shore

The delta is one landscape seen at two sizes: a lobe-finned fish 20 centimetres per unit, an
arachnid 2 centimetres per unit. Water runs dry and comes back, air takes water out of the skin, and bodies weigh
more than their fins or legs can hold until bones or joints change.

## Rendering

Every pass writes linear HDR colour with view depth in alpha.

1. Shadow map; caustics from refracted wave geometry.
2. Opaque scene (MSAA).
3. Copy of the scene, used as the refraction source.
4. Translucent bodies: cells are ray-marched distance fields with refraction, volumetric
   cytoplasm and analytic organelles; fins and jellies are lit thin surfaces.
5. Water: per-channel extinction, in-scattering, volumetric light shafts.
6. Depth of field, then particles drawn as true bokeh discs, then bloom.
7. Filmic tone map, stage grade, lens effects, grain.

**Hundreds of bodies** (`src/view/realm/`). From afar a cell is a simple instanced body with its colours, close by it is drawn in full, with
everything inside and its hairs (`micro.ts`). Animals are instanced in three grades of detail and bend in the vertex shader
(`herd.ts`, `macro.ts`). A species keeps one colour on its bodies, its ground and its numbers. New genes run through a crowd one
after another, so a mutation can be seen spreading. Births, deaths, blows and sickness are all drawn on the individual they
happen to.

**The ground says who owns it** (`land.ts`): a ring in the colour of its owner around every place, and the dark beyond your sight.

Bodies are continuous parametric plans driven by the genome: one for cells, one for
vertebrates (lancelet-like to four-limbed), one for arthropods (worm-like to sea scorpion).
A lineage changes shape gradually instead of swapping models. The spine swims with
tail-beat frequency set by speed (Strouhal number about 0.3).

**Performance budget:** 60 fps at 1080p on a mid-range graphics card at high quality, and on a
recent integrated one at medium. The game never lowers anything by itself: it starts at high with
every pixel of the screen, and the player decides what to give up for speed.

**Settings:** four presets, and below them resolution (50 to 150% of the screen's own), edge
smoothing, shadows, rays of light, detail of cells and of the ground, frame rate limit, lens blur,
sharpness, film grain, brightness, text size, sound and camera. The world stays visible beside the page and every
change shows at once. The canvas always has as many pixels as the screen. When fewer are drawn,
the last pass enlarges and sharpens them, so text stays crisp at any setting. One exception to
"never by itself": if the graphics card gives up within a minute of a change, the page would
crash again after every reload, so the picture is lowered one step and the title page says so.

**Detail of the ground:** the scans of the ground come in two sizes, 1024 and 2048 pixels. The small
ones are always loaded first, so nobody waits; at high and ultra the large ones take their place as
soon as they have arrived. Only the habitat you are in and the next one keep the large size.

**Ultrawide:** the vertical field of view is fixed, so 21:9 and 32:9 show more world at the sides
instead of cutting the top and bottom. Lens effects count from a 16:9 frame, which keeps the
sides as bright and clear as the middle. Text and buttons stay in the middle 16:9, or move to
the edges if the player prefers.

## Controls

You look down on a map and tell groups what to do. Every order takes one movement of the hand and shows at once what it will do.

- **Drag from a place, let go at another.** An arrow follows the pointer. It says how many go, whether they could live there, and how a
  fight would go. Half of them leave, with Shift all, with Ctrl a quarter; three buttons change the usual share.
- **Or pick and send.** Click a place or a group, draw a frame around several, press A for everybody, then right-click where
  they should go.
- **Any spot will do.** Sent to bare ground they camp there, and find out what lies in the dark.
- **Time** stops, runs, or runs two or four times as fast. All orders work while it stands still.
- **The map moves only when you move it**: hold the right button, use the arrow keys, or click the small map. The wheel comes closer to what
  is under the pointer, the middle button turns the view.
- **Everything has a key**, and every key is written on what it does.
- **Learning** (`src/game/coach.ts`). One sentence at a time, in ten lessons, each shown when it is first of use and never again once done.

## Interface

A field instrument, not a game HUD. The one bold element is the figure every
palaeontologist knows: a **phylogeny drawn against the stratigraphic column**, in the
official colours of the International Chronostratigraphic Chart. During play it is a thin
column on the left edge that your marker climbs. At any time the phylogeny opens as the
web of DNA: your line is the bright one, and every end carries the name of what lives there today.

- **The chronicle** (`chronicle.ts`) at the top is a Muller plot, the way biologists draw evolution in a flask: how large each species was
  next to the others. On its right side lies what is coming.
- **The cards** on the right are the reward. What can be taken now is lit, and lies on the keys 1 to 3. A goal set in the web is always
  the first card, or the next gene on the way there is.
- **The way on** at the top left shows which genes each road still needs, and later on the place to hold.
- **The small map** is painted like a geologist's: the ground in the ICS colour of its age, with contour lines.
- **Numbers live on the map** (`overlay.ts`): how many live where, how full it is, who is on the way, how a fight stands, how many seconds are left.
- News lines are short, never more than three, and never push out a warning.

**Three classes in every body plan.** `src/sim/classes.ts` names them, the mutation that decides each (its
sign) and the steps of its path. `src/sim/trees/index.ts` sorts each tree by them: signs rule each other
out, and the steps after a sign need it. A road onward or an ending needs the sign of its class. A save from before there were classes
keeps the mutations that still fit together.

**One web for all of evolution** (`src/sim/web/`, `src/ui/web/`). It works like the great skill trees of role
playing games: many small steps, few that change everything.

- *Layout* (`build.ts`). LUCA lies in the middle, the other eleven body plans around it on a honeycomb. Each
  sits in a flower of rings; a ring is a circuit of six letters with whole genes around it. Three arms lead out
  between the rings, one for each class, to the next body plan or to something alive today. 695 letters,
  256 genes, 36 class genes, 12 body plans, 25 ends, 1,186 strands. No two spots touch and no strand runs
  through a spot; tests check it. Saves hold the places of letters, so the layout stays as it is.
- *Three sizes of change.* A letter is a point mutation worth a few percent (`letters.ts`). A gene is a part
  or an ability with a price. A class gene has a ring of DNA around it and decides what you become. All six
  letters of a ring count twice once it is complete, because genes work in networks.
- *Rules* (`rules.ts`). One mutation buys one spot next to one you have, and nothing is ever spent for you. A goal
  only decides what lies on the first card (`goalAhead`, `offers`), and it is kept through great steps for as long as it
  lies ahead. Along an arm the needed genes come first, so whoever walks to the end of it has all that the way on
  takes: 6 to 13 mutations.
- *Taking is provisional.* Clicks work on a copy of the run (`WebScreen.draft`), and closing the web passes them
  on to all of you. A click on something far away takes the whole way. Giving a step back lets everything fall out that
  hung on it.
- *Looking ahead* (`journey`, `standing.ts`). From any spot it is known how many mutations away it is, through
  however many body plans, and which strands lead there. If the line's own past would close a class on the way,
  it says which families it lacks.
- *Picture* (`painter.ts`, `shaders.ts`). A second WebGL canvas behind the page. Everything is drawn by
  formula: two rails around each other and a coloured pair of letters on every step, so it is as sharp from
  close up as from far away. The water around a body plan has the ICS colour of its time. The game's own
  canvas shrinks into the window at the top of the panel, where the living body shows every change.
- *For everyone.* Every spot one mutation can buy is a real button, arrow keys go from spot to spot, colours
  of families always come with a picture, and with reduced motion nothing moves by itself.

`src/ui/glyphs.ts` says which picture belongs to which gene and to which end. Eight of them did not exist and are
drawn in `tools/own-glyphs.mjs`; `npm run glyphs` puts all of them in one file. The portraits of the body plans
are photographs of the game's own bodies (`tools/portraits.mjs` and `tools/portraits.py`).

**The whole line in one strip.** Beside the arrival in a new place and on the last page stands the double helix
from the first cell to today, through all twelve body plans. Where roads part, the strands part, as when DNA is
copied. Coloured base pairs are genes, beads are what a body plan inherits. `src/ui/line.ts` works it out and
paints it, together with the sentences about what a mutation changes later on.

## Playing together

Up to four players on one map, each with a colony, genes, a web and powers of their own.

### Rules

- **Everybody has a seat** (`src/sim/realm/seat.ts`): what they know, what they see, the species they lead, their great step, their colours.
  The rules never ask what "you" do, only what somebody in a seat does. Alone there is one seat, and nothing changes.
- **A match is a race, not a war** (`src/sim/match.ts`). Everybody works on a great step of their own, and the shared ground makes them
  rivals. Three points for the first, two for whoever follows within 60 seconds, one for being carried along, one less each time that a
  colony dies out. The one who fights most does not win by it.
- **Nobody is out, and nobody waits.** A colony that has died out comes back from a refuge after 15 seconds, a little later each time.
  Whoever is late moves on with relatives who had the genes. A habitat ends after ten minutes at the latest.
- **Fair ground.** Of the maps a seed could give, one is taken on which all colonies begin equally well and far enough apart.
- The computer (`bot.ts`) leads colonies that are free, and those of players who have lost the connection. It plays by the same rules and
  sees no more than they would.

### How the worlds stay the same

- **Every computer works out the whole world by itself** (`src/game/party.ts`). Only what players ask for travels, and when it happens. The one who
  opened the room collects it, puts it in order and tells the others beat by beat, 30 beats a second. That is a few hundred bytes a second,
  however many live on the map.
- That works only if equal orders give equal worlds, down to the last bit. So the simulation has its own sine, logarithm and power
  (`src/core/exact.ts`), because browsers round those differently, its own random numbers, a fixed step, and one door for everything that
  comes from outside (`acts.ts`).
- **It is checked while they play.** Every three seconds each computer sends a number that stands for its whole world. If one ever differs,
  it gets a copy of the right one. In all tests that has never been needed.
- Only equal rules give equal worlds. The build works out a number from all files that belong to them (`vite.config.ts`), and a room
  lets in only those with the same one.
- Everybody waits for a computer that falls more than three seconds behind, and is told whom they are waiting for. When a page is out of
  sight, a worker keeps its clock going (`pulse.worker.ts`).

### How they find each other

- The computers are connected with WebRTC, everybody with the one who opened the room (`src/net/`). To begin that, each side has to pass on a
  short note, and that takes a place both can reach. Public Nostr relays pass on notes without an account. Ten are used at once, so one that
  works is enough.
- The code of the room has eight letters. The place to meet and the key for the notes are both derived from it (PBKDF2, AES-GCM), so a relay
  learns neither the code nor what is said.
- Whoever loses the connection knocks again by themselves, and gets their own colony back: by a number that only they and the host know,
  or by their name.

### What was rejected

- **A game server**, or one that passes everything on when no direct connection is possible (TURN): it would cost money every month.
  Without it, some networks in companies and schools stay out, and the game says so.
- **One computer that works everything out and sends pictures of the world to the others.** Far more to send, orders that feel late, and a match that ends
  with a jerk whenever a line is slow.
- **A shared colony for all players.** Everybody wants to choose their own genes.
- **Handing the room on by itself when its owner leaves.** Too much can go wrong for something so rare. Each of the others can play the match to its end
  alone. With the PC version they can also open a room for it by hand (see [Saved games](#saved-games)).

## Languages

English and Italian, and room for more. The English text in the code is the key, `src/lang/it.ts` is the table to Italian, and it is only
loaded when it is needed. The game starts in the language of the browser. A choice on the title page or in the settings is kept, and
starts the page over, after the life that is being lived has been saved.

- **Sentences are translated whole**, with gaps for names and numbers. Italian melts prepositions and articles into one word, so places
  carry their article in the table ("la|Fonte tiepida") and a sentence can ask for "{in:place}" to get "nella fonte tiepida".
- **Species names are saved without a language**: `=fish.toothRows 2` is "Teeth without end line 2" in one and "Linea Denti senza fine 2" in the
  other. In Italian every species name is feminine, so that all the sentences about them hold.
- **Nothing is left out by accident.** A test reads every text that the code hands to the language module, in any file, and fails when one
  has no translation or loses a gap. The browser test walks through all pages and habitats in Italian and looks for English words.

## The PC version

- It is a second build of the same source (`vite build --mode pc`), not a second game: one set of rules, texts and tests. What
  only one version has hangs on `DESKTOP` in `src/desktop.ts`, which the browser build fixes to nothing.
- The two never touch each other. The browser version lives in `index.html` and `site/`, the PC version in `pc/`, with its own
  copy of every asset, its own settings and saves, and its own updates. A line moves between them only in a file the player
  saves and loads.
- The window is Electron (`desktop/main.cjs`). The game is served from an address of its own (`evolve://game/`), may only load its own
  files, and has no access to the computer beyond full screen and quitting. Links open in the browser.
- Updates (`desktop/update.cjs`): `pc/game/site/files.json` lists every file with its checksum and says when it was built. At the
  start the program fetches what is newer, file by file, and uses it from the next start on. A version that did not arrive whole is
  thrown away. The installed files are never changed, so there is always something that works.
- The installer needs no administrator rights, removes only what it brought, and asks before it deletes saved games.

### Saved games

Only the PC version has them. All of it hangs on `src/game/keeper.ts`, which only that build ever loads. The browser version keeps the one line it
has, and all it knows about a saved match is the way back to its room.

- **Nothing is thrown away without asking.** A new life or another saved game used to take the place of the line that was there. Now that line goes
  on the shelf (`src/game/shelf.ts`). The last 20 that got there by themselves stay. What the player saved by hand stays until they delete it.
- **What the game has saved moves, what the player has saved is copied.** Going on with the first takes it off the shelf, so there is one of it and
  not one for every evening. A moment saved by hand can be played again and again.
- **A match is saved whole on every computer that has the PC version**: the world, the rules, the points, whose colony is whose. Whoever opened the
  room also keeps the numbers by which it knows the others, and opens it again with the same code, so an old link still works. Anybody else who was
  there can open the room as well, but with a new code, or there could be two rooms with the same one. If the first one is open already, they
  simply come in.
- **Everybody gets their own colony back**, by that number or else by their name. The computer plays for whoever is missing, and they can come in
  later. A free colony can be taken by somebody new. Until the host goes on, time stands still.
- **What is being played is written down every ten seconds** in IndexedDB. Local storage alone is not enough: Chromium brings it to the disk minutes
  later. In a test where the program was killed after 42 seconds, the first of nine saves was there in local storage, and all nine in IndexedDB.
  Whichever is newer counts at the next start.
- A match that was played to its end leaves nothing behind. One that is less than 20 seconds old, and a line in which nothing has happened yet, are
  not worth keeping, unless the player says so.
- When the rules of the game have changed so much that a match cannot go on, the game says so and leaves it where it is.

## Testing

- Unit tests for the web of DNA, the lineages, heritage, saving, and every rule of the map: places, births, hunger, fights,
  sight, events, sickness, hunters, powers, splitting, the great step.
- A headless bot (`bot.ts`) plays whole habitats in every lineage, slowly and fast, on calm, normal and hard. "Winnable" is
  measured, not assumed: on normal, a player who decides something every three seconds wins at least 13 of 16 in every lineage, and
  one who takes nine seconds wins every time on calm.
- Every gene is checked: reachable, has a cost, and closes only what it says it closes. The web is
  checked as a whole: layout, rules, the way to every spot, and giving steps back.
- The heritage is measured on hundreds of random lines: none gets stuck, and early genes change
  what comes later in most of them.
- Matches are played by several copies at once, over lines that are slow, uneven, silent or cut: all of them must have the same world.
- A browser test plays the built game with a real mouse and keyboard: sending groups in every way there is, moving the map, genes from the
  cards and in the web, goals, powers, events, saving, a great step, losing, an ending, every lineage in its habitat, all of it once
  more in Italian, four sizes of window in both languages, taking a line along in a file, the page where the PC version is
  downloaded, and a match of two players, who find each other over a relay of its own (`tests/e2e/relay.mjs`), lose each other and come back.
- The saved games of the PC version are played through as well: lines that take turns, files, deleting, a match that is reopened with a guest in the
  browser, and a program that dies in the middle of either.
