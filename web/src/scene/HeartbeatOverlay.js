const TAU = Math.PI * 2
const clamp = (n) => Math.max(0, Math.min(1, n))
const ease = (n) => { n = clamp(n); return n * n * (3 - 2 * n) }
const palettes = [
  [[255, 146, 185], [233, 95, 156], [255, 186, 106], [255, 229, 219]],
  [[213, 175, 255], [249, 128, 201], [156, 145, 255], [247, 234, 255]],
  [[90, 244, 255], [255, 83, 193], [132, 130, 255], [225, 250, 255]]
]

function outline(count) {
  const path = []
  let length = 0
  for (let i = 0; i <= 1024; i++) {
    const t = (TAU * i) / 1024
    const x = 16 * Math.sin(t) ** 3
    const y = -13 * Math.cos(t) + 5 * Math.cos(2 * t) + 2 * Math.cos(3 * t) + Math.cos(4 * t)
    if (i) length += Math.hypot(x - path[i - 1].x, y - path[i - 1].y)
    path.push({ x, y, length })
  }
  let j = 0
  return Array.from({ length: count }, (_, i) => {
    while (path[j].length < (length * i) / count) j++
    return path[j]
  })
}

function reflect(value) {
  const phase = ((value % 2) + 2) % 2
  return phase <= 1 ? phase : 2 - phase
}

export class HeartbeatOverlay {
  constructor(canvas) {
    this.canvas = canvas
    this.ctx = canvas.getContext('2d')
    this.near = this.speed = this.phase = 0
    this.previous = null
    this.particles = outline(284).map((target) => ({
      target,
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 20,
      vy: (Math.random() - 0.5) * 20,
      seed: Math.random() * TAU,
      radius: 0.55 + Math.random() * 1.05,
      color: Math.floor(Math.random() * 4)
    }))
    const pointerSurface = canvas.parentElement
    this._onMove = (event) => {
      const rect = canvas.getBoundingClientRect()
      if (!rect.width) return
      const dist = Math.hypot(event.clientX - rect.left - rect.width / 2, event.clientY - rect.top - rect.height / 2)
      this.near = 1 - ease(dist / (Math.min(rect.width, rect.height) * 0.44))
    }
    this._onLeave = () => { this.near = 0 }
    pointerSurface.addEventListener('pointermove', this._onMove)
    pointerSurface.addEventListener('pointerleave', this._onLeave)
  }

  draw(seconds, reduced = false, theme = [1, 0, 0]) {
    const { canvas, ctx } = this
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    if (!w || !h) return
    const dpr = Math.min(devicePixelRatio || 1, 1.5)
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    const dt = seconds - this.previous
    if (this.previous === null || dt < 0 || dt > 0.25) {
      this.phase = Math.max(0, seconds - 0.35) / 1.5
      this.speed = 0
    } else {
      this.speed += (this.near - this.speed) * (1 - Math.exp(-dt * 4))
      const elapsedBeat = Math.max(0, seconds - 0.35) - Math.max(0, this.previous - 0.35)
      this.phase += elapsedBeat / (1.5 - 0.42 * this.speed)
    }
    this.previous = seconds
    const beat = this.phase % 1
    const peak = 0.29
    const side = Math.min(w, h)
    const scale = (side * 0.4) / 32
    const squeeze = reduced ? 0 : ease((beat - 0.19) / 0.1) * (1 - ease((beat - peak) / 0.12))
    const recoil = reduced ? 0 : ease((beat - peak) / 0.12) * (1 - ease((beat - 0.41) / 0.18))
    const widthScale = 1 - 0.15 * squeeze + 0.11 * recoil
    const heightScale = 1 - 0.1 * squeeze + 0.07 * recoil
    ctx.clearRect(0, 0, w, h)
    const colors = palettes[0].map((rgb, i) =>
      rgb.map((_, c) => Math.round(theme.reduce((sum, weight, k) => sum + weight * palettes[k][i][c], 0))).join(',')
    )
    const age = beat - peak
    if (!reduced && age >= 0) {
      const power = (1 - Math.exp(-age * 90)) * Math.exp(-age * 7) * (1 + 0.22 * this.speed)
      const radius = side * (0.08 + 0.29 * (1 - Math.exp(-age * 14)))
      const glow = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, radius)
      glow.addColorStop(0, `rgba(255,232,222,${0.49 * power})`)
      glow.addColorStop(0.33, `rgba(${colors[1]},${0.32 * power})`)
      glow.addColorStop(0.7, `rgba(${colors[2]},${0.14 * power})`)
      glow.addColorStop(1, 'rgba(161,95,198,0)')
      ctx.fillStyle = glow
      ctx.fillRect(w / 2 - radius, h / 2 - radius, radius * 2, radius * 2)
    }
    for (const p of this.particles) {
      const drift = reduced ? 0 : seconds
      const noise = Math.sin(p.seed + drift * 0.8)
      const x = 3 + (w - 6) * reflect(p.x + (p.vx * drift + noise * 3) / w)
      const y = 3 + (h - 6) * reflect(p.y + (p.vy * drift + Math.cos(p.seed + drift * 0.71) * 3) / h)
      const delay = (0.038 * (1 + Math.sin(p.seed))) / 2
      const release = 0.46 + delay
      const pull = reduced ? 1 : ease((beat - delay) / (0.19 - delay)) * (1 - ease((beat - release) / (1 - release)))
      const tx = w / 2 + p.target.x * scale * widthScale + noise * 1.05
      const tipLag = 1 - 0.045 * recoil * clamp(p.target.y / 17)
      const ty = h / 2 + (p.target.y - 2.55) * scale * heightScale * tipLag + Math.cos(p.seed) * 1.15
      const px = x + (tx - x) * pull
      const py = y + (ty - y) * pull
      ctx.fillStyle = `rgb(${colors[p.color]})`
      ctx.globalAlpha = 0.07 + 0.09 * pull
      ctx.beginPath(); ctx.arc(px, py, p.radius * 2.6, 0, TAU); ctx.fill()
      ctx.globalAlpha = 0.42 + 0.32 * pull + 0.12 * Math.sin(p.seed) ** 2
      ctx.beginPath(); ctx.arc(px, py, p.radius, 0, TAU); ctx.fill()
    }
    ctx.globalAlpha = 1
  }

  dispose() {
    const pointerSurface = this.canvas.parentElement
    pointerSurface?.removeEventListener('pointermove', this._onMove)
    pointerSurface?.removeEventListener('pointerleave', this._onLeave)
  }
}
