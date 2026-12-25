import type * as THREE from 'three';
import type { Pipeline } from '../gfx/pipeline';
import { upload, warm } from '../gfx/warm';
import { survey } from '../sim/layout';
import { LINEAGES, type Transition } from '../sim/lineages';
import { Realm } from '../sim/realm/realm';
import { cross, type Run } from '../sim/run';
import { createRealmView } from '../view/realm';
import type { RealmScene } from '../view/realm/scene';

const passesOf = ({ env }: RealmScene) => [env.background, env.medium, env.shafts];

/** The scenery of a map, drawn once out of sight so that nothing stutters when it comes on screen. */
export async function scenery(pipeline: Pipeline, camera: THREE.Camera, r: Realm): Promise<RealmScene> {
  const view = await createRealmView(pipeline, r);
  await warm(pipeline.renderer, view.scene, camera, passesOf(view));
  return view;
}
/** Its pictures take up room on the graphics card only from now on. */
export const unpack = (pipeline: Pipeline, view: RealmScene): Promise<void> => upload(pipeline.renderer, view.scene, passesOf(view));

/** The habitat behind a great step, made ready while the present one is still on screen. */
export class Next {
  readonly view: Promise<RealmScene>;
  /** The step, and what the line would be born with after it: the ground depends on both. */
  private readonly to: string;

  /** Without a road the line has taken the step already. `built` are the settings that scenery depends on. */
  constructor(private readonly pipeline: Pipeline, camera: THREE.Camera, run: Run, road: Transition | null, readonly built: string) {
    const then = structuredClone(run);
    if (road) cross(then, road);
    this.to = `${road?.id} ${then.genome.join()}`;
    this.view = this.build(then, camera);
    // Whoever waits for it hears about it.
    this.view.catch(() => {});
  }
  private async build(run: Run, camera: THREE.Camera): Promise<RealmScene> {
    await survey(LINEAGES[run.lineage].stage);
    return scenery(this.pipeline, camera, new Realm({ run, seed: 1 }));
  }
  /** Ready to be drawn. */
  async open(): Promise<RealmScene> {
    const view = await this.view;
    await unpack(this.pipeline, view);
    return view;
  }
  fits(run: Run, road: Transition, built: string): boolean {
    const then = structuredClone(run);
    cross(then, road);
    return this.to === `${road.id} ${then.genome.join()}` && this.built === built;
  }
  /** Nobody goes there after all. */
  drop(): void {
    this.view.then((v) => v.dispose(), () => {});
  }
}
