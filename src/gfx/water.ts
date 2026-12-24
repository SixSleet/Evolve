import * as THREE from 'three';
import { passMaterial } from './fullscreen';
import { globals } from './globals';
import { FAR_DEPTH, type Pipeline } from './pipeline';
import * as W from './shaders/water';

export interface WaterSpec {
  /** Direction towards the sun in air. */
  sun: [number, number, number];
  sunColor: THREE.Color;
  deep: THREE.Color;
  up: THREE.Color;
  extinction: [number, number, number];
  /** Scattering coefficient for the light shafts. */
  scatter: [number, number, number];
  kd: [number, number, number];
  surfaceY: number;
  causticScale: number;
  causticGain: number;
  shaftGain: number;
  shaftRange: number;
  waveTile: number;
  steep: number;
  skyTop: THREE.Color;
  skyLow: THREE.Color;
}

const WAVE_COUNT = 18;

/** Sunlight, waves, caustics and scattering for the underwater stages. */
export class WaterWorld {
  readonly uniforms = {
    uSunDir: { value: new THREE.Vector3(0, 1, 0) },
    uSunColor: { value: new THREE.Color(1, 1, 1) },
    uWaterDeep: { value: new THREE.Color() },
    uWaterUp: { value: new THREE.Color() },
    uExtinction: { value: new THREE.Vector3() },
    uScatter: { value: new THREE.Vector3() },
    uKd: { value: new THREE.Vector3() },
    uSurfaceY: { value: 30 },
    uCausticScale: { value: 10 },
    uCausticGain: { value: 0.8 },
    tCaustics: { value: null as THREE.Texture | null },
  };
  /** A layer of dark water below a height: top, softness, attenuation, strength. */
  readonly murk = { value: new THREE.Vector4(-1e3, 3, 0.1, 0) };
  readonly murkColor = { value: new THREE.Color(0.01, 0.02, 0.012) };
  private readonly invProj = { value: new THREE.Matrix4() };
  private readonly camWorld = { value: new THREE.Matrix4() };
  private readonly waves = { value: [] as THREE.Vector4[] };
  readonly background: THREE.ShaderMaterial;
  readonly medium: THREE.ShaderMaterial;
  readonly shafts: THREE.ShaderMaterial;
  readonly surface: THREE.Mesh;
  private readonly causticRT: THREE.WebGLRenderTarget;
  private readonly causticScene = new THREE.Scene();
  private readonly causticCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private readonly causticMat: THREE.ShaderMaterial;
  readonly sunAir = new THREE.Vector3();

