import * as THREE from 'three'
import { config, clamp, mix, starTime } from '../shared.js'

const FG_SNOW = 260
const MID_SNOW = 1200
const FAR_SNOW = 940
const TOTAL_SNOW = FG_SNOW + MID_SNOW + FAR_SNOW
const DRIFT_DUST = 1600
const FLOOR_COUNT = 1000

// 1. 满屏明亮纯白三层景深飘雪：清晰自由飘落、柔和摇曳
const snowVertex = /* glsl */ `
  attribute vec4 a_seed;
  attribute float a_layer; // 0=远景, 1=中景, 2=前景六角大雪片
  uniform float u_time;
  uniform float u_wind;
  uniform float u_pixel;
  varying float v_alpha;
  varying float v_layer;
  varying float v_rot;

  void main() {
    float speed = a_layer > 1.5 ? (0.062 + a_seed.w * 0.036)
                : a_layer > 0.5 ? (0.046 + a_seed.w * 0.044)
                : (0.030 + a_seed.w * 0.032);
    float fall = fract(a_seed.x + u_time * speed);
    float sway = sin(a_seed.y * 6.2831 + u_time * (0.95 + 0.45 * a_layer) + fall * 5.8)
               + 0.45 * cos(a_seed.z * 9.42 + u_time * 0.65 - fall * 3.4);
    float zSpan = a_layer > 1.5 ? mix(1.8, 5.4, a_seed.z)
                : a_layer > 0.5 ? mix(-3.2, 3.0, a_seed.z)
                : mix(-8.8, -3.2, a_seed.z);
    float xSpan = a_layer > 1.5 ? 9.6 : a_layer > 0.5 ? 13.6 : 18.2;
    vec3 p = vec3(
      (a_seed.y - 0.5) * xSpan + sway * (0.34 + 0.65 * u_wind),
      (0.5 - fall) * 11.4,
      zSpan
    );

    vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mvPos;

    float fade = smoothstep(0.0, 0.07, fall) * (1.0 - smoothstep(0.90, 1.0, fall));
    v_layer = a_layer;
    v_rot = u_time * (0.65 + a_seed.w * 1.1) + a_seed.x * 6.2831;
    v_alpha = fade * (a_layer > 1.5 ? (0.58 + 0.22 * a_seed.w) : a_layer > 0.5 ? (0.64 + 0.24 * a_seed.w) : (0.40 + 0.28 * a_seed.w));

    float baseSize = a_layer > 1.5 ? (5.6 + 3.6 * a_seed.w)
                   : a_layer > 0.5 ? (3.0 + 2.2 * a_seed.w)
                   : (1.6 + 1.3 * a_seed.w);
    gl_PointSize = min(baseSize * (10.5 / max(1.8, -mvPos.z)) * u_pixel, 18.0 * u_pixel);
  }
`

const snowFragment = /* glsl */ `
  varying float v_alpha;
  varying float v_layer;
  varying float v_rot;

  void main() {
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    float r = length(p);
    if (r > 1.0) discard;

    float shape;
    if (v_layer > 1.5) {
      // 前景柔和六角冰晶雪片
      float c = cos(v_rot), s = sin(v_rot);
      vec2 rp = vec2(c * p.x - s * p.y, s * p.x + c * p.y);
      float angle = atan(rp.y, rp.x);
      float hex = 0.54 + 0.46 * pow(abs(cos(angle * 3.0)), 1.7);
      float crystal = smoothstep(hex * 0.94, hex * 0.20, r);
      float softCore = exp(-2.8 * r * r) * 0.72;
      shape = max(crystal * 0.88, softCore) * (1.0 - smoothstep(0.78, 1.0, r));
    } else {
      // 明亮晶莹纯白圆雪粒
      shape = (0.85 * exp(-3.0 * r * r) + 0.25 * smoothstep(0.95, 0.3, r)) * (1.0 - smoothstep(0.65, 1.0, r));
    }
    gl_FragColor = vec4(vec3(0.98, 0.99, 1.0), clamp(shape * v_alpha, 0.0, 1.0));
  }
`

