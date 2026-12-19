/**
 * AETHER-VJ: Extra Shaders Pack 24 — Mega-Banks INT16 & RAD16 (Indices 856..887)
 *   - BANK INT16 (856..871) [INT16]: Interdimensional & Astro Panels — Templos Sagrados & Bokeh (16)
 *   - BANK RAD16 (872..887) [RAD16]: Radiant, Light Rays & Primary Banding — Seda Líquida & Haces (16)
 */

import { COMMON_GLSL_HEADER } from './common.glsl.js';

// ============================================================================
// BANK INT16 (856..871): INTERDIMENSIONAL — TEMPLOS SAGRADOS 3D & BOKEH
// ============================================================================

const INT16_TEMPLE_HELPER = `
vec2 int16_kaleido(vec2 p, float folds, float rotT) {
  float r = length(p);
  float a = atan(p.y, p.x) + rotT;
  float slice = TAU / folds;
  a = abs(mod(a, slice) - slice * 0.5);
  return vec2(cos(a), sin(a)) * r;
}
`;

const SHADER_INT16_EMERALD_TEMPLE = `${COMMON_GLSL_HEADER}
${INT16_TEMPLE_HELPER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.36;
  vec2 kp = int16_kaleido(p, 8.0, t * 0.14);
  vec3 cEm = mix(vec3(0.12, 0.92, 0.58), proPalette(0.42), 0.32);
  vec3 cGold = mix(vec3(0.98, 0.78, 0.22), proPalette(0.14), 0.30);
  vec3 col = vec3(0.015, 0.02, 0.02);
  float w = mix(0.004, 0.012, uThickness);

  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    vec2 qp = (kp - vec2(0.18 + fi * 0.11, 0.04)) * rot2D(0.4 + t * 0.22 * (mod(fi, 2.0) < 0.5 ? 1.0 : -1.0));
    float dArch = sdRoundedBox(qp, vec2(0.09, 0.16), 0.04);
    vec2 grad = vec2(dFdx(dArch), dFdy(dArch));
    vec3 tc = mix(cEm, cGold, mod(fi, 2.0));
    col = mix(col, shadeBevelShape(dArch, grad, 0.03, vec3(0.03, 0.08, 0.06), tc, 0.85), flatFill(dArch));
    col += renderNeonTube(abs(dArch), w, tc) * 0.78;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_INT16_CRIMSON_SANCTUM = `${COMMON_GLSL_HEADER}
