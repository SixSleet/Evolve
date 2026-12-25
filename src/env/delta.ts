import * as THREE from 'three';
import { fishAt } from '../bio/flock';
import { sinter } from '../bio/relics';
import { prototaxites, rhyniophyte } from '../bio/soft';
import { youngLobefin } from '../bio/species-fish';
import { scan } from '../gfx/assets';
import { passMaterial } from '../gfx/fullscreen';
import { globals } from '../gfx/globals';
import { mergeHooks, translucency, type LitHooks } from '../gfx/lit';
import { defaultLook, FAR_DEPTH, LAYER, type Pipeline } from '../gfx/pipeline';
import { WATER_LIGHT, WAVES } from '../gfx/shaders/water';
import { WaterWorld, type WaterSpec } from '../gfx/water';
import type { Clock } from '../sim/conditions';
import type { Layout } from '../sim/layout';
import { daytime } from './daytime';
import { Dust } from './dust';
import { Rain, RINGS } from './rain';
import { layered, type Marine } from './marine';
import { Scenery } from './scenery';
import { AIR_MEDIUM, SKY, SKY_BACKGROUND } from './sky';
import type { Prop } from './stones';
import { Terrain } from './terrain';

const C = (r: number, g: number, b: number) => new THREE.Color(r, g, b);
const FAR = { FAR_DEPTH: FAR_DEPTH.toFixed(1) };

/** Brown water, full of mud and rotting leaves, under a morning sky. */
const WATER: Omit<WaterSpec, 'sun' | 'surfaceY'> = {
  sunColor: C(1, 0.93, 0.8).multiplyScalar(5), deep: C(0.056, 0.058, 0.03), up: C(0.5, 0.45, 0.24), extinction: [0.022, 0.0205, 0.037], scatter: [0.0125, 0.012, 0.0075], kd: [0.027, 0.0235, 0.045],
  causticScale: 17, causticGain: 0.7, shaftGain: 1, shaftRange: 46, waveTile: 46, steep: 0.034, skyTop: C(0.2, 0.44, 0.96), skyLow: C(0.95, 0.98, 0.98),
};
const NOON = 0.8, AMBIENT = 0.8;

/** The surface seen from above: the bed bent and tinted by the water, with the sky and the banks mirrored in it. */
const SURFACE = /* glsl */ `
varying vec3 vW;
varying float vZ;
uniform sampler2D tBackdrop;
uniform vec2 uResolution;
uniform mat4 uProj;
uniform float uWaveTile, uSteep;
${WATER_LIGHT}
${WAVES}
${SKY}
${RINGS}
void main() {
  float reach = length(vW - cameraPosition);
  vec3 v = (vW - cameraPosition) / reach;
  vec2 uv = vW.xz / uWaveTile;
  float far = smoothstep(14.0, 120.0, vZ);
  vec2 sl = waveSlope(uv, uTime).xy + waveSlope(uv.yx * 3.0 + 0.31, uTime * 1.7).yx * 0.5 * (1.0 - far);
  sl += waveSlope(mat2(0.8, 0.6, -0.6, 0.8) * uv * 8.0, uTime * 2.4).xy * 0.3 * (1.0 - smoothstep(10.0, 45.0, vZ));
  // Gusts roughen some stretches and leave others smooth as oil.
  sl *= uSteep * (0.35 + 0.95 * skyNoise(vW.xz * 0.045 + uTime * 0.05)) * (1.0 - 0.72 * far);
  if (uRain > 0.01) sl += uRain * 0.17 * rings(vW.xz, uTime) * (1.0 - smoothstep(9.0, 44.0, vZ));
  vec3 n = normalize(vec3(-sl.x, 1.0, -sl.y));

  vec2 at = gl_FragCoord.xy / uResolution;
  vec4 bed = textureLod(tBackdrop, at, 0.0);
  vec2 bend = (viewMatrix * vec4(n - vec3(0.0, 1.0, 0.0), 0.0)).xy * vec2(uResolution.y / uResolution.x, 1.0) * 0.5 * min(max(bed.a - vZ, 0.0), 5.0) / (2.0 + vZ * 0.4);
  vec4 bent = textureLod(tBackdrop, clamp(at + bend, 0.002, 0.998), 0.0);
  if (bent.a > vZ) bed = bent;
  float path = max(bed.a - vZ, 0.0) * reach / vZ;
  vec3 T = exp(-uExtinction * path);
  vec3 under = bed.rgb * T + waterRadiance(refract(v, n, 0.75), uSurfaceY) * (1.0 - T);

  float cosI = clamp(dot(-v, n), 0.0, 1.0);
  float F = 0.02 + 0.98 * pow(1.0 - cosI, 5.0);
  vec3 r = reflect(v, n);
  r.y = abs(r.y) + 0.004;
  vec3 mirror = skyAt(normalize(r));
  // What stands on the bank: follow the ray across the picture.
  float t = 0.7;
  for (int i = 0; i < REFLECT; i++) {
    vec4 q = uProj * viewMatrix * vec4(vW + r * t, 1.0);
    vec2 s = q.xy / q.w * 0.5 + 0.5;
    if (q.w < 0.1 || s.x < 0.0 || s.x > 1.0 || s.y > 1.0 || s.y < 0.0) break;
    vec4 hit = textureLod(tBackdrop, s, 0.0);
    float past = q.w - hit.a;
    if (past > 0.0 && past < 0.8 + t * 0.4) {
      vec2 rim = smoothstep(0.0, 0.08, s) * smoothstep(0.0, 0.08, 1.0 - s);
      mirror = mix(mirror, hit.rgb, rim.x * rim.y);
      break;
    }
    t *= 1.26;
  }
  // The film thins out to nothing at the edge.
  vec3 c = mix(under, mirror, F * smoothstep(0.0, 0.35, path));
  // For the lens, what you see lies on the bed, or as far behind the mirror as the bank stands before it.
  gl_FragColor = vec4(c, mix(min(bed.a, vZ + 22.0), vZ + min(t, 40.0), F));
}`;

