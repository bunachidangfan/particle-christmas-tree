import config from './config.js'
import masks from './text-masks.js'

const TAU = Math.PI * 2

function rng(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
}

function points(seed, generate) {
  const random = rng(seed)
  const vertices = new Float32Array(config.particleCount * 4)
  for (let i = 0; i < config.particleCount; i++) {
    vertices.set(generate(random, i), i * 4)
  }
  return vertices
}

function starVertices(radius, rotation = Math.PI / 2) {
  return Array.from({ length: 10 }, (_, index) => {
    const angle = rotation + TAU * index / 10
    const r = radius * (index % 2 === 0 ? 1 : 0.382)
    return [r * Math.cos(angle), r * Math.sin(angle)]
  })
}

function pointInPolygon(x, y, polygon) {
  let inside = false
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [xi, yi] = polygon[i]
    const [xj, yj] = polygon[j]
    if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) {
      inside = !inside
    }
  }
  return inside
}

function sampleStar(random, vertices, radius) {
  let x, y
  do {
    x = (random() * 2 - 1) * radius
    y = (random() * 2 - 1) * radius
  } while (!pointInPolygon(x, y, vertices))
  return [x, y]
}

function ribbonPoint(level, purple = false, offset = 0) {
  const angle = TAU * ((purple ? 4.4 : 5.25) * level + 0.1 + offset)
  const radius = 2.34 * (1 - level)
  return [radius * Math.cos(angle), -2.72 + 5.65 * level, radius * Math.sin(angle)]
}

function tree(purple = false) {
  const star = purple
    ? [[0,0.48], [0.085,0.07], [0.34,0], [0.085,-0.07],
      [0,-0.48], [-0.085,-0.07], [-0.34,0], [-0.085,0.07]]
    : starVertices(0.43)
  return points(604, (random, index) => {
    const fraction = index / config.particleCount
    if (index === 0) return [0, 2.93, 0, 11]
    if (fraction < 0.071) {
      const [x, y] = sampleStar(random, star, purple ? 0.48 : 0.43)
      return [x, y + 2.93, (random() - 0.5) * 0.095, 2]
    }
    if (fraction < 0.093) {
      const radius = 0.205 * Math.sqrt(random())
      const angle = random() * TAU
      return [radius * Math.cos(angle), -2.73 - random() * 0.49, radius * Math.sin(angle), purple ? 6 : 0]
    }
    if (purple && fraction < 0.149) {
      const angle = random() * TAU
      const radius = 3 * Math.sqrt(random())
      return [radius * Math.cos(angle), -3.01 - 0.18 * random(), radius * Math.sin(angle), 13]
    }
    if (fraction < (purple ? 0.326 : 0.243)) {
      const level = random()
      const [x, y, z] = ribbonPoint(level, purple, purple && index % 2 ? 0.5 : 0)
      const spread = random() < 0.15 ? 0.23 : 0.10
      return [x + (random() - 0.5) * spread, y + (random() - 0.5) * spread,
        z + (random() - 0.5) * spread, 10]
    }
    const level = 1 - Math.pow(random(), 0.71)
    const angle = random() * TAU
    const tier = 1 - 0.15 * ((level * 7) % 1)
    const branch = 0.90 + 0.1 * Math.cos(12 * angle + 22 * level)
    const surface = random() < 0.78 ? 0.60 + 0.4 * Math.sqrt(random()) : Math.sqrt(random())
    const radius = (2.31 * (1 - level) + 0.055) * tier * branch * surface
    const light = random()
    const role = light < 0.024 ? 7 : light < 0.059 ? 8 : light < 0.098 ? 9 : 6
    return [radius * Math.cos(angle), -2.79 + 5.37 * level + (random() - 0.5) * 0.16,
      radius * Math.sin(angle), role]
  })
}

function cloud() {
  return points(771, (random) => {
    const angle = random() * TAU
    const height = 2 * random() - 1
    const radial = Math.pow(random(), 0.3)
    const band = radial * Math.sqrt(1 - height * height)
    const outer = random() > 0.94 ? 1.13 : 1
    return [2.64 * band * Math.cos(angle) * outer, height * radial * 2.72 * outer,
      2.15 * band * Math.sin(angle), random() > 0.91 ? 1 : 0]
  })
}

