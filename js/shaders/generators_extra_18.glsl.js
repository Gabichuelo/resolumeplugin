/**
 * AETHER-VJ: Extra Shaders Pack 18 — Mega-Banks DRK16 & WRM16 (Indices 664..695)
 *   - BANK DRK16 (664..679) [DRK16]: The Dark Arts — Túneles Ópticos B&W, Moiré & Op-Art (16)
 *   - BANK WRM16 (680..695) [WRM16]: Wormholes, Death Star Trench, Ripple Mandalas & Vector HUD (16)
 */

import { COMMON_GLSL_HEADER } from './common.glsl.js';

// ============================================================================
// BANK DRK16 (664..679): THE DARK ARTS — TÚNELES ÓPTICOS B&W & MOIRÉ
// ============================================================================

const SHADER_DRK16_DARK_ARTS_SPIRAL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.45;
  float r = length(p);
  float a = atan(p.y, p.x);
  float arms = 6.0 + floor(uComplexity * 6.0);
  float phase = a / TAU * arms + log(max(r, 0.04)) * 2.2 - t * 1.1;
  float stripe = sin(phase * TAU);
  float aa = max(fwidth(stripe), 0.05);
  float bw = smoothstep(-aa, aa, stripe);
  vec3 edgeTint = proPalette(0.18) * exp(-abs(stripe) * 5.0) * 0.35;
  vec3 col = mix(vec3(0.02), vec3(0.95), bw) * smoothstep(0.03, 0.14, r) + edgeTint;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DRK16_DARK_ARTS_MOIRE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  vec2 c1 = p - vec2(cos(t * 0.65), sin(t * 0.52)) * 0.24;
  vec2 c2 = p + vec2(cos(t * 0.55), sin(t * 0.72)) * 0.24;
  float freq = 14.0 + 10.0 * uScale;
  float w1 = sin(length(c1) * freq * TAU - t * 1.4);
  float w2 = sin(length(c2) * freq * TAU + t * 1.1);
  float moire = w1 * w2;
  float bw = smoothstep(-0.15, 0.15, moire);
  vec3 col = mix(vec3(0.02), vec3(0.94), bw) + proPalette(0.55) * (1.0 - abs(moire)) * 0.22;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DRK16_DARK_ARTS_CHECKER = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec2 bend = vec2(sin(t * 0.55 + r * 2.4), cos(t * 0.48 + r * 2.1)) * 0.08 * smoothstep(0.10, 0.85, r);
  float z = 0.85 / max(length(p - bend), 0.06) + t * 1.8;
  float angleCells = (a / TAU) * (12.0 + floor(uComplexity * 8.0));
  float chk = sin(angleCells * PI) * sin(z * PI * 1.5);
  float aa = max(fwidth(chk), 0.04);
  float mask = smoothstep(-aa, aa, chk);
  float depthFog = smoothstep(0.06, 0.35, r);
  vec3 col = mix(vec3(0.02), vec3(0.95), mask) * depthFog + proPalette(0.45) * (1.0 - depthFog) * 0.25;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DRK16_DARK_ARTS_RINGS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float r = length(p);
  float a = atan(p.y, p.x);
  float ripple = r + 0.06 * sin(a * (4.0 + floor(uComplexity * 4.0)) + t * 1.2);
  float rings = sin((ripple * (10.0 + 8.0 * uScale) - t * 2.4) * PI);
  float aa = max(fwidth(rings), 0.05);
  float bw = smoothstep(-aa, aa, rings);
  vec3 col = mix(vec3(0.02), vec3(0.95), bw) + proPalette(0.18) * exp(-abs(rings) * 6.0) * 0.25;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DRK16_DARK_ARTS_ZIGZAG = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.45;
  float freqX = 5.0 + floor(uScale * 6.0);
  float zig = abs(fract(p.x * freqX * 0.5) - 0.5) * 0.32;
  float wave = p.y * (7.0 + floor(uComplexity * 6.0)) + zig * 4.5 - t * 2.2;
  float band = sin(wave * PI);
  float aa = max(fwidth(band), 0.05);
  float bw = smoothstep(-aa, aa, band);
  vec3 col = mix(vec3(0.02), vec3(0.95), bw) + proPalette(0.62) * exp(-abs(band) * 7.0) * 0.24;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DRK16_DARK_ARTS_DIAMOND = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.45;
  float dDia = abs(p.x) + abs(p.y) * 1.05;
  float bands = sin((log(max(dDia, 0.04)) * (5.5 + 3.0 * uScale) - t * 2.0) * PI);
  float quad = sin(atan(p.y, p.x) * 4.0 + t * 0.4);
  float pattern = bands * sign(quad + 0.001);
  float aa = max(fwidth(bands), 0.05);
  float bw = smoothstep(-aa, aa, pattern);
  vec3 col = mix(vec3(0.02), vec3(0.94), bw) * smoothstep(0.04, 0.16, dDia);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DRK16_DARK_ARTS_SLICES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float slices = 8.0 + floor(uScale * 10.0);
  float sx = p.x * slices;
  float sid = floor(sx);
  float fx = abs(fract(sx) - 0.5);
  float wave = 0.5 + 0.5 * sin(sid * 0.55 - t * 1.8 + p.y * 2.5);
  float wBand = mix(0.14, 0.46, wave);
  float bw = flatFill(fx - wBand);
  vec3 col = mix(vec3(0.02), vec3(0.94), bw) + proPalette(0.45) * flatStroke(fx - wBand, 0.03) * 0.35;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DRK16_BLINK_TUNNEL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  vec3 col = vec3(0.0);
  const int RINGS = 10;

  for (int i = 0; i < RINGS; i++) {
    float fi = float(i);
    float z = fract(fi / float(RINGS) + t * 0.28);
    float rad = 0.07 * exp(z * 2.95);
    float blink = step(0.42, fract(t * 1.2 + fi * 0.31)) + 0.35 * uBeatPulse;
    float dRing = abs(sdSquare(p * rot2D(z * 0.45), rad));
    float env = smoothstep(0.04, 0.22, z) * (1.0 - smoothstep(0.85, 1.0, z));
    float line = flatStroke(dRing, mix(0.005, 0.024, z * (0.4 + 0.6 * uThickness)));
    col += vec3(0.96) * line * env * clamp(blink, 0.15, 1.15);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DRK16_BRIGHT_BEAT = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float r = length(p);
  float a = atan(p.y, p.x);
  float rays = 12.0 + floor(uComplexity * 12.0);
  float sector = floor((a + PI) / TAU * rays);
  float fa = abs(fract((a + PI) / TAU * rays) - 0.5);
  float len = 0.24 + 0.68 * (0.5 + 0.5 * sin(sector * 1.4 - t * 2.8)) + 0.22 * uBeatPulse;
  float bar = flatFill(fa - mix(0.14, 0.34, uThickness)) * step(0.14, r) * step(r, len);
  vec3 col = vec3(0.95) * bar + proPalette(0.18) * exp(-abs(r - len) * 18.0) * 0.35;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DRK16_BUBOCHIK_ORB = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float bgDots = length(fract(p * 6.0) - 0.5) - 0.24;
  vec3 col = mix(vec3(0.03), vec3(0.88), flatFill(bgDots) * 0.35);

  float R = 0.48 + 0.10 * sin(t * 1.1) + 0.04 * uBeatPulse;
  float r = length(p);
  if (r <= R) {
    float z = sqrt(max(R * R - r * r, 0.0001));
    vec3 n = normalize(vec3(p, z));
    float lon = atan(n.x, n.z) + t * 0.5;
    float lat = asin(clamp(n.y, -0.999, 0.999));
    vec2 g = fract(vec2(lon / TAU * 12.0, lat / PI * 6.0)) - 0.5;
    float polka = flatFill(length(g) - 0.32);
    float diff = 0.35 + 0.65 * max(dot(n, normalize(vec3(-0.5, 0.7, 0.8))), 0.0);
    col = mix(vec3(0.04), vec3(0.96) * diff, polka);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DRK16_COLOR_TUBE_OPTIC = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float r = length(p);
  float a = atan(p.y, p.x);
  float z = 0.9 / max(r, 0.05) + t * 1.6;
  float spiral = sin((a / TAU * 8.0 + z * 0.45) * TAU);
  float bands = sin((z * 2.2) * PI);
  float bw = smoothstep(-0.1, 0.1, spiral);
  vec3 accent = proPalette(fract(z * 0.12 + 0.15));
  vec3 col = mix(vec3(0.03), mix(vec3(0.94), accent, step(0.3, bands)), bw) * smoothstep(0.04, 0.25, r);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DRK16_CUBE_BEAT_OP = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float sc = 3.0 + floor(uScale * 4.0);
  // Isometric Escher tumble cubes grid
  vec2 q = vec2(p.x * 0.866 + p.y * 0.5, -p.x * 0.866 + p.y * 0.5) * sc;
  vec2 cid = floor(q);
  vec2 f = fract(q) - 0.5;
  float beatGate = step(0.45, fract(t * 0.9 + hash21(cid)));
  float topFace = step(0.0, f.x) * step(0.0, f.y);
  float sideFace = step(f.x, 0.0) * step(0.0, f.y);
  float shade = mix(0.06, 0.94, topFace) + sideFace * 0.42;
  vec3 col = vec3(shade) * mix(0.65, 1.05, beatGate);
  col += proPalette(0.45) * flatStroke(min(abs(f.x), abs(f.y)), 0.03) * 0.28;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DRK16_PYRAMID_WAVE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 col = vec3(0.0);
  const int LAYERS = 16;

  for (int i = 0; i < LAYERS; i++) {
    float fi = float(i);
    float rad = 0.06 + fi * 0.058;
    vec2 off = vec2(0.0, sin(t * 1.6 - fi * 0.42) * 0.14);
    float dTri = abs(sdEquilateralTriangle(p - off, rad));
    float stroke = flatStroke(dTri, mix(0.004, 0.012, uThickness));
    col += vec3(0.94) * stroke * (0.55 + 0.45 * (fi / float(LAYERS)));
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DRK16_SNOWFLAKE_OP = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.36;
  float r = length(p);
  float a = atan(p.y, p.x) + t * 0.18;
  // 6-fold symmetric op-art snowflake kaleidoscope
  float symA = abs(mod(a, TAU / 6.0) - TAU / 12.0);
  vec2 kp = vec2(cos(symA), sin(symA)) * r;
  float pat1 = sin((kp.x * 16.0 - t * 1.4) * PI);
  float pat2 = sin((abs(kp.y) * 20.0 + kp.x * 8.0) * PI);
  float bw = smoothstep(-0.15, 0.15, pat1 * pat2);
  vec3 col = mix(vec3(0.02), vec3(0.95), bw) * (1.0 - smoothstep(0.15, 1.15, r));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DRK16_SQUARATION = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  vec3 col = vec3(0.02);
  const int RINGS = 14;

  for (int i = 0; i < RINGS; i++) {
    float fi = float(i);
    float size = 1.05 * pow(0.84, fi);
    vec2 qp = p * rot2D(fi * 0.14 * sin(t * 0.55) + t * 0.12);
    float d = sdSquare(qp, size);
    vec3 fillCol = (mod(fi, 2.0) < 0.5) ? vec3(0.94) : vec3(0.03);
    col = mix(col, fillCol, flatFill(d));
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DRK16_ILLUSIVE_WARP = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float r = length(p);
  float lens = 1.0 + 0.55 * exp(-r * r * 2.8) * (0.7 + 0.3 * sin(t * 1.2));
  vec2 wp = p * lens * rot2D(t * 0.15);
  float freq = 8.0 + floor(uScale * 8.0);
  float chk = sin(wp.x * freq * PI) * sin(wp.y * freq * PI);
  float aa = max(fwidth(chk), 0.05);
  float bw = smoothstep(-aa, aa, chk);
  vec3 col = mix(vec3(0.02), vec3(0.95), bw);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK WRM16 (680..695): WORMHOLES, DEATH STAR TRENCH & VECTOR DIVISION
// ============================================================================

const SHADER_WRM16_BLOCK_HOLE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float r = length(p);
  float a = atan(p.y, p.x);
  float z = 1.0 / max(r, 0.06) + t * 2.0;
  vec2 uvCyl = vec2(a / TAU * 10.0, z * 1.2);
  vec2 cid = floor(uvCyl);
  vec2 f = fract(uvCyl) - 0.5;
  float blockH = 0.5 + 0.5 * sin(hash21(cid) * TAU + t * 2.0);
  float dBlock = sdRoundedBox(f, vec2(0.40), 0.04);
  float fog = smoothstep(0.05, 0.42, r);
  vec3 cBlk = proPalette(fract(hash21(cid) * 0.55 + z * 0.04));
  vec3 col = studioShade3D(vec3(f * 2.0, 1.0), vec3(0.0, 0.0, -1.0), cBlk * (0.18 + 0.35 * blockH), cBlk, 0.94) * flatFill(dBlock) * fog;
  col += renderNeonTube(abs(dBlock), 0.022, cBlk) * fog * 0.72;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WRM16_BRACKET_LED = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  vec3 col = proPalette(0.56) * exp(-length(p) * 4.5) * (0.75 + 0.35 * uBeatPulse);
  float w = mix(0.005, 0.015, uThickness);
  const int GATES = 9;

  for (int i = 0; i < GATES; i++) {
    float fi = float(i);
    float z = fract(fi / float(GATES) + t * 0.28);
    float rad = 0.07 * exp(z * 2.95) * (0.85 + 0.3 * uScale);
    vec2 ap = abs(p * rot2D(sin(t * 0.4 + z * 1.6) * 0.25));
    float dBox = max(ap.x - rad, ap.y - rad);
    float cornerMask = step(rad * 0.48, ap.x) + step(rad * 0.48, ap.y);
    float env = smoothstep(0.04, 0.20, z) * (1.0 - smoothstep(0.85, 1.0, z));
    vec3 lc = proPalette(fract(z * 0.65 + fi * 0.08));
    col += renderNeonTube(abs(dBox), w * (0.5 + 0.6 * z), lc) * clamp(cornerMask, 0.0, 1.0) * env * 0.90;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WRM16_COMPLEX_HEX = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 col = vec3(0.0);
  float w = mix(0.004, 0.013, uThickness);
  const int AIRLOCKS = 9;

  for (int i = 0; i < AIRLOCKS; i++) {
    float fi = float(i);
    float z = fract(fi / float(AIRLOCKS) + t * 0.24);
    float rad = 0.07 * exp(z * 2.95) * (0.85 + 0.28 * uScale);
    vec2 qp = p * rot2D(t * 0.28 * (mod(fi, 2.0) < 0.5 ? 1.0 : -1.0) + z * 0.8);
    float dHex = abs(sdHexagon(qp, rad));
    float dIris = abs(sdHexagon(qp * rot2D(0.5236), rad * 0.84));
    float env = smoothstep(0.04, 0.22, z) * (1.0 - smoothstep(0.85, 1.0, z));
    vec3 hc = proPalette(fract(z * 0.72 + fi * 0.07));
    col += renderNeonTube(min(dHex, dIris), w * (0.5 + 0.5 * z), hc) * env * 0.78;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WRM16_EVENT_HORIZON = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float r = length(p);
  float a = atan(p.y, p.x);
  float warpA = a + 1.4 / max(r, 0.16) - t * 0.85;
  float rWarp = r + 0.04 * sin(a * 4.0 + t * 1.4);
  float stars = step(0.84, hash21(floor(vec2(warpA / TAU * 36.0, rWarp * 18.0 - t * 2.5))));
  float ring = exp(-abs(r - 0.34) * 16.0) * (0.9 + 0.4 * uBeatPulse);
  float disk = exp(-abs(p.y * 2.8) * 9.0) * smoothstep(0.18, 0.32, r) * (1.0 - smoothstep(0.35, 0.95, r));
  vec3 cHorizon = proPalette(0.14);
  vec3 cWarp = proPalette(0.58);
  vec3 col = (cHorizon * ring + cHorizon * disk * 1.2 + cWarp * stars * smoothstep(0.26, 0.65, r));
  col *= smoothstep(0.22, 0.30, r);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WRM16_DEATHSTAR_TRENCH = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.55;

  // Perspective Death Star metallic canyon trench with smooth anti-aliased wall/floor/sky blending
  vec2 q = p + vec2(0.0, 0.06);
  float absX = abs(q.x);
  float z = 0.72 / max(max(absX * 0.75, abs(q.y)), 0.045);
  float travel = z + t * 3.2;

  float diag = absX * 0.78 - abs(q.y);
  float sideBlend = smoothstep(-0.04, 0.04, diag);
  float rimMask = 1.0 - smoothstep(0.42, 0.54, q.y);
  float wallWeight = sideBlend * rimMask;
  float floorWeight = (1.0 - sideBlend) * (1.0 - smoothstep(-0.03, 0.05, q.y));
  float trenchMask = clamp(wallWeight + floorWeight, 0.0, 1.0);
  float skyMask = 1.0 - trenchMask;

  vec2 wallUvW = vec2(travel, q.y * z);
  vec2 wallUvF = vec2(q.x * z * 1.5, travel);
  vec2 wallUv = mix(wallUvF, wallUvW, wallWeight / max(trenchMask, 0.001));
  vec2 cid = floor(wallUv * 1.6);
  vec2 f = fract(wallUv * 1.6) - 0.5;
  float panelEdge = min(0.5 - abs(f.x), 0.5 - abs(f.y));
  float panelHeight = hash21(cid);
  float fog = exp(-z * 0.085) * smoothstep(0.02, 0.22, length(q));

  vec3 cLaser = proPalette(0.10);
  vec3 cTrench = proPalette(0.54);
  vec3 cNeb = proPalette(0.76);

  // Paneles metálicos biselados con rendijas láser suavizadas
  float bevelShade = 0.65 + 0.35 * smoothstep(0.0, 0.14, panelEdge);
  vec3 metalBase = vec3(0.06, 0.075, 0.105) * (0.65 + 0.75 * panelHeight) * bevelShade;
  float slit = smoothstep(0.78, 0.94, panelHeight) * exp(-abs(f.x) * 16.0);
  vec3 trenchCol = metalBase * fog + cTrench * exp(-panelEdge * 18.0) * 0.52 * fog + cLaser * slit * fog * 1.05;

  // Cielo abierto con nebulosa suave y estrellas anti-aliased
  vec2 sp = p * 26.0;
  vec2 sid = floor(sp);
  vec2 sf = fract(sp) - 0.5;
  float sh = hash21(sid);
  float star = smoothstep(0.88, 0.99, sh) * exp(-length(sf) * 9.0);
  float neb = proFbm(p * 1.8 + vec2(0.0, t * 0.06));
  vec3 skyCol = vec3(0.96, 0.97, 1.0) * star * 0.90 + mix(cTrench, cNeb, 0.5 + 0.5 * neb) * (0.10 + 0.22 * exp(-abs(p.y - 0.18) * 3.5));

  // Bruma volumétrica en el horizonte y las esquinas para eliminar cualquier corte brusco
  float horizonGlow = exp(-length(q * vec2(0.8, 1.4)) * 3.2) * (0.42 + 0.24 * uBeatPulse);
  vec3 col = trenchCol * trenchMask + skyCol * skyMask + mix(cTrench, cLaser, 0.35) * horizonGlow * 0.55;

  // Overhead targeting laser gate frames
  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    float gz = fract(fi * 0.25 + t * 0.42);
    float sc = 0.08 * exp(gz * 2.8);
    float dFrame = abs(max(abs(q.x) - sc * 0.95, abs(q.y) - sc * 0.68));
    float env = smoothstep(0.05, 0.25, gz) * (1.0 - smoothstep(0.82, 0.99, gz));
    col += renderNeonTube(dFrame, mix(0.005, 0.011, uThickness), cLaser) * env * 0.72;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WRM16_EXTREME_TURNS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.50;
  vec3 col = vec3(0.0);
  float w = mix(0.005, 0.015, uThickness);
  const int RINGS = 12;

  for (int i = 0; i < RINGS; i++) {
    float fi = float(i);
    float z = fract(fi / float(RINGS) + t * 0.30);
    float rad = 0.06 * exp(z * 3.0) * (0.85 + 0.28 * uScale);
    vec2 curve = vec2(sin(t * 1.2 + (1.0 - z) * 2.8), cos(t * 0.95 + (1.0 - z) * 2.4)) * 0.46 * (1.0 - z);
    float dRing = abs(sdSquare((p - curve) * rot2D(curve.x * 0.8), rad));
    float env = smoothstep(0.04, 0.20, z) * (1.0 - smoothstep(0.84, 1.0, z));
    col += renderNeonTube(dRing, w * (0.5 + 0.6 * z), proPalette(fract(z * 0.7 + fi * 0.05))) * env * 0.85;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WRM16_BUBBLE_BEAT = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  float a = atan(p.y, p.x);
  float petals = 6.0 + floor(uComplexity * 6.0);
  float rip1 = sin(r * 16.0 - t * 2.2 + cos(a * petals) * 1.4);
  float rip2 = cos(r * 22.0 + t * 1.8 - sin(a * petals * 0.5) * 1.2);
  float ridge = exp(-abs(rip1 + rip2) * 3.8);
  vec3 col = proPalette(fract(r * 0.55 + rip1 * 0.15 + t * 0.08)) * ridge * (0.95 + 0.35 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WRM16_COSINE_TRAVELLER = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float r = length(p);
  float a = atan(p.y, p.x);
  float z = 0.85 / max(r, 0.06) + t * 1.6;
  float wave = cos(z * 2.5 + cos(a * 4.0 - t * 0.7) * 1.6) * sin(a * 3.0 + z * 0.8);
  float contour = exp(-abs(wave) * 5.2);
  vec3 col = proPalette(fract(z * 0.14 + wave * 0.25)) * contour * smoothstep(0.05, 0.35, r) * 1.15;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WRM16_GLOBULAR_SPIN = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  float a = atan(p.y, p.x) + r * 2.6 - t * 0.9;
  float lobes = sin(a * 5.0) * cos(r * 12.0 - t * 2.1);
  float silk = pow(max(0.5 + 0.5 * sin(lobes * 4.0 + r * 6.0), 0.0001), 2.5);
  vec3 col = proPalette(fract(lobes * 0.35 + a / TAU)) * silk * (1.0 - smoothstep(0.12, 1.35, r)) * 1.15;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WRM16_LATERALUS_SPIRAL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  float r = length(p);
  float a = atan(p.y, p.x);
  // Sacred Fibonacci concentric eye-mandala spiral
  float fib = sin(log(max(r, 0.04)) * 9.0 + a * 5.0 - t * 1.4);
  float eyes = sin(log(max(r, 0.04)) * 9.0 - a * 5.0 - t * 1.4);
  float mandala = exp(-abs(fib * eyes) * 4.5);
  vec3 col = proPalette(fract(r * 0.45 + fib * 0.18 + t * 0.05)) * mandala * 1.15;
  col += proPalette(0.18) * exp(-r * 6.0) * 0.55;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WRM16_VECTOR_DIV_HUD = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float w = mix(0.004, 0.012, uThickness);
  vec3 c1 = proPalette(0.16);
  vec3 c2 = proPalette(0.58);
  vec3 col = vec3(0.0);

  // Bauhaus / Swiss vector division geometry
  vec2 ap = abs(p);
  float dOuter = abs(sdSquare(p, 0.72));
  float dCross = min(abs(p.x), abs(p.y));
  col += renderNeonTube(dOuter, w, c1) * 0.85;
  col += renderNeonTube(dCross, w * 0.6, c2) * 0.45;

  float r = length(p);
  float a = atan(p.y, p.x);
  float ticks = step(0.45, fract(a / TAU * 24.0)) * flatStroke(r - 0.56, 0.025);
  col += c2 * ticks * 0.85;

  float slideBlock = flatFill(sdRoundedBox(p - vec2(sin(t * 0.9) * 0.38, 0.0), vec2(0.12, 0.05), 0.01));
  col += c1 * slideBlock * 0.92;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WRM16_VECTOR_TARGET = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float w = mix(0.004, 0.013, uThickness);
  float r = length(p);
  float a = atan(p.y, p.x);
  vec3 cHud = proPalette(0.52);
  vec3 cWarn = proPalette(0.08);

  float dC1 = abs(r - 0.34);
  float dC2 = abs(r - 0.62);
  float sweep = exp(-abs(atan(sin(a - t * 1.4), cos(a - t * 1.4))) * 6.0) * step(r, 0.62);
  vec3 col = renderNeonTube(dC1, w, cWarn) + renderNeonTube(dC2, w, cHud);
  col += cHud * sweep * 0.35;

  // Subdivided crosshairs
  float notches = step(0.35, fract(r * 12.0)) * min(flatStroke(p.x, w * 0.5), step(r, 0.78))
                + step(0.35, fract(r * 12.0)) * min(flatStroke(p.y, w * 0.5), step(r, 0.78));
  col += cHud * notches * 0.72;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WRM16_BIT_BLASTER = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.52;
  float lanes = 6.0 + floor(uScale * 6.0);
  float laneY = floor(p.y * lanes);
  float fy = abs(fract(p.y * lanes) - 0.5);
  float beamPos = fract(t * (0.9 + 0.5 * hash11(laneY)) + hash11(laneY * 2.3)) * 1.8 - 0.9;
  float dBeam = max(abs(abs(p.x) - abs(beamPos)) - 0.14, fy - mix(0.16, 0.36, uThickness));
  vec3 bc = proPalette(fract(hash11(laneY) * 0.65));
  vec3 col = renderNeonTube(abs(dBeam), 0.025, bc) + bc * flatFill(dBeam) * 0.75;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WRM16_CALIBRE_STAR = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float r = length(p);
  float a = atan(p.y, p.x);
  float pts = 8.0 + floor(uComplexity * 6.0);
  float starShape = 0.38 + 0.34 * pow(max(abs(cos(a * pts * 0.5 + t * 0.4)), 0.0001), 4.0);
  float dStar = abs(r - starShape * (0.85 + 0.25 * uScale));
  vec3 c1 = proPalette(0.14);
  vec3 c2 = proPalette(0.62);
  vec3 col = renderNeonTube(dStar, mix(0.005, 0.016, uThickness), c1);
  col += renderNeonTube(abs(r - starShape * 0.55), 0.005, c2) * 0.75;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WRM16_HOT_AND_COOL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float r = length(p);
  float a = atan(p.y, p.x);
  float rays = 14.0 + floor(uComplexity * 10.0);
  float beam = pow(max(0.5 + 0.5 * sin(a * rays + t * 1.4), 0.0001), 3.0);
  float pulse = exp(-r * 1.6) * (0.7 + 0.45 * uBeatPulse);
  vec3 cHot = mix(vec3(1.0, 0.38, 0.08), proPalette(0.08), 0.30);
  vec3 cCool = mix(vec3(0.12, 0.85, 1.0), proPalette(0.56), 0.30);
  float split = smoothstep(-0.25, 0.25, sin(a + t * 0.45));
  vec3 col = mix(cHot, cCool, split) * (beam * 0.95 + pulse * 0.75);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WRM16_MANIC_COLORS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float r = length(p);
  float a = atan(p.y, p.x);
  float beams = 18.0 + floor(uComplexity * 14.0);
  float sector = floor((a + PI) / TAU * beams);
  float flare = pow(max(0.5 + 0.5 * sin(a * beams - t * 2.2), 0.0001), 2.5);
  float waveOut = 0.5 + 0.5 * sin(r * 12.0 - t * 3.0);
  vec3 col = proPalette(fract(sector / beams + t * 0.08)) * flare * (0.55 + 0.55 * waveOut) * exp(-r * 0.65);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

export const EXTRA_SHADERS_DRK_WRM = [
  SHADER_DRK16_DARK_ARTS_SPIRAL,
  SHADER_DRK16_DARK_ARTS_MOIRE,
  SHADER_DRK16_DARK_ARTS_CHECKER,
  SHADER_DRK16_DARK_ARTS_RINGS,
  SHADER_DRK16_DARK_ARTS_ZIGZAG,
  SHADER_DRK16_DARK_ARTS_DIAMOND,
  SHADER_DRK16_DARK_ARTS_SLICES,
  SHADER_DRK16_BLINK_TUNNEL,
  SHADER_DRK16_BRIGHT_BEAT,
  SHADER_DRK16_BUBOCHIK_ORB,
  SHADER_DRK16_COLOR_TUBE_OPTIC,
  SHADER_DRK16_CUBE_BEAT_OP,
  SHADER_DRK16_PYRAMID_WAVE,
  SHADER_DRK16_SNOWFLAKE_OP,
  SHADER_DRK16_SQUARATION,
  SHADER_DRK16_ILLUSIVE_WARP,
  SHADER_WRM16_BLOCK_HOLE,
  SHADER_WRM16_BRACKET_LED,
  SHADER_WRM16_COMPLEX_HEX,
  SHADER_WRM16_EVENT_HORIZON,
  SHADER_WRM16_DEATHSTAR_TRENCH,
  SHADER_WRM16_EXTREME_TURNS,
  SHADER_WRM16_BUBBLE_BEAT,
  SHADER_WRM16_COSINE_TRAVELLER,
  SHADER_WRM16_GLOBULAR_SPIN,
  SHADER_WRM16_LATERALUS_SPIRAL,
  SHADER_WRM16_VECTOR_DIV_HUD,
  SHADER_WRM16_VECTOR_TARGET,
  SHADER_WRM16_BIT_BLASTER,
  SHADER_WRM16_CALIBRE_STAR,
  SHADER_WRM16_HOT_AND_COOL,
  SHADER_WRM16_MANIC_COLORS
];
