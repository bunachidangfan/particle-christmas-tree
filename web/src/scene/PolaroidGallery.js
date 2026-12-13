import * as THREE from 'three'
import { config, mix, ramp, photoFocus } from '../shared.js'

const SPOTS = [
  { tree: [-1.05, -1.05, 1.68], cloud: [-2.2, 0.75, 1.6], tilt: -0.11, photo: 0, scale: 0.76, tag: 'No.01 · 星光' },
  { tree: [1.18, 0.15, 1.15], cloud: [2.45, 1.15, 1.2], tilt: 0.14, photo: 1, scale: 0.64, tag: 'No.02 · 冬日' },
  { tree: [1.88, -1.65, -0.95], cloud: [2.15, -1.35, 1.9], tilt: 0.08, photo: 2, scale: 0.62, tag: 'No.03 · 夜色' },
  { tree: [-0.95, 1.05, -0.82], cloud: [-1.85, 1.75, 0.7], tilt: -0.13, photo: 1, scale: 0.56, tag: 'No.04 · 暖雪' },
  { tree: [-0.55, -2.05, -2.1], cloud: [-2.1, -1.65, 1.0], tilt: -0.09, photo: 2, scale: 0.58, tag: 'No.05 · 朝夕' }
]

const DEFAULT_ASSETS = [
  './assets/panda.jpg',
  './assets/winter.jpg',
  './assets/night.jpg'
]

// 生成带经典微暖白留白边框与底部小字的拍立得底卡纹理
function createFrameTexture(tag) {
  const w = 512
  const h = 620
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')

  // 经典拍立得暖白卡纸渐变
  const grad = ctx.createLinearGradient(0, 0, w, h)
  grad.addColorStop(0, '#fcf8f0')
  grad.addColorStop(1, '#ede4d5')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, w, h)

  // 内嵌照片槽微弱阴影框
  ctx.fillStyle = '#d7cbb8'
  ctx.fillRect(28, 28, 456, 456)

  // 底部经典留白手写感编号
  ctx.fillStyle = '#554535'
  ctx.font = '500 22px "PingFang SC", "Microsoft YaHei", sans-serif'
  ctx.textAlign = 'right'
  ctx.fillText(tag, w - 34, h - 42)

  ctx.fillStyle = 'rgba(195, 168, 128, 0.45)'
  ctx.fillRect(34, h - 78, 92, 2)

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.needsUpdate = true
  return tex
}

// 将任意纵横比图片居中裁切（cover）绘制为 512x512 纹理，避免拉伸变形
function imageToCoverTexture(img) {
  const size = 512
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')
  const iw = img.naturalWidth || img.width
  const ih = img.naturalHeight || img.height
  const scale = Math.max(size / iw, size / ih)
  const dw = iw * scale
  const dh = ih * scale
  ctx.drawImage(img, (size - dw) / 2, (size - dh) / 2, dw, dh)
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.needsUpdate = true
  return tex
}

