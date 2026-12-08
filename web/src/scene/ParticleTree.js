import * as THREE from 'three'
import { config, masks } from '../shared.js'

const TAU = Math.PI * 2
export const PARTICLE_COUNT = 22000

function createRng(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
}

function starVertices(radius, rotation = Math.PI / 2) {
  return Array.from({ length: 10 }, (_, index) => {
    const angle = rotation + (TAU * index) / 10
    const r = radius * (index % 2 === 0 ? 1 : 0.382)
    return [r * Math.cos(angle), r * Math.sin(angle)]
  })
}

function pointInPolygon(x, y, polygon) {
  let inside = false
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [xi, yi] = polygon[i]
    const [xj, yj] = polygon[j]
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) {
      inside = !inside
    }
  }
  return inside
}

function samplePolygon(random, vertices, radius) {
  let x, y
  do {
    x = (random() * 2 - 1) * radius
    y = (random() * 2 - 1) * radius
  } while (!pointInPolygon(x, y, vertices))
  return [x, y]
}

export function ribbonPoint(level, purple = false, offset = 0) {
  // 起始相位对齐正前方（angle = PI/2），6.2 圈纤细盘旋升至树顶，底圈略超出树冠与冰湖衔接
  const angle = Math.PI / 2 + TAU * ((purple ? 6.2 : 6.0) * level + offset)
  const radius = (2.62 * Math.pow(1 - level, 0.94)) + 0.05
  return [radius * Math.cos(angle), -2.78 + 5.72 * level, radius * Math.sin(angle)]
}

function buildPoints(seed, gen) {
  const random = createRng(seed)
  const out = new Float32Array(PARTICLE_COUNT * 4)
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const p = gen(random, i)
    out[i * 4] = p[0]
    out[i * 4 + 1] = p[1]
    out[i * 4 + 2] = p[2]
    out[i * 4 + 3] = p[3]
  }
  return out
}

function generateTree(purple = false) {
  return buildPoints(purple ? 614 : 604, (random, index) => {
    const fraction = index / PARTICLE_COUNT
    // 树干微光粒子
    if (fraction < 0.032) {
      const radius = 0.21 * Math.sqrt(random())
      const angle = random() * TAU
      return [radius * Math.cos(angle), -2.73 - random() * 0.52, radius * Math.sin(angle), purple ? 6 : 0]
    }
    // 树底星尘光环
    if (fraction < (purple ? 0.12 : 0.075)) {
      const angle = random() * TAU
      const radius = 3.35 * Math.pow(random(), 0.58)
      return [radius * Math.cos(angle), -3.02 - 0.18 * random(), radius * Math.sin(angle), 13]
    }
    // 双螺旋星尘丝带粒子
    if (fraction < (purple ? 0.29 : 0.22)) {
      const level = random()
      const [x, y, z] = ribbonPoint(level, purple, index % 2 ? 0.5 : 0)
      const spread = random() < 0.18 ? 0.24 : 0.09
      return [
        x + (random() - 0.5) * spread,
        y + (random() - 0.5) * spread,
        z + (random() - 0.5) * spread,
        10
      ]
    }
    // 树冠主体：7 层锯齿 + 12 瓣松枝起伏 + 表面星尘聚集
    const level = 1 - Math.pow(random(), 0.7)
    const angle = random() * TAU
    const tier = 1 - 0.16 * ((level * 7) % 1)
    const branch = 0.88 + 0.12 * Math.cos(12 * angle + 22 * level)
    const surface = random() < 0.8 ? 0.62 + 0.38 * Math.sqrt(random()) : Math.sqrt(random())
    const radius = (2.34 * (1 - level) + 0.05) * tier * branch * surface
    const light = random()
    const role = light < 0.028 ? 7 : light < 0.068 ? 8 : light < 0.112 ? 9 : 6
    return [
      radius * Math.cos(angle),
      -2.79 + 5.38 * level + (random() - 0.5) * 0.15,
      radius * Math.sin(angle),
      role
    ]
  })
}

function generateCloud() {
  return buildPoints(771, (random) => {
    const angle = random() * TAU
    const height = 2 * random() - 1
    const radial = Math.pow(random(), 0.34)
    const band = radial * Math.sqrt(1 - height * height)
    const outer = random() > 0.9 ? 1.35 : 1.0
    return [
      3.6 * band * Math.cos(angle) * outer,
      height * radial * 3.1 * outer,
      3.2 * band * Math.sin(angle) * outer,
      random() > 0.88 ? 1 : 0
    ]
  })
}

