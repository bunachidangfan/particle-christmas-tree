import * as THREE from 'three'
import { heightLevel, ribbonPoint } from './PineCrown.js'
import { ChristmasOrnaments } from './ChristmasOrnaments.js'
import { clamp, ramp, starTime } from '../shared.js'

// TubeGeometry 默认按弧长采样。改为按高度采样，使 UV、星星和倒影共用同一进度。
class RibbonPath extends THREE.Curve {
  constructor(reflected = false) {
    super()
    this.reflected = reflected
  }

  getPoint(t, target = new THREE.Vector3()) {
    const [x, y, z] = ribbonPoint(t)
    return target.set(x, this.reflected ? -3.14 - (y + 3.14) * 0.62 : y, z)
  }

  getPointAt(t, target) { return this.getPoint(t, target) }
  getTangentAt(t, target) { return this.getTangent(t, target) }
}

// 程序化构建 3D 立体五角水晶树顶星
function createCrystalStarGeometry(outerR = 0.46, innerR = 0.18, depth = 0.15, points = 5) {
  const positions = []
  const tipFront = [0, 0, depth]
  const tipBack = [0, 0, -depth]
  const ring = []
  const count = points * 2
  for (let i = 0; i < count; i++) {
    const angle = Math.PI / 2 + (Math.PI * 2 * i) / count
    const r = i % 2 === 0 ? outerR : innerR
    ring.push([r * Math.cos(angle), r * Math.sin(angle), 0])
  }
  for (let i = 0; i < count; i++) {
    const a = ring[i]
    const b = ring[(i + 1) % count]
    positions.push(...tipFront, ...a, ...b)
    positions.push(...tipBack, ...b, ...a)
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geo.computeVertexNormals()
  return geo
}

// 十字星芒耀斑贴图（对标参考视频树顶清晰十字星芒）
function createStarFlareTexture() {
  const size = 256
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')
  const c = size / 2

  const g = ctx.createRadialGradient(c, c, 0, c, c, c)
  g.addColorStop(0, 'rgba(255,255,255,0.95)')
  g.addColorStop(0.18, 'rgba(235,244,255,0.55)')
  g.addColorStop(0.5, 'rgba(180,210,255,0.12)')
  g.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, size, size)

  // 锐利十字耀斑射线
  const drawRay = (angle, len, thick) => {
    ctx.save()
    ctx.translate(c, c)
    ctx.rotate(angle)
    const rg = ctx.createLinearGradient(-len, 0, len, 0)
    rg.addColorStop(0, 'rgba(255,255,255,0)')
    rg.addColorStop(0.5, 'rgba(255,255,255,0.92)')
    rg.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = rg
    ctx.fillRect(-len, -thick / 2, len * 2, thick)
    ctx.restore()
  }
  drawRay(0, c * 0.96, 3.2)
  drawRay(Math.PI / 2, c * 0.96, 3.2)
  drawRay(Math.PI / 4, c * 0.56, 1.8)
  drawRay(-Math.PI / 4, c * 0.56, 1.8)

  const tex = new THREE.CanvasTexture(canvas)
  tex.needsUpdate = true
  return tex
}

// 第 5 层：树底 Merry Christmas 衬线体手写渐显文字纹理
function createMerryTextTexture() {
  const w = 1024
  const h = 192
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')
  ctx.clearRect(0, 0, w, h)
  ctx.font = 'italic 600 96px Georgia, "Times New Roman", "Songti SC", serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.shadowColor = 'rgba(200, 225, 255, 0.72)'
  ctx.shadowBlur = 5
  ctx.fillStyle = '#ffffff'
  ctx.fillText('Merry Christmas', w / 2, h / 2 + 4)
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.needsUpdate = true
  return tex
}

