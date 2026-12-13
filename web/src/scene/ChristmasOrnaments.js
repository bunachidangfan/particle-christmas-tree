import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { ramp } from '../shared.js'
import { heightLevel } from './PineCrown.js'

const LAKE_Y = -3.14

// 约 8% 过冲弹性缓动（挂件与礼盒出场回弹手感）
function easeOutBack(t) {
  if (t <= 0) return 0
  if (t >= 1) return 1
  const c1 = 1.42
  const c3 = c1 + 1
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2)
}

// 统一规范非索引且含法线的几何体，确保 mergeGeometries 安全合并
function prepGeo(geo) {
  const g = geo.index ? geo.toNonIndexed() : geo.clone()
  if (!g.attributes.normal) g.computeVertexNormals()
  if (g.attributes.uv) g.deleteAttribute('uv')
  geo.dispose()
  return g
}

// 拐杖糖红白斜螺旋条纹贴图
function createCandyCaneTexture() {
  const w = 128
  const h = 128
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = '#fff8f5'
  ctx.fillRect(0, 0, w, h)
  ctx.strokeStyle = '#df1f33'
  ctx.lineWidth = 26
  for (let i = -h; i < w + h; i += 52) {
    ctx.beginPath()
    ctx.moveTo(i, 0)
    ctx.lineTo(i + h, h)
    ctx.stroke()
  }
  ctx.strokeStyle = '#f25866'
  ctx.lineWidth = 5
  for (let i = -h + 24; i < w + h; i += 52) {
    ctx.beginPath()
    ctx.moveTo(i, 0)
    ctx.lineTo(i + h, h)
    ctx.stroke()
  }
  const tex = new THREE.CanvasTexture(canvas)
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(3, 1)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.needsUpdate = true
  return tex
}

function createCandyCaneGeometry() {
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, -0.22, 0),
    new THREE.Vector3(0, -0.02, 0),
    new THREE.Vector3(0, 0.13, 0),
    new THREE.Vector3(0.032, 0.21, 0),
    new THREE.Vector3(0.105, 0.225, 0),
    new THREE.Vector3(0.155, 0.175, 0),
    new THREE.Vector3(0.15, 0.10, 0)
  ])
  return new THREE.TubeGeometry(curve, 24, 0.028, 9, false)
}

// 合并双铃铛 + 铃舌为单个几何体，降低 Draw Call
function createMergedDoubleBellGeometry() {
  const pts = [
    new THREE.Vector2(0.001, 0.115),
    new THREE.Vector2(0.032, 0.108),
    new THREE.Vector2(0.048, 0.075),
    new THREE.Vector2(0.058, 0.015),
    new THREE.Vector2(0.088, -0.068),
    new THREE.Vector2(0.108, -0.095),
    new THREE.Vector2(0.096, -0.102)
  ]
  const parts = []
  const bL = prepGeo(new THREE.LatheGeometry(pts, 14))
  bL.rotateZ(-0.26)
  bL.translate(-0.045, -0.04, 0.01)
  parts.push(bL)

  const cL = prepGeo(new THREE.SphereGeometry(0.024, 7, 7))
  cL.translate(-0.072, -0.125, 0.01)
  parts.push(cL)

  const bR = prepGeo(new THREE.LatheGeometry(pts, 14))
  bR.scale(0.88, 0.88, 0.88)
  bR.rotateZ(0.28)
  bR.translate(0.048, -0.055, -0.01)
  parts.push(bR)

  const cR = prepGeo(new THREE.SphereGeometry(0.022, 7, 7))
  cR.translate(0.072, -0.132, -0.01)
  parts.push(cR)

  const merged = mergeGeometries(parts, false)
  parts.forEach((p) => p.dispose())
  return merged
}

