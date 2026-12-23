# Evolve: design

You start as a single cell at a hydrothermal vent four billion years ago. Every time you
reproduce, you choose which mutation your line carries forward. Those choices have costs,
close some doors for good, and decide what you become: the first animal to walk on land, a
sea scorpion, a shark, a jellyfish, or the ancestor of every plant.

## Intent

The request: a browser game where the player starts as a cell and evolves gradually, with
realistic graphics *and* realistic logic, set in real places and times, free to host.

What that means here:

1. **You choose how the DNA changes, from the very first cell.** Mutations form a tree with
   branches, prerequisites, and either/or forks. Every mutation has consequences: a cost
   you feel straight away, and paths it closes later.
2. **Individuals never evolve; lineages do.** You cannot buy an upgrade mid-life. You
   survive, reproduce, and follow the offspring that carries the mutation you picked.
3. **The branches are the real tree of life.** The big forks are the ones that actually
   happened. What you did not become is named (sharks, corals, plants, insects...).
4. **The rules come from biology and physics**, not from game convention (see "Simulation").
5. **It has to look like a nature documentary**, not a cartoon.

### Non-goals

- Land ecosystems after the first landfall, dinosaurs, mammals, humans. Procedural fur,
  forests and faces would miss the realism bar. The story ends at the shoreline.
- Multiplayer, accounts, servers, analytics.
- Magic: no currencies, no levels, no instant upgrades.

### Failure modes to avoid

- A tech demo with no game in it.
- Anachronisms (diatoms in the Proterozoic, birdsong in the Devonian).
- A beautiful page that runs at 10 fps.

## Decisions

| Question | Choice | Why, and what was rejected |
| --- | --- | --- |
| Rendering | Three.js on WebGL2 with a custom HDR pipeline | WebGPU is not everywhere yet; a full engine export (Unity/Godot WASM) costs 20-40 MB and looks generic |
| Language / build | TypeScript, Vite | Static output, relative paths, works from any folder |
| Hosting | GitHub Pages, straight from the branch | Free for public repos. `npm run pages` commits the built game next to its source, so no workflow has to run; `dist/` also works on any static host |
| Platform | PC with a mouse | Pointing at things needs precision, and the picture needs a real graphics card. A phone gets a message instead of a poor version |
| Backend | None | Saves live in `localStorage`; nothing to maintain or pay for |
| Environment assets | CC0 scans from Poly Haven, self-hosted | Real photogrammetry is the cheapest route to real-looking rock, mud and sky |
| Organisms | Procedural, generated from the genome | No scans exist of extinct animals, and bodies must morph with every mutation |
| Game space | Real 3D, third-person | A 2D petri dish is easier but cannot carry the later stages |
| Simulation | Pure TypeScript, no rendering imports | Lets a headless bot play every stage in tests |

## Stages

One world unit is a different real length in each stage, so the same camera and physics
code runs from a micrometre to a metre. The environment of a stage is shared; the body,
diet and part of the web of DNA depend on the lineage that arrives there.

| # | Stage | Time | Place | The crisis that drives selection |
| --- | --- | --- | --- | --- |
| 1 | First cells | 4.2-3.5 Ga | Alkaline hydrothermal vent | Wandering hydrogen plumes, scalding fluid, viruses |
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

## The loop

1. **Live.** Find energy and building blocks, avoid being killed.
2. **Grow** to reproductive size.
3. **Reproduce** and open the **web of DNA**. Taking a spot shows the change to the
   DNA, what it gives, what it costs and what it closes off, and morphs the live body so
   you see the result before committing.
4. **Follow that offspring.** Time jumps forward along the geological column.
5. Once a stage's key innovations are present, its **major transitions** open. These are
   the forks between lineages, and each is something you do in the world (for example,
   engulf an aerobic bacterium without digesting it).

A body plan's part of the web holds far more than one line can take, so two runs differ.

Death is not game over. Another member of your population carries on, but the population
shrinks, and a small population holds fewer mutants, so **you get fewer mutations next time**
(mutation supply, N x mu, is how adaptation is limited in nature). At zero the
line is extinct and the stage restarts from its fossil record.

