import * as THREE from 'three'

const skyVertex = /* glsl */ `
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

// 纯 GLSL 北极极夜（Polar Night）3D 穹顶：
// 深邃墨蓝黑天顶 → 寒靛蓝微光地平线 + 极淡深空银河 + 经典翡翠绿/冰青/上缘淡紫极光垂幕 + 锐利寒星 + 宽柔过渡深黑镜面夜地
const skyFragment = /* glsl */ `
  uniform float u_time;
  uniform float u_low;
  uniform vec3 u_theme; // x=festive, y=purple, z=cyber
  varying vec3 vDir;

  float hash(vec2 p) {
    vec3 q = fract(vec3(p.xyx) * 0.1031);
    q += dot(q, q.yzx + 19.19);
    return fract((q.x + q.y) * q.z);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.04 + vec2(11.3, 6.7);
      a *= 0.5;
    }
    return v;
  }

  // 清澈极夜寒星
  float starField(vec2 uv, float scale, float threshold, float t) {
    vec2 g = uv * scale;
    vec2 id = floor(g);
    vec2 f = fract(g);
    float s = hash(id);
    if (s < threshold) return 0.0;
    vec2 pos = vec2(hash(id + 17.3), hash(id - 9.1)) * 0.68 + 0.16;
    float d = length(f - pos);
    float tw = 0.52 + 0.48 * sin(t * (1.9 + fract(s * 23.0) * 2.8) + s * 62.8);
    float size = mix(0.045, 0.095, fract(s * 41.7));
    float core = smoothstep(size, 0.0, d);
    return core * core * tw * (0.45 + 0.55 * fract(s * 89.3));
  }

  // 一等十字星芒亮星（冷白 / 冰蓝 / 暖金微光）
  vec3 heroStars(vec2 uv, float t) {
    vec2 g = uv * 7.2;
    vec2 id = floor(g);
    vec2 f = fract(g);
    float s = hash(id + 5.7);
    if (s < 0.86) return vec3(0.0);
    vec2 pos = vec2(hash(id + 23.1), hash(id - 14.9)) * 0.56 + 0.22;
    vec2 d = f - pos;
    float r = length(d);
    float tw = 0.66 + 0.34 * sin(t * (2.2 + fract(s * 31.0) * 2.2) + s * 50.0);
    float core = exp(-r * 24.0);
    float spikeH = exp(-abs(d.y) * 62.0) * exp(-abs(d.x) * 8.8);
    float spikeV = exp(-abs(d.x) * 62.0) * exp(-abs(d.y) * 8.8);
    float glow = (core + (spikeH + spikeV) * 0.40) * tw;
    float hue = fract(s * 73.1);
    vec3 tint = hue < 0.48 ? vec3(0.76, 0.90, 1.0)
              : hue < 0.78 ? vec3(1.0, 0.92, 0.78)
              : vec3(0.90, 0.80, 1.0);
    return tint * glow * 0.72;
  }

  // 经典北极极光丝绸垂幕（带细密纵向脉冲光柱与底缘亮带）
  vec2 auroraCurtain(float x, float y, float ridgeY, float span, float rayFreq, float t, float seed) {
    float dy = y - ridgeY;
    float bottom = smoothstep(-0.025, 0.015, dy);
    float fade = exp(-max(0.0, dy) / max(0.05, span));
    float r1 = noise(vec2(x * rayFreq + t * 0.16 + seed, y * 1.3 - t * 0.06));
    float r2 = noise(vec2(x * rayFreq * 2.35 - t * 0.11 + seed * 2.0, y * 2.5));
    float r3 = 0.5 + 0.5 * sin(x * rayFreq * 1.8 + r1 * 3.8 + t * 0.75 + seed);
    float rays = 0.34 + 0.66 * pow(clamp(r1 * 0.52 + r2 * 0.30 + r3 * 0.28, 0.0, 1.0), 1.18);
    float curtain = bottom * fade * rays;
    float core = exp(-pow(dy / 0.022, 2.0)) * (0.48 + 0.52 * rays);
    return vec2(curtain, core);
  }

  // 经典极夜极光：翡翠薄荷绿 → 冰极光青 → 上缘淡紫微韵（随三套主题微妙呼应）
  vec3 evalPolarAurora(float az, float el, float t) {
    // 底部主色（经典翡翠薄荷绿，随主题微调）
    vec3 colEmerald = vec3(0.14, 0.94, 0.58) * u_theme.x
                    + vec3(0.62, 0.19, 0.94) * u_theme.y
                    + vec3(0.10, 0.94, 0.82) * u_theme.z;
    // 中段过渡色（冰极光青）
    vec3 colCyan    = vec3(0.16, 0.76, 0.88) * u_theme.x
                    + vec3(0.46, 0.27, 1.0) * u_theme.y
                    + vec3(0.14, 0.84, 1.00) * u_theme.z;
    // 顶部上缘色（淡紫微韵，霓虹主题略增强洋红紫）
    vec3 colViolet  = vec3(0.46, 0.34, 0.86) * u_theme.x
                    + vec3(0.62, 0.34, 0.94) * u_theme.y
                    + vec3(0.17, 0.62, 1.0) * u_theme.z;

    vec3 acc = vec3(0.0);

    // 1. 左侧至正中高空蜿蜒主幕（柔和 S 形舒展）
    float r1 = 0.10 + 0.11 * sin(az * 1.85 + t * 0.20 + 0.5) + 0.04 * cos(az * 3.8 - t * 0.15);
    vec2 c1 = auroraCurtain(sin(az) * 1.85 + cos(az) * 0.45, el, r1, 0.27, 10.5, t, 1.4);
    float g1 = clamp((el - r1) / 0.28, 0.0, 1.0);
    vec3 k1 = mix(colEmerald, colCyan, smoothstep(0.08, 0.46, g1));
    k1 = mix(k1, colViolet, smoothstep(0.44, 0.92, g1));
    acc += k1 * c1.x * 0.46 + mix(colEmerald, vec3(0.76, 1.0, 0.92), 0.35) * c1.y * 0.24;

    // 2. 右侧高空飘逸副幕（层次纵深）
    float r2 = 0.22 + 0.095 * cos(az * 2.35 - t * 0.18 + 1.3) + 0.035 * sin(az * 4.6 + t * 0.20);
    vec2 c2 = auroraCurtain(sin(az * 1.35) * 1.75, el, r2, 0.28, 12.0, t * 0.88, 6.2);
    float g2 = clamp((el - r2) / 0.28, 0.0, 1.0);
    vec3 k2 = mix(colCyan, colEmerald, 0.40 + 0.30 * sin(az * 2.0 + t * 0.16));
    k2 = mix(k2, colViolet, smoothstep(0.32, 0.88, g2));
    acc += k2 * c2.x * 0.36 + colCyan * c2.y * 0.16;

    // 3. 远空低幕轻柔极光丝带（低配时跳过第三层以省性能）
    if (u_low < 0.5) {
      float r3 = 0.03 + 0.06 * sin(az * 2.9 - t * 0.22 + 2.4);
      vec2 c3 = auroraCurtain(sin(az) * 2.1, el, r3, 0.18, 13.0, t * 1.04, 11.7);
      vec3 k3 = mix(colEmerald, colViolet, smoothstep(0.15, 0.85, clamp((el - r3) / 0.18, 0.0, 1.0)));
      acc += k3 * c3.x * 0.22 + colEmerald * c3.y * 0.10;
    }

    return acc * smoothstep(-0.10, 0.06, el);
  }

  void main() {
    vec3 dir = normalize(vDir);
    float az = atan(dir.x, -dir.z);
    float el = dir.y;
    float horizon = -0.15;

    // ==================== 1. 纯粹深邃的北极极夜夜空底色 ====================
    // 天顶墨蓝黑 → 中空午夜极夜蓝 → 地平线极冷寒靛蓝微光（三主题略带微妙底色呼吸）
    vec3 zenithCol = vec3(0.004, 0.008, 0.022);
    vec3 midCol    = vec3(0.008, 0.018, 0.048) * u_theme.x
                   + vec3(0.019, 0.008, 0.055) * u_theme.y
                   + vec3(0.007, 0.015, 0.050) * u_theme.z;
    vec3 horCol    = vec3(0.024, 0.058, 0.102) * u_theme.x
                   + vec3(0.037, 0.017, 0.105) * u_theme.y
                   + vec3(0.009, 0.082, 0.134) * u_theme.z;

    vec3 skyCol = mix(horCol, midCol, smoothstep(horizon, 0.18, el));
    skyCol = mix(skyCol, zenithCol, smoothstep(0.14, 0.62, el));

    // 极淡深空暗银河微带（增添极夜宇宙纵深，不抢戏不发灰）
    float mwCoord = (el - 0.18) * 1.15 - (az + 0.26) * 0.42;
    float mwBand = exp(-pow(mwCoord / 0.20, 2.0)) * smoothstep(horizon + 0.06, 0.22, el);
    if (u_low < 0.5 && mwBand > 0.01) {
      float mwTex = fbm(vec2(az * 3.2 + el * 2.0, el * 4.8 - az * 1.4));
      float mwDust = smoothstep(0.42, 0.70, fbm(vec2(az * 6.8 + 1.9, el * 8.4)));
      vec3 mwCol = mix(vec3(0.035, 0.062, 0.145), vec3(0.075, 0.055, 0.140), smoothstep(0.35, 0.72, mwTex));
      skyCol += mwCol * mwBand * (0.45 + 0.55 * mwTex) * (1.0 - 0.45 * mwDust) * 0.68;
    }

    // ==================== 2. 经典极夜极光（翡翠绿 → 冰青 → 上缘淡紫） ====================
    vec3 aurora = evalPolarAurora(az, el, u_time);
    skyCol += aurora * vec3(0.13, 0.18, 0.29);

    // ==================== 3. 锐利极夜繁星 + 十字星芒一等亮星 ====================
    vec2 starUv = vec2(az * 1.45, el * 2.15);
    float stars = starField(starUv, 20.0, 0.72, u_time) * 0.78
                + starField(starUv + 3.7, 38.0, 0.77, u_time * 1.15) * 0.52;
    if (u_low < 0.5) {
      stars += starField(starUv - 6.1, 66.0, 0.83, u_time * 0.90) * 0.34;
    }
    float starMask = smoothstep(horizon + 0.02, 0.14, el);
    skyCol += vec3(0.88, 0.94, 1.0) * stars * (1.0 + 0.65 * mwBand) * starMask * 0.78;
    skyCol += heroStars(starUv, u_time) * starMask * 0.78;

    // 在树后铺一层冷蓝逆光，托出深色枝叶的轮廓。
    vec2 back = vec2(az / 0.27, (el + 0.02) / 0.26);
    vec3 halo = vec3(0.002, 0.032, 0.16) * u_theme.x
              + vec3(0.044, 0.007, 0.151) * u_theme.y
              + vec3(0.003, 0.061, 0.145) * u_theme.z;
    skyCol += halo * exp(-dot(back, back));

    // ==================== 4. 宽柔过渡的深黑镜面夜地 ====================
    float groundMask = 1.0 - smoothstep(horizon - 0.075, horizon + 0.068, el);
    float gDepth = clamp((horizon - el) / 0.42, 0.0, 1.0);
    vec3 blackGround = mix(vec3(0.008, 0.014, 0.028), vec3(0.002, 0.003, 0.008), pow(gDepth, 0.62));
    if (u_low < 0.5) {
      float mirrorFade = exp(-gDepth * 5.6);
      float ripple = 0.65 + 0.35 * sin(gDepth * 90.0 - u_time * 1.0 + noise(vec2(az * 12.0, gDepth * 18.0)) * 3.0);
      vec3 reflAur = evalPolarAurora(az, horizon + gDepth * 0.55, u_time);
      blackGround += reflAur * mirrorFade * ripple * 0.035;
    }
    float horizonFog = exp(-pow((el - horizon) / 0.065, 2.0)) * 0.14;
    vec3 fogCol = vec3(0.020, 0.042, 0.088);

    vec3 col = mix(skyCol, blackGround, groundMask);
    col = mix(col, fogCol, horizonFog);

    // 严格控制在 Bloom 阈值 0.52 以下（峰值 ~0.44），保持极夜清澈通透不糊白
    col = col / (1.0 + col * 0.65);
    col = min(col, vec3(0.44));

    gl_FragColor = vec4(col, 1.0);
  }
