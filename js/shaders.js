const background = {
  vertex: `
    attribute vec2 a_corner;
    varying vec2 v_uv;
    void main() {
      v_uv = a_corner;
      gl_Position = vec4(a_corner, 0.0, 1.0);
    }
  `,
  fragment: `
    precision mediump float;
    uniform vec3 u_color;
    uniform float u_phase;
    uniform float u_aspect;
    uniform float u_purple;
    varying vec2 v_uv;

    float noise(vec2 p) {
      vec3 q = fract(vec3(p.xyx) * 0.1031);
      q += dot(q, q.yzx + 19.19);
      return fract((q.x + q.y) * q.z);
    }

    float stars(vec2 grid, float sparsity, float size) {
      vec2 cell = floor(grid);
      float seed = noise(cell);
      vec2 offset = vec2(noise(cell + 7.3), noise(cell - 12.7));
      float d = length(fract(grid) - offset * 0.68 - 0.16);
      float twinkle = 0.68 + 0.32 * cos(u_phase * 18.849556 + seed * 45.0);
      return step(sparsity, seed) * (1.0 - smoothstep(0.0, size, d)) * twinkle;
    }

    void main() {
      vec2 p = v_uv * vec2(max(1.0, u_aspect), max(1.0, 1.0 / u_aspect));
      float haze = exp(-1.18 * dot(p, p));
      float height = 0.5 - v_uv.y * 0.5;
      vec3 color = mix(vec3(0.045, 0.101, 0.129), vec3(0.117, 0.225, 0.268), height);
      color += vec3(0.021, 0.042, 0.050) * haze + u_color * 0.014 * haze;
      vec3 indigo = vec3(0.0392, 0.0196, 0.0941) * exp(-0.85 * dot(p,p));
      color = mix(color, indigo, u_purple);
      vec3 snowTint = mix(vec3(0.64,0.80,0.91),vec3(0.84,0.78,1.0),u_purple);
      color += 0.55 * snowTint * stars(p * 19.0 + vec2(18.1, 51.0 + u_phase * 27.0), 0.70, 0.105) * 0.57;
      color += 0.55 * snowTint * stars(p * 35.0 + vec2(104.0, -13.0 + u_phase * 31.0), 0.73, 0.087) * 0.34;
      gl_FragColor = vec4(color, 1.0);
    }
  `
}

// Both layers share the scene projection. Soft discs are drawn behind the tree.
const atmosphere = {
  vertex: `
    attribute vec4 a_seed;
    uniform vec2 u_space;
    uniform float u_lift, u_pixel, u_phase, u_orbit, u_wind;
    uniform mediump float u_air;
    varying float v_light;
    void main() {
      float angle = 6.2831853 * a_seed.x;
      float radius = sqrt(a_seed.y);
      float z = 2.45 * radius * sin(angle);
      vec3 p = vec3(4.9 * radius * cos(angle), -3.14 + 0.14 * a_seed.z, z);
      float diameter = mix(1.3, 3.1, a_seed.w);
      v_light = (0.20 + 0.52 * a_seed.z) * (1.0 - smoothstep(0.55, 1.06, radius));
      if (u_air > 1.5) {
        float fall = fract(a_seed.x + u_phase * (1.0 + floor(a_seed.w * 3.0)));
        float sway = sin(angle + u_phase * 37.7 + 7.0 * fall);
        float span = 1.12 / u_space.x;
        p = vec3((a_seed.y * 2.0 - 1.0) * span + sway * (0.10 + 0.45 * u_wind),
                 (0.5 - fall) * 2.1 / u_space.y, (a_seed.z - 0.5) * 3.2);
        diameter = 1.8 + 2.3 * a_seed.z;
        v_light = (0.22 + 0.36 * a_seed.z) * smoothstep(0.0,0.06,fall) * (1.0-smoothstep(0.93,1.0,fall));
      } else if (u_air > 0.5) {
        float drift = angle + 6.2831853 * u_phase;
        p = vec3((a_seed.y - 0.5) * 12.0 + 0.42 * sin(drift),
                 (a_seed.z - 0.5) * 8.0 + 0.46 * cos(drift), -2.0 - a_seed.w);
        diameter = mix(10.0, 36.0, a_seed.w);
        v_light = (0.045 + 0.105 * a_seed.w) * (0.76 + 0.24 * sin(drift));
      } else {
        float c = cos(u_orbit), s = sin(u_orbit);
        p.xz = vec2(c * p.x + s * z, -s * p.x + c * z);
      }
      float perspective = 12.0 / (12.0 - p.z);
      gl_Position = vec4(p.xy * u_space * perspective + vec2(0.0, u_lift), 0.0, 1.0);
      gl_PointSize = diameter * perspective * u_pixel;
    }
  `,
  fragment: `
    precision mediump float;
    uniform float u_purple, u_air;
    varying float v_light;
    void main() {
      vec2 offset = gl_PointCoord * 2.0 - 1.0;
      float radius2 = dot(offset, offset);
      float glow = exp(-mix(2.1, 3.5, step(0.5,u_air)) * radius2) * (1.0 - smoothstep(0.62, 1.0, radius2));
      vec3 tint = mix(vec3(0.67, 0.88, 1.0), vec3(0.73, 0.69, 1.0), u_purple);
      gl_FragColor = vec4(tint * v_light * glow, 1.0);
    }
  `
}

