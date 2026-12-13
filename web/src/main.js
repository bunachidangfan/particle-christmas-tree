import './styles.css'
import { ThemeSpring, FramePacer } from './motion.mjs'
import { TreeScene } from './scene/TreeScene.js'
import { HeartbeatOverlay } from './scene/HeartbeatOverlay.js'
import {
  config, openingAt, duration, clamp, ramp, sample,
  Playback, QualityGuard, seekLabel, ring, stopBell, Rhythm, AudioInput, demoBands
} from './shared.js'

const { particleCount, playbackRate } = config
const openingMs = 310
const progressSteps = 400
const themes = { festive: [1, 0, 0], purple: [0, 1, 0], cyber: [0, 0, 1] }
const themeOrder = ['festive', 'purple', 'cyber']

const labels = {
  idle: ['播放贺卡', 'play'],
  playing: ['暂停', 'pause'],
  paused: ['继续播放', 'play'],
  finished: ['重播', 'replay']
}

const by = (id) => document.getElementById(id)
const dom = {
  screen: document.querySelector('.screen'),
  title: document.querySelector('.title'),
  canvas: by('scene'),
  heartbeat: by('heartbeat'),
  message: by('message'),
  caption: by('caption'),
  photoHint: by('photo-hint'),
  controls: by('controls'),
  gestureHint: document.querySelector('.gesture-hint'),
  openCard: by('open-card'),
  introMute: by('intro-mute'),
  modeToggle: by('mode-toggle'),
  play: by('play'),
  icon: by('icon'),
  label: by('label'),
  scatterToggle: by('scatter-toggle'),
  lightsToggle: by('lights-toggle'),
  drawer: by('lights-drawer'),
  plate: by('selection-plate'),
  progressWrap: by('progress-wrap'),
  progress: by('progress'),
  seekTip: by('seek-tip'),
  bloom: by('bloom'),
  quality: by('quality'),
  spin: by('spin'),
  muted: by('muted'),
  snow: by('snow'),
  audioMode: by('audio-mode'),
  chooseSong: by('choose-song'),
  musicFile: by('music-file'),
  audioStatus: by('audio-status'),
  choosePhotos: by('choose-photos'),
  resetPhotos: by('reset-photos'),
  photoFiles: by('photo-files'),
  photoStatus: by('photo-status'),
  styles: { festive: by('festive'), purple: by('purple'), cyber: by('cyber') }
}

const query = new URLSearchParams(location.search)
const mobile = matchMedia('(pointer:coarse)').matches || /Android|iPhone|iPad/i.test(navigator.userAgent)
if (mobile || !navigator.mediaDevices?.getUserMedia) {
  dom.audioMode.querySelector('[value="mic"]')?.remove()
}

const requested = query.get('style') === 'classic' ? 'festive' : query.get('style')
const initialStyle = Object.prototype.hasOwnProperty.call(themes, requested) ? requested : 'purple'
const numeric = (value, fallback, min, max) =>
  value != null && value !== '' && Number.isFinite(Number(value)) ? clamp(Number(value), min, max) : fallback

const state = {
  opened: false,
  opening: false,
  ready: false,
  error: '',
  mode: 'story', // 'story' | 'free'
  scattered: false,
  style: initialStyle,
  bloom: Math.round(100 * numeric(query.get('bloom'), 0.8, 0, 1.5)),
  particleLimit: Math.round(numeric(query.get('particles'), particleCount, 512, particleCount)),
  quality: 'auto',
  snow: true,
  spin: true,
  muted: query.get('audio') === 'off',
  reduced: false,
  audioMode: query.get('audio') === 'off' ? 'off' : 'demo',
  audioStatus: '',
  photoStatus: '',
  customPhotos: false,
  drawerOpen: false,
  buttonLabel: '播放贺卡',
  icon: 'play',
  progress: 0,
  caption: '',
  captionOpacity: 0,
  titleOpacity: 1,
  seekTip: '',
  seekTipLeft: 0,
  cardFocused: false
}