// 2. 树身与光轨持续飘洒下落的自由星尘粒子
const driftVertex = /* glsl */ `
  attribute vec4 a_seed;
  uniform float u_time;
  uniform float u_wind;
  uniform float u_pixel;
  uniform float u_opacity;
  uniform vec3 u_theme;
  varying vec3 v_color;
  varying float v_alpha;

  void main() {
    float life = fract(a_seed.x + u_time * (0.14 + 0.14 * a_seed.w));
    // 从树冠与光轨各高度诞生
    float level = a_seed.y;
    float baseR = 2.38 * (1.0 - level) + 0.12;
    float angle = a_seed.z * 6.2831853 + life * 1.45;
    float driftOut = baseR + life * (0.55 + 0.85 * a_seed.w);
    float sway = sin(a_seed.z * 12.0 + u_time * 1.6 + life * 6.0) * (0.18 + 0.42 * u_wind);
    float startY = -2.65 + 5.45 * level;
    float y = startY - life * (1.85 + 1.45 * a_seed.w);
    vec3 p = vec3(driftOut * cos(angle) + sway, max(-3.16, y), driftOut * sin(angle));

    vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mvPos;

    float env = smoothstep(0.0, 0.14, life) * (1.0 - smoothstep(0.65, 1.0, life));
    v_alpha = env * u_opacity * (0.48 + 0.42 * a_seed.w);

    vec3 cClassic = mix(vec3(1.0, 0.94, 0.78), vec3(0.85, 0.97, 1.0), a_seed.w);
    vec3 cPurple = mix(vec3(0.92, 0.84, 1.0), vec3(1.0, 0.72, 0.92), a_seed.w);
    vec3 cCyber = mix(vec3(0.62, 0.98, 1.0), vec3(1.0, 0.54, 0.88), a_seed.w);
    v_color = cClassic * u_theme.x + cPurple * u_theme.y + cCyber * u_theme.z;

    gl_PointSize = min((2.0 + 2.2 * a_seed.w) * (10.8 / max(1.6, -mvPos.z)) * u_pixel, 14.0 * u_pixel);
  }
`

const driftFragment = /* glsl */ `
  varying vec3 v_color;
  varying float v_alpha;
  void main() {
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    float r2 = dot(p, p);
    if (r2 > 1.0 || v_alpha < 0.005) discard;
    float glow = exp(-3.6 * r2) * (1.0 - smoothstep(0.6, 1.0, r2));
    gl_FragColor = vec4(v_color * glow * v_alpha, 1.0);
  }
`

const floorVertex = /* glsl */ `
  attribute vec4 a_seed;
  uniform float u_pixel;
  varying float v_alpha;
  void main() {
    float angle = 6.2831853 * a_seed.x;
    float radius = sqrt(a_seed.y);
    vec3 p = vec3(5.6 * radius * cos(angle), -3.14 + 0.14 * a_seed.z, 5.6 * radius * sin(angle));
    vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mvPos;
    v_alpha = (0.05 + 0.12 * a_seed.z) * (1.0 - smoothstep(0.45, 1.0, radius));
    gl_PointSize = min((1.2 + 1.4 * a_seed.w) * (11.0 / max(1.5, -mvPos.z)) * u_pixel, 9.0 * u_pixel);
  }
`

const floorFragment = /* glsl */ `
  uniform vec3 u_tint;
  varying float v_alpha;
  void main() {
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    float r2 = dot(p, p);
    if (r2 > 1.0) discard;
    float glow = exp(-3.2 * r2) * (1.0 - smoothstep(0.6, 1.0, r2));
    gl_FragColor = vec4(u_tint * glow * v_alpha, 1.0);
  }
`

const sparkVertex = /* glsl */ `
  attribute float a_size;
  attribute vec3 a_color;
  uniform float u_pixel;
  varying vec3 v_color;
  void main() {
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPos;
    v_color = a_color;
    gl_PointSize = min(a_size * (11.5 / max(1.5, -mvPos.z)) * u_pixel, 20.0 * u_pixel);
  }
`

