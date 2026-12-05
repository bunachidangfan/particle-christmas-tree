import { Heartbeat } from './heartbeat.js'
import Renderer from './renderer.js'
import { openingAt, tapScene, cancelTap, duration, clamp, ramp, sample, Playback } from './timeline.js'
import { ring, stopBell, Rhythm, AudioInput, demoBands } from './rhythm.js'
import config from './config.js'
const {particleCount, playbackRate} = config
const openingMs = 310
const progressSteps = 400
const drawerTravel = 56
const themeMs = 230
const themes = { festive: [1, 0, 0], purple: [0, 1, 0], cyber: [0, 0, 1] }

const labels = {
  idle: ['播放贺卡', 'play'],
  playing: ['暂停', 'pause'],
  paused: ['继续播放', 'play'],
  finished: ['重播', 'replay']
}

export default {
  data: {
    opened: false,
    opening: false,
    topInset: 20,
    ready: false,
    error: '',
    caption: '',
    captionOpacity: 0,
    style: 'purple', muted: false, reduced: false,
    styleIndex: 1,
    quality: 'auto', snow: true, spin: true, bloom: 80, particleLimit: particleCount,
    audioMode: 'demo', audioStatus: '', drawerOpen: false,
    drawerDragging: false,
    drawerOffset: drawerTravel,
    drawerOpacity: 0,
    buttonLabel: '播放贺卡',
    progress: 0,
    progressSteps,
    icon: 'play'
  },

  onLoad(query = {}) {
    this.rhythm = new Rhythm()
    this.audioToken = 0
    const requested = query.style === 'classic' ? 'festive' : query.style
    const style = Object.prototype.hasOwnProperty.call(themes,requested) ? requested : this.data.style
    const numeric = (value, fallback, min, max) => value != null && value !== '' && Number.isFinite(Number(value))
      ? clamp(Number(value),min,max) : fallback
    this.setData({ muted:query.audio === 'off', style, styleIndex:Object.keys(themes).indexOf(style),
      bloom:Math.round(100*numeric(query.bloom,0.8,0,1.5)),
      particleLimit:Math.round(numeric(query.particles,particleCount,512,particleCount)),
      audioMode:query.audio === 'off' ? 'off' : 'demo' })
    this.playback = new Playback()
    this.idleSince = Date.now()
    this.introOffset = 0
    this.orbitAngle = 0
    this.themeFrom = this.themeTo = themes[this.data.style]
    this.themeSince = 0
    this.setData({topInset:8})
  },

  onReady() {
    try {
      this.canvas = document.getElementById('scene')
      const text = document.createElement('canvas')
      text.width=512
      text.height=128
      this.renderer=new Renderer(this.canvas,text,true)
      this.renderer.onTextureReady=()=>this.render()
      this.setData({ready:true,error:''})
      this.onResize()
    } catch(error) { this.showRenderError(error) }
  },

  onShow() {
    this.hidden = false
    if (this.renderer) {
      if (this.playback.state === 'idle') this.idleSince = Date.now() - (this.idleTime || 0) * 1000
      this.render()
    }
  },

  onHide() {
    cancelTap(this)
    stopBell(this)
    this.hidden = true
    this.lastDraw = 0
    if (this.audio?.stream || this.micPending) this.selectAudio("off")
    this.audio?.stopSource()
    const now = Date.now()
    if (this.seekPreview != null) {
      this.playback.seek(this.seekPreview, now)
      this.seekPreview = null
    }
    this.playback.pause(now)
    this.syncControls()
    this.cancelFrame()
  },

  onResize() {
    if (!this.renderer) return
    const {width,height}=this.canvas.getBoundingClientRect()
    if (width && height) this.renderer.resize(width,height,devicePixelRatio)
    this.render()
  },

  onUnload() {
    cancelTap(this)
    stopBell(this)
    this.destroyed = true
    this.audioToken++
    this.audio?.close()
    clearTimeout(this.openingTimer)
    this.cancelFrame()
    if (this.renderer) this.renderer.dispose()
    this.renderer = null
  },

  showRenderError(error) {
    if (error) console.error(error)
    this.cancelFrame()
    this.setData({ ready: false, error: '动画无法启动，请使用支持 WebGL 的现代浏览器（如最新版 Chrome、Safari 或 Edge）重新打开。' })
  },

  openCard() {
    if (!this.data.ready || this.data.opened) return
    this.setData({ opened: true, opening: true })
    this.togglePlayback()
    this.openingTimer = setTimeout(() => this.setData({ opening: false }), openingMs)
  },

  togglePlayback() {
    if (!this.renderer || !this.data.ready || !this.data.opened) return
    const now = Date.now()
    if (this.playback.state === 'idle') this.introOffset = (now - this.idleSince) / 1000 % duration
    if (this.playback.state === 'finished') {
      this.introOffset = 0
      this.orbitAngle = 0
      this.renderer.resetEffects()
      this.renderer.lastPhase = null
      this.renderer.spinPhase = 0
      this.renderer.zoom = 1
      this.rhythm = new Rhythm()
    }
    if (['idle','finished'].includes(this.playback.state)) ring(this,()=>new (window.AudioContext || window.webkitAudioContext)())
    if (this.playback.state==='playing') stopBell(this)
    cancelTap(this)
    this.playback.toggle(now)
    this.cancelFrame()
    this.render()
  },

  setOption(key,value) {
    if (key === 'bloom') value = clamp(Number(value),0,150)
    else if (key === 'quality' && !['auto','low','high'].includes(value)) return
    else if (!['bloom','quality','snow','spin','muted','reduced'].includes(key)) return
    if (key==='muted' && value) stopBell(this)
    if (key==='reduced') this.renderer?.resetEffects()
    this.setData({[key]:value})
    this.render()
  },

  async selectAudio(mode, readFile) {
    const token = ++this.audioToken
    this.audio?.close()
    this.audio = null
    this.micPending = mode === 'mic'
    this.rhythm = new Rhythm()
    this.setData({audioMode:mode, audioStatus:mode === 'file' ? '正在读取音乐…' : mode === 'mic' ? '正在连接麦克风…' : ''})
    if (mode === 'off' || mode === 'demo') { this.render(); return }
    let input
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)()
      try { input = new AudioInput(ctx) } catch (err) { ctx.close?.(); throw err }
      const resumed = ctx.resume?.()
      if (resumed?.catch) resumed.catch(()=>{})
      if (mode === 'mic') {
        const stream = await this.requestMic()
        input.stream = stream
        if (token === this.audioToken) {
          input.mic = ctx.createMediaStreamSource(stream)
          input.mic.connect(input.analyser)
        }
      } else {
        const bytes = await readFile()
        if (token !== this.audioToken) { input.close(); return }
        input.clip = await new Promise((resolve,reject) => {
          const result = ctx.decodeAudioData(bytes,resolve,reject)
          if (result?.then) result.then(resolve,reject)
        })
      }
      if (token !== this.audioToken) { input.close(); return }
      this.audio = input
      this.setData({audioStatus: mode === 'mic' ? '麦克风已连接' : '音乐已就绪'})
    } catch (err) {
      input?.close()
      if (token !== this.audioToken) return
      const msg = String(err.errMsg || err.message || err)
      this.setData({audioMode:'off',audioStatus:/cancel/i.test(msg) ? '' :
        mode === 'mic' ? '麦克风未连接，请检查权限或选择音乐。' : '音乐读取失败，请尝试 MP3 或 WAV。'})
    }
    this.micPending = false
    this.render()
  },

  sceneStart(e) {
    if (!this.renderer) return
    const points = e.touches
    if (points.length >= 2) {
      this.gesture = { pinch:true, distance:Math.max(1,Math.hypot(points[0].x-points[1].x,points[0].y-points[1].y)), zoom:this.renderer.zoom }
    } else if (points.length === 1) {
      this.gesture = { x:points[0].x,y:points[0].y,last:points[0].x,start:Date.now(),drag:false }
    }
  },

  sceneMove(e) {
    const g = this.gesture, points = e.touches
    if (!g || !points.length) return
    if (g.pinch && points.length >= 2) {
      this.renderer.zoom = clamp(g.zoom*Math.hypot(points[0].x-points[1].x,points[0].y-points[1].y)/g.distance,0.7,1.6)
      this.render()
    } else if (!g.pinch) {
      const {x,y} = points[0]
      if (Math.hypot(x-g.x,y-g.y)>7) g.drag = true
      if (g.drag) {
        this.rotateView((x-g.last)*2*Math.PI/Math.min(800,this.renderer.width))
        g.last = x
      }
    }
  },

  sceneEnd(e) {
    const g = this.gesture
    if (!g) return
    if (g.pinch && e.touches?.length) {
      this.sceneStart(e)
      // A remaining finger can continue orbiting, but lifting it is never a tap.
      this.gesture.drag = true
      return
    }
    const p = e.changedTouches?.[0]
    if (p && !g.pinch && !g.drag && Date.now()-g.start < 300 && Math.hypot(p.x-g.x,p.y-g.y)<=7) {
      tapScene(this,p.x,p.y)
    }
    this.gesture = null
  },

  cancelGesture() { this.gesture = null },

  chooseStyle(event) {
    if (!this.data.ready) return
    const style = event.currentTarget.dataset.style
    if (!themes[style] || style === this.data.style) return
    const now = Date.now()
    this.themeFrom = this.themeAt(now)
    this.themeTo = themes[style]
    this.themeSince = now
    this.setData({ style, styleIndex: Object.keys(themes).indexOf(style) })
    this.render()
  },

  rotateView(deltaRadians) {
    if (!this.renderer?.canOrbit || this.hidden) return
    const angle = this.orbitAngle + deltaRadians
    // Keep the shortest route back to the front for the next photo cue.
    this.orbitAngle = Math.atan2(Math.sin(angle), Math.cos(angle))
    this.render()
  },

  themeAt(now) {
    const blend = ramp(now, this.themeSince, this.themeSince + themeMs)
    return this.themeFrom.map((value, index) => value + (this.themeTo[index] - value) * blend)
  },

  settleDrawer(open) {
    this.setData({ drawerOpen: open, drawerDragging: false,
      drawerOffset: open ? 0 : drawerTravel, drawerOpacity: open ? 1 : 0 })
  },

  toggleDrawer() {
    if (Date.now() - (this.drawerReleasedAt || 0) < 240) return
    this.settleDrawer(!this.data.drawerOpen)
  },

  startDrawer(event) {
    this.drawerTouch = event.touches[0].clientY
    this.drawerOrigin = this.data.drawerOffset
  },

  moveDrawer(event) {
    if (this.drawerTouch == null) return
    const delta = event.touches[0].clientY - this.drawerTouch
    if (!this.data.drawerDragging && Math.abs(delta) < 5) return
    const raw = this.drawerOrigin + delta
    const limit = clamp(raw, 0, drawerTravel)
    const offset = limit + (raw - limit) / (3 + Math.abs(raw - limit) / 28)
    this.setData({ drawerDragging: true, drawerOffset: offset,
      drawerOpacity: clamp(1 - offset / drawerTravel) })
  },

  endDrawer() {
    this.drawerTouch = null
    if (!this.data.drawerDragging) return
    this.drawerReleasedAt = Date.now()
    this.settleDrawer(this.data.drawerOffset < drawerTravel / 2)
  },

  seekBy(seconds) {
    const target=this.playback.time+seconds*playbackRate
    this.finishSeek({detail:{value:target/duration*progressSteps}})
  },

  previewSeek(event) {
    cancelTap(this)
    stopBell(this)
    this.audio?.stopSource()
    this.renderer?.resetEffects()
    this.seekPreview = duration * event.detail.value / progressSteps
    this.cancelFrame()
    this.render()
  },

  finishSeek(event) {
    cancelTap(this)
    stopBell(this)
    const value = event.detail?.value
    const time = value == null ? this.seekPreview : duration * value / progressSteps
    if (time == null) return
    this.seekPreview = null
    this.audio?.stopSource()
    this.renderer?.resetEffects()
    this.playback.seek(time, Date.now())
    this.render()
  },

  render() {
    if (this.hidden || !this.renderer) return
    const now = Date.now()
    const time = this.seekPreview ?? this.playback.tick(now)
    const isIdle = this.playback.state === 'idle'
    this.idleTime = isIdle ? (now - this.idleSince) / 1000 % duration : 0
    const intro = this.introOffset
    const seconds = time / playbackRate
    const reduced = Boolean(this.reduced || this.data.reduced)
    const {reveal,lighting,flash} = openingAt(seconds,this.data.opened,reduced)
    const pointerDt = Math.min(.1,(now-(this.lastInteraction || now))/1000)
    this.lastInteraction = now
    const interacting = now < this.effectUntil || now < this.hoverUntil
    const options = {...this.data, reduced, reveal, pointerDt}
    if (reduced) Object.assign(options,{particleLimit:Math.min(2600,this.data.particleLimit),snow:false,spin:false})
    const active = this.seekPreview == null && (isIdle || this.playback.state === 'playing')
    const dt = active && this.lastDraw ? Math.min(0.12,(now-this.lastDraw)/1000) : 0
    const effectDt = active ? dt : (now<this.effectUntil ? pointerDt : 0)
    this.lastDraw = active ? now : 0
    this.audio?.sync(active && !isIdle,seconds,this.data.muted)
    if (dt > 0) {
      const bands = this.audio ? this.audio.sample(seconds) : this.data.audioMode === 'demo' ? demoBands(isIdle ? this.idleTime : seconds) : [0,0,0]
      this.rhythm.update(bands,dt)
    }
    const shots = config.shots
    const firstHeart = shots.findIndex(shot => shot[1] === 'heart')
    const start = firstHeart > 0 ? shots[firstHeart-1][0] : Infinity
    const end = firstHeart > 0 ? shots.slice(firstHeart).find(shot => shot[1] !== 'heart')?.[0] : start
    const inHeart = time >= start && time < end
    const layer = document.getElementById('heartbeat')
    layer.hidden = !inHeart
    if (inHeart) {
      this.heart ||= new Heartbeat(layer)
      const opacity = ramp(time,start,start+.55)*(1-ramp(time,end-.55,end))
      layer.style.opacity = opacity
      this.heart.draw((time-start)/playbackRate,reduced,this.themeAt(now))
      options.heartOpacity = opacity
    } else if (this.heart) this.heart.previous = null
    this.renderer.draw(time,this.idleTime+intro,this.themeAt(now),lighting,flash,this.orbitAngle,options,this.rhythm,effectDt)
    if (inHeart) this.renderer.canOrbit=false
    this.syncControls(time)
    const themeMoving = this.themeSince > 0 && now < this.themeSince + themeMs
    if (this.frame == null && (interacting || themeMoving || (this.seekPreview == null && (isIdle || this.playback.state === 'playing')))) {
      this.frame = this.canvas.requestAnimationFrame(() => {
        const stamp = Date.now()
        if (this.previousFrame && stamp-this.previousFrame < 400) {
          this.frameMs = (this.frameMs || 16.7)*0.94+(stamp-this.previousFrame)*0.06
          this.badFrames = this.frameMs > 20 ? (this.badFrames || 0)+1 : 0
          if (this.badFrames > 25) this.renderer.slow = true
          if (this.frameMs < 16) this.renderer.slow = false
        }
        this.previousFrame = stamp
        this.frame = null
        this.render()
      })
    }
  },

  syncControls(time = this.playback.time) {
    const { state } = this.playback
    const [buttonLabel, icon] = labels[state]
    const scene = sample(time)
    const next = {
      buttonLabel,
      progress: Math.round(time / duration * progressSteps),
      icon,
      caption: scene.caption,
      captionOpacity: Math.round(scene.captionOpacity * 20) / 20
    }
    const patch = {}
    Object.keys(next).forEach((key) => {
      if (next[key] !== this.data[key]) patch[key] = next[key]
    })
    if (Object.keys(patch).length) this.setData(patch)
  },

  cancelFrame() {
    if (this.frame == null) return
    this.canvas.cancelAnimationFrame(this.frame)
    this.frame = null
  }
}