const playback = new Playback()
const qualityGuard = new QualityGuard()
let rhythm = new Rhythm()
let scene = null
let heartOverlay = null
let audio = null
let audioToken = 0
let bell = null
let hidden = false
let seekPreview = null
let idleSince = Date.now()
let idleTime = 0
let introOffset = 0
const theme = new ThemeSpring(themes[state.style])
const pacer = new FramePacer()
let interactiveUntil = 0
let framesRendered = 0
const wake = () => { interactiveUntil = performance.now() + 650 }
let lastStamp = 0
let rafId = null
let domReady = false
let ambientSec = 0
let storySec = 0
let storyTimeScale = 1
let storyFxFade = 1
let pausedByHide = false
let lastHeartHidden = true
let smoothFps = 60
const drawOptions = Object.assign({}, state, { reveal: 0, heartOpacity: 0, seeking: false })



function setData(patch) {
  Object.assign(state, patch)
  const all = !domReady
  const has = (...keys) => all || keys.some((k) => k in patch)
  domReady = true

  if (has('style')) {
    if (all) dom.plate.style.transform = `translateX(${themeOrder.indexOf(state.style) * 100}%)`
    dom.screen.classList.toggle('purple-theme', state.style === 'purple')
    dom.screen.classList.toggle('cyber-theme', state.style === 'cyber')
  }
  if (has('titleOpacity')) dom.title.style.opacity = state.titleOpacity
  if (has('error', 'ready')) {
    dom.message.classList.toggle('loading', !state.error && !state.ready)
    dom.message.textContent = state.error || (!state.ready ? '正在准备星尘动画…' : '')
  }
  if (has('caption')) dom.caption.textContent = state.caption
  if (has('captionOpacity')) dom.caption.style.opacity = state.captionOpacity
  if (has('cardFocused')) dom.photoHint.hidden = !state.cardFocused
  if (has('bloom')) dom.bloom.value = state.bloom
  if (has('quality')) dom.quality.value = state.quality
  if (has('spin')) dom.spin.checked = state.spin
  if (has('snow')) dom.snow.checked = state.snow
  if (has('muted')) {
    dom.muted.checked = state.muted
    dom.introMute.textContent = state.muted ? '已静音 · 点击开启声音' : '开场铃音已开启 · 点击静音'
    dom.introMute.setAttribute('aria-pressed', String(state.muted))
  }
  if (has('audioMode')) {
    dom.audioMode.value = state.audioMode
    dom.chooseSong.hidden = state.audioMode !== 'file'
  }
  if (has('audioStatus')) dom.audioStatus.textContent = state.audioStatus
  if (has('photoStatus')) dom.photoStatus.textContent = state.photoStatus
  if (has('customPhotos')) dom.resetPhotos.hidden = !state.customPhotos

  if (has('icon')) {
    dom.icon.className = 'icon icon-' + state.icon
    if (state.opened && !state.reduced) {
      dom.icon.animate?.([{ transform: 'scale(.7)' }, { transform: 'scale(1.06)', offset: 0.62 }, { transform: 'scale(1)' }], { duration: 250, easing: 'ease-out' })
    }
  }
  if (has('buttonLabel')) dom.label.textContent = state.buttonLabel

  if (has('mode', 'scattered', 'opened')) {
    const isFree = state.mode === 'free'
    dom.modeToggle.textContent = isFree ? '返回贺卡' : '自由赏树'
    dom.modeToggle.classList.toggle('in-free', isFree)
    dom.play.hidden = isFree
    dom.scatterToggle.hidden = !isFree
    dom.progressWrap.hidden = isFree
    dom.scatterToggle.textContent = state.scattered ? '聚成圣诞树' : '散开星海'
    dom.scatterToggle.classList.toggle('scattered', state.scattered)
  }

  if (has('progress')) {
    dom.progress.value = state.progress
    dom.progress.style.setProperty('--played', `${(100 * state.progress) / progressSteps}%`)
  }
  if (has('seekTip', 'seekTipLeft')) {
    dom.seekTip.textContent = state.seekTip
    dom.seekTip.style.left = `${state.seekTipLeft}%`
    dom.seekTip.classList.toggle('visible', Boolean(state.seekTip))
  }

  if (has('ready', 'opened', 'opening')) {
    const hideOpener = state.opened && !state.opening
    dom.openCard.disabled = !state.ready
    dom.openCard.classList.toggle('opening', state.opening)
    dom.openCard.hidden = hideOpener
    dom.controls.classList.toggle('active', state.opened)
    dom.controls.classList.toggle('launching', state.opening)
    dom.play.disabled = !state.ready
    dom.modeToggle.disabled = !state.opened
    dom.lightsToggle.disabled = !state.ready
    dom.progress.disabled = !state.ready || !state.opened
  }

  if (has('drawerOpen')) {
    dom.lightsToggle.setAttribute('aria-expanded', String(state.drawerOpen))
    dom.drawer.setAttribute('aria-hidden', String(!state.drawerOpen))
    dom.drawer.inert = !state.drawerOpen
    dom.drawer.classList.toggle('expanded', state.drawerOpen)
    dom.gestureHint.style.visibility = state.drawerOpen ? 'hidden' : 'visible'
    if (!state.drawerOpen) {
      by('advanced').open = false
      dom.drawer.scrollTop = 0
    }
  }
  if (has('style', 'ready', 'drawerOpen')) {
    for (const key of themeOrder) {
      const btn = dom.styles[key]
      const selected = state.style === key
      btn.classList.toggle('selected', selected)
      btn.setAttribute('aria-pressed', String(selected))
      btn.disabled = !state.ready || !state.drawerOpen
    }
  }
}

