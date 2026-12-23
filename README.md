# Evolve

**Play it in your browser: https://sixsleet.github.io/Evolve/**

A browser game about the evolution of life. You start as a single cell at a hydrothermal vent, 4.2 billion years ago. Every time you reproduce, your DNA is copied with a few mistakes, and you choose which one to keep. Each mutation costs something, some close other paths for good, and what you have collected decides what you can become.

Runs entirely in the browser with WebGL 2. No server, no account, no tracking. Progress is saved on your own machine.

## Play it locally

```sh
npm install
npm run dev      # opens a development server
npm run build    # writes the finished site to dist/
npm run pages    # rebuilds the version the link above serves
npm test         # simulation and mutation tree tests
```

## What is playable

| Stage | Time | You can be |
| --- | --- | --- |
| Hydrothermal vent | 4,200 million years ago | LUCA |
| Microbial mat | 2,450 million years ago | Asgard archaeon, cyanobacterium |
| Between sand grains | 1,260 million years ago | Hunting protist, green alga |
| Ediacaran sea floor | 560 million years ago | First animal: worm, polyp, jellyfish, lobopod |
| Cambrian shelf | 515 million years ago | Early chordate, early arthropod |
| Devonian reef | 380 million years ago | Jawed fish, sea scorpion |

The last stage, the first steps on land in a river delta, is simulated and tested. Its graphics are in progress.

## Controls

Made for a PC with a keyboard and a mouse. A gamepad works too.

| | |
| --- | --- |
| Mouse, wheel | Look around, zoom |
| W A S D | Move. W goes where you look |
| Space, C | Up, down |
| Shift or right mouse button | Sprint |
| Click or F | Bite |
| E | Reproduce, when growth is full |
| G | Look at your genome |
| P or Esc | Pause |

## Hosting

https://sixsleet.github.io/Evolve/ is this repository, served by GitHub Pages as it is, for free. `index.html` and `site/` are the built game. After changing the code, run `npm run pages`, commit and push, and the link updates by itself.

`npm run build` makes a self-contained copy in `dist/` that works on any static host.

## Credits

Surface scans and rock models from [Poly Haven](https://polyhaven.com), CC0. Typeface [Archivo](https://github.com/Omnibus-Type/Archivo), SIL Open Font License 1.1. Rendering with [Three.js](https://threejs.org), MIT.
