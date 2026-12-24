import * as THREE from 'three';
import { drawPass, passMaterial } from './fullscreen';
import { TURN, VEIL } from './shaders/leap';
import * as S from './shaders/post';

/** Render layers. Lights must live on all of them. */
export const LAYER = { opaque: 0, translucent: 1, particles: 2 } as const;

/** Depth written for "nothing here". Kept small so MSAA averaging at silhouettes stays sane. */
export const FAR_DEPTH = 400;

export interface Quality {
  /** Multiplier on device pixels. */
  scale: number;
  msaa: 0 | 2 | 4;
  /** Samples in the depth-of-field gather. 0 disables it. */
  dofTaps: number;
  /** Steps in the light-shaft march. 0 disables it. */
  shaftSteps: number;
  shadowSize: number;
  /** Steps through a hero cell's cytoplasm. */
  cellSteps: number;
}

export const QUALITY: Record<'low' | 'medium' | 'high' | 'ultra', Quality> = {
  low: { scale: 0.75, msaa: 0, dofTaps: 16, shaftSteps: 8, shadowSize: 1024, cellSteps: 12 },
  medium: { scale: 0.9, msaa: 2, dofTaps: 24, shaftSteps: 14, shadowSize: 1536, cellSteps: 18 },
  high: { scale: 1, msaa: 4, dofTaps: 36, shaftSteps: 20, shadowSize: 2048, cellSteps: 26 },
  ultra: { scale: 1.35, msaa: 4, dofTaps: 48, shaftSteps: 28, shadowSize: 4096, cellSteps: 34 },
};

export interface Look {
  exposure: number;
  bloom: number;
  /** Luminance above which bloom starts to pick up. */
  bloomKnee: number;
  /** Blur radius at infinity, as a fraction of image height. */
  aperture: number;
  maxBlur: number;
  slope: THREE.Vector3;
  offset: THREE.Vector3;
  power: THREE.Vector3;
  saturation: number;
  vignette: number;
  grain: number;
  aberration: number;
}

export const defaultLook = (): Look => ({
  exposure: 1,
  bloom: 0.08,
  bloomKnee: 0.0,
  aperture: 0.012,
  maxBlur: 0.02,
  slope: new THREE.Vector3(1, 1, 1),
  offset: new THREE.Vector3(0, 0, 0),
  power: new THREE.Vector3(1.3, 1.3, 1.3),
  saturation: 1.3,
  vignette: 0.35,
  grain: 0.02,
  aberration: 0.0006,
});

export interface FrameInput {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  time: number;
  focus: number;
  look: Look;
  /** Drawn first, behind everything. Must write FAR_DEPTH into alpha. */
  background?: THREE.ShaderMaterial | undefined;
  /** Full-screen medium (water, air). Reads `tScene`, writes fogged colour and depth. */
  medium?: THREE.ShaderMaterial | undefined;
  /** Low-resolution in-scattered light, bound to the medium as `tShafts`. */
  shafts?: THREE.ShaderMaterial | undefined;
  /** 0..1 fade to black, used by transitions. */
  fade?: number;
  /** Haze that hides everything beyond a distance: where it starts, and how far you see into it. */
  veil?: { from: number; reach: number } | undefined;
  /**
   * The picture that was kept gives way to this one, 0..1. `at` is the middle of the body on the screen,
   * 0..1, `to` half its length towards the head in image heights, and `near` where the haze begins.
   */
  turn?: { k: number; at: THREE.Vector2; to: THREE.Vector2; near: number } | undefined;
}

/** Between two looks. */
function between(a: Look, b: Look, k: number): Look {
  const out = { ...b, slope: a.slope.clone().lerp(b.slope, k), offset: a.offset.clone().lerp(b.offset, k), power: a.power.clone().lerp(b.power, k) };
  for (const q of ['exposure', 'bloom', 'bloomKnee', 'aperture', 'maxBlur', 'saturation', 'vignette', 'grain', 'aberration'] as const) out[q] = a[q] + (b[q] - a[q]) * k;
  return out;
}

const BLOOM_LEVELS = 6;

export class Pipeline {
  readonly renderer: THREE.WebGLRenderer;
  quality: Quality;
  width = 1;
  height = 1;

