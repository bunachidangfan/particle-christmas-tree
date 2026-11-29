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

export { duration, clamp, mix, ramp, sample, photoFocus, Playback }
