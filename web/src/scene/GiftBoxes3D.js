import * as THREE from 'three'

const CAPACITY = 36
const GRAVITY = 8.4

// 三主题礼盒配色：[盒身A, 盒身B, 丝带]
const BOX_PALETTES = {
  festive: [[0.76, 0.16, 0.20], [0.14, 0.56, 0.36], [1.0, 0.84, 0.44]],
  purple: [[0.52, 0.30, 0.84], [0.84, 0.46, 0.78], [0.96, 0.88, 1.0]],
  cyber: [[0.10, 0.64, 0.84], [0.86, 0.18, 0.62], [0.74, 0.98, 1.0]]
}

export class GiftBoxes3D {
  constructor() {
    this.group = new THREE.Group()
    this.slots = []

    const boxGeo = new THREE.BoxGeometry(1, 0.9, 1)
    const ribbonXGeo = new THREE.BoxGeometry(1.04, 0.94, 0.18)
    const ribbonZGeo = new THREE.BoxGeometry(0.18, 0.94, 1.04)
    const bowGeo = new THREE.TorusGeometry(0.16, 0.045, 6, 12)
    this.sharedGeos = [boxGeo, ribbonXGeo, ribbonZGeo, bowGeo]

    for (let i = 0; i < CAPACITY; i++) {
      const root = new THREE.Group()
      root.visible = false

      const boxMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.42,
        metalness: 0.15,
        transparent: true,
        opacity: 1
      })
      const ribbonMat = new THREE.MeshStandardMaterial({
        color: 0xffdf88,
        roughness: 0.28,
        metalness: 0.4,
        emissive: new THREE.Color(0x281e10),
        emissiveIntensity: 0.35,
        transparent: true,
        opacity: 1
      })

      const body = new THREE.Mesh(boxGeo, boxMat)
      const rx = new THREE.Mesh(ribbonXGeo, ribbonMat)
      const rz = new THREE.Mesh(ribbonZGeo, ribbonMat)
      const bowL = new THREE.Mesh(bowGeo, ribbonMat)
      bowL.position.set(-0.14, 0.54, 0)
      bowL.rotation.set(0.3, 0.4, 0.55)
      const bowR = new THREE.Mesh(bowGeo, ribbonMat)
      bowR.position.set(0.14, 0.54, 0)
      bowR.rotation.set(0.3, -0.4, -0.55)

      root.add(body, rx, rz, bowL, bowR)
      this.group.add(root)

      this.slots.push({
        active: false,
        root,
        boxMat,
        ribbonMat,
        variant: i % 2,
        age: 0,
        x: 0, y: 0, z: 0,
        vx: 0, vy: 0, vz: 0,
        floor: -3.02,
        rotX: 0, rotY: 0, rotZ: 0,
        size: 0.3
      })
    }
  }

  launch(x, y, z = 0, low = false) {
    const activeCount = this.slots.reduce((n, s) => n + (s.active ? 1 : 0), 0)
    let remaining = Math.min(low ? 4 : 7, (low ? 16 : CAPACITY) - activeCount)
    if (remaining <= 0) return

    for (const s of this.slots) {
      if (s.active) continue
      const floor = -3.02 + Math.random() * 0.22
      s.active = true
      s.age = 0
      s.x = x + (Math.random() - 0.5) * 0.25
      s.y = Math.max(floor + 0.1, y)
      s.z = z + (Math.random() - 0.5) * 0.25
      s.floor = floor
      s.vx = (Math.random() - 0.5) * 4.2
      s.vy = 2.2 + Math.random() * 2.4
      s.vz = (Math.random() - 0.5) * 3.4
      s.rotX = (Math.random() - 0.5) * 6.5
      s.rotY = (Math.random() - 0.5) * 7.5
      s.rotZ = (Math.random() - 0.5) * 5.5
      s.size = 0.24 + Math.random() * 0.14
      s.root.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3)
      s.root.visible = true
      if (--remaining === 0) break
    }
  }

  clear() {
    for (const s of this.slots) {
      s.active = false
      s.root.visible = false
    }
  }

  update(dt, theme) {
    const [festive, purple, cyber] = theme
    const cA = [0, 1, 2].map((k) =>
      BOX_PALETTES.festive[0][k] * festive + BOX_PALETTES.purple[0][k] * purple + BOX_PALETTES.cyber[0][k] * cyber
    )
    const cB = [0, 1, 2].map((k) =>
      BOX_PALETTES.festive[1][k] * festive + BOX_PALETTES.purple[1][k] * purple + BOX_PALETTES.cyber[1][k] * cyber
    )
    const cR = [0, 1, 2].map((k) =>
      BOX_PALETTES.festive[2][k] * festive + BOX_PALETTES.purple[2][k] * purple + BOX_PALETTES.cyber[2][k] * cyber
    )

    let activeCount = 0
    for (const s of this.slots) {
      if (!s.active) continue
      s.age += dt
      const impact = Math.sqrt(s.vy * s.vy + 2 * GRAVITY * Math.max(0, s.y - s.floor))
      const hit = (s.vy + impact) / GRAVITY
      const bounce = impact * 0.30
      const settle = hit + (2 * bounce) / GRAVITY
      const rest = Math.max(0, s.age - settle)

      if (rest > 1.15) {
        s.active = false
        s.root.visible = false
        continue
      }
      activeCount++

      const travel = Math.min(s.age, hit)
      const rebound = Math.max(0, Math.min(s.age, settle) - hit)
      const px = s.x + s.vx * (travel + rebound * 0.42)
      const pz = s.z + s.vz * (travel + rebound * 0.42)
      const py = s.age < hit
        ? s.y + s.vy * travel - 0.5 * GRAVITY * travel * travel
        : s.floor + bounce * rebound - 0.5 * GRAVITY * rebound * rebound

      s.root.position.set(px, py, pz)
      const spinTime = travel + rebound * 0.55
      s.root.rotation.set(s.rotX * spinTime, s.rotY * spinTime, s.rotZ * spinTime)

      // 落地瞬间弹性微压扁与退场缩小淡出
      const impactSquash = Math.exp(-Math.abs(s.age - hit) * 24) * 0.18
      const fade = Math.min(1, (1.15 - rest) / 0.42)
      const scale = s.size * (0.7 + 0.3 * fade)
      s.root.scale.set(scale * (1 + impactSquash * 0.6), scale * (1 - impactSquash), scale * (1 + impactSquash * 0.6))

      const bodyCol = s.variant === 0 ? cA : cB
      s.boxMat.color.setRGB(bodyCol[0], bodyCol[1], bodyCol[2])
      s.boxMat.opacity = fade
      s.ribbonMat.color.setRGB(cR[0], cR[1], cR[2])
      s.ribbonMat.emissive.setRGB(cR[0] * 0.25, cR[1] * 0.25, cR[2] * 0.25)
      s.ribbonMat.opacity = fade
    }
    return activeCount
  }

  dispose() {
    this.sharedGeos.forEach((g) => g.dispose())
    for (const s of this.slots) {
      s.boxMat.dispose()
      s.ribbonMat.dispose()
    }
  }
}
