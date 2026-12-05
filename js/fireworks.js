import config from './config.js'
import { clamp, mix, starTime } from './timeline.js'

// Times denote the burst. Sampling by age makes seeking and pausing deterministic.
const title = config.shots.find(row => row[1] === 'title')[0] / config.playbackRate
const finale = config.shots[config.shots.length-2][0] / config.playbackRate
const cues = [
  [starTime,0,3.7,1], [starTime+.15,-1.9,2.9,.8], [starTime+.30,1.9,3.1,.8],
  [title,-2,2.6,.9], [title+.15,2,2.8,.9],
  [finale,-1.9,2.6,1], [finale+.18,0,3.5,1.2], [finale+.36,1.9,2.7,1]
]
const capacity = 6
const palettes = [
  [[1,.64,.21],[1,.25,.22],[.25,.85,.58],[1,.9,.55]],
  [[.75,.46,1],[1,.55,.85],[.52,.72,1],[1,.91,1]],
  [[.15,1,1],[1,.16,.67],[.43,.36,1],[.76,1,1]]
]
class Fireworks {
  constructor() {
    this.vertices = new Float32Array(capacity*96*6)
    this.taps = Array.from({length:capacity},()=>({age:3}))
    this.next = 0
  }
  clear() { this.taps.forEach(t=>{t.age=3}) }
  tap(x,y) {
    Object.assign(this.taps[this.next++ % capacity],{x,y,age:0})
  }
  sample(seconds,dt,space,lift,low,purple,cyber) {
    this.count=0
    this.remaining=3
    this.brightness=low ? .5 : 1
    this.colors=palettes[0].map((rgb,i)=>rgb.map((v,k)=>
      v*(1-purple-cyber)+palettes[1][i][k]*purple+palettes[2][i][k]*cyber))
    this.limit=low ? 48 : 96
    for (const tap of this.taps) {
      tap.age+=dt
      if(tap.age<2.1) this.burst(tap.age,tap.x,tap.y,.8)
    }
    for(const [at,x,y,size] of cues) {
      const age=seconds-at
      if(age<-.55 || age>=2.1) continue
      const cx=clamp(x,-.73/space[0],.73/space[0])
      const cy=clamp(y,(-.7-lift)/space[1],(.76-lift)/space[1])
      this.burst(age,cx,cy,size)
    }
    return this.count
  }
  point(x,y,size,color,alpha) {
    const v=this.vertices, i=this.count++*6
    v[i]=x; v[i+1]=y; v[i+2]=size
    for(let k=0;k<3;k++) v[i+3+k]=color[k]*alpha*this.brightness
  }
  burst(age,x,y,size) {
    if(this.remaining<=0) return
    this.remaining--
    if(age<0) {
      for(let i=0;i<16;i++) {
        const t=1+(age-i*.009)/.55
        if(t>0) this.point(x,y-1.85*(1-t),i?5:13,this.colors[3],(1-i/16)*Math.min(1,t*6))
      }
      return
    }
    const travel=(1-Math.exp(-1.8*age))/1.8
    for(let i=0;i<this.limit;i++) {
      const seed=Math.sin(i*78.233+x*42+y)*43758.5453
      const r=seed-Math.floor(seed), life=1.2+.9*r
      if(age>=life) continue
      const angle=i*2.39996+x+.17*r
      const d=travel*size*(.52+2.05*Math.sqrt(r))
      const fade=Math.min(1,(life-age)*1.6)*(.77+.23*Math.cos(age*19+i))
      this.point(x+d*Math.cos(angle),y+d*Math.sin(angle)-.46*age*age,
        (5+4*r)*size,this.colors[i%4],fade*mix(.38,1,clamp(age*16)))
    }
  }
}
const shader = {
  vertex: `attribute vec3 a_pose,a_rgb;
    uniform vec2 u_space;
    uniform float u_lift,u_pixel;
    varying mediump vec3 ink;
    void main(){
      gl_Position=vec4(a_pose.xy*u_space+vec2(0.,u_lift),0.,1.);
      gl_PointSize=a_pose.z*u_pixel;
      ink=a_rgb;
    }`,
  fragment: `precision mediump float;
    varying mediump vec3 ink;
    void main(){
      vec2 p=2.*gl_PointCoord-1.;
      float r=dot(p,p);
      gl_FragColor=vec4(ink*(exp(-22.*r)+.21*exp(-5.*r)),1.);
    }`
}
export { Fireworks, shader }
