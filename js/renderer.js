import config from './config.js'
import { buildFigures, ribbonPoint } from './geometry.js'
import { duration, mix, ramp, sample, photoFocus } from './timeline.js'
import * as shaders from './shaders.js'

import { Gifts, shader as giftShader } from './gifts.js'
import * as fireworks from './fireworks.js'
import { tuning } from './rhythm.js'
const TAU = Math.PI * 2
const heartStart = config.shots[config.shots.findIndex(row=>row[1]==='heart')-1][0]

function pipeline(gl, source, attributes, uniforms) {
  const program = gl.createProgram()
  const parts = [[gl.VERTEX_SHADER, source.vertex], [gl.FRAGMENT_SHADER, source.fragment]]
  for (const [type, text] of parts) {
    const shader = gl.createShader(type)
    gl.shaderSource(shader, text)
    gl.compileShader(shader)
    const error = gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? '' : gl.getShaderInfoLog(shader)
    if (!error) gl.attachShader(program, shader)
    gl.deleteShader(shader)
    if (error) throw new Error(error)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program))
  const attrs = {}
  const params = {}
  attributes.forEach((name) => { attrs[name] = gl.getAttribLocation(program, 'a_' + name) })
  uniforms.forEach((name) => { params[name] = gl.getUniformLocation(program, 'u_' + name) })
  return { program, attrs, params }
}

function buffer(gl, data) {
  const resource = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, resource)
  gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW)
  return resource
}

function bind(gl, resource, location, components) {
  gl.bindBuffer(gl.ARRAY_BUFFER, resource)
  gl.enableVertexAttribArray(location)
  gl.vertexAttribPointer(location, components, gl.FLOAT, false, 0, 0)
}

function turn(shape, phase, orbit = 0) {
  if (shape === 'tree') return TAU * 2 * phase + orbit
  if (shape === 'cloud') return TAU * 3 * phase + orbit
  return 0
}

const ornamentSpots = [
  { tree: [-0.83, -1.30, 1.41], cloud: [-1.23, 0.50, 1.14], angle: -0.12, photo: 0, size: 0.60, lead: true },
  { tree: [0.82, -0.14, 0.91], cloud: [1.63, 0.94, 0.82], angle: 0.16, photo: 1, size: 0.44 },
  { tree: [1.76, -1.87, -0.79], cloud: [1.38, -1.24, 1.38], angle: 0.08, photo: 2, size: 0.41 },
  { tree: [-0.52, 1.21, -0.12], cloud: [-0.91, 1.56, 0.5], angle: -0.12, photo: 1, size: 0.32 },
  { tree: [-0.29, -2.25, -2.03], cloud: [-1.39, -1.57, 0.7], angle: -0.09, photo: 2, size: 0.36 }
]

function ornamentPose(shape, spot, phase, orbit, reveal) {
  const cloud = shape === 'cloud'
  let [x, y, z] = cloud ? spot.cloud : spot.tree
  const delay = Math.min(1,(2.93-y)/6.15)*.76
  const settled = ramp(reveal,delay,delay+.24)
  const fall = 1-settled
  x *= 1+.3*fall
  z *= 1+.3*fall
  y += 1.5*fall
  const angle = cloud ? 0.55 * Math.sin(phase * TAU * 3) + orbit : turn('tree', phase, orbit)+2.6*fall
  const depth = -x * Math.sin(angle) + z * Math.cos(angle)
  const perspective = 12 / (12 - depth)
  return {
    x: (x * Math.cos(angle) + z * Math.sin(angle)) * perspective,
    y: y * perspective,
    size: spot.size * (cloud ? 1.27 : 1) * perspective,
    opacity: settled * mix(0.05, 0.92, ramp(depth, -0.4, 0.4)),
    angle: spot.angle + Math.sin(angle) * 0.18
  }
}