function generateFlag() {
  const unit = 0.18
  const stars = [[5, 5, 3], [10, 2, 1], [12, 4, 1], [12, 7, 1], [10, 9, 1]].map(([x, y, radius], index) => ({
    x, y, radius,
    outline: starVertices(radius, index === 0 ? Math.PI / 2 : Math.atan2(y - 5, 5 - x))
  }))
  return buildPoints(1437, (random, index) => {
    const emphasized = index < PARTICLE_COUNT * 0.14
    const star = emphasized ? stars[random() < 0.69 ? 0 : 1 + Math.floor(random() * 4)] : null
    const local = star ? samplePolygon(random, star.outline, star.radius) : null
    const x = star ? star.x + local[0] : random() * 30
    const y = star ? star.y - local[1] : random() * 20
    const golden = emphasized || stars.some((item) =>
      Math.abs(x - item.x) <= item.radius && Math.abs(y - item.y) <= item.radius &&
      pointInPolygon(x - item.x, item.y - y, item.outline))
    const wave = 0.18 * Math.sin(x * 0.33) * (x / 30)
    return [(x - 15) * unit, (10 - y) * unit + wave, 0.12 * Math.sin(x * 0.34), golden ? 3 : 4]
  })
}

function readBundledText(rows) {
  const ink = []
  rows.forEach((row, y) => {
    for (let i = 0; i < row.length; i++) {
      const bits = parseInt(row[i], 16)
      for (let bit = 0; bit < 4; bit++) {
        if (bits & (8 >> bit)) ink.push([i * 4 + bit, y])
      }
    }
  })
  return ink
}

function generateText(fallback, maxH, seed) {
  const ink = readBundledText(masks[fallback])
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity
  ink.forEach(([x, y]) => {
    minX = Math.min(x, minX); maxX = Math.max(x, maxX)
    minY = Math.min(y, minY); maxY = Math.max(y, maxY)
  })
  const scale = Math.min(4.9 / Math.max(1, maxX - minX), maxH / Math.max(1, maxY - minY))
  const cx = (maxX + minX) / 2
  const cy = (maxY + minY) / 2
  return buildPoints(seed, (random) => {
    const [x, y] = ink[Math.floor(random() * ink.length)]
    return [
      (x - cx) * scale + (random() - 0.5) * 0.024,
      (cy - y) * scale + (random() - 0.5) * 0.024,
      (random() - 0.5) * 0.07,
      5
    ]
  })
}

