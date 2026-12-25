import '@fontsource-variable/archivo/wdth.css';
import './ui/style.css';
import { Game } from './game/game';
import { LANG, missing, say } from './lang';

const root = document.getElementById('app')!;
const canvas = document.getElementById('c') as HTMLCanvasElement;
document.documentElement.lang = LANG;
canvas.setAttribute('aria-label', say('The world of the game'));

function sorry(text: string): void {
  root.innerHTML = '<div class="overlay veil"><div class="sheetpage"><div class="card"><h1></h1><p></p></div></div></div>';
  root.querySelector('h1')!.textContent = say('This cannot run here');
  root.querySelector('p')!.textContent = text;
}

declare global {
  interface Window { __game?: Game; __missing?: Set<string> }
}

// Made for a PC. A phone would only get a game it cannot steer.
if (!matchMedia('(any-pointer: fine)').matches) sorry(say('Evolve is made for a PC. It needs a keyboard, a mouse and a larger screen.'));
else if (!document.createElement('canvas').getContext('webgl2')) sorry(say('Evolve needs WebGL 2. Any recent version of Chrome, Edge, Firefox or Safari has it. If yours is recent, turn on hardware acceleration in its settings.'));
else {
  try {
    const game = new Game(root, canvas);
    window.__game = game;
    window.__missing = missing;
    game.start().catch((e: unknown) => {
      console.error(e);
      sorry(say('Something went wrong while building the world. Reload the page to try again. Your line is saved.'));
    });
  } catch (e) {
    console.error(e);
    sorry(say('The graphics could not start. Close other tabs that use a lot of graphics memory, then reload.'));
  }
}
