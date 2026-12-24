import type * as THREE from 'three';
import { upload, warm } from '../gfx/warm';
import type { Pipeline } from '../gfx/pipeline';
import { layoutOf, survey } from '../sim/layout';
import { LINEAGES } from '../sim/lineages';
import { STAGES } from '../sim/stages';
import type { LineageId } from '../sim/trees';
import { createView } from './index';
import type { StageView } from './stage-view';

const passesOf = ({ env }: StageView) => [env.background, env.medium, env.shafts];

/** The next place, made ready while the present one is still on screen. */
export class Ahead {
  readonly view: Promise<StageView>;

  /** `built` are the settings that scenery depends on. */
  constructor(private readonly pipeline: Pipeline, camera: THREE.Camera, readonly lineage: LineageId, readonly map: number, readonly built: string) {
    this.view = this.build(pipeline, camera);
    // Whoever waits for it hears about it.
    this.view.catch(() => {});
  }
  private async build(pipeline: Pipeline, camera: THREE.Camera): Promise<StageView> {
    const lineage = LINEAGES[this.lineage], id = lineage.stage;
    await survey(id);
    const view = await createView(pipeline, { lineage, stage: STAGES[id], layout: layoutOf(id, this.map) });
    await warm(pipeline.renderer, view.scene, camera, passesOf(view));
    return view;
  }
  /** Ready to be drawn. Its pictures take up room on the graphics card only from now on. */
  async open(): Promise<StageView> {
    const view = await this.view;
    await upload(this.pipeline.renderer, view.scene, passesOf(view));
    return view;
  }

  fits(lineage: LineageId, map: number, built: string): boolean {
    return this.lineage === lineage && this.map === map && this.built === built;
  }
  /** Nobody goes there after all. */
  drop(): void {
    this.view.then((v) => v.dispose(), () => {});
  }
}
