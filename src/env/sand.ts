import * as THREE from 'three';
import { breathe } from '../core/breath';
import { Rng } from '../core/rng';
import { scan } from '../gfx/assets';
import { lit, translucency } from '../gfx/lit';
import { LAYER, type Pipeline } from '../gfx/pipeline';
import type { Layout } from '../sim/layout';
import type { Environment } from './environment';
import { GARNET, grain, ZIRCON } from './grains';
import { landmarks, outside } from './landmarks';
import { ceiling, MicroKit } from './microkit';
import { instances, wrapped, type Placement } from './scatter';
import { Terrain } from './terrain';

/** Stage 3: the water between grains of quartz sand. One unit is ten micrometres. */
export async function createSand(pipeline: Pipeline, scene: THREE.Scene, layout: Layout): Promise<Environment> {
  const { field } = layout;
  const rng = new Rng(303);
  const kit = new MicroKit(pipeline, scene, field, {
    keyDir: [0.34, 0.84, -0.42],
    key: new THREE.Color(1.5, 1.32, 1.02).multiplyScalar(2.7),
    sky: new THREE.Color(0.2, 0.44, 0.5),
    ground: new THREE.Color(0.035, 0.028, 0.018),
    glow: new THREE.Color(0.5, 0.33, 0.14),
    haze: 0.0082,
    lamp: 1.9,
    ambient: 0.62,
    bounce: new THREE.Color(0.7, 0.5, 0.28),
    dust: [{ count: 1200, range: 36, size: [0.012, 0.12], colorA: new THREE.Color(1, 0.95, 0.8), colorB: new THREE.Color(0.75, 0.95, 0.8), drift: new THREE.Vector3(0.1, 0.04, 0.05), swirl: 0.9, brightness: 1.3, haze: 0.02 }],
  });

  const base = await scan('moon_macro_01');
  const film = await scan('coral_ground_02');
  const terrain = await Terrain.create({
    field, color: base.color, detail: base.detail, repeat: 38, tint: new THREE.Color(1.15, 0.8, 0.48), desaturate: 0.35, relief: 1.3, roughness: [0.3, 0.9],
    hooks: {
      albedo: /* glsl */ `
        // Biofilm fills the gaps between the grains.
        float gap = smoothstep(0.75, 0.3, gOpen + (gCol.a - 0.5) * 0.4);
        diffuseColor.rgb = mix(diffuseColor.rgb * vec3(0.5, 0.52, 0.46), vec3(0.05, 0.05, 0.02), gap * 0.85);
        float patchy = smoothstep(0.45, 0.8, vnoise(vWPos.xz * 0.045));
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.55, 0.8, 0.35), patchy * 0.7);`,
      surface: 'roughnessFactor = mix(roughnessFactor, 0.25, smoothstep(0.7, 0.3, gOpen));',
      final: translucency('0.3 * gOpen', 'diffuseColor.rgb', 2.4),
    },
  });
  scene.add(terrain.mesh);
  kit.own(terrain);

  // Grains you can hide behind, and the bed they rest on. Most are quartz; a few are garnet, magnetite or feldspar.
  const rocks = layout.rocks.filter((r) => r.kind === 'grain');
  const kinds = 5, half = field.size / 2;
  const quartz = new THREE.Color(0.95, 0.93, 0.88), rusty = new THREE.Color(0.92, 0.66, 0.4);
  const mineral = (m: number) =>
    m < 15 ? quartz.clone().lerp(rusty, m < 9 ? m * 0.03 : (m - 8) * 0.14)
    : m < 16 ? new THREE.Color(0.52, 0.22, 0.2)
    : m < 17 ? new THREE.Color(0.07, 0.07, 0.08)
    : m < 18 ? new THREE.Color(0.34, 0.4, 0.3)
    : new THREE.Color(0.86, 0.68, 0.6);
  const spin = () => new THREE.Quaternion().setFromEuler(new THREE.Euler(rng.range(0, 6.28), rng.range(0, 6.28), rng.range(0, 6.28)));
  const fine = pipeline.quality.shadowSize >= 2048 ? 22 : 14;
  const sets: { geo: THREE.BufferGeometry; items: Placement[]; glassy: boolean; gem?: true }[] = [];
  for (let k = 0; k < kinds; k++) {
    sets.push({
      geo: grain(rng, fine),
      glassy: true,
      items: rocks.filter((_, i) => i % kinds === k).map((r) => ({
        pos: new THREE.Vector3(r.x, r.y + r.r * 0.5, r.z), quat: spin(), scale: new THREE.Vector3(r.r, r.r, r.r).multiplyScalar(1.04), color: mineral(r.variant % 20),
      })),
    });
    const bed: Placement[] = [];
    for (let i = 0; i < 150; i++) {
      const x = rng.range(-half, half), z = rng.range(-half, half), r = 2.2 + 6.5 * rng.next() ** 1.7;
      if (!outside(layout, x, z)) continue;
      bed.push({ pos: new THREE.Vector3(x, field.height(x, z) - r * rng.range(0.05, 0.5), z), quat: spin(), scale: new THREE.Vector3(r, r, r), color: mineral(rng.int(20)).multiplyScalar(rng.range(0.7, 1.05)) });
    }
    sets.push({ geo: grain(rng, 7), items: bed, glassy: false });
    await breathe();
  }
  // Heavy minerals keep something of their crystal shape, however long the waves have rolled them.
  for (const [kind, cut, wide] of [['garnet', GARNET, 1.12], ['zircon', ZIRCON, 1.25]] as const) {
    const items = layout.rocks.filter((r) => r.kind === kind).map((r): Placement => {
      const k = rng.next();
      return {
        pos: new THREE.Vector3(r.x, r.y + r.r * 0.5, r.z), quat: spin(), scale: new THREE.Vector3(r.r, r.r, r.r).multiplyScalar(wide),
        // What is left of white light behind a fifth of a millimetre of it: thin garnet is pink, thick garnet the colour of wine.
        color: kind === 'garnet' ? new THREE.Color(0.4 + 0.2 * k, 0.12 + 0.2 * k, 0.17 + 0.2 * k) : new THREE.Color(0.95, 0.76 + 0.12 * k, 0.55 + 0.25 * k),
      };
    });
    if (items.length) sets.push({ geo: grain(rng, fine, cut), items, glassy: true, gem: true });
  }
  for (const { geo, items, glassy, gem } of sets) {
    const hooks = wrapped({
      cut: true,
      uniforms: { tDet: { value: base.detail }, tCol: { value: base.color }, tFilm: { value: film.color }, tBackdrop: pipeline.backdrop, uResolution: pipeline.resolution, tNoise3: kit.world.uniforms.tNoise },
      vertexPars: `varying vec3 vO, vOn${gem ? ', vIn' : ''};`,
      vertexLocal: 'vO = position * 2.0; vOn = normal;',
      vertexWorld: gem ? 'vIn = wpos - ibase; vIn.xz -= uTile * floor(vIn.xz / uTile + 0.5);' : '',
      fragmentPars: /* glsl */ `varying vec3 vO, vOn${gem ? ', vIn' : ''}; uniform sampler2D tDet, tCol, tFilm, tBackdrop; uniform vec2 uResolution; uniform highp sampler3D tNoise3;
        vec4 gd; float gFilm;
        vec4 tri(sampler2D t, vec3 p, vec3 w) { return texture2D(t, p.zy) * w.x + texture2D(t, p.xz) * w.y + texture2D(t, p.xy) * w.z; }`,
      albedo: /* glsl */ `
        vec3 tw = pow(abs(normalize(vOn)), vec3(5.0)); tw /= tw.x + tw.y + tw.z;
        gd = tri(tDet, vO * 0.42, tw);
        vec4 gc = tri(tCol, vO * 0.42, tw);
        float cloud = texture(tNoise3, vO * 0.32).r;
        // Bacteria and algae settle where the surface is pitted.
        gFilm = smoothstep(0.5, 0.72, texture(tNoise3, vO * 0.21 + 0.3).g + (0.5 - gd.w) * 0.5) * 0.85;
        vec3 fl = tri(tFilm, vO * 0.6, tw).rgb;
        ${gem ? 'vec3 gemK = diffuseColor.rgb; gFilm *= 0.35;' : ''}
        diffuseColor.rgb *= (0.42 + 0.35 * gc.r) * (0.75 + 0.5 * cloud);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.16, 0.2, 0.05) * (0.4 + 1.6 * fl.g), gFilm);`,
      surface: `roughnessFactor = mix(${gem ? '0.06 + 0.22 * gd.z' : '0.12 + 0.5 * gd.z'}, 0.6, gFilm);`,
      normal: `normal = normalize(normal + (gd.x - 0.5) * ${gem ? '0.3' : '1.5'} * normalize(dFdx(vViewPosition) + 1e-6) + (gd.y - 0.5) * ${gem ? '0.3' : '1.5'} * normalize(dFdy(vViewPosition) + 1e-6));`,
      occlusion: '(0.55 + 0.45 * gd.w)',
      final: /* glsl */ `
        // Quartz is glass with a scratched skin: part of what you see is the light behind it.
        vec2 suv = gl_FragCoord.xy / uResolution;
        float face = abs(dot(normal, normalize(vViewPosition)));
        vec3 behind = textureLod(tBackdrop, clamp(suv - normal.xy * ${gem ? '0.2' : '0.16'} * vec2(uResolution.y / uResolution.x, 1.0), 0.003, 0.997), ${gem ? '1.4 + 1.6' : '3.2 + 1.5'} * gd.z).rgb;
        float clearK = ${glassy ? '1.0' : '0.0'} * (1.0 - gFilm) * smoothstep(0.05, 0.5, max(diffuseColor.r, diffuseColor.b)) * (0.25 + 0.4 * face);
        outgoingLight = mix(outgoingLight, behind * (0.35 + diffuseColor.rgb * 1.5) + outgoingLight * 0.4, clearK);
        ${gem ? `
        // Light that has crossed a gem has lost every colour but one, and the more of it the longer the way: pale at the rim, deep in the middle.
        float way = clamp(2.0 * dot(vIn, normalize(cameraPosition - vWPos)), 5.0, 44.0);
        // Facets on the far side throw it back, so the inside is broken into bright and dark patches.
        vec3 far = reflect(normalize(vViewPosition), normal);
        float glint = smoothstep(0.38, 0.8, texture(tNoise3, vO * 0.3 + far * 0.55).g) * (0.35 + 0.65 * smoothstep(0.3, 0.7, texture(tNoise3, vO * 0.9 + far * 0.8).r));
        vec3 body = pow(max(gemK, vec3(0.004)), vec3(way / 17.0));
        vec3 shine = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
        outgoingLight = mix(behind * body * (0.6 + 1.1 * glint) + shine * 1.3 + (outgoingLight - shine) * body * (0.4 + 0.7 * glint), outgoingLight, gFilm);` : translucency('0.75 * (1.0 - 0.5 * gFilm)', 'diffuseColor.rgb * vec3(1.1, 0.95, 0.75)', 1.4)}`,
    });
    const mat = lit(new THREE.MeshStandardMaterial({ roughness: 0.4, metalness: 0 }), hooks);
    const mesh = instances(geo, mat, items, { hooks });
    if (glassy) mesh.layers.set(LAYER.translucent);
    scene.add(mesh);
    kit.own({ dispose: () => { geo.dispose(); mat.dispose(); mesh.dispose(); } });
    await breathe();
  }
  await landmarks({ pipeline, scene, layout, noise: kit.world.uniforms.tNoise, own: (d) => kit.own(d) });
  scene.add(ceiling(kit, layoutTop, new THREE.Color(1, 1, 1)));
  return kit.finish({ clock: (c) => kit.daylight(Math.max(0, c.sun) ** 0.7) });
}
const layoutTop = 74;
