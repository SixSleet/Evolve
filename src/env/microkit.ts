import * as THREE from 'three';
import type { Heightfield } from '../core/heightfield';
import { globals } from '../gfx/globals';
import { MicroWorld, type MicroLightSpec } from '../gfx/micro';
import { defaultLook, LAYER, type Look, type Pipeline } from '../gfx/pipeline';
import { Dust, type DustOptions } from './dust';
import type { Environment, Lamp } from './environment';

export interface MicroKitOptions extends Omit<MicroLightSpec, 'keyDir' | 'glowDir'> {
  keyDir: [number, number, number];
  glowDir?: [number, number, number];
  /** Strength of the shadow-casting lamp relative to `key`. */
  lamp: number;
  bounce: THREE.Color;
  shadowBox?: number;
  dust: Omit<DustOptions, 'sun'>[];
  look?: Partial<Look>;
  ambient?: number;
}

/** Colours at night: the same places by the light of a moon. */
const NIGHT = new THREE.Color(0.16, 0.3, 0.55);

/** Light, water, dust and shadows shared by the microscopic places that have day and night. */
export class MicroKit {
  readonly world: MicroWorld;
  readonly key = new THREE.DirectionalLight(0xffffff, 1);
  readonly fill: THREE.HemisphereLight;
  readonly look: Look;
  readonly dust: Dust[];
  private readonly disposables: { dispose(): void }[] = [];

  constructor(private readonly pipeline: Pipeline, readonly scene: THREE.Scene, private readonly field: Heightfield, private readonly o: MicroKitOptions) {
    this.world = new MicroWorld({ ...o, glowDir: o.glowDir ?? [0, -1, 0] });
    scene.environment = this.world.environment(pipeline.renderer);
    scene.environmentIntensity = o.ambient ?? 1;
    const { key } = this;
    key.castShadow = true;
    key.shadow.mapSize.setScalar(pipeline.quality.shadowSize);
    const box = o.shadowBox ?? 44;
    Object.assign(key.shadow.camera, { left: -box, right: box, top: box, bottom: -box, near: 1, far: 240 });
    key.shadow.bias = -0.0006;
    key.shadow.normalBias = 0.12;
    key.layers.enableAll();
    this.fill = new THREE.HemisphereLight(0x000000, 0xffffff, 0.6);
    this.fill.groundColor.copy(o.bounce);
    this.fill.layers.enableAll();
    scene.add(key, key.target, this.fill);
    this.dust = o.dust.map((d) => new Dust(pipeline, { ...d, sun: this.world.uniforms.uSunDir.value }));
    for (const d of this.dust) scene.add(d.mesh);
    this.look = Object.assign(defaultLook(), { aperture: 0.013, maxBlur: 0.02, bloom: 0.1 }, o.look);
    this.daylight(1);
  }

  /** 0 deep night, 1 noon. */
  daylight(k: number): void {
    const { o, world } = this;
    const u = world.uniforms;
    const night = 1 - k;
    const mix = (out: THREE.Color, day: THREE.Color, dim: number) =>
      out.setRGB(day.r * (k + night * dim * NIGHT.r), day.g * (k + night * dim * NIGHT.g), day.b * (k + night * dim * NIGHT.b));
    mix(u.uKeyColor.value, o.key, 0.42);
    mix(u.uSkyColor.value, o.sky, 0.6);
    mix(u.uGroundColor.value, o.ground, 0.8);
    this.key.color.copy(u.uKeyColor.value);
    this.key.intensity = o.lamp * Math.PI;
    this.scene.environmentIntensity = (o.ambient ?? 1) * (0.12 + 0.88 * k);
    this.fill.intensity = 0.1 + 0.5 * k;
  }

  own(...d: { dispose(): void }[]): void {
    this.disposables.push(...d);
  }

