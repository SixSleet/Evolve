import type { Pipeline } from '../gfx/pipeline';
import type { World } from '../sim/world';
import type { StageView } from './stage-view';

export async function createView(pipeline: Pipeline, w: World): Promise<StageView> {
  if (w.stage.micro) return (await import('./micro-view')).MicroView.create(pipeline, w);
  return (await import('./macro-view')).MacroView.create(pipeline, w);
}