${INT16_TEMPLE_HELPER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.38;
  vec2 kp = int16_kaleido(p, 10.0, -t * 0.12);
  vec3 cCrim = mix(vec3(0.96, 0.14, 0.24), proPalette(0.06), 0.30);
  vec3 cGold = proPalette(0.14);
  vec3 col = vec3(0.02, 0.01, 0.015);

  for (int i = 0; i < 5; i++) {
    float fi = float(i);
    float dPet = sdEquilateralTriangle(kp - vec2(0.22 + fi * 0.12, 0.0), 0.12 + 0.02 * sin(t + fi));
    vec2 grad = vec2(dFdx(dPet), dFdy(dPet));
    vec3 pc = mix(cCrim, cGold, fi * 0.22);
    col = mix(col, shadeBevelShape(dPet, grad, 0.028, vec3(0.10, 0.02, 0.03), pc, 0.85), flatFill(dPet));
    col += renderNeonTube(abs(dPet), 0.005, pc) * 0.85;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_INT16_GOLDEN_LOTUS_3D = `${COMMON_GLSL_HEADER}
${INT16_TEMPLE_HELPER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.36;
  vec2 kp = int16_kaleido(p, 12.0, t * 0.10);
  vec3 cGold = mix(vec3(0.98, 0.76, 0.20), proPalette(0.14), 0.28);
  vec3 col = cGold * exp(-length(p) * 5.0) * 0.55;

  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float dLeaf = abs(sdDiamond(kp - vec2(0.16 + fi * 0.11, 0.0), 0.12));
    col += renderNeonTube(dLeaf, mix(0.004, 0.012, uThickness), mix(cGold, proPalette(0.54), fi * 0.14)) * 0.82;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_INT16_COBALT_KALEIDO = `${COMMON_GLSL_HEADER}
${INT16_TEMPLE_HELPER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  vec2 kp = int16_kaleido(p, 6.0, t * 0.16);
  float pat = sin(kp.x * 16.0 - t * 1.4) * cos(kp.y * 16.0 + t * 1.1);
  vec3 cBlue = mix(vec3(0.16, 0.62, 1.0), proPalette(0.54), 0.30);
  vec3 cGold = proPalette(0.14);
  vec3 col = mix(cBlue, cGold, smoothstep(-0.3, 0.7, pat)) * exp(-abs(pat) * 3.5) * 1.15;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_INT16_OBSIDIAN_SHRINE = `${COMMON_GLSL_HEADER}
${INT16_TEMPLE_HELPER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.38;
  vec2 kp = int16_kaleido(p, 8.0, t * 0.12);
  vec3 col = vec3(0.02, 0.022, 0.03);
  vec3 cAcc = proPalette(0.45);

  for (int i = 0; i < 5; i++) {
    float fi = float(i);
    vec2 qp = kp - vec2(0.14 + fi * 0.13, 0.0);
    float dBox = sdHexagon(qp, 0.10 + 0.02 * sin(t * 1.2 + fi));
    vec2 grad = vec2(dFdx(dBox), dFdy(dBox));
    col = mix(col, shadeBevelShape(dBox, grad, 0.03, vec3(0.045, 0.05, 0.068), cAcc, 0.85), flatFill(dBox));
    col += renderNeonTube(abs(dBox), 0.0045, cAcc) * 0.82;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_INT16_SACRED_STAR_VAULT = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  vec3 col = vec3(0.0);
  float w = mix(0.004, 0.012, uThickness);

  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float z = fract(fi / 6.0 + t * 0.18);
    float rad = 0.10 * exp(z * 2.55);
    vec2 qp = p * rot2D(t * 0.25 + fi * 0.52);
    float dT1 = abs(sdEquilateralTriangle(qp, rad));
    float dT2 = abs(sdEquilateralTriangle(qp * rot2D(PI), rad));
    float env = smoothstep(0.04, 0.22, z) * (1.0 - smoothstep(0.84, 1.0, z));
    col += renderNeonTube(min(dT1, dT2), w, proPalette(fract(z * 0.65 + 0.12))) * env * 0.85;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_INT16_PRISM_CATHEDRAL = `${COMMON_GLSL_HEADER}
${INT16_TEMPLE_HELPER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  vec2 kp = int16_kaleido(p, 12.0, t * 0.10);
  float dArch = abs(kp.y - 0.18 * sin(kp.x * 8.0 - t * 1.4));
  float ribs = abs(fract(kp.x * 7.0 - t * 0.8) - 0.5);
  vec3 col = proPalette(fract(kp.x * 0.6 + 0.2)) * exp(-dArch * 14.0) * 0.95;
  col += proPalette(0.65) * exp(-ribs * 18.0) * exp(-kp.y * 2.2) * 0.55;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_INT16_BRONZE_ASTROLABE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.38;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec3 cBronze = mix(vec3(0.88, 0.58, 0.22), proPalette(0.14), 0.30);
  vec3 col = vec3(0.0);
  float w = mix(0.004, 0.012, uThickness);

  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float ringR = 0.20 + fi * 0.11;
    float spin = t * 0.28 * (mod(fi, 2.0) < 0.5 ? 1.0 : -1.0);
    float ticks = step(0.4, fract((a + spin) / TAU * (12.0 + fi * 6.0)));
    col += renderNeonTube(abs(r - ringR), w, cBronze) * (0.45 + 0.55 * ticks);
  }
  col += renderNeonTube(abs(sdDiamond(p * rot2D(t * 0.2), 0.42)), w * 0.8, proPalette(0.54)) * 0.72;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_INT16_BOKEH_RIBBON_GOLD = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 cGold = mix(vec3(1.0, 0.78, 0.24), proPalette(0.14), 0.30);
  vec3 col = vec3(0.0);
  const int ORBS = 20;

  for (int i = 0; i < ORBS; i++) {
    float fi = float(i);
    float prog = fi / float(ORBS);
    float x = (prog - 0.5) * 2.1;
    float y = 0.34 * sin(prog * 5.0 - t * 1.4) + 0.12 * cos(prog * 9.0 + t);
    float rad = 0.03 + 0.03 * (0.5 + 0.5 * sin(fi * 1.3 + t));
    float d = length(p - vec2(x, y));
    col += cGold * (smoothstep(rad, rad * 0.2, d) * 0.55 + exp(-d * 18.0) * 0.45);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_INT16_BOKEH_RIBBON_VIOLET = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 cVio = mix(vec3(0.76, 0.34, 1.0), proPalette(0.78), 0.35);
  vec3 col = vec3(0.0);
  const int ORBS = 20;

  for (int i = 0; i < ORBS; i++) {
    float fi = float(i);
    float prog = fi / float(ORBS);
    float a = prog * TAU + t * 0.65;
    vec2 pos = vec2(cos(a) * 0.68, sin(a * 2.0) * 0.32);
    float d = length(p - pos);
    float rad = 0.032 + 0.025 * sin(a * 3.0 + t);
    col += mix(cVio, proPalette(0.52), prog) * (smoothstep(rad, rad * 0.25, d) * 0.52 + exp(-d * 18.0) * 0.45);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_INT16_CONNECTED_HELIX = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 col = vec3(0.0);
  const int NODES = 16;

  for (int i = 0; i < NODES; i++) {
    float fi = float(i);
    float x = (fi / float(NODES - 1) - 0.5) * 1.9;
    float y1 = 0.28 * sin(x * 3.2 - t * 1.5);
    float y2 = -y1;
    vec3 nc1 = proPalette(0.14);
    vec3 nc2 = proPalette(0.76);
    col += nc1 * exp(-length(p - vec2(x, y1)) * 20.0) * 0.85;
    col += nc2 * exp(-length(p - vec2(x, y2)) * 20.0) * 0.85;
    col += mix(nc1, nc2, 0.5) * exp(-sdSegment(p, vec2(x, y1), vec2(x, y2)) * 45.0) * 0.42;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_INT16_FALLING_SUN_WAVE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 cSun = mix(vec3(1.0, 0.68, 0.14), proPalette(0.14), 0.30);
  vec3 col = vec3(0.0);

  for (int i = 0; i < 8; i++) {
    float fi = float(i);
    float z = fi / 8.0;
    float yWave = -0.25 + z * 0.42 + 0.16 * sin(p.x * 3.2 - t * 1.4 + fi * 0.45);
    float dLine = abs(p.y - yWave);
    float dots = exp(-abs(fract(p.x * 10.0 - t * 1.2) - 0.5) * 14.0);
    col += cSun * exp(-dLine * 28.0) * (0.45 + 0.75 * dots) * (0.5 + 0.5 * z);
  }
  col += cSun * exp(-length(p - vec2(0.0, 0.32)) * 4.5) * 0.55;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_INT16_CENTER_SPIRAL_STARS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 col = vec3(0.0);
  const int STARS = 20;

  for (int i = 0; i < STARS; i++) {
    float fi = float(i);
    float prog = fract(fi / float(STARS) + t * 0.18);
    float a = prog * TAU * 2.5 + t * 0.4;
    vec2 pos = vec2(cos(a), sin(a)) * prog * 0.85;
    float env = smoothstep(0.04, 0.22, prog) * (1.0 - smoothstep(0.84, 1.0, prog));
    vec3 sc = proPalette(fract(prog * 0.75 + 0.15));
    col += sc * exp(-length(p - pos) * 24.0) * env * 1.05;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_INT16_DIGIDRIFT_PANELS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float cols = 5.0 + floor(uScale * 4.0);
  vec2 q = p * cols + vec2(t * 0.65, -t * 0.35);
  vec2 cid = floor(q);
  vec2 f = fract(q) - 0.5;
  float lit = step(0.45, hash21(cid)) * (0.5 + 0.5 * sin(t * 2.2 + hash21(cid) * TAU));
  float dPanel = sdRoundedBox(f, vec2(0.40, 0.32), 0.03);
  vec3 pc = proPalette(fract(hash21(cid) * 0.65 + 0.1));
  vec3 col = pc * (0.14 + 0.78 * lit) * flatFill(dPanel) + renderNeonTube(abs(dPanel), 0.015, pc) * lit * 0.75;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_INT16_ASTRO_GRID_HORIZON = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float py = max(abs(p.y) + 0.08, 0.06);
  float z = 0.85 / py;
  vec2 guv = vec2(p.x * z, z + t * 2.0) * 2.2;
  vec2 gf = abs(fract(guv) - 0.5);
  float grid = min(gf.x, gf.y);
  float orb = exp(-length(gf) * 10.0);
  float fog = exp(-z * 0.12) * smoothstep(0.06, 0.25, py);
  vec3 cAstro = proPalette(0.54);
  vec3 col = (cAstro * exp(-grid * 16.0) * 0.6 + proPalette(0.14) * orb) * fog;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_INT16_CELESTIAL_PORTAL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec3 cRing = proPalette(0.52);
  vec3 cGold = proPalette(0.14);
  vec3 col = cGold * exp(-r * 5.0) * 0.65;
  float w = mix(0.005, 0.014, uThickness);

  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    float ringR = 0.26 + fi * 0.14;
    float arcs = smoothstep(0.0, 0.25, sin(a * (3.0 + fi) + t * 0.4 * (mod(fi, 2.0) < 0.5 ? 1.0 : -1.0)));
    col += renderNeonTube(abs(r - ringR), w, mix(cRing, cGold, mod(fi, 2.0))) * arcs * 0.90;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK RAD16 (872..887): RADIANT, LIGHT RAYS & PRIMARY BANDING
// ============================================================================

const SHADER_RAD16_SAMILOT_SILK = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  vec2 c = p - vec2(-0.28, 0.10);
  float eps = 0.018;
  // Pliegues 3D de seda fundida con normales analíticas por diferencias finitas
  float aC = atan(c.y, c.x), rC = length(c);
  float hC = sin(aC * 4.0 + rC * 3.2 - t * 1.1) + 0.55 * cos(aC * 9.0 - rC * 1.5 - t * 0.8);
  vec2 cX = c + vec2(eps, 0.0);
  vec2 cY = c + vec2(0.0, eps);
  float hX = sin(atan(cX.y, cX.x) * 4.0 + length(cX) * 3.2 - t * 1.1) + 0.55 * cos(atan(cX.y, cX.x) * 9.0 - length(cX) * 1.5 - t * 0.8);
  float hY = sin(atan(cY.y, cY.x) * 4.0 + length(cY) * 3.2 - t * 1.1) + 0.55 * cos(atan(cY.y, cY.x) * 9.0 - length(cY) * 1.5 - t * 0.8);
  vec3 n = normalize(vec3((hC - hX) * 12.0, (hC - hY) * 12.0, 1.0));
  vec3 lDir = normalize(vec3(0.45, 0.62, 0.68));
  float diff = 0.24 + 0.76 * max(dot(n, lDir), 0.0);
  float spec = pow(max(dot(n, normalize(lDir + vec3(0.0, 0.0, 1.0))), 0.0001), 22.0) * 0.92;
  float fres = pow(max(1.0 - max(n.z, 0.0), 0.0001), 2.3);

  vec3 cHot = mix(vec3(1.0, 0.28, 0.08), proPalette(0.08), 0.30);
  vec3 cCool = mix(vec3(0.14, 0.86, 1.0), proPalette(0.54), 0.30);
  float blend = smoothstep(-0.65, 0.65, p.x + 0.28 * hC);
  vec3 base = mix(cHot, cCool, blend);
  vec3 rimCol = mix(cCool, cHot, blend);
  vec3 col = base * diff * (0.42 + 0.58 * smoothstep(-1.3, 1.3, hC)) + rimCol * fres * 0.62 + vec3(0.98) * spec * (0.88 + 0.28 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_RAD16_PURTIP_CRIMSON_SILK = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  float curve = length(p - vec2(0.85, 0.0));
  float bands = sin(curve * (8.0 + 6.0 * uScale) - t * 1.4);
  vec3 cCrim = mix(vec3(0.92, 0.14, 0.26), proPalette(0.06), 0.30);
  vec3 col = cCrim * pow(max(0.5 + 0.5 * bands, 0.0001), 2.2) * smoothstep(-0.9, 0.7, p.x);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_RAD16_PURPLERAT_FOLDS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float r = length(p - vec2(-0.5, -0.4));
  float f = sin(r * 7.0 - t * 1.3 + proFbm(p * 2.0) * 3.0);
  vec3 col = mix(proPalette(0.38), proPalette(0.84), 0.5 + 0.5 * sin(f * PI)) * (0.48 + 0.52 * (0.5 + 0.5 * f));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_RAD16_RADIAL_PHOTONS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float sc = 1.45 + 0.75 * uScale;
  vec2 q = p * rot2D(t * 0.12) * sc;
  // Plasma seda líquida 3D con domain-warping de doble pasada y normales por diferencias finitas
  vec2 warp = vec2(proFbm(q + vec2(t * 0.18, -t * 0.12)), proFbm(q + vec2(-t * 0.14, t * 0.16) + 5.2));
  float hC = proFbm(q + warp * 1.45 + vec2(0.0, -t * 0.15));
  float eps = 0.025;
  float hX = proFbm(q + vec2(eps, 0.0) + warp * 1.45 + vec2(0.0, -t * 0.15));
  float hY = proFbm(q + vec2(0.0, eps) + warp * 1.45 + vec2(0.0, -t * 0.15));
  vec3 n = normalize(vec3((hC - hX) * 14.0, (hC - hY) * 14.0, 1.0));
  vec3 lightDir = normalize(vec3(0.45, 0.60, 0.72));
  vec3 halfVec = normalize(lightDir + vec3(0.0, 0.0, 1.0));
  float diff = 0.30 + 0.70 * max(dot(n, lightDir), 0.0);
  float spec = pow(max(dot(n, halfVec), 0.0001), 22.0) * 0.85;
  float fres = pow(max(1.0 - max(n.z, 0.0), 0.0001), 2.5);

  float band = 0.5 + 0.5 * sin(hC * 8.5 + p.x * 1.6 - p.y * 1.2 - t * 1.1);
  vec3 cBase = mix(proPalette(0.84), proPalette(0.16), smoothstep(0.12, 0.88, band));
  vec3 cRim = proPalette(fract(0.52 + hC * 0.45));
  float valley = smoothstep(0.20, 0.78, hC);
  vec3 col = cBase * diff * (0.28 + 0.78 * valley) + cRim * fres * 0.55 + mix(cRim, vec3(0.98), 0.45) * spec * (0.85 + 0.35 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_RAD16_SPILLED_PALETTE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float diag = (p.x * 0.72 + p.y * 0.68) * (4.0 + 3.0 * uScale) - t * 0.9 + 0.35 * sin(p.x * 2.0 - p.y * 2.0);
  float waves = 0.5 + 0.5 * sin(diag * PI);
  vec3 col = proPalette(fract(diag * 0.18 + t * 0.04)) * (0.62 + 0.38 * waves);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_RAD16_ABYSS_SHINE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec2 src = vec2(0.0, -0.58);
  vec2 q = p - src;
  float a = atan(q.y, q.x);
  float r = length(q);
  float rays = pow(max(0.5 + 0.5 * sin(a * 14.0 + t * 0.8), 0.0001), 2.5);
  float falloff = exp(-r * 1.35) * smoothstep(-0.78, -0.35, p.y);
  vec3 cAbyss = mix(vec3(0.14, 0.56, 1.0), proPalette(0.54), 0.32);
  vec3 col = cAbyss * (rays * 0.95 + exp(-r * 2.8) * 0.65) * falloff;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_RAD16_AQUA_HORIZON = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float a = atan(p.y + 0.45, p.x);
  float rays = 0.5 + 0.5 * sin(a * 18.0 - t * 1.1) * cos(a * 7.0 + t * 0.6);
  float glow = exp(-abs(p.y + 0.35) * 2.6);
  vec3 cAqua = mix(vec3(0.08, 0.68, 1.0), proPalette(0.52), 0.30);
  vec3 col = cAqua * glow * (0.45 + 0.65 * rays) * (0.9 + 0.25 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_RAD16_CENTER_PT_BURST = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float r = length(p);
  float a = atan(p.y, p.x);
  float needle = pow(max(0.5 + 0.5 * sin(a * 28.0 + t * 1.2) * cos(a * 13.0 - t * 0.9), 0.0001), 3.0);
  vec3 cIce = mix(vec3(0.45, 0.88, 1.0), proPalette(0.54), 0.30);
  vec3 col = cIce * needle * exp(-r * 1.55) * 1.25 + vec3(0.95) * exp(-r * 7.5) * 0.95;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_RAD16_DEEP_EMISSION_RADAR = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float r = length(p);
  float a = atan(p.y, p.x);
  float beams = 0.5 + 0.5 * sin(a * 10.0 + t * 0.7);
  float ring = exp(-abs(r - 0.38) * 18.0) * smoothstep(-0.3, 0.4, sin(a * 2.0 - t));
  vec3 cDeep = mix(vec3(0.16, 0.74, 0.98), proPalette(0.54), 0.32);
  vec3 col = cDeep * (beams * exp(-r * 2.0) * 0.75 + ring * 0.95 + exp(-r * 6.0) * 0.85);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_RAD16_FLAME_CURTAIN = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float curtain = sin(p.x * 12.0 + snoise2D(vec2(p.x * 3.0, t * 0.6)) * 2.5);
  float rise = (1.0 - smoothstep(-0.75, 0.85, p.y));
  vec3 cFire = mix(vec3(1.0, 0.36, 0.04), proPalette(0.10), 0.30);
  vec3 col = cFire * pow(max(0.5 + 0.5 * curtain, 0.0001), 1.6) * rise * 1.15;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_RAD16_BOKEH_AND_RAYS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float r = length(p);
  float a = atan(p.y, p.x);
  float godRay = 0.5 + 0.5 * sin(a * 12.0 - t * 0.8);
  vec3 col = proPalette(0.14) * godRay * exp(-r * 1.6) * 0.65;
  for (int i = 0; i < 12; i++) {
    float fi = float(i);
    vec2 pos = vec2(cos(fi * 1.7 + t * 0.35), sin(fi * 2.3 - t * 0.28)) * (0.28 + 0.48 * hash11(fi));
    float d = length(p - pos);
    col += proPalette(fract(fi * 0.14 + 0.15)) * (1.0 - smoothstep(0.02, 0.08, d)) * 0.45;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_RAD16_GOLDEN_LIGHT_FALL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  vec2 q = p - vec2(0.0, 0.78);
  float a = atan(q.y, q.x);
  float rays = pow(max(0.5 + 0.5 * sin(a * 16.0 + t * 0.5), 0.0001), 2.0);
  vec3 cGold = mix(vec3(1.0, 0.78, 0.28), proPalette(0.14), 0.28);
  vec3 col = cGold * rays * exp(-length(q) * 1.25) * 1.15;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_RAD16_MONARCH_BEAMS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 col = vec3(0.0);
  float w = mix(0.014, 0.042, uThickness);

  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    vec2 qp = p * rot2D(0.45 + fi * 0.16 * sin(t * 0.35));
    float dBeam = abs(qp.y - (fi - 2.5) * 0.24 * cos(t * 0.6));
    col += renderNeonTube(dBeam, w * 0.5, proPalette(fract(fi * 0.18 + 0.12))) * 0.55;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_RAD16_CRISSX_GOLD_BLUE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 cBlue = mix(vec3(0.14, 0.62, 1.0), proPalette(0.54), 0.30);
  vec3 cGold = mix(vec3(0.98, 0.74, 0.18), proPalette(0.14), 0.30);
  vec3 col = vec3(0.0);
  float w = mix(0.016, 0.045, uThickness);

  for (int i = 0; i < 5; i++) {
    float fi = float(i);
    vec2 p1 = p * rot2D(0.65) - vec2(0.0, (fi - 2.0) * 0.26 + sin(t + fi) * 0.08);
    vec2 p2 = p * rot2D(-0.65) - vec2(0.0, (fi - 2.0) * 0.26 - cos(t + fi) * 0.08);
    col += renderNeonTube(abs(p1.y), w * 0.5, cBlue) * 0.65;
    col += renderNeonTube(abs(p2.y), w * 0.5, cGold) * 0.65;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_RAD16_CORNER_POSTS_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec2 ap = abs(p);
  float dPost = min(abs(ap.x - 0.85), abs(ap.y - 0.58));
  float scan = 0.5 + 0.5 * sin(t * 2.2 + (p.x + p.y) * 4.0);
  vec3 cPost = proPalette(fract(0.18 + scan * 0.35));
  vec3 col = renderNeonTube(dPost, mix(0.012, 0.032, uThickness), cPost) * step(0.45, max(ap.x, ap.y));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_RAD16_SOLRING_BANDS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  vec3 col = vec3(0.0);
  float w = mix(0.008, 0.024, uThickness);

  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float rad = 0.20 + fi * 0.11 + 0.04 * sin(t * 1.6 - fi * 0.8);
    vec3 rc = proPalette(fract(fi * 0.16 + t * 0.08));
    col += renderNeonTube(abs(r - rad), w, rc) * 0.85;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

export const EXTRA_SHADERS_INT_RAD = [
  SHADER_INT16_EMERALD_TEMPLE,
  SHADER_INT16_CRIMSON_SANCTUM,
  SHADER_INT16_GOLDEN_LOTUS_3D,
  SHADER_INT16_COBALT_KALEIDO,
  SHADER_INT16_OBSIDIAN_SHRINE,
  SHADER_INT16_SACRED_STAR_VAULT,
  SHADER_INT16_PRISM_CATHEDRAL,
  SHADER_INT16_BRONZE_ASTROLABE,
  SHADER_INT16_BOKEH_RIBBON_GOLD,
  SHADER_INT16_BOKEH_RIBBON_VIOLET,
  SHADER_INT16_CONNECTED_HELIX,
  SHADER_INT16_FALLING_SUN_WAVE,
  SHADER_INT16_CENTER_SPIRAL_STARS,
  SHADER_INT16_DIGIDRIFT_PANELS,
  SHADER_INT16_ASTRO_GRID_HORIZON,
  SHADER_INT16_CELESTIAL_PORTAL,
  SHADER_RAD16_SAMILOT_SILK,
  SHADER_RAD16_PURTIP_CRIMSON_SILK,
  SHADER_RAD16_PURPLERAT_FOLDS,
  SHADER_RAD16_RADIAL_PHOTONS,
  SHADER_RAD16_SPILLED_PALETTE,
  SHADER_RAD16_ABYSS_SHINE,
  SHADER_RAD16_AQUA_HORIZON,
  SHADER_RAD16_CENTER_PT_BURST,
  SHADER_RAD16_DEEP_EMISSION_RADAR,
  SHADER_RAD16_FLAME_CURTAIN,
  SHADER_RAD16_BOKEH_AND_RAYS,
  SHADER_RAD16_GOLDEN_LIGHT_FALL,
  SHADER_RAD16_MONARCH_BEAMS,
  SHADER_RAD16_CRISSX_GOLD_BLUE,
  SHADER_RAD16_CORNER_POSTS_3D,
  SHADER_RAD16_SOLRING_BANDS
];
