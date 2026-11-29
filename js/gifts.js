// Slots keep their storage between bursts. Each box follows a ballistic arc and one bounce.
const capacity = 48
class Gifts {
  constructor() {
    this.slots = Array.from({ length: capacity }, () => ({ active: false }))
    this.vertices = new Float32Array((capacity + 1) * 8)
  }

  launch(x, y, low) {
    const active = this.slots.reduce((n,box) => n + Number(box.active),0)
    let remaining = Math.min(low ? 4 : 9,(low ? 16 : capacity)-active)
    if (remaining <= 0) return
    for (const box of this.slots) {
      if (box.active) continue
      const floor = -3.0 + Math.random() * 0.24
      Object.assign(box, { active: true, age: 0, x, y: Math.max(floor, y), floor,
        vx: (Math.random() - 0.5) * 3.6, vy: 1.7 + Math.random() * 2.1,
        spin: (Math.random() - 0.5) * 7, size: 0.23 + Math.random() * 0.17, shade: Math.random() })
      if (--remaining === 0) break
    }
  }

  clear() { this.slots.forEach(box => { box.active = false }) }

  advance(dt) {
    let count = 0
    for (const b of this.slots) {
      if (!b.active) continue
      b.age += dt
      const gravity = 7.5
      const impact = Math.sqrt(b.vy * b.vy + 2 * gravity * (b.y - b.floor))
      const hit = (b.vy + impact) / gravity
      const bounce = impact * 0.24
      const settle = hit + 2 * bounce / gravity
      const rest = Math.max(0, b.age - settle)
      if (rest > 1.25) { b.active = false; continue }
      const travel = Math.min(b.age, hit)
      const rebound = Math.max(0, Math.min(b.age, settle) - hit)
      const x = b.x + b.vx * (travel + rebound * 0.38)
      const y = b.age < hit ? b.y + b.vy * travel - 0.5 * gravity * travel * travel
        : b.floor + bounce * rebound - 0.5 * gravity * rebound * rebound
      const i = count++ * 8
      this.vertices[i] = x
      this.vertices[i+1] = y
      this.vertices[i+2] = b.size
      this.vertices[i+3] = b.spin * (travel + rebound * 0.5)
      this.vertices[i+4] = b.shade
      this.vertices[i+5] = Math.min(1, (1.25 - rest) / 0.45)
    }
    return count
  }
}

const shader = {
  vertex: `
    attribute vec4 a_pose;
    attribute vec2 a_ink;
    uniform vec2 u_space;
    uniform float u_lift, u_size;
    varying mediump vec3 v_box;
    void main() {
      gl_Position = vec4(a_pose.xy * u_space + vec2(0.0,u_lift),0.0,1.0);
      gl_PointSize = a_pose.z * u_size;
      v_box = vec3(a_pose.w,a_ink);
    }`,
  fragment: `
    precision mediump float;
    uniform float u_purple, u_cyber;
    varying mediump vec3 v_box;
    void main() {
      vec2 p = gl_PointCoord * 2.0 - 1.0;
      if (v_box.y < 0.0) {
        gl_FragColor = vec4(0.88,0.72,1.0,exp(-4.8*dot(p,p))*v_box.z);
        return;
      }
      p = mat2(cos(v_box.x),-sin(v_box.x),sin(v_box.x),cos(v_box.x))*p;
      vec2 q = vec2(abs(p.x),p.y);
      float top = -0.83 + q.x*0.48;
      float seam = -0.19 - q.x*0.48;
      float bottom = 0.78 - q.x*0.48;
      float edge = min(0.68-q.x,min(q.y-top,bottom-q.y));
      if(edge < 0.0) discard;
      vec3 box = mix(vec3(0.64,0.15,0.16),vec3(0.13,0.52,0.36),step(0.5,v_box.y));
      box = mix(box,mix(vec3(0.48,0.24,0.75),vec3(0.81,0.76,0.94),v_box.y),u_purple);
      box = mix(box,vec3(0.08,0.63,0.75),u_cyber);
      vec3 silk = mix(vec3(1.0,0.84,0.48),mix(vec3(0.80,0.86,1.0),vec3(0.62,0.9,1.0),v_box.y),max(u_purple,u_cyber));
      float stripe = q.y<seam ? step(abs(abs(p.y+0.51)-abs(p.x)*0.48),0.056) : step(abs(q.x-0.34),0.073);
      float shade = q.y < seam ? 1.12 : (p.x<0.0 ? 0.86:0.67);
      gl_FragColor=vec4(mix(box,silk,stripe)*shade,v_box.z*smoothstep(0.0,0.045,edge));
    }`
}
export { Gifts, shader }
