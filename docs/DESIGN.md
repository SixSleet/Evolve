# Evolve: design

Play your own ancestry. You start as a single cell at a hydrothermal vent and follow one
unbroken line of descent for almost four billion years, until a fish-like animal hauls
itself onto a riverbank in the Late Devonian.

## Intent

The request: a browser game where the player starts as a cell and evolves gradually, with
realistic graphics *and* realistic logic, set in real places and times, free to host.

What that means here:

1. **You are playing your actual ancestors.** Every stage is a real clade on the line from
   LUCA to tetrapods. Each time you follow one offspring, the siblings you leave behind are
   the ancestors of something real (bacteria, fungi, jellyfish, insects, sharks...).
2. **Individuals never evolve; lineages do.** You cannot buy an upgrade mid-life. You
   survive, reproduce, and follow one of several offspring that already carry a heritable
   mutation. Every mutation has a cost.
3. **The rules come from biology and physics**, not from game convention (see "Simulation").
4. **It has to look like a nature documentary**, not a cartoon.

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
| Hosting | GitHub Pages via Actions | Free for public repos; the `dist/` folder also works on any static host |
| Backend | None | Saves live in `localStorage`; nothing to maintain or pay for |
| Environment assets | CC0 scans from Poly Haven, self-hosted | Real photogrammetry is the cheapest route to real-looking rock, mud and sky |
| Organisms | Procedural, generated from the genome | No scans exist of extinct animals, and bodies must morph with every mutation |
| Game space | Real 3D, third-person | A 2D petri dish is easier but cannot carry the later stages |
| Simulation | Pure TypeScript, no rendering imports | Lets a headless bot play every stage in tests |

## Stages

One world unit is a different real length in each stage, so the same camera and physics
code runs from a micrometre to a metre.

| # | Stage | Time | Place | Player | The crisis that drives selection |
| --- | --- | --- | --- | --- | --- |
| 1 | First cells | 4.2-3.5 Ga | Alkaline hydrothermal vent | LUCA, then an archaeon (about 1 µm) | Wandering hydrogen plumes, scalding fluid, viruses |
| 2 | The merger | 2.45-1.9 Ga | Sunlit microbial mat | Asgard archaeon (about 1-2 µm) | The Great Oxidation: oxygen is poison until you engulf a cell that breathes it |
| 3 | Hunters | 1.6-0.75 Ga | Between sand grains on a shallow seabed | Single-celled eukaryote, then a colony (10-100 µm) | Being eaten; the arms race for size |
| 4 | First animals | 635-550 Ma | Ediacaran seafloor, Nilpena | Ciliated ball, then an *Ikaria*-like worm (0.1-5 mm) | Oxygen cannot diffuse into a thick body |
| 5 | Backbone | 530-500 Ma | Cambrian shelf | *Pikaia*- then *Haikouichthys*-like (2-5 cm) | Predators with eyes |
| 6 | Jaws | 425-385 Ma | Devonian reef | Jawed fish, then lobe-finned fish (20-80 cm) | Armoured giants, then suffocating water |
| 7 | Landfall | 380-365 Ma | River delta | *Tiktaalik*- then *Ichthyostega*-like (1-1.5 m) | Weight, drying out, breathing air |

## The loop

1. **Live.** Find energy and building blocks, avoid being killed.
2. **Grow** to reproductive size.
3. **Reproduce.** The camera holds on the body. Three offspring are offered, each with a
   different heritable change; hovering one morphs the live body so the change is visible
   before choosing.
4. **Follow one.** Time jumps forward along the geological column.
5. Once the stage's key innovations are present, a **major transition** opens (for example,
   engulf an aerobic bacterium without digesting it).

Death is not game over. Another member of your population carries on, and the population
shrinks. If it reaches zero, the line is extinct and the stage restarts from its fossil
record (checkpoint).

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
- **Mutations** are drawn from what is reachable from the current genome. They have
  benefits, costs, and sometimes no effect at all.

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

Vertebrates come from one continuous parametric body plan, from lancelet-like to
four-limbed, so a lineage changes shape gradually instead of swapping models. The spine
swims with tail-beat frequency set by speed (Strouhal number about 0.3).

**Performance budget:** 60 fps at 1080p on a recent integrated GPU at medium quality.
Resolution and effects scale automatically from measured frame time.

## Interface

A field instrument, not a game HUD. The one bold element is a **stratigraphic column** down
the left edge in the official colours of the International Chronostratigraphic Chart; your
marker climbs it as you evolve. A scale bar, as on any micrograph, always shows the true
size of what you are looking at. Species names are set in italics, as taxonomy requires.

## Testing

- Unit tests for metabolism, genetics, ecology, world wrapping, and save/load.
- A headless bot plays every stage to its transition, so "winnable" is proven, not assumed.
- A browser smoke test loads every stage, checks for errors, and takes screenshots.