// 合并双耳蝴蝶结为单个几何体（复用于铃铛与所有礼盒）
function createMergedBowGeometry() {
  const parts = []
  const l1 = prepGeo(new THREE.TorusGeometry(0.055, 0.017, 7, 12))
  l1.scale(1.15, 0.78, 0.65)
  l1.rotateX(0.2)
  l1.rotateY(0.3)
  l1.rotateZ(0.42)
  l1.translate(-0.042, 0.018, 0)
  parts.push(l1)

  const l2 = prepGeo(new THREE.TorusGeometry(0.055, 0.017, 7, 12))
  l2.scale(1.15, 0.78, 0.65)
  l2.rotateX(0.2)
  l2.rotateY(-0.3)
  l2.rotateZ(-0.42)
  l2.translate(0.042, 0.018, 0)
  parts.push(l2)

  parts.push(prepGeo(new THREE.SphereGeometry(0.024, 7, 7)))
  const merged = mergeGeometries(parts, false)
  parts.forEach((p) => p.dispose())
  return merged
}

// 合并 16 个晶体部件为 1 个立体六角雪花几何体（原 160 Draw Call → 1 Draw Call）
function createMergedSnowflakeGeometry() {
  const parts = [prepGeo(new THREE.OctahedronGeometry(0.036, 0))]
  for (let k = 0; k < 3; k++) {
    const arm = prepGeo(new THREE.BoxGeometry(0.016, 0.24, 0.012))
    arm.rotateZ((Math.PI / 3) * k)
    parts.push(arm)
  }
  for (let k = 0; k < 6; k++) {
    const a = (Math.PI / 3) * k
    const dist = 0.072
    for (const side of [-1, 1]) {
      const twig = prepGeo(new THREE.BoxGeometry(0.012, 0.085, 0.010))
      twig.rotateZ(a + side * 0.72)
      twig.translate(Math.cos(a) * dist, Math.sin(a) * dist, 0)
      parts.push(twig)
    }
  }
  const merged = mergeGeometries(parts, false)
  parts.forEach((p) => p.dispose())
  return merged
}

// 合并礼盒盒体 + 盒盖为 1 个单位几何体（底面位于 y = 0）
function createUnitGiftBodyGeometry() {
  const body = prepGeo(new THREE.BoxGeometry(1, 1, 1))
  body.translate(0, 0.5, 0)
  const lid = prepGeo(new THREE.BoxGeometry(1.04, 0.16, 1.04))
  lid.translate(0, 0.94, 0)
  const merged = mergeGeometries([body, lid], false)
  body.dispose()
  lid.dispose()
  return merged
}

// 合并十字丝带为 1 个单位几何体
function createUnitGiftRibbonGeometry() {
  const r1 = prepGeo(new THREE.BoxGeometry(1.055, 1.03, 0.18))
  r1.translate(0, 0.51, 0)
  const r2 = prepGeo(new THREE.BoxGeometry(0.18, 1.03, 1.055))
  r2.translate(0, 0.51, 0)
  const merged = mergeGeometries([r1, r2], false)
  r1.dispose()
  r2.dispose()
  return merged
}

// 四道垂挂暖金串灯着色器（合并为 1 个 Points Draw Call）
const fairyVertex = /* glsl */ `
  attribute float aLevel;
  attribute float aPhase;
  attribute vec3 aColor;
  uniform vec3 u_theme;
  uniform float u_time;
  uniform float u_grow;
  uniform float u_vis;
  uniform float u_pixel;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float lit = smoothstep(aLevel, aLevel + 0.06, u_grow);
    float vis = lit * u_vis;
    float tw = 0.62 + 0.38 * sin(u_time * 3.4 + aPhase);
    float alternate = 0.5 + 0.5 * sin(aPhase * 3.6);
    vec3 lilac = mix(vec3(0.49, 0.11, 1.0), vec3(1.0, 0.48, 0.88), alternate);
    vec3 ice = mix(vec3(0.08, 0.64, 1.0), vec3(0.59, 1.0, 0.95), alternate);
    vColor = u_theme.x * aColor + u_theme.y * lilac + u_theme.z * ice;
    vAlpha = vis * (0.72 + 0.28 * tw);
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = clamp((10.2 + 5.2 * tw) * vis * (10.5 / max(1.5, -mvPos.z)) * u_pixel, 0.0, 18.0 * u_pixel);
  }
`