const particles = {
  vertex: `
    attribute vec4 a_from;
    attribute vec4 a_to;
    attribute vec4 a_violetFrom;
    attribute vec4 a_violetTo;
    attribute vec2 a_seed;
    uniform vec2 u_space;
    uniform float u_lift;
    uniform vec2 u_turn;
    uniform vec3 u_color;
    uniform float u_mix;
    uniform float u_phase;
    uniform float u_pixel;
    uniform float u_festive;
    uniform float u_purple;
    uniform float u_reveal, u_visibility, u_pulse;
    uniform float u_lighting;
    uniform float u_flash;
    uniform float u_bulbScale, u_bloom, u_cyber, u_burstAge;
    uniform vec4 u_audio;
    uniform vec3 u_pointer;
    uniform vec2 u_burst;
    varying mediump float v_star;
    varying vec3 v_color;
    varying mediump vec2 v_glow;

    vec3 spin(vec3 p, float angle) {
      float c = cos(angle);
      float s = sin(angle);
      return vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);
    }

    vec3 tint(float role, bool purple, float y) {
      if (purple) {
        if (role > 12.5) return vec3(0.52, 0.34, 0.92);
        if (role > 9.5) return mix(vec3(0.47, 0.40, 1.0), vec3(0.97, 0.94, 1.0), pow(a_seed.x, 0.55));
        if (role > 6.5) {
          vec3 bulb = a_seed.x < 0.12 ? vec3(0.54,0.94,0.96) : a_seed.x < 0.36 ? vec3(1.0,0.68,0.87)
            : a_seed.x < 0.68 ? vec3(0.84,0.24,0.74) : vec3(0.63,0.43,1.0);
          return bulb;
        }
        if (role > 5.5) return mix(vec3(59.,27.,96.),vec3(157.,78.,221.),smoothstep(-2.79,2.58,y))/255.;
        if (role > 1.5 && role < 2.5) return vec3(0.89, 0.85, 1.0);
      }
      if (role < 0.5) return u_color * mix(0.70, 1.09, a_seed.x);
      if (role < 1.5) return mix(u_color, vec3(1.0, 0.94, 0.75), 0.48);
      if (role < 2.5) return vec3(1.0, 0.89, 0.51);
      if (role < 3.5) return vec3(1.0, 0.79, 0.17);
      if (role < 4.5) return vec3(1.0, 0.12, 0.17);
      if (role < 5.5) return mix(u_color, vec3(1.0), 0.08);
      if (role < 6.5) return mix(u_color * 0.85, vec3(0.065, 0.68, 0.30), u_festive);
      if (role < 7.5) return mix(u_color, vec3(1.0, 0.98, 0.85), u_festive);
      if (role < 8.5) return mix(u_color, vec3(1.0, 0.125, 0.08), u_festive);
      if (role < 9.5) return mix(u_color, vec3(0.075, 0.66, 1.0), u_festive);
      return vec3(1.0, 0.85, 0.59);
    }

    float sparkle(float role) {
      if (role < 0.5) return 1.08;
      if (role < 1.5) return 1.82;
      if (role < 2.5) return 2.25;
      if (role < 3.5) return 1.23;
      if (role < 4.5) return 1.32;
      if (role < 5.5) return 0.94;
      if (role < 6.5) return 0.94;
      if (role < 7.5) return 1.2;
      if (role < 9.5) return mix(1.36, 1.66, u_festive);
      if (role < 10.5) return mix(2.35, 3.15, u_purple);
      return 1.0;
    }

    float weighted(vec4 values) {
      return mix(mix(values.x, values.y, u_mix), mix(values.z, values.w, u_mix), u_purple);
    }

    float inRange(vec4 roles, float low, float high) {
      return weighted(step(vec4(low), roles) - step(vec4(high), roles));
    }

    void main() {
      vec3 p = mix(spin(a_from.xyz, u_turn.x), spin(a_to.xyz, u_turn.y), u_mix);
      if (u_purple > 0.0) {
        vec3 violet = mix(spin(a_violetFrom.xyz, u_turn.x), spin(a_violetTo.xyz, u_turn.y), u_mix);
        p = mix(p, violet, u_purple);
      }
      // Keep the star and its halo anchored while successive rings spiral down.
      float anchor = float(a_from.w == 2.0 || a_from.w == 11.0);
      float delay = clamp((2.93-p.y)/6.15,0.0,1.0)*0.76;
      float jitter = 0.065*a_seed.x;
      float settled = max(anchor,smoothstep(delay+jitter,delay+0.24,u_reveal));
      float fall = 1.0-settled;
      p = spin(p,2.6*fall);
      p.xz *= 1.0+0.3*fall;
      p.y += (1.25+0.5*a_seed.y)*fall;
      p.xy *= vec2(1.0+u_pulse,1.0+0.74*u_pulse);
      float wave = u_phase * 25.132741 + a_seed.y * 48.0;
      float flutter = 0.026 * sin(wave);
      p.xy += vec2(flutter, flutter * cos(wave));
      float perspective = 12.0 / (12.0 - p.z);
      vec2 xy = p.xy * perspective;
      vec2 away = xy - u_pointer.xy;
      xy += away / max(length(away),0.035) * (1.0-smoothstep(0.0,0.95,length(away))) * u_pointer.z * 0.46;
      vec2 radial = xy - u_burst;
      float blast = (1.0-smoothstep(0.0,2.7,length(radial))) * sin(3.14159*u_burstAge) * exp(-2.0*u_burstAge);
      xy += blast * (radial/max(length(radial),0.07)*3.8 + 0.34*vec2(sin(wave+u_burstAge*9.0),cos(wave-u_burstAge*7.0)));
      gl_Position = vec4(xy * u_space + vec2(0.0, u_lift), 0.0, 1.0);
      float twinkle = 0.65 + 0.35 * pow(0.5 + 0.5 * cos(wave), 3.0);
      vec4 roles = vec4(a_from.w, a_to.w, a_violetFrom.w, a_violetTo.w);
      float intensity = (0.36 + 0.65 * a_seed.x) * twinkle *
        weighted(vec4(sparkle(roles.x), sparkle(roles.y), sparkle(roles.z), sparkle(roles.w)));
      float depth = clamp(0.78 + 0.125 * p.z, 0.49, 1.12);
      vec3 tintBase = mix(tint(roles.x, false, a_from.y), tint(roles.y, false, a_to.y), u_mix);
      vec3 tintViolet = mix(tint(roles.z, true, a_violetFrom.y), tint(roles.w, true, a_violetTo.y), u_mix);
      v_color = mix(tintBase, tintViolet, u_purple) * intensity * depth;
      float glint = step(0.992, a_seed.y);
      float light = inRange(roles, 6.5, 9.5);
      v_star = light;
      v_color *= 1.0 + blast * 0.78;
      v_color *= mix(1.0,0.8+0.4*cos(wave+u_audio.z),light);
      vec3 neon = mix(vec3(0.08,0.67,0.88),vec3(0.52,0.96,1.0),a_seed.x);
      v_color = mix(v_color,neon*intensity*depth,u_cyber*inRange(roles,5.5,10.5));
      v_color = mix(v_color, v_color.brg, light*u_audio.y);
      float star = inRange(roles, 1.5, 2.5);
      float ribbon = inRange(roles, 9.5, 10.5);
      float halo = inRange(roles, 10.5, 11.5);
      float height = clamp((p.y + 2.72) / 5.65, 0.0, 0.98);
      float lit = smoothstep(height, height + 0.02, u_lighting);
      v_color *= mix(0.28 + star * 0.16 - ribbon * 0.10, 1.0, mix(lit, step(1.0, u_lighting), star));
      v_color *= mix(1.0, (0.5 + 0.5 * smoothstep(-1.4, 0.9, p.z)) * (1.1 + 0.23*cos(p.y*4.0-u_phase*168.0)), ribbon);
      v_color *= 1.0 + u_flash * star * 1.65;
      vec3 haloTint = mix(vec3(1.0, 0.72, 0.31), vec3(0.56, 0.44, 1.0), u_purple);
      v_color = mix(v_color, haloTint * (0.18 + 0.43 * u_flash) * max(0.5,lit) * u_bloom, halo);
      float diameter = 1.98 + 1.18 * a_seed.x + 2.2 * glint + (1.7 + 1.5 * u_flash) * star
        + (1.05 + 1.4 * a_seed.x) * light * u_bulbScale;
      diameter *= mix(1.0,mix(1.35,0.78,height),u_purple*inRange(roles,5.5,6.5));
      diameter *= 1.0 + u_audio.x * inRange(roles,5.5,9.5);
      diameter += 2.8 * light;
      diameter = mix(diameter, 1.6 + 0.9 * a_seed.x + 0.42 * u_purple, ribbon);
      diameter = mix(diameter, 92.0 + 64.0 * u_flash, halo);
      float dust = inRange(roles, 12.5, 13.5);
      float foreground = smoothstep(0.0, 3.0, p.z);
      diameter = mix(diameter, 1.3 + 2.5 * foreground + a_seed.x, dust);
      v_color *= mix(1.0, mix(0.45, 0.68, foreground), dust);
      float head = step(11.5, a_from.w) * (1.0 - step(12.5, a_from.w));
      v_color = mix(v_color, mix(vec3(2.4, 1.9, 1.0), vec3(1.7, 1.5, 2.6), u_purple), head);
      // Enlarge selected sprites while preserving the diameter of their sharp core.
      float accent = max(light, star * 0.42);
      accent = max(accent * (1.0 - max(dust, halo)),head) * u_bloom;
      float spread = 1.0 + 2.8 * accent;
      v_glow = vec2(spread, 0.13 * accent);
      v_color *= settled * u_visibility * mix(1.0,0.26+0.74*smoothstep(0.0,0.18,u_reveal),anchor);
      gl_PointSize = mix(diameter, 14.0, head) * spread * u_pixel * perspective;
    }
  `,
  fragment: `
    precision mediump float;
    varying vec3 v_color;
    varying mediump vec2 v_glow;
    varying mediump float v_star;
    void main() {
      vec2 offset = 2.0 * (gl_PointCoord - 0.5);
      float r = dot(offset, offset);
      float coreR = r * v_glow.x * v_glow.x;
      float core = (0.72 * exp(-5.6 * coreR) + 0.23 * exp(-2.3 * coreR))
        * (1.0 - smoothstep(0.60, 1.0, coreR));
      vec2 arms = abs(offset) * v_glow.x;
      float starShape = max(0.0,1.0-pow(pow(arms.x,0.58)+pow(arms.y,0.58),1.72));
      core = mix(core,starShape*1.6,v_star);
      float glow = v_glow.y * exp(-3.0 * r) * (1.0 - smoothstep(0.6, 1.0, r));
      gl_FragColor = vec4(v_color * (core + glow), 1.0);
    }
  `
}

