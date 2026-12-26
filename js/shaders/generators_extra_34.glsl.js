/**
 * AETHER-VJ: Extra Shaders Pack 34 — Waves 20..23 (Indices 1400..1655, +256 loops)
 *   8 distinct 5★ full-frame GLSL ES 3.00 architectures calibrated against loop-ratings.default.json:
 *   - Wave 20 (1400..1463): LQD16, TRB16, PYR16, PCB16
 *   - Wave 21 (1464..1527): GLS16, CRY16, SLK16, CMT16
 *   - Wave 22 (1528..1591): FRC16, DUP16, PTN16, CBZ16
 *   - Wave 23 (1592..1655): STL16, D7016, GLT16, NRN16
 *   All top-level identifiers prefixed w34_/W34_.
 */

import { COMMON_GLSL_HEADER } from './common.glsl.js';

const w34_f = (n) => Number(n).toFixed(4);
const w34_tail = `
  col = col / (1.0 + col * 0.44);
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
`;
const w34_wrap = (body) => `${COMMON_GLSL_HEADER}\n${body}\n${w34_tail}\n}\n`;

const w34_sdf = (sh, v, r) => {
  if (sh === 0) return `sdHexagon(${v}, ${r})`;
  if (sh === 1) return `sdDiamond(${v}, ${r})`;
  if (sh === 2) return `sdSquare(${v}, ${r})`;
  if (sh === 3) return `sdEquilateralTriangle(${v}, ${r} * 1.12)`;
  if (sh === 4) return `sdRoundedBox(${v}, vec2(${r} * 0.90), ${r} * 0.22)`;
  return `sdCircle(${v}, ${r})`;
};