const vertexShader = /* glsl */ `
  attribute vec4 a_from;
  attribute vec4 a_to;
  attribute vec4 a_violetFrom;
  attribute vec4 a_violetTo;
  attribute vec4 a_cloud;
  attribute vec2 a_seed;

  uniform vec2 u_turn;
  uniform vec3 u_color;
  uniform float u_mix;
  uniform float u_scatter;
  uniform float u_phase;
  uniform float u_pixel;
  uniform float u_festive;
  uniform float u_purple;
  uniform float u_cyber;
  uniform float u_grow;
  uniform float u_visibility;
  uniform float u_bloom;
  uniform float u_focusDist;
  uniform vec4 u_audio;
  uniform vec3 u_burst; // xy=world point, z=age

  varying vec3 v_color;
  varying float v_star;
  varying float v_bokeh;

  vec3 spinY(vec3 p, float angle) {
    float c = cos(angle);
    float s = sin(angle);
    return vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);
  }

  vec3 roleColor(float role, bool isPurple, float y) {
    if (isPurple) {
      if (role > 12.5) return vec3(0.62, 0.72, 1.0);
      if (role > 9.5) return mix(vec3(0.76, 0.84, 1.0), vec3(1.0, 0.99, 1.0), pow(a_seed.x, 0.5));
      if (role > 6.5) {
        // 银白冰晶主调上点缀少量暖金/红/冰蓝高光星点
        return a_seed.x < 0.25 ? vec3(0.54, 0.92, 1.0)
          : a_seed.x < 0.52 ? vec3(1.0, 0.84, 0.48)
          : a_seed.x < 0.76 ? vec3(1.0, 0.42, 0.68)
          : vec3(0.86, 0.76, 1.0);
      }
      // 镂空冷银白/淡冰紫冰晶粒子树冠
      if (role > 5.5) return mix(vec3(0.58, 0.66, 0.90), vec3(0.92, 0.95, 1.0), smoothstep(-2.79, 2.58, y) * 0.55 + a_seed.x * 0.45);
    }
    if (role < 0.5) return u_color * mix(0.72, 1.08, a_seed.x);
    if (role < 1.5) return mix(u_color, vec3(1.0, 0.95, 0.80), 0.48);
    if (role < 3.5) return vec3(1.0, 0.82, 0.24);
    if (role < 4.5) return vec3(1.0, 0.16, 0.20);
    if (role < 5.5) return mix(u_color, vec3(1.0), 0.10);
    if (role < 6.5) return mix(u_color * 0.82, vec3(0.08, 0.62, 0.34), u_festive);
    if (role < 7.5) return mix(u_color, vec3(1.0, 0.95, 0.76), u_festive);
    if (role < 8.5) return mix(u_color, vec3(1.0, 0.18, 0.14), u_festive);
    if (role < 9.5) return mix(u_color, vec3(0.18, 0.74, 1.0), u_festive);
    return vec3(1.0, 0.86, 0.62);
  }

  float roleSparkle(float role) {
    if (role < 0.5) return 0.72;
    if (role < 1.5) return 1.18;
    if (role < 4.5) return 0.95;
    if (role < 5.5) return 1.15; // 单独提亮粒子文字，避免在深空极光背景下偏暗
    if (role < 6.5) return 0.56;
    if (role < 7.5) return 1.08;
    if (role < 9.5) return mix(1.12, 1.38, u_festive);
    if (role < 10.5) return mix(1.20, 1.42, u_purple);
    return 0.65;
  }

  float weighted(vec4 v) {
    return mix(mix(v.x, v.y, u_mix), mix(v.z, v.w, u_mix), u_purple);
  }

  float inRange(vec4 roles, float low, float high) {
    return weighted(step(vec4(low), roles) - step(vec4(high), roles));
  }

  void main() {
    vec3 p = mix(spinY(a_from.xyz, u_turn.x), spinY(a_to.xyz, u_turn.y), u_mix);
    if (u_purple > 0.0) {
      vec3 vp = mix(spinY(a_violetFrom.xyz, u_turn.x), spinY(a_violetTo.xyz, u_turn.y), u_mix);
      p = mix(p, vp, u_purple);
    }

    // 自由赏树模式：聚树 <-> 散开星海的旋涡弹性爆发过渡
    if (u_scatter > 0.0001) {
      float localDelay = a_seed.x * 0.28;
      float s = smoothstep(localDelay, 1.0, u_scatter * 1.28);
      float swirl = sin(s * 3.1415926) * (1.8 + a_seed.y * 1.4);
      vec3 cloudPos = spinY(a_cloud.xyz, u_phase * 2.2 + a_seed.y * 0.8);
      p = mix(p, cloudPos, s);
      p = spinY(p, swirl);
    }

    // 对标参考视频：开场 0-3.4s 随领航星自底向上螺旋画树逐层绽放
    float hNorm = clamp((p.y + 3.15) / 6.05, 0.0, 1.0);
    float birthStart = hNorm * 0.84 + a_seed.x * 0.04;
    float settled = smoothstep(birthStart, birthStart + 0.14, u_grow);
    float unborn = 1.0 - settled;
    p = spinY(p, -1.6 * unborn);
    p.xz *= 1.0 + 0.24 * unborn;
    p.y -= 0.18 * unborn;

    // 轻微呼吸与星尘微颤
    float wave = u_phase * 24.0 + a_seed.y * 52.0;
    p.xy += vec2(sin(wave), cos(wave * 0.83)) * (0.02 + 0.028 * u_scatter);

    // 点击星光扩散冲击波
    if (u_burst.z < 1.0) {
      vec2 radial = p.xy - u_burst.xy;
      float dist = length(radial);
      float blast = (1.0 - smoothstep(0.0, 2.8, dist)) * sin(3.14159 * u_burst.z) * exp(-2.1 * u_burst.z);
      p.xy += (radial / max(dist, 0.08)) * blast * 2.1;
      p.z += blast * 0.72 * sin(a_seed.x * 6.2831);
    }

    vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mvPos;

    float camDist = max(1.5, -mvPos.z);
    float dof = clamp(abs(camDist - u_focusDist) / 5.4, 0.0, 1.0);
    v_bokeh = dof;

    vec4 roles = vec4(a_from.w, a_to.w, a_violetFrom.w, a_violetTo.w);
    float twinkle = 0.66 + 0.34 * pow(0.5 + 0.5 * cos(wave), 3.0);
    // 收光：压低单颗粒子叠加权重，呈现柔和星雾微光而不糊白
    float intensity = (0.24 + 0.38 * a_seed.x) * twinkle *
      weighted(vec4(roleSparkle(roles.x), roleSparkle(roles.y), roleSparkle(roles.z), roleSparkle(roles.w)));

    vec3 baseTint = mix(roleColor(roles.x, false, a_from.y), roleColor(roles.y, false, a_to.y), u_mix);
    vec3 violetTint = mix(roleColor(roles.z, true, a_violetFrom.y), roleColor(roles.w, true, a_violetTo.y), u_mix);
    v_color = mix(baseTint, violetTint, u_purple) * intensity;

    float foliage = inRange(roles, 5.5, 6.5);
    float light = inRange(roles, 6.5, 9.5);
    float ribbon = inRange(roles, 9.5, 10.5);
    float dust = inRange(roles, 12.5, 13.5);
    v_star = light;

    // 霓虹主题分层撞色：赛博青蓝树体 + 洋红/霓虹粉灯珠 + 冰青高光光带
    float cyberH = clamp((p.y + 2.79) / 5.38, 0.0, 1.0);
    vec3 cyberFoliage = mix(vec3(0.05, 0.34, 0.74), vec3(0.14, 0.88, 0.98), cyberH * 0.65 + a_seed.x * 0.35);
    vec3 cyberBulb = a_seed.x < 0.42 ? vec3(1.0, 0.16, 0.66) : a_seed.x < 0.78 ? vec3(1.0, 0.44, 0.88) : vec3(0.42, 0.98, 1.0);
    vec3 cyberRibbon = mix(vec3(0.35, 0.95, 1.0), vec3(0.95, 1.0, 1.0), pow(a_seed.x, 0.6));
    vec3 cyberCol = cyberFoliage * foliage + cyberBulb * light + cyberRibbon * ribbon;
    v_color = mix(v_color, cyberCol * intensity * 1.06, u_cyber * clamp(foliage + light + ribbon, 0.0, 1.0));

    // 音频中频与闪烁律动
    v_color *= mix(1.0, 0.84 + 0.32 * cos(wave + u_audio.z), light);
    v_color = mix(v_color, v_color.brg, light * u_audio.y * 0.78);

    // 刚诞生瞬间轻微提亮余辉
    float birthGlow = 1.0 + 0.45 * settled * unborn;
    v_color *= birthGlow * mix(1.0, 0.52, dust);
    v_color *= settled * u_visibility * mix(1.0, 0.58, dof * 0.75);

    // 粒子尺寸：树身保留柔和星雾微光，灯珠略大形成星芒层次
    float glint = step(0.992, a_seed.y);
    float size = 1.85 + 1.15 * a_seed.x + 2.2 * glint + (2.7 + 1.5 * a_seed.x) * light;
    size *= 1.0 + u_audio.x * clamp(foliage + light, 0.0, 1.0);
    size = mix(size, 1.65 + 0.9 * a_seed.x, ribbon);
    size = mix(size, 1.5 + 1.8 * a_seed.x, dust);
    size *= 1.0 + dof * 1.35;
    size *= 1.0 + 0.18 * u_bloom * light;

    float perspective = 11.5 / camDist;
    gl_PointSize = min(size * perspective * u_pixel, 36.0 * u_pixel);
  }
`