`

// 极夜 3D 空间清冷星芒粒子（细腻点缀深黑夜空）
const sparkleVertex = /* glsl */ `
  attribute float aSize;
  attribute float aPhase;
  attribute vec3 aColor;
  uniform float u_time;
  uniform float u_pixel;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec3 p = position;
    p.y += sin(u_time * 0.45 + aPhase) * 0.16;
    p.x += cos(u_time * 0.35 + aPhase * 1.3) * 0.12;
    vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mvPos;

    float tw = 0.20 + 0.80 * pow(0.5 + 0.5 * sin(u_time * (2.0 + fract(aPhase) * 2.8) + aPhase * 6.28), 2.3);
    vColor = aColor;
    vAlpha = tw;
    gl_PointSize = clamp(aSize * (0.62 + 0.52 * tw) * u_pixel * (30.0 / max(8.0, -mvPos.z)), 1.8, 22.0);
  }
`

const sparkleFragment = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord * 2.0 - 1.0;
    float r = length(uv);
    if (r > 1.0) discard;
    float core = exp(-r * 6.0);
    float spikeH = exp(-abs(uv.y) * 16.0) * exp(-abs(uv.x) * 2.8);
    float spikeV = exp(-abs(uv.x) * 16.0) * exp(-abs(uv.y) * 2.8);
    float shape = clamp(core + (spikeH + spikeV) * 0.58, 0.0, 1.0);
    float alpha = shape * vAlpha * 0.72;
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(vColor * (0.78 + 0.32 * core), alpha);
  }
`

