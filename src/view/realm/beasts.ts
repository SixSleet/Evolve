/** Animals that are not yours: those who live in a place anyway, and the large hunters. Each is a species that is known from rock. */
import { arthropodAt, fishAt, softAt, type Maker } from '../../bio/flock';
import { buildWorm, cephalopod, dickinsonia, hunterWorm, ikariaForm, kimberella, priapulid } from '../../bio/soft';
import { anomalocaris, landArachnid, marrella, millipede, opabinia, springtail, trilobite } from '../../bio/species-arthropod';
import { bothriolepis, cladoselache, dunkleosteus, hyneria, youngLobefin } from '../../bio/species-fish';
import type { StageId } from '../../sim/stages';
import { earlyScorpion, type Gait } from '../macro-body';

export interface Look {
  make: Maker;
  gait: Gait;
  /** Body origin above its lowest point, in body lengths. */
  ride: number;
  texture?: number;
  /** How far the mouth opens, radians. */
  gape?: number;
}

/** A trilobite of the Devonian: rounder, without spines, with large eyes. */
const phacopid = () => {
  const f = trilobite();
  Object.assign(f, { genal: 0, pleural: 0, antennae: 0.36, eyes: { s: 0.13, q: 0.2, radius: 0.046, stalk: 0, count: 1, flat: 1 } });
  f.profile = f.profile.map(([s, a, t, b, w, q]) => [s, a, t * 1.35, b, w * 0.86, q] as const);
  return f;
};

/** Those that were there before you came, with their length on the map. `land`: where the ground is dry or not. */
export interface Local extends Look { size: number; land?: boolean }
export const LOCALS: Partial<Record<StageId, Local[]>> = {
  seafloor: [
    { make: softAt(kimberella), gait: 'creep', ride: 0.05, size: 3.6 },
    { make: softAt(dickinsonia), gait: 'creep', ride: 0.09, size: 4.4, texture: 1024 },
    { make: softAt(() => buildWorm(ikariaForm())), gait: 'creep', ride: 0.14, size: 2.6, texture: 256 },
  ],
  cambrian: [
    { make: arthropodAt(trilobite), gait: 'walk', ride: 0.16, size: 3.9 },
    { make: softAt(priapulid), gait: 'creep', ride: 0.045, size: 4.8, texture: 256 },
    { make: arthropodAt(marrella), gait: 'swim', ride: 0.12, size: 3 },
  ],
  reef: [
    { make: arthropodAt(phacopid), gait: 'walk', ride: 0.16, size: 3.6 },
    { make: fishAt(bothriolepis), gait: 'swim', ride: 0.075, size: 5 },
    { make: softAt(() => cephalopod(true)), gait: 'swim', ride: 0.2, size: 3.4 },
  ],
  delta: [
    { make: fishAt(youngLobefin), gait: 'swim', ride: 0.09, size: 4.2, land: false },
    { make: arthropodAt(millipede), gait: 'walk', ride: 0.05, size: 4.6, land: true },
    { make: arthropodAt(landArachnid), gait: 'walk', ride: 0.35, size: 2.4, land: true },
    { make: arthropodAt(springtail), gait: 'walk', ride: 0.16, size: 2, land: true },
  ],
};

/** The bodies of the large hunters, by their names in the simulation. */
export const BEASTS: Record<string, Look> = {
  hunterWorm: { make: softAt(hunterWorm), gait: 'creep', ride: 0.045 },
  opabinia: { make: arthropodAt(opabinia), gait: 'swim', ride: 0.12 },
  anomalocaris: { make: arthropodAt(anomalocaris), gait: 'swim', ride: 0.12, texture: 1024 },
  cladoselache: { make: fishAt(cladoselache), gait: 'swim', ride: 0.12, texture: 1024 },
  dunkleosteus: { make: fishAt(dunkleosteus), gait: 'swim', ride: 0.16, texture: 2048, gape: 0.75 },
  landScorpion: { make: arthropodAt(earlyScorpion), gait: 'walk', ride: 0.3, texture: 1024 },
  hyneria: { make: fishAt(hyneria), gait: 'swim', ride: 0.12, texture: 2048, gape: 0.7 },
};
