// 每批 16 片包含近、中、远景 1:6:9。低配只缩短绘制范围，保留同一批粒子。
const layers = [0, 1, 0, 1, 0, 2, 0, 1, 0, 1, 0, 0, 1, 0, 1, 0]
export const snowCount = low => (low ? 44 : 80) * layers.length
export const snowLayer = i => layers[i % layers.length]

export class SnowWind {
  speed = 0
  travel = 0

  advance(time, dt, treble) {
    // 风向缓慢改变。扰动周期的峰间距约 9–14 秒，阵风前后平滑过渡。
    const phase = time * 0.56 + 0.47 * Math.sin(time * 0.22)
    const gust = (0.5 + 0.5 * Math.sin(phase - 1.1)) ** 5
    const breeze = 0.095 * Math.sin(time * 0.23) + 0.062 * Math.cos(time * 0.39)
    const target = breeze + (0.31 + 0.045 * treble) * gust * Math.cos(time * 0.28)
    // 音频只影响目标风速，积分后的位置不会跟着拍点跳变。
    this.speed += (target - this.speed) * (1 - Math.exp(-dt * 2.4))
    this.travel += this.speed * dt
    return this.travel
  }
}