function flag() {
  const unit = 0.177
  const stars = [[5, 5, 3], [10, 2, 1], [12, 4, 1], [12, 7, 1], [10, 9, 1]]
    .map(([x, y, radius], index) => ({
      x, y, radius,
      outline: starVertices(radius, index === 0 ? Math.PI / 2 : Math.atan2(y - 5, 5 - x))
    }))
  return points(1437, (random, index) => {
    const emphasized = index < config.particleCount * 0.12
    const star = emphasized ? stars[random() < 0.69 ? 0 : 1 + Math.floor(random() * 4)] : null
    const local = star ? sampleStar(random, star.outline, star.radius) : null
    const x = star ? star.x + local[0] : random() * 30
    const y = star ? star.y - local[1] : random() * 20
    const golden = emphasized || stars.some((item) =>
      Math.abs(x - item.x) <= item.radius && Math.abs(y - item.y) <= item.radius
        && pointInPolygon(x - item.x, item.y - y, item.outline))
    const wave = 0.18 * Math.sin(x * 0.33) * (x / 30)
    return [(x - 15) * unit, (10 - y) * unit + wave, 0.09 * Math.sin(x * 0.34), golden ? 3 : 4]
  })
}

function heart() {
  return points(405, (random) => {
    let x, y
    do {
      x = (random() * 2 - 1) * 1.2
      y = (random() * 2 - 1) * 1.3
    } while ((x * x + y * y - 1) ** 3 - x * x * y ** 3 > 0)
    const z = (random() - 0.5) * (1 - Math.min(0.93, Math.abs(x) * 0.6))
    return [x * 2.22, (y - 0.12) * 2.30, z, random() > 0.88 ? 1 : 0]
  })
}

function readCanvasText(text, canvas) {
  const width = 512
  const height = 128
  const context = canvas.getContext('2d')
  context.clearRect(0, 0, width, height)
  context.fillStyle = '#fff'
  context.textAlign = 'center'
  context.textBaseline = 'middle'
  // 逗号分句时排成两行，避免整句被压扁成一条细带
  const lines = text.split('，').filter(Boolean)
  const size = lines.length > 1 ? 52 : 76
  const pitch = size * 1.2
  context.font = `bold ${size}px sans-serif`
  lines.forEach((line, index) => {
    const y = height / 2 + (index - (lines.length - 1) / 2) * pitch
    context.fillText(line, width / 2, y, width - 12)
  })
  const rgba = context.getImageData(0, 0, width, height).data
  const ink = []
  for (let y = 0; y < height; y += 2) {
    for (let x = 0; x < width; x += 2) {
      if (rgba[(y * width + x) * 4 + 3] >= 115) ink.push([x, y])
    }
  }
  return ink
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

function textFigure(text, fallback, canvas, seed) {
  let ink = []
  if (canvas && text !== fallback) {
    try {
      ink = readCanvasText(text, canvas)
    } catch (error) {
      console.warn('Unable to sample custom text on this device.', error)
    }
  }
  if (!ink.length) ink = readBundledText(masks[fallback])
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity
  ink.forEach(([x, y]) => {
    minX = Math.min(x, minX)
    maxX = Math.max(x, maxX)
    minY = Math.min(y, minY)
    maxY = Math.max(y, maxY)
  })
  const scale = Math.min(4.8 / Math.max(1, maxX - minX), (text === config.title ? 2.35 : 1.4) / Math.max(1, maxY - minY))
  const centerX = (maxX + minX) / 2
  const centerY = (maxY + minY) / 2
  return points(seed, (random) => {
    const [x, y] = ink[Math.floor(random() * ink.length)]
    return [(x - centerX) * scale + (random() - 0.5) * 0.024,
      (centerY - y) * scale + (random() - 0.5) * 0.024, (random() - 0.5) * 0.055, 5]
  })
}

function buildFigures(textCanvas, includeHeart = true) {
  return {
    tree: tree(),
    purpleTree: tree(true),
    cloud: cloud(),
    title: textFigure(config.title, '星光落肩，温暖朝夕', textCanvas, 85),
    message: textFigure(config.message, '圣诞快乐', textCanvas, 107),
    flag: flag(),
    ...(includeHeart ? { heart: heart() } : {})
  }
}

export { buildFigures, ribbonPoint }