## Heritage: one line of DNA

What happens in the first cell has to matter at the end (`src/sim/heritage.ts`).

- Every mutation belongs to one of **nine gene families**. Where a family has few mutations to offer in
  a stage, each counts for more, and a gene gains weight with every stage it is carried.
- A family's **lead** is how far a line stands out from what is usual for lines that took the same
  roads with as many mutations, in standard deviations. Counting genes alone would not do: every fish
  has jaws, so jaws say nothing about this fish. Only free choices shape a line.
- In every later stage the two leading families each **hand on a gene** the line is born with (`HEIRS`).
  Each class has two families as its roots (`ROOTS`): the best rooted class **comes easily** and brings
  its next step for free, the worst rooted one is **closed**. The only way on is never closed, and
  no two inherited genes shut a class, so a line cannot get stuck. Tests check every pair.
- At the end, the families that lead choose the **living species** among those of that ending
  (`src/sim/kin.ts`).
- All families together give the body small standing bonuses.
- `forecast` follows a line's strengths as far as it can go, and `ripples` lists what one more gene
  changes in every later stage. Both run live while the player looks at a mutation. Measured on random lines,
  one exchanged gene of the first cell changes a class later on in over 80% of them and the species in over 55%.
- Inherited genes do not count again, survive an extinction and come back when a stage is replayed.

## Exploration

Growing and dividing alone left nothing to look for, so every stage has places and genes to find.

- **Landmarks** (`src/sim/sites.ts`): five to a stage, each something that exists or is known from
  fossils, with its own story. What stands there belongs to the layout, so it is solid, gives cover and
  can be pointed at. `src/sim/layout.ts` places them at least 52 units apart and one of them within 78 of
  the start, in twelve ways; the seed of a line decides which.
- **Reward.** Experience never changes genes. A new place means room for more of the kind, more offspring
  and so more mutations: two more for the next division.
- **Finds** (`World.finds`): two genes per generation that lie loose (cells take up DNA from burst
  neighbours) or are carried by a stranger of the same kind (gene flow). The first leads towards the
  way on if one does. Never one that decides a class or shuts anything out: those stay with the player.
- **The chart** (`src/sim/chart.ts`) fills in around the body and is handed down until the line leaves
  the stage.
- **The map** (`src/ui/map.ts`) is painted like a geological map: the ground in the ICS colour of its age,
  with contour lines, blank where nobody has been. The small one turns with the camera, the large one
  holds the stories. Signs at the edge of the picture lead to the nearest place and gene, and a click on
  a sign, on the map or on Explore sends the body there. It goes around hunters and eats on the way.

## Events

Places alone do not change while you play. `src/sim/happenings.ts` lets something happen 16 to 32
seconds after the last thing is over, with a place and a time limit of 48 to 90 seconds: 17 kinds that feed, hunters on your trail, strangers with a gene,
and changes of the water itself. Each kind comes once before any comes again.

- **Real causes only.** Each one is something that is known to happen, or did: vents pulse with the tides,
  bacteria swarm to dying cells within seconds, trilobites moulted in crowds.
- **Nothing is made for it.** Animals and food are moved from out of sight, keep their number, and go
  their own way afterwards. Renderers have fixed counts anyway. The one that lies there dead is laid out
  as a real body and replaced once nobody is looking.
- **Worth the trip.** At a feast you grow up to twice as fast (`You.rich`). Measured with bodies that
  answer against bodies that just go on feeding: the feasts pay by 10 to 45 percent. Two are different:
  a bursting cell close to viruses is a gamble, and moving up out of dead water saves lives, not time.
- **An answer that works.** Card, sign, map and the key C all give the same order (`answer` in
  `src/sim/choices.ts`): go there and feed, hide, swim up. A hunter walks a trail to where you were last
  noticed and looks elsewhere when little is to be seen of you. Large swimmers cannot follow into water
  above `SHALLOW`. The topmost layer of the reef always keeps some oxygen, since waves stir in air.
- **It never decides for you.** The game goes back to normal speed when something starts, nothing else.

## Simulation

Fixed 60 Hz step, deterministic for a given seed.