const fragmentShader = /* glsl */ `
  varying vec3 v_color;
  varying float v_star;
  varying float v_bokeh;

  void main() {
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    float r2 = dot(p, p);
    if (r2 > 1.0) discard;

    // 柔和星雾微光：核部克制不发白，外围带淡淡柔雾过渡
    float sharp = 0.56 * exp(-6.2 * r2) + 0.30 * exp(-2.2 * r2);
    float bokehDisc = smoothstep(1.0, 0.22, r2) * (0.50 + 0.40 * smoothstep(0.28, 0.85, r2));
    float core = mix(sharp, bokehDisc * 0.62, v_bokeh * 0.82);

    // 灯珠星芒尖角
    vec2 arms = abs(p);
    float starShape = max(0.0, 1.0 - pow(pow(arms.x, 0.58) + pow(arms.y, 0.58), 1.72));
    core = mix(core, mix(starShape * 1.35, bokehDisc * 0.82, v_bokeh * 0.65), v_star);

    float edge = 1.0 - smoothstep(0.62, 1.0, r2);
    gl_FragColor = vec4(v_color * core * edge, 1.0);
  }
`

const reflectionVertex = /* glsl */ `
  attribute vec4 a_tree;
  attribute vec4 a_violet;
  attribute vec2 a_seed;

  uniform float u_turn;
  uniform float u_phase;
  uniform float u_pixel;
  uniform float u_purple;
  uniform float u_cyber;
  uniform float u_grow;
  uniform float u_opacity;

  varying vec3 v_color;
  varying float v_alpha;

  vec3 spinY(vec3 p, float angle) {
    float c = cos(angle);
    float s = sin(angle);
    return vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);
  }

  void main() {
    vec3 src = mix(a_tree.xyz, a_violet.xyz, u_purple);
    src = spinY(src, u_turn);

    float hNorm = clamp((src.y + 3.15) / 6.05, 0.0, 1.0);
    float settled = smoothstep(hNorm * 0.84, hNorm * 0.84 + 0.14, u_grow);

    // 沿雪地镜面 y = -3.14 镜像翻转并叠加柔和水平水波纹
    float distAbove = max(0.0, src.y + 3.14);
    float ripple = sin(distAbove * 5.5 + u_phase * 28.0 + a_seed.y * 12.0) * (0.03 + 0.025 * distAbove);
    vec3 p = vec3(src.x + ripple, -3.14 - distAbove * 0.72, src.z);

    vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mvPos;

    vec3 cClassic = vec3(0.68, 0.88, 0.86);
    vec3 cPurple = vec3(0.76, 0.84, 1.0);
    vec3 cCyber = vec3(0.36, 0.92, 1.0);
    vec3 tint = mix(cClassic, cPurple, u_purple);
    tint = mix(tint, cCyber, u_cyber);
    v_color = tint * (0.62 + 0.38 * a_seed.x);
    v_alpha = settled * u_opacity * exp(-0.42 * distAbove) * 0.30;

    gl_PointSize = min((2.2 + 2.0 * a_seed.x) * (11.0 / max(1.5, -mvPos.z)) * u_pixel, 14.0 * u_pixel);
  }
`

