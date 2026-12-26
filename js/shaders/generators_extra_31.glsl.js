/**
 * AETHER-VJ: Extra Shaders Pack 31 — Mega-Banks HTN16 & ELN16 (Indices 1080..1111)
 *   - BANK HTN16 (1080..1095) [HTN16]: Hyper Tunnels 1 & 2 — Sci-Fi Iris Gates, EQ Corridors & Vortex (16)
 *   - BANK ELN16 (1096..1111) [ELN16]: Electric Neon 1 & 2 & Kinetica — Plasma Ribbons & Disco Cubes (16)
 */

import { COMMON_GLSL_HEADER } from './common.glsl.js';

// ============================================================================
// BANK HTN16 (1080..1095): HYPER TUNNELS 1 & 2 — SCI-FI ARCHITECTURAL TUNNELS
// ============================================================================

const SHADER_HTN16_TRANSFORMER_GATE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float r = max(length(p), 0.001);
  float a = atan(p.y, p.x);
  vec3 cA = mix(vec3(0.14, 0.46, 1.0), proPalette(0.60), 0.30);
  vec3 cB = mix(vec3(0.12, 0.96, 0.62), proPalette(0.40), 0.30);
  float blades = 10.0;
  float sec = TAU / blades;
  float ma = abs(mod(a + t * 0.18, sec) - sec * 0.5);
  float blockMask = step(ma, sec * 0.28);
  float ring = fract(0.5 / r - t * 0.45);
  vec3 col = mix(cA, cB, step(0.5, ring)) * blockMask * smoothstep(0.16, 0.36, r) * (0.4 + 0.6 * ring);
  col += renderNeonTube(abs(r - 0.26), mix(0.005, 0.013, uThickness), cB) * 0.85;
  col += mix(cA, cB, 0.5) * exp(-r * 3.8) * (0.78 + 0.45 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HTN16_BLOCK_STRUCT_TUNNEL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.50;
  float r = max(length(p), 0.001);
  float a = atan(p.y, p.x);
  vec2 tuv = vec2(a / TAU * 20.0, 0.9 / r + t * 1.35);
  vec2 cid = floor(tuv);
  vec2 f = fract(tuv) - 0.5;
  float h = hash21(cid);
  float b = sdSquare(f, 0.36);
  vec3 cCyan = mix(vec3(0.22, 0.90, 1.0), proPalette(0.52), 0.28);
  vec3 col = cCyan * flatFill(b) * (0.28 + 0.72 * h) * smoothstep(0.08, 0.42, r);
  col += vec3(0.95, 1.0, 1.0) * exp(-r * 3.5) * (0.85 + 0.45 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HTN16_ENERGY_RING_TUNNEL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.54;
  float r = max(length(p), 0.001);
  float a = atan(p.y, p.x);
  vec3 cCyan = mix(vec3(0.14, 0.78, 1.0), proPalette(0.54), 0.28);
  float z = 0.85 / r - t * 1.5;
  float seg = 0.5 + 0.5 * sin(z * 7.0);
  float spoke = 0.5 + 0.5 * sin(a * 16.0);
  float wall = smoothstep(0.14, 0.46, r);
  vec3 col = cCyan * (seg * 0.72 + pow(max(spoke, 0.0001), 4.0) * 0.58) * wall;
  col += vec3(0.96, 0.98, 1.0) * exp(-abs(r - 0.24) * 26.0) * (0.85 + 0.45 * uBeatPulse);
  col += mix(cCyan, vec3(1.0), 0.55) * exp(-r * 4.2) * (0.9 + 0.5 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HTN16_EQ_TUNNEL_GOLD = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.50;
  float r = max(length(p), 0.001);
  float a = atan(p.y, p.x);
  vec2 tuv = vec2(a / TAU * 24.0, 0.85 / r + t * 1.15);
  float bar = hash11(floor(tuv.x));
  float eq = step(fract(tuv.y), 0.25 + 0.55 * bar * (0.7 + 0.5 * uAudioFFT.x));
  float gridX = 1.0 - smoothstep(0.0, 0.08, abs(fract(tuv.x) - 0.5) - 0.36);
  vec3 cGold = mix(vec3(1.0, 0.68, 0.10), proPalette(0.10), 0.25);
  vec3 col = cGold * eq * (1.0 - gridX * 0.5) * smoothstep(0.12, 0.48, r);
  col += cGold * exp(-r * 3.6) * (0.78 + 0.5 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HTN16_FORWARD_CORRIDOR = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.52;
  vec3 cAcid = mix(vec3(0.56, 1.0, 0.14), proPalette(0.30), 0.25);
  vec3 col = vec3(0.0);
  float w = mix(0.004, 0.012, uThickness);
  for (int i = 0; i < 7; i++) {
    float fi = float(i);
    float z = fract(fi / 7.0 + t * 0.32);
    float rad = 0.09 * exp(z * 2.75);
    float env = smoothstep(0.04, 0.20, z) * (1.0 - smoothstep(0.84, 1.0, z));
    col += renderNeonTube(abs(sdSquare(p, rad)), w * (0.6 + 0.6 * z), cAcid) * env;
  }
  float diag = min(abs(p.x - p.y), abs(p.x + p.y));
  col += renderNeonTube(diag, w * 0.7, cAcid) * smoothstep(0.06, 0.32, length(p)) * 0.55;
  col += cAcid * exp(-length(p) * 4.0) * (0.78 + 0.45 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HTN16_GLOW_PULSE_PORTAL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.52;
  float r = max(length(p), 0.001);
  float a = atan(p.y, p.x);
  vec3 cPink = mix(vec3(1.0, 0.28, 0.92), proPalette(0.84), 0.30);
  vec3 cBlue = mix(vec3(0.26, 0.48, 1.0), proPalette(0.62), 0.30);
  float rays = 0.45 + 0.55 * sin(a * 18.0 + sin(r * 6.0 - t * 2.0) * 2.0);
  float pulse = 0.5 + 0.5 * sin(r * 18.0 - t * 4.0);
  vec3 col = mix(cBlue, cPink, exp(-r * 2.0)) * (rays * 0.65 + pulse * 0.45) * (0.65 + 0.45 * uAudioFFT.y);
  col += vec3(1.0, 0.92, 1.0) * exp(-r * 3.0) * (0.9 + 0.5 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HTN16_HARD_TURNS_CYBER = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.52;
  vec2 bend = vec2(0.18 * sin(t * 0.7), 0.12 * cos(t * 0.5));
  vec2 q = p + bend * length(p);
  float r = max(length(q), 0.001);
  float a = atan(q.y, q.x);
  vec2 tuv = vec2(a / TAU * 18.0, 0.85 / r + t * 1.45);
  vec2 f = fract(tuv) - 0.5;
  float edge = 1.0 - smoothstep(0.0, 0.08, min(abs(f.x) - 0.34, abs(f.y) - 0.34));
  vec3 cCyan = mix(vec3(0.08, 0.88, 1.0), proPalette(0.54), 0.28);
  vec3 cPink = mix(vec3(1.0, 0.14, 0.68), proPalette(0.88), 0.28);
  vec3 col = mix(cCyan, cPink, step(0.45, hash21(floor(tuv)))) * edge * smoothstep(0.10, 0.38, r);
  col += mix(cCyan, cPink, 0.5) * exp(-r * 3.8) * (0.85 + 0.45 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HTN16_HYPER_BOX_MATRIX = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  vec3 cCyan = mix(vec3(0.24, 0.88, 1.0), proPalette(0.54), 0.28);
  vec3 cMag = mix(vec3(0.95, 0.22, 0.98), proPalette(0.84), 0.30);
  vec3 col = vec3(0.0);
  float w = mix(0.003, 0.009, uThickness);
  for (int i = 0; i < 8; i++) {
    float fi = float(i);
    float z = fract(fi / 8.0 + t * 0.30);
    float rad = 0.08 * exp(z * 2.8);
    vec2 qp = p * rot2D(0.12 * sin(t * 0.4 + fi * 0.5));
    float env = smoothstep(0.03, 0.16, z) * (1.0 - smoothstep(0.84, 1.0, z));
    col += renderNeonTube(abs(sdSquare(qp, rad)), w, mix(cCyan, cMag, z)) * env * 0.82;
  }
  vec2 gp = p * 8.0;
  vec2 f = abs(fract(gp) - 0.5);
  col += cCyan * (1.0 - smoothstep(0.0, 0.05, min(f.x, f.y))) * smoothstep(0.2, 0.9, length(p)) * 0.32;
  col += mix(cCyan, cMag, 0.5) * exp(-length(p) * 3.8) * (0.8 + 0.45 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HTN16_KNOCK_OUT_CUBE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 cBlue = mix(vec3(0.14, 0.54, 1.0), proPalette(0.58), 0.30);
  float z = max(abs(p.x), abs(p.y));
  vec2 gp = vec2(p.x / max(z, 0.12), p.y / max(z, 0.12)) * 2.5 + vec2(0.0, t * 0.4);
  vec2 f = fract(gp) - 0.5;
  float tile = flatFill(sdRoundedBox(f, vec2(0.40), 0.04));
  float depth = smoothstep(0.14, 0.72, z);
  vec3 col = cBlue * tile * (0.28 + 0.72 * depth);
  col += renderNeonTube(abs(sdSquare(p, 0.22 + 0.04 * sin(t * 2.0))), mix(0.005, 0.014, uThickness), cBlue);
  col += mix(cBlue, vec3(0.95), 0.35) * exp(-length(p) * 4.2) * 0.62;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HTN16_MOLTEN_VORTEX = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.50;
  float r = max(length(p), 0.001);
  float a = atan(p.y, p.x);
  vec2 tuv = vec2(a * 2.5 + t * 0.4, 0.8 / r - t * 1.4);
  float n = proFbm(tuv * 1.6);
  vec3 cLava = mix(vec3(0.98, 0.16, 0.02), vec3(1.0, 0.72, 0.08), n);
  cLava = mix(cLava, proPalette(0.06), 0.25);
  vec3 col = cLava * (0.35 + 0.85 * pow(max(n, 0.0001), 1.5)) * (0.7 + 0.45 * uAudioFFT.x);
  col += vec3(1.0, 0.88, 0.45) * exp(-r * 3.8) * (0.85 + 0.5 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HTN16_OFF_LIMITS_AIRLOCK = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  float a = atan(p.y, p.x);
  float door = flatFill(r - 0.34);
  float stripes = step(0.5, fract((p.x + p.y) * 9.0 + t * 0.2));
  vec3 cWarn = mix(vec3(1.0, 0.84, 0.08), proPalette(0.14), 0.22);
  vec3 cRed = mix(vec3(0.98, 0.16, 0.28), proPalette(0.96), 0.28);
  vec3 col = mix(vec3(0.10), cWarn, stripes) * door * 0.78;
  float ring = abs(r - 0.38);
  float teeth = 0.5 + 0.5 * sin(a * 16.0 - t * 0.6);
  col += cRed * (1.0 - smoothstep(0.0, 0.04, ring)) * (0.6 + 0.4 * teeth);
  col += cRed * smoothstep(0.42, 0.92, r) * (0.25 + 0.55 * teeth) * 0.68;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HTN16_TWISTED_LAYERS_HUD = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float r = max(length(p), 0.001);
  float a = atan(p.y, p.x);
  vec3 cBlue = mix(vec3(0.14, 0.56, 1.0), proPalette(0.58), 0.28);
  vec3 cWht = vec3(0.92, 0.97, 1.0);
  vec3 col = vec3(0.0);
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float rad = 0.16 + fi * 0.105;
    float spin = t * (0.35 + fi * 0.14) * ((mod(fi, 2.0) < 0.5) ? 1.0 : -1.0);
    float seg = step(0.12, sin(a * (4.0 + fi * 2.0) + spin));
    float dR = abs(r - rad);
    col += mix(cBlue, cWht, mod(fi, 2.0) * 0.5) * (1.0 - smoothstep(0.008, 0.026, dR)) * seg * 0.92;
  }
  col += mix(cBlue, cWht, 0.4) * exp(-r * 4.2) * (0.85 + 0.45 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HTN16_UBER_TUNNEL_PRISM = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.50;
  vec2 q = p * rot2D(0.28 * sin(t * 0.4));
  vec3 cMag = mix(vec3(0.96, 0.18, 0.92), proPalette(0.85), 0.30);
  vec3 cCyan = mix(vec3(0.14, 0.88, 1.0), proPalette(0.54), 0.30);
  vec3 col = vec3(0.0);
  float w = mix(0.004, 0.012, uThickness);
  for (int i = 0; i < 8; i++) {
    float fi = float(i);
    float z = fract(fi / 8.0 + t * 0.30);
    float rad = 0.08 * exp(z * 2.75);
    vec2 qp = q * rot2D(z * 0.35);
    float env = smoothstep(0.03, 0.18, z) * (1.0 - smoothstep(0.84, 1.0, z));
    col += renderNeonTube(abs(sdSquare(qp, rad)), w, mix(cMag, cCyan, z)) * env * 0.88;
  }
  col += mix(cMag, vec3(1.0), 0.4) * exp(-length(p) * 3.8) * (0.85 + 0.5 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HTN16_WHICH_WAY_HALL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.52;
  vec3 cGrn = mix(vec3(0.28, 0.96, 0.18), proPalette(0.32), 0.25);
  vec3 cAmb = mix(vec3(1.0, 0.68, 0.08), proPalette(0.10), 0.25);
  float dSide = max(abs(p.x), abs(p.y) * 1.15);
  float stripe = sin(1.0 / max(dSide, 0.08) * 10.0 - t * 3.8);
  vec3 wallCol = mix(cGrn, cAmb, smoothstep(0.2, 0.7, abs(p.x)));
  float mask = smoothstep(0.08, 0.24, dSide);
  vec3 col = wallCol * smoothstep(-0.2, 0.6, stripe) * mask * 0.88;
  col += renderNeonTube(abs(p.x - p.y * 0.9), mix(0.004, 0.011, uThickness), cGrn) * mask * 0.5;
  col += renderNeonTube(abs(p.x + p.y * 0.9), mix(0.004, 0.011, uThickness), cAmb) * mask * 0.5;
  col += mix(cGrn, cAmb, 0.5) * exp(-length(p) * 4.2) * (0.8 + 0.45 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HTN16_DATA_LOAD_SPIN = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  vec2 q = p * rot2D(0.15 * sin(t * 0.6));
  vec3 cGold = mix(vec3(1.0, 0.88, 0.12), proPalette(0.14), 0.22);
  vec3 cRed = mix(vec3(0.95, 0.18, 0.12), proPalette(0.02), 0.25);
  vec3 col = vec3(0.0);
  float w = mix(0.004, 0.012, uThickness);
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float z = fract(fi / 6.0 + t * 0.28);
    float rad = 0.11 * exp(z * 2.55);
    float env = smoothstep(0.04, 0.18, z) * (1.0 - smoothstep(0.84, 1.0, z));
    col += renderNeonTube(abs(sdSquare(q, rad)), w, mix(cRed, cGold, z)) * env * 0.92;
  }
  col += cGold * exp(-length(p) * 4.0) * (0.8 + 0.45 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HTN16_ENERGY_RING_TECHNO = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.50;
  float r = max(length(p), 0.001);
  float a = atan(p.y, p.x);
  vec3 cCyan = mix(vec3(0.14, 0.92, 0.84), proPalette(0.46), 0.28);
  vec3 cRed = mix(vec3(1.0, 0.24, 0.36), proPalette(0.96), 0.28);
  float rings = fract(0.65 / r - t * 0.48);
  float seg = 0.5 + 0.5 * sin(a * 16.0 + floor(rings * 4.0));
  vec3 col = mix(cCyan, cRed, step(0.55, seg)) * (0.28 + 0.72 * rings) * smoothstep(0.14, 0.36, r);
  col += renderNeonTube(abs(r - 0.28), mix(0.005, 0.014, uThickness), cCyan) * 0.9;
  col += cCyan * exp(-r * 3.8) * (0.85 + 0.45 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK ELN16 (1096..1111): ELECTRIC NEON 1 & 2 & KINETICA
// ============================================================================

const SHADER_ELN16_ARC_LINES_RIBBON = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  vec3 cGrn = mix(vec3(0.28, 1.0, 0.14), proPalette(0.32), 0.28);
  vec3 col = vec3(0.0);
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float y = p.y - 0.28 * sin(p.x * 2.4 + t * 1.1 + fi * 0.55) - (fi - 2.5) * 0.06;
    float d = abs(y);
    col += renderNeonTube(d, mix(0.003, 0.0085, uThickness), mix(cGrn, proPalette(0.45), fi / 5.0)) * 0.62;
  }
  col *= (0.8 + 0.45 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ELN16_BRAIN_PULSE_WAVES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  vec3 col = vec3(0.0);
  float w = mix(0.0028, 0.008, uThickness);
  for (int i = 0; i < 10; i++) {
    float fi = float(i);
    float offset = (fi - 4.5) * 0.09;
    float wave = 0.22 * sin(p.x * 3.8 + t * 1.4 + fi * 0.4) + 0.12 * cos(p.x * 7.2 - t * 1.1 + fi * 0.7);
    float d = abs(p.y - offset - wave);
    vec3 lc = proPalette(fract(fi * 0.10 + p.x * 0.22 + t * 0.06));
    col += renderNeonTube(d, w, lc) * 0.52;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ELN16_DISCO_ARC_BURST = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.52;
  vec3 cMag = mix(vec3(1.0, 0.18, 0.78), proPalette(0.86), 0.30);
  vec3 cVio = mix(vec3(0.45, 0.34, 1.0), proPalette(0.68), 0.30);
  vec3 col = vec3(0.0);
  float w = mix(0.003, 0.009, uThickness);
  for (int i = 0; i < 8; i++) {
    float fi = float(i);
    float ang = fi * (TAU / 8.0) + t * 0.35;
    vec2 qp = p * rot2D(ang);
    float curve = abs(qp.y - 0.18 * sin(qp.x * 4.5 + t * 1.8 + fi));
    col += renderNeonTube(curve, w, mix(cMag, cVio, mod(fi, 2.0))) * exp(-length(p) * 1.1) * 0.55;
  }
  col += vec3(1.0, 0.90, 1.0) * exp(-length(p - vec2(-0.22, 0.0)) * 5.0) * (0.85 + 0.5 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ELN16_DISCO_CUBES_TUNNEL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float r = max(abs(p.x), abs(p.y));
  float z = 0.8 / max(r, 0.08) + t * 1.35;
  vec2 uv = vec2((abs(p.x) > abs(p.y) ? p.y : p.x) / max(r, 0.08) * 3.0, z * 1.4);
  vec2 cid = floor(uv);
  vec2 f = fract(uv) - 0.5;
  float h = hash21(cid);
  float b = sdRoundedBox(f, vec2(0.38), 0.04);
  vec3 tc = proPalette(fract(h + t * 0.08));
  float edge = 1.0 - smoothstep(0.0, 0.06, abs(b));
  vec3 col = tc * (flatFill(b) * 0.48 + edge * 0.92) * smoothstep(0.08, 0.36, r);
  col += vec3(0.95, 0.98, 1.0) * exp(-length(p) * 4.0) * (0.8 + 0.45 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ELN16_ELECTRO_STATIC_WEB = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec2 q1 = p * rot2D(0.45 + 0.1 * sin(t * 0.5)) * 7.5;
  vec2 q2 = p * rot2D(-0.42 - 0.1 * cos(t * 0.4)) * 7.5;
  vec2 f1 = abs(fract(q1) - 0.5);
  vec2 f2 = abs(fract(q2) - 0.5);
  float g1 = 1.0 - smoothstep(0.0, 0.055, min(f1.x, f1.y));
  float g2 = 1.0 - smoothstep(0.0, 0.055, min(f2.x, f2.y));
  vec3 cHue = proPalette(fract(p.x * 0.35 + p.y * 0.25 + t * 0.08));
  vec3 col = cHue * (g1 * 0.65 + g2 * 0.55) * (0.55 + 0.45 * proFbm(p * 2.5 + t * 0.3));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ELN16_FLOW_MOTION_RINGS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float r = max(length(p), 0.001);
  float a = atan(p.y, p.x);
  vec3 cMag = mix(vec3(0.95, 0.18, 0.92), proPalette(0.84), 0.30);
  vec3 cGrn = mix(vec3(0.28, 1.0, 0.24), proPalette(0.34), 0.30);
  float seg = fract((a / TAU) * 5.0 + log(r) * 0.55 - t * 0.22);
  float band = 1.0 - smoothstep(0.0, 0.08, abs(fract(r * 4.5 - t * 0.65) - 0.5) - 0.22);
  vec3 rc = (mod(floor(r * 4.5 - t * 0.65), 2.0) < 0.5) ? cMag : cGrn;
  vec3 col = rc * band * smoothstep(0.08, 0.38, seg) * smoothstep(0.14, 0.36, r);
  col += mix(cMag, cGrn, 0.5) * exp(-r * 3.8) * (0.8 + 0.45 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ELN16_HAPPY_RADIAL_COIL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 col = vec3(0.0);
  float w = mix(0.0025, 0.007, uThickness);
  for (int i = 0; i < 16; i++) {
    float fi = float(i);
    float u = fi / 15.0;
    float ang = u * 4.2 + t * 0.6;
    vec2 c = vec2(cos(ang), sin(ang)) * (0.34 + 0.08 * sin(u * 6.0));
    float d = abs(length(p - c) - (0.14 + 0.16 * u));
    vec3 lc = mix(vec3(1.0, 0.72, 0.22), vec3(1.0, 0.24, 0.56), u);
    lc = mix(lc, proPalette(u * 0.5 + t * 0.05), 0.28);
    col += renderNeonTube(d, w, lc) * 0.42;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ELN16_UFO_DUB_BOKEH = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  vec3 cRed = mix(vec3(1.0, 0.14, 0.28), proPalette(0.95), 0.28);
  vec3 cBlue = mix(vec3(0.28, 0.34, 1.0), proPalette(0.66), 0.30);
  vec2 pm = vec2(p.x, abs(p.y));
  vec2 gp = vec2(pm.x * 5.2, pm.y * 5.8 - t * 0.35);
  vec2 cid = floor(gp);
  vec2 f = fract(gp) - 0.5;
  float h = hash21(cid);
  float glow = exp(-length(f) * (5.2 + 2.5 * sin(t * 2.0 + h * 12.0)));
  vec3 lc = (cid.x < 0.0) ? cRed : cBlue;
  vec3 col = lc * glow * (0.4 + 0.7 * h) * (0.78 + 0.48 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ELN16_ASTRO_FLUX_ORBIT = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 cIce = mix(vec3(0.54, 0.88, 1.0), proPalette(0.54), 0.28);
  vec3 col = vec3(0.0);
  float w = mix(0.004, 0.011, uThickness);
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    vec2 qp = p * rot2D(fi * 0.42 + t * 0.25);
    float d = abs(length(vec2(qp.x * 0.65, qp.y * 1.45)) - 0.48);
    col += renderNeonTube(d, w, mix(cIce, vec3(1.0), mod(fi, 2.0) * 0.35)) * 0.58;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ELN16_COSMIC_STRINGS_ARC = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 cLime = mix(vec3(0.72, 1.0, 0.14), proPalette(0.28), 0.25);
  vec3 col = vec3(0.0);
  float w = mix(0.003, 0.0085, uThickness);
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float n = proFbm(p * 3.0 + vec2(t * 0.3 + fi, -t * 0.2));
    float y = p.y - 0.32 * sin(p.x * 2.8 + fi * 1.1 + n * 3.0);
    col += renderNeonTube(abs(y), w, cLime) * 0.55;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ELN16_ELECTRIC_CONE_PEARL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float r = max(length(p), 0.001);
  float a = atan(p.y, p.x);
  vec2 tuv = vec2(a / TAU * 10.0, 0.85 / r + t * 0.85);
  vec2 f = fract(tuv) - 0.5;
  float dDot = length(f);
  vec3 cCyan = mix(vec3(0.24, 0.88, 1.0), proPalette(0.54), 0.30);
  vec3 cPink = mix(vec3(1.0, 0.26, 0.82), proPalette(0.86), 0.30);
  vec3 dc = mix(cCyan, cPink, 0.5 + 0.5 * sin(tuv.y * 1.8));
  float bead = 1.0 - smoothstep(0.18, 0.42, dDot);
  vec3 col = dc * bead * (0.45 + 0.55 * (1.0 - dDot * 2.0)) * smoothstep(0.08, 0.34, r);
  col += mix(cCyan, cPink, 0.5) * exp(-r * 3.8) * (0.7 + 0.45 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ELN16_ELECTRO_ARCS_DIPOLE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  vec2 pm = vec2(abs(p.x), abs(p.y));
  vec3 cIce = mix(vec3(0.08, 0.94, 1.0), proPalette(0.52), 0.25);
  vec3 col = vec3(0.0);
  float w = mix(0.006, 0.016, uThickness);
  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    vec2 c = vec2(0.16 + fi * 0.16, 0.0);
    float rad = 0.20 + fi * 0.11 + 0.02 * sin(t * 2.2 + fi);
    col += renderNeonTube(abs(length(vec2(pm.x, pm.y * 1.25) - c) - rad), w, cIce) * 0.72;
  }
  col += renderNeonTube(pm.x, w * 0.85, cIce) * exp(-pm.y * 1.8) * 0.85;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ELN16_ELECTRO_CUBES_TRACK = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.50;
  vec2 q = p * rot2D(0.58);
  vec3 cBlue = mix(vec3(0.16, 0.42, 1.0), proPalette(0.62), 0.30);
  vec3 cPink = mix(vec3(1.0, 0.18, 0.62), proPalette(0.90), 0.30);
  float tracks = abs(fract(q.x * 4.0) - 0.5);
  vec3 col = mix(cBlue, cPink, 0.5 + 0.5 * sin(q.x * 3.0)) * (1.0 - smoothstep(0.0, 0.08, tracks)) * 0.85;
  vec2 gp = vec2(q.x * 4.0, q.y * 3.5 + t * 1.4);
  float h = hash21(floor(gp));
  float cube = flatFill(sdRoundedBox(fract(gp) - 0.5, vec2(0.24), 0.03));
  col += mix(cPink, vec3(0.95, 0.98, 1.0), 0.4) * cube * step(0.62, h) * 0.92;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ELN16_GEO_FORCE_CLOVER = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec3 cLime = mix(vec3(0.90, 1.0, 0.24), proPalette(0.22), 0.28);
  vec3 cGold = mix(vec3(1.0, 0.80, 0.20), proPalette(0.14), 0.28);
  float clover = 0.28 + 0.22 * cos(a * 4.0 + t * 0.6);
  vec3 col = renderNeonTube(abs(r - clover), mix(0.008, 0.022, uThickness), cLime);
  float rays = pow(max(0.5 + 0.5 * cos(a * 4.0 + t * 0.6), 0.0001), 6.0) * exp(-r * 0.9);
  col += cGold * rays * 0.72;
  col += vec3(1.0) * exp(-r * 4.5) * 0.65;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ELN16_ORBITAL_CHROME_LOOP = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec3 cMint = mix(vec3(0.26, 0.96, 0.68), proPalette(0.42), 0.30);
  vec3 col = vec3(0.0);
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float rad = 0.24 + fi * 0.085 + 0.04 * sin(a * 3.0 + t * 1.4 + fi);
    float d = abs(r - rad);
    float spec = 0.5 + 0.5 * sin(a * 6.0 - t * 1.8 + fi * 1.2);
    col += mix(vec3(0.18, 0.24, 0.22), mix(cMint, vec3(1.0), spec), 0.75) * (1.0 - smoothstep(0.005, 0.024, d)) * 0.95;
  }
  col += cMint * exp(-r * 3.6) * 0.48;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ELN16_TWISTED_BURN_CAGE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec3 cFire = mix(vec3(1.0, 0.46, 0.08), proPalette(0.08), 0.25);
  vec3 cCore = mix(vec3(1.0, 0.88, 0.34), vec3(1.0), 0.45);
  float cage = abs(sin(a * 5.0 + r * 7.0 - t * 1.4));
  float mask = smoothstep(0.16, 0.62, r) * (1.0 - smoothstep(0.58, 0.92, r));
  vec3 col = mix(vec3(0.12, 0.04, 0.01), cFire, pow(max(cage, 0.0001), 3.0)) * mask * 1.25;
  col += cCore * exp(-r * 3.1) * (0.85 + 0.5 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

export const EXTRA_SHADERS_HTN_ELN = [
  // HTN16 (1080..1095)
  SHADER_HTN16_TRANSFORMER_GATE,
  SHADER_HTN16_BLOCK_STRUCT_TUNNEL,
  SHADER_HTN16_ENERGY_RING_TUNNEL,
  SHADER_HTN16_EQ_TUNNEL_GOLD,
  SHADER_HTN16_FORWARD_CORRIDOR,
  SHADER_HTN16_GLOW_PULSE_PORTAL,
  SHADER_HTN16_HARD_TURNS_CYBER,
  SHADER_HTN16_HYPER_BOX_MATRIX,
  SHADER_HTN16_KNOCK_OUT_CUBE,
  SHADER_HTN16_MOLTEN_VORTEX,
  SHADER_HTN16_OFF_LIMITS_AIRLOCK,
  SHADER_HTN16_TWISTED_LAYERS_HUD,
  SHADER_HTN16_UBER_TUNNEL_PRISM,
  SHADER_HTN16_WHICH_WAY_HALL,
  SHADER_HTN16_DATA_LOAD_SPIN,
  SHADER_HTN16_ENERGY_RING_TECHNO,
  // ELN16 (1096..1111)
  SHADER_ELN16_ARC_LINES_RIBBON,
  SHADER_ELN16_BRAIN_PULSE_WAVES,
  SHADER_ELN16_DISCO_ARC_BURST,
  SHADER_ELN16_DISCO_CUBES_TUNNEL,
  SHADER_ELN16_ELECTRO_STATIC_WEB,
  SHADER_ELN16_FLOW_MOTION_RINGS,
  SHADER_ELN16_HAPPY_RADIAL_COIL,
  SHADER_ELN16_UFO_DUB_BOKEH,
  SHADER_ELN16_ASTRO_FLUX_ORBIT,
  SHADER_ELN16_COSMIC_STRINGS_ARC,
  SHADER_ELN16_ELECTRIC_CONE_PEARL,
  SHADER_ELN16_ELECTRO_ARCS_DIPOLE,
  SHADER_ELN16_ELECTRO_CUBES_TRACK,
  SHADER_ELN16_GEO_FORCE_CLOVER,
  SHADER_ELN16_ORBITAL_CHROME_LOOP,
  SHADER_ELN16_TWISTED_BURN_CAGE
];
