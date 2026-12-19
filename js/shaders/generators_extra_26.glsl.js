/**
 * AETHER-VJ: Extra Shaders Pack 26 — Mega-Banks LNG16 & VJT16 (Indices 920..951)
 *   - BANK LNG16 (920..935) [LNG16]: String Theory & Electric Tempo — Curvas Armónicas (16)
 *   - BANK VJT16 (936..951) [VJT16]: VJ Toolkit 2 & Future Tech — Láseres Hielo Cian & Núcleos (16)
 */

import { COMMON_GLSL_HEADER } from './common.glsl.js';

// ============================================================================
// BANK LNG16 (920..935): STRING THEORY & ELECTRIC TEMPO — CURVAS ARMÓNICAS
// ============================================================================

const SHADER_LNG16_GENTLE_HARMONICS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 col = vec3(0.0);
  float w = mix(0.004, 0.011, uThickness);
  vec2 ap = vec2(abs(p.x), p.y);

  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float yHarm = 0.42 * sin(ap.x * (2.2 + fi * 0.35) - t * 1.1 + fi) + 0.14 * cos(ap.x * 4.5 + t * 0.8);
    vec3 hc = mix(proPalette(0.16), proPalette(0.78), fi / 5.0);
    col += renderNeonTube(abs(ap.y - yHarm), w, hc) * 0.72;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LNG16_GREEN_FLOW_HARP = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 cAcid = mix(vec3(0.28, 0.98, 0.22), proPalette(0.36), 0.30);
  vec3 col = vec3(0.0);
  float w = mix(0.004, 0.011, uThickness);
  vec2 ap = vec2(abs(p.x), p.y);

  for (int i = 0; i < 7; i++) {
    float fi = float(i);
    float yC = 0.48 * sin(ap.x * 2.8 + t * 1.2 + fi * 0.55) * exp(-ap.x * 0.25);
    col += renderNeonTube(abs(ap.y - yC), w * 0.8, cAcid) * 0.68;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LNG16_INNER_STRINGS_BLUE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 cCyan = mix(vec3(0.22, 0.82, 1.0), proPalette(0.54), 0.30);
  vec3 col = vec3(0.0);
  float w = mix(0.0035, 0.010, uThickness);

  for (int i = 0; i < 8; i++) {
    float fi = float(i);
    float xC = 0.42 * sin(p.y * 2.4 + t * 1.1 + fi * 0.72) + (fi - 3.5) * 0.06;
    col += renderNeonTube(abs(p.x - xC), w, mix(cCyan, proPalette(0.76), fi / 7.0)) * 0.65;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LNG16_LINE_CAGE_SYMMETRY = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float r = length(p);
  float w = mix(0.005, 0.015, uThickness);
  // Fondo radial suave + núcleo de plasma central
  vec3 col = proPalette(0.64) * (0.04 + 0.26 * exp(-r * 2.8));
  col += mix(proPalette(0.16), vec3(0.98), 0.38) * exp(-r * 9.0) * (0.68 + 0.38 * uBeatPulse);

  // Jaula giroscópica 3D con anillos inclinados, sombreado de profundidad y chispas en órbita
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    vec2 qp = p * rot2D(fi * 0.52 + t * 0.22 * (mod(fi, 2.0) < 0.5 ? 1.0 : -1.0));
    float rx = (0.36 + fi * 0.095) * mix(0.86, 1.16, uScale);
    float ry = max(0.16, 0.26 + 0.16 * sin(t * 0.85 + fi * 0.65));
    float dOval = abs(length(qp / vec2(rx, ry)) - 1.0) * min(rx, ry);
    float depth = 0.58 + 0.42 * smoothstep(-ry, ry, qp.y);
    vec3 lc = mix(proPalette(0.16), proPalette(0.58), fi / 5.0);
    col += (renderNeonTube(dOval, w * (0.65 + 0.35 * depth), lc) * 0.82 + lc * exp(-dOval * 16.0) * 0.18) * depth;

    // Chispa luminosa orbitando por cada anillo
    float sparkA = t * (1.2 + fi * 0.22) * (mod(fi, 2.0) < 0.5 ? 1.0 : -1.0) + fi * 1.4;
    vec2 sparkPos = vec2(cos(sparkA) * rx, sin(sparkA) * ry);
    float dSpark = length(qp - sparkPos);
    col += mix(lc, vec3(0.98), 0.62) * exp(-dSpark * 22.0) * (0.78 + 0.32 * uBeatPulse);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LNG16_LINE_DIVISION_GRID = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 col = vec3(0.0);
  float w = mix(0.004, 0.011, uThickness);

  for (int i = 0; i < 7; i++) {
    float fi = float(i);
    float freq = 2.0 + fi * 0.4;
    float dH = abs(p.y - 0.36 * sin(p.x * freq - t * 1.3 + fi));
    float dV = abs(p.x - 0.46 * cos(p.y * freq + t * 1.1 + fi));
    vec3 lc = mix(proPalette(0.36), proPalette(0.54), fi / 6.0);
    col += renderNeonTube(min(dH, dV), w * 0.75, lc) * 0.58;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LNG16_LINE_FUNKTION_ARC = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec2 ap = vec2(abs(p.x), p.y);
  vec3 col = vec3(0.0);
  float w = mix(0.004, 0.011, uThickness);

  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float yCurve = 0.28 * cos(ap.x * 3.2 - t * 1.4 + fi * 0.6) - 0.15 + fi * 0.06;
    vec3 fc = mix(proPalette(0.84), proPalette(0.52), fi / 5.0);
    col += renderNeonTube(abs(abs(ap.y) - abs(yCurve)), w * 0.85, fc) * 0.65;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LNG16_LINE_PHAZE_DIAMOND = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec2 ap = abs(p);
  vec3 col = vec3(0.0);
  float w = mix(0.004, 0.011, uThickness);

  for (int i = 0; i < 8; i++) {
    float fi = float(i);
    float rad = 0.24 + fi * 0.075 + 0.06 * sin(t * 1.3 + fi);
    float dDia = abs(sdDiamond(ap, rad));
    vec3 pc = mix(proPalette(0.78), proPalette(0.54), fi / 7.0);
    col += renderNeonTube(dDia, w * 0.75, pc) * 0.65;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LNG16_MANIC_YELLOW_WEB = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec2 ap = abs(p);
  vec3 cYel = mix(vec3(0.98, 0.90, 0.20), proPalette(0.16), 0.30);
  float w1 = sin(ap.x * 14.0 - t * 1.8 + sin(ap.y * 8.0) * 1.4);
  float w2 = cos(ap.y * 14.0 + t * 1.5 - cos(ap.x * 8.0) * 1.4);
  float lines = exp(-abs(w1 * w2) * 8.0);
  vec3 col = cYel * lines * 1.15;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LNG16_OUTWARD_FLOW_RED = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec2 ap = abs(p);
  vec3 cRed = mix(vec3(0.98, 0.16, 0.14), proPalette(0.06), 0.30);
  float pat = sin(ap.x * 10.0 - t * 1.6 + cos(ap.y * 5.0) * 1.6);
  float dRibbon = abs(pat) * 0.08;
  vec3 col = renderNeonTube(dRibbon, mix(0.005, 0.015, uThickness), cRed) * 0.92;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LNG16_RADIAL_CURVES_SPIRO = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec3 cCyan = mix(vec3(0.22, 0.92, 1.0), proPalette(0.54), 0.30);
  float petal = 0.44 + 0.24 * cos(a * 6.0 + t * 0.9);
  float petal2 = 0.44 + 0.24 * cos(a * 6.0 - t * 0.9 + PI);
  float dSpiro = min(abs(r - petal), abs(r - petal2));
  vec3 col = renderNeonTube(dSpiro, mix(0.006, 0.016, uThickness), cCyan);
  col += cCyan * exp(-abs(r - 0.44) * 14.0) * 0.42;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LNG16_SQUIGGLE_LOVE_GOLD = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 cGold = mix(vec3(1.0, 0.84, 0.20), proPalette(0.14), 0.30);
  vec3 col = vec3(0.0);
  float w = mix(0.004, 0.012, uThickness);

  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float dRing = abs(length(p * vec2(0.85, 1.35) * rot2D(t * 0.35 + fi * 0.42)) - (0.34 + 0.08 * fi));
    col += renderNeonTube(dRing, w, mix(cGold, proPalette(0.84), fi * 0.14)) * 0.72;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LNG16_BRAIN_PULSE_TERRAIN = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 col = vec3(0.0);
  float w = mix(0.004, 0.011, uThickness);

  for (int i = 0; i < 12; i++) {
    float fi = float(i);
    float yBase = -0.58 + fi * 0.105;
    float elev = 0.22 * exp(-pow(max(abs(p.x) * 1.4, 0.0001), 2.0)) * (0.5 + 0.5 * sin(p.x * 5.0 - t * 2.2 + fi * 0.6));
    float d = abs(p.y - (yBase + elev));
    vec3 tc = mix(proPalette(0.54), mix(proPalette(0.84), proPalette(0.16), smoothstep(0.0, 0.7, p.x)), smoothstep(-0.3, 0.5, elev * 4.0));
    col += renderNeonTube(d, w * 0.75, tc) * 0.75;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LNG16_DISCO_CUBES_TUNNEL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec2 uv = vec2(a / TAU * 16.0, 0.85 / max(r, 0.05) + t * 2.0);
  vec2 cid = floor(uv);
  vec2 f = fract(uv) - 0.5;
  float dBox = sdRoundedBox(f, vec2(0.41), 0.03);
  vec3 cc = proPalette(hash21(cid));
  vec3 col = cc * flatFill(dBox) * 0.65 + vec3(0.95) * flatStroke(dBox, 0.03) * 0.85;
  col *= smoothstep(0.06, 0.35, r);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LNG16_ELECTRO_STATIC_CITY = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float g = 4.5 + floor(uScale * 4.0);
  vec2 q = p * rot2D(0.25) * g + vec2(0.0, t * 0.6);
  vec2 cid = floor(q);
  vec2 f = fract(q) - 0.5;
  float grid = min(0.5 - abs(f.x), 0.5 - abs(f.y));
  vec3 cc = proPalette(fract(cid.x * 0.12 + 0.35));
  vec3 col = cc * exp(-grid * 16.0) * 0.85;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LNG16_VACUUM_TUBES_PLASMA = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec2 ap = vec2(abs(p.x) - 0.48, p.y);
  vec3 cMag = mix(vec3(0.98, 0.12, 0.72), proPalette(0.84), 0.30);
  float dTube = abs(ap.x) - 0.14;
  float plasma = snoise2D(vec2(ap.x * 12.0, p.y * 5.0 - t * 2.4));
  vec3 col = cMag * (0.45 + 0.55 * exp(-abs(plasma) * 3.5)) * flatFill(dTube);
  col += renderNeonTube(abs(dTube), 0.012, cMag) * 0.92;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LNG16_FLOW_MOTION_TURBINE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float r = length(p);
  float a = atan(p.y, p.x);
  float z = 0.85 / max(r, 0.06) + t * 1.8;
  float blades = cos((a + sin(z * 0.8) * 0.5) * 6.0);
  float ring = sin(z * 3.0);
  vec3 cBio = mix(proPalette(0.36), proPalette(0.84), step(0.0, blades));
  vec3 col = cBio * smoothstep(0.1, 0.8, abs(blades)) * smoothstep(-0.2, 0.7, ring) * smoothstep(0.05, 0.35, r);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK VJT16 (936..951): VJ TOOLKIT 2 & FUTURE TECH — LÁSER HIELO CIAN & CORES
// ============================================================================

const SHADER_VJT16_ICE_RADIAL_BEAMS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec3 cIce = mix(vec3(0.45, 0.88, 1.0), proPalette(0.52), 0.25);
  float rays = 14.0 + floor(uComplexity * 8.0);
  float sector = abs(fract((a + t * 0.22) / TAU * rays) - 0.5);
  float dBeam = sector * max(r, 0.14);
  vec3 col = renderNeonTube(dBeam, mix(0.008, 0.022, uThickness), cIce) * smoothstep(0.04, 0.22, r);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_VJT16_CROSS_GRID_BARS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 cIce = mix(vec3(0.48, 0.88, 1.0), proPalette(0.52), 0.25);
  vec2 qp1 = p * rot2D(0.7854) * 3.5 + vec2(t * 0.3, 0.0);
  vec2 qp2 = p * rot2D(-0.7854) * 3.5 - vec2(0.0, t * 0.3);
  float bar1 = flatFill(abs(fract(qp1.x) - 0.5) - 0.14);
  float bar2 = flatFill(abs(fract(qp2.x) - 0.5) - 0.14);
  vec3 col = cIce * (bar1 * 0.55 + bar2 * 0.55) + vec3(0.95) * (bar1 * bar2) * 0.45;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_VJT16_DIAMOND_CHEVRON_WALL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 cIce = mix(vec3(0.75, 0.92, 1.0), proPalette(0.52), 0.25);
  vec2 q = p * vec2(2.2, 2.2);
  vec2 f = fract(q) - 0.5;
  float w = mix(0.015, 0.042, uThickness);
  float dDia = abs(sdDiamond(f, 0.34 + 0.05 * sin(t * 1.4)));
  vec3 col = renderNeonTube(dDia, w, cIce) + cIce * flatStroke(abs(sdSquare(f, 0.44)), w * 0.5) * 0.55;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_VJT16_X_PORTAL_STROKE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 cIce = mix(vec3(0.68, 0.92, 1.0), proPalette(0.52), 0.25);
  vec2 ap = vec2(abs(p.x), abs(p.y));
  float dArm = abs(ap.x - 0.65 + ap.y * 0.85);
  float w = mix(0.010, 0.026, uThickness);
  vec3 col = renderNeonTube(dArm, w, cIce) * (0.85 + 0.35 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_VJT16_CURVED_HORIZON_WARP = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 cIce = mix(vec3(0.84, 0.94, 1.0), proPalette(0.52), 0.25);
  float yCurve = p.y * (1.0 - 0.28 * p.x * p.x);
  float stripes = abs(fract(yCurve * 10.0 - t * 1.4) - 0.5);
  vec3 col = renderNeonTube(stripes, 0.035, cIce) * smoothstep(0.0, 0.35, abs(yCurve));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_VJT16_VERTICAL_CURVE_PILLARS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 cIce = mix(vec3(0.86, 0.94, 1.0), proPalette(0.52), 0.22);
  float xCurve = p.x * (1.0 + 0.35 * p.y * p.y);
  float lines = abs(fract(xCurve * 9.0 + sin(t * 0.6)) - 0.5);
  vec3 col = renderNeonTube(lines, 0.035, cIce) * smoothstep(0.05, 0.45, abs(p.x));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_VJT16_SILVER_SINE_RIBBONS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 cSilver = mix(vec3(0.90, 0.95, 1.0), proPalette(0.54), 0.20);
  vec3 col = vec3(0.0);
  float w = mix(0.004, 0.011, uThickness);

  for (int i = 0; i < 8; i++) {
    float fi = float(i);
    float yWave = (fi - 3.5) * 0.14 + 0.18 * sin(p.x * 3.5 - t * 1.6 + fi * 0.4);
    col += renderNeonTube(abs(p.y - yWave), w, cSilver) * 0.72;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_VJT16_CORNER_SQUARE_BEAMS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec2 ap = abs(p) - vec2(0.72, 0.48);
  vec3 cIce = mix(vec3(0.46, 0.90, 1.0), proPalette(0.52), 0.25);
  vec3 col = vec3(0.0);
  for (int i = 0; i < 5; i++) {
    float fi = float(i);
    float z = fract(fi * 0.2 + t * 0.28);
    float dSq = abs(sdSquare(ap, 0.06 + z * 0.36));
    float env = smoothstep(0.04, 0.22, z) * (1.0 - smoothstep(0.84, 1.0, z));
    col += renderNeonTube(dSq, 0.008, cIce) * env * 0.90;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_VJT16_WIRE_HEX_STACK = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 cIce = mix(vec3(0.65, 0.92, 1.0), proPalette(0.52), 0.25);
  vec3 col = vec3(0.0);
  float w = mix(0.004, 0.012, uThickness);

  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float s = 0.20 + fi * 0.09;
    vec2 qp = p * rot2D(t * 0.25 * (mod(fi, 2.0) < 0.5 ? 1.0 : -1.0));
    col += renderNeonTube(abs(sdHexagon(qp, s)), w, cIce) * 0.78;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_VJT16_CLEAN_IRIS_RING = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float r = length(p);
  vec3 cIce = mix(vec3(0.44, 0.92, 1.0), proPalette(0.52), 0.25);
  float ring1 = abs(r - (0.44 + 0.05 * uBeatPulse));
  float ring2 = abs(r - 0.14);
  vec3 col = renderNeonTube(ring1, mix(0.012, 0.028, uThickness), cIce) + renderNeonTube(ring2, 0.005, cIce) * 0.75;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_VJT16_CRYO_HEX_EMBLEM = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  vec3 cIce = mix(vec3(0.68, 0.94, 1.0), proPalette(0.52), 0.25);
  vec3 col = vec3(0.0);
  float w = mix(0.005, 0.015, uThickness);

  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    float dHex = abs(sdHexagon(p * rot2D(t * 0.15 * (fi - 1.0)), 0.34 + fi * 0.12));
    col += renderNeonTube(dHex, w, cIce) * 0.90;
  }
  float r = length(p);
  float a = atan(p.y, p.x) + t * 0.2;
  float spokes = exp(-abs(fract(a / TAU * 6.0) - 0.5) * 28.0) * step(0.04, r) * step(r, 0.24);
  col += vec3(0.95) * spokes * 0.95;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_VJT16_CONCENTRIC_PULSE_HUD = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec3 col = vec3(0.0);
  float w = mix(0.005, 0.014, uThickness);

  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float ringR = 0.20 + fi * 0.11;
    float seg = step(0.24, fract((a + t * 0.35 * (mod(fi, 2.0) < 0.5 ? 1.0 : -1.0)) / TAU * (3.0 + fi)));
    col += renderNeonTube(abs(r - ringR), w, mix(proPalette(0.52), proPalette(0.16), mod(fi, 2.0))) * seg * 0.88;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_VJT16_FUTURE_ENGINE_CORE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec3 cMint = mix(vec3(0.18, 0.96, 0.62), proPalette(0.42), 0.30);
  vec3 cVio = proPalette(0.76);
  float teeth = abs(fract((a + t * 0.25) / TAU * 18.0) - 0.5);
  float dRing = abs(r - (0.42 + 0.05 * step(0.25, teeth)));
  vec3 col = renderNeonTube(dRing, mix(0.006, 0.016, uThickness), cMint);
  col += renderNeonTube(abs(r - 0.24), 0.005, cVio) * 0.85;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_VJT16_OPEN_YOUR_EYE_IRIS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec3 cEm = proPalette(0.42);
  vec3 cLav = proPalette(0.76);
  // Wide almond eyelids framing violet radial iris
  float dEye = abs(max(length(p - vec2(0.0, -0.52)) - 0.86, length(p - vec2(0.0, 0.52)) - 0.86));
  float irisFibers = exp(-abs(fract(a / TAU * 36.0 + sin(t) * 0.2) - 0.5) * 24.0) * step(0.14, r) * step(r, 0.34);
  vec3 col = renderNeonTube(dEye, 0.008, cEm) + cLav * irisFibers * 1.1 + renderNeonTube(abs(r - 0.34), 0.006, cLav);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_VJT16_SAWBLADES_SPINNER = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec3 cLav = proPalette(0.76);
  vec3 cEm = proPalette(0.42);
  float teeth = fract((a + t * 0.65) / TAU * 24.0);
  float bladeR = 0.54 + 0.08 * teeth;
  float dBlade = abs(r - bladeR);
  vec3 col = renderNeonTube(dBlade, 0.007, cLav) + renderNeonTube(abs(r - 0.28), 0.008, cEm);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_VJT16_TECH_CROSSING_SYMM = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec2 ap = vec2(abs(p.x), p.y);
  vec3 col = vec3(0.0);
  float w = mix(0.005, 0.014, uThickness);
  vec3 cCyn = proPalette(0.54);
  vec3 cRed = proPalette(0.06);

  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    float dStrut = abs((ap.x * 0.72 + ap.y * 0.55) - (0.36 + fi * 0.14 + 0.05 * sin(t + fi)));
    col += renderNeonTube(dStrut, w * 0.75, mix(cCyn, cRed, mod(fi, 2.0))) * 0.85;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

export const EXTRA_SHADERS_LNG_VJT = [
  SHADER_LNG16_GENTLE_HARMONICS,
  SHADER_LNG16_GREEN_FLOW_HARP,
  SHADER_LNG16_INNER_STRINGS_BLUE,
  SHADER_LNG16_LINE_CAGE_SYMMETRY,
  SHADER_LNG16_LINE_DIVISION_GRID,
  SHADER_LNG16_LINE_FUNKTION_ARC,
  SHADER_LNG16_LINE_PHAZE_DIAMOND,
  SHADER_LNG16_MANIC_YELLOW_WEB,
  SHADER_LNG16_OUTWARD_FLOW_RED,
  SHADER_LNG16_RADIAL_CURVES_SPIRO,
  SHADER_LNG16_SQUIGGLE_LOVE_GOLD,
  SHADER_LNG16_BRAIN_PULSE_TERRAIN,
  SHADER_LNG16_DISCO_CUBES_TUNNEL,
  SHADER_LNG16_ELECTRO_STATIC_CITY,
  SHADER_LNG16_VACUUM_TUBES_PLASMA,
  SHADER_LNG16_FLOW_MOTION_TURBINE,
  SHADER_VJT16_ICE_RADIAL_BEAMS,
  SHADER_VJT16_CROSS_GRID_BARS,
  SHADER_VJT16_DIAMOND_CHEVRON_WALL,
  SHADER_VJT16_X_PORTAL_STROKE,
  SHADER_VJT16_CURVED_HORIZON_WARP,
  SHADER_VJT16_VERTICAL_CURVE_PILLARS,
  SHADER_VJT16_SILVER_SINE_RIBBONS,
  SHADER_VJT16_CORNER_SQUARE_BEAMS,
  SHADER_VJT16_WIRE_HEX_STACK,
  SHADER_VJT16_CLEAN_IRIS_RING,
  SHADER_VJT16_CRYO_HEX_EMBLEM,
  SHADER_VJT16_CONCENTRIC_PULSE_HUD,
  SHADER_VJT16_FUTURE_ENGINE_CORE,
  SHADER_VJT16_OPEN_YOUR_EYE_IRIS,
  SHADER_VJT16_SAWBLADES_SPINNER,
  SHADER_VJT16_TECH_CROSSING_SYMM
];