const sparkFragment = /* glsl */ `
  varying vec3 v_color;
  void main() {
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    float r2 = dot(p, p);
    if (r2 > 1.0) discard;
    float glow = exp(-12.0 * r2) + 0.28 * exp(-3.5 * r2);
    gl_FragColor = vec4(v_color * glow, 1.0);
  }
`

// 6 套丰富多彩的多色渐变烟花色盘（每套含多组 [头部色, 尾部色]）
const FIREWORK_PALETTES = [
  // 0: 霓虹彩虹多色
  [
    [[1.0, 0.28, 0.56], [0.95, 0.72, 0.22]],
    [[0.22, 0.96, 0.84], [0.24, 0.52, 1.0]],
    [[1.0, 0.84, 0.24], [1.0, 0.36, 0.26]],
    [[0.68, 0.44, 1.0], [1.0, 0.38, 0.82]],
    [[0.36, 0.86, 1.0], [0.76, 0.98, 0.46]]
  ],
  // 1: 极光冰青 → 薰衣草紫 → 樱花粉
  [
    [[0.30, 0.98, 0.92], [0.56, 0.38, 1.0]],
    [[1.0, 0.52, 0.86], [0.46, 0.62, 1.0]],
    [[0.78, 0.94, 1.0], [0.92, 0.36, 0.82]]
  ],
  // 2: 琥珀金橙 → 珊瑚红 → 暖星白
  [
    [[1.0, 0.86, 0.36], [1.0, 0.34, 0.28]],
    [[1.0, 0.58, 0.32], [1.0, 0.26, 0.58]],
    [[1.0, 0.96, 0.74], [1.0, 0.68, 0.22]]
  ],
  // 3: 翡翠绿 → 冰蓝 → 电紫
  [
    [[0.24, 0.98, 0.62], [0.18, 0.68, 1.0]],
    [[0.46, 0.96, 1.0], [0.68, 0.38, 1.0]],
    [[0.84, 1.0, 0.48], [0.22, 0.88, 0.76]]
  ],
  // 4: 浪漫樱花粉 → 香槟金 → 丁香紫（爱心最美）
  [
    [[1.0, 0.38, 0.72], [1.0, 0.78, 0.48]],
    [[1.0, 0.66, 0.86], [0.72, 0.46, 1.0]],
    [[1.0, 0.86, 0.62], [1.0, 0.34, 0.62]]
  ],
  // 5: 漫天金柳垂丝瀑布（多层次流金 + 偶尔彩金点缀）
  [
    [[1.0, 0.92, 0.56], [0.96, 0.58, 0.16]],
    [[1.0, 0.80, 0.32], [0.88, 0.38, 0.14]],
    [[1.0, 0.96, 0.78], [1.0, 0.64, 0.34]]
  ]
]

const titleSec = config.shots.find((row) => row[1] === 'title')[0] / config.playbackRate
const finaleSec = config.shots[config.shots.length - 2][0] / config.playbackRate

// 关键高潮礼花节点：严格分布在圣诞树左右两侧高空，宏伟巨型盛放形成「中间稳、两侧燃」构图
const HIGHLIGHT_CUES = [
  [starTime + 0.1, -4.1, 3.1, -3.6, 1.62, 'chrysanthemum', 0],
  [starTime + 0.45, 4.1, 3.2, -3.6, 1.62, 'ring', 1],
  [starTime + 0.9, -4.5, 2.7, -3.9, 1.54, 'vortex', 3],
  [titleSec, -3.9, 3.0, -3.6, 1.68, 'chrysanthemum', 0],
  [titleSec + 0.3, 3.9, 3.1, -3.6, 1.68, 'heart', 4],
  [finaleSec - 0.5, -4.3, 3.5, -3.5, 1.92, 'willow', 5],
  [finaleSec - 0.1, 4.3, 3.6, -3.5, 1.92, 'willow', 5],
  [finaleSec + 0.25, -3.5, 3.9, -3.7, 1.98, 'willow', 5],
  [finaleSec + 0.45, 3.5, 3.9, -3.7, 1.98, 'willow', 5],
  [finaleSec + 0.75, -3.9, 2.9, -3.4, 1.62, 'vortex', 0],
  [finaleSec + 0.95, 3.9, 3.0, -3.4, 1.62, 'heart', 4]
]

