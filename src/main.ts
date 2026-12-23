import '@fontsource-variable/archivo/wdth.css';
import './ui/style.css';
import { Game } from './game/game';

const root = document.getElementById('app')!;
const canvas = document.getElementById('c') as HTMLCanvasElement;

function sorry(text: string): void {
  root.innerHTML = '<div class="overlay veil"><div class="sheetpage"><div class="card"><h1>This cannot run here</h1><p></p></div></div></div>';
  root.querySelector('p')!.textContent = text;
}

declare global {
  interface Window { __game?: Game }
}

// Made for a PC. A phone would only get a game it cannot steer.
if (!matchMedia('(any-pointer: fine)').matches) sorry('Evolve is made for a PC. It needs a keyboard, a mouse and a larger screen.');
else if (!document.createElement('canvas').getContext('webgl2')) sorry('Evolve needs WebGL 2. Any recent version of Chrome, Edge, Firefox or Safari has it. If yours is recent, turn on hardware acceleration in its settings.');
else {
  try {
    const game = new Game(root, canvas);
    window.__game = game;
    game.start().catch((e: unknown) => {
      console.error(e);
      sorry('Something went wrong while building the world. Reload the page to try again. Your line is saved.');
    });
  } catch (e) {
    console.error(e);
    sorry('The graphics could not start. Close other tabs that use a lot of graphics memory, then reload.');
  }
}
