/**
 * AETHER-VJ: Extra Shaders Pack 33 — Waves 16..19 (Indices 1144..1399, +256 loops)
 *   8 distinct 5★ full-frame GLSL ES 3.00 architectures calibrated against loop-ratings.default.json:
 *   - Wave 16 (1144..1207): TNT16, STF16, VTX16, CHV16
 *   - Wave 17 (1208..1271): MTR16, MOD16, PHN16, KLD16
 *   - Wave 18 (1272..1335): ENF16, TMW16, PLY16, FTC16
 *   - Wave 19 (1336..1399): BTM16, RTR16, RCS16, VCT16
 *   Every shader enforces: full 16:9 coverage, centered glowing pupil, anti-whiteout filmic roll-off,
 *   zero inverted smoothstep, guarded pow/div, zero reserved GLSL keywords.
 *   All top-level identifiers prefixed w33_/W33_.
 */

import { COMMON_GLSL_HEADER } from './common.glsl.js';

const w33_f = (n) => Number(n).toFixed(4);
const w33_tail = `
  col = col / (1.0 + col * 0.44);
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
`;
const w33_wrap = (body) => `${COMMON_GLSL_HEADER}\n${body}\n${w33_tail}\n}\n`;

const w33_sdf = (sh, v, r) => {
  if (sh === 0) return `sdHexagon(${v}, ${r})`;
  if (sh === 1) return `sdDiamond(${v}, ${r})`;
  if (sh === 2) return `sdSquare(${v}, ${r})`;
  if (sh === 3) return `sdEquilateralTriangle(${v}, ${r} * 1.12)`;
  if (sh === 4) return `sdRoundedBox(${v}, vec2(${r} * 0.90), ${r} * 0.22)`;
  return `sdCircle(${v}, ${r})`;
};

