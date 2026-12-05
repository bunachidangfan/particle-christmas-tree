import config from './config.js'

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

function tapScene(page, x, y) {
  const last = page.pendingTap
  if (last) {
    clearTimeout(last.timer)
    page.pendingTap = null
    if (Math.hypot(last.x-x,last.y-y)<32) {
      page.orbitAngle=0
      page.renderer.zoom=1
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

export { openingAt, starTime, tapScene, cancelTap, duration, clamp, mix, ramp, sample, photoFocus, Playback }