const bellHolder = {
  get data() { return state },
  get bell() { return bell },
  set bell(v) { bell = v }
}

function openCard() {
  if (!state.ready || state.opened) return
  setData({ opened: true, opening: true, drawerOpen: false })
  togglePlayback()
  setTimeout(() => setData({ opening: false }), openingMs)
}

function togglePlayback() {
  if (!scene || !state.ready || !state.opened) return
  const now = Date.now()
  if (playback.state === 'idle') introOffset = ((now - idleSince) / 1000) % duration
  if (playback.state === 'finished') {
    introOffset = 0
    scene.resetEffects()
    scene.lastPhase = null
    scene.spinPhase = 0
    scene.resetCamera()
    rhythm = new Rhythm()
  }
  if (['idle', 'finished'].includes(playback.state)) {
    ring(bellHolder, () => new (window.AudioContext || window.webkitAudioContext)())
  }
  if (playback.state === 'playing') stopBell(bellHolder)
  playback.toggle(now)
  syncControls(playback.time, state.titleOpacity)
}

function syncControls(time, titleOpacity = 1) {
  const [buttonLabel, icon] = labels[playback.state]
  const sc = state.mode === 'story' ? sample(time) : { caption: '', captionOpacity: 0 }
  const next = {
    buttonLabel,
    icon,
    progress: Math.round((time / duration) * progressSteps),
    caption: sc.caption,
    captionOpacity: Math.round(sc.captionOpacity * 20) / 20,
    titleOpacity
  }
  const patch = {}
  for (const [k, v] of Object.entries(next)) {
    if (v !== state[k]) patch[k] = v
  }
  if (Object.keys(patch).length) setData(patch)
}

async function selectAudio(mode, readFile) {
  const token = ++audioToken
  audio?.close()
  audio = null
  rhythm = new Rhythm()
  setData({
    audioMode: mode,
    audioStatus: mode === 'file' ? '正在读取音乐…' : mode === 'mic' ? '正在连接麦克风…' : ''
  })
  if (mode === 'off' || mode === 'demo') return
  let input
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)()
    input = new AudioInput(ctx)
    ctx.resume?.()?.catch?.(() => {})
    if (mode === 'mic') {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      input.stream = stream
      if (token === audioToken) {
        input.mic = ctx.createMediaStreamSource(stream)
        input.mic.connect(input.analyser)
      }
    } else {
      const bytes = await readFile()
      if (token !== audioToken) { input.close(); return }
      input.clip = await new Promise((resolve, reject) => {
        const res = ctx.decodeAudioData(bytes, resolve, reject)
        if (res?.then) res.then(resolve, reject)
      })
    }
    if (token !== audioToken) { input.close(); return }
    audio = input
    setData({ audioStatus: mode === 'mic' ? '麦克风已连接' : '音乐已就绪' })
  } catch (err) {
    input?.close()
    if (token !== audioToken) return
    const msg = String(err.message || err)
    setData({
      audioMode: 'off',
      audioStatus: /cancel/i.test(msg)
        ? ''
        : mode === 'mic'
          ? '麦克风未连接，请检查权限或选择音乐。'
          : '音乐读取失败，请尝试 MP3 或 WAV。'
    })
  }
}