const W33_ARCH = [
  // 0: Stained LED Portal Tunnel (TNL/TNT16/GLS calibrated)
  (p) => w33_wrap(`void main() {
  vec2 uv = transformOrthoCoords(vUv);
  float t = uTime * ${w33_f(p.spd)};
  float rLen = max(length(uv), 0.001);
  float ang = atan(uv.y, uv.x);
  vec3 cA = proPalette(${w33_f(p.palA)});
  vec3 cB = proPalette(${w33_f(p.palB)});
  vec3 cC = proPalette(${w33_f(p.palC)});
  float ambient = 0.09 + 0.16 * (0.5 + 0.5 * sin(ang * ${w33_f(p.folds)} + t * 0.8 - rLen * 2.5));
  vec3 col = mix(cB, cA, exp(-rLen * 1.35)) * ambient;
  float depthZ = ${w33_f(p.depth)} / max(rLen + 0.06, 0.06) + t * ${w33_f(p.dir * p.zSpd)};
  vec2 tuv = vec2((ang + PI) / TAU * ${w33_f(p.cols)} + sin(depthZ * 0.35) * ${w33_f(p.twist)}, depthZ);
  vec2 cid = floor(tuv);
  vec2 cell = fract(tuv) - 0.5;
  float tileD = ${w33_sdf(p.shape, 'cell', '0.39')};
  vec2 grad = vec2(dFdx(tileD), dFdy(tileD));
  float h = hash21(cid);
  vec3 tc = mix(cA, mix(cB, cC, h), 0.5 + 0.5 * sin(depthZ * 0.45 + cid.x * 0.3));
  vec3 bev = shadeBevelShape(tileD, grad, 0.06, tc * 0.18, tc, 0.82);
  float led = (1.0 - smoothstep(0.08, 0.24, length(fract(cell * 2.0) - 0.5))) * flatFill(tileD);
  float rim = 1.0 - smoothstep(0.006, 0.045, abs(tileD));
  float env = smoothstep(0.08, 0.42, rLen);
  col += (bev * (0.45 + 0.55 * h) + tc * (led * 0.34 + rim * 0.65)) * env * (0.78 + 0.34 * uBeatPulse);
  float ring = abs(fract(depthZ * 0.25) - 0.5);
  col += mix(cA, cC, 0.5) * (1.0 - smoothstep(0.02, 0.09, ring)) * env * 0.38;
  col += mix(cA, cC, 0.35) * exp(-rLen * 3.1) * (0.72 + 0.42 * uBeatPulse);
  col += cB * exp(-rLen * 7.5) * 0.55;`),

  // 1: Curved Concert LED Chevron Stage Wall (RIG/STF16 calibrated)
  (p) => w33_wrap(`void main() {
  vec2 uv = transformOrthoCoords(vUv);
  float t = uTime * ${w33_f(p.spd)};
  vec2 ap = vec2(abs(uv.x), uv.y);
  float curve = 1.0 + 0.22 * uv.x * uv.x;
  vec2 wp = vec2(uv.x * (1.0 + 0.18 * abs(uv.y)), uv.y * curve);
  vec3 cA = proPalette(${w33_f(p.palA)});
  vec3 cB = proPalette(${w33_f(p.palB)});
  vec3 cC = proPalette(${w33_f(p.palC)});
  vec2 g = wp * ${w33_f(p.cols * 0.65 + 4.0)} * mix(0.82, 1.24, uScale);
  vec2 cid = floor(g);
  vec2 f = fract(g) - 0.5;
  float chev = abs(ap.x * ${w33_f(0.8 + p.twist * 0.8)} + uv.y * ${w33_f(p.dir * 0.9)} - t * ${w33_f(p.zSpd * 0.7)});
  float wave = pow(max(0.5 + 0.5 * sin(chev * ${w33_f(p.folds * 1.4)}), 0.0001), 2.2);
  float dotM = 1.0 - smoothstep(0.18, 0.38, length(f));
  float panelD = sdRoundedBox(f, vec2(0.40), 0.05);
  vec3 ledCol = mix(cA, cB, 0.5 + 0.5 * sin(cid.y * 0.25 - t));
  vec3 col = mix(cB, cA, 0.4) * 0.11 + ledCol * (dotM * (0.28 + 0.85 * wave) + flatFill(panelD) * wave * 0.32);
  float w = mix(0.008, 0.022, uThickness);
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float z = fract(fi / 6.0 + t * ${w33_f(p.zSpd * 0.22)});
    float rad = 0.14 * exp(z * 2.35);
    float env = smoothstep(0.04, 0.20, z) * (1.0 - smoothstep(0.82, 1.0, z));
    col += renderNeonTube(abs(${w33_sdf(p.shape, 'uv', 'rad')}), w, mix(cA, cC, z)) * env * 0.48;
  }
  col += mix(cA, cC, 0.4) * exp(-length(uv) * 2.8) * (0.68 + 0.40 * uBeatPulse);`),

  // 2: Chromatic Swirling Plasma Vortex (VTX16/WRM calibrated)
  (p) => w33_wrap(`void main() {
  vec2 uv = transformOrthoCoords(vUv);
  float t = uTime * ${w33_f(p.spd)};
  float r = max(length(uv), 0.001);
  float a = atan(uv.y, uv.x);
  vec3 cA = proPalette(${w33_f(p.palA)});
  vec3 cB = proPalette(${w33_f(p.palB)});
  vec3 cC = proPalette(${w33_f(p.palC)});
  float sw = a + ${w33_f(p.twist * 2.2)} * log(r + 0.12) - t * ${w33_f(p.dir * 0.65)};
  vec2 wp = vec2(cos(sw), sin(sw)) * r * ${w33_f(2.2 + p.cols * 0.12)};
  float n1 = proFbm(wp + vec2(t * 0.25, -t * 0.18));
  float n2 = proFbm(wp * 1.7 + vec2(n1 * 1.8, -t * 0.28));
  float arms = pow(max(0.5 + 0.5 * sin(sw * ${w33_f(p.folds)} + n1 * 3.8), 0.0001), 2.4);
  float rings = 0.5 + 0.5 * sin(${w33_f(p.depth * 3.5)} / (r + 0.14) - t * ${w33_f(p.zSpd * 1.8)});
  vec3 vc = mix(cA, mix(cB, cC, n2), arms);
  vec3 col = vc * (0.20 + 0.72 * arms * (0.55 + 0.45 * n2) + 0.34 * rings * (1.0 - smoothstep(0.05, 1.4, r)));
  col += renderNeonTube(abs(r - (0.30 + 0.12 * sin(a * ${w33_f(p.folds)} + t))), mix(0.006, 0.018, uThickness), cC) * 0.42;
  col += mix(cA, cC, 0.5) * exp(-r * 2.9) * (0.78 + 0.42 * uBeatPulse);
  col += cA * exp(-r * 6.5) * 0.52;`),

  // 3: Architectural Metropolis / Skyline Canyon Tunnel (MTR16/FTC16 calibrated)
  (p) => w33_wrap(`void main() {
  vec2 uv = transformOrthoCoords(vUv);
  float t = uTime * ${w33_f(p.spd)};
  float r = max(length(uv), 0.001);
  float a = atan(uv.y, uv.x);
  vec3 cA = proPalette(${w33_f(p.palA)});
  vec3 cB = proPalette(${w33_f(p.palB)});
  vec3 cC = proPalette(${w33_f(p.palC)});
  float sides = ${w33_f(Math.max(4, p.folds))};
  float sec = TAU / sides;
  float ma = abs(mod(a + t * ${w33_f(p.dir * 0.08)}, sec) - sec * 0.5);
  float polyR = max(cos(ma) * r, 0.001);
  vec2 cuv = vec2(a / TAU * ${w33_f(p.cols * 1.4)}, ${w33_f(p.depth * 1.1)} / (polyR + 0.05) + t * ${w33_f(p.zSpd * 1.6)});
  vec2 cid = floor(cuv);
  vec2 f = fract(cuv) - 0.5;
  float h = hash21(cid);
  float bldg = flatFill(sdRoundedBox(f, vec2(0.36 + 0.08 * h, 0.34), 0.03));
  float win = step(0.35, fract(f.x * 3.0)) * step(0.40, fract(f.y * 4.0)) * bldg;
  float trim = 1.0 - smoothstep(0.01, 0.06, abs(sdSquare(f, 0.40)));
  vec3 wallC = mix(cB * 0.28, cA, 0.25 + 0.75 * h);
  float env = smoothstep(0.06, 0.38, polyR);
  vec3 col = mix(cB, cA, exp(-r * 1.4)) * 0.14;
  col += (wallC * bldg * (0.45 + 0.55 * (0.5 + f.y)) + mix(cA, cC, h) * (win * 0.58 + trim * 0.55)) * env;
  col += mix(cC, cA, 0.4) * exp(-r * 3.2) * (0.78 + 0.42 * uBeatPulse);`),

  // 4: 3D Audio-Reactive Surface Modulation & EQ Wave Ridges (MOD16/BTM16 calibrated)
  (p) => w33_wrap(`void main() {
  vec2 uv = transformOrthoCoords(vUv);
  float t = uTime * ${w33_f(p.spd)};
  vec3 cA = proPalette(${w33_f(p.palA)});
  vec3 cB = proPalette(${w33_f(p.palB)});
  vec3 cC = proPalette(${w33_f(p.palC)});
  float r = length(uv);
  vec3 col = mix(cB, cA, exp(-r * 1.3)) * 0.13;
  float w = mix(0.004, 0.012, uThickness);
  float rows = ${w33_f(Math.min(12, Math.max(7, p.cols)))};
  for (int i = 0; i < 11; i++) {
    float fi = float(i);
    float u = fi / 10.0;
    float yBase = mix(-0.78, 0.78, u);
    float freq = ${w33_f(2.6 + p.twist * 2.2)} + fi * 0.32;
    float amp = (0.09 + 0.07 * sin(fi + t)) * (0.72 + 0.58 * uAudioFFT.x);
    float wave = yBase + amp * sin(uv.x * freq + t * ${w33_f(p.dir * 1.4)} + fi * 0.65)
               + 0.04 * cos(uv.x * (freq * 1.9) - t * 1.1);
    float d = abs(uv.y - wave);
    vec3 lc = mix(cA, mix(cB, cC, u), 0.5 + 0.5 * sin(uv.x * 1.5 + fi));
    float fill = (1.0 - smoothstep(0.0, 0.12, max(wave - uv.y, 0.0))) * step(uv.y, wave);
    col += lc * (fill * 0.14 + (1.0 - smoothstep(0.002, w * 2.4, d)) * 0.72);
  }
  vec2 eqG = vec2(uv.x * rows * 1.4, uv.y * 4.5);
  float eqBar = hash11(floor(eqG.x));
  float eqM = step(abs(fract(eqG.x) - 0.5), 0.30) * (1.0 - smoothstep(0.0, 0.08, abs(uv.y) - (0.08 + 0.32 * eqBar * (0.7 + 0.5 * uAudioFFT.y))));
  col += mix(cB, cC, eqBar) * eqM * 0.24;
  col += mix(cA, cC, 0.35) * exp(-r * 3.1) * (0.65 + 0.38 * uBeatPulse);`),

  // 5: Cymatic Kaleidoscope & Beveled Crystal Mandala (PHN16/KLD16 calibrated)
  (p) => w33_wrap(`void main() {
  vec2 uv = transformOrthoCoords(vUv);
  float t = uTime * ${w33_f(p.spd)};
  float r = max(length(uv), 0.001);
  float a = atan(uv.y, uv.x);
  vec3 cA = proPalette(${w33_f(p.palA)});
  vec3 cB = proPalette(${w33_f(p.palB)});
  vec3 cC = proPalette(${w33_f(p.palC)});
  float folds = ${w33_f(Math.max(5, p.folds))};
  float sec = TAU / folds;
  float ma = abs(mod(a + t * ${w33_f(p.dir * 0.14)}, sec) - sec * 0.5);
  vec2 kp = vec2(cos(ma), sin(ma)) * r * mix(0.84, 1.24, uScale);
  vec3 col = mix(cB, cA, exp(-r * 1.4)) * 0.12;
  float w = mix(0.004, 0.013, uThickness);
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float rad = 0.18 + fi * 0.15 + 0.03 * sin(t * 1.2 + fi);
    vec2 qp = kp * rot2D(fi * ${w33_f(p.twist * 0.45)} + sin(t * 0.35) * 0.22);
    float dS = ${w33_sdf(p.shape, 'qp', 'rad')};
    vec2 grad = vec2(dFdx(dS), dFdy(dS));
    vec3 lc = mix(cA, mix(cB, cC, fi / 5.0), 0.5 + 0.5 * cos(fi + t * 0.5));
    col += shadeBevelShape(abs(dS) - 0.032, grad, 0.024, lc * 0.20, lc, 0.85) * 0.42;
    col += renderNeonTube(abs(dS), w, lc) * 0.45;
  }
  float cym = abs(sin(kp.x * 16.0 - t) * cos(kp.y * 16.0 + t * 0.8));
  col += cC * (1.0 - smoothstep(0.02, 0.14, cym)) * 0.32;
  col += mix(cA, cC, 0.5) * exp(-r * 3.0) * (0.76 + 0.40 * uBeatPulse);`),

  // 6: Glossy Energy Flow Ribbons & Chromatic Warp (ENF16/TMW16 calibrated)
  (p) => w33_wrap(`void main() {
  vec2 uv = transformOrthoCoords(vUv);
  float t = uTime * ${w33_f(p.spd)};
  float r = max(length(uv), 0.001);
  float a = atan(uv.y, uv.x);
  vec3 cA = proPalette(${w33_f(p.palA)});
  vec3 cB = proPalette(${w33_f(p.palB)});
  vec3 cC = proPalette(${w33_f(p.palC)});
  vec2 warp = vec2(
    sin(uv.y * ${w33_f(2.4 + p.twist)} + t * ${w33_f(p.dir * 0.8)}),
    cos(uv.x * ${w33_f(2.4 + p.twist)} - t * 0.65)
  ) * 0.24;
  vec2 qp = uv + warp;
  float qr = max(length(qp), 0.001);
  float z = ${w33_f(p.depth * 1.4)} / (qr + 0.09) + t * ${w33_f(p.zSpd * 1.7)};
  float rib = sin(z * 3.2 + sin(a * ${w33_f(p.folds)} + t * 0.7) * 1.6);
  float spec = pow(max(0.5 + 0.5 * rib, 0.0001), 4.0);
  float sheen = pow(max(abs(cos(z * 3.2 - a * 2.0)), 0.0001), 10.0);
  vec3 base = mix(cA, mix(cB, cC, 0.5 + 0.5 * sin(z * 0.55 + a)), 0.5 + 0.5 * rib);
  vec3 col = base * (0.18 + 0.82 * spec) + mix(base, cC, 0.5) * sheen * 0.48;
  float streaks = pow(max(0.5 + 0.5 * sin(a * ${w33_f(p.cols * 2.0)} + t), 0.0001), 8.0) * smoothstep(0.16, 0.85, r);
  col += mix(cA, cC, 0.5) * streaks * 0.55;
  col += mix(cA, cC, 0.4) * exp(-r * 2.9) * (0.78 + 0.42 * uBeatPulse);`),

  // 7: Synthwave Retro Horizon / Recursive Vector Corridor (RTR16/RCS16/VCT16/PLY16 calibrated)
  (p) => w33_wrap(`void main() {
  vec2 uv = transformOrthoCoords(vUv);
  float t = uTime * ${w33_f(p.spd)};
  vec3 cA = proPalette(${w33_f(p.palA)});
  vec3 cB = proPalette(${w33_f(p.palB)});
  vec3 cC = proPalette(${w33_f(p.palC)});
  float r = length(uv);
  float py = max(abs(uv.y) + 0.04, 0.04);
  vec2 g = vec2(uv.x / py * ${w33_f(0.8 + p.twist * 0.5)}, ${w33_f(p.depth * 0.75)} / py + t * ${w33_f(p.dir * p.zSpd * 1.9)});
  vec2 gf = abs(fract(g) - 0.5);
  float gridL = 1.0 - smoothstep(0.015, 0.085, min(gf.x, gf.y));
  float horizMask = smoothstep(0.02, 0.24, abs(uv.y));
  vec3 col = mix(cB, cA, exp(-abs(uv.y) * 2.5)) * 0.16;
  col += mix(cA, cB, 0.5 + 0.5 * sin(g.y * 0.45)) * gridL * horizMask * 0.85;
  float sunD = length(uv) - 0.34;
  float stripes = step(0.18, fract((uv.y + 0.34) * 9.0 - t * 0.35));
  vec3 sunC = mix(cC, cA, clamp(uv.y * 2.0 + 0.5, 0.0, 1.0));
  col += sunC * flatFill(sunD) * mix(1.0, stripes, 1.0 - smoothstep(-0.25, 0.06, uv.y)) * 0.82;
  float w = mix(0.005, 0.014, uThickness);
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float z = fract(fi / 6.0 + t * ${w33_f(p.zSpd * 0.26)});
    float rad = 0.12 * exp(z * 2.45);
    float env = smoothstep(0.04, 0.20, z) * (1.0 - smoothstep(0.84, 1.0, z));
    col += renderNeonTube(abs(${w33_sdf(p.shape, 'uv', 'rad')}), w, mix(cA, cC, z)) * env * 0.44;
  }
  col += cC * exp(-r * 3.0) * (0.68 + 0.36 * uBeatPulse);`)
];

