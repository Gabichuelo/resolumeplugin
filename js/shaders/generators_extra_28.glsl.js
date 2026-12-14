/**
 * AETHER-VJ: Extra Shaders Pack 28 — Mega-Banks RDN16 & CYB16 (Indices 984..1015)
 *   - BANK RDN16 (984..999) [RDN16]: Radiation & Organic Pressure — Rejillas Ácidas & Corazones (16)
 *   - BANK CYB16 (1000..1015) [CYB16]: Black Cube XL, Cyber Spaces & Antechambers (16)
 */

import { COMMON_GLSL_HEADER } from './common.glsl.js';

// ============================================================================
// BANK RDN16 (984..999): RADIATION & ORGANIC PRESSURE — REJILLAS & CORAZONES
// ============================================================================

const SHADER_RDN16_RADIATION_CHASER_WALL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float px = max(abs(p.x) + 0.14, 0.08);
  vec2 uv = vec2(0.85 / px + t * 2.0, p.y / px * 1.4) * 2.2;
  vec2 f = abs(fract(uv) - 0.5);
  float grid = min(f.x, f.y);
  vec3 cAcid = mix(vec3(0.24, 0.98, 0.14), proPalette(0.36), 0.28);
  float wave = 0.5 + 0.5 * sin(uv.x * 1.5 - t * 2.8);
  vec3 col = renderNeonTube(grid, mix(0.018, 0.045, uThickness), cAcid) * wave * smoothstep(0.10, 0.42, abs(p.x));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_RDN16_RADIATION_WIRE_MAZE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 cAcid = mix(vec3(0.24, 0.98, 0.14), proPalette(0.36), 0.28);
  vec3 col = vec3(0.0);
  float w = mix(0.005, 0.014, uThickness);

  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float z = fract(fi / 6.0 + t * 0.25);
    float rad = 0.12 * exp(z * 2.55);
    float dBox = abs(sdSquare(p, rad));
    float env = smoothstep(0.04, 0.22, z) * (1.0 - smoothstep(0.84, 1.0, z));
    col += renderNeonTube(dBox, w * (0.5 + 0.5 * z), cAcid) * env * 0.92;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_RDN16_RADIATION_ARC_WAVE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 cAcid = mix(vec3(0.24, 0.98, 0.14), proPalette(0.36), 0.28);
  vec3 col = vec3(0.0);
  float w = mix(0.005, 0.015, uThickness);

  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    vec2 center = vec2(-0.55, (fi - 1.5) * 0.16);
    float rWave = length(p - center);
    float dArc = abs(rWave - (0.36 + 0.22 * sin(t * 1.4 + fi)));
    col += renderNeonTube(dArc, w, cAcid) * 0.78;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_RDN16_EMITTER_BIO_SPHERES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec2 polar = vec2(a / TAU * 16.0, log(max(r, 0.06)) * 5.0 - t * 1.4);
  vec2 cid = floor(polar);
  vec2 f = fract(polar) - 0.5;
  float d = length(f) - (0.34 + 0.06 * sin(t * 2.0 + hash21(cid) * TAU));
  vec3 cAcid = mix(vec3(0.45, 0.98, 0.16), proPalette(0.34), 0.28);
  vec3 col = vec3(0.02);
  if (d < 0.06) {
    float inner = (1.0 - smoothstep(-0.25, 0.0, d));
    col = cAcid * (exp(-max(d, 0.0) * 18.0) * 0.9 + (1.0 - inner) * 0.75 * flatFill(d));
  }
  col *= smoothstep(0.05, 0.30, r);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_RDN16_EMITTER_CLUSTER_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec2 q = p * (4.0 + floor(uScale * 3.0));
  vec2 id = floor(q);
  vec2 f = fract(q) - 0.5;
  float rad = 0.22 + 0.18 * hash21(id);
  float d = length(f) - rad;
  vec2 gn = f / max(rad, 0.05);
  float z = sqrt(max(1.0 - dot(gn, gn), 0.0001));
  vec3 n = normalize(vec3(gn, z));
  vec3 cBio = mix(vec3(0.28, 0.94, 0.18), proPalette(0.36), 0.28);
  vec3 col = studioShade3D(n, vec3(0.0, 0.0, -1.0), cBio * 0.35, cBio, 0.95) * flatFill(d);
  col += cBio * exp(-max(abs(d), 0.0) * 14.0) * 0.45;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_RDN16_RADIATION_CRYSTAL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float R = 0.42 + 0.08 * uScale;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec3 cLime = mix(vec3(0.76, 0.98, 0.14), proPalette(0.28), 0.25);
  vec3 col = vec3(0.0);

  for (int i = 0; i < 8; i++) {
    float fi = float(i);
    float ang = fi * TAU / 8.0 + t * 0.35;
    vec2 qp = (p - vec2(cos(ang), sin(ang)) * R * 0.85) * rot2D(-ang);
    float dArm = sdRoundedBox(qp, vec2(0.14 + 0.06 * sin(t * 2.0 + fi), 0.045), 0.01);
    col = mix(col, cLime, flatFill(dArm));
  }
  if (r <= R * 0.72) {
    float z = sqrt(max((R * 0.72) * (R * 0.72) - r * r, 0.0001));
    col = studioShade3D(normalize(vec3(p, z)), vec3(0.0, 0.0, -1.0), cLime * 0.65, vec3(0.95), 0.95);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_RDN16_PARTICLE_LIGHT_BOKEH = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 col = vec3(0.0);
  const int DOTS = 18;

  for (int i = 0; i < DOTS; i++) {
    float fi = float(i);
    float prog = fract(fi / float(DOTS) + t * 0.16);
    float a = hash11(fi * 3.1) * TAU;
    vec2 pos = vec2(cos(a), sin(a)) * prog * 1.15;
    float d = length(p - pos);
    float rad = 0.025 + 0.055 * prog;
    float env = smoothstep(0.05, 0.25, prog) * (1.0 - smoothstep(0.82, 1.0, prog));
    vec3 dc = mix(proPalette(0.14), proPalette(0.54), hash11(fi * 7.3));
    col += dc * smoothstep(rad, rad * 0.3, d) * env * 0.85;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_RDN16_SHINING_THROUGH_RING = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec3 cGold = mix(vec3(1.0, 0.84, 0.18), proPalette(0.14), 0.28);
  float rays = 0.5 + 0.5 * sin(a * 14.0 + t * 0.8);
  float ring1 = abs(r - 0.54);
  float ring2 = abs(r - 0.22);
  vec3 col = cGold * rays * exp(-r * 1.8) * 0.72;
  col += renderNeonTube(ring1, mix(0.025, 0.055, uThickness), cGold) * smoothstep(-0.2, 0.3, p.x);
  col += renderNeonTube(ring2, 0.008, cGold);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_RDN16_STAR_ENERGY_BURST = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  float a = atan(p.y, p.x);
  float f = proFbm(vec2(cos(a) * 3.0, sin(a) * 3.0) + vec2(t * 0.4));
  vec3 cBurst = mix(proPalette(0.14), proPalette(0.06), smoothstep(0.3, 0.8, r));
  vec3 col = cBurst * exp(-abs(r - (0.36 + 0.12 * f)) * 7.5) * 1.15 + vec3(0.98) * exp(-r * 5.2);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_RDN16_WATER_SURFACE_RAYS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  vec2 src = vec2(-0.55, 0.75);
  vec2 q = p - src;
  float a = atan(q.y, q.x);
  float rays = pow(max(0.5 + 0.5 * sin(a * 16.0 - t * 0.6), 0.0001), 2.0);
  float bubbles = step(0.86, hash21(floor(p * 18.0 + vec2(0.0, -t * 2.0)))) * exp(-length(fract(p * 18.0 + vec2(0.0, -t * 2.0)) - 0.5) * 10.0);
  vec3 cSea = mix(vec3(0.18, 0.74, 1.0), proPalette(0.54), 0.28);
  vec3 col = cSea * rays * exp(-length(q) * 0.95) * 0.95 + vec3(0.92) * bubbles;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const RDN16_HEART_HELPER = `
float rdn16_sdHeart(vec2 p) {
  p.x = abs(p.x);
  if (p.y + p.x > 1.0) return sqrt(max(dot(p - vec2(0.25, 0.75), p - vec2(0.25, 0.75)), 0.0001)) - 0.35355339;
  return sqrt(max(min(dot(p - vec2(0.0, 1.0), p - vec2(0.0, 1.0)), dot(p - 0.5 * max(p.x + p.y, 0.0), p - 0.5 * max(p.x + p.y, 0.0))), 0.0001)) * sign(p.x - p.y);
}
`;

const SHADER_RDN16_GOLDEN_RAY_HEART = `${COMMON_GLSL_HEADER}
${RDN16_HEART_HELPER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float sc = 0.62 + 0.04 * uBeatPulse;
  vec2 hp = (p + vec2(0.0, 0.38)) / sc;
  float dH = rdn16_sdHeart(hp) * sc;
  float r = length(p);
  float a = atan(p.y, p.x);
  float rays = 0.5 + 0.5 * sin(a * 22.0 - t * 1.4);
  vec3 cGold = mix(vec3(1.0, 0.64, 0.14), proPalette(0.14), 0.28);
  vec3 col = cGold * (rays * exp(-max(dH, 0.0) * 6.5) * 1.1 + exp(-abs(dH) * 18.0));
  float ribs = 0.5 + 0.5 * sin(a * 24.0 + dH * 14.0);
  col += cGold * ribs * flatFill(dH) * 0.65;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_RDN16_BEADED_GOLD_HEART = `${COMMON_GLSL_HEADER}
${RDN16_HEART_HELPER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float sc = 0.62 + 0.04 * uBeatPulse;
  float dH = rdn16_sdHeart((p + vec2(0.0, 0.38)) / sc) * sc;
  float a = atan(p.y, p.x);
  float beads = (1.0 - smoothstep(0.012, 0.038, abs(dH) + 0.02 * abs(fract(a / TAU * 28.0) - 0.5)));
  vec3 cGold = mix(vec3(1.0, 0.68, 0.16), proPalette(0.14), 0.28);
  vec3 col = cGold * (beads * 1.1 + exp(-max(abs(dH), 0.0) * 8.5) * (0.65 + 0.35 * sin(a * 20.0 + t)));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_RDN16_WINGED_GOLD_HEART = `${COMMON_GLSL_HEADER}
${RDN16_HEART_HELPER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float sc = 0.52;
  float dH = rdn16_sdHeart((p + vec2(0.0, 0.26)) / sc) * sc;
  vec2 ap = vec2(abs(p.x), p.y);
  float wing = 0.0;
  for (int i = 0; i < 5; i++) {
    float fi = float(i);
    float dW = sdSegment(ap, vec2(0.18, 0.05), vec2(0.76 - fi * 0.08, 0.45 - fi * 0.14));
    wing += exp(-dW * 28.0) * 0.65;
  }
  vec3 cGold = mix(vec3(1.0, 0.68, 0.16), proPalette(0.14), 0.28);
  vec3 col = cGold * (renderNeonTube(abs(dH), 0.012, cGold).x + wing) * 0.95;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_RDN16_SAPPHIRE_BEAD_HEART = `${COMMON_GLSL_HEADER}
${RDN16_HEART_HELPER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 cBlue = mix(vec3(0.24, 0.74, 1.0), proPalette(0.54), 0.30);
  float sc = 0.60;
  float dH = rdn16_sdHeart((p + vec2(0.0, 0.36)) / sc) * sc;
  float ribbon = exp(-abs(p.y - 0.14 * sin(p.x * 3.0 - t * 1.1)) * 14.0);
  vec3 col = cBlue * ribbon * 0.55 + renderNeonTube(abs(dH), 0.012, vec3(0.82, 0.94, 1.0));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_RDN16_PURPLE_MONOLITH_HEART = `${COMMON_GLSL_HEADER}
${RDN16_HEART_HELPER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float sc = 0.56 + 0.04 * uBeatPulse;
  float dH = rdn16_sdHeart((p + vec2(0.0, 0.34)) / sc) * sc;
  vec2 grad = vec2(dFdx(dH), dFdy(dH));
  vec3 cPurp = mix(vec3(0.56, 0.22, 0.98), proPalette(0.78), 0.32);
  vec3 col = vec3(0.05, 0.03, 0.12) * exp(-abs(p.y + 0.35) * 3.5);
  col = mix(col, shadeBevelShape(dH, grad, 0.07, cPurp * 0.65, vec3(0.95), 0.88), flatFill(dH));
  col += renderNeonTube(abs(dH), 0.008, cPurp) * 0.75;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_RDN16_CHROME_HEART_COLLAGE = `${COMMON_GLSL_HEADER}
${RDN16_HEART_HELPER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  vec2 q = p * (3.0 + floor(uScale * 2.5));
  vec2 cid = floor(q);
  vec2 f = fract(q) - 0.5;
  float dCell = rdn16_sdHeart((f + vec2(0.0, 0.22)) / 0.38) * 0.38;
  vec3 cVio = proPalette(0.78);
  vec3 col = cVio * (0.25 + 0.45 * hash21(cid)) * flatFill(dCell);
  float dMain = rdn16_sdHeart((p + vec2(0.0, 0.34)) / 0.55) * 0.55;
  vec2 grad = vec2(dFdx(dMain), dFdy(dMain));
  col = mix(col, shadeBevelShape(dMain, grad, 0.08, cVio, vec3(0.98), 0.92), flatFill(dMain));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK CYB16 (1000..1015): BLACK CUBE XL, CYBER SPACES & ANTECHAMBERS
// ============================================================================

const SHADER_CYB16_APEX_CUBE_NEON = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec2 qp = p * rot2D(t * 0.22);
  float dOuter = sdRoundedBox(qp, vec2(0.56), 0.03);
  float dSeam = abs(qp.x - qp.y * 0.45);
  vec2 grad = vec2(dFdx(dOuter), dFdy(dOuter));
  vec3 cMag = proPalette(0.84);
  vec3 cCyn = proPalette(0.52);
  vec3 col = shadeBevelShape(dOuter, grad, 0.08, vec3(0.035, 0.04, 0.055), cMag, 0.85);
  col += renderNeonTube(dSeam, 0.009, mix(cMag, cCyn, step(0.0, qp.x))) * flatFill(dOuter);
  col += renderNeonTube(abs(dOuter), 0.008, cCyn) * 0.85;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CYB16_APEX_VORTEX_CLUSTER = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 col = vec3(0.02);
  const int CUBES = 10;

  for (int i = 0; i < CUBES; i++) {
    float fi = float(i);
    float a = fi * TAU / float(CUBES) + t * 0.35;
    float r = 0.28 + 0.22 * sin(t * 0.8 + fi);
    vec2 qp = (p - vec2(cos(a), sin(a)) * r) * rot2D(t * 0.6 + fi);
    float dBox = sdRoundedBox(qp, vec2(0.11), 0.015);
    vec3 edgeC = mix(proPalette(0.84), proPalette(0.52), mod(fi, 2.0));
    col = mix(col, vec3(0.04, 0.045, 0.06), flatFill(dBox));
    col += renderNeonTube(abs(dBox), 0.005, edgeC) * 0.85;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CYB16_OBSIDIAN_STACK_GLOW = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 col = vec3(0.015);
  vec3 cGold = mix(vec3(0.98, 0.74, 0.16), proPalette(0.14), 0.28);
  vec3 cMag = proPalette(0.84);

  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    vec2 qp = (p - vec2(sin(t * 0.5 + fi) * 0.14, (fi - 2.5) * 0.18)) * rot2D(0.12 * sin(t + fi));
    float dBlock = sdRoundedBox(qp, vec2(0.46 - fi * 0.03, 0.095), 0.015);
    vec2 grad = vec2(dFdx(dBlock), dFdy(dBlock));
    vec3 acc = mix(cGold, cMag, mod(fi, 2.0));
    col = mix(col, shadeBevelShape(dBlock, grad, 0.04, vec3(0.04, 0.045, 0.06), acc, 0.85), flatFill(dBlock));
    col += renderNeonTube(abs(dBlock), 0.005, acc) * 0.82;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CYB16_BLACK_CUBE_RGB_CROSS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec2 qp = p * rot2D(t * 0.28);
  float dBox = sdRoundedBox(qp, vec2(0.52), 0.03);
  vec2 grad = vec2(dFdx(dBox), dFdy(dBox));
  vec3 col = shadeBevelShape(dBox, grad, 0.07, vec3(0.035, 0.04, 0.055), proPalette(0.54), 0.86);
  vec3 cBar = mix(proPalette(0.06), mix(proPalette(0.38), proPalette(0.54), step(0.0, qp.x)), step(0.0, qp.y));
  col += renderNeonTube(min(abs(qp.x), abs(qp.y)), 0.012, cBar) * flatFill(dBox) * 1.1;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CYB16_BLACK_CUBE_LIME_SEAM = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  float g = 2.8 + floor(uScale * 2.5);
  vec2 q = p * g;
  vec2 id = floor(q);
  vec2 f = fract(q) - 0.5;
  float dBox = sdRoundedBox(f, vec2(0.42), 0.03);
  vec2 grad = vec2(dFdx(dBox), dFdy(dBox));
  vec3 cLime = mix(vec3(0.42, 0.98, 0.16), proPalette(0.36), 0.28);
  vec3 col = shadeBevelShape(dBox, grad, 0.09, vec3(0.04, 0.045, 0.055), cLime, 0.86);
  float seamGlow = exp(-abs(min(abs(f.x), abs(f.y))) * 22.0) * (0.4 + 0.6 * sin(t * 1.8 + hash21(id) * TAU));
  col += cLime * seamGlow * flatFill(dBox) * 0.95;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CYB16_BLACK_CUBE_MAGENTA_X = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec2 qp = p * rot2D(t * 0.25);
  float dBox = sdRoundedBox(qp, vec2(0.56), 0.04);
  vec2 grad = vec2(dFdx(dBox), dFdy(dBox));
  vec3 cMag = mix(vec3(0.98, 0.16, 0.86), proPalette(0.84), 0.28);
  vec3 col = shadeBevelShape(dBox, grad, 0.08, vec3(0.035, 0.04, 0.055), cMag, 0.88);
  float dCross = min(abs(qp.x - qp.y), abs(qp.x + qp.y));
  col += renderNeonTube(dCross, 0.012, cMag) * flatFill(dBox) * (0.95 + 0.35 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CYB16_BLACK_CUBE_VOXEL_SWARM = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec2 g = p * (6.0 + floor(uScale * 6.0)) + vec2(t * 0.35, -t * 0.2);
  vec2 id = floor(g);
  vec2 f = fract(g) - 0.5;
  float h = hash21(id);
  float glowVoxel = step(0.68, h);
  float dBox = sdRoundedBox(f, vec2(0.38), 0.03);
  vec2 grad = vec2(dFdx(dBox), dFdy(dBox));
  vec3 cVox = mix(proPalette(0.54), proPalette(0.14), step(0.84, h));
  vec3 base = mix(vec3(0.04, 0.045, 0.06), cVox * 0.92, glowVoxel);
  vec3 col = shadeBevelShape(dBox, grad, 0.08, base, cVox, 0.85);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CYB16_ANTIMATTER_CHAMBER = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float pillars = 14.0 + floor(uScale * 6.0);
  float xId = floor(p.x * pillars);
  float fx = abs(fract(p.x * pillars) - 0.5);
  float archY = 0.42 + 0.14 * cos(p.x * 1.4);
  float lightBand = exp(-abs(abs(p.y) - archY) * 18.0);
  float pillarWall = (1.0 - smoothstep(0.08, 0.45, fx)) * step(abs(p.y), archY);
  vec3 cIce = mix(vec3(0.18, 0.72, 1.0), proPalette(0.54), 0.28);
  vec3 col = vec3(0.12, 0.14, 0.18) * pillarWall + cIce * lightBand * 1.15;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CYB16_AQUATICA_BLUE_ORBS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float py = max(abs(p.y) + 0.14, 0.08);
  vec2 uv = vec2(p.x / py, 0.9 / py + t * 1.6) * 3.5;
  vec2 id = floor(uv);
  vec2 f = fract(uv) - 0.5;
  float rad = 0.26 + 0.10 * sin(hash21(id) * TAU + t * 2.0);
  float d = length(f) - rad;
  vec2 gn = f / max(rad, 0.05);
  float z = sqrt(max(1.0 - dot(gn, gn), 0.0001));
  vec3 cBlue = mix(vec3(0.16, 0.56, 1.0), proPalette(0.54), 0.30);
  vec3 col = studioShade3D(normalize(vec3(gn, z)), vec3(0.0, 0.0, -1.0), cBlue * 0.65, vec3(0.95), 0.95) * flatFill(d) * smoothstep(0.04, 0.28, abs(p.y));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CYB16_CIRCULAR_MATRIX_STAGE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec2 curved = vec2(p.x, p.y / (1.0 - 0.28 * p.x * p.x)) * vec2(12.0, 8.0);
  vec2 id = floor(curved);
  vec2 f = fract(curved) - 0.5;
  float wave = 0.5 + 0.5 * sin(id.x * 0.5 - t * 2.4 + cos(id.y * 0.6));
  vec3 cHolo = mix(vec3(0.32, 0.56, 1.0), proPalette(0.56), 0.30);
  vec3 col = cHolo * (0.18 + 0.82 * wave) * flatFill(sdRoundedBox(f, vec2(0.38), 0.04));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CYB16_CLASSIC_TECH_RIBBONS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 cCopper = mix(vec3(0.96, 0.52, 0.16), proPalette(0.12), 0.30);
  vec3 col = vec3(0.02);

  for (int i = 0; i < 5; i++) {
    float fi = float(i);
    float yRib = (fi - 2.0) * 0.12 + 0.06 * sin(p.x * 3.0 - t * 1.4 + fi);
    col += renderNeonTube(abs(p.y - yRib), 0.008, cCopper) * 0.78;
  }
  col += renderNeonTube(abs(abs(p.x) - 0.72), 0.015, vec3(0.24, 0.26, 0.32));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CYB16_MOTION_FLOW_PORTAL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  vec3 cGold = mix(vec3(1.0, 0.76, 0.14), proPalette(0.14), 0.28);
  vec3 col = cGold * exp(-r * 3.8) * 0.95;
  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    float rad = 0.28 + fi * 0.14;
    float dRing = abs(r - rad);
    float seg = smoothstep(0.0, 0.2, sin(atan(p.y, p.x) * 3.0 + t * 0.7 * (mod(fi, 2.0) < 0.5 ? 1.0 : -1.0)));
    col += renderNeonTube(dRing, 0.008, cGold) * seg * 0.88;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CYB16_DARK_SHELL_BEAM = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float r = length(p);
  float R = 0.44 + 0.08 * uScale;
  vec3 cIce = mix(vec3(0.32, 0.68, 1.0), proPalette(0.54), 0.30);
  vec3 col = cIce * exp(-abs(p.x - 0.12 * sin(t)) * 8.0) * 0.85;

  if (r <= R) {
    float z = sqrt(max(R * R - r * r, 0.0001));
    vec3 n = normalize(vec3(p, z));
    float meridian = abs(fract(atan(n.x, n.z) / TAU * 12.0 + t * 0.3) - 0.5);
    col = studioShade3D(n, vec3(0.0, 0.0, -1.0), vec3(0.05, 0.06, 0.10), cIce, 0.96);
    col += renderNeonTube(meridian, 0.032, cIce) * 0.85;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CYB16_DEREZED_RINGS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec3 col = vec3(0.015);
  float w = mix(0.005, 0.014, uThickness);

  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    vec2 qp = p * rot2D(t * 0.4 * (mod(fi, 2.0) < 0.5 ? 1.0 : -1.0) + fi * 0.7);
    qp.y *= 1.65;
    float dRing = abs(length(qp) - (0.34 + fi * 0.12));
    col += renderNeonTube(dRing, w, mix(proPalette(0.84), vec3(0.92), mod(fi, 2.0) * 0.5)) * 0.85;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CYB16_PUZZLE_BOX_MONOLITH = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  vec3 ro = vec3(0.0, 0.0, -3.1);
  vec3 rd = normalize(vec3(p, 1.65));
  float dist = 0.0;
  bool hit = false;
  vec3 hitQ = vec3(0.0);

  for (int i = 0; i < 44; i++) {
    vec3 q = rot3Y(rot3X(ro + rd * dist, 0.35), t * 0.45);
    float d = sdRoundBox3D(q, vec3(0.56), 0.03);
    if (d < 0.005) { hit = true; hitQ = q; break; }
    dist += d * 0.78;
    if (dist > 6.5) break;
  }

  vec3 cIce = proPalette(0.54);
  vec3 col = vec3(0.015);
  if (hit) {
    vec3 n = normalize(sign(hitQ));
    float seam = min(abs(fract(hitQ.x * 3.0) - 0.5), abs(fract(hitQ.y * 3.0) - 0.5));
    col = studioShade3D(n, rd, vec3(0.04, 0.05, 0.08), cIce, 0.96) + cIce * exp(-seam * 18.0) * 0.85;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CYB16_SILVERLIGHT_RIBBONS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 cSilver = mix(vec3(0.78, 0.84, 0.92), proPalette(0.54), 0.18);
  vec3 col = vec3(0.02);

  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float curve = 0.42 * sin(p.x * 2.2 - t * 1.1 + fi * 0.55) + (fi - 2.5) * 0.12;
    float d = abs(p.y - curve) - 0.032;
    float shade = 0.45 + 0.55 * (1.0 - smoothstep(-0.032, 0.032, p.y - curve));
    col = mix(col, cSilver * shade, flatFill(d) * 0.85);
    col += vec3(0.95) * exp(-max(abs(d), 0.0) * 28.0) * 0.35;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

export const EXTRA_SHADERS_RDN_CYB = [
  SHADER_RDN16_RADIATION_CHASER_WALL,
  SHADER_RDN16_RADIATION_WIRE_MAZE,
  SHADER_RDN16_RADIATION_ARC_WAVE,
  SHADER_RDN16_EMITTER_BIO_SPHERES,
  SHADER_RDN16_EMITTER_CLUSTER_3D,
  SHADER_RDN16_RADIATION_CRYSTAL,
  SHADER_RDN16_PARTICLE_LIGHT_BOKEH,
  SHADER_RDN16_SHINING_THROUGH_RING,
  SHADER_RDN16_STAR_ENERGY_BURST,
  SHADER_RDN16_WATER_SURFACE_RAYS,
  SHADER_RDN16_GOLDEN_RAY_HEART,
  SHADER_RDN16_BEADED_GOLD_HEART,
  SHADER_RDN16_WINGED_GOLD_HEART,
  SHADER_RDN16_SAPPHIRE_BEAD_HEART,
  SHADER_RDN16_PURPLE_MONOLITH_HEART,
  SHADER_RDN16_CHROME_HEART_COLLAGE,
  SHADER_CYB16_APEX_CUBE_NEON,
  SHADER_CYB16_APEX_VORTEX_CLUSTER,
  SHADER_CYB16_OBSIDIAN_STACK_GLOW,
  SHADER_CYB16_BLACK_CUBE_RGB_CROSS,
  SHADER_CYB16_BLACK_CUBE_LIME_SEAM,
  SHADER_CYB16_BLACK_CUBE_MAGENTA_X,
  SHADER_CYB16_BLACK_CUBE_VOXEL_SWARM,
  SHADER_CYB16_ANTIMATTER_CHAMBER,
  SHADER_CYB16_AQUATICA_BLUE_ORBS,
  SHADER_CYB16_CIRCULAR_MATRIX_STAGE,
  SHADER_CYB16_CLASSIC_TECH_RIBBONS,
  SHADER_CYB16_MOTION_FLOW_PORTAL,
  SHADER_CYB16_DARK_SHELL_BEAM,
  SHADER_CYB16_DEREZED_RINGS,
  SHADER_CYB16_PUZZLE_BOX_MONOLITH,
  SHADER_CYB16_SILVERLIGHT_RIBBONS
];
