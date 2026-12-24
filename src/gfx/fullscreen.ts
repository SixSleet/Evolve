import * as THREE from 'three';

/** One oversized triangle: cheaper than a quad and has no diagonal seam. */
const triangle = new THREE.BufferGeometry();
triangle.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
triangle.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([0, 0, 2, 0, 0, 2]), 2));

const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const mesh = new THREE.Mesh(triangle);
mesh.frustumCulled = false;
const scene = new THREE.Scene();
scene.matrixAutoUpdate = false;
scene.add(mesh);

export const FULLSCREEN_VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`;

export function passMaterial(
  fragmentShader: string,
  uniforms: Record<string, THREE.IUniform>,
  defines: Record<string, unknown> = {},
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: FULLSCREEN_VERT,
    fragmentShader,
    uniforms,
    defines,
    depthTest: false,
    depthWrite: false,
    toneMapped: false,
  });
}

export function drawPass(
  renderer: THREE.WebGLRenderer,
  material: THREE.Material,
  target: THREE.WebGLRenderTarget | null,
  clear = false,
): void {
  mesh.material = material;
  const autoClear = renderer.autoClear;
  renderer.autoClear = clear;
  renderer.setRenderTarget(target);
  renderer.render(scene, camera);
  renderer.autoClear = autoClear;
}

/** Translates the shader of a pass before it is needed. */
export function readyPass(renderer: THREE.WebGLRenderer, material: THREE.Material): Promise<unknown> {
  mesh.material = material;
  return renderer.compileAsync(scene, camera);
}