  /** Copy of the opaque scene with mips. Translucent materials refract this. */
  readonly backdrop: { value: THREE.Texture | null } = { value: null };
  readonly resolution = { value: new THREE.Vector2(1, 1) };

  private scene!: THREE.WebGLRenderTarget;
  private backdropRT!: THREE.WebGLRenderTarget;
  private medium!: THREE.WebGLRenderTarget;
  private shafts!: THREE.WebGLRenderTarget;
  private shaftsBlur!: THREE.WebGLRenderTarget;
  private dofA!: THREE.WebGLRenderTarget;
  private dofB!: THREE.WebGLRenderTarget;
  private dofC!: THREE.WebGLRenderTarget;
  private lit!: THREE.WebGLRenderTarget;
  private bloomDown: THREE.WebGLRenderTarget[] = [];
  private bloomUp: THREE.WebGLRenderTarget[] = [];
  private ldr!: THREE.WebGLRenderTarget;
  private edges!: THREE.WebGLRenderTarget;
  /** Only while they are needed: a picture that was kept with its look, and room for one more step. */
  private kept: { target: THREE.WebGLRenderTarget; look: Look } | null = null;
  private spare: THREE.WebGLRenderTarget | null = null;
  private look = defaultLook();

  private readonly copy = passMaterial(S.COPY, { tMap: { value: null } });
  private readonly blur = passMaterial(S.SHAFT_BLUR, { tMap: { value: null }, uDir: { value: new THREE.Vector2() } });
  private readonly dofPre = passMaterial(S.DOF_PREFILTER, {
    tScene: { value: null },
    uTexel: { value: new THREE.Vector2() },
    uDof: { value: new THREE.Vector4() },
  });
  private dofGather = this.makeGather(36);
  private dofFill = this.makeFill(36);
  private readonly dofMix = passMaterial(S.DOF_COMPOSITE, {
    tScene: { value: null },
    tBlur: { value: null },
    uDof: { value: new THREE.Vector4() },
    uHeight: { value: 1 },
  });
  private readonly down = passMaterial(S.BLOOM_DOWN, {
    tMap: { value: null },
    uTexel: { value: new THREE.Vector2() },
    uFirst: { value: 0 },
    uKnee: { value: 0 },
  });
  private readonly up = passMaterial(S.BLOOM_UP, {
    tMap: { value: null },
    tBase: { value: null },
    uTexel: { value: new THREE.Vector2() },
    uMix: { value: 0.6 },
  });
  private readonly veil = passMaterial(VEIL, { tScene: { value: null }, tHaze: { value: null }, uVeil: { value: new THREE.Vector2() } });
  private readonly turn = passMaterial(TURN, { tOld: { value: null }, tNew: { value: null }, uK: { value: 0 }, uAspect: { value: 1 }, uNear: { value: 1 }, uBody: { value: new THREE.Vector4() } });
  private readonly grade = passMaterial(S.GRADE, {
    tMap: { value: null },
    tBloom: { value: null },
    uExposure: { value: 1 },
    uBloom: { value: 0.05 },
    uSlope: { value: new THREE.Vector3(1, 1, 1) },
    uOffset: { value: new THREE.Vector3() },
    uPower: { value: new THREE.Vector3(1, 1, 1) },
    uSaturation: { value: 1 },
    uVignette: { value: 0.3 },
    uAberration: { value: 0.001 },
    uAspect: { value: 1 },
    uFade: { value: 0 },
  });
  private readonly smooth = passMaterial(S.SMOOTH, { tMap: { value: null }, uTexel: { value: new THREE.Vector2() } });
  private readonly finish = passMaterial(S.FINISH, {
    tMap: { value: null },
    uTexel: { value: new THREE.Vector2() },
    uSharp: { value: 0.14 },
    uEnlarge: { value: 0 },
    uGrain: { value: 0.03 },
    uTime: { value: 0 },
  });

  /** What the player prefers: brightness as a factor, sharpness and film grain from 0 to 1. */
  readonly taste = { bright: 1, sharp: 0.5, grain: 0.4 };