const starVertex = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewDir;
  void main() {
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`

const starFragment = /* glsl */ `
  uniform vec3 u_coreColor;
  uniform vec3 u_rimColor;
  uniform float u_opacity;
  uniform float u_flash;
  varying vec3 vNormal;
  varying vec3 vViewDir;
  void main() {
    float ndv = abs(dot(normalize(vNormal), normalize(vViewDir)));
    float fresnel = pow(1.0 - ndv, 2.0);
    float facet = 0.82 + 0.52 * dot(normalize(vNormal), normalize(vec3(-0.6, 0.8, 0.1)));
    vec3 col = mix(u_coreColor * facet, u_rimColor * 1.4, fresnel);
    gl_FragColor = vec4(col * (1.0 + u_flash * 0.6), u_opacity);
  }
`

const ribbonVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const ribbonFragment = /* glsl */ `
  uniform vec3 u_colorA;
  uniform vec3 u_colorB;
  uniform float u_time;
  uniform float u_lighting;
  uniform float u_opacity;
  varying vec2 vUv;
  void main() {
    float lit = 1.0 - smoothstep(u_lighting - 0.012, u_lighting, vUv.x);
    float pulse = 0.72 + 0.28 * sin(vUv.x * 32.0 - u_time * 4.5);
    float delta = (vUv.x - u_lighting) * 72.0;
    float head = exp(-delta * delta) * lit * (1.0 - smoothstep(0.94, 1.0, u_lighting));
    float edgeFade = smoothstep(0.0, 0.025, vUv.x) * (1.0 - smoothstep(0.96, 1.0, vUv.x));
    vec3 col = mix(u_colorA, u_colorB, vUv.x * 0.55 + pulse * 0.45) * (0.68 + 0.32 * pulse) + vec3(1.0) * head * 1.4;
    float alpha = (lit * 0.62 * edgeFade + head * 0.92) * u_opacity;
    #ifdef REFLECTION
      alpha *= 1.0 - smoothstep(0.01, 0.24, vUv.x);
    #endif
    if (alpha < 0.005) discard;
    gl_FragColor = vec4(col, alpha);
  }
`

// 树底 Merry Christmas 从左向右手写渐显着色器
const merryVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const merryFragment = /* glsl */ `
  uniform sampler2D u_map;
  uniform vec3 u_ink;
  uniform float u_reveal;
  uniform float u_opacity;
  varying vec2 vUv;
  void main() {
    vec4 tex = texture2D(u_map, vUv);
    float mask = 1.0 - smoothstep(u_reveal - 0.08, u_reveal + 0.02, vUv.x);
    float alpha = tex.a * mask * u_opacity;
    if (alpha < 0.005) discard;
    gl_FragColor = vec4(tex.rgb * u_ink, alpha);
  }
`

// 20 颗精致低密度红/金/冰蓝小彩球挂饰（打破纯银白单调感，画龙点睛）
const BAUBLE_SPECS = [
  [0.075, 0.4, 0], [0.12, 2.2, 1], [0.14, 4.1, 0], [0.09, 5.4, 2],
  [0.21, 1.1, 0], [0.26, 3.0, 0], [0.29, 5.2, 2], [0.22, 3.9, 1],
  [0.32, 0.3, 2], [0.39, 2.4, 0], [0.43, 4.4, 0],
  [0.49, 1.4, 0], [0.54, 3.5, 1], [0.58, 5.5, 2],
  [0.63, 0.7, 1], [0.68, 2.7, 0], [0.72, 4.8, 0],
  [0.78, 1.7, 0], [0.82, 3.9, 1], [0.87, 5.8, 0]
]
const BAUBLE_COLORS = [
  new THREE.Color('#e62e3d'), // 暖圣诞红
  new THREE.Color('#f7c948'), // 鎏金暖黄
  new THREE.Color('#38a8ff')  // 冰晶亮蓝
]

export class CrystalStarAndRibbon {
  constructor() {
    this.group = new THREE.Group()
    this.flareTex = createStarFlareTexture()
    this.merryTex = createMerryTextTexture()

    // 1. 立体五角水晶领航星 / 树顶星
    this.starGroup = new THREE.Group()
    this.starUniforms = {
      u_coreColor: { value: new THREE.Color('#f8fbff') },
      u_rimColor: { value: new THREE.Color('#b8d6ff') },
      u_opacity: { value: 1 },
      u_flash: { value: 0 }
    }
    const starGeo = createCrystalStarGeometry(0.45, 0.17, 0.14, 5)
    const starMat = new THREE.ShaderMaterial({
      vertexShader: starVertex,
      fragmentShader: starFragment,
      uniforms: this.starUniforms,
      transparent: true,
      depthWrite: false,
      side: THREE.FrontSide
    })
    this.starMesh = new THREE.Mesh(starGeo, starMat)
    this.starGroup.add(this.starMesh)

    const flareMat = new THREE.SpriteMaterial({
      map: this.flareTex,
      color: new THREE.Color('#eef6ff'),
      transparent: true,
      opacity: 0.75,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    })
    this.flareSprite = new THREE.Sprite(flareMat)
    this.flareSprite.scale.set(2.3, 2.3, 1)
    this.starGroup.add(this.flareSprite)
    this.group.add(this.starGroup)

    // 2. 极细冷白主螺旋光轨 + 冰湖镜像倒影光轨
    this.ribbonGroup = new THREE.Group()
    this.ribbonUniforms = {
      u_colorA: { value: new THREE.Color('#dceeff') },
      u_colorB: { value: new THREE.Color('#ffffff') },
      u_time: { value: 0 },
      u_lighting: { value: 1 },
      u_opacity: { value: 1 }
    }
    const ribbonMat = new THREE.ShaderMaterial({
      vertexShader: ribbonVertex,
      fragmentShader: ribbonFragment,
      uniforms: this.ribbonUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide
    })
    const reflRibbonUniforms = {
      ...this.ribbonUniforms,
      u_opacity: { value: 0.24 }
    }
    this.reflRibbonUniforms = reflRibbonUniforms
    const reflRibbonMat = new THREE.ShaderMaterial({
      defines: { REFLECTION: 1 },
      vertexShader: ribbonVertex,
      fragmentShader: ribbonFragment,
      uniforms: reflRibbonUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide
    })

    this.mainRibbon = new THREE.Mesh(new THREE.TubeGeometry(new RibbonPath(), 320, 0.008, 5), ribbonMat)
    this.reflRibbon = new THREE.Mesh(new THREE.TubeGeometry(new RibbonPath(true), 320, 0.008, 4), reflRibbonMat)
    this.ribbonGroup.add(this.mainRibbon, this.reflRibbon)

    // 3. 20 颗精致红/金/蓝立体彩球 + 鎏金挂帽合批为 2 个 InstancedMesh（原 40 Draw Call → 2 Draw Call）
    this.baubleGeo = new THREE.SphereGeometry(0.109, 12, 10)
    this.baubleMat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      roughness: 0.22,
      metalness: 0.28,
      emissive: '#3a2a38',
      emissiveIntensity: 0.26
    })
    this.baubleCapGeo = new THREE.CylinderGeometry(0.022, 0.026, 0.032, 8)
    this.baubleCapMat = new THREE.MeshStandardMaterial({
      color: '#f5d26a',
      roughness: 0.25,
      metalness: 0.85
    })
    this.baubleIM = new THREE.InstancedMesh(this.baubleGeo, this.baubleMat, BAUBLE_SPECS.length)
    this.baubleCapIM = new THREE.InstancedMesh(this.baubleCapGeo, this.baubleCapMat, BAUBLE_SPECS.length)
    this.baubleIM.frustumCulled = false
    this.baubleCapIM.frustumCulled = false
    this._baubleDummy = new THREE.Object3D()
    this.baubles = BAUBLE_SPECS.map(([level, angle, colorIdx], idx) => {
      const r = 2.32 * (1 - level) + 0.11
      const pos = [r * Math.cos(angle), -2.68 + 5.25 * level, r * Math.sin(angle)]
      this.baubleIM.setColorAt(idx, BAUBLE_COLORS[colorIdx])
      return { pos, level: heightLevel(pos[1]), scale: 1.13 - level * 0.48 }
    })
    if (this.baubleIM.instanceColor) this.baubleIM.instanceColor.needsUpdate = true
    this.ribbonGroup.add(this.baubleIM, this.baubleCapIM)

    // 3.5 全套北欧 3D 圣诞挂件（InstancedMesh 合批）与树底礼盒堆
    this.ornaments = new ChristmasOrnaments()
    this.ribbonGroup.add(this.ornaments.treeGroup)
    this.group.add(this.ornaments.baseGiftsGroup)

    this.group.add(this.ribbonGroup)

    // 4. 第 5 层：树底 Merry Christmas 衬线体手写渐显文字
    this.merryUniforms = {
      u_map: { value: this.merryTex },
      u_ink: { value: new THREE.Color() },
      u_reveal: { value: 0 },
      u_opacity: { value: 0 }
    }
    this.merryMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(3.02, 0.56),
      new THREE.ShaderMaterial({
        vertexShader: merryVertex,
        fragmentShader: merryFragment,
        uniforms: this.merryUniforms,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      })
    )
    this.group.add(this.merryMesh)
  }

  update({ storySec, ambientSec, seconds, spinAngle, theme, grow, opened, flash, treeWeight, visibility, bass, bloom, storyMode, camera, reduced, pixelRatio = 1 }) {
    const [festive, purple, cyber] = theme
    const core = this.starUniforms.u_coreColor.value
    const rim = this.starUniforms.u_rimColor.value
    core.setRGB(1.65 * festive + 1.04 * purple + 0.29 * cyber, 0.55 * festive + 0.34 * purple + 1.15 * cyber, 0.035 * festive + 1.8 * purple + 1.6 * cyber)
    rim.setRGB(1.45 * festive + 1.15 * purple + 0.58 * cyber, 1.05 - 0.38 * purple, 0.35 * festive + 1.65 * purple + 1.45 * cyber)
    this.merryUniforms.u_ink.value.setRGB(1 - 0.48 * cyber, 0.81 - 0.17 * purple + 0.16 * cyber, 0.44 + 0.7 * (purple + cyber))
    this.starUniforms.u_flash.value = flash

    const [x, y, z] = ribbonPoint(grow)
    this.starGroup.position.set(x, y, z).applyAxisAngle(THREE.Object3D.DEFAULT_UP, spinAngle)
    const starVis = treeWeight * visibility
    const idlePulse = opened || reduced ? 1 : (0.82 + 0.16 * Math.sin(ambientSec * 2.5))
    this.starUniforms.u_opacity.value = starVis * idlePulse
    // 星面始终朝向观众，抵达后只做一次随剧情时钟衰减的回弹。
    this.starGroup.quaternion.copy(camera.quaternion)
    const arrival = Math.max(0, seconds - starTime)
    const settle = storyMode && !reduced ? Math.sin(arrival * 14) * Math.exp(-arrival * 6) : 0
    const landing = ramp(grow, 0.88, 1)
    this.starMesh.rotation.y = 0.32 * Math.sin(grow * 4 * Math.PI) + settle * 0.18
    this.starMesh.rotation.z = -0.12 * Math.sin(grow * 2 * Math.PI)
    const sScale = (0.48 + 0.27 * landing) * (1 + 0.04 * bass + 0.12 * settle)
    this.starMesh.scale.setScalar(sScale)

    this.flareSprite.material.color.copy(rim)
    this.flareSprite.material.opacity = starVis * idlePulse * (0.26 + 0.33 * flash + 0.08 * bass) * Math.min(1.15, bloom * 0.55 + 0.4)
    const hScale = (1.34 + 0.62 * flash + 0.16 * bass) * (0.85 + 0.16 * bloom)
    this.flareSprite.scale.set(hScale, hScale, 1)
    this.starGroup.visible = starVis > 0.01

    // 极细冷白主螺旋光轨与冰湖倒影同步生长（使用剧情时钟 storySec，暂停时静止）
    this.ribbonGroup.rotation.y = spinAngle
    this.ribbonUniforms.u_time.value = storySec
    this.ribbonUniforms.u_lighting.value = opened ? grow : 0
    this.ribbonUniforms.u_opacity.value = starVis * (0.78 - 0.74 * landing)
    this.ribbonUniforms.u_colorA.value.setRGB(
      1.0 * festive + 0.74 * purple + 0.24 * cyber,
      0.67 * festive + 0.32 * purple + 0.96 * cyber,
      0.66 * festive + 1.0 * purple + 1.0 * cyber
    )
    this.ribbonUniforms.u_colorB.value.setRGB(1.0, 0.99, 1.0)

    this.reflRibbonUniforms.u_opacity.value = starVis * (0.12 - 0.10 * landing)

    // 20 颗彩球 + 鎏金挂帽随领航星自底向上弹性出场（InstancedMesh 合批）
    const d = this._baubleDummy
    const masterVis = opened ? treeWeight * visibility : 0
    for (let i = 0; i < this.baubles.length; i++) {
      const b = this.baubles[i]
      const lit = opened ? ramp(grow, b.level, b.level + 0.065) : 0
      const c1 = 1.42
      const ease = lit <= 0 ? 0 : lit >= 1 ? 1 : (1 + (c1 + 1) * Math.pow(lit - 1, 3) + c1 * Math.pow(lit - 1, 2))
      const s = ease * masterVis * b.scale
      if (s < 0.015) {
        d.scale.setScalar(0)
        d.updateMatrix()
        this.baubleIM.setMatrixAt(i, d.matrix)
        this.baubleCapIM.setMatrixAt(i, d.matrix)
      } else {
        d.position.set(b.pos[0], b.pos[1], b.pos[2])
        d.rotation.set(0, 0, 0)
        d.scale.setScalar(s)
        d.updateMatrix()
        this.baubleIM.setMatrixAt(i, d.matrix)

        d.position.set(b.pos[0], b.pos[1] + 0.112 * s, b.pos[2])
        d.updateMatrix()
        this.baubleCapIM.setMatrixAt(i, d.matrix)
      }
    }
    this.baubleIM.instanceMatrix.needsUpdate = true
    this.baubleCapIM.instanceMatrix.needsUpdate = true

    // 更新树身全套 3D 圣诞挂件与树底环绕礼盒堆
    this.ornaments.update({ storySec, theme, grow, opened, treeWeight, visibility, pixelRatio })

    this.ribbonGroup.visible = opened && treeWeight * visibility > 0.01 && grow > 0.002

    // 第 5 层：树底 Merry Christmas 衬线体手写渐显文字（00:04–00:05 逐字浮现）
    const merryReveal = !opened ? 0
      : !storyMode ? 1
      : clamp((seconds - 3.5) / 1.45, 0, 1)
    const merryOp = treeWeight * visibility * (opened ? 0.92 : 0)
    this.merryMesh.quaternion.copy(camera.quaternion)
    this.merryMesh.position.set(0, -2.89, 2.52).applyQuaternion(camera.quaternion)
    this.merryUniforms.u_reveal.value = merryReveal
    this.merryUniforms.u_opacity.value = merryOp
    this.merryMesh.visible = merryReveal > 0.01 && merryOp > 0.01
  }

  dispose() {
    this.starMesh.geometry.dispose()
    this.starMesh.material.dispose()
    this.flareSprite.material.dispose()
    this.flareTex.dispose()
    this.merryTex.dispose()
    this.merryMesh.geometry.dispose()
    this.merryMesh.material.dispose()
    this.mainRibbon.geometry.dispose()
    this.mainRibbon.material.dispose()
    this.reflRibbon.geometry.dispose()
    this.reflRibbon.material.dispose()
    this.baubleGeo.dispose()
    this.baubleMat.dispose()
    this.baubleCapGeo.dispose()
    this.baubleCapMat.dispose()
    this.ornaments.dispose()
  }
}
