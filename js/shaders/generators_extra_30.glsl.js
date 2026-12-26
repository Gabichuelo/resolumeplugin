/**
 * AETHER-VJ: Extra Shaders Pack 30 — Mega-Banks SRF16 & SCR16 (Indices 1048..1079)
 *   - BANK SRF16 (1048..1063) [SRF16]: Surface Mapping & Supervibe — 3D Hex/Cube Walls & Origami (16)
 *   - BANK SCR16 (1064..1079) [SCR16]: Sacred Geometry & Geotiles — Mandalas, Metatron & Stained Hex (16)
 */

import { COMMON_GLSL_HEADER } from './common.glsl.js';

// ============================================================================
// BANK SRF16 (1048..1063): SURFACE MAPPING & SUPERVIBE 3D RELIEFS
// ============================================================================

const SHADER_SRF16_BACKSTAGE_GRID_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec2 q = p * rot2D(0.7854);
  vec2 gp = q * (4.5 + 3.0 * uScale);
  vec2 cid = floor(gp);
  vec2 f = fract(gp) - 0.5;
  float h = 0.5 + 0.5 * sin(length(cid) * 0.65 - t * 2.2);
  float box = sdRoundedBox(f, vec2(0.42), 0.03);
  float shade = 0.30 + 0.70 * h * (0.65 + 0.35 * (f.y - f.x));
  vec3 cBlue = mix(vec3(0.14, 0.52, 1.0), proPalette(0.58), 0.32);
  vec3 col = cBlue * shade * flatFill(box);
  col += cBlue * 0.55 * (1.0 - smoothstep(0.0, 0.08, abs(box))) * (0.6 + 0.5 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SRF16_HEX_WAVE_RELIEF = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec2 s = vec2(1.0, 1.732);
  vec2 hA = mod(p * (3.6 + 2.2 * uScale), s) - s * 0.5;
  vec2 hB = mod(p * (3.6 + 2.2 * uScale) - s * 0.5, s) - s * 0.5;
  vec2 gv = (dot(hA, hA) < dot(hB, hB)) ? hA : hB;
  vec2 cid = p * (3.6 + 2.2 * uScale) - gv;
  float wave = 0.5 + 0.5 * sin(cid.x * 0.8 + cid.y * 0.5 - t * 2.4);
  float dh = sdHexagon(gv, 0.44);
  float fill = flatFill(dh);
  float bevel = 0.32 + 0.68 * wave * (0.6 + 0.4 * gv.y * 2.0);
  vec3 cCobalt = mix(vec3(0.10, 0.32, 0.98), proPalette(0.62), 0.32);
  vec3 col = cCobalt * bevel * fill + mix(cCobalt, vec3(0.85, 0.95, 1.0), 0.5) * (1.0 - smoothstep(0.0, 0.07, abs(dh))) * wave;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SRF16_CUBE_TRANSFORM_FLIP = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec2 gp = p * (3.8 + 2.5 * uScale);
  vec2 cid = floor(gp);
  vec2 f = fract(gp) - 0.5;
  float flip = 0.5 + 0.5 * sin(cid.x * 0.7 - cid.y * 0.9 + t * 1.9);
  vec2 fq = f * rot2D(flip * 0.55);
  float box = sdRoundedBox(fq, vec2(0.38, 0.22 + 0.16 * flip), 0.03);
  float fill = flatFill(box);
  vec3 cA = mix(vec3(0.92, 0.95, 1.0), proPalette(0.55), 0.20);
  vec3 cB = mix(vec3(0.88, 0.18, 0.92), proPalette(0.84), 0.35);
  vec3 col = mix(cA * 0.85, cB, step(0.82, flip)) * fill * (0.45 + 0.55 * (0.5 + fq.y));
  col += cB * (1.0 - smoothstep(0.0, 0.06, abs(box))) * 0.45 * flip;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SRF16_CUBE_WAVE_STAGE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec2 gp = p * (4.6 + 2.6 * uScale);
  vec2 cid = floor(gp);
  vec2 f = fract(gp) - 0.5;
  float w = 0.5 + 0.5 * sin(length(cid * 0.55) - t * 2.6);
  float box = sdSquare(f, 0.36 + 0.06 * w);
  float shade = 0.28 + 0.72 * w;
  vec3 cInd = mix(vec3(0.36, 0.24, 1.0), proPalette(0.68), 0.32);
  vec3 col = cInd * shade * flatFill(box) + vec3(0.85, 0.92, 1.0) * (1.0 - smoothstep(0.0, 0.06, abs(box))) * w * 0.45;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SRF16_CUBIC_SPIRAL_WALL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec2 sp = vec2(r * 6.5 - t * 1.4, a / TAU * 18.0 + r * 3.0);
  vec2 f = fract(sp) - 0.5;
  float band = 0.5 + 0.5 * sin(sp.x * 0.8 + sp.y * 0.4 - t * 2.0);
  vec3 cA = mix(vec3(0.32, 0.28, 1.0), proPalette(0.64), 0.35);
  vec3 cB = mix(vec3(0.36, 1.0, 0.18), proPalette(0.32), 0.30);
  vec3 cC = mix(vec3(1.0, 0.92, 0.14), proPalette(0.16), 0.30);
  vec3 tileCol = mix(cA, mix(cB, cC, step(0.65, band)), step(0.4, band));
  float box = sdRoundedBox(f, vec2(0.40), 0.04);
  vec3 col = tileCol * flatFill(box) * (0.42 + 0.58 * band);
  col += mix(cA, vec3(1.0), 0.5) * exp(-r * 3.6) * (0.7 + 0.4 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SRF16_PARALLEL_CITY_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float px = p.x;
  float py = max(0.28 - abs(p.y), 0.05);
  vec2 uv = vec2(px / py, 0.45 / py + t * 1.4) * 1.6;
  vec2 cid = floor(uv);
  vec2 f = fract(uv) - 0.5;
  float h = hash21(cid);
  float b = sdSquare(f, 0.36);
  vec3 cBase = mix(vec3(0.16, 0.18, 0.38), proPalette(0.68), 0.30);
  vec3 cRim = mix(vec3(0.98, 0.18, 0.55), proPalette(0.92), 0.35);
  float mask = smoothstep(0.02, 0.24, abs(p.y));
  vec3 col = (cBase * flatFill(b) + cRim * (1.0 - smoothstep(0.0, 0.08, abs(b))) * step(0.45, h)) * mask;
  col += cRim * exp(-abs(p.y) * 9.0) * 0.55;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SRF16_PARALLEL_RINGS_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  vec3 cLime = mix(vec3(0.68, 1.0, 0.12), proPalette(0.28), 0.28);
  vec3 cViolet = mix(vec3(0.32, 0.42, 1.0), proPalette(0.64), 0.30);
  vec3 col = vec3(0.0);
  for (int i = 0; i < 8; i++) {
    float fi = float(i);
    float z = fract(fi / 8.0 + t * 0.24);
    float rad = 0.12 * exp(z * 2.4);
    vec2 qp = p * rot2D(z * 0.65 + sin(t * 0.4) * 0.2);
    float dRing = abs(sdHexagon(qp, rad));
    float env = smoothstep(0.03, 0.18, z) * (1.0 - smoothstep(0.84, 1.0, z));
    float seg = step(0.0, sin(atan(qp.y, qp.x) * 12.0 + fi));
    vec3 rc = mix(cViolet, cLime, 0.5 + 0.5 * sin(fi + t));
    col += rc * (1.0 - smoothstep(0.008, 0.032, dRing)) * (0.35 + 0.65 * seg) * env * 1.1;
  }
  col += cLime * exp(-length(p) * 3.8) * (0.75 + 0.45 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SRF16_PRISMA_DANCE_FOLD = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec2 gp = p * (4.0 + 2.0 * uScale);
  vec2 cid = floor(gp);
  vec2 f = fract(gp) - 0.5;
  float fold = 0.5 + 0.5 * sin(cid.x * 1.2 + cid.y * 0.8 + t * 2.1);
  float dTri = sdEquilateralTriangle(f * rot2D(floor(fold * 4.0) * 1.5708), 0.34);
  vec3 cRed = mix(vec3(1.0, 0.14, 0.18), proPalette(0.02), 0.28);
  vec3 cCyan = mix(vec3(0.10, 0.72, 1.0), proPalette(0.56), 0.30);
  float pick = hash21(cid);
  vec3 tc = (pick < 0.35) ? cRed : ((pick < 0.68) ? cCyan : vec3(0.09, 0.11, 0.18));
  vec3 col = tc * flatFill(dTri) * (0.45 + 0.55 * fold);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SRF16_TRIANGLE_MAGMA_FOLD = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec2 gp = p * vec2(3.6, 4.4);
  vec2 cid = floor(gp);
  vec2 f = fract(gp) - 0.5;
  float flip = mod(cid.x + cid.y, 2.0) < 0.5 ? 1.0 : -1.0;
  float dTri = sdEquilateralTriangle(vec2(f.x, f.y * flip), 0.40);
  float edge = 1.0 - smoothstep(0.0, 0.055, abs(dTri));
  float pulse = 0.5 + 0.5 * sin(cid.y * 0.9 - t * 2.4 + cid.x * 0.3);
  vec3 cLava = mix(vec3(1.0, 0.30, 0.06), proPalette(0.06), 0.25);
  vec3 col = vec3(0.16, 0.04, 0.03) * flatFill(dTri) + cLava * edge * (0.55 + 0.95 * pulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SRF16_WHITE_ORIGAMI_FLIP = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec2 gp = p * (3.2 + 1.8 * uScale);
  vec2 cid = floor(gp);
  vec2 f = fract(gp) - 0.5;
  float h = 0.5 + 0.5 * sin(cid.x * 1.1 + cid.y * 0.7 + t * 1.6);
  float dTri = sdEquilateralTriangle(f * rot2D(mod(cid.x, 2.0) * PI), 0.38 - 0.08 * h);
  float fill = flatFill(dTri);
  float bevel = 0.35 + 0.65 * (0.5 + f.y * 1.2) * h;
  vec3 cWhite = mix(vec3(0.86, 0.89, 0.93), proPalette(0.55), 0.14);
  vec3 col = cWhite * bevel * fill + vec3(1.0) * (1.0 - smoothstep(0.0, 0.04, abs(dTri))) * 0.35;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SRF16_KALEIDO_BLOCKS_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  float a = atan(p.y, p.x);
  float seg = PI / 4.0;
  float ma = abs(mod(a, seg) - seg * 0.5);
  vec2 kp = vec2(cos(ma), sin(ma)) * r * (4.0 + 2.0 * uScale);
  vec2 f = fract(kp + vec2(t * 0.35, 0.0)) - 0.5;
  float box = sdRoundedBox(f, vec2(0.38), 0.04);
  float shade = 0.35 + 0.65 * (0.5 + 0.5 * sin(r * 10.0 - t * 2.2));
  vec3 cGrn = mix(vec3(0.30, 0.92, 0.24), proPalette(0.32), 0.32);
  vec3 col = cGrn * shade * flatFill(box);
  col += vec3(0.95, 1.0, 0.92) * exp(-r * 4.2) * 0.58;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SRF16_SUPERVIBE_STAR_RAYS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float r = max(length(p), 0.001);
  float a = atan(p.y, p.x);
  float arms = 5.0 + floor(uComplexity * 2.0);
  float star = cos(a * arms + t * 0.8);
  vec3 cAcid = mix(vec3(0.32, 1.0, 0.24), proPalette(0.34), 0.25);
  float dEdge = abs(r - (0.34 + 0.09 * star));
  float rays = pow(max(0.5 + 0.5 * star, 0.0001), 3.0) * exp(-r * 1.15);
  vec3 col = cAcid * rays * 1.15 + renderNeonTube(dEdge, mix(0.008, 0.022, uThickness), cAcid);
  col += vec3(0.95, 1.0, 0.92) * exp(-r * 4.0) * (0.7 + 0.45 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SRF16_SUPERVIBE_STRAFE_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.50;
  vec2 gp = vec2(p.x * 2.4, p.y * 2.0);
  vec3 cAcid = mix(vec3(0.32, 1.0, 0.34), proPalette(0.35), 0.25);
  vec3 col = vec3(0.0);
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float a = fi * (TAU / 6.0) + t * 0.5;
    vec2 qp = p * rot2D(a) - vec2(0.0, 0.36 + 0.08 * sin(t + fi));
    float dBox = sdRoundedBox(qp, vec2(0.18, 0.08), 0.02);
    float fill = flatFill(dBox);
    col += cAcid * (fill * 0.65 + exp(-max(dBox, 0.0) * 14.0) * 0.55) * (0.75 + 0.4 * uBeatPulse);
  }
  col += vec3(0.95, 1.0, 0.95) * exp(-length(p) * 3.8) * 0.68;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SRF16_SUPERVIBE_WANDER = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  vec3 cAcid = mix(vec3(0.24, 1.0, 0.18), proPalette(0.33), 0.25);
  vec3 col = vec3(0.0);
  float w = mix(0.005, 0.015, uThickness);
  for (int i = 0; i < 5; i++) {
    float fi = float(i);
    float z = fract(fi / 5.0 + t * 0.24);
    float rad = 0.14 * exp(z * 2.45);
    vec2 qp = p * rot2D(z * 1.1 + sin(t * 0.35) * 0.25);
    float dBox = abs(sdSquare(qp, rad));
    float env = smoothstep(0.04, 0.20, z) * (1.0 - smoothstep(0.84, 1.0, z));
    col += renderNeonTube(dBox, w * (0.6 + 0.6 * z), cAcid) * env;
  }
  col += cAcid * exp(-length(p) * 3.6) * (0.65 + 0.45 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SRF16_CRIMSON_SHATTER_CORE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.50;
  float r = max(length(p), 0.001);
  float a = atan(p.y, p.x);
  vec3 cRed = mix(vec3(1.0, 0.12, 0.22), proPalette(0.98), 0.25);
  vec3 col = vec3(0.0);
  for (int i = 0; i < 7; i++) {
    float fi = float(i);
    float ang = fi * (TAU / 7.0) + t * 0.45;
    vec2 qp = p * rot2D(ang) - vec2(0.0, 0.34 + 0.06 * sin(t * 1.5 + fi));
    float dShard = sdBox2D(qp, vec2(0.14, 0.07));
    col += renderNeonTube(abs(dShard), mix(0.006, 0.016, uThickness), cRed) * 0.85;
    float ray = exp(-abs(qp.x) * 16.0) * smoothstep(0.0, 0.2, qp.y) * exp(-qp.y * 1.8);
    col += cRed * ray * 0.72;
  }
  col += vec3(1.0, 0.72, 0.78) * exp(-r * 3.8) * (0.7 + 0.45 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SRF16_NEON_PENTAGON_GATE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float r = max(length(p), 0.001);
  float a = atan(p.y, p.x);
  float sec = TAU / 5.0;
  float pent = cos(mod(a + t * 0.2, sec) - sec * 0.5) * r;
  vec3 cGrn = mix(vec3(0.20, 1.0, 0.24), proPalette(0.34), 0.25);
  float w = mix(0.006, 0.016, uThickness);
  vec3 col = renderNeonTube(abs(pent - 0.32), w, cGrn);
  float spokes = abs(sin((a + t * 0.2) * 2.5)) * r;
  col += renderNeonTube(spokes, w * 0.8, cGrn) * smoothstep(0.28, 0.38, r) * 0.82;
  col += cGrn * exp(-r * 4.2) * (0.65 + 0.45 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK SCR16 (1064..1079): SACRED GEOMETRY & GEOTILES STAINED HEX
// ============================================================================

const SHADER_SCR16_CROP_TRIANGLE_SPIRAL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  vec3 cA = mix(vec3(0.14, 0.88, 1.0), proPalette(0.52), 0.35);
  vec3 cB = mix(vec3(0.20, 1.0, 0.42), proPalette(0.35), 0.30);
  vec3 col = vec3(0.0);
  float w = mix(0.003, 0.0085, uThickness);
  col += renderNeonTube(abs(length(p) - 0.62), w, cA) * 0.85;
  for (int i = 0; i < 8; i++) {
    float fi = float(i);
    vec2 qp = p * rot2D(fi * 0.14 + t * 0.25);
    float dT = abs(sdEquilateralTriangle(qp, 0.56 - fi * 0.045));
    col += renderNeonTube(dT, w * 0.8, mix(cA, cB, fi / 7.0)) * 0.46;
  }
  col += mix(cA, cB, 0.5) * exp(-length(p) * 4.0) * 0.48;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SCR16_SOLAR_PENTAGRAM_ORB = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 cGold = mix(vec3(0.84, 1.0, 0.14), proPalette(0.24), 0.30);
  float r = length(p);
  float a = atan(p.y, p.x);
  vec3 col = renderNeonTube(abs(r - 0.58), mix(0.005, 0.014, uThickness), cGold) * 0.9;
  for (int i = 0; i < 5; i++) {
    float fi = float(i);
    vec2 qp = p * rot2D(fi * (TAU / 5.0) + t * 0.25);
    float dCir = abs(length(qp - vec2(0.0, 0.28)) - 0.28);
    col += renderNeonTube(dCir, mix(0.003, 0.009, uThickness), cGold) * 0.55;
  }
  float star = abs(sin(a * 2.5 - t * 0.3)) * 0.22;
  col += cGold * exp(-abs(r - 0.26 - star) * 24.0) * 0.65;
  col += cGold * exp(-r * 3.8) * 0.45;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SCR16_HEX_RIPPLE_SEAL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 cIce = mix(vec3(0.86, 0.92, 1.0), proPalette(0.58), 0.25);
  float w = mix(0.005, 0.015, uThickness);
  vec3 col = renderNeonTube(abs(sdHexagon(p * rot2D(t * 0.15), 0.62)), w, cIce) * 0.9;
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float ang = fi * (TAU / 6.0) + t * 0.15;
    vec2 c = vec2(cos(ang), sin(ang)) * 0.30;
    float dR = abs(sin(length(p - c) * 28.0 - t * 3.0)) * 0.03;
    float mask = 1.0 - smoothstep(0.14, 0.22, length(p - c));
    col += cIce * (1.0 - smoothstep(0.004, 0.018, dR)) * mask * 0.72;
  }
  col += cIce * (1.0 - smoothstep(0.04, 0.08, length(p))) * 0.9;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SCR16_ROSE_MANDALA_STAR = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec3 cGold = mix(vec3(1.0, 0.80, 0.16), proPalette(0.12), 0.28);
  vec3 cMag = mix(vec3(1.0, 0.14, 0.62), proPalette(0.88), 0.30);
  vec3 cCyan = mix(vec3(0.10, 0.88, 1.0), proPalette(0.54), 0.30);
  float w = mix(0.003, 0.009, uThickness);
  vec3 col = renderNeonTube(abs(r - 0.62), w, cGold);
  float petal1 = abs(r - (0.34 + 0.22 * cos(a * 8.0 + t * 0.4)));
  float petal2 = abs(r - (0.28 + 0.18 * sin(a * 12.0 - t * 0.5)));
  col += renderNeonTube(petal1, w, cMag) * 0.95;
  col += renderNeonTube(petal2, w, cCyan) * 0.88;
  col += mix(cGold, vec3(1.0), 0.4) * exp(-r * 4.5) * 0.72;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SCR16_ORBIT_EYE_MANDALA = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 cVio = mix(vec3(0.58, 0.28, 1.0), proPalette(0.72), 0.30);
  vec3 cCya = mix(vec3(0.24, 0.82, 1.0), proPalette(0.54), 0.30);
  float w = mix(0.004, 0.011, uThickness);
  vec3 col = renderNeonTube(abs(length(p) - 0.38), w, cVio);
  col += renderNeonTube(abs(sdEquilateralTriangle(p * rot2D(t * 0.2), 0.24)), w, cCya) * 0.88;
  for (int i = 0; i < 12; i++) {
    float fi = float(i);
    float ang = fi * (TAU / 12.0) - t * 0.25;
    float sz = 0.045 + 0.025 * sin(fi * 2.0 + t);
    float dDot = length(p - vec2(cos(ang), sin(ang)) * (0.56 + 0.06 * cos(fi * 3.0))) - sz;
    col += mix(cVio, cCya, 0.5 + 0.5 * sin(fi)) * (flatFill(dDot) * 0.7 + exp(-max(dDot, 0.0) * 18.0) * 0.45);
  }
  col += cVio * exp(-length(p) * 4.5) * 0.55;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SCR16_METATRON_HEX_STAR = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  vec2 qp = p * rot2D(t * 0.14);
  vec3 cA = mix(vec3(0.28, 0.46, 1.0), proPalette(0.62), 0.30);
  vec3 cB = mix(vec3(1.0, 0.32, 0.68), proPalette(0.90), 0.30);
  vec3 cG = mix(vec3(1.0, 0.82, 0.24), proPalette(0.14), 0.28);
  float w = mix(0.004, 0.011, uThickness);
  vec3 col = renderNeonTube(abs(sdEquilateralTriangle(qp, 0.44)), w, cG);
  col += renderNeonTube(abs(sdEquilateralTriangle(vec2(qp.x, -qp.y), 0.44)), w, cG);
  for (int i = 0; i < 6; i++) {
    float ang = float(i) * (TAU / 6.0);
    vec2 c = vec2(cos(ang), sin(ang)) * 0.46;
    col += renderNeonTube(abs(sdHexagon(qp - c, 0.14)), w * 0.9, mix(cA, cB, float(i) / 5.0)) * 0.88;
  }
  col += cG * exp(-length(p) * 4.2) * (0.75 + 0.4 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SCR16_FLOWER_OF_LIFE_NEON = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.38;
  vec2 qp = p * rot2D(t * 0.12);
  vec3 cPink = mix(vec3(1.0, 0.38, 0.92), proPalette(0.86), 0.30);
  float w = mix(0.0035, 0.01, uThickness);
  vec3 col = renderNeonTube(abs(length(qp) - 0.30), w, cPink);
  for (int i = 0; i < 6; i++) {
    float ang = float(i) * (TAU / 6.0);
    col += renderNeonTube(abs(length(qp - vec2(cos(ang), sin(ang)) * 0.30) - 0.30), w, mix(cPink, proPalette(0.58), 0.35)) * 0.72;
  }
  col += renderNeonTube(abs(length(qp) - 0.60), w * 1.1, cPink) * 0.95;
  col += cPink * exp(-length(p) * 3.8) * 0.45;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SCR16_TRINITY_PRISM_SEAL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec2 qp = p * rot2D(t * 0.16);
  vec3 cMag = mix(vec3(0.95, 0.24, 0.92), proPalette(0.85), 0.30);
  vec3 cIce = mix(vec3(0.24, 0.78, 1.0), proPalette(0.54), 0.30);
  float w = mix(0.005, 0.013, uThickness);
  float dT1 = sdEquilateralTriangle(qp, 0.50);
  float dT2 = sdEquilateralTriangle(vec2(qp.x, -qp.y), 0.50);
  vec3 col = renderNeonTube(abs(dT1), w, cIce) + renderNeonTube(abs(dT2), w, cMag);
  col += renderNeonTube(abs(length(qp) - 0.58), w * 0.85, mix(cIce, cMag, 0.5)) * 0.75;
  col += mix(cIce, vec3(1.0), 0.5) * exp(-abs(sdRoundedBox(qp, vec2(0.14), 0.02)) * 18.0) * 0.78;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SCR16_GOLDEN_LOTUS_BLOOM = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec3 cGold = mix(vec3(1.0, 0.76, 0.22), proPalette(0.10), 0.28);
  vec3 cRed = mix(vec3(1.0, 0.24, 0.12), proPalette(0.02), 0.25);
  float lotus = 0.26 + 0.24 * abs(cos(a * 3.0 + t * 0.25));
  float outer = 0.36 + 0.20 * abs(sin(a * 6.0 - t * 0.20));
  vec3 col = renderNeonTube(abs(r - lotus), mix(0.005, 0.014, uThickness), cGold);
  col += renderNeonTube(abs(r - outer), mix(0.004, 0.012, uThickness), cRed) * 0.85;
  col += cGold * exp(-r * 3.2) * (0.65 + 0.4 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SCR16_CYBER_YANTRA_RINGS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec2 pm = vec2(abs(p.x), abs(p.y));
  vec3 cCyan = mix(vec3(0.18, 0.88, 1.0), proPalette(0.54), 0.28);
  vec3 cRed = mix(vec3(1.0, 0.18, 0.32), proPalette(0.96), 0.28);
  float w = mix(0.005, 0.014, uThickness);
  vec3 col = renderNeonTube(abs(length(p) - 0.30 - 0.04 * sin(t * 2.0)), w, cCyan);
  col += renderNeonTube(abs(length(p) - 0.44), w * 0.9, cCyan) * 0.72;
  col += renderNeonTube(abs(length(pm - vec2(0.76, 0.0)) - 0.22), w, cCyan) * 0.82;
  col += renderNeonTube(abs(sdSquare(p, 0.56)), w * 0.8, cRed) * 0.72;
  col += cRed * exp(-length(p) * 3.6) * 0.32;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SCR16_MERKABA_CRYSTAL_3D = `${COMMON_GLSL_HEADER}
float scr16MerkabaMap(vec3 pos, float t) {
  vec3 q = pos;
  q.xz *= rot2D(t * 0.52);
  q.yz *= rot2D(t * 0.34);
  float o1 = sdCrystalOcta3D(q, 0.72);
  vec3 q2 = q;
  q2.xy *= rot2D(0.7854);
  q2.yz *= rot2D(0.6155);
  float o2 = sdCrystalOcta3D(q2, 0.66);
  return min(o1, o2);
}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 ro = vec3(0.0, 0.0, -3.1);
  vec3 rd = normalize(vec3(p, 1.65));
  float d = 0.0;
  float hit = 0.0;
  vec3 pos = ro;
  for (int i = 0; i < 40; i++) {
    pos = ro + rd * d;
    float s = scr16MerkabaMap(pos, t);
    if (s < 0.004) { hit = 1.0; break; }
    d += s * 0.80;
    if (d > 6.5) break;
  }
  vec3 col = vec3(0.0);
  vec3 cGold = mix(vec3(1.0, 0.86, 0.20), proPalette(0.14), 0.28);
  vec3 cRim = mix(vec3(0.95, 0.38, 1.0), proPalette(0.86), 0.35);
  if (hit > 0.5) {
    vec2 e = vec2(0.004, 0.0);
    float d0 = scr16MerkabaMap(pos, t);
    vec3 n = normalize(vec3(
      scr16MerkabaMap(pos + e.xyy, t) - d0,
      scr16MerkabaMap(pos + e.yxy, t) - d0,
      scr16MerkabaMap(pos + e.yyx, t) - d0
    ));
    vec3 l1 = normalize(vec3(0.6, 0.8, -0.5));
    vec3 l2 = normalize(vec3(-0.7, -0.3, -0.4));
    float diff1 = max(dot(n, l1), 0.0);
    float diff2 = max(dot(n, l2), 0.0);
    float fres = pow(max(1.0 - max(dot(n, -rd), 0.0), 0.0001), 2.8);
    float spec = pow(max(dot(reflect(-l1, n), -rd), 0.0001), 28.0);
    col = cGold * (0.18 + 0.85 * diff1) + cRim * diff2 * 0.45 + mix(cGold, vec3(1.0), 0.55) * (fres * 0.95 + spec * 1.45);
  } else {
    // True honeycomb hex lattice strictly behind the crystal
    vec2 hs = vec2(1.0, 1.732);
    vec2 sc = p * 3.8;
    vec2 hA = mod(sc, hs) - hs * 0.5;
    vec2 hB = mod(sc - hs * 0.5, hs) - hs * 0.5;
    vec2 gv = (dot(hA, hA) < dot(hB, hB)) ? hA : hB;
    float dh = abs(sdHexagon(gv, 0.44));
    col += proPalette(0.88) * (1.0 - smoothstep(0.0, 0.055, dh)) * 0.46;
  }
  col += cGold * exp(-length(p) * 3.2) * (0.35 + 0.28 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SCR16_CRIMSON_HEX_CATHEDRAL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  float r = length(p);
  float a = atan(p.y, p.x);
  float ma = abs(mod(a + t * 0.08, TAU / 6.0) - PI / 6.0);
  vec2 kp = vec2(cos(ma), sin(ma)) * r;
  vec3 cRed = mix(vec3(1.0, 0.14, 0.36), proPalette(0.95), 0.28);
  vec3 cVio = mix(vec3(0.58, 0.14, 0.92), proPalette(0.76), 0.30);
  float w = mix(0.004, 0.012, uThickness);
  vec3 col = renderNeonTube(abs(sdHexagon(kp, 0.32)), w, cRed);
  col += renderNeonTube(abs(sdHexagon(kp, 0.58)), w, cVio) * 0.85;
  col += renderNeonTube(abs(kp.y), w * 0.7, cRed) * smoothstep(0.1, 0.7, r) * 0.65;
  col += cRed * exp(-r * 3.8) * 0.55;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SCR16_TRIPLE_PORTAL_SEAL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 cCyan = mix(vec3(0.22, 0.94, 1.0), proPalette(0.52), 0.28);
  vec3 cMag = mix(vec3(1.0, 0.16, 0.62), proPalette(0.88), 0.30);
  float w = mix(0.005, 0.014, uThickness);
  vec3 col = vec3(0.0);
  for (int i = -1; i <= 1; i++) {
    vec2 c = p - vec2(float(i) * 0.54, 0.0);
    float r = length(c);
    col += renderNeonTube(abs(r - 0.18), w, cCyan);
    col += renderNeonTube(abs(r - 0.28), w * 0.85, (i == 0) ? cMag : cCyan) * 0.78;
    col += cCyan * exp(-r * 5.0) * 0.48;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SCR16_GOLDEN_SUN_ASTROLABE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec3 cGold = mix(vec3(1.0, 0.82, 0.16), proPalette(0.14), 0.25);
  vec3 cCyan = mix(vec3(0.22, 0.72, 1.0), proPalette(0.56), 0.28);
  float w = mix(0.004, 0.011, uThickness);
  vec3 col = renderNeonTube(abs(r - 0.52), w, cGold);
  col += renderNeonTube(abs(r - 0.34), w * 0.85, cCyan) * 0.85;
  col += renderNeonTube(abs(sdSquare(p * rot2D(t * 0.18), 0.36)), w * 0.75, cGold) * 0.78;
  col += renderNeonTube(abs(sdDiamond(p * rot2D(-t * 0.18), 0.48)), w * 0.75, cGold) * 0.78;
  float ticks = pow(max(0.5 + 0.5 * sin(a * 24.0 + t * 0.5), 0.0001), 10.0) * exp(-abs(r - 0.52) * 18.0);
  col += cGold * ticks * 0.9;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SCR16_VIOLET_KALEIDO_CUBE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec2 qp = p * rot2D(t * 0.14);
  float r = length(qp);
  float a = atan(qp.y, qp.x);
  vec3 cVio = mix(vec3(0.64, 0.28, 1.0), proPalette(0.74), 0.30);
  vec3 cCyan = mix(vec3(0.18, 0.92, 1.0), proPalette(0.52), 0.28);
  float w = mix(0.004, 0.011, uThickness);
  vec3 col = renderNeonTube(abs(sdHexagon(qp, 0.54)), w, cVio);
  col += renderNeonTube(abs(sdEquilateralTriangle(qp, 0.46)), w, cCyan) * 0.85;
  col += renderNeonTube(abs(sdEquilateralTriangle(vec2(qp.x, -qp.y), 0.46)), w, cCyan) * 0.85;
  float petal = abs(r - (0.24 + 0.14 * cos(a * 6.0 - t * 0.4)));
  col += renderNeonTube(petal, w * 0.8, mix(cVio, cCyan, 0.5)) * 0.88;
  col += mix(cVio, cCyan, 0.5) * exp(-r * 3.8) * 0.55;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SCR16_GEOTILES_STAINED_HEX = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  vec2 s = vec2(1.0, 1.732);
  vec2 sc = p * (3.2 + 2.0 * uScale);
  vec2 hA = mod(sc, s) - s * 0.5;
  vec2 hB = mod(sc - s * 0.5, s) - s * 0.5;
  vec2 gv = (dot(hA, hA) < dot(hB, hB)) ? hA : hB;
  vec2 cid = sc - gv;
  float h = hash21(floor(cid * 2.0 + 0.5));
  float dh = sdHexagon(gv, 0.44);
  float rings = abs(sin(length(gv) * 26.0 - t * 2.0)) * 0.04;
  vec3 tc = proPalette(fract(h + t * 0.06));
  float pat = (1.0 - smoothstep(0.008, 0.026, rings)) * flatFill(dh);
  vec3 col = tc * (pat * 0.92 + (1.0 - smoothstep(0.0, 0.05, abs(dh))) * 0.82);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

export const EXTRA_SHADERS_SRF_SCR = [
  // SRF16 (1048..1063)
  SHADER_SRF16_BACKSTAGE_GRID_3D,
  SHADER_SRF16_HEX_WAVE_RELIEF,
  SHADER_SRF16_CUBE_TRANSFORM_FLIP,
  SHADER_SRF16_CUBE_WAVE_STAGE,
  SHADER_SRF16_CUBIC_SPIRAL_WALL,
  SHADER_SRF16_PARALLEL_CITY_3D,
  SHADER_SRF16_PARALLEL_RINGS_3D,
  SHADER_SRF16_PRISMA_DANCE_FOLD,
  SHADER_SRF16_TRIANGLE_MAGMA_FOLD,
  SHADER_SRF16_WHITE_ORIGAMI_FLIP,
  SHADER_SRF16_KALEIDO_BLOCKS_3D,
  SHADER_SRF16_SUPERVIBE_STAR_RAYS,
  SHADER_SRF16_SUPERVIBE_STRAFE_3D,
  SHADER_SRF16_SUPERVIBE_WANDER,
  SHADER_SRF16_CRIMSON_SHATTER_CORE,
  SHADER_SRF16_NEON_PENTAGON_GATE,
  // SCR16 (1064..1079)
  SHADER_SCR16_CROP_TRIANGLE_SPIRAL,
  SHADER_SCR16_SOLAR_PENTAGRAM_ORB,
  SHADER_SCR16_HEX_RIPPLE_SEAL,
  SHADER_SCR16_ROSE_MANDALA_STAR,
  SHADER_SCR16_ORBIT_EYE_MANDALA,
  SHADER_SCR16_METATRON_HEX_STAR,
  SHADER_SCR16_FLOWER_OF_LIFE_NEON,
  SHADER_SCR16_TRINITY_PRISM_SEAL,
  SHADER_SCR16_GOLDEN_LOTUS_BLOOM,
  SHADER_SCR16_CYBER_YANTRA_RINGS,
  SHADER_SCR16_MERKABA_CRYSTAL_3D,
  SHADER_SCR16_CRIMSON_HEX_CATHEDRAL,
  SHADER_SCR16_TRIPLE_PORTAL_SEAL,
  SHADER_SCR16_GOLDEN_SUN_ASTROLABE,
  SHADER_SCR16_VIOLET_KALEIDO_CUBE,
  SHADER_SCR16_GEOTILES_STAINED_HEX
];
