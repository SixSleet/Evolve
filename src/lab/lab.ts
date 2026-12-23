/** Development harness: renders one subject so its look can be judged in isolation. */
import * as THREE from 'three';
import { Pipeline, QUALITY, type FrameInput } from '../gfx/pipeline';

export interface LabScene {
  frame(t: number, dt: number): FrameInput;
}
export interface LabContext {
  pipeline: Pipeline;
  camera: THREE.PerspectiveCamera;
  params: URLSearchParams;
}

const params = new URLSearchParams(location.search);
const canvas = document.getElementById('c') as HTMLCanvasElement;
const q = QUALITY[(params.get('q') as keyof typeof QUALITY) ?? 'high'];
const pipeline = new Pipeline(canvas, q);
window.__pipe = pipeline;
const camera = new THREE.PerspectiveCamera(42, 1, 0.05, 600);
const num = (k: string, d: number) => Number(params.get(k) ?? d);

const scenes: Record<string, () => Promise<{ create(c: LabContext): LabScene | Promise<LabScene> }>> = {
  cell: () => import('./cell'),
  vent: () => import('./vent'),
  reef: () => import('./reef'),
  fish: () => import('./fish'),
  play: () => import('./play'),
};

declare global {
  interface Window { __ready?: boolean; __ms?: number; __pipe?: Pipeline }
}

(async () => {
  const mod = await scenes[params.get('scene') ?? 'cell']!();
  const lab = await mod.create({ pipeline, camera, params });
  const resize = () => {
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    pipeline.resize(innerWidth, innerHeight, num('dpr', 1));
  };
  addEventListener('resize', resize);
  resize();
  const frames = num('frames', 0);
  const start = num('t', 3);
  if (frames > 0) {
    const t0 = performance.now();
    for (let i = 0; i < frames; i++) pipeline.render(lab.frame(start + i / 60, 1 / 60));
    pipeline.renderer.getContext().finish();
    window.__ms = (performance.now() - t0) / frames;
    window.__ready = true;
    return;
  }
  let last = performance.now();
  const loop = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    pipeline.render(lab.frame(now / 1000, dt));
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
})().catch((e) => {
  console.error('LAB FAILED', e);
  window.__ready = true;
});