const reflectionFragment = /* glsl */ `
  varying vec3 v_color;
  varying float v_alpha;
  void main() {
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    float r2 = dot(p, p);
    if (r2 > 1.0 || v_alpha < 0.004) discard;
    float glow = exp(-2.6 * r2) * (1.0 - smoothstep(0.55, 1.0, r2));
    gl_FragColor = vec4(v_color * glow * v_alpha, 1.0);
  }
`

export class ParticleTree {
  constructor() {
    this.figures = {
      tree: generateTree(false),
      purpleTree: generateTree(true),
      cloud: generateCloud(),
      title: generateText('星光落肩，温暖朝夕', 2.45, 85),
      message: generateText('圣诞快乐', 1.45, 107),
      flag: generateFlag()
    }

    // 生成乱序索引，便于低配画质直接裁剪绘制数量而不影响整体轮廓均匀度
    const random = createRng(13921)
    const seeds = new Float32Array(PARTICLE_COUNT * 2)
    const indices = new Uint16Array(PARTICLE_COUNT)
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      seeds[i * 2] = random()
      seeds[i * 2 + 1] = random()
      indices[i] = i
    }
    for (let i = PARTICLE_COUNT - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1))
      const tmp = indices[i]
      indices[i] = indices[j]
      indices[j] = tmp
    }

    this.buffers = {}
    for (const [name, data] of Object.entries(this.figures)) {
      this.buffers[name] = new THREE.BufferAttribute(data, 4)
    }

    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(PARTICLE_COUNT * 3), 3))
    geometry.setAttribute('a_from', this.buffers.tree)
    geometry.setAttribute('a_to', this.buffers.tree)
    geometry.setAttribute('a_violetFrom', this.buffers.purpleTree)
    geometry.setAttribute('a_violetTo', this.buffers.purpleTree)
    geometry.setAttribute('a_cloud', this.buffers.cloud)
    geometry.setAttribute('a_seed', new THREE.BufferAttribute(seeds, 2))
    geometry.setIndex(new THREE.BufferAttribute(indices, 1))
    // 禁用视锥剔除（粒子坐标在着色器中动态变形）
    geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 20)

    this.uniforms = {
      u_turn: { value: new THREE.Vector2(0, 0) },
      u_color: { value: new THREE.Color(1, 0.72, 0.38) },
      u_mix: { value: 0 },
      u_scatter: { value: 0 },
      u_phase: { value: 0 },
      u_pixel: { value: 1 },
      u_festive: { value: 0 },
      u_purple: { value: 1 },
      u_cyber: { value: 0 },
      u_grow: { value: 1 },
      u_visibility: { value: 1 },
      u_bloom: { value: 0.8 },
      u_focusDist: { value: 10.5 },
      u_audio: { value: new THREE.Vector4(0, 0, 0, 0) },
      u_burst: { value: new THREE.Vector3(0, 0, 1) }
    }

    this.material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: this.uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    })

    this.points = new THREE.Points(geometry, this.material)
    this.points.frustumCulled = false
    this.currentFrom = 'tree'
    this.currentTo = 'tree'

    // 树底微弱镜面星尘倒影（2,400 颗镜像采样点，零额外 RenderTarget 开销）
    const reflCount = 2400
    const reflTree = new Float32Array(reflCount * 4)
    const reflViolet = new Float32Array(reflCount * 4)
    const reflSeeds = new Float32Array(reflCount * 2)
    for (let i = 0; i < reflCount; i++) {
      const srcIdx = indices[i]
      reflTree.set(this.figures.tree.subarray(srcIdx * 4, srcIdx * 4 + 4), i * 4)
      reflViolet.set(this.figures.purpleTree.subarray(srcIdx * 4, srcIdx * 4 + 4), i * 4)
      reflSeeds[i * 2] = seeds[srcIdx * 2]
      reflSeeds[i * 2 + 1] = seeds[srcIdx * 2 + 1]
    }
    const reflGeo = new THREE.BufferGeometry()
    reflGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(reflCount * 3), 3))
    reflGeo.setAttribute('a_tree', new THREE.BufferAttribute(reflTree, 4))
    reflGeo.setAttribute('a_violet', new THREE.BufferAttribute(reflViolet, 4))
    reflGeo.setAttribute('a_seed', new THREE.BufferAttribute(reflSeeds, 2))
    reflGeo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, -5, 0), 16)

    this.reflectionUniforms = {
      u_turn: { value: 0 },
      u_phase: { value: 0 },
      u_pixel: { value: 1 },
      u_purple: { value: 1 },
      u_cyber: { value: 0 },
      u_grow: { value: 1 },
      u_opacity: { value: 1 }
    }
    this.reflectionMaterial = new THREE.ShaderMaterial({
      vertexShader: reflectionVertex,
      fragmentShader: reflectionFragment,
      uniforms: this.reflectionUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    })
    this.reflectionPoints = new THREE.Points(reflGeo, this.reflectionMaterial)
    this.reflectionPoints.frustumCulled = false
  }

  setShapes(fromName, toName) {
    const f = this.buffers[fromName] ? fromName : 'cloud'
    const t = this.buffers[toName] ? toName : 'cloud'
    if (f !== this.currentFrom) {
      this.points.geometry.setAttribute('a_from', this.buffers[f])
      this.points.geometry.setAttribute('a_violetFrom', this.buffers[f === 'tree' ? 'purpleTree' : f])
      this.currentFrom = f
    }
    if (t !== this.currentTo) {
      this.points.geometry.setAttribute('a_to', this.buffers[t])
      this.points.geometry.setAttribute('a_violetTo', this.buffers[t === 'tree' ? 'purpleTree' : t])
      this.currentTo = t
    }
  }

  setDensity(ratio) {
    const count = Math.max(1000, Math.round(PARTICLE_COUNT * ratio))
    this.points.geometry.setDrawRange(0, count)
  }

  dispose() {
    this.points.geometry.dispose()
    this.material.dispose()
    this.reflectionPoints.geometry.dispose()
    this.reflectionMaterial.dispose()
  }
}
