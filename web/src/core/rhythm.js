// Filter time constants are in seconds; noise gate is in normalized band energy.
const tuning = { gate: 0.085, attack: [0.025, 0.065, 0.04], release: [0.32, 0.24, 0.18],
  bassSize: 0.22, midHue: 0.22, trebleSnow: 0.65 }

class Rhythm {
  constructor() {
    this.level = [0, 0, 0]
    this.phase = 0
  }

  update(raw, dt) {
    for (let i = 0; i < 3; i++) {
      const target = Math.max(0, (raw[i] - tuning.gate) / (1 - tuning.gate))
      const tau = target > this.level[i] ? tuning.attack[i] : tuning.release[i]
      this.level[i] += (target - this.level[i]) * (1 - Math.exp(-dt / tau))
    }
    this.phase = (this.phase + dt * this.level[2] * 9) % (Math.PI * 2)
  }
}

function demoBands(t) {
  return [Math.exp(-6 * ((t * 1.6) % 1)), 0.4 + 0.22 * Math.sin(t * 2.1),
    Math.exp(-7 * ((t * 3.2 + 0.5) % 1)) * 0.72]
}

class AudioInput {
  constructor(context) {
    this.ctx = context
    this.analyser = context.createAnalyser?.()
    this.bands = [0, 0, 0]
    if (!this.analyser) return
    this.analyser.fftSize = 1024
    this.analyser.smoothingTimeConstant = 0.55
    this.bins = new Uint8Array(this.analyser.frequencyBinCount)
  }

  sample(seconds) {
    // Some WeChat audio contexts expose decoded PCM without an analyser node.
    if (!this.analyser) {
      if (!this.clip) return [0,0,0]
      const pcm = this.pcm || (this.pcm=this.clip.getChannelData(0))
      const start = Math.floor(seconds*this.clip.sampleRate) % pcm.length
      const a = 1-Math.exp(-2*Math.PI*220/this.clip.sampleRate)
      const b = 1-Math.exp(-2*Math.PI*2000/this.clip.sampleRate)
      let lo=0, upper=0
      this.bands.fill(0)
      for (let k=0;k<1024;k++) {
        const v = pcm[(start+k)%pcm.length]
        lo += a*(v-lo)
        upper += b*(v-upper)
        this.bands[0] += lo*lo
        this.bands[1] += (upper-lo)**2
        this.bands[2] += (v-upper)**2
      }
      for (let i=0;i<3;i++) this.bands[i]=Math.min(1,4*Math.sqrt(this.bands[i]/1024))
      return this.bands
    }
    this.analyser.getByteFrequencyData(this.bins)
    const hz = this.ctx.sampleRate / this.analyser.fftSize
    const edges = [40, 220, 2000, 9500]
    for (let i = 0; i < 3; i++) {
      const start = Math.max(1, Math.ceil(edges[i] / hz))
      const end = Math.min(this.bins.length, Math.ceil(edges[i+1] / hz))
      let energy = 0
      for (let k = start; k < end; k++) energy += (this.bins[k] / 255) ** 2
      this.bands[i] = Math.sqrt(energy / Math.max(1, end - start))
    }
    return this.bands
  }

  sync(playing, seconds, muted = false) {
    if (this.output) this.output.gain.value = muted ? 0 : 1
    if (!this.clip) return
    if (!playing) { this.stopSource(); return }
    if (this.source) return
    const node = this.ctx.createBufferSource()
    node.buffer = this.clip
    node.loop = true
    if (!this.output) {
      this.output = this.ctx.createGain()
      this.output.gain.value = muted ? 0 : 1
      this.output.connect(this.ctx.destination)
      this.analyser?.connect(this.output)
    }
    node.connect(this.analyser || this.output)
    node.start(0, seconds % this.clip.duration)
    this.source = node
  }

  stopSource() {
    if (!this.source) return
    this.source.stop()
    this.source.disconnect()
    this.source = null
  }

  close() {
    this.stopSource()
    if (this.stream) this.stream.getTracks().forEach(track => track.stop())
    if (this.mic) this.mic.disconnect()
    this.analyser?.disconnect()
    if (this.ctx.close) this.ctx.close()
  }
}
// Audio is optional. Unsupported or blocked audio must never block the card.
function ring(page, createContext) {
  if (page.data.muted) return
  try {
    const ctx = page.bell || (page.bell = createContext())
    ctx.resume?.()?.catch?.(()=>{})
    ;[523.25,659.25,783.99,1046.5].forEach((hz,i)=>{
      const start=ctx.currentTime+.24*i
      const tone=ctx.createOscillator(), envelope=ctx.createGain()
      tone.frequency.value=hz
      envelope.gain.setValueAtTime(0,start)
      envelope.gain.linearRampToValueAtTime(.054,start+.022)
      envelope.gain.exponentialRampToValueAtTime(.0001,start+1.65)
      tone.connect(envelope)
      envelope.connect(ctx.destination)
      tone.start(start)
      tone.stop(start+1.7)
    })
  } catch (_) { stopBell(page) }
}
function stopBell(page) {
  page.bell?.close?.()?.catch?.(()=>{})
  page.bell=null
}
module.exports = { ring, stopBell, tuning, Rhythm, demoBands, AudioInput }