- **Energy and matter are separate.** Energy (ATP) keeps you alive and moving. Building
  blocks (C, N, P) become biomass. You need both to reproduce.
- **Uptake** follows Michaelis-Menten/Monod kinetics, capped by the diffusion limit
  `4πDRC` for small cells. Predators follow a Holling type II response (handling time).
- **Maintenance** scales with mass: exponent above 1 for prokaryotes, about 1 for
  protists, about 3/4 for animals (DeLong et al. 2010), and with temperature by Q10.
- **ATP yield** follows the pathway you actually have: about 1 per H2/CO2 reaction set,
  2 per glucose by fermentation, about 30 by respiration.
- **Movement** depends on Reynolds number. Microbes stop within an atom's width when they
  stop swimming, and Brownian motion turns them. Fish coast.
- **Oxygen** reaches tissue by diffusion until you evolve gills and a circulation, so body
  thickness is limited before that.
- **Everyone else evolves too.** Each species has a gene pool. New individuals are mutated
  copies of ones that survived, so prey you hunt by speed gets faster.
- **Mutations** are typed the way geneticists type them: point mutation, gene duplication,
  regulatory change, loss of function, horizontal gene transfer, endosymbiosis, whole-genome
  duplication. Only nodes adjacent to the current genome can be reached.

### Actions that come from mutations

Eating, hiding, resting and fleeing are there from the start. Anything beyond that has to
evolve: 43 genes each bring one action, such as firing darts, rolling up, digging in, stinging
or a jump backwards. A body carries at most six at a time, on Q, W, T, A, S and D, and the
player can swap which ones.

- **Postures** are held (rolled up, dug in, resting as a cyst). They protect or hide, and cost
  feeding, breath or both while they last.
- **Strikes** happen in a moment (a dart, a tail sting, a cloud of ink) and need time and energy
  before the next one.
- **Instinct uses them too**, with a little less skill than an attentive player.
- Each one follows something a living or fossil relative does.

### On the shore

The delta is one landscape seen at two sizes: a lobe-finned fish 20 centimetres per unit, an
arachnid 2 centimetres per unit. Air carries oxygen but takes water out of the skin, bodies weigh
more than their fins or legs can hold until bones or joints change, and hunters are bound to the
side they are built for.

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

On the delta the lens can be above or below the water. From above, the surface refracts and
absorbs what is under it and mirrors the sky, the clouds and the trees behind it (screen-space
reflection, with the analytic sky where the picture ends). From below it is the bright window of
Snell's law.

Bodies are continuous parametric plans driven by the genome: one for cells, one for
vertebrates (lancelet-like to four-limbed), one for arthropods (worm-like to sea scorpion).
A lineage changes shape gradually instead of swapping models. The spine swims with
tail-beat frequency set by speed (Strouhal number about 0.3).

**Performance budget:** 60 fps at 1080p on a mid-range graphics card at high quality, and on a
recent integrated one at medium. The game never lowers anything by itself: it starts at high with
every pixel of the screen, and the player decides what to give up for speed.

