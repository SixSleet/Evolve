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

/** The habitat behind a great step, made ready while the present one is still on screen. */
export class Next {
  readonly view: Promise<RealmScene>;
  private readonly road: string | null;

  /** Without a road the line has taken the step already. `built` are the settings that scenery depends on. */
  constructor(private readonly pipeline: Pipeline, camera: THREE.Camera, run: Run, road: Transition | null, readonly built: string) {
    this.road = road?.id ?? null;
    const then = structuredClone(run);
    if (road) cross(then, road);
    this.view = this.build(then, camera);
    // Whoever waits for it hears about it.
    this.view.catch(() => {});
  }
  private async build(run: Run, camera: THREE.Camera): Promise<RealmScene> {
    await survey(LINEAGES[run.lineage].stage);
    const view = await createRealmView(this.pipeline, new Realm({ run, seed: 1 }));
    await warm(this.pipeline.renderer, view.scene, camera, passesOf(view));
    return view;
  }
  /** Ready to be drawn. Its pictures take up room on the graphics card only from now on. */
  async open(): Promise<RealmScene> {
    const view = await this.view;
    await upload(this.pipeline.renderer, view.scene, passesOf(view));
    return view;
  }
  fits(road: Transition, built: string): boolean {
    return this.road === road.id && this.built === built;
  }
  /** Nobody goes there after all. */
  drop(): void {
    this.view.then((v) => v.dispose(), () => {});
  }
}