function chooseStyle(style) {
  if (!themes[style] || style === state.style) return
  theme.select(themes[style])
  setData({ style })
  const url = new URL(location.href)
  url.searchParams.set('style', style === 'festive' ? 'classic' : style)
  history.replaceState(null, '', url)
}

function previewSeekVal(val) {
  stopBell(bellHolder)
  audio?.stopSource()
  scene?.resetEffects()
  seekPreview = clamp((duration * val) / progressSteps, 0, duration)
  setData({
    seekTip: seekLabel(seekPreview),
    seekTipLeft: clamp((seekPreview / duration) * 100, 10, 90)
  })
}

function finishSeekVal(val) {
  stopBell(bellHolder)
  const time = val == null ? seekPreview : (duration * val) / progressSteps
  seekPreview = null
  if (state.seekTip) setData({ seekTip: '' })
  if (time == null) return
  audio?.stopSource()
  scene?.resetEffects()
  playback.seek(time, Date.now())
}

const shots = config.shots
const firstHeart = shots.findIndex((s) => s[1] === 'heart')
const heartStart = firstHeart > 0 ? shots[firstHeart - 1][0] : Infinity
const heartEnd = firstHeart > 0 ? shots.slice(firstHeart).find((s) => s[1] !== 'heart')?.[0] : heartStart

