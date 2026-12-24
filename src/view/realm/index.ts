import type { Pipeline } from '../../gfx/pipeline';
import type { Realm } from '../../sim/realm/realm';
import type { RealmScene } from './scene';

/** The picture of a habitat. Only what it needs is loaded. */
export async function createRealmView(pipeline: Pipeline, r: Pick<Realm, 'stage' | 'layout' | 'you'>): Promise<RealmScene> {
  const { id } = r.stage;
  if (id === 'vent' || id === 'mat' || id === 'sand') return (await import('./micro')).MicroRealm.create(pipeline, id, r.layout);
  return (await import('./macro')).MacroRealm.create(pipeline, r.stage, r.layout, r.you.lineage);
}
