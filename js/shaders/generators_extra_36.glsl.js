/**
 * AETHER-VJ: Extra Shaders Pack 36 — Waves 28..29 GRAND FINALE (Indices 1912..2039, +128 loops -> 2,040!)
 *   8 crowning 5★ signature full-frame GLSL ES 3.00 architectures calibrated to the 52 5★ favorites:
 *   - Wave 28 (1912..1975): VJK16, MRR16, ENT16, SFT16
 *   - Wave 29 (1976..2039): COS216, HEX216, WRP216, FIN16 (👑 2000 FINALE)
 *   All top-level identifiers prefixed w36_/W36_.
 */

import { COMMON_GLSL_HEADER } from './common.glsl.js';

const w36_f = (n) => Number(n).toFixed(4);
const w36_tail = `
  col = col / (1.0 + col * 0.44);
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
`;
const w36_wrap = (body) => `${COMMON_GLSL_HEADER}\n${body}\n${w36_tail}\n}\n`;

const w36_sdf = (sh, v, r) => {
  if (sh === 0) return `sdHexagon(${v}, ${r})`;
  if (sh === 1) return `sdDiamond(${v}, ${r})`;
  if (sh === 2) return `sdSquare(${v}, ${r})`;
  if (sh === 3) return `sdEquilateralTriangle(${v}, ${r} * 1.12)`;
  if (sh === 4) return `sdRoundedBox(${v}, vec2(${r} * 0.90), ${r} * 0.22)`;
  return `sdCircle(${v}, ${r})`;
};

