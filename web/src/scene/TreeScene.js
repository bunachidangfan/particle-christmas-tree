import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js'
import { config, duration, mix, ramp, sample, clamp, tuning, starTime } from '../shared.js'
import { ParticleTree } from './ParticleTree.js'
import { CrystalStarAndRibbon } from './CrystalStarAndRibbon.js'
import { AtmosphereAndFx } from './AtmosphereAndFx.js'
import { PolaroidGallery } from './PolaroidGallery.js'
import { GiftBoxes3D } from './GiftBoxes3D.js'
import { AuroraBackdrop } from './AuroraBackdrop.js'

const TAU = Math.PI * 2

function turnAngle(shape, phase) {
  if (shape === 'tree') return TAU * 2 * phase
  if (shape === 'cloud') return TAU * 3 * phase
  return 0
}

export class TreeScene {
  constructor(canvas, onTextureReady) {
    this.canvas = canvas
    this.width = 1
    this.height = 1
    this.pixelRatio = 1
    this.low = false
    this.slow = false

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: false,
      powerPreference: 'high-performance',
      alpha: false
    })
    // 统计整帧的场景、辉光和输出通道。
    this.renderer.info.autoReset = false
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping
    this.renderer.toneMappingExposure = 0.92

    this.scene = new THREE.Scene()
    this.scene.background = new THREE.Color('#090a1a')

    // 柔和冷暖双光源：主暖光凸显 3D 圣诞挂件与礼盒质感，极光背光勾勒挪威渔村与覆雪松林轮廓
    this.scene.add(new THREE.AmbientLight(0xdce6ff, 0.92))
    const keyLight = new THREE.DirectionalLight(0xfff4df, 1.48)
    keyLight.position.set(4, 8, 6)
    this.scene.add(keyLight)
    const auroraRimLight = new THREE.DirectionalLight(0x98d8ff, 0.72)
    auroraRimLight.position.set(-5, 6, -8)
    this.scene.add(auroraRimLight)

    this.camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100)
    this.defaultCamPos = new THREE.Vector3(0, 0.55, 10.6)
    this.camera.position.copy(this.defaultCamPos)

    // 带阻尼惯性的 360° 俯仰环绕控制器（放宽硬件极值，配合下方软边界弹性回弹模拟橡皮筋阻尼）
    this.controls = new OrbitControls(this.camera, canvas)
    this.controls.enableDamping = true
    this.controls.dampingFactor = 0.065
    this.controls.enablePan = false
    this.controls.minDistance = 4.4
    this.controls.maxDistance = 18.8
    this.controls.minPolarAngle = Math.PI * 0.18
    this.controls.maxPolarAngle = Math.PI * 0.72
    this.controls.target.set(0, -0.1, 0)
    this.controls.update()
    this._softMinDist = 5.4
    this._softMaxDist = 16.2
    this._camOffset = new THREE.Vector3()

    this.userOrbiting = false
    this.hasInteracted = false
    this.resettingCamera = false
    this._resetTarget = new THREE.Vector3(0, -0.1, 0)
    this._upAxis = new THREE.Vector3(0, 1, 0)
    this.controls.addEventListener('start', () => {
      this.userOrbiting = true
      this.hasInteracted = true
      this.resettingCamera = false
    })
    this.controls.addEventListener('end', () => {
      this.userOrbiting = false
    })

    // 电影级后期管线：收光至柔和星雾微光风（高阈值仅点亮高光，避免树心糊白）
    this.composer = new EffectComposer(this.renderer)
    this.composer.addPass(new RenderPass(this.scene, this.camera))
    this.bloomPass = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.34, 0.62, 0.52)
    this.composer.addPass(this.bloomPass)
    this.composer.addPass(new OutputPass())

    // 场景模块
    this.aurora = new AuroraBackdrop()
    this.tree = new ParticleTree()
    this.starRibbon = new CrystalStarAndRibbon()
    this.atmosphere = new AtmosphereAndFx()
    this.gallery = new PolaroidGallery(onTextureReady)
    this.gifts = new GiftBoxes3D()

    this.scene.add(this.aurora.group)
    this.scene.add(this.tree.crown, this.tree.points)
    this.scene.add(this.tree.reflectionPoints)
    this.scene.add(this.starRibbon.group)
    this.scene.add(this.atmosphere.group)
    this.scene.add(this.gallery.group)
    this.scene.add(this.gifts.group)

    this.spinPhase = 0
    this.lastPhase = null
    this.snapFocus = false
    this.scatterBlend = 0
    this.burst = new THREE.Vector3(0, 0, 1)
    this._rayPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0)
    this._raycaster = new THREE.Raycaster()
    this._hitVec = new THREE.Vector3()
  }

  resize(width, height, deviceRatio = 1) {
    this.width = Math.max(1, width)
    this.height = Math.max(1, height)
    this.deviceRatio = deviceRatio || 1
    this.pixelRatio = Math.min(this.deviceRatio, this.low ? 1 : 1.5)

    this.camera.aspect = this.width / this.height
    const portrait = this.width < this.height
    // 留出礼盒与前排枝尖的透视余量，同时避开底部操作区。
    const halfFov = Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2))
    const fitWidth = 2.9 / (halfFov * this.camera.aspect) + 0.65
    const fitHeight = 4.18 / (halfFov * Math.max(0.64, 1 - 136 / this.height))
    const distance = Math.max(fitWidth, fitHeight)
    this._resetTarget.y = -Math.min(0.86, 58 * distance * 2 * halfFov / this.height)
    this.defaultCamPos.set(0, portrait ? 0.35 : 0.55, distance)
    this._softMaxDist = Math.max(16.2, distance * 1.16)
    this.controls.maxDistance = this._softMaxDist + 2.6
    if (!this.userOrbiting && !this.hasInteracted) {
      this.controls.target.copy(this._resetTarget)
      this.camera.position.copy(this.defaultCamPos)
      this.controls.update()
    }
    this.camera.updateProjectionMatrix()

    this.renderer.setPixelRatio(this.pixelRatio)
    this.renderer.setSize(this.width, this.height, false)
    this.composer.setPixelRatio(this.pixelRatio)
    this.composer.setSize(this.width, this.height)
    const bloomScale = this.low ? 0.5 : 1
    this.bloomPass.setSize(Math.max(1, Math.round(this.width * bloomScale)), Math.max(1, Math.round(this.height * bloomScale)))
  }

  resetCamera() {
    this.resettingCamera = true
    this.hasInteracted = false
    this.gallery.clearSelection()
  }

  launchAtScreen(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect()
    const ndcX = ((clientX - rect.left) / rect.width) * 2 - 1
    const ndcY = -((clientY - rect.top) / rect.height) * 2 + 1

    // 优先检测是否点中 3D 拍立得相框
    const hitCard = this.gallery.pick(ndcX, ndcY, this.camera)
    if (hitCard >= 0) {
      const selected = this.gallery.select(hitCard)
      return { type: 'card', index: selected }
    }
    // 若当前已有特写相框，点击空白处归位
    if (this.gallery.selectedIndex >= 0) {
      this.gallery.clearSelection()
      return { type: 'card', index: -1 }
    }

    // 否则在 3D 空间弹出 3D 立体圣诞礼盒 + 轻量星光烟花 + 粒子波纹
    this._raycaster.setFromCamera({ x: ndcX, y: ndcY }, this.camera)
    this._rayPlane.normal.copy(this.camera.position).normalize()
    this._rayPlane.constant = 0
    if (this._raycaster.ray.intersectPlane(this._rayPlane, this._hitVec)) {
      const x = clamp(this._hitVec.x, -4.5, 4.5)
      const y = clamp(this._hitVec.y, -2.5, 4.2)
      const z = clamp(this._hitVec.z, -2.5, 2.5)
      this.gifts.launch(x, y, z, this.low || this.slow)
      const tapKinds = ['chrysanthemum', 'ring', 'heart']
      const kind = tapKinds[Math.floor(Math.random() * tapKinds.length)]
      this.atmosphere.launchFirework(x, y, z - 0.6, kind, 1.18)
      this.burst.set(x, y, 0)
    }
    return { type: 'gift' }
  }

  resetEffects() {
    this.gallery.clearSelection()
    this.snapFocus = true
    this.atmosphere.clearFireworks()
    this.gifts.clear()
    this.burst.z = 1
  }

  getRenderStats() {
    const info = this.renderer.info.render
    return { drawCalls: info.calls, triangles: info.triangles }
  }

  draw({
    time, idleTime, ambientSec, storySec, theme, lighting, flash, options, rhythm, storyDt, uiDt, storyFxFade = 1
  }) {
    const storyMode = options.mode !== 'free'
    const low = options.quality === 'low' || (options.quality === 'auto' && this.slow)
    if (Boolean(this.low) !== Boolean(low)) {
      this.low = low
      this.resize(this.width, this.height, this.deviceRatio)
    }

    const [festive, purple, cyber] = theme
    // 氛围时钟更新 3D 弯月极光星海穹顶与拖尾流星（低配同步减载）
    this.aurora.update(ambientSec, theme, this.camera, this.pixelRatio, low)

    const sceneState = storyMode
      ? sample(time)
      : {
          from: 'tree',
          to: 'tree',
          amount: 0,
          color: config.themes.gold,
          photoVisibility: 1
        }

    const fromShape = sceneState.from === 'heart' ? 'cloud' : sceneState.from
    const toShape = sceneState.to === 'heart' ? 'cloud' : sceneState.to
    this.tree.setShapes(fromShape, toShape)

    const targetScatter = storyMode ? 0 : (options.scattered ? 1 : 0)
    const safeUiDt = Math.min(uiDt || 0.016, 0.05)
    const safeStoryDt = Math.min(Math.max(storyDt || 0, 0), 0.05)
    this.scatterBlend += (targetScatter - this.scatterBlend) * (1 - Math.exp(-safeUiDt * 4.5))
    if (Math.abs(this.scatterBlend - targetScatter) < 0.002) this.scatterBlend = targetScatter

    // 返回贺卡和松开进度条的第一帧只校准时钟，不把跳过的时长计入旋转。
    const phase = time / duration
    if (options.spin && this.gallery.selectedIndex < 0 && safeStoryDt > 0 && !options.seeking) {
      if (!storyMode) this.spinPhase += safeStoryDt / (duration / config.playbackRate)
      else if (this.lastPhase != null && !this.snapFocus) this.spinPhase += phase - this.lastPhase
    }
    this.lastPhase = storyMode ? phase : null

    if (this.burst.z < 1) {
      this.burst.z = Math.min(1, this.burst.z + safeUiDt / 1.45)
    }

    // 电影级相机运镜、双击弹簧复位与缩放软边界橡皮筋回弹
    if (this.resettingCamera) {
      const k = 1 - Math.exp(-safeUiDt * 7.5)
      this.camera.position.lerp(this.defaultCamPos, k)
      this.controls.target.lerp(this._resetTarget, k)
      if (this.camera.position.distanceTo(this.defaultCamPos) < 0.02) {
        this.camera.position.copy(this.defaultCamPos)
        this.resettingCamera = false
      }
    } else if (!this.userOrbiting) {
      // 超出软缩放边界时柔和弹回舒适观景区间（橡皮筋阻尼感）
      this._camOffset.subVectors(this.camera.position, this.controls.target)
      const dist = this._camOffset.length()
      if (dist < this._softMinDist || dist > this._softMaxDist) {
        const clamped = clamp(dist, this._softMinDist, this._softMaxDist)
        const nextDist = dist + (clamped - dist) * (1 - Math.exp(-safeUiDt * 10.5))
        this._camOffset.multiplyScalar(nextDist / Math.max(0.001, dist))
        this.camera.position.copy(this.controls.target).add(this._camOffset)
      }
      if (!options.reduced && this.gallery.selectedIndex < 0 && safeStoryDt > 0) {
        const sway = Math.sin(storySec * 0.35) * 0.0005 * (safeStoryDt / 0.0167)
        this.camera.position.applyAxisAngle(this._upAxis, sway)
      }
    }
    this.controls.update()

    const [bass, mid, treble] = rhythm.level
    const bloomSetting = options.bloom / 100
    const peak = Math.max(0, (bass - 0.45) / 0.55)
    // 收光后的柔和星雾微光：避免树冠过曝发白
    this.bloomPass.strength = bloomSetting * (low ? 0.28 : 0.42) * (1 + 0.32 * peak * peak)
    this.bloomPass.radius = 0.58 + 0.12 * bloomSetting

    // 开场 0-3.4s 领航星自底向上盘旋画树进度（采用 easeInOutSine 增强盘旋升腾仪式感）
    const seconds = time / config.playbackRate
    const rawGrow = !storyMode || options.reduced ? 1 : (options.opened ? clamp(seconds / starTime, 0, 1) : 0)
    const grow = rawGrow <= 0 || rawGrow >= 1 ? rawGrow : (0.5 - 0.5 * Math.cos(Math.PI * rawGrow))

    // 更新 22,000 星尘粒子树
    const density = Math.min(options.particleLimit / config.particleCount, low ? 0.46 : 1)
    this.tree.setDensity(options.reduced ? Math.min(0.3, density) : density)

    const u = this.tree.uniforms
    const opening = storyMode ? 1 - ramp(time, 16, 21) : 1
    const finale = storyMode ? ramp(time, ...config.showPhotos) : 1
    u.u_turn.value.set(turnAngle(fromShape, this.spinPhase), turnAngle(toShape, this.spinPhase))
    // 主题也着色星云与祝福文字，旗帜使用粒子着色器内的固定颜色。
    const [r, g, b] = sceneState.color
    u.u_color.value.setRGB(
      festive * r + purple * (0.62 + 0.18 * r) + cyber * (0.18 + 0.15 * r),
      festive * g + purple * (0.24 + 0.18 * g) + cyber * (0.67 + 0.22 * g),
      festive * b + (purple + cyber) * (0.91 + 0.09 * b)
    )
    u.u_mix.value = sceneState.amount
    u.u_scatter.value = this.scatterBlend
    u.u_phase.value = (time + idleTime) / duration
    u.u_pixel.value = this.pixelRatio
    u.u_festive.value = festive * Math.max(opening, finale)
    u.u_purple.value = purple + cyber
    u.u_cyber.value = cyber
    u.u_grow.value = grow
    u.u_visibility.value = 1 - (options.heartOpacity || 0)
    u.u_bloom.value = bloomSetting
    u.u_focusDist.value = this.camera.position.length()
    u.u_audio.value.set(bass * tuning.bassSize, mid * tuning.midHue, rhythm.phase, 0)
    u.u_burst.value.copy(this.burst)

    // 更新树底微弱镜面星尘倒影
    const treeWeight = (mix(Number(fromShape === 'tree'), Number(toShape === 'tree'), sceneState.amount)) * (1 - this.scatterBlend)
    const ru = this.tree.reflectionUniforms
    ru.u_turn.value = turnAngle('tree', this.spinPhase)
    ru.u_phase.value = (time + idleTime) / duration
    ru.u_pixel.value = this.pixelRatio
    ru.u_purple.value = purple + cyber
    ru.u_cyber.value = cyber
    ru.u_grow.value = grow
    ru.u_opacity.value = treeWeight * (1 - (options.heartOpacity || 0))
    const crown = this.tree.crown
    crown.visible = ru.u_opacity.value > 0.01 && grow > 0.01
    crown.rotation.y = ru.u_turn.value
    crown.material.uniforms.u_grow.value = grow
    crown.material.uniforms.u_visibility.value = ru.u_opacity.value
    crown.material.uniforms.u_theme.value.set(festive, purple, cyber)
    this.tree.reflectionPoints.visible = ru.u_opacity.value > 0.01 && grow > 0.005

    // 更新 3D 立体五角水晶领航星、极细螺旋光轨与冰湖倒影、全套合批挂件与树底 Merry Christmas 文字
    this.starRibbon.update({
      storySec,
      ambientSec,
      seconds,
      spinAngle: turnAngle('tree', this.spinPhase),
      theme,
      grow,
      opened: options.opened || !storyMode,
      flash: storyMode ? flash : 0,
      camera: this.camera,
      reduced: options.reduced,
      treeWeight,
      visibility: 1 - (options.heartOpacity || 0),
      bass,
      bloom: bloomSetting,
      storyMode,
      pixelRatio: this.pixelRatio
    })

    // 更新 3D 悬浮拍立得相册（绑定剧情时钟 storySec，暂停时静止；点击放大用 uiDt 响应）
    const cardFocus = this.gallery.update({
      time,
      storySec,
      dt: safeUiDt,
      spinAngle: turnAngle('tree', this.spinPhase),
      snapFocus: this.snapFocus || options.seeking,
      scatter: storyMode
        ? mix(Number(fromShape === 'cloud'), Number(toShape === 'cloud'), sceneState.amount)
        : this.scatterBlend,
      grow,
      photoVisibility: sceneState.photoVisibility,
      camera: this.camera,
      storyMode
    })

    this.snapFocus = false
    this.bloomPass.strength *= 1 - 0.86 * cardFocus

    // 更新 3D 立体圣诞礼盒弹跳
    this.gifts.update(safeUiDt, theme)

    // 计算相机在烟花平面 (z ≈ -3.5) 的真实横向可见半宽，供竖屏手机自适应不跑出屏幕
    const distToFx = Math.max(6, this.camera.position.length() + 3.5)
    const visibleHalfH = Math.tan(THREE.MathUtils.degToRad(this.camera.fov * 0.5)) * distToFx
    const visibleHalfW = visibleHalfH * this.camera.aspect

    // 更新飘雪（氛围时钟）、星尘与 5 花型左右对称丝状大烟花秀（剧情淡出 + 竖屏自适应）
    this.atmosphere.update({
      seconds,
      ambientSec,
      storySec,
      storyDt: safeStoryDt,
      uiDt: safeUiDt,
      storyFxFade,
      visibleHalfW,
      theme,
      wind: treble * tuning.trebleSnow,
      snow: options.snow,
      low,
      reduced: options.reduced,
      pixelRatio: this.pixelRatio,
      storyMode,
      opened: options.opened || !storyMode,
      grow,
      treeDriftOpacity: treeWeight * ramp(grow, 0.12, 0.55) * (1 - (options.heartOpacity || 0))
    })

    this.renderer.info.reset()
    this.composer.render()
    return { cardFocus, low }
  }

  dispose() {
    this.controls.dispose()
    this.aurora.dispose()
    this.tree.dispose()
    this.starRibbon.dispose()
    this.atmosphere.dispose()
    this.gallery.dispose()
    this.gifts.dispose()
    this.composer.dispose()
    this.renderer.dispose()
  }
}
