import * as THREE from 'three'

const TAU = 2 * Math.PI
const tiers = [
  // 枝梢高度、外缘半径、主枝数量
  [-2.51, 2.40, 29], [-1.86, 2.16, 26], [-1.24, 1.91, 25],
  [-0.64, 1.64, 22], [-0.08, 1.40, 21], [0.46, 1.17, 18],
  [0.96, 0.94, 16], [1.42, 0.71, 14], [1.85, 0.51, 11], [2.24, 0.32, 9]
]

export const heightLevel = y => THREE.MathUtils.clamp((y + 2.78) / 5.74, 0, 1)
export function ribbonPoint(level) {
  const angle = Math.PI / 2 + TAU * 6.2 * level
  const radius = 2.67 * Math.pow(1 - level, 0.94)
  return [radius * Math.cos(angle), -2.78 + 5.74 * level, radius * Math.sin(angle)]
}

// u 沿主枝从内向外，v 从左到右。粒子和松针共享同一组枝条坐标。
function bough(layer, index, u, v) {
  const [y, radius, count] = tiers[layer]
  const phase = index * 17.21 + layer * 9.32
  const size = 1 - layer * 0.053
  const angle = (index + v * (0.83 - 0.36 * u) + 0.24 * u * Math.sin(phase) + 0.08 * Math.sin(phase + 7 * u)) * TAU / count + layer * 2.4
  const edge = Math.abs(v)
  const comb = Math.sin(phase + 41 * v)
  const length = radius * (0.97 + 0.048 * Math.sin(phase) + 0.026 * Math.cos(phase * 2.4))
  const r = length * (1 - (1 - u) * Math.min(1, 1.16 / radius))
    * (1 - u * (0.129 * edge + 0.035 * comb))
  const lift = (layer === 9 ? 0.63 : 0.96 - layer * 0.025) * Math.pow(1 - u, 1.42)
  const dy = size * u * (0.13 * Math.sin(phase * 3) - 0.19 * edge + 0.034 * comb + 0.086 * u ** 5)
  return [r * Math.cos(angle), y + lift + dy, r * Math.sin(angle)]
}

export function pineParticle(random) {
  const layer = Math.min(tiers.length - 1, Math.floor(tiers.length * (1 - Math.pow(random(), 0.65))))
  const branch = Math.floor(random() * tiers[layer][2])
  const u = 0.18 + 0.82 * Math.sqrt(random())
  const v = random() * 2 - 1
  const [x, y, z] = bough(layer, branch, u, v)
  const snow = u > 0.72 && Math.abs(v) < 0.44
  return [x, y + random() * 0.085, z, snow ? 7 : random() < 0.018 ? 8 : 6]
}

// 一次绘制全部枝叶。切换到星海时用空间抖动溶解，保留深度遮挡，避免背面灯串透出来。
export function createPineCrown() {
  const positions = [], shades = [], indices = []
  const steps = [0, 0.25, 0.48, 0.66, 0.79, 0.9, 1]
  const across = 16
  tiers.forEach(([, , count], layer) => {
    for (let i = 0; i < count; i++) {
      for (let j = 0; j < steps.length; j++) {
        for (let k = 0; k <= across; k++) {
          const v = 2 * k / across - 1
          const seed = 0.5 + 0.5 * Math.sin(218.4 * k + i * 42.61 + layer * 9.3)
          const u = steps[j] * (1 - (k % 2) * 0.095 * seed)
          const n = positions.length / 3
          positions.push(...bough(layer, i, u, v))
          const ridge = 1 - Math.abs(v)
          const light = (0.16 + 0.84 * ridge) * (0.38 + 0.62 * seed) * u * u
          const ice = Math.max(0, 1 - Math.abs(v) * 4) * Math.max(0, (u - 0.48) * 2) * (0.36 + seed)
          shades.push(light, ice)
          if (j && k) {
            const prev = n - across - 1
            indices.push(prev - 1, prev, n, prev - 1, n, n - 1)
          }
        }
      }

      // 主枝两侧长出细小的斜向针簇，打破连续光滑的外缘。沿用同一索引缓冲。
      for (let n = 0; n < 36; n++) {
        const side = n % 2 === 0 ? 1 : -1
        const seed = 0.5 + 0.5 * Math.sin(n * 15.84 + i * 91.1 + layer * 1.7)
        const u = 0.44 + n * 0.014
        const v = side * (0.14 + 0.47 * seed)
        const a = bough(layer, i, u, v)
        const b = bough(layer, i, u + 0.035, v + side * 0.13)
        const tip = bough(layer, i, Math.min(1, u + 0.14), v + side * (0.27 + seed * 0.26))
        a[1] += 0.045
        b[1] += 0.044
        tip[1] -= 0.04 + 0.065 * seed
        const start = positions.length / 3
        positions.push(...a, ...b, ...tip)
        const light = 0.28 + seed * 0.55
        shades.push(light, 0.09, 0.16, 0, light * 0.48, 0)
        indices.push(start, start + 1, start + 2)
      }
    }
  })
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geometry.setAttribute('shade', new THREE.Float32BufferAttribute(shades, 2))
  geometry.setIndex(indices)
  const material = new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: {
      u_grow: { value: 0 }, u_visibility: { value: 0 },
      u_theme: { value: new THREE.Vector3() }
    },
    vertexShader: `
      attribute vec2 shade;
      varying vec2 vShade;
      varying float vLevel;
      void main() {
        vShade = shade;
        vLevel = (position.y + 2.78) / 5.74;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,
    fragmentShader: `
      uniform float u_grow, u_visibility;
      uniform vec3 u_theme;
      varying vec2 vShade;
      varying float vLevel;
      void main() {
        float alpha = u_visibility * smoothstep(vLevel, vLevel + 0.055, u_grow);
        float grain = fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(0.06711, 0.00584))));
        if (grain >= alpha) discard;
        vec3 needles = u_theme.x * vec3(0.018, 0.26, 0.13)
                     + u_theme.y * vec3(0.29, 0.055, 0.54)
                     + u_theme.z * vec3(0.018, 0.40, 0.65);
        vec3 col = vec3(0.003, 0.009, 0.032) + needles * vShade.x;
        vec3 snow = mix(vec3(0.45, 0.81, 1.25), vec3(1.0, 0.62, 1.35), u_theme.y);
        col += snow * vShade.y * vShade.y;
        gl_FragColor = vec4(col, 1.);
      }`
  })
  return new THREE.Mesh(geometry, material)
}
