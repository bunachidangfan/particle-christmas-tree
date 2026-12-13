// 临界阻尼的解析解。快速换色时保留各通道速度，三个权重之和始终为 1。
export class ThemeSpring {
  constructor(initial) {
    this.value = initial.slice()
    this.target = initial
    this.velocity = initial.map(() => 0)
    this.moving = false
  }

  select(target) {
    this.target = target
    this.moving = true
  }

  advance(dt, reduced) {
    if (!this.moving) return this.value
    const frequency = 22
    const decay = reduced ? 0 : Math.exp(-frequency * dt)
    this.moving = false
    for (let i = 0; i < this.value.length; i++) {
      const delta = this.value[i] - this.target[i]
      const v = this.velocity[i]
      const c = v + frequency * delta
      const offset = (delta + c * dt) * decay
      this.velocity[i] = (v - frequency * c * dt) * decay
      this.value[i] = this.target[i] + offset
      if (Math.abs(offset) > 0.002 || Math.abs(this.velocity[i]) > 0.05) this.moving = true
    }
    if (!this.moving) {
      this.value.splice(0, this.value.length, ...this.target)
      this.velocity.fill(0)
    }
    return this.value
  }
}

// 对齐显示刷新时钟；不同刷新率下保留小数余量，避免在 144 Hz 上锁到 48 fps。
export class FramePacer {
  next = 0
  fps = 0

  due(stamp, fps) {
    const interval = 1000 / fps
    if (fps !== this.fps || stamp - this.next > interval) this.next = stamp
    this.fps = fps
    if (stamp + 0.6 < this.next) return false
    this.next += interval
    return true
  }
}
