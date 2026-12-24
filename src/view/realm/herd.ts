/** Many animals of one kind, in the colours of their side. */
import * as THREE from 'three';
import { Creature, type CreatureModel, type Pose } from '../../bio/creature';
import type { Lod, Maker, Sight } from '../../bio/flock';
import type { Skin } from '../../bio/skin';
import type { LitHooks } from '../../gfx/lit';
import type { Pipeline } from '../../gfx/pipeline';

const lum = (c: THREE.Color) => 0.28 * c.r + 0.62 * c.g + 0.1 * c.b;
/** Everything on a body that has the colour of its skin. Eyes, teeth and the inside of the mouth keep theirs. */
const COATS = ['back', 'flank', 'belly', 'accent', 'finColor', 'finEdge', 'limbColor', 'softColor'] as const satisfies readonly (keyof Skin)[];

/** The same body in another colour: what was light stays light, and every pattern stays. */
function dyed(m: CreatureModel, to: THREE.Color): CreatureModel {
  const skin = { ...m.skin }, l = lum(to);
  for (const k of COATS) {
    // Seen from above one sees their backs, and those are dark by nature: they get some light.
    const was = skin[k], own = to.clone().multiplyScalar((0.16 + 0.8 * lum(was)) / l);
    skin[k] = was.clone().lerp(own, 0.74);
  }
  // Nobody would find a clear body among the others from up here.
  return { ...m, skin, ...(m.clear && { clear: m.clear * 0.55 }) };
}

export class Herd {
  /** For looking at closely, for the middle distance and for the map as a whole. The first is only made when somebody comes that close. */
  private near: Creature | null = null;
  private readonly mid: Creature;
  private readonly far: Creature;
  private wanted = false;

  constructor(private readonly pipeline: Pipeline, private readonly scene: THREE.Object3D, private readonly make: Maker, private readonly light: LitHooks, private readonly color: THREE.Color | null, texture = 512, most: readonly [near: number, mid: number, far: number] = [14, 170, 460]) {
    this.few = most[0];
    this.mid = new Creature(pipeline, this.model(1), most[1], light, texture);
    this.far = new Creature(pipeline, this.model(2), most[2], light, this.mid);
    scene.add(this.mid.mesh, this.far.mesh);
  }
  private readonly few: number;
  private model(lod: Lod): CreatureModel {
    const m = this.make(lod);
    return this.color ? dyed(m, this.color) : m;
  }

  begin(): void {
    if (this.wanted && !this.near) {
      this.near = new Creature(this.pipeline, this.model(0), this.few, this.light, this.mid);
      this.scene.add(this.near.mesh);
    }
    this.wanted = false;
    for (const c of [this.near, this.mid, this.far]) c?.begin();
  }
  add(pose: Pose, sight: Sight): void {
    const lod = sight.lod(pose.pos, pose.size);
    if (lod < 0) return;
    if (lod === 0) this.wanted = true;
    const c = lod === 0 && this.near && this.near.mesh.count < this.few ? this.near : lod < 2 ? this.mid : this.far;
    c.add(pose);
  }
  end(): void {
    for (const c of [this.near, this.mid, this.far]) c?.end();
  }
  dispose(): void {
    // The skin belongs to the one in the middle.
    for (const c of [this.near, this.far, this.mid]) if (c) {
      c.mesh.removeFromParent();
      c.dispose();
    }
  }
}