function tick(stamp) {
  rafId = requestAnimationFrame(tick)
  if (hidden || !scene) return
  const isFree = state.mode === 'free'
  const isIdle = !isFree && playback.state === 'idle'
  const live = isFree || playback.state === 'playing' || seekPreview != null ||
    theme.moving || scene.userOrbiting || scene.resettingCamera || stamp < interactiveUntil
  const previousFps = pacer.fps
  if (!pacer.due(stamp, live ? 60 : 30)) return
  framesRendered++
  const now = Date.now()
  const deltaMs = lastStamp ? stamp - lastStamp : 16.7
  lastStamp = stamp
  const dt = Math.min(0.1, Math.max(0.001, deltaMs / 1000))
  if (deltaMs > 1 && deltaMs < 250) {
    smoothFps += (1000 / deltaMs - smoothFps) * 0.08
  }

  // 仅在全速渲染时评估性能，节能限帧不触发自动降档。
  if (live && previousFps === 60 && deltaMs < 400) {
    scene.slow = qualityGuard.sample(deltaMs, now)
  }
  const time = isFree ? playback.time : (seekPreview ?? playback.tick(now))
  idleTime = isIdle ? ((now - idleSince) / 1000) % duration : 0
  const seconds = time / playbackRate
  const { reveal, lighting, flash } = openingAt(seconds, state.opened, state.reduced)

  const active = isFree || (seekPreview == null && (isIdle || playback.state === 'playing'))

  // 双时钟：氛围时钟持续流动（雪花/星空/流星），剧情时钟通过 180ms 缓动平滑停驻（树/挂件/拍立得/星尘）
  ambientSec += dt
  const targetScale = active ? 1 : 0
  if (state.reduced) {
    storyTimeScale = targetScale
  } else {
    storyTimeScale += (targetScale - storyTimeScale) * (1 - Math.exp(-dt * 15))
    if (Math.abs(storyTimeScale - targetScale) < 0.003) storyTimeScale = targetScale
  }
  const storyDt = dt * storyTimeScale
  storySec += storyDt

  // 暂停时将剧情烟花在约 0.35s 内平滑淡出，杜绝定格线条挂在天上
  const targetFxFade = (isFree || (playback.state === 'playing' && seekPreview == null)) ? 1 : 0
  const fxSpeed = targetFxFade > storyFxFade ? 5.5 : 3.2
  storyFxFade += (targetFxFade - storyFxFade) * (1 - Math.exp(-dt * fxSpeed))
  if (Math.abs(storyFxFade - targetFxFade) < 0.005) storyFxFade = targetFxFade

  audio?.sync(active && (!isIdle || isFree), isFree ? ambientSec : seconds, state.muted)
  if (active) {
    const sampleTime = isFree ? ambientSec : (isIdle ? idleTime : seconds)
    const bands = audio ? audio.sample(sampleTime) : (state.audioMode === 'demo' ? demoBands(sampleTime) : [0, 0, 0])
    rhythm.update(bands, dt)
  }

  if (theme.moving) {
    const [, purple, ice] = theme.advance(dt, state.reduced)
    dom.plate.style.transform = `translateX(${100 * (purple + 2 * ice)}%)`
  }
  const currentTheme = theme.value
  const inHeart = !isFree && time >= heartStart && time < heartEnd
  if (lastHeartHidden !== !inHeart) {
    lastHeartHidden = !inHeart
    dom.heartbeat.hidden = lastHeartHidden
  }
  let heartOpacity = 0
  const titleOpacity = isIdle ? 1 : 0
  if (inHeart) {
    heartOverlay ||= new HeartbeatOverlay(dom.heartbeat)
    const opacity = ramp(time, heartStart, heartStart + 0.55) * (1 - ramp(time, heartEnd - 0.55, heartEnd))
    dom.heartbeat.style.opacity = opacity
    heartOverlay.draw((time - heartStart) / playbackRate, state.reduced, currentTheme)
    heartOpacity = opacity * 0.86
  } else if (heartOverlay) {
    heartOverlay.previous = null
  }

  Object.assign(drawOptions, state)
  drawOptions.reveal = reveal
  drawOptions.heartOpacity = heartOpacity
  drawOptions.seeking = seekPreview != null

  scene.draw({
    time,
    idleTime: idleTime + introOffset,
    ambientSec,
    storySec,
    theme: currentTheme,
    lighting,
    flash,
    options: drawOptions,
    rhythm,
    storyDt,
    uiDt: dt,
    storyFxFade
  })

  if (state.cardFocused !== (scene.gallery.selectedIndex >= 0)) {
    setData({ cardFocused: scene.gallery.selectedIndex >= 0 })
  }
  syncControls(time, titleOpacity)
}

function init() {
  try {
    scene = new TreeScene(dom.canvas, () => {})
    const resize = () => {
      const { width, height } = dom.canvas.getBoundingClientRect()
      if (width && height) scene.resize(width, height, devicePixelRatio)
    }
    window.addEventListener('resize', resize)
    resize()
    setData({ ready: true, error: '' })
    wake()
    rafId = requestAnimationFrame(tick)
  } catch (err) {
    console.error(err)
    setData({
      ready: false,
      error: '3D 动画无法启动，请使用支持 WebGL 的现代浏览器（如 Chrome、Edge 或 Safari）打开。'
    })
  }
}

// 暂停时仍即时响应相机、点按和设置。
for (const event of ['pointerdown', 'pointerup', 'wheel', 'input', 'keydown']) {
  window.addEventListener(event, wake, { passive: true, capture: true })
}
by('advanced').addEventListener('toggle', e => {
  if (e.target.open && dom.drawer.scrollHeight > dom.drawer.clientHeight) dom.drawer.scrollTop = e.target.offsetTop - 8
  else dom.drawer.scrollTop = 0
})