const MAX_LINE_VERTS = 28000 // 每条线段 2 顶点，支持多朵宏伟高密度流光大烟花同时盛放
const MAX_HEAD_SPARKS = 2600

export class AtmosphereAndFx {
  constructor() {
    this.group = new THREE.Group()

    // 1. 满屏明亮纯白三层景深飘雪
    const snowSeeds = new Float32Array(TOTAL_SNOW * 4)
    const snowLayers = new Float32Array(TOTAL_SNOW)
    for (let i = 0; i < TOTAL_SNOW; i++) {
      snowSeeds[i * 4] = Math.random()
      snowSeeds[i * 4 + 1] = Math.random()
      snowSeeds[i * 4 + 2] = Math.random()
      snowSeeds[i * 4 + 3] = Math.random()
      snowLayers[i] = i < FG_SNOW ? 2 : i < FG_SNOW + MID_SNOW ? 1 : 0
    }
    const snowGeo = new THREE.BufferGeometry()
    snowGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(TOTAL_SNOW * 3), 3))
    snowGeo.setAttribute('a_seed', new THREE.BufferAttribute(snowSeeds, 4))
    snowGeo.setAttribute('a_layer', new THREE.BufferAttribute(snowLayers, 1))
    snowGeo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 30)
    this.snowUniforms = {
      u_time: { value: 0 },
      u_wind: { value: 0 },
      u_pixel: { value: 1 }
    }
    this.snowPoints = new THREE.Points(snowGeo, new THREE.ShaderMaterial({
      vertexShader: snowVertex,
      fragmentShader: snowFragment,
      uniforms: this.snowUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending
    }))
    this.snowPoints.frustumCulled = false
    this.group.add(this.snowPoints)

    // 2. 树身与光轨自由飘洒星尘
    const driftSeeds = new Float32Array(DRIFT_DUST * 4)
    for (let i = 0; i < driftSeeds.length; i++) driftSeeds[i] = Math.random()
    const driftGeo = new THREE.BufferGeometry()
    driftGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(DRIFT_DUST * 3), 3))
    driftGeo.setAttribute('a_seed', new THREE.BufferAttribute(driftSeeds, 4))
    driftGeo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 22)
    this.driftUniforms = {
      u_time: { value: 0 },
      u_wind: { value: 0 },
      u_pixel: { value: 1 },
      u_opacity: { value: 1 },
      u_theme: { value: new THREE.Vector3(0, 1, 0) }
    }
    this.driftPoints = new THREE.Points(driftGeo, new THREE.ShaderMaterial({
      vertexShader: driftVertex,
      fragmentShader: driftFragment,
      uniforms: this.driftUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    }))
    this.driftPoints.frustumCulled = false
    this.group.add(this.driftPoints)

    // 3. 树底柔和星尘雪毯
    const floorSeeds = new Float32Array(FLOOR_COUNT * 4)
    for (let i = 0; i < floorSeeds.length; i++) floorSeeds[i] = Math.random()
    const floorGeo = new THREE.BufferGeometry()
    floorGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(FLOOR_COUNT * 3), 3))
    floorGeo.setAttribute('a_seed', new THREE.BufferAttribute(floorSeeds, 4))
    floorGeo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 20)
    this.floorUniforms = {
      u_pixel: { value: 1 },
      u_tint: { value: new THREE.Color(0.72, 0.70, 0.96) }
    }
    this.floorPoints = new THREE.Points(floorGeo, new THREE.ShaderMaterial({
      vertexShader: floorVertex,
      fragmentShader: floorFragment,
      uniforms: this.floorUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    }))
    this.floorPoints.frustumCulled = false
    this.group.add(this.floorPoints)

    // 4. 多色双层渐变「丝状流光烟花秀」：LineSegments 连续丝线 + Points 星火头
    this.linePos = new Float32Array(MAX_LINE_VERTS * 3)
    this.lineCol = new Float32Array(MAX_LINE_VERTS * 3)
    const lineGeo = new THREE.BufferGeometry()
    lineGeo.setAttribute('position', new THREE.BufferAttribute(this.linePos, 3))
    lineGeo.setAttribute('color', new THREE.BufferAttribute(this.lineCol, 3))
    lineGeo.setDrawRange(0, 0)
    this.fireworkLines = new THREE.LineSegments(lineGeo, new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    }))
    this.fireworkLines.frustumCulled = false
    this.group.add(this.fireworkLines)

    this.headPos = new Float32Array(MAX_HEAD_SPARKS * 3)
    this.headCol = new Float32Array(MAX_HEAD_SPARKS * 3)
    this.headSize = new Float32Array(MAX_HEAD_SPARKS)
    const headGeo = new THREE.BufferGeometry()
    headGeo.setAttribute('position', new THREE.BufferAttribute(this.headPos, 3))
    headGeo.setAttribute('a_color', new THREE.BufferAttribute(this.headCol, 3))
    headGeo.setAttribute('a_size', new THREE.BufferAttribute(this.headSize, 1))
    headGeo.setDrawRange(0, 0)
    this.headUniforms = { u_pixel: { value: 1 } }
    this.fireworkHeads = new THREE.Points(headGeo, new THREE.ShaderMaterial({
      vertexShader: sparkVertex,
      fragmentShader: sparkFragment,
      uniforms: this.headUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    }))
    this.fireworkHeads.frustumCulled = false
    this.group.add(this.fireworkHeads)

    this.taps = Array.from({ length: 10 }, () => ({ x: 0, y: 0, z: 0, age: 6, kind: 'chrysanthemum', size: 0.8, palette: 0 }))
    this.nextTap = 0
    this.autoTimer = 0
    this.autoCycle = 0
    this._prevLineVerts = 0
    this._prevHeadCount = 0
  }

  launchFirework(x, y, z = 0, kind = 'chrysanthemum', size = 1.32, palette = null) {
    const pal = palette != null ? palette : (kind === 'willow' ? 5 : kind === 'heart' ? 4 : Math.floor(Math.random() * 5))
    Object.assign(this.taps[this.nextTap++ % this.taps.length], { x, y, z, age: 0, kind, size, palette: pal })
  }

  clearFireworks() {
    this.taps.forEach((t) => { t.age = 6 })
    this.autoTimer = 0
  }

  update({ seconds, ambientSec, storySec, storyDt, uiDt, storyFxFade = 1, visibleHalfW = 5.6, theme, wind, snow, low, reduced, pixelRatio, storyMode, opened, treeDriftOpacity = 1 }) {
    const [festive, purple, cyber] = theme
    const tint = new THREE.Color(
      0.68 * festive + 0.74 * purple + 0.54 * cyber,
      0.86 * festive + 0.70 * purple + 0.90 * cyber,
      0.98 * festive + 0.98 * purple + 1.0 * cyber
    )

    // 氛围时钟：纯白三层景深飘雪（暂停时依然轻盈飘落）
    this.snowUniforms.u_time.value = ambientSec
    this.snowUniforms.u_wind.value = wind
    this.snowUniforms.u_pixel.value = pixelRatio
    this.snowPoints.visible = snow && !reduced
    this.snowPoints.geometry.setDrawRange(0, low ? Math.floor(TOTAL_SNOW * 0.55) : TOTAL_SNOW)

    // 剧情时钟：树身与光轨自由飘洒星尘（暂停时随剧情平滑停驻）
    this.driftUniforms.u_time.value = storySec
    this.driftUniforms.u_wind.value = wind
    this.driftUniforms.u_pixel.value = pixelRatio
    this.driftUniforms.u_opacity.value = treeDriftOpacity
    this.driftUniforms.u_theme.value.set(festive, purple, cyber)
    this.driftPoints.visible = !reduced && treeDriftOpacity > 0.01
    this.driftPoints.geometry.setDrawRange(0, low ? 700 : DRIFT_DUST)

    // 树底微弱星尘点缀
    this.floorUniforms.u_pixel.value = pixelRatio
    this.floorUniforms.u_tint.value.copy(tint)
    this.floorPoints.geometry.setDrawRange(0, low ? 420 : FLOOR_COUNT)

    // 按相机在烟花平面 (z ≈ -3.5) 的真实可见半宽自适应坐标与缩放，防止竖屏手机烟花跑出屏幕
    const safeHalfW = Math.max(2.1, visibleHalfW)
    const sizeScale = clamp(safeHalfW / 4.7, 0.72, 1.0)
    const adaptX = (rawX) => {
      const sign = rawX < 0 ? -1 : 1
      const minX = Math.min(3.3, safeHalfW * 0.52)
      const maxX = Math.min(5.3, safeHalfW * 0.84)
      const ratio = clamp((Math.abs(rawX) - 3.3) / 2.0, 0, 1)
      return sign * mix(minX, maxX, ratio)
    }

    // 远景烟花层：仅在剧情播放中（storyDt > 0）或自由赏树模式下交替盛放 5 种花型
    const allowAuto = opened && !reduced && storyDt > 0 && (!storyMode || (seconds >= starTime + 0.6 && seconds < 50.5))
    if (allowAuto) {
      this.autoTimer += storyDt
      if (this.autoTimer >= 1.8) {
        this.autoTimer = 0
        const kinds = ['chrysanthemum', 'ring', 'vortex', 'heart', 'willow']
        const kind = kinds[this.autoCycle % kinds.length]
        const pal = kind === 'willow' ? 5 : kind === 'heart' ? 4 : (this.autoCycle % 5)
        const side = this.autoCycle % 2 === 0 ? -1 : 1
        this.autoCycle++
        const rawX = side * (3.3 + Math.random() * 2.0)
        const fx = adaptX(rawX)
        const fy = 2.2 + Math.random() * 1.8
        const fz = -3.3 - Math.random() * 1.2
        this.launchFirework(fx, fy, fz, kind, (kind === 'willow' ? 1.88 : 1.62) * sizeScale, pal)
      }
    }

    this.headUniforms.u_pixel.value = pixelRatio
    if (reduced) {
      this.fireworkLines.geometry.setDrawRange(0, 0)
      this.fireworkHeads.geometry.setDrawRange(0, 0)
      return
    }

    let lineVerts = 0
    let headCount = 0
    let remaining = low ? 4 : 6
    const segs = low ? 6 : 10
    const brightness = low ? 0.86 : 1.12

    const pushSeg = (x1, y1, z1, x2, y2, z2, r1, g1, b1, r2, g2, b2) => {
      if (lineVerts + 2 > MAX_LINE_VERTS) return
      const i = lineVerts * 3
      this.linePos[i] = x1; this.linePos[i + 1] = y1; this.linePos[i + 2] = z1
      this.linePos[i + 3] = x2; this.linePos[i + 4] = y2; this.linePos[i + 5] = z2
      this.lineCol[i] = r1; this.lineCol[i + 1] = g1; this.lineCol[i + 2] = b1
      this.lineCol[i + 3] = r2; this.lineCol[i + 4] = g2; this.lineCol[i + 5] = b2
      lineVerts += 2
    }

    const pushHead = (x, y, z, size, r, g, b) => {
      if (headCount >= MAX_HEAD_SPARKS) return
      const i = headCount * 3
      this.headPos[i] = x; this.headPos[i + 1] = y; this.headPos[i + 2] = z
      this.headCol[i] = r; this.headCol[i + 1] = g; this.headCol[i + 2] = b
      this.headSize[headCount] = size
      headCount++
    }

    const burst = (age, x, y, z, size, kind, palIdx, fadeMul = 1) => {
      if (remaining <= 0 || fadeMul <= 0.01) return
      const maxLife = kind === 'willow' ? 3.85 : 2.85
      if (age < -0.5 || age >= maxLife) return
      remaining--

      // 升空亮线尾焰
      if (age < 0) {
        const t1 = clamp(1 + age / 0.5, 0, 1)
        const t0 = clamp(t1 - 0.18, 0, 1)
        const y1 = y - 2.9 * (1 - t1)
        const y0 = y - 2.9 * (1 - t0)
        pushSeg(x, y1, z, x, y0, z, fadeMul, 0.92 * fadeMul, 0.72 * fadeMul, 0.25 * fadeMul, 0.18 * fadeMul, 0.08 * fadeMul)
        pushHead(x, y1, z, 9.5, fadeMul, 0.94 * fadeMul, 0.78 * fadeMul)
        return
      }

      const palette = FIREWORK_PALETTES[palIdx % FIREWORK_PALETTES.length]
      const rays = kind === 'ring' ? (low ? 56 : 112)
        : kind === 'vortex' ? (low ? 54 : 102)
        : kind === 'heart' ? (low ? 52 : 100)
        : kind === 'willow' ? (low ? 56 : 114)
        : (low ? 62 : 128)

      const drag = kind === 'willow' ? 1.05 : 1.48
      const gravity = kind === 'willow' ? 0.78 : 0.38
      const tiltA = (x * 0.65) % 1.1
      const tiltB = (y * 0.45) % 0.85

      for (let i = 0; i < rays; i++) {
        const s1 = Math.sin(i * 78.233 + x * 42 + y * 13) * 43758.5453
        const r = s1 - Math.floor(s1)
        const life = (kind === 'willow' ? 2.65 : 1.80) + 0.95 * r
        if (age >= life) continue

        let dx, dy, dz
        const isVortex = kind === 'vortex'
        if (kind === 'ring') {
          const ringIdx = i % 2
          const ang = (Math.PI * 2 * Math.floor(i / 2)) / (rays / 2)
          const rad = (ringIdx === 0 ? 1.75 : 1.08) * size
          const lx = rad * Math.cos(ang)
          const ly = rad * Math.sin(ang)
          const cA = Math.cos(tiltA), sA = Math.sin(tiltA)
          const cB = Math.cos(tiltB), sB = Math.sin(tiltB)
          dx = lx * cB
          dy = ly * cA - lx * sB * sA
          dz = ly * sA + lx * sB * cA
        } else if (isVortex) {
          // 螺旋风车 / 漩涡礼花（参考视频 00:15, 00:17）
          const arms = 6
          const armIdx = i % arms
          const posInArm = Math.floor(i / arms) / Math.ceil(rays / arms)
          const baseAng = (Math.PI * 2 * armIdx) / arms + posInArm * 1.45
          const rad = (0.45 + 1.55 * posInArm) * size
          dx = rad * Math.cos(baseAng)
          dy = rad * Math.sin(baseAng)
          dz = (r - 0.5) * 0.45
        } else if (kind === 'heart') {
          const t = (Math.PI * 2 * i) / rays
          const hx = 16 * Math.sin(t) ** 3
          const hy = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)
          const s = 0.10 * size * (0.94 + 0.14 * r)
          dx = hx * s
          dy = hy * s
          dz = (r - 0.5) * 0.35
        } else if (kind === 'willow') {
          const phi = Math.acos(1 - 2 * ((i + 0.5) / rays))
          const theta = i * 2.39996 + x
          const spd = size * (1.25 + 1.4 * Math.sqrt(r))
          dx = spd * Math.sin(phi) * Math.cos(theta)
          dy = spd * Math.cos(phi) * 0.85 + 0.42
          dz = spd * Math.sin(phi) * Math.sin(theta)
        } else {
          const phi = Math.acos(1 - 2 * ((i + 0.5) / rays))
          const theta = i * 2.39996 + x
          const spd = size * (0.95 + 1.75 * Math.sqrt(r))
          dx = spd * Math.sin(phi) * Math.cos(theta)
          dy = spd * Math.cos(phi)
          dz = spd * Math.sin(phi) * Math.sin(theta)
        }

        const [headC, tailC] = palette[i % palette.length]
        const fade = Math.min(1, (life - age) * 1.4) * (0.82 + 0.18 * Math.cos(age * 16 + i)) * mix(0.5, 1, clamp(age * 14)) * fadeMul
        const dtStep = kind === 'willow' ? 0.088 : 0.058

        let px0 = 0, py0 = 0, pz0 = 0
        for (let k = 0; k <= segs; k++) {
          const ta = Math.max(0, age - k * dtStep)
          const travel = (1 - Math.exp(-drag * ta)) / drag
          let rdx = dx, rdy = dy
          if (isVortex) {
            const spin = ta * 2.2
            const cs = Math.cos(spin), sn = Math.sin(spin)
            rdx = dx * cs - dy * sn
            rdy = dx * sn + dy * cs
          }
          const px = x + rdx * travel
          const py = y + rdy * travel - gravity * ta * ta
          const pz = z + dz * travel
          if (k === 0) {
            // 射线顶端高光星火头
            pushHead(px, py, pz, (3.4 + 2.2 * r) * Math.min(size, 1.75), headC[0] * fade * brightness, headC[1] * fade * brightness, headC[2] * fade * brightness)
          } else {
            const w0 = 1 - (k - 1) / segs
            const w1 = 1 - k / segs
            const a0 = fade * w0 * w0 * brightness
            const a1 = fade * w1 * w1 * brightness
            const m0 = (k - 1) / segs
            const m1 = k / segs
            pushSeg(
              px0, py0, pz0, px, py, pz,
              mix(headC[0], tailC[0], m0) * a0, mix(headC[1], tailC[1], m0) * a0, mix(headC[2], tailC[2], m0) * a0,
              mix(headC[0], tailC[0], m1) * a1, mix(headC[1], tailC[1], m1) * a1, mix(headC[2], tailC[2], m1) * a1
            )
          }
          px0 = px; py0 = py; pz0 = pz
          if (ta <= 0) break
        }
      }
    }

    for (const tap of this.taps) {
      tap.age += uiDt
      if (tap.age < 4.2) burst(tap.age, tap.x, tap.y, tap.z, tap.size, tap.kind, tap.palette, 1)
    }
    if (storyMode && opened && storyFxFade > 0.01) {
      for (const [at, x, y, z, size, kind, pal] of HIGHLIGHT_CUES) {
        burst(seconds - at, adaptX(x), y, z, size * sizeScale, kind, pal, storyFxFade)
      }
    }

    // 仅在存在活跃烟花顶点时按区间上传 GPU，空帧零显存带宽消耗
    if (lineVerts > 0) {
      const lp = this.fireworkLines.geometry.attributes.position
      const lc = this.fireworkLines.geometry.attributes.color
      lp.clearUpdateRanges()
      lc.clearUpdateRanges()
      lp.addUpdateRange(0, lineVerts * 3)
      lc.addUpdateRange(0, lineVerts * 3)
      lp.needsUpdate = true
      lc.needsUpdate = true
    }
    if (lineVerts !== this._prevLineVerts) {
      this.fireworkLines.geometry.setDrawRange(0, lineVerts)
      this._prevLineVerts = lineVerts
    }

    if (headCount > 0) {
      const hp = this.fireworkHeads.geometry.attributes.position
      const hc = this.fireworkHeads.geometry.attributes.a_color
      const hs = this.fireworkHeads.geometry.attributes.a_size
      hp.clearUpdateRanges()
      hc.clearUpdateRanges()
      hs.clearUpdateRanges()
      hp.addUpdateRange(0, headCount * 3)
      hc.addUpdateRange(0, headCount * 3)
      hs.addUpdateRange(0, headCount)
      hp.needsUpdate = true
      hc.needsUpdate = true
      hs.needsUpdate = true
    }
    if (headCount !== this._prevHeadCount) {
      this.fireworkHeads.geometry.setDrawRange(0, headCount)
      this._prevHeadCount = headCount
    }
  }

  dispose() {
    ;[this.snowPoints, this.driftPoints, this.floorPoints, this.fireworkLines, this.fireworkHeads].forEach((p) => {
      p.geometry.dispose()
      p.material.dispose()
    })
  }
}
