// 统一桥接核心共享模块（时间轴、文字点阵、音频律动与配置）
import config from './core/config.js'
import masks from './core/text-masks.js'
import timeline from './core/timeline.js'
import rhythm from './core/rhythm.js'

export { config, masks }
export const {
  openingAt, starTime, duration, clamp, mix, ramp, sample, photoFocus,
  Playback, QualityGuard, seekLabel, wrapAngle
} = timeline
export const { ring, stopBell, tuning, Rhythm, demoBands, AudioInput } = rhythm
