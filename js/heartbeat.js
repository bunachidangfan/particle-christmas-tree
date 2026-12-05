const TAU = Math.PI * 2
const clamp = n => Math.max(0, Math.min(1, n))
const ease = n => { n = clamp(n); return n * n * (3 - 2 * n) }
const palettes = [
  [[255,146,185],[233,95,156],[255,186,106],[255,229,219]],
  [[213,175,255],[249,128,201],[156,145,255],[247,234,255]],
  [[90,244,255],[255,83,193],[132,130,255],[225,250,255]]
]

// Resample by arc length so the cleft and pointed tip have the same density as the lobes.
function outline(count) {
  const path = []
  let length = 0
  for (let i = 0; i <= 1024; i++) {
    const t = TAU * i / 1024
    const x = 16 * Math.sin(t) ** 3
    const y = -13*Math.cos(t) + 5*Math.cos(2*t) + 2*Math.cos(3*t) + Math.cos(4*t)
    if (i) length += Math.hypot(x-path[i-1].x, y-path[i-1].y)
    path.push({x,y,length})
  }
  let j = 0
  return Array.from({length:count}, (_,i) => {
    while (path[j].length < length*i/count) j++
    return path[j]
  })
}

function reflect(value) {
  const phase = ((value % 2) + 2) % 2
  return phase <= 1 ? phase : 2-phase
}

export class Heartbeat {
  constructor(canvas) {
    this.canvas = canvas
    this.ctx = canvas.getContext('2d')
    this.near = this.speed = this.phase = 0
    this.previous = null
    this.particles = outline(284).map(target => ({
      target, x:Math.random(), y:Math.random(), vx:(Math.random()-.5)*20, vy:(Math.random()-.5)*20,
      seed:Math.random()*TAU, radius:.55+Math.random()*1.05,
      color:Math.floor(Math.random()*4)
    }))
    const pointerSurface = canvas.parentElement
    pointerSurface.addEventListener('pointermove', event => {
      const rect = canvas.getBoundingClientRect()
      if (!rect.width) return
      const distance = Math.hypot(event.clientX-rect.left-rect.width/2,event.clientY-rect.top-rect.height/2)
      this.near = 1-ease(distance/(Math.min(rect.width,rect.height)*.44))
    })
    pointerSurface.addEventListener('pointerleave', () => {this.near=0})
  }

  draw(seconds, reduced = false, theme = [1,0,0]) {
    const {canvas, ctx} = this
    const w = canvas.clientWidth, h = canvas.clientHeight
    if (!w || !h) return
    const dpr = Math.min(devicePixelRatio || 1, 1.5)
    if (canvas.width!==Math.round(w*dpr) || canvas.height!==Math.round(h*dpr)) {
      canvas.width=Math.round(w*dpr); canvas.height=Math.round(h*dpr)
    }
    ctx.setTransform(dpr,0,0,dpr,0,0)
    const dt = seconds-this.previous
    if (this.previous===null || dt<0 || dt>.25) {
      this.phase = Math.max(0,seconds-.35)/1.5
      this.speed = 0
    } else {
      this.speed += (this.near-this.speed)*(1-Math.exp(-dt*4))
      const elapsedBeat = Math.max(0,seconds-.35)-Math.max(0,this.previous-.35)
      this.phase += elapsedBeat/(1.5-.42*this.speed)
    }
    this.previous = seconds
    const beat = this.phase%1, peak=.29, side=Math.min(w,h), scale=side*.40/32
    // Let the outline read before the squeeze; keep it together through the recoil.
    const squeeze = reduced ? 0 : ease((beat-.19)/.10)*(1-ease((beat-peak)/.12))
    const recoil = reduced ? 0 : ease((beat-peak)/.12)*(1-ease((beat-.41)/.18))
    const widthScale = 1-.15*squeeze+.11*recoil
    const heightScale = 1-.10*squeeze+.07*recoil
    ctx.clearRect(0,0,w,h)
    const colors=palettes[0].map((rgb,i)=>rgb.map((_,c)=>Math.round(
      theme.reduce((sum,weight,k)=>sum+weight*palettes[k][i][c],0))).join(','))
    const age = beat-peak
    if (!reduced && age>=0) {
      const power=(1-Math.exp(-age*90))*Math.exp(-age*7)*(1+.22*this.speed)
      const radius=side*(.08+.29*(1-Math.exp(-age*14)))
      const glow=ctx.createRadialGradient(w/2,h/2,0,w/2,h/2,radius)
      glow.addColorStop(0,'rgba(255,232,222,'+.49*power+')')
      glow.addColorStop(.33,'rgba('+colors[1]+','+.32*power+')')
      glow.addColorStop(.7,'rgba('+colors[2]+','+.14*power+')')
      glow.addColorStop(1,'rgba(161,95,198,0)')
      ctx.fillStyle=glow; ctx.fillRect(w/2-radius,h/2-radius,radius*2,radius*2)
    }
    for (const p of this.particles) {
      const drift=reduced?0:seconds, noise=Math.sin(p.seed+drift*.8)
      const x=3+(w-6)*reflect(p.x+(p.vx*drift+noise*3)/w)
      const y=3+(h-6)*reflect(p.y+(p.vy*drift+Math.cos(p.seed+drift*.71)*3)/h)
      const delay=.038*(1+Math.sin(p.seed))/2
      const release=.46+delay
      const pull=reduced?1:ease((beat-delay)/(.19-delay))*(1-ease((beat-release)/(1-release)))
      const tx=w/2+p.target.x*scale*widthScale+noise*1.05
      // The lower tip lags the upper lobes slightly as the heart springs outward.
      const tipLag=1-.045*recoil*clamp(p.target.y/17)
      const ty=h/2+(p.target.y-2.55)*scale*heightScale*tipLag+Math.cos(p.seed)*1.15
      const px=x+(tx-x)*pull, py=y+(ty-y)*pull
      ctx.fillStyle='rgb('+colors[p.color]+')'
      ctx.globalAlpha=.07+.09*pull
      ctx.beginPath();ctx.arc(px,py,p.radius*2.6,0,TAU);ctx.fill()
      ctx.globalAlpha=.42+.32*pull+.12*Math.sin(p.seed)**2
      ctx.beginPath();ctx.arc(px,py,p.radius,0,TAU);ctx.fill()
    }
    ctx.globalAlpha=1
  }
}
