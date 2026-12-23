import * as THREE from 'three';
import { Rng } from '../core/rng';
import { scan } from '../gfx/assets';
import { lit, translucency } from '../gfx/lit';
import type { Pipeline } from '../gfx/pipeline';
import type { Layout } from '../sim/layout';
import type { Environment } from './environment';
import { ceiling, MicroKit } from './microkit';
import { instances, wrapped, type Placement } from './scatter';
import { Terrain } from './terrain';

/** A bent thread of cells. `aH` runs along it, `uv.x` around it. */
function thread(rng: Rng, length: number, radius: number, rise: number, seg: number, sides: number): THREE.BufferGeometry {
  const pts: THREE.Vector3[] = [];
  let a = 0, y = -radius * 0.4;
  const p = new THREE.Vector3(-length / 2, y, 0);
  const n = 9;
  for (let i = 0; i < n; i++) {
    pts.push(p.clone());
    a += rng.gauss() * 0.42;
    const up = i > n - 4 ? rise * (i - (n - 4)) * 0.4 : rng.gauss() * 0.12;
    y += up * (length / n);
    p.add(new THREE.Vector3(Math.cos(a), 0, Math.sin(a)).multiplyScalar(length / n));
    p.y = Math.max(-radius, y);
  }
  const curve = new THREE.CatmullRomCurve3(pts);
  const g = new THREE.TubeGeometry(curve, seg, radius, sides, false);
  const pos = g.getAttribute('position'), h = new Float32Array(pos.count);
  // Round off both ends.
  const c = new THREE.Vector3(), v = new THREE.Vector3();
  for (let i = 0; i <= seg; i++) {
    const t = i / seg;
    const end = Math.min(t, 1 - t) * length;
    const k = end < radius ? Math.sqrt(Math.max(0.02, 1 - (1 - end / radius) ** 2)) : 1;
    curve.getPointAt(t, c);
    for (let j = 0; j <= sides; j++) {
      const o = i * (sides + 1) + j;
      v.fromBufferAttribute(pos, o).sub(c).multiplyScalar(k).add(c);
      pos.setXYZ(o, v.x, v.y, v.z);
      h[o] = t * length;
    }
  }
  g.setAttribute('aH', new THREE.BufferAttribute(h, 1));
  return g;
}