// 绑定 UI 交互
dom.openCard.onclick = () => {
  openCard()
  if (query.get('audio') === 'mic' && !mobile && dom.audioMode.querySelector('[value="mic"]')) {
    selectAudio('mic')
  }
}
dom.introMute.onclick = () => {
  const muted = !state.muted
  if (muted) stopBell(bellHolder)
  setData({ muted })
}
dom.play.onclick = togglePlayback
let wasPlayingBeforeFree = false
dom.modeToggle.onclick = () => {
  const next = state.mode === 'story' ? 'free' : 'story'
  if (next === 'free') {
    wasPlayingBeforeFree = playback.state === 'playing'
    playback.pause(Date.now())
    scene?.gallery.clearSelection()
    setData({ mode: 'free', scattered: false, caption: '', captionOpacity: 0 })
  } else {
    scene?.gallery.clearSelection()
    setData({ mode: 'story', scattered: false })
    if (wasPlayingBeforeFree && playback.state === 'paused') togglePlayback()
  }
}
dom.scatterToggle.onclick = () => {
  setData({ scattered: !state.scattered })
}
dom.lightsToggle.onclick = () => setData({ drawerOpen: !state.drawerOpen })
for (const key of themeOrder) dom.styles[key].onclick = () => chooseStyle(key)

dom.bloom.oninput = (e) => setData({ bloom: clamp(e.target.valueAsNumber, 0, 150) })
dom.quality.onchange = (e) => setData({ quality: e.target.value })
dom.spin.onchange = (e) => setData({ spin: e.target.checked })
dom.snow.onchange = (e) => setData({ snow: e.target.checked })
dom.muted.onchange = (e) => {
  if (e.target.checked) stopBell(bellHolder)
  setData({ muted: e.target.checked })
}

const pickMusic = () => { dom.musicFile.value = ''; dom.musicFile.click() }
dom.chooseSong.onclick = pickMusic
dom.audioMode.onchange = (e) => {
  if (e.target.value === 'file') {
    e.target.value = state.audioMode
    pickMusic()
  } else {
    selectAudio(e.target.value)
  }
}
dom.musicFile.onchange = () => {
  const file = dom.musicFile.files?.[0]
  if (file) selectAudio('file', () => file.arrayBuffer())
}

// 本地自定义拍立得换图（纯浏览器内存预览）
dom.choosePhotos.onclick = () => { dom.photoFiles.value = ''; dom.photoFiles.click() }
dom.photoFiles.onchange = async () => {
  if (!scene || !dom.photoFiles.files?.length) return
  setData({ photoStatus: '正在载入照片…' })
  try {
    const count = await scene.gallery.setCustomFiles(dom.photoFiles.files)
    setData({
      customPhotos: count > 0,
      photoStatus: count ? `已替换 ${count} 张拍立得照片（仅本地预览）` : '未读取到有效图片'
    })
  } catch {
    setData({ photoStatus: '照片读取失败，请选择 JPG / PNG / WebP 图片。' })
  }
}
dom.resetPhotos.onclick = () => {
  scene?.gallery.resetDefaultImages()
  setData({ customPhotos: false, photoStatus: '已恢复默认插画' })
}

// 进度条拖拽与同步
let seekPointer
function previewPointer(e) {
  const { left, width } = dom.progress.getBoundingClientRect()
  const frac = clamp((e.clientX - left - 6) / Math.max(1, width - 12), 0, 1)
  previewSeekVal(Math.round(frac * progressSteps))
}
dom.progress.addEventListener('input', () => previewSeekVal(dom.progress.valueAsNumber))
dom.progress.addEventListener('change', () => finishSeekVal(dom.progress.valueAsNumber))
dom.progress.addEventListener('pointerdown', (e) => {
  if (dom.progress.disabled || e.button !== 0 || seekPointer !== undefined) return
  e.preventDefault()
  seekPointer = e.pointerId
  dom.progress.classList.add('dragging')
  dom.progress.focus({ preventScroll: true })
  dom.progress.setPointerCapture(seekPointer)
  previewPointer(e)
})
dom.progress.addEventListener('pointermove', (e) => {
  if (e.pointerId === seekPointer) previewPointer(e)
})
function endSeek(e) {
  if (e.pointerId !== seekPointer) return
  if (e.type === 'pointerup') previewPointer(e)
  seekPointer = undefined
  dom.progress.classList.remove('dragging')
  if (seekPreview != null) finishSeekVal(null)
}
dom.progress.addEventListener('pointerup', endSeek)
dom.progress.addEventListener('pointercancel', endSeek)
dom.progress.addEventListener('lostpointercapture', endSeek)

