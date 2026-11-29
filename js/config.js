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
  title: '愿星光落肩头，温暖伴朝夕',
  message: '圣诞快乐',
  captions: [
    { start: 0.6, end: 3.7, text: '愿星光落肩头，温暖伴朝夕' },
    { start: 4.1, end: 7.7, text: '粒子圣诞树' }
  ],
  // Each row is [time, figure, theme]; the scene holds between identical rows.
  shots: [
    [0, 'tree', 'gold'], [8, 'tree', 'gold'],
    [12.5, 'cloud', 'gold'], [22, 'cloud', 'gold'],
    [27, 'cloud', 'blue'], [36, 'cloud', 'blue'],
    [41, 'cloud', 'pink'], [50, 'cloud', 'pink'],
    [55, 'tree', 'pink'], [58, 'tree', 'pink'],
    [60, 'cloud', 'gold'], [63.2, 'title', 'gold'], [66.7, 'title', 'gold'],
    [69, 'cloud', 'gold'], [72, 'message', 'green'], [75.6, 'message', 'green'],
    [78, 'cloud', 'green'], [81, 'flag', 'red'], [84.6, 'flag', 'red'],
    [87, 'cloud', 'red'], [90, 'heart', 'red'], [93, 'heart', 'red'],
    [95, 'cloud', 'gold'], [98, 'tree', 'gold']
  ],
  photos: [
    { path: './assets/panda-4640e9cdc906.webp', width: 720, height: 540,
      peek: { path: './assets/panda-peek-7d6d7ad82233.webp', width: 400, height: 330 },
      reveal: [13, 16, 20.5, 24] },
    { path: './assets/winter-092486147522.webp', width: 720, height: 540,
      reveal: [37, 40, 45, 49.5] },
    { path: './assets/night-e2a70c5870cb.webp', width: 720, height: 540 }
  ],
  hidePhotos: [56, 59.7],
  showPhotos: [95.5, 98]
}