  constructor(canvas: HTMLCanvasElement, quality: Quality) {
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: false,
      alpha: false,
      depth: false,
      stencil: false,
      powerPreference: 'high-performance',
    });
    this.renderer.autoClear = false;
    this.renderer.toneMapping = THREE.NoToneMapping;
    this.renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.shadowMap.autoUpdate = false;
    this.renderer.info.autoReset = false;
    this.quality = quality;
    this.allocate();
  }

  private makeGather(taps: number) {
    return passMaterial(
      S.DOF_GATHER,
      { tHalf: { value: null }, uTexel: { value: new THREE.Vector2() }, uRadius: { value: 1 } },
      { TAPS: Math.max(8, taps) },
    );
  }

  private makeFill(taps: number) {
    return passMaterial(
      S.DOF_FILL,
      { tHalf: { value: null }, tCoc: { value: null }, uTexel: { value: new THREE.Vector2() }, uRadius: { value: 1 } },
      { TAPS: Math.max(8, taps) },
    );
  }

  private target(w: number, h: number, opts: Partial<THREE.RenderTargetOptions> = {}): THREE.WebGLRenderTarget {
    return new THREE.WebGLRenderTarget(Math.max(1, Math.round(w)), Math.max(1, Math.round(h)), {
      type: THREE.HalfFloatType,
      format: THREE.RGBAFormat,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      depthBuffer: false,
      generateMipmaps: false,
      ...opts,
    });
  }

  private allocate(): void {
    this.dispose();
    const { width: w, height: h, quality: q } = this;
    this.scene = this.target(w, h, { depthBuffer: true, samples: q.msaa });
    this.backdropRT = this.target(w / 2, h / 2, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
    this.medium = this.target(w, h);
    this.shafts = this.target(w / 3, h / 3);
    this.shaftsBlur = this.target(w / 3, h / 3);
    this.dofA = this.target(w / 2, h / 2);
    this.dofB = this.target(w / 2, h / 2);
    this.dofC = this.target(w / 2, h / 2);
    this.lit = this.target(w, h);
    this.ldr = this.target(w, h, { type: THREE.UnsignedByteType });
    this.edges = this.target(w, h, { type: THREE.UnsignedByteType });
    this.bloomDown = [];
    this.bloomUp = [];
    for (let i = 0; i < BLOOM_LEVELS; i++) {
      const d = 2 ** (i + 1);
      this.bloomDown.push(this.target(w / d, h / d));
      if (i < BLOOM_LEVELS - 1) this.bloomUp.push(this.target(w / d, h / d));
    }
    this.backdrop.value = this.backdropRT.texture;
    this.resolution.value.set(w, h);
  }

  dispose(): void {
    this.letGo();
    for (const t of [this.scene, this.backdropRT, this.medium, this.shafts, this.shaftsBlur, this.dofA, this.dofB, this.dofC, this.lit, this.ldr, this.edges])
      t?.dispose();
    for (const t of [...this.bloomDown, ...this.bloomUp]) t.dispose();
  }

  /** Keeps the picture drawn last, for the next ones to grow out of. */
  keep(): void {
    const { look } = this;
    this.kept = { target: this.kept?.target ?? this.target(this.width, this.height), look: { ...look, slope: look.slope.clone(), offset: look.offset.clone(), power: look.power.clone() } };
    this.copy.uniforms.tMap!.value = this.lit.texture;
    drawPass(this.renderer, this.copy, this.kept.target);
  }
  /** Gives back what only a leap needs. */
  letGo(): void {
    this.kept?.target.dispose();
    this.spare?.dispose();
    this.kept = this.spare = null;
  }

  setQuality(q: Quality): void {
    if (q.dofTaps > 0 && q.dofTaps !== this.quality.dofTaps) {
      this.dofGather.dispose();
      this.dofGather = this.makeGather(q.dofTaps);
      this.dofFill.dispose();
      this.dofFill = this.makeFill(q.dofTaps);
    }
    this.quality = q;
    this.allocate();
  }

  /**
   * `cssW/H` are layout pixels. `out` is how many real pixels the canvas has for each of them, and
   * `inner` how many of those are drawn. The last pass makes up the difference.
   */
  resize(cssW: number, cssH: number, out: number, inner = out * this.quality.scale): void {
    const size = (k: number): [number, number] => [Math.max(16, Math.round(cssW * k)), Math.max(16, Math.round(cssH * k))];
    const [W, H] = size(out), [w, h] = size(inner), c = this.renderer.domElement;
    if (c.width !== W || c.height !== H) this.renderer.setSize(W, H, false);
    this.finish.uniforms.uEnlarge!.value = w < W ? 1 : 0;
    if (w === this.width && h === this.height) return;
    this.width = w;
    this.height = h;
    this.allocate();
  }

  /** Blurs a picture over most of the screen. With `mix` 1 only the widest blur is left of it. */
  private spread(map: THREE.Texture, knee: number, mix: number): THREE.Texture {
    const { renderer: r, down, up } = this;
    let src = map, sw = this.width, sh = this.height;
    const next = (t: THREE.WebGLRenderTarget) => {
      src = t.texture;
      sw = t.width;
      sh = t.height;
    };
    for (let i = 0; i < BLOOM_LEVELS; i++) {
      const u = down.uniforms;
      u.tMap!.value = src;
      (u.uTexel!.value as THREE.Vector2).set(1 / sw, 1 / sh);
      u.uFirst!.value = i === 0 ? 1 : 0;
      u.uKnee!.value = knee;
      drawPass(r, down, this.bloomDown[i]!);
      next(this.bloomDown[i]!);
    }
    for (let i = BLOOM_LEVELS - 2; i >= 0; i--) {
      const u = up.uniforms;
      u.tMap!.value = src;
      u.tBase!.value = this.bloomDown[i]!.texture;
      u.uMix!.value = mix;
      (u.uTexel!.value as THREE.Vector2).set(1 / sw, 1 / sh);
      drawPass(r, up, this.bloomUp[i]!);
      next(this.bloomUp[i]!);
    }
    return src;
  }

  render(f: FrameInput): void {
    const r = this.renderer;
    const { camera, scene } = f;
    let { look } = f;
    const w = this.width;
    const h = this.height;
    r.info.reset();

    // 1. Opaque world.
    r.shadowMap.needsUpdate = true;
    r.setRenderTarget(this.scene);
    r.setClearColor(0x000000, 1);
    r.clear(true, true, false);
    if (f.background) drawPass(r, f.background, this.scene);
    camera.layers.set(LAYER.opaque);
    r.setRenderTarget(this.scene);
    r.render(scene, camera);

    // 2. Refraction source.
    this.copy.uniforms.tMap!.value = this.scene.texture;
    drawPass(r, this.copy, this.backdropRT);

    // 3. Translucent bodies composite themselves against the backdrop and write opaque.
    camera.layers.set(LAYER.translucent);
    r.setRenderTarget(this.scene);
    r.render(scene, camera);

    // 4. Participating medium.
    let current = this.scene.texture;
    if (f.medium) {
      if (f.medium.uniforms.tShafts) f.medium.uniforms.tShafts.value = null;
      if (f.shafts && this.quality.shaftSteps > 0) {
        f.shafts.uniforms.tScene!.value = current;
        drawPass(r, f.shafts, this.shafts);
        this.blur.uniforms.tMap!.value = this.shafts.texture;
        (this.blur.uniforms.uDir!.value as THREE.Vector2).set(1 / this.shafts.width, 0);
        drawPass(r, this.blur, this.shaftsBlur);
        this.blur.uniforms.tMap!.value = this.shaftsBlur.texture;
        (this.blur.uniforms.uDir!.value as THREE.Vector2).set(0, 1 / this.shafts.height);
        drawPass(r, this.blur, this.shafts);
        f.medium.uniforms.tShafts!.value = this.shafts.texture;
      }
      f.medium.uniforms.tScene!.value = current;
      drawPass(r, f.medium, this.medium);
      current = this.medium.texture;
    }

    // Haze that closes in.
    if (f.veil) {
      const u = this.veil.uniforms;
      this.spare ??= this.target(w, h);
      u.tHaze!.value = this.spread(current, 0, 1);
      u.tScene!.value = current;
      (u.uVeil!.value as THREE.Vector2).set(f.veil.from, f.veil.reach);
      drawPass(r, this.veil, this.spare);
      current = this.spare.texture;
    }

    // 5. Depth of field.
    const dof = this.dofPre.uniforms.uDof!.value as THREE.Vector4;
    dof.set(f.focus, look.aperture, look.maxBlur, w / h);
    (this.dofMix.uniforms.uDof!.value as THREE.Vector4).copy(dof);
    if (this.quality.dofTaps > 0 && look.aperture > 0) {
      this.dofPre.uniforms.tScene!.value = current;
      (this.dofPre.uniforms.uTexel!.value as THREE.Vector2).set(1 / w, 1 / h);
      drawPass(r, this.dofPre, this.dofA);
      this.dofGather.uniforms.tHalf!.value = this.dofA.texture;
      (this.dofGather.uniforms.uTexel!.value as THREE.Vector2).set(1 / this.dofA.width, 1 / this.dofA.height);
      this.dofGather.uniforms.uRadius!.value = look.maxBlur * this.dofA.height;
      drawPass(r, this.dofGather, this.dofB);
      const fill = this.dofFill.uniforms;
      fill.tHalf!.value = this.dofB.texture;
      fill.tCoc!.value = this.dofA.texture;
      (fill.uTexel!.value as THREE.Vector2).set(1 / this.dofA.width, 1 / this.dofA.height);
      fill.uRadius!.value = look.maxBlur * this.dofA.height;
      drawPass(r, this.dofFill, this.dofC);
      this.dofMix.uniforms.tScene!.value = current;
      this.dofMix.uniforms.tBlur!.value = this.dofC.texture;
      this.dofMix.uniforms.uHeight!.value = h;
      drawPass(r, this.dofMix, this.lit);
    } else {
      this.copy.uniforms.tMap!.value = current;
      drawPass(r, this.copy, this.lit);
    }

    // 6. Particles, already shaped as bokeh discs, on top of the blurred image.
    camera.layers.set(LAYER.particles);
    r.setRenderTarget(this.lit);
    r.render(scene, camera);

    // The picture that was kept gives way to this one.
    let out = this.lit.texture;
    if (f.turn && this.kept) {
      const { k, at, to, near } = f.turn, u = this.turn.uniforms;
      this.spare ??= this.target(w, h);
      u.tOld!.value = this.kept.target.texture;
      u.tNew!.value = out;
      u.uK!.value = k;
      u.uAspect!.value = w / h;
      u.uNear!.value = near;
      (u.uBody!.value as THREE.Vector4).set(at.x, at.y, to.x, to.y);
      drawPass(r, this.turn, this.spare);
      out = this.spare.texture;
      look = between(this.kept.look, look, k * k * (3 - 2 * k));
    }
    this.look = look;

    // 7. Bloom.
    const glow = this.spread(out, look.bloomKnee, 0.6);

    // 8. Grade to display, antialias, then sharpen at the size of the screen.
    const g = this.grade.uniforms;
    g.tMap!.value = out;
    g.tBloom!.value = glow;
    g.uExposure!.value = look.exposure * this.taste.bright;
    g.uBloom!.value = look.bloom;
    (g.uSlope!.value as THREE.Vector3).copy(look.slope);
    (g.uOffset!.value as THREE.Vector3).copy(look.offset);
    (g.uPower!.value as THREE.Vector3).copy(look.power);
    g.uSaturation!.value = look.saturation;
    g.uVignette!.value = look.vignette;
    g.uAberration!.value = look.aberration;
    // An ultrawide lens is not darker or worse at the sides than a normal one.
    g.uAspect!.value = Math.min(w / h, 16 / 9);
    g.uFade!.value = f.fade ?? 0;
    drawPass(r, this.grade, this.ldr);
    this.smooth.uniforms.tMap!.value = this.ldr.texture;
    (this.smooth.uniforms.uTexel!.value as THREE.Vector2).set(1 / w, 1 / h);
    drawPass(r, this.smooth, this.edges);
    this.finish.uniforms.tMap!.value = this.edges.texture;
    (this.finish.uniforms.uTexel!.value as THREE.Vector2).set(1 / w, 1 / h);
    this.finish.uniforms.uGrain!.value = look.grain * this.taste.grain * 2.5;
    this.finish.uniforms.uSharp!.value = 0.2 * this.taste.sharp ** 0.6;
    this.finish.uniforms.uTime!.value = f.time;
    drawPass(r, this.finish, null);
  }

  /** True when the browser draws on the processor instead of a graphics card. */
  get unaided(): boolean {
    const gl = this.renderer.getContext(), info = gl.getExtension('WEBGL_debug_renderer_info');
    return /swiftshader|llvmpipe|basic render|software/i.test(String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER)));
  }

  /** Depth texture source for particle shaders (depth is in alpha). */
  get sceneTexture(): THREE.Texture {
    return this.scene.texture;
  }
}
