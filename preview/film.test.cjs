const test = require('node:test')
const assert = require('node:assert/strict')
const config = require('../web/src/core/config')
const {
  openingAt, duration, sample, Playback, photoFocus,
  rubberZoom, stepViewMotion, QualityGuard, seekLabel
} = require('../web/src/core/timeline')

test('opening separates formation, illumination and the single flash',()=>{
  assert.equal(openingAt(0,false,false).reveal,0)
  assert.equal(openingAt(1,true,false).reveal,.5)
  assert.deepEqual(openingAt(2,true,false),{reveal:1,lighting:0,flash:0})
  assert.equal(openingAt(3.43,true,false).flash,1)
  assert.equal(openingAt(4,true,false).flash,0)
  assert.deepEqual(openingAt(0,true,true),{reveal:1,lighting:1,flash:0})
})

test('shot order, readable greeting and three distinct photo close-ups', () => {
  assert.equal(duration/config.playbackRate,62)
  assert.ok(config.shots.every(([t],i)=>!i || t>config.shots[i-1][0]))
  assert.equal(sample(8).caption,'')
  assert.equal(sample(9).caption,config.title)
  for (const [t,expected] of [[0,'tree'],[26,'cloud'],[65,'tree'],[78,'title'],[88,'message'],[97,'flag'],[108,'heart'],[124,'tree']]) {
    assert.equal(sample(t).from,expected)
  }
  for (const [t,index] of [[26,0],[40,2],[51,1]]) {
    assert.deepEqual(config.photos.map(p=>photoFocus(t,p.reveal)),config.photos.map((_,i)=>Number(i===index)))
  }
})

test('pause, seek, resume and replay preserve the intended clock',()=>{
  const clock=new Playback()
  clock.toggle(0)
  clock.pause(3400)
  assert.equal(clock.tick(10000),6.8)
  clock.seek(78,10000)
  clock.toggle(11000)
  assert.equal(clock.tick(12000),80)
  clock.tick(40000)
  assert.equal(clock.state,'finished')
  clock.toggle(41000)
  assert.equal(clock.time,0)
})

test('rubberZoom and stepViewMotion provide damped bounds, inertia and spring reset', () => {
  assert.equal(rubberZoom(1.2), 1.2)
  assert.ok(rubberZoom(2.4) > 1.6 && rubberZoom(2.4) < 2.0)
  assert.ok(rubberZoom(0.3) < 0.7 && rubberZoom(0.3) > 0.5)

  // 双击复位弹簧平滑回正
  const state = { orbitAngle: 1.4, orbitVelocity: 0, zoom: 1.45, zoomVelocity: 0, resetting: true, pinching: false, draggingOrbit: false }
  for (let i = 0; i < 120; i++) stepViewMotion(state, 1 / 60, false)
  assert.equal(state.resetting, false)
  assert.equal(state.orbitAngle, 0)
  assert.equal(state.zoom, 1)

  // 环视惯性衰减与缩放越界回弹
  const coast = { orbitAngle: 0, orbitVelocity: 3, zoom: 1.85, zoomVelocity: 0, resetting: false, pinching: false, draggingOrbit: false }
  for (let i = 0; i < 180; i++) stepViewMotion(coast, 1 / 60, false)
  assert.equal(coast.orbitVelocity, 0)
  assert.ok(Math.abs(coast.orbitAngle) > 0.2)
  assert.equal(coast.zoom, 1.6)

  // 减少动态效果时即时归零
  const reduced = { orbitAngle: 1.1, orbitVelocity: 2, zoom: 1.8, zoomVelocity: 1, resetting: true, pinching: false, draggingOrbit: false }
  assert.equal(stepViewMotion(reduced, 1 / 60, true), false)
  assert.equal(reduced.orbitAngle, 0)
  assert.equal(reduced.zoom, 1)
})

test('QualityGuard degrades on sustained slow frames and recovers after cooldown on 60Hz', () => {
  const guard = new QualityGuard()
  let now = 1000
  for (let i = 0; i < 80; i++) {
    now += 32
    guard.sample(32, now)
  }
  assert.equal(guard.slow, true)
  // 冷却期（6 秒）内保持低配不闪烁
  for (let i = 0; i < 120; i++) {
    now += 16.67
    guard.sample(16.67, now)
  }
  assert.equal(guard.slow, true)
  // 冷却期满且持续流畅（60Hz 16.67ms < 18.5ms）后平滑恢复
  now += 5000
  for (let i = 0; i < 120; i++) {
    now += 16.67
    guard.sample(16.67, now)
  }
  assert.equal(guard.slow, false)
})

test('seekLabel formats time and highlights blessing and heartbeat cues', () => {
  assert.equal(seekLabel(0), '00:00')
  assert.ok(seekLabel(duration * 0.63).includes('金色祝福'))
  assert.ok(seekLabel(duration * 0.86).includes('片尾心跳'))
})

test('rapid theme changes preserve the mix and settle on the last selection', async () => {
  const { ThemeSpring } = await import('../web/src/motion.mjs')
  const spring = new ThemeSpring([1, 0, 0])
  spring.select([0, 1, 0])
  const mid = spring.advance(0.08, false).slice()
  assert.ok(mid[0] > 0 && mid[1] > 0)
  spring.select([0, 0, 1])
  assert.deepEqual(spring.value, mid)
  for (let i = 0; i < 30; i++) {
    const colors = spring.advance(1 / 60, false)
    assert.ok(Math.abs(colors.reduce((sum, x) => sum + x, 0) - 1) < 1e-8)
    assert.ok(colors.every(x => x >= 0 && x <= 1))
  }
  assert.equal(spring.moving, false)
  assert.deepEqual(spring.value, [0, 0, 1])
  spring.select([1, 0, 0])
  assert.deepEqual(spring.advance(0.01, true), [1, 0, 0])
})

test('render scheduling drops to 30 fps and wakes immediately for input', async () => {
  const { FramePacer } = await import('../web/src/motion.mjs')
  for (const refresh of [60, 90, 120, 144, 240]) {
    const clock = new FramePacer()
    for (const [phase, fps] of [60, 30, 60].entries()) {
      let frames = 0
      for (let i = 0; i < refresh; i++) {
        const due = clock.due(1000 * (phase + i / refresh), fps)
        if (!i) assert.equal(due, true)
        if (due) frames++
      }
      assert.equal(frames, fps)
    }
  }
})

test('both snow budgets preserve foreground, midground and distant flakes', async () => {
  const { snowLayer, snowCount } = await import('../web/src/scene/snow.mjs')
  for (const low of [true, false]) {
    const counts = [0, 0, 0]
    for (let i = 0; i < snowCount(low); i++) counts[snowLayer(i)]++
    assert.deepEqual(counts, low ? [396, 264, 44] : [720, 480, 80])
  }
})

test('snow travel stays continuous and consistent across frame rates', async () => {
  const { SnowWind } = await import('../web/src/scene/snow.mjs')
  const travel = fps => {
    const wind = new SnowWind()
    const samples = []
    for (let i = 1; i <= 62 * fps; i++) {
      const before = wind.travel
      const time = i / fps
      const dx = wind.advance(time, 1 / fps, time > 10 ? 1 : 0) - before
      assert.ok(Math.abs(dx) < 0.55 / fps)
      if (i % fps === 0) samples.push(wind.travel)
    }
    return samples
  }
  const slow = travel(30), fast = travel(60)
  assert.ok(slow.every((x, i) => Math.abs(x - fast[i]) < 0.015))
})