function createBackGlowTexture() {
  const size = 128
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')
  const g = ctx.createRadialGradient(size / 2, size / 2, 10, size / 2, size / 2, size / 2)
  g.addColorStop(0, 'rgba(255, 224, 175, 0.55)')
  g.addColorStop(0.55, 'rgba(180, 145, 255, 0.18)')
  g.addColorStop(1, 'rgba(0, 0, 0, 0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, size, size)
  const tex = new THREE.CanvasTexture(canvas)
  tex.needsUpdate = true
  return tex
}

export class PolaroidGallery {
  constructor(onReady) {
    this.group = new THREE.Group()
    this.cards = []
    this.pickables = []
    this.selectedIndex = -1
    this.customActive = false
    this.onReady = onReady

    this.backGlowTex = createBackGlowTexture()
    this.defaultTextures = [null, null, null]
    this.customTextures = []
    this.peekTexture = null

    this._tmpPos = new THREE.Vector3()
    this._tmpTarget = new THREE.Vector3()
    this._tmpCamForward = new THREE.Vector3()
    this._cardNormal = new THREE.Vector3()
    this._tmpQuat = new THREE.Quaternion()
    this._tmpEuler = new THREE.Euler()

    const cardGeo = new THREE.BoxGeometry(1.0, 1.22, 0.028)
    const photoGeo = new THREE.PlaneGeometry(0.88, 0.88)
    const glowGeo = new THREE.PlaneGeometry(1.75, 2.0)
    const peekGeo = new THREE.PlaneGeometry(0.46, 0.38)

    this.sharedGeos = [cardGeo, photoGeo, glowGeo, peekGeo]

    SPOTS.forEach((spot, index) => {
      const root = new THREE.Group()

      const frameTex = createFrameTexture(spot.tag)
      const sideMat = new THREE.MeshBasicMaterial({ color: 0x152849, transparent: true, opacity: 1 })
      const faceMat = new THREE.MeshBasicMaterial({ map: frameTex, transparent: true, opacity: 1 })
      const frameMesh = new THREE.Mesh(cardGeo, [sideMat, sideMat, sideMat, sideMat, faceMat, sideMat])
      frameMesh.userData.cardIndex = index
      root.add(frameMesh)

      const photoMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 1 })
      const photoMesh = new THREE.Mesh(photoGeo, photoMat)
      photoMesh.position.set(0, 0.095, 0.017)
      photoMesh.userData.cardIndex = index
      root.add(photoMesh)

      const glowMat = new THREE.MeshBasicMaterial({
        map: this.backGlowTex,
        transparent: true,
        opacity: 0.42,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      })
      const glowMesh = new THREE.Mesh(glowGeo, glowMat)
      glowMesh.position.set(0, 0, -0.025)
      root.add(glowMesh)

      let peekMesh = null
      if (index === 0) {
        const peekMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
        peekMesh = new THREE.Mesh(peekGeo, peekMat)
        peekMesh.position.set(0.28, 0.52, 0.025)
        peekMesh.rotation.z = -0.12
        root.add(peekMesh)
      }

      this.group.add(root)
      this.pickables.push(frameMesh, photoMesh)
      this.cards.push({
        index,
        spot,
        root,
        frameMesh,
        faceMat,
        sideMat,
        photoMesh,
        photoMat,
        glowMat,
        peekMesh,
        frameTex,
        focusBlend: 0,
        storyReveal: index < 3 ? config.photos[spot.photo]?.reveal : null
      })
    })

    this.loadDefaults()
  }

  loadDefaults() {
    let remaining = DEFAULT_ASSETS.length + 1
    const done = () => {
      if (--remaining === 0) this.onReady?.()
    }
    DEFAULT_ASSETS.forEach((url, idx) => {
      const img = new Image()
      img.onload = () => {
        const tex = imageToCoverTexture(img)
        this.defaultTextures[idx] = tex
        if (!this.customActive) this.applyDefaultTextures()
        done()
      }
      img.onerror = done
      img.src = url
    })

    const peekImg = new Image()
    peekImg.onload = () => {
      const tex = new THREE.Texture(peekImg)
      tex.colorSpace = THREE.SRGBColorSpace
      tex.needsUpdate = true
      this.peekTexture = tex
      if (this.cards[0]?.peekMesh) {
        this.cards[0].peekMesh.material.map = tex
        this.cards[0].peekMesh.material.needsUpdate = true
      }
      done()
    }
    peekImg.onerror = done
    peekImg.src = './assets/panda-peek.png'
  }

  applyDefaultTextures() {
    this.cards.forEach((card) => {
      const tex = this.defaultTextures[card.spot.photo]
      if (tex) {
        card.photoMat.map = tex
        card.photoMat.needsUpdate = true
      }
    })
  }

  async setCustomFiles(files) {
    const list = Array.from(files || []).slice(0, 5)
    if (!list.length) return 0
    const loaded = []
    for (const file of list) {
      const url = URL.createObjectURL(file)
      try {
        const img = await new Promise((resolve, reject) => {
          const el = new Image()
          el.onload = () => resolve(el)
          el.onerror = reject
          el.src = url
        })
        loaded.push(imageToCoverTexture(img))
      } finally {
        URL.revokeObjectURL(url)
      }
    }
    if (!loaded.length) return 0
    this.customTextures.forEach((t) => t.dispose())
    this.customTextures = loaded
    this.customActive = true
    this.cards.forEach((card, i) => {
      card.photoMat.map = loaded[i % loaded.length]
      card.photoMat.needsUpdate = true
    })
    return loaded.length
  }

  resetDefaultImages() {
    this.customTextures.forEach((t) => t.dispose())
    this.customTextures = []
    this.customActive = false
    this.applyDefaultTextures()
  }

  pick(ndcX, ndcY, camera) {
    const raycaster = new THREE.Raycaster()
    raycaster.setFromCamera({ x: ndcX, y: ndcY }, camera)
    const hits = raycaster.intersectObjects(this.pickables, false)
    for (const hit of hits) {
      const card = this.cards[hit.object.userData.cardIndex]
      if (card?.root.visible && card.faceMat.opacity >= 0.15) return card.index
    }
    return -1
  }

  select(index) {
    this.selectedIndex = this.selectedIndex === index ? -1 : index
    return this.selectedIndex
  }

  clearSelection() {
    this.selectedIndex = -1
  }

  update({ time, storySec, dt, spinAngle, scatter, grow, snapFocus, photoVisibility, camera, storyMode }) {
    const baseVis = storyMode ? photoVisibility : 1
    const safeDt = Math.min(dt || 0.016, 0.05)
    const smoothK = snapFocus ? 1 : 1 - Math.exp(-safeDt * 8.5)

    // 计算相机正前方特写世界坐标
    camera.getWorldDirection(this._tmpCamForward)
    const frontDist = Math.min(4.6, camera.position.length() * 0.48)
    const frontPos = this._tmpTarget.copy(camera.position).addScaledVector(this._tmpCamForward, frontDist)

    // 以特写平面的可视宽高限定相纸尺寸，给上方探头和底部操作留白。
    const frameHeight = 2 * frontDist * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
    const focusScale = Math.min(2.15, frameHeight * 0.45, frameHeight * camera.aspect * 0.83)
    let maxFocus = 0

    this.cards.forEach((card) => {
      const { spot, root } = card
      const storyFocus = storyMode && this.selectedIndex < 0 && card.storyReveal
        ? photoFocus(time, card.storyReveal)
        : 0
      const manualTarget = this.selectedIndex === card.index ? 1 : 0
      const targetFocus = Math.max(storyFocus, manualTarget)
      card.focusBlend += (targetFocus - card.focusBlend) * smoothK
      if (Math.abs(card.focusBlend - targetFocus) < 0.002) card.focusBlend = targetFocus
      const f = card.focusBlend
      maxFocus = Math.max(maxFocus, f)

      // 树形位置与散开星海位置插值（随领航星自底向上逐张浮现）
      const [tx, ty, tz] = spot.tree
      const [cx, cy, cz] = spot.cloud
      const hNorm = Math.max(0, (ty + 2.78) / 5.74)
      const settled = ramp(grow, hNorm, hNorm + 0.09)
      const unborn = 1 - settled

      const sx = mix(tx, cx, scatter) * (1 + 0.24 * unborn)
      const sy = mix(ty, cy, scatter) - 0.25 * unborn + Math.sin(storySec * 1.15 + card.index * 1.7) * (0.06 + 0.12 * scatter)
      const sz = mix(tz, cz, scatter) * (1 + 0.24 * unborn)

      const rotY = spinAngle - 1.5 * unborn + scatter * Math.sin(storySec * 0.4 + card.index) * 0.55
      const cosR = Math.cos(rotY)
      const sinR = Math.sin(rotY)
      const wx = sx * cosR + sz * sinR
      const wz = -sx * sinR + sz * cosR

      this._tmpPos.set(wx, sy, wz)
      root.position.lerpVectors(this._tmpPos, frontPos, f)

      // 朝向：平时略向外倾斜随树旋转，特写时严格正对相机
      const idleScale = spot.scale * mix(0.72, 1.08, scatter)
      root.scale.setScalar(mix(idleScale, focusScale, f))

      if (f > 0.005) {
        this._tmpEuler.set(0, rotY + Math.atan2(sx, sz), spot.tilt)
        this._tmpQuat.setFromEuler(this._tmpEuler)
        root.quaternion.copy(this._tmpQuat).slerp(camera.quaternion, f)
      } else {
        root.rotation.set(
          Math.sin(storySec * 0.9 + card.index) * 0.06,
          rotY + Math.atan2(sx, sz),
          spot.tilt + Math.cos(storySec * 0.8 + card.index) * 0.04
        )
      }

      const dimOthers = this.selectedIndex >= 0 && this.selectedIndex !== card.index ? 0.32 : 1
      // 侧转至背面的照片自然隐去，避免只留下漂浮的矩形背板。
      const toEye = this._tmpPos.subVectors(camera.position, root.position).normalize()
      const facing = this._cardNormal.set(0, 0, 1).applyQuaternion(root.quaternion).dot(toEye)
      const alpha = settled * mix(baseVis * dimOthers, 1, f) * ramp(facing, 0.22, 0.58)
      root.visible = alpha > 0.01
      card.faceMat.opacity = alpha
      card.sideMat.opacity = alpha
      card.photoMat.opacity = alpha
      card.glowMat.opacity = alpha * mix(0.11, 0.16, f)

      // 仅在默认熊猫插画且特写时显示探头熊猫前景
      if (card.peekMesh) {
        const showPeek = !this.customActive && f > 0.15
        if (showPeek) {
          const rise = storyMode && card.storyReveal && this.selectedIndex < 0
            ? ramp(time, card.storyReveal[1] + 0.15, card.storyReveal[1] + 1.6) * (1 - ramp(time, card.storyReveal[2] - 1.0, card.storyReveal[2]))
            : Math.min(1, (f - 0.15) / 0.65)
          card.peekMesh.visible = rise > 0.01
          card.peekMesh.material.opacity = alpha * rise
          card.peekMesh.position.y = mix(0.42, 0.72, rise)
        } else {
          card.peekMesh.visible = false
        }
      }
    })

    return maxFocus
  }

  dispose() {
    this.sharedGeos.forEach((g) => g.dispose())
    this.backGlowTex.dispose()
    this.defaultTextures.forEach((t) => t?.dispose())
    this.customTextures.forEach((t) => t?.dispose())
    this.peekTexture?.dispose()
    this.cards.forEach((c) => {
      c.frameTex.dispose()
      c.faceMat.dispose()
      c.sideMat.dispose()
      c.photoMat.dispose()
      c.glowMat.dispose()
      c.peekMesh?.material.dispose()
    })
  }
}
