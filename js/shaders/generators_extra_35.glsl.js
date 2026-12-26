/**
 * AETHER-VJ: Extra Shaders Pack 35 — Waves 24..27 (Indices 1656..1911, +256 loops)
 *   8 distinct 5★ full-frame GLSL ES 3.00 architectures calibrated against loop-ratings.default.json:
 *   - Wave 24 (1656..1719): GLD16, BKH16, TRS16, AFT16
 *   - Wave 25 (1720..1783): MCN16, OCN16, STRT16, IMP16
 *   - Wave 26 (1784..1847): MLQ16, ORG216, RPL16, AMP16
 *   - Wave 27 (1848..1911): BSK16, LBR16, ILR16, CHK16
 *   All top-level identifiers prefixed w35_/W35_.
 */

import { COMMON_GLSL_HEADER } from './common.glsl.js';

const w35_f = (n) => Number(n).toFixed(4);
const w35_tail = `
  col = col / (1.0 + col * 0.44);
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
`;
const w35_wrap = (body) => `${COMMON_GLSL_HEADER}\n${body}\n${w35_tail}\n}\n`;

const w35_sdf = (sh, v, r) => {
  if (sh === 0) return `sdHexagon(${v}, ${r})`;
  if (sh === 1) return `sdDiamond(${v}, ${r})`;
  if (sh === 2) return `sdSquare(${v}, ${r})`;
  if (sh === 3) return `sdEquilateralTriangle(${v}, ${r} * 1.12)`;
  if (sh === 4) return `sdRoundedBox(${v}, vec2(${r} * 0.90), ${r} * 0.22)`;
  return `sdCircle(${v}, ${r})`;
};