const W36_ARCH = [
  // 0: 3D Deform Grid & Bouncing Diamond Room (VJK16 calibrated)
  (p) => w36_wrap(`void main() {
  vec2 uv = transformOrthoCoords(vUv);
  float t = uTime * ${w36_f(p.spd)};
  float r = max(length(uv), 0.001);
  vec3 cA = proPalette(${w36_f(p.palA)});
  vec3 cB = proPalette(${w36_f(p.palB)});
  vec3 cC = proPalette(${w36_f(p.palC)});
  vec2 warp = uv * (1.0 + 0.26 * sin(r * 6.0 - t * 1.4));
  vec2 g = warp * ${w36_f(p.cols * 0.55 + 3.0)} * mix(0.84, 1.24, uScale);
  vec2 cid = floor(g);
  vec2 f = fract(g) - 0.5;
  float pulse = 0.5 + 0.5 * sin(length(cid) * 0.65 - t * ${w36_f(p.zSpd * 2.0)});
  float dTile = ${w36_sdf(p.shape, 'f * rot2D(pulse * 0.5)', '0.36')};
  vec2 grad = vec2(dFdx(dTile), dFdy(dTile));
  vec3 tc = mix(cA, mix(cB, cC, pulse), 0.5 + 0.5 * sin(cid.x * 0.4 + cid.y * 0.3));
  vec3 col = mix(cB, cA, exp(-r * 1.35)) * 0.14;
  col += shadeBevelShape(dTile, grad, 0.06, tc * 0.22, tc, 0.88) * (0.45 + 0.55 * pulse);
  col += renderNeonTube(abs(dTile), mix(0.005, 0.015, uThickness), tc) * 0.38;
  col += mix(cA, cC, 0.45) * exp(-r * 2.9) * (0.76 + 0.42 * uBeatPulse);`),

  // 1: Infinite Parallel Mirror-Room Chrome Slabs (5★ TUN16-REFLECTION/MRR16 calibrated)
  (p) => w36_wrap(`void main() {
  vec2 uv = transformOrthoCoords(vUv);
  float t = uTime * ${w36_f(p.spd)};
  float r = max(length(uv), 0.001);
  float a = atan(uv.y, uv.x);
  vec3 cA = proPalette(${w36_f(p.palA)});
  vec3 cB = proPalette(${w36_f(p.palB)});
  vec3 cC = proPalette(${w36_f(p.palC)});
  float slabs = ${w36_f(p.cols)};
  float sid = floor((a + PI) / TAU * slabs);
  float fa = abs(fract((a + PI) / TAU * slabs) - 0.5);
  float z = ${w36_f(p.depth)} / (r + 0.07) + t * ${w36_f(p.dir * p.zSpd * 1.7)} + hash11(sid) * 4.0;
  float sheen = 0.35 + 0.65 * sin(z * 1.6);
  float inSlab = flatFill(fa - 0.34) * smoothstep(0.14, 0.42, r);
  float edge = (1.0 - smoothstep(0.01, 0.08, abs(fa - 0.34))) * smoothstep(0.14, 0.42, r);
  vec3 sc = mix(cA, mix(cB, cC, fract(sid / slabs)), 0.5 + 0.5 * sin(z * 0.5));
  vec3 col = mix(cB, cA, exp(-r * 1.35)) * 0.14;
  col += sc * (inSlab * sheen * 0.72 + edge * 0.85);
  col += mix(cA, cC, 0.45) * exp(-r * 2.8) * (0.82 + 0.44 * uBeatPulse);`),

  // 2: Interlaced Quantum Thread & Braided Grid Tunnel (ENT16 calibrated)
  (p) => w36_wrap(`void main() {
  vec2 uv = transformOrthoCoords(vUv);
  float t = uTime * ${w36_f(p.spd)};
  float r = max(length(uv), 0.001);
  float a = atan(uv.y, uv.x);
  vec3 cA = proPalette(${w36_f(p.palA)});
  vec3 cB = proPalette(${w36_f(p.palB)});
  vec3 cC = proPalette(${w36_f(p.palC)});
  float s1 = abs(fract((a / TAU) * ${w36_f(p.folds)} + log(r + 0.08) * ${w36_f(p.twist)} - t * ${w36_f(p.dir * 0.35)}) - 0.5);
  float s2 = abs(fract((a / TAU) * ${w36_f(p.folds)} - log(r + 0.08) * ${w36_f(p.twist)} + t * ${w36_f(p.dir * 0.30)}) - 0.5);
  float w = mix(0.015, 0.045, uThickness);
  vec3 col = mix(cB, cA, exp(-r * 1.3)) * 0.13;
  col += cA * (1.0 - smoothstep(0.0, w, s1)) * 0.88 + cB * (1.0 - smoothstep(0.0, w, s2)) * 0.88;
  float crossG = exp(-(s1 + s2) * 14.0);
  col += cC * crossG * (0.72 + 0.45 * uBeatPulse);
  col += mix(cA, cC, 0.45) * exp(-r * 2.9) * (0.78 + 0.40 * uBeatPulse);`),

  // 3: Stacked Diamond LED Stage Tunnel (5★ RIG-ROMBO/SFT16 calibrated)
  (p) => w36_wrap(`void main() {
  vec2 uv = transformOrthoCoords(vUv);
  float t = uTime * ${w36_f(p.spd)};
  float r = max(length(uv), 0.001);
  vec3 cA = proPalette(${w36_f(p.palA)});
  vec3 cB = proPalette(${w36_f(p.palB)});
  vec3 cC = proPalette(${w36_f(p.palC)});
  vec3 col = mix(cB, cA, exp(-r * 1.4)) * 0.12;
  float w = mix(0.006, 0.018, uThickness);
  for (int i = 0; i < 8; i++) {
    float fi = float(i);
    float z = fract(fi / 8.0 + t * ${w36_f(p.dir * p.zSpd * 0.25)});
    float rad = 0.10 * exp(z * 2.65);
    vec2 qp = uv * rot2D(mod(fi, 2.0) * 0.7854 + sin(t * 0.35) * 0.14);
    float dS = abs(${w36_sdf(p.shape, 'qp', 'rad')});
    float env = smoothstep(0.04, 0.18, z) * (1.0 - smoothstep(0.84, 1.0, z));
    vec3 lc = mix(cA, mix(cB, cC, mod(fi, 2.0)), z);
    col += renderNeonTube(dS, w, lc) * env * 0.78;
  }
  col += mix(cA, cC, 0.35) * exp(-r * 3.0) * (0.85 + 0.45 * uBeatPulse);`),

  // 4: Swirling Spiral Galaxy & Gravitational Warp (5★ CSM16-GRAVITY WELL/COS216 calibrated)
  (p) => w36_wrap(`void main() {
  vec2 uv = transformOrthoCoords(vUv);
  float t = uTime * ${w36_f(p.spd)};
  float r = max(length(uv), 0.001);
  float a = atan(uv.y, uv.x);
  vec3 cA = proPalette(${w36_f(p.palA)});
  vec3 cB = proPalette(${w36_f(p.palB)});
  vec3 cC = proPalette(${w36_f(p.palC)});
  float sw = a + ${w36_f(p.twist * 2.8)} * log(r + 0.09) - t * ${w36_f(p.dir * 0.52)};
  float arm = pow(max(0.5 + 0.5 * sin(sw * ${w36_f(Math.max(2, p.folds % 5 + 2))}), 0.0001), 3.0);
  float neb = proFbm(vec2(cos(sw), sin(sw)) * r * 3.5 + vec2(t * 0.18, -t * 0.14));
  vec3 col = mix(cB, cA, exp(-r * 1.25)) * 0.14;
  col += mix(cA, mix(cB, cC, neb), arm) * (0.35 + 0.95 * arm * neb) * exp(-r * 0.45);
  vec2 sg = uv * 18.0;
  vec2 sh = hash22(floor(sg)) - 0.5;
  float star = exp(-length(fract(sg) - 0.5 - sh * 0.65) * 18.0) * step(0.68, hash21(floor(sg) + 4.1));
  col += mix(cC, vec3(1.0), 0.4) * star * (0.65 + 0.5 * sin(t * 3.0 + sh.x * 12.0));
  col += mix(cA, cC, 0.4) * exp(-r * 2.7) * (0.85 + 0.48 * uBeatPulse);`),

  // 5: Extruded 3D Hex Radio Honeycomb Tunnel (5★ TNL-HEX RADIOS/HEX216 calibrated)
  (p) => w36_wrap(`void main() {
  vec2 uv = transformOrthoCoords(vUv);
  float t = uTime * ${w36_f(p.spd)};
  float r = max(length(uv), 0.001);
  float a = atan(uv.y, uv.x);
  vec3 cA = proPalette(${w36_f(p.palA)});
  vec3 cB = proPalette(${w36_f(p.palB)});
  vec3 cC = proPalette(${w36_f(p.palC)});
  vec3 col = mix(cB, cA, exp(-r * 1.35)) * 0.14;
  float w = mix(0.005, 0.014, uThickness);
  for (int i = 0; i < 8; i++) {
    float fi = float(i);
    float z = fract(fi / 8.0 + t * ${w36_f(p.dir * p.zSpd * 0.26)});
    float rad = 0.095 * exp(z * 2.65);
    vec2 qp = uv * rot2D(z * ${w36_f(p.twist * 0.65)});
    float dH = sdHexagon(qp, rad);
    float band = max(dH, -sdHexagon(qp, rad * 0.87));
    float spokes = pow(max(0.5 + 0.5 * cos(a * 6.0 + z * 1.2), 0.0001), 16.0);
    float env = smoothstep(0.04, 0.20, z) * (1.0 - smoothstep(0.84, 1.0, z));
    vec3 lc = mix(cA, mix(cB, cC, z), 0.5 + 0.5 * mod(fi, 2.0));
    col += (lc * flatFill(band) * 0.42 + renderNeonTube(abs(dH), w, lc) * 0.65 + cC * spokes * 0.22) * env;
  }
  col += mix(cA, cC, 0.45) * exp(-r * 2.9) * (0.85 + 0.45 * uBeatPulse);`),

  // 6: Multi-Layer Cosine Hyper-Warp Wormhole (5★ WRM16-COSENO/WRP216 calibrated)
  (p) => w36_wrap(`void main() {
  vec2 uv = transformOrthoCoords(vUv);
  float t = uTime * ${w36_f(p.spd)};
  float r = max(length(uv), 0.001);
  float a = atan(uv.y, uv.x);
  vec3 cA = proPalette(${w36_f(p.palA)});
  vec3 cB = proPalette(${w36_f(p.palB)});
  vec3 cC = proPalette(${w36_f(p.palC)});
  float z = ${w36_f(p.depth * 1.2)} / (r + 0.08) + t * ${w36_f(p.dir * p.zSpd * 1.9)};
  float wave = cos(a * ${w36_f(p.folds)} + sin(z * 0.55) * 1.8) * cos(z * 1.6);
  float band = pow(max(0.5 + 0.5 * wave, 0.0001), 2.5);
  float streak = pow(max(0.5 + 0.5 * sin(a * ${w36_f(p.cols * 2.0)} + z * 0.4), 0.0001), 9.0);
  vec3 wc = mix(cA, mix(cB, cC, band), 0.5 + 0.5 * sin(z * 0.45));
  vec3 col = mix(cB, cA, exp(-r * 1.3)) * 0.13 + wc * (band * 0.85 + streak * 0.55) * smoothstep(0.06, 0.36, r);
  col += mix(cA, cC, 0.45) * exp(-r * 2.8) * (0.85 + 0.46 * uBeatPulse);`),

  // 7: 👑 FIN16 2000 FINALE Showstopper (Combined 5★ Beveled Hex + Silk + Laser + Pupil)
  (p) => w36_wrap(`void main() {
  vec2 uv = transformOrthoCoords(vUv);
  float t = uTime * ${w36_f(p.spd)};
  float r = max(length(uv), 0.001);
  float a = atan(uv.y, uv.x);
  vec3 cA = proPalette(${w36_f(p.palA)});
  vec3 cB = proPalette(${w36_f(p.palB)});
  vec3 cC = proPalette(${w36_f(p.palC)});
  vec3 col = mix(cB, cA, exp(-r * 1.3)) * 0.15;
  // Layer 1: Beveled 3D stained-glass tunnel wall
  vec2 tuv = vec2(a / TAU * ${w36_f(p.cols)}, ${w36_f(p.depth)} / (r + 0.08) + t * ${w36_f(p.dir * p.zSpd * 1.3)});
  vec2 f = fract(tuv) - 0.5;
  float dPan = ${w36_sdf(p.shape, 'f', '0.38')};
  vec2 grad = vec2(dFdx(dPan), dFdy(dPan));
  vec3 wc = mix(cA, cB, 0.5 + 0.5 * sin(tuv.y * 0.5 + tuv.x * 0.4));
  col += shadeBevelShape(dPan, grad, 0.06, wc * 0.22, wc, 0.88) * smoothstep(0.10, 0.44, r) * 0.65;
  // Layer 2: Counter-rotating neon portal rings
  float w = mix(0.004, 0.012, uThickness);
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float z = fract(fi / 6.0 + t * ${w36_f(p.zSpd * 0.26)});
    float rad = 0.11 * exp(z * 2.55);
    vec2 qp = uv * rot2D(z * ${w36_f(p.twist)} * ((mod(fi, 2.0) < 0.5) ? 1.0 : -1.0));
    float env = smoothstep(0.04, 0.20, z) * (1.0 - smoothstep(0.84, 1.0, z));
    col += renderNeonTube(abs(${w36_sdf(p.shape, 'qp', 'rad')}), w, mix(cA, cC, z)) * env * 0.62;
  }
  // Layer 3: Sweeping volumetric laser spokes + glowing core
  float rays = pow(max(0.5 + 0.5 * sin(a * ${w36_f(p.folds * 2.0)} - t * 0.8), 0.0001), 10.0) * smoothstep(0.14, 0.72, r);
  col += cC * rays * 0.48;
  col += mix(cA, cC, 0.42) * exp(-r * 2.8) * (0.88 + 0.48 * uBeatPulse);`)
];

