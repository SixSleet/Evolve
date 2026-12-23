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
npm test         # simulation, behaviour and mutation tree tests
npm run test:e2e # plays the built game with a real mouse (needs Playwright)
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
| River delta | 410 to 365 million years ago | The first four-legged animal, the first land arthropod |

## Controls

Made for a PC with a mouse. You point at things and choose what to do; your body does the rest.

| | |
| --- | --- |
| Click in the water or on the ground | Go there. Double-click to hurry |
| Click on something | A menu opens around it: eat it, follow it, keep away from it, hide behind it, ask what it is |
| Right-click | More choices, for any place |
| Shift and click | Do it after everything else |
| Strip on the right edge | Rise or dive |
| Hold the right button and move | Turn the camera |
| Wheel | Closer or further away |
| Follow, Behind, Free (bottom right) | The camera stays on your body, stays on it and turns with it, or goes where you put it |
| V | Switches between a camera on your body and a free one |
| Arrow keys or middle button | Move a free camera |
| Space, 1, 2, 3 | Stop time, or let it run faster. You can give orders while time stands still |
| F, H, R, X, B | Feed, hide, rest, get away, get air |
| Q, W, T, A, S, D | What your mutations let you do: fire poison darts, roll up, sting, dig in, light up a scent trail. The buttons appear once you carry the gene |
| E | Divide or reproduce, when fully grown |
| G | Look at your genome |
| I | Instinct on or off. With instinct on, a body without orders feeds itself and runs from hunters |
| O | Settings |
| P or Esc | Menu |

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