const fairyFragment = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    if (vAlpha < 0.01) discard;
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    float r2 = dot(p, p);
    if (r2 > 1.0) discard;
    float core = exp(-30.0 * r2);
    float halo = exp(-5.6 * r2);
    gl_FragColor = vec4(vColor * (2.6 * core + 0.42 * halo), vAlpha);
  }
`

function treeSurfacePos(level, angle, extraR = 0.06) {
  const r = 2.26 * (1 - level) + 0.10 + extraR
  const y = -2.68 + 5.25 * level
  return [r * Math.cos(angle), y, r * Math.sin(angle)]
}

const CANE_SPECS = [
  [0.18, 3.65], [0.35, 5.75], [0.54, 2.05]
]
const BELL_SPECS = [
  [0.20, 2.65], [0.31, 0.55], [0.50, 4.28], [0.70, 3.25]
]
const FLAKE_SPECS = [
  [0.26, 4.55], [0.39, 1.35], [0.58, 2.58], [0.73, 0.35]
]
const MINI_GIFT_SPECS = [
  [0.12, 1.65, 0], [0.15, 4.92, 1], [0.27, 2.48, 0]
]

// 两侧礼盒为树底题字留出空隙。
const BASE_GIFT_SPECS = [
  // 左侧外缘堆叠
  { x: -2.08, z: 1.15, w: 0.54, h: 0.42, d: 0.52, rotY: 0.35, col: '#c82032', rib: '#f7cf54' },
  { x: -1.96, z: 1.62, w: 0.38, h: 0.30, d: 0.38, rotY: -0.22, col: '#1c6b48', rib: '#f5d262' },
  { x: -2.06, z: 1.12, yOff: 0.42, w: 0.32, h: 0.26, d: 0.32, rotY: 0.85, col: '#f2e8dc', rib: '#d62638' },

  // 右侧外缘堆叠
  { x: 2.08, z: 1.18, w: 0.56, h: 0.44, d: 0.50, rotY: -0.32, col: '#1c6b48', rib: '#f7cf54' },
  { x: 1.96, z: 1.64, w: 0.38, h: 0.30, d: 0.38, rotY: 0.28, col: '#c82032', rib: '#fff3d6' },
  { x: 2.06, z: 1.16, yOff: 0.44, w: 0.34, h: 0.26, d: 0.34, rotY: -0.78, col: '#c82032', rib: '#f7cf54' },
  { x: -0.85, z: -1.86, w: 0.56, h: 0.44, d: 0.52, rotY: 0.52, col: '#b81f30', rib: '#f7cf54' },
  { x: 0.92, z: -1.88, w: 0.52, h: 0.40, d: 0.50, rotY: -0.45, col: '#e8dfd4', rib: '#cf2436' }
]

export class ChristmasOrnaments {
  constructor() {
    this.treeGroup = new THREE.Group()
    this.baseGiftsGroup = new THREE.Group()
    this._disposables = []
    this._dummy = new THREE.Object3D()
    this._subDummy = new THREE.Object3D()

    this.candyTex = createCandyCaneTexture()
    this._disposables.push(this.candyTex)

    // 共享几何体
    const caneGeo = this._track(createCandyCaneGeometry())
    const bellGeo = this._track(createMergedDoubleBellGeometry())
    const bowGeo = this._track(createMergedBowGeometry())
    const flakeGeo = this._track(createMergedSnowflakeGeometry())
    const giftBodyGeo = this._track(createUnitGiftBodyGeometry())
    const giftRibGeo = this._track(createUnitGiftRibbonGeometry())

    // 1. 拐杖糖 InstancedMesh（1 Draw Call）
    const caneMat = this._track(new THREE.MeshStandardMaterial({
      map: this.candyTex,
      roughness: 0.24,
      metalness: 0.08,
      emissive: '#421218',
      emissiveIntensity: 0.28
    }))
    this.caneIM = new THREE.InstancedMesh(caneGeo, caneMat, CANE_SPECS.length)
    this.caneIM.frustumCulled = false
    this.caneMeta = CANE_SPECS.map(([level, angle], idx) => ({
      pos: treeSurfacePos(level, angle, 0.08),
      rotY: -angle + Math.PI * 0.5,
      baseRotZ: (idx % 2 === 0 ? 1 : -1) * 0.22,
      phase: idx * 1.15
    }))
    this.treeGroup.add(this.caneIM)

    // 2. 金色双铃铛 InstancedMesh（1 Draw Call）
    const goldMat = this._track(new THREE.MeshStandardMaterial({
      color: '#ffd666',
      roughness: 0.20,
      metalness: 0.85,
      emissive: '#b87614',
      emissiveIntensity: 0.34
    }))
    this.bellIM = new THREE.InstancedMesh(bellGeo, goldMat, BELL_SPECS.length)
    this.bellIM.frustumCulled = false
    this.bellMeta = BELL_SPECS.map(([level, angle], idx) => ({
      pos: treeSurfacePos(level, angle, 0.09),
      rotY: -angle + Math.PI * 0.5,
      phase: idx * 1.45 + 0.5
    }))
    this.treeGroup.add(this.bellIM)

    // 3. 树身蝴蝶结 InstancedMesh（合批铃铛红蝴蝶结 + 迷你礼盒蝴蝶结，1 Draw Call）
    const bowMat = this._track(new THREE.MeshStandardMaterial({
      color: '#ffffff',
      roughness: 0.30,
      metalness: 0.35,
      emissive: '#381018',
      emissiveIntensity: 0.25
    }))
    this.treeBowIM = new THREE.InstancedMesh(bowGeo, bowMat, BELL_SPECS.length + MINI_GIFT_SPECS.length)
    this.treeBowIM.frustumCulled = false
    const tmpCol = new THREE.Color()
    const miniPalettes = [
      ['#d62234', '#f8d25a'],
      ['#1b784d', '#f8d25a'],
      ['#e5a42c', '#d62234']
    ]
    for (let i = 0; i < BELL_SPECS.length; i++) {
      this.treeBowIM.setColorAt(i, tmpCol.set('#e01f32'))
    }
    MINI_GIFT_SPECS.forEach(([, , pIdx], i) => {
      this.treeBowIM.setColorAt(BELL_SPECS.length + i, tmpCol.set(miniPalettes[pIdx][1]))
    })
    if (this.treeBowIM.instanceColor) this.treeBowIM.instanceColor.needsUpdate = true
    this.treeGroup.add(this.treeBowIM)

    // 4. 立体六角雪花 InstancedMesh（1 Draw Call）
    const flakeMat = this._track(new THREE.MeshStandardMaterial({
      color: '#e6f6ff',
      roughness: 0.14,
      metalness: 0.35,
      emissive: '#8ad8ff',
      emissiveIntensity: 0.85
    }))
    this.flakeIM = new THREE.InstancedMesh(flakeGeo, flakeMat, FLAKE_SPECS.length)
    this.flakeIM.frustumCulled = false
    this.flakeMeta = FLAKE_SPECS.map(([level, angle], idx) => ({
      pos: treeSurfacePos(level, angle, 0.10),
      baseRotY: -angle + Math.PI * 0.5,
      phase: idx * 0.9
    }))
    this.treeGroup.add(this.flakeIM)

    // 5. 树身迷你礼盒合批 InstancedMesh（盒体 1 + 丝带 1 = 2 Draw Call）
    const giftBoxMat = this._track(new THREE.MeshStandardMaterial({
      color: '#ffffff',
      roughness: 0.36,
      metalness: 0.14,
      emissive: '#1e1620',
      emissiveIntensity: 0.22
    }))
    const giftRibMat = this._track(new THREE.MeshStandardMaterial({
      color: '#ffffff',
      roughness: 0.25,
      metalness: 0.55,
      emissive: '#281e12',
      emissiveIntensity: 0.24
    }))
    this.miniBodyIM = new THREE.InstancedMesh(giftBodyGeo, giftBoxMat, MINI_GIFT_SPECS.length)
    this.miniRibIM = new THREE.InstancedMesh(giftRibGeo, giftRibMat, MINI_GIFT_SPECS.length)
    this.miniBodyIM.frustumCulled = false
    this.miniRibIM.frustumCulled = false
    this.miniMeta = MINI_GIFT_SPECS.map(([level, angle, pIdx], idx) => {
      this.miniBodyIM.setColorAt(idx, tmpCol.set(miniPalettes[pIdx][0]))
      this.miniRibIM.setColorAt(idx, tmpCol.set(miniPalettes[pIdx][1]))
      return {
        pos: treeSurfacePos(level, angle, 0.08),
        rotY: -angle + 0.4,
        baseRotZ: (idx % 2 === 0 ? 1 : -1) * 0.12,
        phase: idx * 1.3
      }
    })
    if (this.miniBodyIM.instanceColor) this.miniBodyIM.instanceColor.needsUpdate = true
    if (this.miniRibIM.instanceColor) this.miniRibIM.instanceColor.needsUpdate = true
    this.treeGroup.add(this.miniBodyIM, this.miniRibIM)

    // 6. 四道暖金串灯珠合并为 1 个 Points Draw Call
    this._buildFairyLights()

    // 7. 树底 8 个环绕 3D 圣诞礼盒堆合批（盒体 1 + 丝带 1 + 蝴蝶结 1 = 3 Draw Call）
    const nBase = BASE_GIFT_SPECS.length // 左右各三件，后方两件
    this.baseBodyIM = new THREE.InstancedMesh(giftBodyGeo, giftBoxMat, nBase)
    this.baseRibIM = new THREE.InstancedMesh(giftRibGeo, giftRibMat, nBase)
    this.baseBowIM = new THREE.InstancedMesh(bowGeo, bowMat, nBase)
    this.baseBodyIM.frustumCulled = false
    this.baseRibIM.frustumCulled = false
    this.baseBowIM.frustumCulled = false
    BASE_GIFT_SPECS.forEach((spec, idx) => {
      this.baseBodyIM.setColorAt(idx, tmpCol.set(spec.col))
      this.baseRibIM.setColorAt(idx, tmpCol.set(spec.rib))
      this.baseBowIM.setColorAt(idx, tmpCol.set(spec.rib))
    })
    if (this.baseBodyIM.instanceColor) this.baseBodyIM.instanceColor.needsUpdate = true
    if (this.baseRibIM.instanceColor) this.baseRibIM.instanceColor.needsUpdate = true
    if (this.baseBowIM.instanceColor) this.baseBowIM.instanceColor.needsUpdate = true
    this.baseGiftsGroup.add(this.baseBodyIM, this.baseRibIM, this.baseBowIM)
  }

  _track(item) {
    this._disposables.push(item)
    return item
  }

  _buildFairyLights() {
    const positions = [], levels = [], phases = [], colors = [], links = []
    const palette = ['#ffac42', '#ffcb65', '#ff8e2e', '#ffc472'].map(c => new THREE.Color(c))
    for (const [height, count, arcs] of [[0.115, 76, 6], [0.335, 57, 5], [0.55, 40, 4], [0.765, 24, 3]]) {
      const first = levels.length
      for (let i = 0; i < count; i++) {
        const angle = 2 * Math.PI * i / count + height * 5
        const sag = Math.abs(Math.sin(arcs * angle / 2))
        const level = height + 0.026 * Math.sin(angle + height * 7) - 0.049 * sag
        const pos = treeSurfacePos(level, angle, 0.12)
        positions.push(...pos)
        levels.push(heightLevel(pos[1]))
        phases.push(i * 2.17)
        colors.push(...palette[i % palette.length].toArray())
        links.push(first + i, first + (i + 1) % count)
      }
    }

    const geo = this._track(new THREE.BufferGeometry())
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
    geo.setAttribute('aLevel', new THREE.Float32BufferAttribute(levels, 1))
    geo.setAttribute('aPhase', new THREE.Float32BufferAttribute(phases, 1))
    geo.setAttribute('aColor', new THREE.Float32BufferAttribute(colors, 3))

    this.fairyUniforms = {
      u_theme: { value: new THREE.Vector3() },
      u_time: { value: 0 },
      u_grow: { value: 0 },
      u_vis: { value: 0 },
      u_pixel: { value: 1 }
    }
    const mat = this._track(new THREE.ShaderMaterial({
      vertexShader: fairyVertex,
      fragmentShader: fairyFragment,
      uniforms: this.fairyUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    }))
    this.fairyPoints = new THREE.Points(geo, mat)
    this.fairyPoints.frustumCulled = false
    const wireGeo = this._track(new THREE.BufferGeometry())
    for (const name of Object.keys(geo.attributes)) wireGeo.setAttribute(name, geo.attributes[name])
    wireGeo.setIndex(links)
    const wireMat = this._track(new THREE.ShaderMaterial({
      uniforms: this.fairyUniforms,
      vertexShader: fairyVertex,
      fragmentShader: `
        varying float vAlpha;
        varying vec3 vColor;
        void main() { gl_FragColor = vec4(vColor, 0.35 * vAlpha); }`,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    }))
    this.treeGroup.add(new THREE.LineSegments(wireGeo, wireMat), this.fairyPoints)
  }

  update({ storySec, theme, grow, opened, treeWeight, visibility, pixelRatio = 1 }) {
    const masterVis = opened ? treeWeight * visibility : 0
    const d = this._dummy

    // 1. 树身挂件全部使用剧情时钟 storySec，暂停时平滑减速静止；出场使用 easeOutBack 弹性回弹
    this.treeGroup.visible = masterVis > 0.015 && grow > 0.01
    if (this.treeGroup.visible) {
      // 拐杖糖
      for (let i = 0; i < this.caneMeta.length; i++) {
        const m = this.caneMeta[i]
        const level = heightLevel(m.pos[1])
        const lit = ramp(grow, level, level + 0.07)
        const s = easeOutBack(lit) * masterVis * 0.76
        if (s < 0.01) {
          d.scale.setScalar(0)
        } else {
          d.position.set(m.pos[0], m.pos[1], m.pos[2])
          d.rotation.set(0, m.rotY, m.baseRotZ + Math.sin(storySec * 1.85 + m.phase) * 0.08)
          d.scale.setScalar(s)
        }
        d.updateMatrix()
        this.caneIM.setMatrixAt(i, d.matrix)
      }
      this.caneIM.instanceMatrix.needsUpdate = true

      // 金色双铃铛 + 顶部红蝴蝶结
      for (let i = 0; i < this.bellMeta.length; i++) {
        const m = this.bellMeta[i]
        const level = heightLevel(m.pos[1])
        const lit = ramp(grow, level, level + 0.07)
        const s = easeOutBack(lit) * masterVis * 0.76
        const sway = Math.sin(storySec * 1.85 + m.phase) * 0.08
        if (s < 0.01) {
          d.scale.setScalar(0)
          d.updateMatrix()
          this.bellIM.setMatrixAt(i, d.matrix)
          this.treeBowIM.setMatrixAt(i, d.matrix)
        } else {
          d.position.set(m.pos[0], m.pos[1], m.pos[2])
          d.rotation.set(0, m.rotY, sway)
          d.scale.setScalar(s)
          d.updateMatrix()
          this.bellIM.setMatrixAt(i, d.matrix)

          // 蝴蝶结位于铃铛顶部 (0, 0.07, 0.025) 随铃铛同步摇摆
          this._subDummy.position.set(0, 0.07, 0.025)
          this._subDummy.rotation.set(0, 0, 0)
          this._subDummy.scale.setScalar(1.05)
          this._subDummy.updateMatrix()
          this._subDummy.matrix.premultiply(d.matrix)
          this.treeBowIM.setMatrixAt(i, this._subDummy.matrix)
        }
      }
      this.bellIM.instanceMatrix.needsUpdate = true

      // 立体六角雪花
      for (let i = 0; i < this.flakeMeta.length; i++) {
        const m = this.flakeMeta[i]
        const level = heightLevel(m.pos[1])
        const lit = ramp(grow, level, level + 0.07)
        const s = easeOutBack(lit) * masterVis * 0.76
        if (s < 0.01) {
          d.scale.setScalar(0)
        } else {
          d.position.set(m.pos[0], m.pos[1], m.pos[2])
          d.rotation.set(0, m.baseRotY + storySec * 0.75 + m.phase, 0)
          d.scale.setScalar(s)
        }
        d.updateMatrix()
        this.flakeIM.setMatrixAt(i, d.matrix)
      }
      this.flakeIM.instanceMatrix.needsUpdate = true

      // 树身迷你礼盒 + 丝带 + 蝴蝶结
      for (let i = 0; i < this.miniMeta.length; i++) {
        const m = this.miniMeta[i]
        const level = heightLevel(m.pos[1])
        const lit = ramp(grow, level, level + 0.07)
        const s = easeOutBack(lit) * masterVis * 0.76
        const sway = m.baseRotZ + Math.sin(storySec * 1.85 + m.phase) * 0.08
        if (s < 0.01) {
          d.scale.setScalar(0)
          d.updateMatrix()
          this.miniBodyIM.setMatrixAt(i, d.matrix)
          this.miniRibIM.setMatrixAt(i, d.matrix)
          this.treeBowIM.setMatrixAt(BELL_SPECS.length + i, d.matrix)
        } else {
          d.position.set(m.pos[0], m.pos[1] - 0.075 * s, m.pos[2])
          d.rotation.set(0, m.rotY, sway)
          d.scale.set(0.16 * s, 0.15 * s, 0.16 * s)
          d.updateMatrix()
          this.miniBodyIM.setMatrixAt(i, d.matrix)
          this.miniRibIM.setMatrixAt(i, d.matrix)

          // 迷你礼盒顶部蝴蝶结
          d.position.set(m.pos[0], m.pos[1] + 0.085 * s, m.pos[2])
          d.rotation.set(0, m.rotY, sway)
          d.scale.setScalar(0.65 * s)
          d.updateMatrix()
          this.treeBowIM.setMatrixAt(BELL_SPECS.length + i, d.matrix)
        }
      }
      this.miniBodyIM.instanceMatrix.needsUpdate = true
      this.miniRibIM.instanceMatrix.needsUpdate = true
      this.treeBowIM.instanceMatrix.needsUpdate = true

      // 暖金串灯珠
      this.fairyUniforms.u_theme.value.fromArray(theme)
      this.fairyUniforms.u_time.value = storySec
      this.fairyUniforms.u_grow.value = grow
      this.fairyUniforms.u_vis.value = masterVis
      this.fairyUniforms.u_pixel.value = pixelRatio
    }

    // 2. 树底 8 个礼盒堆：弹性回弹浮现
    this.baseGiftsGroup.visible = masterVis > 0.015 && grow > 0.04
    if (this.baseGiftsGroup.visible) {
      for (let i = 0; i < BASE_GIFT_SPECS.length; i++) {
        const spec = BASE_GIFT_SPECS[i]
        const raw = ramp(grow, 0.06 + i * 0.032, 0.24 + i * 0.032)
        const s = easeOutBack(raw) * masterVis
        if (s < 0.01) {
          d.scale.setScalar(0)
          d.updateMatrix()
          this.baseBodyIM.setMatrixAt(i, d.matrix)
          this.baseRibIM.setMatrixAt(i, d.matrix)
          this.baseBowIM.setMatrixAt(i, d.matrix)
        } else {
          const baseY = LAKE_Y + (spec.yOff || 0)
          d.position.set(spec.x, baseY, spec.z)
          d.rotation.set(0, spec.rotY, 0)
          d.scale.set(spec.w * s, spec.h * s, spec.d * s)
          d.updateMatrix()
          this.baseBodyIM.setMatrixAt(i, d.matrix)
          this.baseRibIM.setMatrixAt(i, d.matrix)

          d.position.set(spec.x, baseY + (spec.h + 0.035) * s, spec.z)
          d.rotation.set(0, spec.rotY, 0)
          d.scale.setScalar(Math.min(spec.w, spec.d) * 2.15 * s)
          d.updateMatrix()
          this.baseBowIM.setMatrixAt(i, d.matrix)
        }
      }
      this.baseBodyIM.instanceMatrix.needsUpdate = true
      this.baseRibIM.instanceMatrix.needsUpdate = true
      this.baseBowIM.instanceMatrix.needsUpdate = true
    }
  }

  dispose() {
    for (const d of this._disposables) {
      if (d && typeof d.dispose === 'function') d.dispose()
    }
  }
}