/** Stage 2: on top of, and inside, a microbial mat. One unit is one micrometre. */
export async function createMat(pipeline: Pipeline, scene: THREE.Scene, layout: Layout): Promise<Environment> {
  const { field } = layout;
  const rng = new Rng(202);
  const kit = new MicroKit(pipeline, scene, field, {
    keyDir: [0.36, 0.86, -0.36],
    key: new THREE.Color(1.55, 1.5, 1.1).multiplyScalar(2.1),
    sky: new THREE.Color(0.2, 0.46, 0.36),
    ground: new THREE.Color(0.035, 0.05, 0.022),
    glow: new THREE.Color(0.35, 0.2, 0.04),
    haze: 0.0145,
    lamp: 1.5,
    ambient: 1.1,
    bounce: new THREE.Color(0.25, 0.36, 0.1),
    dust: [
      { count: 1100, range: 34, size: [0.012, 0.1], colorA: new THREE.Color(0.85, 1, 0.7), colorB: new THREE.Color(1, 0.9, 0.6), drift: new THREE.Vector3(0.2, 0.08, 0.05), swirl: 0.7, brightness: 1.2, haze: 0.02 },
      // Rust: iron meeting oxygen for the first time.
      { count: 420, range: 38, size: [0.03, 0.16], colorA: new THREE.Color(1, 0.34, 0.08), colorB: new THREE.Color(0.8, 0.22, 0.05), drift: new THREE.Vector3(0.1, -0.35, 0.05), swirl: 0.6, brightness: 0.9, haze: 0.02 },
    ],
  });

  const slime = await scan('coral_ground_02');
  const terrain = new Terrain({
    field, color: slime.color, detail: slime.detail, repeat: 34, tint: new THREE.Color(0.3, 0.42, 0.15), desaturate: 0.72, relief: 0.8, roughness: [0.32, 0.8],
    hooks: {
      uniforms: { tNoise3: kit.world.uniforms.tNoise },
      fragmentPars: 'uniform highp sampler3D tNoise3;',
      albedo: /* glsl */ `
        // Green on the sunlit crests, purple sulfur bacteria below them, black iron sulfide in the hollows.
        float lay = vWPos.y + (gCol.a - 0.5) * 5.0 + (texture(tNoise3, vWPos * 0.016).r - 0.5) * 16.0;
        vec3 green = diffuseColor.rgb;
        vec3 brown = green * vec3(1.9, 1.05, 0.5);
        vec3 purple = green * vec3(1.9, 0.5, 1.15);
        vec3 black = vec3(0.012, 0.012, 0.01);
        diffuseColor.rgb = mix(green, brown, smoothstep(9.0, 22.0, lay) * 0.8);
        diffuseColor.rgb = mix(purple, diffuseColor.rgb, smoothstep(-7.0, 1.0, lay));
        diffuseColor.rgb = mix(black, diffuseColor.rgb, smoothstep(-13.0, -6.0, lay));
        // Fine felt of threads, fading out before it can shimmer.
        vec2 fu = vWPos.xz * 0.62 + 2.4 * texture(tNoise3, vWPos * 0.03).rg;
        float fw = max(length(dFdx(fu)), length(dFdy(fu)));
        float felt = abs(sin(fu.x * 2.1 + sin(fu.y * 0.7) * 2.0)) * abs(sin(fu.y * 1.9 + sin(fu.x * 0.8) * 2.0));
        diffuseColor.rgb *= mix(0.62 + 0.75 * felt, 0.92, smoothstep(0.15, 0.7, fw));`,
            final: translucency('0.35 * gOpen', 'diffuseColor.rgb * vec3(1.0, 1.35, 0.6)', 2.2),
    },
  });
  scene.add(terrain.mesh);
  kit.own(terrain);

  const n = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  const half = field.size / 2;
  /** Threads lie along the ground: the instance is tilted to the local slope. */
  const place = (count: number, scale: [number, number], sink: number, color: (h: number) => THREE.Color): Placement[] => {
    const out: Placement[] = [];
    for (let i = 0; i < count; i++) {
      const x = rng.range(-half, half), z = rng.range(-half, half);
      field.normal(x, z, n);
      n.lerp(up, 0.35).normalize();
      const s = rng.range(...scale);
      const h = field.height(x, z);
      out.push({
        pos: new THREE.Vector3(x, h - sink * s, z),
        quat: new THREE.Quaternion().setFromUnitVectors(up, n).multiply(new THREE.Quaternion().setFromAxisAngle(up, rng.range(0, 6.28))),
        scale: new THREE.Vector3(s, s, s),
        color: color(h),
      });
    }
    return out;
  };

  /** Cyanobacterial threads: discs of cells stacked like coins, each lit from within. */
  const threadHooks = (cell: number, glow: number) => wrapped({
    vertexPars: 'attribute float aH; varying float vH;',
    vertexLocal: 'vH = aH;',
    // Living threads glide and sway.
    vertexWorld: `{ float sw = smoothstep(6.0, 60.0, aH); wpos.x += sin(uTime * 0.35 + ibase.x + aH * 0.05) * sw * 2.2; wpos.z += cos(uTime * 0.28 + ibase.z + aH * 0.06) * sw * 2.2; }`,
    fragmentPars: 'varying float vH;',
    albedo: `float dc = fract(vH / ${cell.toFixed(2)});
      float septum = smoothstep(0.0, 0.13, dc) * smoothstep(1.0, 0.87, dc);
      float cid = floor(vH / ${cell.toFixed(2)});
      float cr = fract(sin(cid * 12.9898) * 43758.5453);
      diffuseColor.rgb *= mix(1.7, 0.8 + 0.4 * cr, septum);
      if (cr > 0.965) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.5, 0.52, 0.3), 0.7);`,
    normal: `normal = normalize(normal + 0.0 * vViewPosition);`,
    surface: 'roughnessFactor = 0.22;',
    // A clear sheath around a pigmented core: pale at the edge, saturated in the middle.
    final: `float edge = 1.0 - abs(dot(normal, normalize(vViewPosition)));
      outgoingLight = outgoingLight * (1.15 - 0.45 * edge) + reflectedLight.indirectDiffuse * vec3(0.8, 0.95, 0.8) * pow(edge, 2.5) * 1.6;
      ${translucency(`${glow.toFixed(2)}`, 'diffuseColor.rgb * vec3(1.1, 1.25, 0.85)', 1.6)}`,
  });
  const cyan = (h: number) => {
    const k = rng.next();
    const c = h < -5 ? new THREE.Color(0.26, 0.09, 0.15) : k < 0.58 ? new THREE.Color(0.07, 0.27, 0.17) : k < 0.84 ? new THREE.Color(0.2, 0.27, 0.06) : new THREE.Color(0.36, 0.23, 0.08);
    return c.multiplyScalar(rng.range(0.7, 1.35));
  };
  const add = (geo: THREE.BufferGeometry, hooks: ReturnType<typeof threadHooks>, items: Placement[]) => {
    const mat = lit(new THREE.MeshStandardMaterial({ roughness: 0.25, metalness: 0 }), hooks);
    const mesh = instances(geo, mat, items, { hooks });
    scene.add(mesh);
    kit.own({ dispose: () => { geo.dispose(); mat.dispose(); mesh.dispose(); } });
  };
  const big = threadHooks(1.5, 0.75), fine = threadHooks(0.9, 0.6);
  for (let v = 0; v < 5; v++) add(thread(rng, rng.range(46, 78), rng.range(1.5, 2.6), 0.34 * v * 0.5, 72, 9), big, place(34, [0.75, 1.3], -0.6, cyan));
  for (let v = 0; v < 4; v++) add(thread(rng, rng.range(20, 34), rng.range(0.4, 0.62), 0.5, 34, 6), fine, place(150, [0.7, 1.4], -0.25, cyan));

  // Bubbles of oxygen cling to the mat while the sun shines.
  const bubbleGeo = new THREE.SphereGeometry(1, 28, 20);
  const bubbleUniform = { value: 1 };
  const bubbleHooks = wrapped({
    uniforms: { uDay: bubbleUniform },
    vertexPars: 'uniform float uDay; varying float vRim;',
    vertexWorld: 'float grow = smoothstep(fract(ibase.x * 7.31) * 0.8, 1.0, uDay); wpos = ibase - vec3(uTile * floor((ibase.x - uEye.x) / uTile + 0.5), 0.0, uTile * floor((ibase.z - uEye.z) / uTile + 0.5)) + (wpos - (ibase - vec3(uTile * floor((ibase.x - uEye.x) / uTile + 0.5), 0.0, uTile * floor((ibase.z - uEye.z) / uTile + 0.5)))) * max(grow, 0.001);',
    fragmentPars: 'varying float vRim;',
    // Gas in water: total internal reflection makes the rim mirror-bright and the middle clear.
    final: `float f = 1.0 - abs(dot(normal, normalize(vViewPosition)));
      outgoingLight = outgoingLight * (0.25 + 1.3 * smoothstep(0.35, 0.8, f)) + vec3(0.02, 0.035, 0.03);`,
  });
  const bubbles: Placement[] = [];
  for (let i = 0; i < 130; i++) {
    const x = rng.range(-half, half), z = rng.range(-half, half), h = field.height(x, z);
    if (h < 0) continue;
    const r = rng.range(0.5, 1) ** 2 * 3.4;
    bubbles.push({ pos: new THREE.Vector3(x, h + r * 0.85, z), quat: new THREE.Quaternion(), scale: new THREE.Vector3(r, r, r) });
  }
  const bubbleMat = lit(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.03, metalness: 1 }), bubbleHooks);
  scene.add(instances(bubbleGeo, bubbleMat, bubbles, { cast: false, receive: false }));
  kit.own(bubbleGeo, bubbleMat);
  scene.add(ceiling(kit, 78, new THREE.Color(1, 1, 0.85)));

  return kit.finish({
    clock(c) {
      const k = Math.max(0, c.sun);
      kit.daylight(k ** 0.7);
      bubbleUniform.value = k;
    },
  });
}
