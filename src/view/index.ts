import type { Pipeline } from '../gfx/pipeline';
import type { World } from '../sim/world';
import type { StageView } from './stage-view';

/** A stage whose scenery has not been built yet. */
export class NotBuilt extends Error {}

export async function createView(pipeline: Pipeline, w: World): Promise<StageView> {
  if (w.stage.micro) return (await import('./micro-view')).MicroView.create(pipeline, w);
  if (w.stage.id === 'delta') throw new NotBuilt(w.stage.id);
  return (await import('./macro-view')).MacroView.create(pipeline, w);
}