const W35_ARCH = [
  // 0: Luxury Gold Square / Fibonacci Spiral Tunnel (5★ SQR16/GLD16 calibrated)
  (p) => w35_wrap(`void main() {
  vec2 uv = transformOrthoCoords(vUv);
  float t = uTime * ${w35_f(p.spd)};
  float r = max(length(uv), 0.001);
  vec3 cA = mix(vec3(1.0, 0.78, 0.16), proPalette(${w35_f(p.palA)}), 0.36);
  vec3 cB = mix(vec3(0.95, 0.42, 0.08), proPalette(${w35_f(p.palB)}), 0.38);
  vec3 cC = proPalette(${w35_f(p.palC)});
  vec3 col = mix(cB, cA, exp(-r * 1.4)) * 0.12;
  float w = mix(0.005, 0.015, uThickness);
  for (int i = 0; i < 9; i++) {
    float fi = float(i);
    float z = fract(fi / 9.0 + t * ${w35_f(p.dir * p.zSpd * 0.24)});
    float rad = 0.09 * exp(z * 2.65);
    vec2 qp = uv * rot2D(z * ${w35_f(p.twist * 1.8)} + sin(t * 0.4) * 0.18);
    float dF = abs(${w35_sdf(p.shape, 'qp', 'rad')});
    float env = smoothstep(0.04, 0.18, z) * (1.0 - smoothstep(0.84, 1.0, z));
    vec3 lc = mix(cB, cA, z);
    col += renderNeonTube(dF, w * (0.65 + 0.55 * z), lc) * env * 0.72;
  }
  float a = atan(uv.y, uv.x);
  float goldRays = pow(max(0.5 + 0.5 * sin(a * ${w35_f(p.folds * 2.0)} + log(r + 0.08) * 3.2 - t), 0.0001), 7.0);
  col += mix(cA, cC, 0.35) * goldRays * smoothstep(0.12, 0.65, r) * 0.48;
  col += mix(cA, cC, 0.3) * exp(-r * 3.0) * (0.82 + 0.42 * uBeatPulse);`),

  // 1: Deep Luminous Bokeh Spiral Helix Tunnel (5★ TUN16-BOKEH/BKH16 calibrated)
  (p) => w35_wrap(`void main() {
  vec2 uv = transformOrthoCoords(vUv);
  float t = uTime * ${w35_f(p.spd)};
  float r = max(length(uv), 0.001);
  float a = atan(uv.y, uv.x);
  vec3 cA = proPalette(${w35_f(p.palA)});
  vec3 cB = proPalette(${w35_f(p.palB)});
  vec3 cC = proPalette(${w35_f(p.palC)});
  vec3 col = mix(cB, cA, exp(-r * 1.3)) * 0.13;
  vec2 tuv = vec2((a / TAU) * ${w35_f(p.cols)} + log(r + 0.08) * ${w35_f(p.twist * 1.5)}, ${w35_f(p.depth)} / (r + 0.09) + t * ${w35_f(p.dir * p.zSpd * 1.2)});
  vec2 cid = floor(tuv);
  vec2 f = fract(tuv) - 0.5;
  float h = hash21(cid);
  float dDot = length(f);
  float bokeh = (1.0 - smoothstep(0.12, 0.38, dDot)) * (0.45 + 0.55 * sin(t * 2.0 + h * 10.0));
  float ring = (1.0 - smoothstep(0.0, 0.09, abs(dDot - 0.28))) * 0.6;
  vec3 bc = mix(cA, mix(cB, cC, h), 0.5 + 0.5 * sin(cid.y * 0.35 + t));
  float env = smoothstep(0.06, 0.38, r);
  col += bc * (bokeh * 0.85 + ring * 0.55) * (0.45 + 0.55 * h) * env;
  col += mix(cA, cC, 0.45) * exp(-r * 2.9) * (0.76 + 0.42 * uBeatPulse);`),

  // 2: 3D Concert Truss Cage & Moving-Head Beam Arches (TRS16/ILR16 calibrated)
  (p) => w35_wrap(`void main() {
  vec2 uv = transformOrthoCoords(vUv);
  float t = uTime * ${w35_f(p.spd)};
  float r = max(length(uv), 0.001);
  float a = atan(uv.y, uv.x);
  vec3 cA = proPalette(${w35_f(p.palA)});
  vec3 cB = proPalette(${w35_f(p.palB)});
  vec3 cC = proPalette(${w35_f(p.palC)});
  vec3 col = mix(cB, cA, exp(-r * 1.4)) * 0.12;
  float w = mix(0.004, 0.012, uThickness);
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float z = fract(fi / 6.0 + t * ${w35_f(p.dir * p.zSpd * 0.28)});
    float rad = 0.12 * exp(z * 2.55);
    float dBox = abs(${w35_sdf(p.shape, 'uv', 'rad')});
    float env = smoothstep(0.04, 0.18, z) * (1.0 - smoothstep(0.84, 1.0, z));
    col += renderNeonTube(dBox, w, mix(cA, cB, z)) * env * 0.65;
  }
  float beams = pow(max(0.5 + 0.5 * sin(a * ${w35_f(p.folds * 2.0)} + sin(t * 0.9) * 1.4), 0.0001), 9.0);
  float rails = pow(max(abs(sin(a * 4.0)), 0.0001), 16.0);
  col += cC * beams * exp(-r * 0.65) * (0.55 + 0.45 * uBeatPulse);
  col += mix(cA, cB, 0.5) * rails * smoothstep(0.10, 0.45, r) * 0.55;
  col += mix(cA, cC, 0.45) * exp(-r * 3.1) * (0.80 + 0.42 * uBeatPulse);`),

  // 3: Hydraulic Industrial Iris & Mechanical Chamber (MCN16/IMP16 calibrated)
  (p) => w35_wrap(`void main() {
  vec2 uv = transformOrthoCoords(vUv);
  float t = uTime * ${w35_f(p.spd)};
  float r = max(length(uv), 0.001);
  float a = atan(uv.y, uv.x);
  vec3 cA = proPalette(${w35_f(p.palA)});
  vec3 cB = proPalette(${w35_f(p.palB)});
  vec3 cC = proPalette(${w35_f(p.palC)});
  float blades = ${w35_f(Math.max(5, p.folds))};
  float sec = TAU / blades;
  float twistA = a + r * ${w35_f(p.twist * 1.4)} - t * ${w35_f(p.dir * 0.35)};
  float ma = abs(mod(twistA, sec) - sec * 0.5);
  float iris = smoothstep(0.14, 0.52, r) * (0.45 + 0.55 * cos(ma * blades));
  float shock = pow(max(0.5 + 0.5 * sin(r * 16.0 - t * ${w35_f(p.zSpd * 2.8)} + uBeatPulse * 1.2), 0.0001), 5.0);
  float ticks = step(0.35, fract(a / TAU * ${w35_f(p.cols * 2.0)})) * (1.0 - smoothstep(0.015, 0.06, abs(r - 0.52)));
  vec3 col = mix(cB, cA, exp(-r * 1.3)) * 0.14;
  col += mix(cA, cB, iris) * (iris * 0.48 + shock * 0.55) + cC * ticks * 0.65;
  col += renderNeonTube(abs(r - (0.30 + 0.05 * sin(t * 2.0))), mix(0.006, 0.016, uThickness), cC) * 0.72;
  col += mix(cA, cC, 0.4) * exp(-r * 3.0) * (0.80 + 0.42 * uBeatPulse);`),

  // 4: Sunlit Underwater Caustic Vault / Ocean Wave Tunnel (OCN16/RPL16/AFT16 calibrated)
  (p) => w35_wrap(`void main() {
  vec2 uv = transformOrthoCoords(vUv);
  float t = uTime * ${w35_f(p.spd)};
  float r = max(length(uv), 0.001);
  float a = atan(uv.y, uv.x);
  vec3 cA = proPalette(${w35_f(p.palA)});
  vec3 cB = proPalette(${w35_f(p.palB)});
  vec3 cC = proPalette(${w35_f(p.palC)});
  float ripple = sin(r * ${w35_f(14.0 + p.cols * 0.6)} - t * ${w35_f(p.dir * p.zSpd * 2.2)})
               + 0.5 * cos(a * ${w35_f(p.folds)} + r * 6.0 - t * 1.3);
  float caus = pow(max(0.5 + 0.5 * ripple, 0.0001), 3.0);
  float godRay = pow(max(0.5 + 0.5 * sin(a * ${w35_f(p.folds * 2.0)} + t * 0.45), 0.0001), 6.0) * exp(-r * 0.85);
  vec3 wc = mix(cA, mix(cB, cC, caus), 0.5 + 0.5 * sin(r * 3.0 - t));
  vec3 col = mix(cB, cA, exp(-r * 1.25)) * 0.16 + wc * (caus * 0.78 + godRay * 0.58);
  col += mix(cA, cC, 0.4) * exp(-r * 2.8) * (0.76 + 0.40 * uBeatPulse);`),

  // 5: Folding 3D Origami Chevron Tunnel (ORG216/STRT16 calibrated)
  (p) => w35_wrap(`void main() {
  vec2 uv = transformOrthoCoords(vUv);
  float t = uTime * ${w35_f(p.spd)};
  float r = max(length(uv), 0.001);
  float a = atan(uv.y, uv.x);
  vec3 cA = proPalette(${w35_f(p.palA)});
  vec3 cB = proPalette(${w35_f(p.palB)});
  vec3 cC = proPalette(${w35_f(p.palC)});
  float fold = abs(fract(a / TAU * ${w35_f(p.folds * 2.0)} + ${w35_f(p.twist)} * log(r + 0.1)) - 0.5) * 2.0;
  float depth = fract(${w35_f(p.depth * 1.2)} / (r + 0.09) + t * ${w35_f(p.dir * p.zSpd * 0.85)});
  float facet = smoothstep(0.05, 0.95, fold) * (0.45 + 0.55 * depth);
  float seam = 1.0 - smoothstep(0.0, 0.09, abs(fold - 0.5));
  float ring = 1.0 - smoothstep(0.0, 0.08, abs(depth - 0.5));
  vec3 fc = mix(cB, cA, facet);
  float env = smoothstep(0.07, 0.34, r);
  vec3 col = mix(cB, cA, exp(-r * 1.3)) * 0.14;
  col += (fc * 0.58 + mix(cA, cC, depth) * (seam * 0.48 + ring * 0.65)) * env;
  col += mix(cA, cC, 0.45) * exp(-r * 2.9) * (0.78 + 0.42 * uBeatPulse);`),

  // 6: Raymarched Atomic / Organic Bio-Vault Chamber (MLQ16/AMP16 calibrated)
  (p) => w35_wrap(`void main() {
  vec2 uv = transformOrthoCoords(vUv);
  float t = uTime * ${w35_f(p.spd)};
  vec3 cA = proPalette(${w35_f(p.palA)});
  vec3 cB = proPalette(${w35_f(p.palB)});
  vec3 cC = proPalette(${w35_f(p.palC)});
  vec3 ro = vec3(0.0, 0.0, t * ${w35_f(p.dir * 1.2)});
  vec3 rd = normalize(vec3(uv, 1.4));
  float acc = 0.0;
  vec3 col = mix(cB, cA, exp(-length(uv) * 1.3)) * 0.12;
  float td = 0.4;
  for (int i = 0; i < 16; i++) {
    vec3 pos = ro + rd * td;
    pos.xy *= rot2D(td * ${w35_f(0.14 + p.twist * 0.16)});
    vec3 cell = fract(pos * 0.85) - 0.5;
    float dOrb = length(cell) - (0.14 + 0.05 * sin(pos.z + t));
    float dShell = abs(length(pos.xy) - 1.25) - 0.18;
    float d = min(abs(dOrb), abs(dShell));
    float g = exp(-d * 11.0) * exp(-td * 0.22);
    col += mix(cA, mix(cB, cC, fract(td * 0.15)), 0.5 + 0.5 * sin(pos.z * 0.8)) * g * 0.24;
    acc += g;
    td += max(0.16, d * 0.72);
    if (td > 6.0) break;
  }
  col += mix(cA, cC, 0.4) * exp(-length(uv) * 2.9) * (0.74 + 0.40 * uBeatPulse);`),

  // 7: Stadium Subwoofer VU Matrix & Chakra Lotus Tunnel (BSK16/LBR16/CHK16 calibrated)
  (p) => w35_wrap(`void main() {
  vec2 uv = transformOrthoCoords(vUv);
  float t = uTime * ${w35_f(p.spd)};
  float r = max(length(uv), 0.001);
  float a = atan(uv.y, uv.x);
  vec3 cA = proPalette(${w35_f(p.palA)});
  vec3 cB = proPalette(${w35_f(p.palB)});
  vec3 cC = proPalette(${w35_f(p.palC)});
  float petals = ${w35_f(Math.max(5, p.folds))};
  float sub = 0.75 + 0.55 * uAudioFFT.x;
  vec3 col = mix(cB, cA, exp(-r * 1.35)) * 0.14;
  float w = mix(0.004, 0.013, uThickness);
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float rr = (0.16 + fi * 0.13) * mix(0.86, 1.18, uScale);
    float wave = 0.06 * sin(a * petals + t * ${w35_f(p.dir * 1.2)} + fi * 0.9) * sub;
    float dRing = abs(r - rr - wave);
    col += renderNeonTube(dRing, w, mix(cA, mix(cB, cC, fi / 5.0), 0.5 + 0.5 * cos(fi))) * 0.56;
  }
  vec2 g = uv * vec2(12.0, 9.0);
  float h = hash11(floor(g.x));
  float vu = step(abs(fract(g.x) - 0.5), 0.32) * (1.0 - smoothstep(0.0, 0.08, abs(uv.y) - (0.15 + 0.35 * h * sub)));
  col += mix(cB, cC, h) * vu * 0.22;
  col += mix(cA, cC, 0.4) * exp(-r * 3.0) * (0.80 + 0.44 * uBeatPulse);`)
];