const W36_BANK_SPECS = [
  // Wave 28 (1912..1975)
  { arch: 0, basePal: 0.56, spd: 0.46, depth: 0.92, folds: 6, cols: 12, shapes: [1, 0, 2, 4] }, // VJK16
  { arch: 1, basePal: 0.72, spd: 0.48, depth: 0.94, folds: 6, cols: 14, shapes: [2, 1, 0, 4] }, // MRR16
  { arch: 2, basePal: 0.42, spd: 0.46, depth: 0.92, folds: 6, cols: 12, shapes: [5, 0, 1, 3] }, // ENT16
  { arch: 3, basePal: 0.86, spd: 0.50, depth: 0.94, folds: 8, cols: 12, shapes: [1, 2, 0, 3] }, // SFT16
  // Wave 29 (1976..2039) — GRAND FINALE 2000+
  { arch: 4, basePal: 0.64, spd: 0.44, depth: 0.96, folds: 5, cols: 14, shapes: [5, 0, 1, 4] }, // COS216
  { arch: 5, basePal: 0.52, spd: 0.48, depth: 0.95, folds: 6, cols: 12, shapes: [0, 1, 2, 4] }, // HEX216
  { arch: 6, basePal: 0.90, spd: 0.52, depth: 1.00, folds: 7, cols: 14, shapes: [5, 1, 0, 2] }, // WRP216
  { arch: 7, basePal: 0.14, spd: 0.48, depth: 0.96, folds: 6, cols: 14, shapes: [0, 1, 2, 4] }  // FIN16
];

export const EXTRA_SHADERS_W28_W29 = [];
for (let bi = 0; bi < W36_BANK_SPECS.length; bi++) {
  const b = W36_BANK_SPECS[bi];
  for (let i = 0; i < 16; i++) {
    const archIdx = (bi === 7) ? (i % 2 === 0 ? 7 : ((i + 1) % W36_ARCH.length)) : ((i % 4 === 3) ? ((b.arch + 2 + (i >> 2)) % W36_ARCH.length) : b.arch);
    const params = {
      palA: (b.basePal + i * 0.059) % 1.0,
      palB: (b.basePal + 0.31 + i * 0.043) % 1.0,
      palC: (b.basePal + 0.63 + i * 0.037) % 1.0,
      spd: b.spd + (i % 5) * 0.030,
      zSpd: 0.86 + (i % 6) * 0.14,
      dir: (i % 2 === 0) ? 1.0 : -1.0,
      depth: b.depth + (i % 4) * 0.12,
      folds: b.folds + (i % 4),
      cols: b.cols + (i % 5) * 2,
      twist: 0.25 + (i % 7) * 0.19,
      shape: b.shapes[i % 4]
    };
    EXTRA_SHADERS_W28_W29.push(W36_ARCH[archIdx](params));
  }
}
