// Cue times are in animation seconds, before applying playbackRate.
export default {
  playbackRate: 2,
  particleCount: 11200,
  themes: {
    gold: [1.0, 0.72, 0.38],
    blue: [0.29, 0.62, 1.0],
    pink: [1.0, 0.32, 0.67],
    green: [0.36, 1.0, 0.58],
    red: [1.0, 0.24, 0.31]
  },
  title: '星光落肩，温暖朝夕',
  message: '圣诞快乐',
  captions: [
    { start: 8.2, end: 12.2, text: '星光落肩，温暖朝夕' },
    { start: 12.8, end: 16, text: '粒子圣诞树' }
  ],
  // Each row is [time, figure, theme]; the scene holds between identical rows.
  shots: [
    [0, 'tree', 'gold'], [16, 'tree', 'gold'],
    [20.5, 'cloud', 'gold'], [30, 'cloud', 'gold'],
    [35, 'cloud', 'blue'], [44, 'cloud', 'blue'],
    [49, 'cloud', 'pink'], [58, 'cloud', 'pink'],
    [63, 'tree', 'pink'], [69, 'tree', 'pink'],
    [71, 'cloud', 'gold'], [74.2, 'title', 'gold'], [81.5, 'title', 'gold'],
    [83.8, 'cloud', 'gold'], [86.8, 'message', 'green'], [90.4, 'message', 'green'],
    [92.8, 'cloud', 'green'], [95.8, 'flag', 'red'], [99.4, 'flag', 'red'],
    [101.8, 'cloud', 'red'], [104.8, 'heart', 'red'], [111.8, 'heart', 'red'],
    [113.8, 'cloud', 'gold'], [118.8, 'tree', 'gold'], [124, 'tree', 'gold']
  ],
  photos: [
    { path: './assets/panda-4640e9cdc906.webp', width: 720, height: 540,
      peek: { path: './assets/panda-peek-7d6d7ad82233.webp', width: 400, height: 330 },
      reveal: [21, 24, 28.5, 32] },
    { path: './assets/winter-092486147522.webp', width: 720, height: 540,
      reveal: [46, 49, 53, 57.5] },
    { path: './assets/night-e2a70c5870cb.webp', width: 720, height: 540, reveal: [35, 38, 42.5, 46] }
  ],
  hidePhotos: [67, 70.7],
  showPhotos: [114.3, 118.8]
}