const W35_BANK_SPECS = [
  // Wave 24 (1656..1719)
  { arch: 0, basePal: 0.12, spd: 0.46, depth: 0.92, folds: 6, cols: 12, shapes: [2, 0, 1, 4] }, // GLD16
  { arch: 1, basePal: 0.78, spd: 0.44, depth: 0.94, folds: 6, cols: 14, shapes: [5, 0, 1, 2] }, // BKH16
  { arch: 2, basePal: 0.52, spd: 0.50, depth: 0.96, folds: 6, cols: 12, shapes: [2, 1, 0, 3] }, // TRS16
  { arch: 4, basePal: 0.08, spd: 0.44, depth: 0.88, folds: 5, cols: 12, shapes: [5, 4, 0, 1] }, // AFT16
  // Wave 25 (1720..1783)
  { arch: 3, basePal: 0.58, spd: 0.48, depth: 0.92, folds: 8, cols: 14, shapes: [0, 2, 4, 1] }, // MCN16
  { arch: 4, basePal: 0.46, spd: 0.42, depth: 0.90, folds: 6, cols: 10, shapes: [5, 0, 4, 1] }, // OCN16
  { arch: 5, basePal: 0.62, spd: 0.52, depth: 0.98, folds: 7, cols: 12, shapes: [1, 3, 0, 2] }, // STRT16
  { arch: 3, basePal: 0.96, spd: 0.54, depth: 0.95, folds: 6, cols: 16, shapes: [2, 1, 3, 0] }, // IMP16
  // Wave 26 (1784..1847)
  { arch: 6, basePal: 0.36, spd: 0.44, depth: 0.94, folds: 6, cols: 12, shapes: [5, 0, 1, 4] }, // MLQ16
  { arch: 5, basePal: 0.84, spd: 0.46, depth: 0.92, folds: 6, cols: 14, shapes: [3, 1, 0, 2] }, // ORG216
  { arch: 4, basePal: 0.68, spd: 0.46, depth: 0.90, folds: 8, cols: 12, shapes: [5, 0, 4, 1] }, // RPL16
  { arch: 6, basePal: 0.22, spd: 0.42, depth: 0.96, folds: 5, cols: 10, shapes: [4, 5, 0, 1] }, // AMP16
  // Wave 27 (1848..1911)
  { arch: 7, basePal: 0.02, spd: 0.52, depth: 0.90, folds: 6, cols: 12, shapes: [2, 4, 0, 1] }, // BSK16
  { arch: 7, basePal: 0.74, spd: 0.46, depth: 0.92, folds: 5, cols: 12, shapes: [5, 1, 0, 4] }, // LBR16
  { arch: 2, basePal: 0.44, spd: 0.54, depth: 1.02, folds: 8, cols: 14, shapes: [0, 1, 2, 4] }, // ILR16
  { arch: 7, basePal: 0.16, spd: 0.44, depth: 0.90, folds: 8, cols: 14, shapes: [0, 3, 5, 1] }  // CHK16
];

export const EXTRA_SHADERS_W24_W27 = [];
for (let bi = 0; bi < W35_BANK_SPECS.length; bi++) {
  const b = W35_BANK_SPECS[bi];
  for (let i = 0; i < 16; i++) {
    const archIdx = (i % 4 === 3) ? ((b.arch + 2 + (i >> 2)) % W35_ARCH.length) : b.arch;
    const params = {
      palA: (b.basePal + i * 0.057) % 1.0,
      palB: (b.basePal + 0.33 + i * 0.042) % 1.0,
      palC: (b.basePal + 0.64 + i * 0.035) % 1.0,
      spd: b.spd + (i % 5) * 0.030,
      zSpd: 0.85 + (i % 6) * 0.14,
      dir: (i % 2 === 0) ? 1.0 : -1.0,
      depth: b.depth + (i % 4) * 0.11,
      folds: b.folds + (i % 4),
      cols: b.cols + (i % 5) * 2,
      twist: 0.24 + (i % 7) * 0.18,
      shape: b.shapes[i % 4]
    };
    EXTRA_SHADERS_W24_W27.push(W35_ARCH[archIdx](params));
  }
}