  constructor(private readonly pipeline: Pipeline, readonly spec: WaterSpec) {
    this.waves.value = WaterWorld.makeWaves();
    const res = pipeline.quality.shadowSize >= 2048 ? 512 : 256;
    this.causticRT = new THREE.WebGLRenderTarget(res, res, {
      type: THREE.HalfFloatType,
      format: THREE.RGBAFormat,
      depthBuffer: false,
      generateMipmaps: true,
      minFilter: THREE.LinearMipmapLinearFilter,
      magFilter: THREE.LinearFilter,
      wrapS: THREE.RepeatWrapping,
      wrapT: THREE.RepeatWrapping,
    });
    this.uniforms.tCaustics.value = this.causticRT.texture;
    this.causticMat = new THREE.ShaderMaterial({
      vertexShader: W.CAUSTIC_VERT,
      fragmentShader: W.CAUSTIC_FRAG,
      defines: { WAVE_COUNT },
      uniforms: { uTime: globals.uTime, uFocal: { value: 0.034 }, uWaves: this.waves },
      depthTest: false,
      depthWrite: false,
      side: THREE.DoubleSide,
      transparent: true,
      blending: THREE.CustomBlending,
      blendSrc: THREE.OneFactor,
      blendDst: THREE.OneFactor,
    });
    const n = 220;
    const grid = new THREE.PlaneGeometry(1, 1, n, n);
    grid.translate(0.5, 0.5, 0);
    const mesh = new THREE.Mesh(grid, this.causticMat);
    mesh.frustumCulled = false;
    this.causticScene.add(mesh);

    this.background = passMaterial(W.WATER_BACKGROUND, {}, { FAR_DEPTH: FAR_DEPTH.toFixed(1) });
    this.shafts = passMaterial(
      W.WATER_SHAFTS,
      { ...this.uniforms, tScene: { value: null }, uInvProj: this.invProj, uCamWorld: this.camWorld, uShaftRange: { value: spec.shaftRange }, uFrame: { value: 0 } },
      { STEPS: Math.max(4, pipeline.quality.shaftSteps) },
    );
    this.medium = passMaterial(W.WATER_MEDIUM, {
      ...this.uniforms,
      tScene: { value: null },
      tShafts: { value: null },
      uInvProj: this.invProj,
      uCamWorld: this.camWorld,
      uShaftGain: { value: spec.shaftGain },
      uMurk: this.murk,
      uMurkColor: this.murkColor,
    });

    const surfMat = new THREE.ShaderMaterial({
      // From below only: from above it would hide everything.
      side: THREE.BackSide,
      defines: { WAVE_COUNT },
      uniforms: {
        ...this.uniforms,
        uTime: globals.uTime,
        uEye: globals.uEye,
        uWaves: this.waves,
        uWaveTile: { value: spec.waveTile },
        uSteep: { value: spec.steep },
        uSkyTop: { value: spec.skyTop },
        uSkyLow: { value: spec.skyLow },
        uSunAir: { value: spec.sunColor },
        uSunAirDir: { value: this.sunAir },
      },
      vertexShader: /* glsl */ `
        uniform vec3 uEye;
        uniform float uSurfaceY;
        varying vec3 vW;
        varying float vZ;
        void main() {
          vec3 w = vec3(position.x + uEye.x, uSurfaceY, position.z + uEye.z);
          vW = w;
          vec4 mv = viewMatrix * vec4(w, 1.0);
          vZ = -mv.z;
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: W.SURFACE_FRAG,
    });
    const plane = new THREE.CircleGeometry(360, 48);
    plane.rotateX(-Math.PI / 2);
    this.surface = new THREE.Mesh(plane, surfMat);
    this.surface.frustumCulled = false;
    this.apply();
  }

  private static makeWaves(): THREE.Vector4[] {
    // Integer wave vectors, amplitudes falling with frequency, phase speed from deep-water dispersion.
    const out: THREE.Vector4[] = [];
    const dirs = [0.3, 1.1, -0.5, 2.0, 0.75, -1.2, 1.6, 0.05, -0.85];
    let i = 0;
    for (let k = 1; out.length < WAVE_COUNT; k++) {
      const freq = 1.3 + k * 0.62;
      const a = dirs[i % dirs.length]! + (i * 2.399) % 0.9;
      const kx = Math.round(Math.cos(a) * freq), kz = Math.round(Math.sin(a) * freq);
      i++;
      if (kx === 0 && kz === 0) continue;
      const m = Math.hypot(kx, kz);
      out.push(new THREE.Vector4(kx, kz, 0.62 / (m * m), Math.sqrt(m) * 0.95 * (i % 2 ? 1 : -1)));
    }
    return out;
  }

  apply(): void {
    const s = this.spec;
    const u = this.uniforms;
    this.sunAir.set(...s.sun).normalize();
    // Refract the sun ray into the water: horizontal part shrinks by 1/1.333.
    const h = new THREE.Vector2(this.sunAir.x, this.sunAir.z).multiplyScalar(1 / 1.333);
    u.uSunDir.value.set(h.x, Math.sqrt(1 - h.lengthSq()), h.y);
    u.uSunColor.value.copy(s.sunColor);
    u.uWaterDeep.value.copy(s.deep);
    u.uWaterUp.value.copy(s.up);
    u.uExtinction.value.set(...s.extinction);
    u.uScatter.value.set(...s.scatter);
    u.uKd.value.set(...s.kd);
    u.uSurfaceY.value = s.surfaceY;
    u.uCausticScale.value = s.causticScale;
    u.uCausticGain.value = s.causticGain;
  }

  update(camera: THREE.PerspectiveCamera): void {
    this.invProj.value.copy(camera.projectionMatrixInverse);
    this.camWorld.value.copy(camera.matrixWorld);
    const r = this.pipeline.renderer;
    r.setRenderTarget(this.causticRT);
    r.setClearColor(0x000000, 1);
    r.clear(true, false, false);
    r.render(this.causticScene, this.causticCam);
  }

  /** Reflection environment: bright window overhead, water around, sand bounce below. */
  environment(bounce: THREE.Color): THREE.Texture {
    const scene = new THREE.Scene();
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(10, 48, 32),
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        uniforms: { ...this.uniforms, uBounce: { value: bounce }, uSkyTop: { value: this.spec.skyTop } },
        vertexShader: 'varying vec3 vD; void main() { vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: `varying vec3 vD; uniform vec3 uBounce, uSkyTop; ${W.WATER_LIGHT}
          void main() {
            vec3 d = normalize(vD);
            vec3 c = waterRadiance(d, uSurfaceY) * 1.1;
            c += uSkyTop * smoothstep(0.62, 0.74, d.y) * 0.8;
            c += uSunColor * pow(max(dot(d, uSunDir), 0.0), 220.0) * 2.0;
            c = mix(c, uBounce, smoothstep(0.02, -0.5, d.y));
            gl_FragColor = vec4(c, 1.0);
          }`,
      }),
    );
    scene.add(mesh);
    const gen = new THREE.PMREMGenerator(this.pipeline.renderer);
    const rt = gen.fromScene(scene, 0.015);
    gen.dispose();
    mesh.geometry.dispose();
    (mesh.material as THREE.Material).dispose();
    return rt.texture;
  }

  dispose(): void {
    this.causticRT.dispose();
    this.causticMat.dispose();
    this.background.dispose();
    this.medium.dispose();
    this.shafts.dispose();
    this.surface.geometry.dispose();
    (this.surface.material as THREE.Material).dispose();
  }
}

/** Hooks that put any lit material under water. */
export const underwater = (w: WaterWorld) => ({
  uniforms: w.uniforms as Record<string, THREE.IUniform>,
  fragmentPars: W.WATER_LIGHT,
  // Against water, not air, a wet surface reflects very little.
  material: 'material.specularColor = vec3(0.014); material.specularColorBlended = mix(material.specularColor, diffuseColor.rgb, metalnessFactor);',
  sun: 'directLight.color *= causticAt(vWPos, 0.0) * daylight(vWPos.y);',
});