const W34_ARCH = [
  // 0: Bioluminescent Caustic Liquid Tunnel (LQD16 calibrated)
  (p) => w34_wrap(`void main() {
  vec2 uv = transformOrthoCoords(vUv);
  float t = uTime * ${w34_f(p.spd)};
  float r = max(length(uv), 0.001);
  float a = atan(uv.y, uv.x);
  vec3 cA = proPalette(${w34_f(p.palA)});
  vec3 cB = proPalette(${w34_f(p.palB)});
  vec3 cC = proPalette(${w34_f(p.palC)});
  vec2 tuv = vec2(a / TAU * ${w34_f(p.folds * 2.0)}, ${w34_f(p.depth)} / (r + 0.09) + t * ${w34_f(p.dir * p.zSpd)});
  float n1 = snoise2D(tuv * 1.35 + vec2(t * 0.22, -t * 0.16));
  float n2 = snoise2D(tuv * 2.25 + vec2(n1 * 1.4, t * 0.28));
  float caus = pow(max(1.0 - abs(n1 + n2 * 0.6) * 1.15, 0.0001), 3.0);
  float depthFade = smoothstep(0.06, 0.42, r);
  vec3 col = mix(cB, cA, exp(-r * 1.3)) * 0.14;
  col += mix(cA, mix(cB, cC, caus), 0.5 + 0.5 * n1) * (0.28 + 0.95 * caus) * depthFade;
  col += mix(cA, cC, 0.45) * exp(-r * 3.0) * (0.76 + 0.40 * uBeatPulse);`),

  // 1: Counter-Rotating Jet Turbine HUD Iris Tunnel (5★ TNL/TRB16 calibrated)
  (p) => w34_wrap(`void main() {
  vec2 uv = transformOrthoCoords(vUv);
  float t = uTime * ${w34_f(p.spd)};
  float r = max(length(uv), 0.001);
  float a = atan(uv.y, uv.x);
  vec3 cA = proPalette(${w34_f(p.palA)});
  vec3 cB = proPalette(${w34_f(p.palB)});
  vec3 cC = proPalette(${w34_f(p.palC)});
  vec3 col = mix(cB, cA, exp(-r * 1.4)) * 0.13;
  float w = mix(0.004, 0.012, uThickness);
  for (int i = 0; i < 8; i++) {
    float fi = float(i);
    float z = fract(fi / 8.0 + t * ${w34_f(p.dir * p.zSpd * 0.24)});
    float rad = 0.11 * exp(z * 2.55);
    float spin = t * ${w34_f(0.28 + p.twist * 0.35)} * ((mod(fi, 2.0) < 0.5) ? 1.0 : -1.0);
    float seg = step(0.18, sin((a + spin) * ${w34_f(p.folds * 2.0)} + fi));
    float env = smoothstep(0.04, 0.20, z) * (1.0 - smoothstep(0.84, 1.0, z));
    float dRing = abs(${w34_sdf(p.shape, 'uv * rot2D(spin * 0.4)', 'rad')});
    vec3 lc = mix(cA, mix(cB, cC, z), 0.5 + 0.5 * mod(fi, 2.0));
    col += renderNeonTube(dRing, w, lc) * (0.28 + 0.72 * seg) * env * 0.72;
  }
  float spoke = pow(max(0.5 + 0.5 * sin(a * ${w34_f(p.folds * 2.0)} + t * 0.6), 0.0001), 10.0) * smoothstep(0.18, 0.65, r);
  col += cC * spoke * 0.42;
  col += mix(cA, cC, 0.4) * exp(-r * 3.1) * (0.82 + 0.42 * uBeatPulse);`),

  // 2: 4-Way Volumetric Fire & Ember Vortex Chamber (PYR16 calibrated)
  (p) => w34_wrap(`void main() {
  vec2 uv = transformOrthoCoords(vUv);
  float t = uTime * ${w34_f(p.spd)};
  float r = max(length(uv), 0.001);
  float a = atan(uv.y, uv.x);
  vec3 cA = mix(vec3(1.0, 0.22, 0.05), proPalette(${w34_f(p.palA)}), 0.38);
  vec3 cB = mix(vec3(1.0, 0.68, 0.12), proPalette(${w34_f(p.palB)}), 0.35);
  vec3 cC = proPalette(${w34_f(p.palC)});
  float folds = ${w34_f(Math.max(4, p.folds))};
  float ma = abs(mod(a + t * ${w34_f(p.dir * 0.22)}, TAU / folds) - PI / folds);
  vec2 kp = vec2(cos(ma), sin(ma)) * r * 2.8;
  float flame = proFbm(vec2(kp.x - t * ${w34_f(p.zSpd * 0.8)}, kp.y * 1.6));
  float jet = exp(-abs(kp.y) * (3.2 + 2.2 * (1.0 - flame))) * (0.45 + 0.85 * flame);
  vec3 col = mix(cA, cB, clamp(flame * 1.3, 0.0, 1.0)) * (0.14 + jet * 1.15);
  float ember = pow(max(sin(kp.x * 22.0 - t * 3.5) * cos(kp.y * 18.0), 0.0001), 6.0);
  col += mix(cB, cC, 0.35) * ember * 0.55;
  col += mix(cB, cC, 0.3) * exp(-r * 2.8) * (0.80 + 0.45 * uBeatPulse);`),

  // 3: Glowing Cobalt/Emerald PCB Circuit Trace Tunnel (5★ GOB16-PCB/PCB16 calibrated)
  (p) => w34_wrap(`void main() {
  vec2 uv = transformOrthoCoords(vUv);
  float t = uTime * ${w34_f(p.spd)};
  float r = max(max(abs(uv.x), abs(uv.y)), 0.06);
  vec2 cuv = vec2((abs(uv.x) > abs(uv.y) ? uv.y : uv.x) / r * ${w34_f(p.cols * 0.45 + 2.0)}, ${w34_f(p.depth)} / r + t * ${w34_f(p.dir * p.zSpd * 1.4)});
  vec2 cid = floor(cuv);
  vec2 f = fract(cuv) - 0.5;
  float h = hash21(cid);
  vec3 cA = proPalette(${w34_f(p.palA)});
  vec3 cB = proPalette(${w34_f(p.palB)});
  vec3 cC = proPalette(${w34_f(p.palC)});
  float tr = (h > 0.5) ? abs(f.x - f.y) : abs(f.x + f.y);
  float line = 1.0 - smoothstep(0.02, 0.08, tr);
  float via = 1.0 - smoothstep(0.07, 0.14, length(f));
  float pulse = 0.4 + 0.6 * sin(cuv.y * 1.4 - t * 3.2 + h * 6.0);
  float env = smoothstep(0.08, 0.35, r);
  vec3 tc = mix(cA, cB, h);
  vec3 col = mix(cB, cA, exp(-length(uv) * 1.4)) * 0.12;
  col += (tc * (line * 0.72 + via * 0.85) * pulse + cC * (1.0 - smoothstep(0.02, 0.06, min(abs(f.x) - 0.44, abs(f.y) - 0.44))) * 0.18) * env;
  col += mix(cA, cC, 0.45) * exp(-length(uv) * 3.2) * (0.76 + 0.42 * uBeatPulse);`),

  // 4: Gothic Stained-Glass Diamond/Hex Cathedral Tunnel (5★ HYT16-VIDRIERA/GLS16 calibrated)
  (p) => w34_wrap(`void main() {
  vec2 uv = transformOrthoCoords(vUv);
  float t = uTime * ${w34_f(p.spd)};
  float r = max(length(uv), 0.001);
  float a = atan(uv.y, uv.x);
  vec3 cA = proPalette(${w34_f(p.palA)});
  vec3 cB = proPalette(${w34_f(p.palB)});
  vec3 cC = proPalette(${w34_f(p.palC)});
  vec2 tuv = vec2(a / TAU * ${w34_f(p.folds * 2.0)}, ${w34_f(p.depth * 0.9)} / (r + 0.07) + t * ${w34_f(p.dir * p.zSpd * 1.25)});
  vec2 cid = floor(tuv);
  vec2 f = fract(tuv) - 0.5;
  float dPan = sdDiamond(f, 0.44);
  vec2 grad = vec2(dFdx(dPan), dFdy(dPan));
  float h = hash21(cid);
  vec3 glass = mix(cA, mix(cB, cC, h), 0.5 + 0.5 * sin(cid.y * 0.4 + cid.x * 0.7));
  vec3 col = mix(cB, cA, exp(-r * 1.3)) * 0.12;
  float glow = smoothstep(0.06, 0.34, r);
  col += (shadeBevelShape(dPan, grad, 0.06, glass * 0.25, glass, 0.88) * 0.85 + glass * (1.0 - smoothstep(0.01, 0.06, abs(dPan))) * 0.65) * glow;
  col += mix(cC, cA, 0.45) * exp(-r * 2.9) * (0.82 + 0.40 * uBeatPulse);`),

  // 5: 3D Layered Luminous Silk Filigree Ribbons (5★ ORG16-FILIGRANA/SLK16 calibrated)
  (p) => w34_wrap(`void main() {
  vec2 uv = transformOrthoCoords(vUv);
  float t = uTime * ${w34_f(p.spd)};
  float r = max(length(uv), 0.001);
  float a = atan(uv.y, uv.x);
  vec3 cA = proPalette(${w34_f(p.palA)});
  vec3 cB = proPalette(${w34_f(p.palB)});
  vec3 cC = proPalette(${w34_f(p.palC)});
  vec3 col = mix(cB, cA, exp(-r * 1.35)) * 0.12;
  float w = mix(0.003, 0.009, uThickness);
  for (int i = 0; i < 8; i++) {
    float fi = float(i);
    float curve = 0.18 + fi * 0.088 + 0.075 * sin(a * ${w34_f(p.folds)} + t * ${w34_f(p.dir * 0.9)} + fi * 0.85)
                + 0.045 * cos(a * ${w34_f(p.folds + 2)} - t * 0.7 + fi);
    float d = abs(r - curve);
    vec3 lc = mix(cA, mix(cB, cC, fi / 7.0), 0.5 + 0.5 * sin(a * 2.0 + fi));
    col += renderNeonTube(d, w, lc) * 0.46;
  }
  col += mix(cA, cC, 0.45) * exp(-r * 3.0) * (0.72 + 0.40 * uBeatPulse);`),

  // 6: Orbit-Trap Fractal Luminous Tunnel (FRC16/DUP16 calibrated)
  (p) => w34_wrap(`void main() {
  vec2 uv = transformOrthoCoords(vUv);
  float t = uTime * ${w34_f(p.spd)};
  float r = max(length(uv), 0.001);
  vec3 cA = proPalette(${w34_f(p.palA)});
  vec3 cB = proPalette(${w34_f(p.palB)});
  vec3 cC = proPalette(${w34_f(p.palC)});
  vec2 z = uv * mix(1.05, 1.65, uScale);
  vec2 c = vec2(${w34_f(0.32 * Math.cos(p.palA * 6.283))}, ${w34_f(0.32 * Math.sin(p.palB * 6.283))}) + 0.08 * vec2(sin(t * 0.35), cos(t * 0.28));
  float trap = 1e5;
  for (int i = 0; i < 8; i++) {
    z = vec2(z.x * z.x - z.y * z.y, 2.0 * z.x * z.y) + c;
    trap = min(trap, min(abs(length(z) - 0.85), abs(z.x * z.y) * 1.4));
    if (dot(z, z) > 16.0) break;
  }
  float glow = exp(-trap * 4.5);
  vec3 fc = mix(cA, mix(cB, cC, clamp(glow, 0.0, 1.0)), clamp(log(max(length(z), 0.1)) * 0.35, 0.0, 1.0));
  vec3 col = mix(cB, cA, exp(-r * 1.3)) * 0.12 + fc * (0.24 + 0.95 * glow);
  col += mix(cA, cC, 0.45) * exp(-r * 3.1) * (0.72 + 0.38 * uBeatPulse);`),

  // 7: 3D Synaptic Axon Web & Chromatic Data Corridor (NRN16/GLT16/D7016/CBZ16 calibrated)
  (p) => w34_wrap(`void main() {
  vec2 uv = transformOrthoCoords(vUv);
  float t = uTime * ${w34_f(p.spd)};
  float r = max(length(uv), 0.001);
  float a = atan(uv.y, uv.x);
  vec3 cA = proPalette(${w34_f(p.palA)});
  vec3 cB = proPalette(${w34_f(p.palB)});
  vec3 cC = proPalette(${w34_f(p.palC)});
  vec2 tuv = vec2(a / TAU * ${w34_f(p.cols)}, ${w34_f(p.depth * 1.1)} / (r + 0.08) + t * ${w34_f(p.dir * p.zSpd * 1.35)});
  vec2 cid = floor(tuv);
  vec2 f = fract(tuv) - 0.5;
  vec2 pt = (hash22(cid) - 0.5) * 0.52;
  float node = exp(-length(f - pt) * 14.0);
  float pulse = 0.45 + 0.55 * sin(cid.y * 0.9 - t * 3.0 + hash21(cid) * 6.0);
  vec2 gf = abs(f);
  float axon = 1.0 - smoothstep(0.015, 0.075, min(abs(f.x - pt.x), abs(f.y - pt.y)));
  float frameD = 1.0 - smoothstep(0.01, 0.055, min(abs(gf.x - 0.46), abs(gf.y - 0.46)));
  float env = smoothstep(0.07, 0.36, r);
  vec3 col = mix(cB, cA, exp(-r * 1.35)) * 0.14;
  col += (mix(cA, cC, pulse) * node * 1.1 + mix(cB, cA, pulse) * axon * 0.48 + cC * frameD * 0.22) * env;
  col += mix(cA, cC, 0.45) * exp(-r * 3.0) * (0.78 + 0.42 * uBeatPulse);`)
];

