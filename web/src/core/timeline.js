const config = require('./config')

const duration = config.shots[config.shots.length - 1][0]
const animationSecondsPerMs = config.playbackRate / 1000
const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value))
const mix = (from, to, amount) => from + (to - from) * amount
const smooth = (value) => {
  const x = clamp(value)
  return x * x * (3 - 2 * x)
}
const ramp = (time, start, end) => smooth((time - start) / (end - start))

function sample(time) {
  const t = clamp(time, 0, duration)
  const nextIndex = config.shots.findIndex((shot) => shot[0] > t)
  const index = nextIndex < 0 ? config.shots.length - 1 : nextIndex - 1
  const from = config.shots[index]
  const to = config.shots[index + 1] || from
  const amount = from === to ? 0 : ramp(t, from[0], to[0])
  const color = config.themes[from[2]].map((value, channel) =>
    mix(value, config.themes[to[2]][channel], amount))
  const caption = config.captions.find((item) => t >= item.start && t < item.end)
  let captionOpacity = 0
  if (caption) {
    const fade = Math.min(0.6, (caption.end - caption.start) / 2)
    captionOpacity = ramp(t, caption.start, caption.start + fade)
      * (1 - ramp(t, caption.end - fade, caption.end))
  }
  return {
    from: from[1],
    to: to[1],
    amount,
    color,
    caption: caption ? caption.text : '',
    captionOpacity,
    photoVisibility: 1 - ramp(t, ...config.hidePhotos) + ramp(t, ...config.showPhotos)
  }
}

function photoFocus(time, reveal) {
  if (!reveal) return 0
  const [start, arrived, leave, end] = reveal
  return ramp(time, start, arrived) * (1 - ramp(time, leave, end))
}

class Playback {
  constructor() {
    this.state = 'idle'
    this.time = 0
    this.anchor = 0
  }

  tick(now) {
    if (this.state === 'playing') {
      this.time = clamp((now - this.anchor) * animationSecondsPerMs, 0, duration)
      if (this.time === duration) this.state = 'finished'
    }
    return this.time
  }

  pause(now) {
    this.tick(now)
    if (this.state === 'playing') this.state = 'paused'
  }

  seek(time, now) {
    this.time = clamp(time, 0, duration)
    this.anchor = now - this.time / animationSecondsPerMs
    if (this.time === duration) this.state = 'finished'
    else if (this.state === 'finished') this.state = 'paused'
  }

  toggle(now) {
    if (this.state === 'playing') {
      this.pause(now)
      return
    }
    if (this.state === 'finished') this.time = 0
    this.anchor = now - this.time / animationSecondsPerMs
    this.state = 'playing'
  }
}

// Real seconds, shared by the native controller, web controller and fireworks.
const starTime = 3.4
function openingAt(seconds,opened,reduced) {
  if (!opened) return {reveal:0,lighting:0,flash:0}
  if (reduced) return {reveal:1,lighting:1,flash:0}
  return {
    reveal:clamp(seconds/2),
    lighting:clamp((seconds-2)/(starTime-2)),
    flash:ramp(seconds,starTime-.05,starTime+.03)*(1-ramp(seconds,starTime+.03,starTime+.5))
  }
}

// 缩放越界时的橡皮筋阻尼，超出 [min, max] 后阻力渐增
function rubberZoom(raw, min = 0.7, max = 1.6) {
  if (raw < min) {
    const over = min - raw
    return min - over / (2.6 + over * 3.2)
  }
  if (raw > max) {
    const over = raw - max
    return max + over / (2.6 + over * 3.2)
  }
  return raw
}

function wrapAngle(angle) {
  return Math.atan2(Math.sin(angle), Math.cos(angle))
}

