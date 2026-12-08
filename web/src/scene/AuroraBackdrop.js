import * as THREE from 'three'

const skyVertex = /* glsl */ `
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

// 1. 背景天幕层：深蓝黑夜空 + 极淡流云带 + 柔和极光微韵 + 低饱和连绵远山剪影 + 冰湖底面
const skyFragment = /* glsl */ `
  uniform float u_time;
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
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = p * 2.05 + vec2(13.1, 7.7);
      a *= 0.5;
    }
    return v;
  }

  // 极淡流云与柔和极光帷幕（压低亮度，给前景银白粒子与彩色烟花留高对比）
  float curtain(vec2 uv, float t, float freq, float offset) {
    float wave = sin(uv.x * freq + t * 0.28 + offset) * 0.12
               + sin(uv.x * freq * 1.8 - t * 0.20 + offset * 1.5) * 0.06;
    float y = uv.y + wave;
    float band = smoothstep(-0.06, 0.16, y) * exp(-max(0.0, y - 0.08) * 3.8);
    float rays = 0.58 + 0.42 * noise(vec2(uv.x * 10.0 + t * 0.22 + offset, y * 2.0));
    return band * rays;
  }

  // 低饱和连绵远山轮廓高度函数
  float mountainHeight(float x, float freq, float amp, float seed) {
    float h = sin(x * freq + seed) * 0.45
            + sin(x * freq * 2.13 + seed * 1.7) * 0.28
            + sin(x * freq * 4.37 - seed * 0.8) * 0.15
            + noise(vec2(x * freq * 1.6 + seed, 1.5)) * 0.22;
    return amp * (0.52 + 0.48 * h);
  }

  float starField(vec2 uv, float scale, float density, float t) {
    vec2 g = uv * scale;
    vec2 id = floor(g);
    vec2 f = fract(g);
    float s = hash(id);
    if (s < density) return 0.0;
    vec2 pos = vec2(hash(id + 13.7), hash(id - 7.3)) * 0.66 + 0.17;
    float d = length(f - pos);
    float twinkle = 0.65 + 0.35 * sin(t * 2.0 + s * 42.0);
    return smoothstep(0.10, 0.0, d) * twinkle * (0.45 + 0.55 * fract(s * 91.3));
  }

  void main() {
    vec3 dir = normalize(vDir);
    float az = atan(dir.x, dir.z);
    float el = dir.y;
    vec2 skyUv = vec2(az / 3.1415926, el);

    // 1. 深蓝黑夜空底色（压低亮度与饱和度，凸显银白树冠与绚丽烟花）
    vec3 topCol = vec3(0.010, 0.018, 0.038) * u_theme.x
                + vec3(0.014, 0.013, 0.044) * u_theme.y
                + vec3(0.008, 0.016, 0.042) * u_theme.z;
    vec3 horCol = vec3(0.032, 0.068, 0.106) * u_theme.x
                + vec3(0.038, 0.036, 0.102) * u_theme.y
                + vec3(0.022, 0.056, 0.108) * u_theme.z;
    vec3 col = mix(horCol, topCol, smoothstep(-0.08, 0.62, el));

    // 极淡流云带
    float cloud = fbm(vec2(az * 2.2 + u_time * 0.035, el * 6.5));
    float cloudMask = smoothstep(0.02, 0.18, el) * (1.0 - smoothstep(0.32, 0.62, el));
    col += vec3(0.04, 0.07, 0.12) * smoothstep(0.42, 0.78, cloud) * cloudMask * 0.65;

    // 轻柔流动极光微韵（与主题联动但保持克制）
    vec3 aurA = vec3(0.10, 0.72, 0.54) * u_theme.x
              + vec3(0.18, 0.72, 0.66) * u_theme.y
              + vec3(0.10, 0.78, 0.92) * u_theme.z;
    vec3 aurB = vec3(0.18, 0.48, 0.88) * u_theme.x
              + vec3(0.48, 0.32, 0.92) * u_theme.y
              + vec3(0.84, 0.22, 0.68) * u_theme.z;
    float c1 = curtain(vec2(skyUv.x, el - 0.08), u_time, 2.7, 0.0);
    float c2 = curtain(vec2(skyUv.x, el - 0.18), u_time * 0.85, 3.9, 2.3);
    vec3 aurora = (aurA * c1 * 0.16 + aurB * c2 * 0.14) * smoothstep(-0.04, 0.10, el);
    col += aurora;

    // 深空微弱繁星
    vec2 starUv = vec2(az * 1.4, el * 2.2);
    float stars = starField(starUv, 15.0, 0.79, u_time) * 0.65
                + starField(starUv + 4.3, 29.0, 0.83, u_time * 1.2) * 0.38;
    col += vec3(0.84, 0.91, 1.0) * stars * smoothstep(0.02, 0.14, el);

    // 2. 低饱和连绵远山剪影（远近双层山脊，位于地平线 el = -0.10 附近）
    float horizon = -0.10;
    float mFar = horizon + mountainHeight(az, 3.2, 0.095, 1.1);
    float mNear = horizon + mountainHeight(az, 5.1, 0.058, 3.7);

    vec3 farMountCol = vec3(0.046, 0.072, 0.122);
    vec3 nearMountCol = vec3(0.028, 0.048, 0.088);
    float inFar = 1.0 - smoothstep(mFar - 0.004, mFar + 0.004, el);
    float inNear = 1.0 - smoothstep(mNear - 0.003, mNear + 0.003, el);
    // 山脊微弱冷月光勾边
    float farRim = smoothstep(mFar - 0.008, mFar, el) * inFar * 0.14;
    col = mix(col, farMountCol + vec3(0.14, 0.22, 0.34) * farRim, inFar);
    col = mix(col, nearMountCol, inNear);

    // 3. 地平线以下：深蓝镜面冰湖底色 + 极淡水平冰面微光与极光倒影
    float inLake = 1.0 - smoothstep(horizon - 0.004, horizon + 0.004, el);
    float lakeDepth = clamp((horizon - el) / 0.45, 0.0, 1.0);
    vec3 lakeCol = mix(vec3(0.032, 0.064, 0.112), vec3(0.010, 0.020, 0.044), lakeDepth);
    float iceShimmer = sin(el * 120.0 + noise(vec2(az * 14.0, el * 25.0)) * 3.0 + u_time * 0.6) * 0.5 + 0.5;
    lakeCol += vec3(0.04, 0.08, 0.14) * iceShimmer * (1.0 - lakeDepth) * 0.35;
    // 冰湖微弱极光倒影
    float reflAur = curtain(vec2(skyUv.x, (horizon - el) * 0.9), u_time, 2.7, 0.0);
    lakeCol += aurA * reflAur * 0.08 * (1.0 - lakeDepth);
    // 地平线冰岸微亮分界线
    float shoreLine = exp(-pow((el - horizon) * 140.0, 2.0)) * 0.12;
    col = mix(col, lakeCol, inLake) + vec3(0.28, 0.44, 0.62) * shoreLine;

    gl_FragColor = vec4(col, 1.0);
  }
`

export class AuroraBackdrop {
  constructor() {
    this.uniforms = {
      u_time: { value: 0 },
      u_theme: { value: new THREE.Vector3(0, 1, 0) }
    }
    const geo = new THREE.SphereGeometry(48, 40, 28)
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
  }

  update(timeSec, theme, camera) {
    this.uniforms.u_time.value = timeSec
    this.uniforms.u_theme.value.set(theme[0], theme[1], theme[2])
    this.mesh.position.copy(camera.position)
  }

  dispose() {
    this.mesh.geometry.dispose()
    this.mesh.material.dispose()
  }
}