const photos = {
  vertex: `
    attribute vec2 a_corner;
    uniform vec2 u_space;
    uniform float u_lift;
    uniform vec2 u_center;
    uniform vec2 u_size;
    uniform float u_angle;
    varying vec2 v_uv;
    void main() {
      float c = cos(u_angle);
      float s = sin(u_angle);
      vec2 p = a_corner * u_size * 0.5;
      p = vec2(c * p.x - s * p.y, s * p.x + c * p.y);
      gl_Position = vec4((u_center + p) * u_space + vec2(0.0, u_lift), 0.0, 1.0);
      v_uv = vec2(a_corner.x * 0.5 + 0.5, 0.5 - a_corner.y * 0.5);
    }
  `,
  fragment: `
    precision mediump float;
    uniform sampler2D u_picture;
    uniform float u_opacity;
    uniform float u_frame;
    uniform float u_round;
    uniform float u_ratio;
    varying vec2 v_uv;
    void main() {
      vec2 inset = vec2(0.018, 0.024) * u_frame;
      vec2 uv = clamp((v_uv - inset) / (1.0 - 2.0 * inset), 0.0, 1.0);
      vec2 crop = vec2(min(1.0, 1.0 / u_ratio), min(1.0, u_ratio));
      uv = (uv - 0.5) * mix(vec2(1.0), crop, u_round) + 0.5;
      vec4 pixel = texture2D(u_picture, uv);
      vec2 edge = min(v_uv, 1.0 - v_uv);
      vec2 inside = step(inset, edge);
      float border = (1.0 - inside.x * inside.y) * u_frame;
      float radius = length(v_uv - 0.5);
      float circle = 1.0 - smoothstep(0.483, 0.497, radius);
      float rim = smoothstep(0.445, 0.485, radius);
      border = mix(border, rim, u_round);
      gl_FragColor = vec4(mix(pixel.rgb, vec3(0.94, 0.77, 0.48), border), pixel.a * u_opacity * mix(1.0, circle, u_round));
    }
  `
}

export { background, atmosphere, particles, photos }