// 推进视角惯性、缩放边界弹簧回弹与双击复位动画，返回是否仍在运动中
function stepViewMotion(state, dt, reduced = false) {
  if (dt <= 0) return Boolean(state.resetting || Math.abs(state.orbitVelocity || 0) > 0.015 ||
    state.zoom < 0.7 || state.zoom > 1.6 || Math.abs(state.zoomVelocity || 0) > 0.005)
  if (reduced) {
    if (state.resetting) {
      state.orbitAngle = 0
      state.zoom = 1
      state.resetting = false
    }
    state.orbitVelocity = 0
    state.zoomVelocity = 0
    state.zoom = clamp(state.zoom, 0.7, 1.6)
    return false
  }
  const step = Math.min(dt, 0.05)
  let moving = false
  if (state.resetting) {
    // 临界阻尼弹簧平滑回正角度与缩放
    const aAcc = -56 * state.orbitAngle - 15 * (state.orbitVelocity || 0)
    state.orbitVelocity = (state.orbitVelocity || 0) + aAcc * step
    state.orbitAngle = wrapAngle(state.orbitAngle + state.orbitVelocity * step)
    const zErr = state.zoom - 1
    const zAcc = -64 * zErr - 16 * (state.zoomVelocity || 0)
    state.zoomVelocity = (state.zoomVelocity || 0) + zAcc * step
    state.zoom += state.zoomVelocity * step
    if (Math.abs(state.orbitAngle) < 0.0015 && Math.abs(state.orbitVelocity) < 0.008 &&
      Math.abs(state.zoom - 1) < 0.0015 && Math.abs(state.zoomVelocity) < 0.008) {
      state.orbitAngle = 0
      state.orbitVelocity = 0
      state.zoom = 1
      state.zoomVelocity = 0
      state.resetting = false
    } else {
      moving = true
    }
    return moving
  }
  if (!state.draggingOrbit && Math.abs(state.orbitVelocity || 0) > 0.015) {
    state.orbitAngle = wrapAngle(state.orbitAngle + state.orbitVelocity * step)
    state.orbitVelocity *= Math.exp(-step * 5.2)
    if (Math.abs(state.orbitVelocity) <= 0.015) state.orbitVelocity = 0
    else moving = true
  }
  if (!state.pinching) {
    const target = clamp(state.zoom, 0.7, 1.6)
    const err = state.zoom - target
    if (Math.abs(err) > 0.001 || Math.abs(state.zoomVelocity || 0) > 0.005) {
      const acc = -90 * err - 18 * (state.zoomVelocity || 0)
      state.zoomVelocity = (state.zoomVelocity || 0) + acc * step
      state.zoom += state.zoomVelocity * step
      if (Math.abs(state.zoom - target) < 0.0015 && Math.abs(state.zoomVelocity) < 0.008) {
        state.zoom = target
        state.zoomVelocity = 0
      } else {
        moving = true
      }
    }
  }
  return moving
}

// 自动画质迟滞守卫：连续掉帧降质，冷却期满且持续流畅后才恢复，避免反复 resize 闪烁
class QualityGuard {
  constructor() {
    this.frameMs = 16.7
    this.badFrames = 0
    this.goodFrames = 0
    this.slow = false
    this.lockedUntil = 0
  }

  sample(deltaMs, now) {
    if (deltaMs <= 0 || deltaMs >= 400) return this.slow
    this.frameMs = this.frameMs * 0.94 + deltaMs * 0.06
    if (!this.slow) {
      this.badFrames = this.frameMs > 24 ? this.badFrames + 1 : 0
      if (this.badFrames >= 30) {
        this.slow = true
        this.badFrames = 0
        this.goodFrames = 0
        this.lockedUntil = now + 6000
      }
    } else if (now >= this.lockedUntil) {
      this.goodFrames = this.frameMs < 18.5 ? this.goodFrames + 1 : 0
      if (this.goodFrames >= 90) {
        this.slow = false
        this.goodFrames = 0
        this.badFrames = 0
      }
    }
    return this.slow
  }
}

// 进度条关键节点标签，供拖动浮标展示
function seekLabel(time) {
  const realSec = Math.round(clamp(time, 0, duration) / config.playbackRate)
  const mm = String(Math.floor(realSec / 60)).padStart(2, '0')
  const ss = String(realSec % 60).padStart(2, '0')
  const pct = time / duration
  let tag = ''
  if (pct >= 0.59 && pct <= 0.67) tag = '金色祝福'
  else if (pct >= 0.82 && pct <= 0.91) tag = '片尾心跳'
  return tag ? `${mm}:${ss} · ${tag}` : `${mm}:${ss}`
}

function tapScene(page, x, y) {
  const last = page.pendingTap
  if (last) {
    clearTimeout(last.timer)
    page.pendingTap = null
    if (Math.hypot(last.x-x,last.y-y)<32) {
      if (page.reduced || page.data?.reduced) {
        page.orbitAngle = 0
        page.orbitVelocity = 0
        page.renderer.zoom = 1
        page.zoomVelocity = 0
        page.viewResetting = false
      } else {
        page.viewResetting = true
      }
      page.render()
      return
    }
    last.fire()
  }
  const fire = () => {
    page.pendingTap=null
    if (!page.renderer || page.hidden || page.reduced || page.data.reduced) return
    page.renderer.launch(x,y,page.frameMs>20)
    page.effectUntil=Date.now()+4000
    page.render()
  }
  page.pendingTap={x,y,fire,timer:setTimeout(fire,250)}
}

function cancelTap(page) {
  clearTimeout(page.pendingTap?.timer)
  page.pendingTap=null
  page.effectUntil=0
}

module.exports = {
  openingAt, starTime, tapScene, cancelTap, duration, clamp, mix, ramp, sample, photoFocus,
  Playback, rubberZoom, wrapAngle, stepViewMotion, QualityGuard, seekLabel
}
