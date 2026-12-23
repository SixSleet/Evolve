import type { Heightfield } from '../core/heightfield';
import * as fields from '../env/fields';

export type StageId = 'vent' | 'mat' | 'sand' | 'seafloor' | 'cambrian' | 'reef' | 'delta';

export interface Stage {
  id: StageId;
  index: number;
  title: string;
  place: string;
  /** Million years ago, start and end. */
  from: number;
  to: number;
  /** Life at low Reynolds number: no coasting, Brownian motion, ray-marched bodies. */
  micro: boolean;
  /** Seconds per day in the game, and how long that day really was. */
  day: number;
  dayHours: number;
  /** Highest reachable point. In the sea this is the water surface. */
  ceiling: number;
  /** What drives selection here. */
  crisis: string;
  field: () => Heightfield;
}

const list: Stage[] = [
  {
    id: 'vent', index: 1, title: 'First cells', place: 'Alkaline hydrothermal vent, ocean floor', from: 4200, to: 3500, micro: true, day: 0, dayHours: 0, ceiling: 78,
    crisis: 'Hydrogen from the vent is the only fuel there is. The plumes wander, the fluid scalds, and there are viruses.',
    field: fields.ventField,
  },
  {
    id: 'mat', index: 2, title: 'The great poisoning', place: 'Sunlit microbial mat, shallow sea', from: 2450, to: 1900, micro: true, day: 110, dayHours: 19, ceiling: 66,
    crisis: 'Some microbes have learned to split water. Their waste is oxygen, and there is more of it every day.',
    field: fields.matField,
  },
  {
    id: 'sand', index: 3, title: 'Hunters', place: 'Between sand grains, shallow seabed', from: 1600, to: 750, micro: true, day: 130, dayHours: 20, ceiling: 74,
    crisis: 'Cells have begun to swallow other cells. Everything here is food for something larger.',
    field: fields.grainField,
  },
  {
    id: 'seafloor', index: 4, title: 'First animals', place: 'Ediacaran sea floor, South Australia', from: 635, to: 550, micro: false, day: 160, dayHours: 22, ceiling: 60,
    crisis: 'The water holds little oxygen, and it seeps only a millimetre or two into a body.',
    field: fields.matgroundField,
  },
  {
    id: 'cambrian', index: 5, title: 'The arms race', place: 'Cambrian shelf, Chengjiang, China', from: 530, to: 500, micro: false, day: 160, dayHours: 22, ceiling: 56,
    crisis: 'Something can see you.',
    field: fields.shelfField,
  },
  {
    id: 'reef', index: 6, title: 'Giants', place: 'Devonian reef', from: 425, to: 385, micro: false, day: 170, dayHours: 22, ceiling: 46,
    crisis: 'Armoured hunters rule the reef, and water without oxygen creeps up from the deep.',
    field: fields.reefField,
  },
  {
    id: 'delta', index: 7, title: 'Landfall', place: 'River delta, Laurussia', from: 410, to: 365, micro: false, day: 180, dayHours: 22, ceiling: 40,
    crisis: 'Warm shallow water runs out of oxygen. Above it is air with nobody in it.',
    field: fields.deltaField,
  },
];

export const STAGES = Object.fromEntries(list.map((s) => [s.id, s])) as Record<StageId, Stage>;
export const STAGE_LIST: readonly Stage[] = list;