**Settings:** four presets, and below them resolution (50 to 150% of the screen's own), edge
smoothing, shadows, rays of light, detail of cells, frame rate limit, lens blur, sharpness, film
grain, brightness, text size, sound and camera. The world stays visible beside the page and every
change shows at once. The canvas always has as many pixels as the screen. When fewer are drawn,
the last pass enlarges and sharpens them, so text stays crisp at any setting. One exception to
"never by itself": if the graphics card gives up within a minute of a change, the page would
crash again after every reload, so the picture is lowered one step and the title page says so.

**Ultrawide:** the vertical field of view is fixed, so 21:9 and 32:9 show more world at the sides
instead of cutting the top and bottom. Lens effects count from a 16:9 frame, which keeps the
sides as bright and clear as the middle. Text and buttons stay in the middle 16:9, or move to
the edges if the player prefers.

## Controls

You watch a living thing and tell it what to do, the way you direct people in The Sims, or take
it by the hand for a while.

- **Lead by hand.** While the left button is held the body swims after the pointer, and hunts
  whatever edible thing is under it. In open water the pointer moves in a plane that faces the
  lens, so up on the screen is up in the water. Close to the bottom that plane lies flat, and
  the body moves over the landscape. A ring shows the target, a line below it the depth.
- **Stay.** Where the hand lets go, or an order ends, the body stays. It eats what comes within
  easy reach and holds its place in the current. It only roams when told to feed, or before it
  would starve.
- **The next step is always on screen**: what the class still needs, or, once it has everything,
  what to do, how far it is, a mark in the world and a button that does it. The web has the same
  button, and a goal set there stays on screen with the number of mutations to go.
- **Point and choose.** A click on the water or the ground sends the body there. A click on
  anything else opens a menu around it with what this body can really do with that thing. What
  it cannot do is shown too, with the reason, because that is what evolution might change.
- **Orders queue** and take time. The body finds its way around rocks, heat, poison and
  stingers, leans into the current, and tires.
- **Instinct** is what it does by itself: until the first order it feeds, rests, gets air and runs from hunters,
  enough to stay alive but not to do well. Hunters interrupt careless orders. It can be
  switched off.
- **Time** stops, runs, or runs up to three times as fast. Orders and the camera work while it
  stands still, and being noticed by a hunter brings it back to normal speed.
- **The camera is attached to the body** and only turns when the player turns it: right button to
  turn, wheel to come closer. It can also stay behind the body and turn with it, or be set free
  and moved over the ground. The three choices are always on screen, and an arrow points to the
  body whenever it is out of the picture. What stands between the lens and the body is cut away.
- **Deeds**, such as swallowing a bacterium without digesting it, are orders like any other.

## Interface

A field instrument, not a game HUD. The one bold element is the figure every
palaeontologist knows: a **phylogeny drawn against the stratigraphic column**, in the
official colours of the International Chronostratigraphic Chart. During play it is a thin
column on the left edge that your marker climbs. When you reproduce, the phylogeny opens as the
web of DNA: your line is the bright one, and every end carries the name of what lives there today.
A scale bar, as on any micrograph, always shows the true size of
what you are looking at.

**Three classes in every stage.** `src/sim/classes.ts` names them, the mutation that decides each (its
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
- *Rules* (`rules.ts`). One mutation buys one spot next to one you have. `supply` says how many turn up per
  generation: two to seven, more with a larger population. What is not used is kept. Along an arm the needed
  genes come first, so whoever walks to the end of it has all that the way on takes: 6 to 13 mutations,
  about three generations.
- *Taking is provisional.* Clicks work on a copy of the run (`WebScreen.draft`), and only "Live on" makes them
  real. A click on something far away takes the whole way. Giving a step back lets everything fall out that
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

**The whole line in one strip.** Beside the arrival in a new stage and on the last page stands the double helix
from the first cell to today, through all twelve body plans. Where roads part, the strands part, as when DNA is
copied. Coloured base pairs are genes, beads are what a body plan inherits. `src/ui/line.ts` works it out and
paints it, together with the sentences about what a mutation changes later on.

On the right edge, opposite the column of time, is the column of water: coloured by what
matters at each height here (heat, oxygen, light, ultraviolet), with a mark where you are. A
click on it changes your depth. The menu around a thing branches off it like a small family
tree. The tray at the bottom holds time, orders, actions and needs, and its top edge is your
growth. "What is it?" opens a short field note on any species or rock, with its real size.

## Testing

- Unit tests for metabolism, genetics, ecology, world wrapping, and save/load.
- A headless bot plays every lineage to its ending, so "winnable" is proven, not assumed.
- Every order is carried out in the real simulation, and every body is left to its instinct
  for two minutes in several worlds: it has to stay alive and grow without help.
- Every gene is checked: reachable, has a cost, and closes only what it says it closes. The web is
  checked as a whole: layout, rules, the way to every spot, and giving steps back.
- The heritage is measured on hundreds of random lines: none gets stuck, and early genes change
  what comes later in most of them.
- A browser test plays the built game with a real mouse and keyboard: every control, the web of DNA
  and one whole generation, the map with a place and a gene to find, events, and orders and menus in
  every stage.
