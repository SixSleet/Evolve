# Evolve

A browser game about the evolution of life. You start as a single cell at a hydrothermal vent, 4.2 billion years ago. Every time you reproduce, your DNA is copied with a few mistakes, and you choose which one to keep. Each mutation costs something, some close other paths for good, and what you have collected decides what you can become.

Runs entirely in the browser with WebGL 2. No server, no account, no tracking. Progress is saved on your own machine.

## Play it locally

```sh
npm install
npm run dev      # opens a development server
npm run build    # writes the finished site to dist/
npm test         # simulation and mutation tree tests
```

## What is playable

| Stage | Time | You can be |
| --- | --- | --- |
| Hydrothermal vent | 4,200 million years ago | LUCA |
| Microbial mat | 2,450 million years ago | Asgard archaeon, cyanobacterium |
| Between sand grains | 1,260 million years ago | Hunting protist, green alga |

The simulation for the later stages (first animals, the Cambrian, the Devonian reef, the first steps on land) is written and tested. Their graphics are in progress.

## Controls

| | Keyboard and mouse | Touch |
| --- | --- | --- |
| Look | Mouse | Drag with the right thumb |
| Swim | W A S D, W goes where you look | Left thumb |
| Up, down | Space, C | Up |
| Sprint | Shift | Sprint |
| Bite | Click or F | Tap |
| Reproduce | E, when growth is full | Tap the prompt |
| Pause | Esc or P | Pause |

## Hosting

`npm run build` produces plain static files with relative paths, so any static host works. The workflow in `.github/workflows/pages.yml` publishes to GitHub Pages on every push to `main`. Turn it on once under Settings, Pages, Build and deployment, Source: GitHub Actions.

## Credits

Surface scans and rock models from [Poly Haven](https://polyhaven.com), CC0. Typeface [Archivo](https://github.com/Omnibus-Type/Archivo), SIL Open Font License 1.1. Rendering with [Three.js](https://threejs.org), MIT.