// 画布点击（拾取拍立得 / 放烟花 / 双击复位 / 点击空白自动收起抽屉）
let downPos = null
let lastTapTime = 0
let lastTapPos = null
let tapTimer = null

dom.canvas.addEventListener('pointerdown', (e) => {
  if (e.button !== 0) return
  if (state.drawerOpen) {
    setData({ drawerOpen: false })
    downPos = null
    return
  }
  downPos = { x: e.clientX, y: e.clientY, t: Date.now() }
})
dom.canvas.addEventListener('pointerup', (e) => {
  if (!downPos || !scene) return
  const dist = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y)
  const elapsed = Date.now() - downPos.t
  downPos = null
  if (dist > 7 || elapsed > 320) return

  const now = Date.now()
  if (lastTapPos && now - lastTapTime < 280 && Math.hypot(e.clientX - lastTapPos.x, e.clientY - lastTapPos.y) < 32) {
    clearTimeout(tapTimer)
    lastTapPos = null
    scene.resetCamera()
    return
  }
  lastTapTime = now
  lastTapPos = { x: e.clientX, y: e.clientY }
  clearTimeout(tapTimer)
  tapTimer = setTimeout(() => {
    lastTapPos = null
    scene.launchAtScreen(e.clientX, e.clientY)
  }, 240)
})

// 键盘快捷键
window.addEventListener('keydown', (e) => {
  if (e.altKey || e.ctrlKey || e.metaKey || e.target.closest?.('input,select,textarea,[contenteditable]')) return
  if (e.key === 'Escape') {
    if (scene?.gallery.selectedIndex >= 0) scene.gallery.clearSelection()
    else if (state.drawerOpen) setData({ drawerOpen: false })
  } else if (e.code === 'Space' && !e.target.closest('summary, [role="switch"]')) {
    if (e.target.closest?.('button') && e.target.closest('button').id !== 'play') return
    e.preventDefault()
    if (!e.repeat) {
      if (!state.opened) dom.openCard.click()
      else if (state.mode === 'story') togglePlayback()
      else setData({ scattered: !state.scattered })
    }
  } else if (state.opened && state.mode === 'story' && ['ArrowLeft', 'ArrowRight'].includes(e.key)) {
    e.preventDefault()
    const target = clamp(playback.time + (e.key === 'ArrowLeft' ? -2 : 2) * playbackRate, 0, duration)
    finishSeekVal((target / duration) * progressSteps)
  }
})

// 减少动态效果与可见性联动
const motion = matchMedia('(prefers-reduced-motion: reduce)')
function applyMotion() {
  setData({ reduced: motion.matches, snow: !motion.matches, spin: !motion.matches })
}
motion.addEventListener('change', applyMotion)
document.addEventListener('visibilitychange', () => {
  hidden = document.hidden
  lastStamp = 0
  pacer.next = 0
  if (hidden) {
    pausedByHide = playback.state === 'playing'
    stopBell(bellHolder)
    audio?.stopSource()
    playback.pause(Date.now())
  } else if (pausedByHide) {
    pausedByHide = false
    lastStamp = 0
    if (playback.state === 'paused' && state.mode === 'story') {
      playback.toggle(Date.now())
      syncControls(playback.time, state.titleOpacity)
    }
  }
})

if (query.has('debug')) {
  window.previewState = () => {
    const stats = scene?.getRenderStats() || { drawCalls: 0, triangles: 0 }
    return {
      ...state,
      time: playback.time,
      theme: theme.value.slice(),
      framesRendered,
      snowCount: scene?.atmosphere.snowPoints.visible ? scene.atmosphere.snowPoints.geometry.drawRange.count : 0,
      fireworkVertices: scene?.atmosphere.fireworkLines.geometry.drawRange.count ?? 0,
      targetFps: pacer.fps,
      low: Boolean(scene?.low),
      dpr: scene?.pixelRatio,
      fps: Math.round(smoothFps),
      drawCalls: stats.drawCalls,
      triangles: stats.triangles,
      selectedCard: scene?.gallery.selectedIndex ?? -1
    }
  }
}

applyMotion()
init()