const MAX_METEORS = 6
const SPARKLE_COUNT = 960

export class AuroraBackdrop {
  constructor() {
    this.group = new THREE.Group()

    this.uniforms = {
      u_time: { value: 0 },
      u_low: { value: 0 },
      u_theme: { value: new THREE.Vector3(0, 1, 0) }
    }

    const geo = new THREE.SphereGeometry(48, 48, 32)
    const mat = new THREE.ShaderMaterial({
      vertexShader: skyVertex,
      fragmentShader: skyFragment,
      uniforms: this.uniforms,
      side: THREE.BackSide,
      depthWrite: false,
      depthTest: false
    })
    this.mesh = new THREE.Mesh(geo, mat)
    this.mesh.renderOrder = -10
    this.mesh.frustumCulled = false
    this.group.add(this.mesh)

    this._buildPolarStars()
    this._buildMeteors()
    this._lastTime = 0
  }

  _buildPolarStars() {
    const positions = new Float32Array(SPARKLE_COUNT * 3)
    const sizes = new Float32Array(SPARKLE_COUNT)
    const phases = new Float32Array(SPARKLE_COUNT)
    const colors = new Float32Array(SPARKLE_COUNT * 3)

    // 极夜寒星色盘：清冷银白、冰星蓝、极光青、微弱暖星金、淡星紫
    const palette = [
      new THREE.Color('#eef6ff'),
      new THREE.Color('#9cd8ff'),
      new THREE.Color('#7cf5d0'),
      new THREE.Color('#ffe8be'),
      new THREE.Color('#cbb6ff')
    ]

    let seed = 8841
    const rand = () => {
      seed = (seed * 16807) % 2147483647
      return (seed - 1) / 2147483646
    }

    for (let i = 0; i < SPARKLE_COUNT; i++) {
      const az = (rand() - 0.5) * Math.PI * 2
      const el = -0.05 + Math.pow(rand(), 0.85) * 0.80
      const r = 41.5 + (rand() - 0.5) * 3.5

      positions[i * 3] = Math.sin(az) * Math.cos(el) * r
      positions[i * 3 + 1] = Math.sin(el) * r
      positions[i * 3 + 2] = -Math.cos(az) * Math.cos(el) * r

      sizes[i] = 2.8 + Math.pow(rand(), 2.6) * 10.5
      phases[i] = rand() * 12.0

      const c = palette[Math.floor(rand() * palette.length)]
      colors[i * 3] = c.r
      colors[i * 3 + 1] = c.g
      colors[i * 3 + 2] = c.b
    }

    const sGeo = new THREE.BufferGeometry()
    sGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    sGeo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1))
    sGeo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1))
    sGeo.setAttribute('aColor', new THREE.BufferAttribute(colors, 3))

    this.sparkleUniforms = {
      u_time: { value: 0 },
      u_pixel: { value: 1 }
    }
    const sMat = new THREE.ShaderMaterial({
      vertexShader: sparkleVertex,
      fragmentShader: sparkleFragment,
      uniforms: this.sparkleUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    })
    this.sparklePoints = new THREE.Points(sGeo, sMat)
    this.sparklePoints.renderOrder = -9
    this.sparklePoints.frustumCulled = false
    this.group.add(this.sparklePoints)
  }

  _buildMeteors() {
    this.meteorPositions = new Float32Array(MAX_METEORS * 2 * 3)
    this.meteorColors = new Float32Array(MAX_METEORS * 2 * 3)
    const mGeo = new THREE.BufferGeometry()
    mGeo.setAttribute('position', new THREE.BufferAttribute(this.meteorPositions, 3))
    mGeo.setAttribute('color', new THREE.BufferAttribute(this.meteorColors, 3))
    const mMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.90,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
    this.meteorsLine = new THREE.LineSegments(mGeo, mMat)
    this.meteorsLine.renderOrder = -8
    this.meteorsLine.frustumCulled = false
    this.group.add(this.meteorsLine)

    this.meteors = Array.from({ length: MAX_METEORS }, (_, i) => ({
      active: false,
      age: 0,
      life: 1.0,
      nextAt: 1.2 + i * 2.2,
      start: new THREE.Vector3(),
      vel: new THREE.Vector3(),
      tailLen: 0.20,
      tint: new THREE.Color('#d8f6ff')
    }))
  }

  _spawnMeteor(m, now) {
    m.active = true
    m.age = 0
    m.life = 0.72 + Math.random() * 0.48
    m.nextAt = now + m.life + 1.8 + Math.random() * 3.4
    const az = (Math.random() - 0.5) * 2.1
    const el = 0.18 + Math.random() * 0.44
    const r = 40
    m.start.set(
      Math.sin(az) * Math.cos(el) * r,
      Math.sin(el) * r,
      -Math.cos(az) * Math.cos(el) * r
    )
    const dirSign = Math.random() < 0.5 ? 1 : -1
    m.vel.set(
      dirSign * (13 + Math.random() * 10),
      -(6.8 + Math.random() * 5.2),
      (Math.random() - 0.5) * 4.0
    )
    m.tailLen = 0.16 + Math.random() * 0.12
    const palette = ['#e4f8ff', '#a8ffdf', '#d8ccff', '#fff4d8', '#ffffff']
    m.tint.set(palette[Math.floor(Math.random() * palette.length)])
  }

  update(ambientSec, theme, camera, pixelRatio = 1, low = false) {
    const dt = Math.min(0.05, Math.max(0, ambientSec - this._lastTime))
    this._lastTime = ambientSec

    this.uniforms.u_time.value = ambientSec
    this.uniforms.u_low.value = low ? 1 : 0
    this.uniforms.u_theme.value.set(theme[0], theme[1], theme[2])

    this.sparkleUniforms.u_time.value = ambientSec
    this.sparkleUniforms.u_pixel.value = pixelRatio
    this.sparklePoints.geometry.setDrawRange(0, low ? Math.floor(SPARKLE_COUNT * 0.45) : SPARKLE_COUNT)

    this.group.position.copy(camera.position)

    const activeSlots = low ? 3 : MAX_METEORS
    const pos = this.meteorPositions
    const col = this.meteorColors
    for (let i = 0; i < MAX_METEORS; i++) {
      const m = this.meteors[i]
      if (i < activeSlots && !m.active && ambientSec >= m.nextAt) {
        this._spawnMeteor(m, ambientSec)
      }
      const pIdx = i * 6
      if (m.active) {
        m.age += dt
        if (m.age >= m.life) m.active = false
      }
      if (m.active && i < activeSlots) {
        const prog = m.age / m.life
        const fade = Math.sin(Math.min(1, prog) * Math.PI)
        const hx = m.start.x + m.vel.x * m.age
        const hy = m.start.y + m.vel.y * m.age
        const hz = m.start.z + m.vel.z * m.age
        const tailT = Math.max(0, m.age - m.tailLen)
        const tx = m.start.x + m.vel.x * tailT
        const ty = m.start.y + m.vel.y * tailT
        const tz = m.start.z + m.vel.z * tailT

        pos[pIdx] = hx; pos[pIdx + 1] = hy; pos[pIdx + 2] = hz
        pos[pIdx + 3] = tx; pos[pIdx + 4] = ty; pos[pIdx + 5] = tz

        const headB = fade * 1.2
        col[pIdx] = m.tint.r * headB
        col[pIdx + 1] = m.tint.g * headB
        col[pIdx + 2] = m.tint.b * headB
        col[pIdx + 3] = m.tint.r * fade * 0.04
        col[pIdx + 4] = m.tint.g * fade * 0.05
        col[pIdx + 5] = m.tint.b * fade * 0.10
      } else {
        pos[pIdx] = pos[pIdx + 1] = pos[pIdx + 2] = 0
        pos[pIdx + 3] = pos[pIdx + 4] = pos[pIdx + 5] = 0
        col[pIdx] = col[pIdx + 1] = col[pIdx + 2] = 0
        col[pIdx + 3] = col[pIdx + 4] = col[pIdx + 5] = 0
      }
    }
    this.meteorsLine.geometry.attributes.position.needsUpdate = true
    this.meteorsLine.geometry.attributes.color.needsUpdate = true
  }

  dispose() {
    this.mesh.geometry.dispose()
    this.mesh.material.dispose()
    this.sparklePoints.geometry.dispose()
    this.sparklePoints.material.dispose()
    this.meteorsLine.geometry.dispose()
    this.meteorsLine.material.dispose()
  }
}