const W33_BANK_SPECS = [
  // Wave 16 (1144..1207)
  { arch: 0, basePal: 0.52, spd: 0.46, depth: 0.90, folds: 6, cols: 14, shapes: [1, 0, 2, 4] }, // TNT16
  { arch: 1, basePal: 0.72, spd: 0.48, depth: 0.85, folds: 5, cols: 10, shapes: [1, 2, 0, 3] }, // STF16
  { arch: 2, basePal: 0.86, spd: 0.44, depth: 0.95, folds: 6, cols: 12, shapes: [5, 0, 1, 2] }, // VTX16
  { arch: 1, basePal: 0.42, spd: 0.52, depth: 0.92, folds: 8, cols: 12, shapes: [3, 1, 0, 4] }, // CHV16
  // Wave 17 (1208..1271)
  { arch: 3, basePal: 0.96, spd: 0.46, depth: 0.95, folds: 6, cols: 12, shapes: [2, 4, 0, 1] }, // MTR16
  { arch: 4, basePal: 0.58, spd: 0.48, depth: 0.85, folds: 6, cols: 10, shapes: [0, 2, 1, 5] }, // MOD16
  { arch: 5, basePal: 0.68, spd: 0.42, depth: 0.90, folds: 8, cols: 12, shapes: [1, 0, 3, 5] }, // PHN16
  { arch: 5, basePal: 0.14, spd: 0.44, depth: 0.92, folds: 6, cols: 14, shapes: [0, 1, 4, 2] }, // KLD16
  // Wave 18 (1272..1335)
  { arch: 6, basePal: 0.48, spd: 0.46, depth: 0.90, folds: 5, cols: 10, shapes: [5, 0, 4, 1] }, // ENF16
  { arch: 6, basePal: 0.82, spd: 0.54, depth: 1.05, folds: 7, cols: 14, shapes: [2, 1, 0, 5] }, // TMW16
  { arch: 5, basePal: 0.34, spd: 0.45, depth: 0.88, folds: 7, cols: 12, shapes: [3, 0, 1, 2] }, // PLY16
  { arch: 3, basePal: 0.54, spd: 0.50, depth: 1.00, folds: 8, cols: 14, shapes: [0, 2, 4, 1] }, // FTC16
  // Wave 19 (1336..1399)
  { arch: 4, basePal: 0.06, spd: 0.52, depth: 0.90, folds: 5, cols: 11, shapes: [2, 4, 1, 0] }, // BTM16
  { arch: 7, basePal: 0.88, spd: 0.46, depth: 0.92, folds: 6, cols: 10, shapes: [2, 1, 3, 0] }, // RTR16
  { arch: 0, basePal: 0.24, spd: 0.48, depth: 0.98, folds: 8, cols: 16, shapes: [0, 2, 3, 1] }, // RCS16
  { arch: 7, basePal: 0.60, spd: 0.50, depth: 0.96, folds: 5, cols: 12, shapes: [1, 2, 0, 4] }  // VCT16
];

export const EXTRA_SHADERS_W16_W19 = [];
for (let bi = 0; bi < W33_BANK_SPECS.length; bi++) {
  const b = W33_BANK_SPECS[bi];
  for (let i = 0; i < 16; i++) {
    // Mix secondary architectures inside each 16-loop bank so nothing feels repetitive
    const archIdx = (i % 4 === 3) ? ((b.arch + 2 + (i >> 2)) % W33_ARCH.length) : b.arch;
    const params = {
      palA: (b.basePal + i * 0.055) % 1.0,
      palB: (b.basePal + 0.31 + i * 0.043) % 1.0,
      palC: (b.basePal + 0.62 + i * 0.037) % 1.0,
      spd: b.spd + (i % 5) * 0.032,
      zSpd: 0.85 + (i % 6) * 0.14,
      dir: (i % 2 === 0) ? 1.0 : -1.0,
      depth: b.depth + (i % 4) * 0.12,
      folds: b.folds + (i % 4),
      cols: b.cols + (i % 5) * 2,
      twist: 0.25 + (i % 7) * 0.18,
      shape: b.shapes[i % 4]
    };
    EXTRA_SHADERS_W16_W19.push(W33_ARCH[archIdx](params));
  }
}