const W34_BANK_SPECS = [
  // Wave 20 (1400..1463)
  { arch: 0, basePal: 0.48, spd: 0.44, depth: 0.92, folds: 5, cols: 12, shapes: [5, 0, 4, 1] }, // LQD16
  { arch: 1, basePal: 0.56, spd: 0.50, depth: 0.96, folds: 6, cols: 14, shapes: [0, 2, 1, 5] }, // TRB16
  { arch: 2, basePal: 0.04, spd: 0.52, depth: 0.90, folds: 4, cols: 12, shapes: [1, 3, 5, 2] }, // PYR16
  { arch: 3, basePal: 0.38, spd: 0.48, depth: 0.95, folds: 6, cols: 14, shapes: [2, 4, 0, 1] }, // PCB16
  // Wave 21 (1464..1527)
  { arch: 4, basePal: 0.80, spd: 0.46, depth: 0.94, folds: 6, cols: 12, shapes: [1, 0, 4, 2] }, // GLS16
  { arch: 4, basePal: 0.62, spd: 0.48, depth: 0.98, folds: 8, cols: 16, shapes: [0, 1, 3, 4] }, // CRY16
  { arch: 5, basePal: 0.72, spd: 0.42, depth: 0.88, folds: 5, cols: 12, shapes: [5, 0, 1, 4] }, // SLK16
  { arch: 5, basePal: 0.44, spd: 0.44, depth: 0.92, folds: 8, cols: 14, shapes: [0, 5, 1, 3] }, // CMT16
  // Wave 22 (1528..1591)
  { arch: 6, basePal: 0.76, spd: 0.44, depth: 0.92, folds: 6, cols: 12, shapes: [5, 1, 0, 4] }, // FRC16
  { arch: 1, basePal: 0.18, spd: 0.48, depth: 0.95, folds: 7, cols: 14, shapes: [0, 4, 2, 1] }, // DUP16
  { arch: 3, basePal: 0.90, spd: 0.46, depth: 0.90, folds: 6, cols: 12, shapes: [2, 0, 1, 4] }, // PTN16
  { arch: 4, basePal: 0.28, spd: 0.48, depth: 0.92, folds: 4, cols: 14, shapes: [2, 4, 1, 0] }, // CBZ16
  // Wave 23 (1592..1655)
  { arch: 6, basePal: 0.54, spd: 0.44, depth: 0.96, folds: 6, cols: 12, shapes: [5, 0, 1, 4] }, // STL16
  { arch: 1, basePal: 0.86, spd: 0.50, depth: 0.90, folds: 6, cols: 12, shapes: [1, 5, 0, 2] }, // D7016
  { arch: 7, basePal: 0.96, spd: 0.52, depth: 0.98, folds: 5, cols: 14, shapes: [2, 1, 4, 0] }, // GLT16
  { arch: 7, basePal: 0.46, spd: 0.46, depth: 0.94, folds: 6, cols: 12, shapes: [5, 0, 2, 1] }  // NRN16
];

export const EXTRA_SHADERS_W20_W23 = [];
for (let bi = 0; bi < W34_BANK_SPECS.length; bi++) {
  const b = W34_BANK_SPECS[bi];
  for (let i = 0; i < 16; i++) {
    const archIdx = (i % 4 === 3) ? ((b.arch + 3 + (i >> 2)) % W34_ARCH.length) : b.arch;
    const params = {
      palA: (b.basePal + i * 0.058) % 1.0,
      palB: (b.basePal + 0.29 + i * 0.041) % 1.0,
      palC: (b.basePal + 0.61 + i * 0.033) % 1.0,
      spd: b.spd + (i % 5) * 0.031,
      zSpd: 0.85 + (i % 6) * 0.13,
      dir: (i % 2 === 0) ? 1.0 : -1.0,
      depth: b.depth + (i % 4) * 0.11,
      folds: b.folds + (i % 4),
      cols: b.cols + (i % 5) * 2,
      twist: 0.22 + (i % 7) * 0.17,
      shape: b.shapes[i % 4]
    };
    EXTRA_SHADERS_W20_W23.push(W34_ARCH[archIdx](params));
  }
}
