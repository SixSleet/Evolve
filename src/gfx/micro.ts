import * as THREE from 'three';
import { noiseVolume } from './noise';
import { passMaterial } from './fullscreen';
import { FAR_DEPTH } from './pipeline';
import { MICRO_BACKGROUND, MICRO_LIGHT, MICRO_MEDIUM } from './shaders/micro';

export interface MicroLightSpec {
  keyDir: [number, number, number];
  key: THREE.Color;
  sky: THREE.Color;
  ground: THREE.Color;
  glow: THREE.Color;
  glowDir: [number, number, number];
  haze: number;
}

/** Six vents, and four places where the ground breaks open. */
export const PLUMES = 10;

/** Light, haze and background for the microscopic stages. One instance is shared by every micro material. */
export class MicroWorld {
  readonly uniforms = {
    uKeyDir: { value: new THREE.Vector3(0.4, 0.8, -0.45).normalize() },
    uSunDir: { value: new THREE.Vector3(0.4, 0.8, -0.45).normalize() },
    uKeyColor: { value: new THREE.Color(1, 1, 1) },
    uSkyColor: { value: new THREE.Color(0.1, 0.2, 0.3) },
    uGroundColor: { value: new THREE.Color(0.02, 0.03, 0.05) },
    uGlowColor: { value: new THREE.Color(0, 0, 0) },
    uGlowDir: { value: new THREE.Vector3(0, -1, 0) },
    uTime: { value: 0 },
    tNoise: { value: noiseVolume() as THREE.Data3DTexture | null },
    /** Size of a pixel at distance 1. */
    uPixel: { value: 0.0014 },
  };
  private readonly invProj = { value: new THREE.Matrix4() };
  private readonly camWorld = { value: new THREE.Matrix4() };
  readonly haze = { value: 0.02 };
  /** Rising columns: x, z, radius, strength. */
  readonly plumes = Array.from({ length: PLUMES }, () => new THREE.Vector4(0, 0, 1, 0));
  readonly plumeColor = { value: new THREE.Color(1, 0.6, 0.3) };
  /** Height of the opening and phase of the sway, matching sim/conditions.ts. */
  readonly plumeSway = Array.from({ length: PLUMES }, () => new THREE.Vector2());
  readonly plumeTime = { value: 0 };
  readonly background: THREE.ShaderMaterial;
  readonly medium: THREE.ShaderMaterial;

  constructor(spec: MicroLightSpec) {
    this.background = passMaterial(
      MICRO_BACKGROUND,
      { ...this.uniforms, uInvProj: this.invProj, uCamWorld: this.camWorld },
      { FAR_DEPTH: FAR_DEPTH.toFixed(1) },
    );
    this.medium = passMaterial(
      MICRO_MEDIUM,
      {
        ...this.uniforms,
        tScene: { value: null },
        uInvProj: this.invProj,
        uCamWorld: this.camWorld,
        uHaze: this.haze,
        uPlumes: { value: this.plumes },
        uPlumeColor: this.plumeColor,
        uPlumeB: { value: this.plumeSway },
        uPlumeTime: this.plumeTime,
      },
      { PLUMES },
    );
    this.set(spec);
  }

  set(s: MicroLightSpec): void {
    const u = this.uniforms;
    u.uSunDir.value.set(...s.keyDir).normalize();
    u.uKeyDir.value.copy(u.uSunDir.value);
    u.uKeyColor.value.copy(s.key);
    u.uSkyColor.value.copy(s.sky);
    u.uGroundColor.value.copy(s.ground);
    u.uGlowColor.value.copy(s.glow);
    u.uGlowDir.value.set(...s.glowDir).normalize();
    this.haze.value = s.haze;
  }

  update(camera: THREE.PerspectiveCamera, time: number): void {
    this.uniforms.uTime.value = time;
    // Lamp behind, above and to the right of whatever the camera looks at.
    const e = camera.matrixWorld.elements;
    this.uniforms.uKeyDir.value
      .set(-e[8]! * 0.74 + e[0]! * 0.42, 0.62 - e[9]! * 0.3, -e[10]! * 0.74 + e[2]! * 0.42)
      .normalize();
    this.invProj.value.copy(camera.projectionMatrixInverse);
    this.camWorld.value.copy(camera.matrixWorld);
  }

  /** Blurred reflection environment for lit (non ray-marched) objects. */
  environment(renderer: THREE.WebGLRenderer): THREE.Texture {
    const scene = new THREE.Scene();
    const sphere = new THREE.Mesh(
      new THREE.SphereGeometry(10, 48, 24),
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        uniforms: this.uniforms,
        vertexShader: 'varying vec3 vD; void main() { vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: `varying vec3 vD; ${MICRO_LIGHT} void main() { gl_FragColor = vec4(microEnv(normalize(vD)), 1.0); }`,
      }),
    );
    scene.add(sphere);
    const gen = new THREE.PMREMGenerator(renderer);
    const rt = gen.fromScene(scene, 0.02);
    gen.dispose();
    sphere.geometry.dispose();
    (sphere.material as THREE.Material).dispose();
    return rt.texture;
  }

  dispose(): void {
    this.background.dispose();
    this.medium.dispose();
  }
}