class Renderer {
  constructor(canvas, textCanvas, overlayHeart = false) {
    this.canvas = canvas
    this.disposed = false
    const gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false })
    if (!gl) throw new Error('WebGL unavailable')
    this.gl = gl
    this.background = pipeline(gl, shaders.background, ['corner'], ['color', 'phase', 'aspect', 'purple'])
    this.atmosphere = pipeline(gl, shaders.atmosphere, ['seed'],
      ['space', 'lift', 'pixel', 'phase', 'air', 'orbit', 'purple', 'wind'])
    this.particles = pipeline(gl, shaders.particles, ['from', 'to', 'violetFrom', 'violetTo', 'seed'],
      ['space', 'lift', 'turn', 'color', 'mix', 'phase', 'pixel', 'festive', 'bulbScale', 'lighting', 'flash', 'purple', 'cyber', 'bloom', 'audio', 'pointer', 'burst', 'burstAge','reveal','visibility','pulse'])
    this.fireworks = new fireworks.Fireworks()
    this.sparkLayer = pipeline(gl,fireworks.shader,['pose','rgb'],['space','lift','pixel'])
    this.sparkBuffer = buffer(gl,this.fireworks.vertices)
    this.gifts = new Gifts()
    this.giftLayer = pipeline(gl, giftShader, ['pose','ink'], ['space','lift','size','purple','cyber'])
    this.giftBuffer = buffer(gl,this.gifts.vertices)
    this.cursor = [0,0,0]
    this.cursorPoint = [0,0]
    this.cursorTarget = 0
    this.burst = [0,0]
    this.burstAge = 1
    this.flashFrames = 0
    this.zoom = 1
    this.spinPhase = 0
    this.lastPhase = null
    this.photos = pipeline(gl, shaders.photos, ['corner'],
      ['space', 'lift', 'center', 'size', 'angle', 'picture', 'opacity', 'frame', 'round', 'ratio'])
    this.quad = buffer(gl, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]))
    this.figures = {}
    const figures = buildFigures(textCanvas,!overlayHeart)
    Object.keys(figures).forEach((name) => { this.figures[name] = buffer(gl, figures[name]) })
    const seeds = new Float32Array(config.particleCount * 2)
    let seed = 13921
    for (let i = 0; i < seeds.length; i++) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
      seeds[i] = seed / 4294967296
    }
    // Separate index batches use the same immutable morph buffers, including during theme blends.
    const groups = [[], []]
    for (let i = 0; i < config.particleCount; i++) {
      const lit = [figures.tree[4*i+3], figures.purpleTree[4*i+3]].some(r => r === 2 || r === 11 || (r >= 7 && r <= 9))
      groups[Number(lit)].push(i)
    }
    this.batches = groups.map(indices => {
      // Keep the central star halo, shuffle the rest for an even low-density sample.
      for (let i = indices.length-1; i > 1; i--) {
        const j = 1 + Math.floor(seeds[indices[i]*2] * i)
        const tmp = indices[i]; indices[i] = indices[j]; indices[j] = tmp
      }
      const resource = gl.createBuffer()
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,resource)
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(indices),gl.STATIC_DRAW)
      return { resource, count:indices.length }
    })
    this.seeds = buffer(gl, seeds)
    this.ribbonHead = buffer(gl, new Float32Array(4))
    this.violetRibbonHead = buffer(gl, new Float32Array(4))
    this.cards = config.photos.slice(0, 3).map((photo) => ({
      photo,
      image: this.loadTexture(photo.path),
      peek: photo.peek ? this.loadTexture(photo.peek.path) : null
    }))
  }

  loadTexture(path) {
    const gl = this.gl
    const image = this.canvas.createImage()
    const asset = { texture: gl.createTexture(), image, loaded: false }
    image.onload = () => {
      if (this.disposed) return
      gl.bindTexture(gl.TEXTURE_2D, asset.texture)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image)
      asset.loaded = true
      this.onTextureReady?.()
    }
    image.onerror = (error) => console.warn('Unable to load photo:', path, error)
    image.src = path
    return asset
  }

  resize(width, height, pixelRatio) {
    this.width = width
    this.height = height
    this.deviceRatio = pixelRatio || 1
    this.pixelRatio = Math.min(this.deviceRatio, this.low ? 1 : 1.5)
    this.canvas.width = Math.max(1, Math.round(width * this.pixelRatio))
    this.canvas.height = Math.max(1, Math.round(height * this.pixelRatio))
    this.aspect = width / height
    const tallPortrait = width < 600 && height >= 540
    const halfWidth = Math.max(tallPortrait ? 2.72 : 3.14, (height < 540 ? 4.67 : 4.34) * this.aspect)
    this.verticalScale = tallPortrait ? 1.13 : 1
    this.halfWidth = halfWidth
    this.space = [1 / halfWidth, this.aspect / halfWidth * this.verticalScale]
    this.lift = tallPortrait ? 0.035 : width >= 1000 ? -0.04 : 0
    this.bulbScale = Math.min(1.6, Math.max(0.72, height / 590))
    this.gl.viewport(0, 0, this.canvas.width, this.canvas.height)
  }

  worldPoint(x, y) {
    return [(x / this.width * 2 - 1) / this.space[0], (1 - y / this.height * 2 - this.lift) / this.space[1]]
  }

  launch(x, y, reduceCount) {
    this.burst = this.worldPoint(x,y)
    this.fireworks.tap(...this.burst)
    this.gifts.launch(...this.burst, this.low || this.slow || reduceCount)
    this.burstAge = 0
    this.flashFrames = 2
  }

  resetEffects() {
    this.fireworks.clear()
    this.gifts.clear()
    this.burstAge = 1
    this.flashFrames = 0
    this.cursorTarget = this.cursor[2] = 0
  }

  draw(time, idleTime, [festive, purple, cyber], lighting, flash, orbitAngle, options, rhythm, dt) {
    const gl = this.gl
    const scene = sample(time)
    const seconds = time/config.playbackRate
    const reveal = options.reveal
    if (!this.figures.heart) {
      if (scene.from === 'heart') scene.from = 'cloud'
      if (scene.to === 'heart') scene.to = 'cloud'
    }
    const low = options.quality === 'low' || (options.quality === 'auto' && this.slow)
    if (Boolean(this.low) !== Boolean(low)) {
      this.low = low
      this.resize(this.width,this.height,this.deviceRatio)
    }
    this.space[0] = this.zoom / this.halfWidth
    this.space[1] = this.space[0] * this.aspect * this.verticalScale
    const focus = this.cards.reduce((highest, card) =>
      Math.max(highest, photoFocus(time, card.photo.reveal)), 0)
    const orbit = orbitAngle * (1 - focus)
    const isVolume = (shape) => shape === 'tree' || shape === 'cloud'
    this.canOrbit = focus === 0 && (isVolume(scene.from) && scene.amount < 1 || isVolume(scene.to) && scene.amount > 0)
    const violetFigure = (shape) => this.figures[shape === 'tree' ? 'purpleTree' : shape]
    const phase = (time + idleTime) / duration
    const rotationTime = time / duration
    if (this.lastPhase == null || options.spin) this.spinPhase += rotationTime - (this.lastPhase || 0)
    this.lastPhase = rotationTime
    const spin = this.spinPhase
    this.burstAge = Math.min(1, this.burstAge + dt / 1.45)
    const pointerDt = options.pointerDt ?? dt
    const follow = this.cursor[2] < 0.005 ? 1 : 1 - Math.exp(-pointerDt*14)
    this.cursor[0] += (this.cursorPoint[0]-this.cursor[0])*follow
    this.cursor[1] += (this.cursorPoint[1]-this.cursor[1])*follow
    this.cursor[2] += (this.cursorTarget - this.cursor[2]) * (1-Math.exp(-pointerDt*9))
    const [bass, mid, treble] = rhythm.level
    const backdrop = this.background
    gl.disable(gl.BLEND)
    gl.useProgram(backdrop.program)
    bind(gl, this.quad, backdrop.attrs.corner, 2)
    gl.uniform3fv(backdrop.params.color, scene.color)
    gl.uniform1f(backdrop.params.phase, phase)
    gl.uniform1f(backdrop.params.aspect, this.aspect)
    gl.uniform1f(backdrop.params.purple, purple + cyber * 0.75)
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)

    gl.enable(gl.BLEND)
    gl.blendFunc(gl.ONE, gl.ONE)
    const air = this.atmosphere
    gl.useProgram(air.program)
    bind(gl, this.seeds, air.attrs.seed, 4)
    gl.uniform2fv(air.params.space, this.space)
    gl.uniform1f(air.params.lift, this.lift)
    gl.uniform1f(air.params.pixel, this.pixelRatio)
    gl.uniform1f(air.params.phase, phase)
    gl.uniform1f(air.params.orbit, orbit)
    gl.uniform1f(air.params.purple, purple + cyber)
    gl.uniform1f(air.params.wind, treble * tuning.trebleSnow)
    const seedCount = Math.floor(config.particleCount / 2)
    gl.uniform1f(air.params.air, 0)
    gl.drawArrays(gl.POINTS, 0, options.snow ? Math.min(low ? 580 : 1600, seedCount) : 0)
    gl.uniform1f(air.params.air, 1)
    gl.drawArrays(gl.POINTS, 0, Math.min(26, seedCount))
    if (options.snow) {
      gl.uniform1f(air.params.air,2)
      gl.drawArrays(gl.POINTS,0,Math.min(low ? 90 : 240,seedCount))
    }

    const particles = this.particles
    gl.useProgram(particles.program)
    bind(gl, this.figures[scene.from], particles.attrs.from, 4)
    bind(gl, this.figures[scene.to], particles.attrs.to, 4)
    bind(gl, violetFigure(scene.from), particles.attrs.violetFrom, 4)
    bind(gl, violetFigure(scene.to), particles.attrs.violetTo, 4)
    bind(gl, this.seeds, particles.attrs.seed, 2)
    gl.uniform2fv(particles.params.space, this.space)
    gl.uniform1f(particles.params.lift, this.lift)
    gl.uniform2f(particles.params.turn, turn(scene.from, spin, orbit), turn(scene.to, spin, orbit))
    gl.uniform3fv(particles.params.color, scene.color)
    gl.uniform1f(particles.params.mix, scene.amount)
    gl.uniform1f(particles.params.phase, phase)
    gl.uniform1f(particles.params.pixel, this.pixelRatio)
    const opening = 1 - ramp(time, 16, 21)
    const finale = ramp(time, ...config.showPhotos)
    gl.uniform1f(particles.params.festive, festive * Math.max(opening, finale))
    gl.uniform1f(particles.params.purple, purple + cyber)
    gl.uniform1f(particles.params.cyber,cyber)
    const peak = Math.max(0,(bass - 0.45) / 0.55)
    gl.uniform1f(particles.params.bloom, options.bloom / 100 * (low ? 0.55 : 1) * (1 + 0.72 * peak * peak))
    gl.uniform4f(particles.params.audio,bass*tuning.bassSize,mid*tuning.midHue,rhythm.phase,0)
    gl.uniform3f(particles.params.pointer,this.cursor[0],this.cursor[1],this.canOrbit ? this.cursor[2] : 0)
    gl.uniform2fv(particles.params.burst,this.burst)
    gl.uniform1f(particles.params.burstAge,this.burstAge)
    gl.uniform1f(particles.params.bulbScale, this.bulbScale)
    gl.uniform1f(particles.params.lighting, lighting)
    gl.uniform1f(particles.params.flash, flash)
    // The native app keeps its filled WebGL heart and follows the same beat as the web outline.
    const heartWeight = mix(Number(scene.from==='heart'),Number(scene.to==='heart'),scene.amount)
    const beat = (Math.max(0,(time-heartStart)/config.playbackRate-.35)/1.5)%1
    const pulse = -.14*ramp(beat,.19,.29)+.22*ramp(beat,.29,.41)-.08*ramp(beat,.41,.66)
    gl.uniform1f(particles.params.pulse,options.reduced ? 0 : heartWeight*pulse)
    gl.uniform1f(particles.params.reveal,reveal)
    gl.uniform1f(particles.params.visibility,1-(options.heartOpacity || 0))
    if (options.heartOpacity !== 1) for (const batch of this.batches) {
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,batch.resource)
      const density = Math.min(options.particleLimit / config.particleCount,low ? 0.46 : 1)
      gl.drawElements(gl.POINTS,Math.max(1,Math.round(batch.count*density)),gl.UNSIGNED_SHORT,0)
    }

    if (!options.reduced && lighting > 0 && lighting < 1) {
      bind(gl, this.ribbonHead, particles.attrs.from, 4)
      bind(gl, this.ribbonHead, particles.attrs.to, 4)
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, new Float32Array([...ribbonPoint(lighting), 12]))
      bind(gl, this.violetRibbonHead, particles.attrs.violetFrom, 4)
      bind(gl, this.violetRibbonHead, particles.attrs.violetTo, 4)
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, new Float32Array([...ribbonPoint(lighting, true), 12]))
      gl.drawArrays(gl.POINTS, 0, 1)
    }

    if (scene.photoVisibility > 0) this.drawPhotos(time, scene, spin, lighting, orbit, reveal)
    this.drawGifts(dt,purple,cyber)
    if (!options.reduced) this.drawFireworks(seconds,dt,low,purple,cyber)
  }

  drawFireworks(seconds,dt,low,purple,cyber) {
    const count=this.fireworks.sample(seconds,dt,this.space,this.lift,low,purple,cyber)
    if (!count) return
    const gl=this.gl, {program,attrs,params}=this.sparkLayer
    gl.useProgram(program)
    gl.blendFunc(gl.ONE,gl.ONE)
    gl.bindBuffer(gl.ARRAY_BUFFER,this.sparkBuffer)
    gl.bufferSubData(gl.ARRAY_BUFFER,0,this.fireworks.vertices.subarray(0,count*6))
    for (const [location,offset] of [[attrs.pose,0],[attrs.rgb,12]]) {
      gl.enableVertexAttribArray(location)
      gl.vertexAttribPointer(location,3,gl.FLOAT,false,24,offset)
    }
    gl.uniform2fv(params.space,this.space)
    gl.uniform1f(params.lift,this.lift)
    gl.uniform1f(params.pixel,this.pixelRatio)
    gl.drawArrays(gl.POINTS,0,count)
  }

  drawGifts(dt,purple,cyber) {
    let count = this.gifts.advance(dt)
    const data = this.gifts.vertices
    if (this.flashFrames > 0) {
      data.set([this.burst[0],this.burst[1],0.85,0,-1,this.flashFrames/2],count++ * 8)
      if (dt > 0) this.flashFrames--
    }
    if (!count) return
    const gl = this.gl
    const { program, attrs, params } = this.giftLayer
    gl.useProgram(program)
    gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA)
    gl.bindBuffer(gl.ARRAY_BUFFER,this.giftBuffer)
    gl.bufferSubData(gl.ARRAY_BUFFER,0,data.subarray(0,count*8))
    for (const [location,size,offset] of [[attrs.pose,4,0],[attrs.ink,2,16]]) {
      gl.enableVertexAttribArray(location)
      gl.vertexAttribPointer(location,size,gl.FLOAT,false,32,offset)
    }
    gl.uniform2fv(params.space,this.space)
    gl.uniform1f(params.lift,this.lift)
    gl.uniform1f(params.size,this.canvas.width*this.space[0]*0.5)
    gl.uniform1f(params.purple,purple)
    gl.uniform1f(params.cyber,cyber)
    gl.drawArrays(gl.POINTS,0,count)
  }

  drawPhotos(time, scene, phase, lighting, orbit, reveal) {
    const gl = this.gl
    const { program, attrs, params } = this.photos
    gl.useProgram(program)
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA)
    bind(gl, this.quad, attrs.corner, 2)
    gl.uniform2fv(params.space, this.space)
    gl.uniform1f(params.lift, this.lift)
    gl.activeTexture(gl.TEXTURE0)
    gl.uniform1i(params.picture, 0)
    const cards = ornamentSpots.filter((spot) => this.cards[spot.photo]).map((spot, index) => ({
      card: this.cards[spot.photo],
      spot,
      delay: spot.lead ? 0 : 0.18 + index * 0.095,
      focus: index < 3 ? photoFocus(time, this.cards[spot.photo].photo.reveal) : 0
    })).sort((left, right) => left.focus - right.focus)
    const scattering = scene.from === 'tree' && scene.to === 'cloud'
    for (const { card, spot, focus, delay } of cards) {
      const from = ornamentPose(scene.from, spot, phase, orbit, reveal)
      const to = ornamentPose(scene.to, spot, phase, orbit, reveal)
      const amount = scattering && delay ? ramp(scene.amount, delay, 1) : scene.amount
      const x = mix(mix(from.x, to.x, amount), 0, focus)
      const y = mix(mix(from.y, to.y, amount), -0.17, focus)
      const width = mix(mix(from.size, to.size, amount), 4.92, focus)
      const angle = mix(mix(from.angle, to.angle, amount), 0, focus)
      const opacity = mix(mix(from.opacity, to.opacity, amount), 1, focus) * scene.photoVisibility
        * mix(0.38, 1, lighting)
      const photo = card.photo
      const ratio = photo.width / photo.height
      const height = width * mix(1, 1 / ratio, focus)

      if (card.peek && photo.reveal && focus > 0) {
        const arrived = photo.reveal[1]
        const leave = photo.reveal[2]
        const rise = ramp(time, arrived + 0.15, arrived + 1.75) * (1 - ramp(time, leave - 1.1, leave))
        const peekWidth = width * 0.39
        const peekHeight = peekWidth * photo.peek.height / photo.peek.width
        this.drawCard(card.peek, x + width * 0.26, y + height / 2 + mix(-peekHeight * 0.53, 0.38, rise),
          peekWidth, peekHeight, -0.12, opacity * rise, false, 0, 1)
      }
      this.drawCard(card.image, x, y, width, height, angle, opacity, true, (1 - focus) ** 1.15, ratio)
    }
  }

  drawCard(asset, x, y, width, height, angle, opacity, frame, round, ratio) {
    if (!asset.loaded || opacity <= 0) return
    const gl = this.gl
    const { params } = this.photos
    gl.bindTexture(gl.TEXTURE_2D, asset.texture)
    gl.uniform2f(params.center, x, y)
    gl.uniform2f(params.size, width, height / this.verticalScale)
    gl.uniform1f(params.angle, angle)
    gl.uniform1f(params.opacity, opacity)
    gl.uniform1f(params.frame, frame ? 1 : 0)
    gl.uniform1f(params.round, round)
    gl.uniform1f(params.ratio, ratio)
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
  }

  dispose() {
    this.disposed = true
    const gl = this.gl
    this.cards.forEach((card) => [card.image, card.peek].filter(Boolean).forEach((asset) => {
      asset.image.onload = null
      asset.image.onerror = null
      gl.deleteTexture(asset.texture)
    }))
    Object.values(this.figures).forEach((resource) => gl.deleteBuffer(resource))
    gl.deleteBuffer(this.quad)
    this.batches.forEach(batch => gl.deleteBuffer(batch.resource))
    gl.deleteBuffer(this.sparkBuffer)
    gl.deleteBuffer(this.giftBuffer)
    gl.deleteBuffer(this.seeds)
    gl.deleteBuffer(this.ribbonHead)
    gl.deleteBuffer(this.violetRibbonHead)
    const layers = [this.background, this.atmosphere, this.particles, this.photos, this.giftLayer, this.sparkLayer]
    layers.forEach(({ program }) => gl.deleteProgram(program))
  }
}

export default Renderer
