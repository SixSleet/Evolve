/**
 * The picture beside the installer: four habitats of the game as layers of rock, the oldest at the bottom.
 * node tools/side.mjs <delta> <reef> <seabed> <vent>   (pictures from the game, at least 984 × 468)
 * Needs ImageMagick. Writes desktop/side.bmp.
 */
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

// The colours the International Commission on Stratigraphy gives to these ages, as in the column in the game.
const AGES = ['#CB8C37', '#B3E1B6', '#F74370', '#AE027E'], W = 164, H = 314, BAND = 7, heights = [78, 78, 79, 79];
const layers = process.argv.slice(2).flatMap((spec, i) => {
  const [file, box] = spec.split('@'), high = heights[i], wide = W - BAND;
  return ['(', '(', '-size', `${BAND}x${high}`, `xc:${AGES[i]}`, ')', '(', file, ...(box ? ['-crop', box, '+repage'] : []), '-resize', `${wide}x${high}^`, '-gravity', 'center', '-extent', `${wide}x${high}`, '-unsharp', '0x0.6+0.6+0', ')', '+append', ')'];
});
if (process.argv.length !== 6) throw new Error('Four pictures, please.');
execFileSync('convert', [...layers, '-append', '-size', `${W}x${H}`, '-type', 'TrueColor', '-define', 'bmp:format=bmp3', `BMP3:${fileURLToPath(new URL('../desktop/side.bmp', import.meta.url))}`]);