  /** Everything added so far becomes part of the opaque scene. */
  finish(extra: Partial<Environment> = {}): Environment {
    const { world, key, look, dust, field: { size: tile } } = this;
    this.scene.traverse((m) => {
      if (m instanceof THREE.Mesh && m.layers.mask === 1) m.layers.set(LAYER.opaque);
    });
    const lamp = new MicroLamp(world);
    return {
      world,
      lamp,
      look,
      background: world.background,
      medium: world.medium,
      update(camera, target, time, focus) {
        world.update(camera, time);
        globals.uTile.value = tile;
        globals.uTime.value = time;
        globals.uEye.value.copy(target);
        key.target.position.copy(target);
        key.position.copy(target).addScaledVector(world.uniforms.uSunDir.value, 95);
        key.target.updateMatrixWorld();
        key.updateMatrixWorld();
        for (const d of dust) d.update(camera, focus, look);
        lamp.update();
      },
      dispose: () => {
        world.dispose();
        for (const d of [...dust, ...this.disposables]) d.dispose();
      },
      ...extra,
    };
  }

  get quality() {
    return this.pipeline.quality;
  }
}

/** The light of a microscopic world as it falls on a cloud of tiny grains. */
export class MicroLamp implements Lamp {
  readonly dir: THREE.Vector3;
  readonly key = new THREE.Color();
  readonly fill = new THREE.Color();
  readonly loss = new THREE.Vector3();
  readonly veil = new THREE.Color();

  constructor(private readonly world: MicroWorld) {
    this.dir = world.uniforms.uSunDir.value;
  }
  update(): void {
    const { uKeyColor, uSkyColor, uGroundColor } = this.world.uniforms;
    this.key.copy(uKeyColor.value).multiplyScalar(0.42);
    this.fill.copy(uSkyColor.value).add(uGroundColor.value).multiplyScalar(0.5);
    this.veil.copy(this.fill).multiplyScalar(0.42);
    this.loss.setScalar(this.world.haze.value);
  }
}

/** Underside of the water surface, seen from below at microscopic scale: a bright, slowly heaving ceiling. */
export function ceiling(kit: MicroKit, height: number, tint: THREE.Color): THREE.Mesh {
  const g = new THREE.CircleGeometry(190, 64);
  g.rotateX(Math.PI / 2);
  const m = new THREE.ShaderMaterial({
    uniforms: { ...kit.world.uniforms, ...globals, uY: { value: height }, uTintC: { value: tint } },
    // Nothing of it from above, where it would only be in the way.
    side: THREE.FrontSide,
    vertexShader: `uniform vec3 uEye; uniform float uY; varying vec3 vW; varying float vZ;
      void main() { vW = vec3(position.x + uEye.x, uY, position.z + uEye.z); vec4 mv = viewMatrix * vec4(vW, 1.0); vZ = -mv.z; gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `uniform highp sampler3D tNoise; uniform float uTime; uniform vec3 uKeyColor, uSkyColor, uSunDir, uTintC; varying vec3 vW; varying float vZ;
      void main() {
        vec3 v = normalize(vW - cameraPosition);
        vec2 p = vW.xz * 0.009;
        vec2 n = (texture(tNoise, vec3(p, uTime * 0.02)).rg - 0.5) * 1.3 + (texture(tNoise, vec3(p * 3.1, 0.4 + uTime * 0.045)).rg - 0.5) * 0.7;
        vec3 nn = normalize(vec3(n.x, 1.0, n.y));
        float up = abs(dot(v, nn));
        vec3 t = refract(v, -nn, 1.333);
        float win = smoothstep(0.62, 0.74, up);
        vec3 below = mix(uSkyColor * 0.25, uSkyColor * 0.7, up);
        vec3 above = uSkyColor * 2.1 + uKeyColor * (0.25 + 3.5 * pow(max(dot(normalize(t + 1e-4), uSunDir), 0.0), 40.0));
        gl_FragColor = vec4(mix(below, above, win) * uTintC, vZ);
      }`,
  });
  const mesh = new THREE.Mesh(g, m);
  mesh.frustumCulled = false;
  kit.own({ dispose: () => { g.dispose(); m.dispose(); } });
  return mesh;
}