/** The river mouth, its mudflats and the first forest. What grows there depends on when, and on how small you are. */
export async function createDelta(pipeline: Pipeline, scene: THREE.Scene, layout: Layout, small: boolean): Promise<Marine> {
  const { field } = layout, tile = field.size;
  const spec: WaterSpec = { ...WATER, sunColor: WATER.sunColor.clone(), deep: WATER.deep.clone(), up: WATER.up.clone(), skyTop: WATER.skyTop.clone(), skyLow: WATER.skyLow.clone(), sun: [0.4, 0.7, -0.36], surfaceY: 0 };
  const water = new WaterWorld(pipeline, spec);
  const light: LitHooks = {
    uniforms: water.uniforms as Record<string, THREE.IUniform>,
    fragmentPars: WATER_LIGHT,
    // Against water a wet surface reflects very little; in air it shines.
    material: 'float drowned = smoothstep(0.02, -0.06, vWPos.y); material.specularColor = mix(material.specularColor, vec3(0.014), drowned); material.specularColorBlended = mix(material.specularColorBlended, mix(vec3(0.014), diffuseColor.rgb, metalnessFactor), drowned);',
    sun: 'if (vWPos.y < 0.0) directLight.color *= mix(vec3(1.0), causticAt(vWPos, 0.0), smoothstep(0.0, -0.7, vWPos.y)) * daylight(vWPos.y);',
  };
  const wood = { value: C(0.05, 0.07, 0.045) }, stars = { value: 0 };
  const air = { uSkyTop: { value: spec.skyTop }, uSkyLow: { value: spec.skyLow }, uSunAir: { value: spec.sunColor }, uSunAirDir: { value: water.sunAir }, uWood: wood, uStars: stars, uTime: globals.uTime };
  const invProj = { value: new THREE.Matrix4() }, camWorld = { value: new THREE.Matrix4() }, proj = { value: new THREE.Matrix4() };
  const sky = passMaterial(SKY_BACKGROUND, { ...air, uInvProj: invProj, uCamWorld: camWorld }, FAR);
  const haze = passMaterial(AIR_MEDIUM, { ...air, tScene: { value: null }, uInvProj: invProj, uCamWorld: camWorld, uReach: { value: 104 } }, FAR);

  const rain = new Rain(pipeline, spec.skyLow), grey = new THREE.Color();
  scene.add(rain.mesh);
  const film = new THREE.Mesh(
    new THREE.CircleGeometry(230, 48).rotateX(-Math.PI / 2),
    new THREE.ShaderMaterial({
      defines: { WAVE_COUNT: 18, REFLECT: pipeline.quality.shaftSteps >= 14 ? 24 : 14 },
      uniforms: { ...water.uniforms, ...air, uWaves: (water.surface.material as THREE.ShaderMaterial).uniforms.uWaves!, uWaveTile: { value: spec.waveTile }, uSteep: { value: spec.steep }, tBackdrop: pipeline.backdrop, uResolution: pipeline.resolution, uProj: proj, uEye: globals.uEye, uRain: rain.amount },
      vertexShader: 'uniform vec3 uEye; varying vec3 vW; varying float vZ; void main() { vW = vec3(position.x + uEye.x, 0.0, position.z + uEye.z); vec4 mv = viewMatrix * vec4(vW, 1.0); vZ = -mv.z; gl_Position = projectionMatrix * mv; }',
      fragmentShader: SURFACE,
    }),
  );
  film.frustumCulled = false;
  film.layers.set(LAYER.translucent);
  water.surface.layers.set(LAYER.opaque);
  scene.add(film, water.surface);

  scene.environment = surroundings(pipeline, air);
  const sun = new THREE.DirectionalLight(0xffffff, 1);
  sun.castShadow = true;
  sun.shadow.mapSize.setScalar(pipeline.quality.shadowSize);
  const box = 34;
  Object.assign(sun.shadow.camera, { left: -box, right: box, top: box, bottom: -box, near: 1, far: 260 });
  sun.shadow.bias = -0.0009;
  sun.shadow.normalBias = 0.05;
  sun.layers.enableAll();
  scene.add(sun, sun.target);

  // --- ground ---
  const white = new THREE.DataTexture(new Uint8Array([255]), 1, 1, THREE.RedFormat);
  white.needsUpdate = true;
  const [mud, bed] = await Promise.all([
    scan('brown_mud_03'),
    // Sand in the bed of the river.
    layered({ scan: 'damp_beach_sand', repeat: 26, tint: C(1.25, 1.1, 0.8), relief: 1.4, mask: 'smoothstep(-2.4, -5.5, vWPos.y + 2.4 * (vnoise(vWPos.xz * 0.13) - 0.5))' }, light, white, false),
  ]);
  const shore: LitHooks = {
    fragmentPars: 'float gWet;',
    albedo: /* glsl */ `
      float lift = vWPos.y + (vnoise(vWPos.xz * 0.31) - 0.5) * 1.1 + (gCol.a - 0.5) * 0.4;
      gWet = smoothstep(1.5, 0.15, lift);
      // A crust of algae and liverworts where the tide no longer reaches.
      float crust = smoothstep(0.9, 2.6, lift) * smoothstep(0.34, 0.6, vnoise(vWPos.xz * 0.12 + 4.0) * 0.62 + vnoise(vWPos.xz * 0.55) * 0.38);
      float grey = dot(diffuseColor.rgb, vec3(0.3, 0.6, 0.1));
      diffuseColor.rgb = mix(diffuseColor.rgb, grey * vec3(0.72, 1.12, 0.3) * (0.75 + 0.5 * vnoise(vWPos.xz * 2.3)), crust * 0.85);
      diffuseColor.rgb *= 1.0 - 0.52 * gWet * smoothstep(-0.6, 0.0, vWPos.y);`,
    surface: 'roughnessFactor = mix(roughnessFactor, 0.42, gWet * 0.8);',
    // What shines on wet mud is a film of water, and water mirrors half as much as dry mineral does.
    material: 'material.specularColor = mix(material.specularColor, vec3(0.02), gWet); material.specularColorBlended = mix(material.specularColorBlended, vec3(0.02), gWet);',
  };
  const terrain = await Terrain.create({ field, color: mud.color, detail: mud.detail, repeat: small ? 30 : 20, tint: C(1.12, 0.96, 0.72), desaturate: 0.2, relief: 1.15, roughness: [0.35, 0.95], far: 190, close: 0.85, hooks: mergeHooks(bed, shore) });
  terrain.mesh.layers.set(LAYER.opaque);
  scene.add(terrain.mesh);

  const yard = new Scenery(pipeline, scene, layout, light);
  const { rng, sight } = yard;
  sight.range = tile / 2;

  const V = THREE.Vector3;
  const shade = (a: number, b: number) => new THREE.Color().setScalar(a + b * rng.next());
  const jobs: Promise<void>[] = [
    yard.stone('namaqualand_boulder_04', 32, { tint: C(1.25, 1.2, 1.1), desaturate: 0.4 }, (s) => layout.rocks.filter((r) => r.kind === 'boulder').map((r) => {
      const [a, , b] = s.sizes[0]!, k = r.size / Math.max(a, b);
      return { pos: new V(r.x, r.y, r.z), quat: yard.stand(r.x, r.z, 0.3, r.spin), scale: new V(k, k * 0.95, k), size: r.size, part: 0, tint: shade(0.7, 0.4) };
    })),
    yard.stone('dead_tree_trunk_02', 22, { tint: C(0.95, 0.85, 0.72), desaturate: 0.15 }, (s) => layout.rocks.filter((r) => r.kind === 'log').map((r) => {
      const k = r.size / s.sizes[0]![0];
      return { pos: new V(r.x, r.y, r.z), quat: new THREE.Quaternion().setFromAxisAngle(new V(0, 1, 0), r.spin), scale: new V(k, k * 0.6, k * 0.6), size: r.size, part: 0, tint: shade(0.6, 0.4) };
    })),
    yard.stone('namaqualand_stones_01', 80, { tint: C(0.95, 0.85, 0.7), desaturate: 0.3, cast: false, nearLod: 0 }, (s) => yard.strewn(small ? 240 : 150, small ? [0.7, 3] : [0.3, 1.2], 9, -12, 1.6).map((q) => {
      const part = rng.int(s.sizes.length), k = q.size / Math.max(...s.sizes[part]!);
      return { pos: new V(q.x, q.y - q.size * 0.1, q.z), quat: yard.stand(q.x, q.z, 1, q.spin), scale: new V(k, k, k), size: q.size, part, tint: shade(0.55, 0.5) };
    })),
  ];
  const trees = layout.rocks.filter((r) => r.kind === 'trunk');
  if (!small) {
    // Archaeopteris and its neighbours: woody trunks with crowns like tree ferns, and more fern-like plants below.
    const breeze: LitHooks = { vertexWorld: 'wpos.xz += vec2(0.05, 0.03) * length(wpos - ibase) * sin(uTime * 0.8 + ibase.x * 0.2 + ibase.z * 0.13 + length(wpos.xz - ibase.xz) * 0.3);', final: translucency('0.6', 'diffuseColor.rgb * vec3(1.1, 1.25, 0.5)') };
    jobs.push(yard.stone('fern_02', 230, { tint: C(1.0, 1.1, 0.62), cutout: true, extra: breeze }, (s) => {
      const items: Prop[] = [];
      const leaf = (x: number, y: number, z: number, wide: number, quat: THREE.Quaternion, part: number, tall = 1) => {
        const [a, , b] = s.sizes[part]!, k = wide / Math.max(a, b);
        items.push({ pos: new V(x, y, z), quat, scale: new V(k, k * tall, k), size: wide * 1.2, part, tint: shade(0.7, 0.5) });
      };
      for (const r of trees) {
        const whorls = 3 + (r.variant % 3);
        for (let i = 0; i < whorls; i++) {
          const up = 1 - (i / whorls) * 0.42;
          const lean = new THREE.Quaternion().setFromEuler(new THREE.Euler(rng.gauss() * 0.12, r.spin + i * 2.1, rng.gauss() * 0.12));
          leaf(r.x, r.y + r.size * up, r.z, r.size * (0.4 + 0.12 * i) * (0.85 + 0.3 * rng.next()), lean, i % 2, 1.15);
        }
      }
      for (const q of yard.strewn(110, [2.2, 7], 9, 0.9, 30)) leaf(q.x, q.y - 0.1, q.z, q.size, yard.stand(q.x, q.z, 0.4, q.spin), rng.int(4));
      return items;
    }));
  }
  if (!small)
    // Standing trunks from the same scan as the fallen ones, in three lengths that narrow upwards.
    jobs.push(yard.stone('dead_tree_trunk_02', 160, { tint: C(0.72, 0.62, 0.52), desaturate: 0.25 }, (s) => trees.flatMap((r) => {
      const [long, high] = s.sizes[0]!, tint = shade(0.65, 0.4);
      return [0, 1, 2].map((i) => {
        const len = r.size * 0.42, k = len / long, w = (r.r * 2.1 * (1 - 0.24 * i)) / high;
        const turn = new THREE.Quaternion().setFromAxisAngle(new V(0, 1, 0), r.spin + i * 2.3);
        const at = new V((w * high) / 2, len / 2 + i * r.size * 0.33 - r.size * 0.03, 0).applyQuaternion(turn);
        return { pos: at.add(new V(r.x, r.y, r.z)), quat: turn.multiply(new THREE.Quaternion().setFromAxisAngle(new V(0, 0, 1), Math.PI / 2)), scale: new V(k, w, w), size: len, part: 0, tint };
      });
    })));
  await Promise.all(jobs);
  if (small) for (let i = 0; i < 3; i++) await yard.grow(() => prototaxites(71 + i), yard.planted('trunk', 3, i), 1024, 0);
  for (let i = 0; i < 2; i++) await yard.grow(() => sinter(91 + i), yard.planted('sinter', 2, i), 1024, 0.6);
  for (let i = 0; i < 3; i++) await yard.grow(() => rhyniophyte(84 + i), yard.planted('stalk', 3, i), 256, 0.2);
  // They still gasp, and now and then one of them flaps.
  const side = new THREE.Quaternion(), nose = new V(1, 0, 0);
  await yard.lay(fishAt(youngLobefin), yard.planted('stranded', 1, 0), {
    lean: 1,
    set: (pose, q, i) => {
      pose.quat.multiply(side.setFromAxisAngle(nose, (i % 2 ? 1 : -1) * 1.45));
      pose.yaw = 0.35 * Math.sin(i * 1.7);
      q.y += q.size * 0.05;
    },
    stir: (pose, time, i) => {
      const fit = Math.max(0, Math.sin(time * 0.55 + i * 2.3) - 0.93) * 14;
      pose.jaw = 0.12 + 0.14 * Math.sin(time * 2.1 + i);
      pose.amp = fit;
      pose.phase = time * 14 + i;
    },
  });
  // Knee-high stems without leaves, all there was on land before the forests.
  const thicket: [number, number] = small ? [4, 11] : [1, 2.6];
  for (let i = 0; i < 3; i++) await yard.grow(() => rhyniophyte(81 + i), yard.strewn(small ? 70 : 52, thicket, small ? 7 : 4, small ? 0.3 : -0.3, small ? 20 : 3), 256, 0.2);

  const dust = new Dust(pipeline, {
    count: 420, range: 26, size: [0.006, 0.04], colorA: C(1, 0.95, 0.8), colorB: C(0.8, 0.85, 0.6), drift: new V(0.3, 0.02, 0.16), swirl: 0.9, brightness: 0.55, sun: water.sunAir, haze: 0.03,
  });
  scene.add(dust.mesh);

  const look = defaultLook();
  look.maxBlur = 0.011;
  look.aberration = 0.0003;
  look.saturation = 1.3;

  const lamp = { dir: new V(0, 1, 0), key: new THREE.Color(), fill: new THREE.Color(), loss: new V(), veil: new THREE.Color() };
  let above = true, amb = 1, glow = 1;
  const clock = (c: Clock) => {
    ({ amb, glow } = daytime(c, spec, WATER, NOON));
    const wet = (rain.amount.value = c.turn?.rain ?? 0);
    if (wet > 0) {
      // Under cloud the light comes from everywhere: no sun, no blue, and hardly a shadow.
      for (const [sky, k] of [[spec.skyTop, 0.95], [spec.skyLow, 0.62]] as const) sky.lerp(grey.setRGB(0.3, 0.33, 0.36).multiplyScalar(k * 1.7 * (0.02 + 0.98 * glow)), 0.9 * wet);
      spec.sunColor.multiplyScalar(1 - 0.93 * wet);
      amb *= 1 + 0.45 * wet;
    }
    // The sky is far brighter than what is left of it in the water.
    water.apply();
    sun.color.copy(spec.sunColor);
    wood.value.setRGB(0.05, 0.07, 0.045).multiplyScalar(amb);
    stars.value = Math.max(0, 1 - glow * 3);
    lamp.key.copy(spec.sunColor).multiplyScalar(0.17);
  };
  clock({ t: 0, day: 0.45, sun: 0.9, age: 0 });

  return {
    light, lamp, sight, look,
    get background() { return above ? sky : water.background; },
    get medium() { return above ? haze : water.medium; },
    get shafts() { return above ? undefined : water.shafts; },
    clock,
    graze() {},
    clear(dist) {
      const k = Math.min(1, 16 / dist), u = water.uniforms;
      // Seen from the air it is only as deep as it is. The mud in it settles a little, for the map to be read.
      u.uExtinction.value.multiplyScalar(above ? 0.5 : k);
      u.uScatter.value.multiplyScalar(above ? 0.5 : k);
      haze.uniforms.uReach!.value = 104 * Math.max(1, dist / 24);
      rain.from(dist);
      sight.range = Math.max(sight.range, dist * 2.4);
    },
    update(camera, target, time, focus) {
      above = camera.position.y > 0;
      film.visible = above;
      rain.update(above);
      water.surface.visible = !above;
      globals.uTile.value = tile;
      globals.uTime.value = time;
      globals.uEye.value.copy(target);
      water.update(camera);
      invProj.value.copy(camera.projectionMatrixInverse);
      camWorld.value.copy(camera.matrixWorld);
      proj.value.copy(camera.projectionMatrix);
      const dir = above ? water.sunAir : water.uniforms.uSunDir.value;
      lamp.dir.copy(dir);
      lamp.fill.copy(above ? spec.skyLow : spec.up).multiplyScalar(above ? 0.5 : 0.9).add(spec.deep);
      if (above) lamp.loss.setScalar(0);
      else lamp.loss.copy(water.uniforms.uExtinction.value);
      lamp.veil.copy(spec.up).multiplyScalar(0.3).add(spec.deep);
      sun.target.position.copy(target);
      sun.position.copy(target).addScaledVector(dir, 120);
      sun.target.updateMatrixWorld();
      sun.updateMatrixWorld();
      scene.environmentIntensity = AMBIENT * amb;
      // On land the shadows are deeper and the sun is stronger than under a layer of brown water.
      sun.intensity = above ? 1.45 : 1;
      // The eye gets used to the dull light under rain clouds.
      look.exposure = (above ? 1.5 : 1.75) * (1 + 2.5 * (1 - glow) ** 2) * (1 + (above ? 0.3 : 1.1) * rain.amount.value);
      look.power.setScalar(above ? 1.42 : 1.3);
      look.aperture = above ? 0.0035 : 0.005;
      yard.draw(camera);
      dust.update(camera, focus, look);
    },
    dispose() {
      water.dispose();
      terrain.dispose();
      dust.dispose();
      rain.dispose();
      yard.dispose();
      white.dispose();
      sun.dispose();
      for (const m of [sky, haze, film.material]) m.dispose();
      film.geometry.dispose();
    },
  };
}

/** Light from all around on land: open sky, the forest edge, and mud below. */
function surroundings(pipeline: Pipeline, air: Record<string, THREE.IUniform>): THREE.Texture {
  const scene = new THREE.Scene();
  const mesh = new THREE.Mesh(
    new THREE.SphereGeometry(10, 48, 32),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      uniforms: air,
      vertexShader: 'varying vec3 vD; void main() { vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `varying vec3 vD; ${SKY}
        void main() { vec3 d = normalize(vD); gl_FragColor = vec4(mix(min(skyAt(d), vec3(6.0)), vec3(0.16, 0.13, 0.08), smoothstep(0.02, -0.3, d.y)), 1.0); }`,
    }),
  );
  scene.add(mesh);
  const gen = new THREE.PMREMGenerator(pipeline.renderer);
  const rt = gen.fromScene(scene, 0.02);
  gen.dispose();
  mesh.geometry.dispose();
  mesh.material.dispose();
  return rt.texture;
}
