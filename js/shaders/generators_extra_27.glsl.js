/**
 * AETHER-VJ: Extra Shaders Pack 27 — Mega-Banks LIQ16 & CSM16 (Indices 952..983)
 *   - BANK LIQ16 (952..967) [LIQ16]: Liquid Neon, Liquid Mixtures & Chrome Gel Sculptures (16)
 *   - BANK CSM16 (968..983) [CSM16]: Cosmos & Starfields — Nebulosas, Galaxias & Warp Estelar (16)
 */

import { COMMON_GLSL_HEADER } from './common.glsl.js';

// ============================================================================
// BANK LIQ16 (952..967): LIQUID NEON, LIQUID MIXTURES & CHROME GEL SCULPTURES
// ============================================================================

const SHADER_LIQ16_UNDERWATER_GEL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float n1 = proFbm(p * 2.2 + vec2(t * 0.3, -t * 0.2));
  float n2 = proFbm(p * 3.1 + vec2(n1 * 2.0, t * 0.35));
  vec3 cGel = mix(vec3(0.82, 0.18, 0.96), proPalette(0.82), 0.35);
  float spec = pow(max(1.0 - abs(n2 - 0.5) * 2.4, 0.0001), 4.0);
  vec3 col = cGel * (0.35 + 0.65 * n1) + mix(cGel, vec3(0.98), 0.55) * spec * 0.85;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LIQ16_WATER_MESH_BLUE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float n = snoise2D(p * 2.6 + vec2(t * 0.35, -t * 0.25));
  float caustic = pow(max(1.0 - abs(n) * 1.4, 0.0001), 3.0);
  vec3 cWater = mix(vec3(0.14, 0.52, 0.98), proPalette(0.54), 0.30);
  vec3 col = cWater * (0.28 + 0.72 * caustic) + vec3(0.85, 0.95, 1.0) * pow(max(caustic, 0.0001), 3.0) * 0.65;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LIQ16_4D_TOPO_GRID = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float warp = proFbm(p * 2.4 + vec2(t * 0.25, t * 0.18)) * (4.0 + 3.0 * uComplexity);
  float iso = abs(fract(warp) - 0.5);
  vec3 cLine = mix(vec3(0.92), proPalette(0.54), 0.22);
  vec3 col = renderNeonTube(iso, mix(0.015, 0.042, uThickness), cLine) * 0.92;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LIQ16_ALIEN_ELECTRIC = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec2 q = p * rot2D(0.35 * sin(t * 0.4));
  float f = sin(q.x * 8.0 + proFbm(q * 3.0 + t * 0.5) * 6.0);
  float ridge = exp(-abs(f) * 5.0);
  vec3 cBio = mix(vec3(0.32, 0.28, 0.98), proPalette(0.68), 0.35);
  vec3 col = cBio * ridge + vec3(0.94) * pow(max(ridge, 0.0001), 3.0) * 0.55;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LIQ16_CHECKERED_FLOW = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float py = max(abs(p.y) + 0.12, 0.08);
  vec2 uv = vec2(p.x / py, 0.9 / py + t * 1.5);
  uv += vec2(sin(uv.y * 1.2 - t), cos(uv.x * 1.2 + t)) * 0.32;
  float wave = sin(uv.x * 5.0) * cos(uv.y * 5.0);
  float band = exp(-abs(wave) * 4.5);
  vec3 cAqua = mix(vec3(0.24, 0.86, 1.0), proPalette(0.54), 0.30);
  vec3 col = cAqua * band * smoothstep(0.05, 0.28, abs(p.y)) * 1.1;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LIQ16_DIMENSIONAL_RIFT = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float turb = snoise2D(vec2(p.x * 4.0 - t * 1.2, p.y * 3.0)) * 0.09;
  float rift = abs(p.y + turb);
  vec3 cRift = mix(vec3(0.26, 0.54, 1.0), proPalette(0.56), 0.30);
  float beams = exp(-rift * 12.0) * (0.7 + 0.4 * sin(p.x * 14.0 - t * 2.5));
  vec3 col = cRift * (beams + exp(-rift * 28.0) * 1.1) + vec3(0.96) * exp(-rift * 45.0) * 0.85;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LIQ16_GRID_DESTROYER = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float f = proFbm(p * 3.2 + vec2(t * 0.25, -t * 0.22));
  float dIso = abs(fract(f * 5.5) - 0.5);
  vec3 cCyan = mix(vec3(0.22, 0.92, 0.96), proPalette(0.52), 0.30);
  vec3 col = renderNeonTube(dIso, mix(0.015, 0.042, uThickness), cCyan) * (0.65 + 0.45 * sin(length(p) * 4.0 - t));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LIQ16_HONEY_WARP_GOLD = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  float f = proFbm(p * 1.8 + vec2(t * 0.2, -t * 0.15));
  float swirl = sin(f * 8.0 + p.x * 2.0 - t);
  float mask = smoothstep(-0.15, 0.15, swirl);
  float rim = exp(-abs(swirl) * 8.0);
  vec3 cHoney = mix(vec3(0.98, 0.80, 0.10), proPalette(0.14), 0.28);
  vec3 col = mix(vec3(0.03), cHoney, mask) + vec3(0.98) * rim * 0.72;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LIQ16_LIQUID_DREAM_NEON = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float f = proFbm(p * 2.4 + vec2(t * 0.28, t * 0.18));
  float band = sin(f * 10.0 - t * 1.2);
  float edge = exp(-abs(band) * 6.0);
  vec3 c1 = proPalette(0.54);
  vec3 c2 = proPalette(0.84);
  vec3 col = mix(c1, c2, 0.5 + 0.5 * sin(p.y * 3.0 + f * 4.0)) * edge * 1.15;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LIQ16_LIQUID_CURVED_GRID = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  vec2 curved = p * (1.0 + 0.42 * r * r) * (5.5 + floor(uScale * 4.0));
  curved += vec2(sin(curved.y * 0.6 - t), cos(curved.x * 0.6 + t)) * 0.25;
  vec2 f = abs(fract(curved) - 0.5);
  float dGrid = min(f.x, f.y);
  vec3 col = renderNeonTube(dGrid, mix(0.018, 0.045, uThickness), proPalette(0.56)) * 0.95;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LIQ16_NEON_CILIA_FIRE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec2 q = p * rot2D(0.25 * sin(t * 0.5));
  float w = sin(q.x * 7.0 + sin(q.y * 4.0 - t * 1.4) * 1.8) * cos(q.y * 6.0 + t);
  float cilia = exp(-abs(w) * 7.0);
  vec3 cOrange = mix(vec3(1.0, 0.42, 0.08), proPalette(0.10), 0.30);
  vec3 cBlue = mix(vec3(0.16, 0.56, 1.0), proPalette(0.54), 0.30);
  vec3 col = mix(cBlue, cOrange, smoothstep(-0.3, 0.3, sin(q.x * 3.0 + t))) * cilia * 1.15;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LIQ16_AXIS_CHROME_BLOCKS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  vec2 g = p * (3.2 + floor(uScale * 3.0));
  vec2 id = floor(g);
  vec2 f = fract(g) - 0.5;
  float lift = sin(hash21(id) * TAU + t * 1.4);
  float dBox = sdRoundedBox(f - vec2(0.0, lift * 0.12), vec2(0.39), 0.05);
  vec2 grad = vec2(dFdx(dBox), dFdy(dBox));
  vec3 cMint = mix(vec3(0.18, 0.94, 0.46), proPalette(0.38), 0.32);
  vec3 col = shadeBevelShape(dBox, grad, 0.11, cMint * (0.45 + 0.5 * lift), vec3(0.95), 0.90);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LIQ16_BARREL_ROLL_GEL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 cMag = mix(vec3(0.92, 0.18, 0.98), proPalette(0.84), 0.32);
  vec3 cCyan = proPalette(0.54);
  // Niebla de estudio magenta/cian suave para profundidad 3D
  float mist = proFbm(p * 1.4 + vec2(t * 0.10, -t * 0.08));
  vec3 col = mix(cMag, cCyan, smoothstep(-0.9, 0.9, p.x)) * (0.06 + 0.16 * smoothstep(0.2, 0.8, mist));

  // 4 anillos de gel cristalino 3D (2 en segundo plano + 2 protagonistas)
  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    float isFg = step(1.5, fi);
    float pairIdx = mod(fi, 2.0);
    float xOff = mix(0.62, 0.46, isFg);
    vec2 center = vec2((pairIdx - 0.5) * 2.0 * xOff, mix(0.32, 0.14, isFg) * sin(t * (0.8 + 0.25 * isFg) + fi * 1.7));
    vec2 qp = (p - center) * rot2D(t * (0.38 + 0.22 * isFg) * (pairIdx < 0.5 ? 1.0 : -1.0) + fi * 0.6);
    vec2 sz = mix(vec2(0.42, 0.48), vec2(0.29, 0.35), isFg) * (1.0 + 0.04 * uBeatPulse);
    float thick = mix(0.052, 0.072, isFg);
    float dRing = abs(sdRoundedBox(qp, sz, 0.09)) - thick;
    vec2 grad = vec2(dFdx(dRing), dFdy(dRing));
    vec3 ringTint = mix(cMag, cCyan, fract(fi * 0.37 + 0.15));
    float mask = 1.0 - smoothstep(-0.008, 0.010, dRing);
    float alpha = mix(0.55, 0.96, isFg);
    col += ringTint * exp(-max(dRing, 0.0) * 14.0) * mix(0.18, 0.38, isFg);
    vec3 gelCol = shadeBevelShape(dRing, grad, mix(0.045, 0.068, isFg), ringTint, vec3(0.98), 0.94);
    float fresRim = exp(-abs(dRing) * 28.0) * 0.45;
    col = mix(col, gelCol + vec3(0.96) * fresRim, mask * alpha);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LIQ16_CONE_SWING_SILVER = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float g = 2.8 + floor(uScale * 2.5);
  vec2 q = p * g;
  vec2 id = floor(q);
  vec2 f = fract(q) - 0.5;
  float tilt = sin(hash21(id) * TAU + t * 1.5);
  vec2 qp = f * rot2D(tilt);
  float dCone = sdEquilateralTriangle(qp, 0.34);
  vec2 grad = vec2(dFdx(dCone), dFdy(dCone));
  vec3 cSilver = mix(vec3(0.76, 0.80, 0.86), proPalette(0.54), 0.18);
  vec3 col = shadeBevelShape(dCone, grad, 0.10, cSilver, vec3(0.98), 0.92);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LIQ16_CUTOUT_SHELL_VIOLET = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  vec3 cVio = mix(vec3(0.68, 0.22, 0.98), proPalette(0.78), 0.32);
  vec3 col = cVio * exp(-length(p) * 2.4) * 0.65;

  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    vec2 hole = vec2(cos(t * 0.6 + fi * 2.09), sin(t * 0.5 + fi * 2.09)) * 0.36;
    float dOuter = sdRoundedBox(p, vec2(0.85, 0.55), 0.12);
    float dHole = length(p - hole) - 0.24;
    float dWall = max(dOuter, -dHole);
    vec2 grad = vec2(dFdx(dWall), dFdy(dWall));
    col = mix(col, shadeBevelShape(dWall, grad, 0.07, mix(vec3(0.18, 0.14, 0.36), cVio, 0.4), vec3(0.96), 0.88), flatFill(dWall) * 0.55);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LIQ16_GLASS_BEADS_RUBY = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float g = 2.6 + floor(uScale * 2.5);
  vec2 q = p * g + vec2(t * 0.25, 0.0);
  vec2 id = floor(q);
  vec2 f = fract(q) - 0.5;
  float d = sdRoundedBox(f * rot2D(hash21(id) * 0.8 + t * 0.2), vec2(0.36, 0.28), 0.16);
  vec2 grad = vec2(dFdx(d), dFdy(d));
  vec3 cRuby = mix(vec3(0.98, 0.24, 0.08), proPalette(0.08), 0.28);
  vec3 col = shadeBevelShape(d, grad, 0.12, cRuby, vec3(1.0, 0.92, 0.36), 0.94);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK CSM16 (968..983): COSMOS & STARFIELDS — NEBULOSAS, GALAXIAS & WARP
// ============================================================================

const SHADER_CSM16_ARMAGGEDON_COMET = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec2 head = vec2(-0.18, -0.06) + 0.04 * vec2(sin(t * 0.9), cos(t * 0.7));
  vec2 q = (p - head) * rot2D(-0.46);
  float rHead = length(q);
  float orbR = 0.21 * mix(0.85, 1.15, uScale);

  vec3 cCore = mix(vec3(1.0, 0.88, 0.52), proPalette(0.12), 0.22);
  vec3 cFire = mix(vec3(1.0, 0.34, 0.05), proPalette(0.06), 0.28);
  vec3 cSmoke = proPalette(0.76);

  // Fondo estelar profundo sutil
  vec2 sp = p * 22.0 + vec2(t * 0.8, 0.0);
  float star = smoothstep(0.90, 0.99, hash21(floor(sp))) * exp(-length(fract(sp) - 0.5) * 9.0);
  vec3 col = cSmoke * 0.06 + vec3(0.95, 0.92, 0.98) * star * 0.55;

  // Cola de plasma turbulenta multicapa con fade suave (sin step duro)
  float tailStart = smoothstep(-0.16, 0.16, q.x);
  float spread = mix(5.2, 2.1, clamp(q.x * 0.65, 0.0, 1.0));
  float n1 = proFbm(vec2(q.x * 2.0 - t * 1.5, q.y * 4.2));
  float n2 = proFbm(vec2(q.x * 4.4 - t * 2.6, q.y * 8.5 + 3.1));
  float tailEnv = exp(-abs(q.y) * spread) * tailStart * exp(-max(q.x, 0.0) * 0.78);
  col += mix(cSmoke, cFire, smoothstep(0.15, 0.75, n1)) * tailEnv * (0.45 + 0.90 * n1 + 0.45 * n2) * (0.90 + 0.22 * uBeatPulse);

  // Chispas de brasas arrastradas por la estela
  vec2 ep = vec2(q.x * 6.5 - t * 3.8, q.y * 9.0);
  float ember = smoothstep(0.82, 0.96, hash21(floor(ep))) * exp(-length(fract(ep) - 0.5) * 8.5) * tailEnv * 1.4;
  col += cCore * ember;

  // Núcleo del cometa 3D incandescente con corona Fresnel anti-aliased
  float orbMask = 1.0 - smoothstep(orbR - 0.018, orbR + 0.018, rHead);
  float rC = min(rHead, orbR * 0.999);
  float z = sqrt(max(orbR * orbR - rC * rC, 0.0001));
  vec3 n = normalize(vec3(q, z));
  float lava = proFbm(n.xy * 5.0 + vec2(-t * 1.2, t * 0.6));
  float fres = pow(max(1.0 - max(n.z, 0.0), 0.0001), 2.1);
  vec3 orbCol = mix(vec3(0.24, 0.06, 0.03), cFire, smoothstep(0.22, 0.78, lava)) + cCore * fres * 1.15;
  col += cFire * exp(-max(rHead - orbR, 0.0) * 7.5) * (0.85 + 0.30 * uBeatPulse);
  col = mix(col, orbCol, orbMask);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CSM16_CELESTIAL_BLUE_ORB = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  float r = length(p);
  float R = 0.40 + 0.08 * uScale;
  vec3 cIce = mix(vec3(0.18, 0.68, 1.0), proPalette(0.54), 0.30);
  float atm = exp(-abs(r - R) * 12.0) * (0.85 + 0.4 * proFbm(p * 3.5 + t * 0.4));
  vec3 col = cIce * atm;
  if (r <= R) {
    float z = sqrt(max(R * R - r * r, 0.0001));
    vec3 n = normalize(vec3(p, z));
    float f = proFbm(n.xy * 3.0 + vec2(t * 0.2, 0.0));
    col += cIce * (0.25 + 0.65 * f) * pow(max(1.0 - n.z, 0.0001), 1.4);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CSM16_ICE_COMET_TAIL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec2 head = vec2(0.24, -0.06);
  vec2 q = (p - head) * rot2D(0.38);
  float rHead = length(q);
  vec3 cIce = mix(vec3(0.32, 0.88, 1.0), proPalette(0.52), 0.28);
  float tailN = proFbm(vec2(q.x * 2.5 + t * 1.6, q.y * 4.0));
  float tail = exp(-abs(q.y) * (5.2 - 2.0 * clamp(-q.x, 0.0, 1.0))) * (1.0 - smoothstep(-0.08, 0.18, q.x)) * exp(min(q.x, 0.18) * 0.85);
  vec3 col = cIce * (tail * (0.45 + 0.9 * tailN) + exp(-rHead * 6.5) * 1.25);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CSM16_COSMIC_FIREFLIES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec2 polar = vec2(a / TAU * 32.0, 0.8 / max(r, 0.05) - t * 2.2);
  vec2 cid = floor(polar);
  vec2 f = fract(polar) - 0.5;
  float fly = step(0.68, hash21(cid)) * exp(-length(f * vec2(1.0, 0.45)) * 8.0);
  vec3 col = mix(vec3(0.86, 0.96, 0.65), proPalette(hash21(cid)), 0.45) * fly * smoothstep(0.05, 0.35, r) * 1.2;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CSM16_EAGLE_NEBULA_GOLD = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.36;
  float f1 = proFbm(p * 2.1 + vec2(t * 0.14, -t * 0.10));
  float f2 = proFbm(p * 4.2 + vec2(f1 * 1.6, t * 0.18));
  vec3 cDust = mix(vec3(0.92, 0.56, 0.14), proPalette(0.14), 0.30);
  vec3 cCore = proPalette(0.56);
  vec3 col = mix(cCore * 0.25, cDust, smoothstep(0.25, 0.78, f1)) * (0.45 + 0.85 * f2);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CSM16_GRAVITY_WELL_GALAXY = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float r = length(p);
  float a = atan(p.y, p.x);
  float spiral = a + 3.8 * log(max(r, 0.05)) - t * 0.85;
  float arms = pow(max(0.5 + 0.5 * cos(spiral * 3.0), 0.0001), 2.5);
  float stars = step(0.55, hash21(floor(vec2(spiral * 8.0, r * 28.0))));
  vec3 cArm = mix(proPalette(0.08), proPalette(0.16), arms);
  vec3 col = cArm * arms * exp(-r * 1.6) * (0.55 + 0.75 * stars) + vec3(0.98) * exp(-r * 5.5);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CSM16_HELIX_NEBULA_EYE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.38;
  float r = length(p);
  float noise = proFbm(p * 3.4 + vec2(t * 0.15, -t * 0.12));
  float ringR = 0.44 + 0.08 * noise;
  float shell = exp(-abs(r - ringR) * 8.5);
  vec3 cInner = mix(vec3(0.18, 0.68, 1.0), proPalette(0.54), 0.30);
  vec3 cOuter = mix(vec3(0.98, 0.28, 0.12), proPalette(0.06), 0.30);
  vec3 col = cOuter * shell + cInner * exp(-r * 3.2) * (0.55 + 0.45 * noise);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CSM16_ASTEROID_BELT_GLOW = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  vec2 qp = p * rot2D(-0.28);
  float band = exp(-abs(qp.y + 0.14 * sin(qp.x * 2.0)) * 4.5);
  vec3 col = proPalette(0.54) * band * 0.65 + vec3(0.95) * exp(-length(qp - vec2(0.0, 0.18)) * 5.5);

  for (int i = 0; i < 14; i++) {
    float fi = float(i);
    float x = fract(fi * 0.071 + t * (0.08 + 0.05 * hash11(fi))) * 2.4 - 1.2;
    float y = (hash11(fi * 3.7) - 0.5) * 0.55;
    float rockR = 0.03 + 0.04 * hash11(fi * 9.1);
    float d = length(qp - vec2(x, y)) - rockR;
    col = mix(col, vec3(0.04, 0.05, 0.07), flatFill(d));
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CSM16_ASTRAL_FLOW_WARP = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec2 g = p * vec2(1.0, 16.0);
  float row = floor(g.y);
  float fy = abs(fract(g.y) - 0.5);
  float starPos = fract(p.x * 0.6 - t * (0.35 + 0.45 * hash11(row)) + hash11(row * 2.3));
  float trail = exp(-fy * 12.0) * smoothstep(0.0, 0.5, starPos) * exp(-(1.0 - starPos) * 4.0);
  vec3 col = proPalette(0.76) * trail * 1.15;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CSM16_BIPOLAR_NEBULA = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.38;
  float n = proFbm(p * 2.8 + vec2(t * 0.14, 0.0));
  vec2 p1 = vec2(-0.36, 0.04);
  vec2 p2 = vec2( 0.36, -0.04);
  vec3 cBlue = proPalette(0.54);
  vec3 cMag = proPalette(0.84);
  float g1 = exp(-length(p - p1) * 4.2);
  float g2 = exp(-length(p - p2) * 4.2);
  vec3 col = (cBlue * g1 + cMag * g2 + cBlue * n * 0.25) * 1.2;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CSM16_COSMIC_RAYS_SHOWER = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec2 q = p - vec2(0.0, 0.78);
  float a = atan(q.y, q.x);
  float rays = pow(max(0.5 + 0.5 * sin(a * 28.0 + t * 0.5), 0.0001), 2.5);
  float stars = step(0.95, hash21(floor(p * 36.0)));
  vec3 cRose = mix(vec3(0.94, 0.42, 0.54), proPalette(0.08), 0.30);
  vec3 col = cRose * rays * exp(-length(q) * 1.1) + vec3(0.95) * stars * 0.75;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CSM16_DARK_MATTER_RING = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  vec2 c = p - vec2(-0.32, 0.06);
  float r = length(c);
  float R = 0.28 + 0.06 * uScale;
  float nebula = proFbm(p * 2.5 + vec2(t * 0.12, -t * 0.08));
  vec3 col = proPalette(0.76) * nebula * 0.65;
  col = mix(col, vec3(0.015), flatFill(r - R));
  col += vec3(0.95) * exp(-abs(r - R) * 24.0) * 0.85;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CSM16_GALAXY_SPIN_CORE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec2 qp = p * rot2D(0.25);
  qp.y *= 1.45;
  float r = length(qp);
  float a = atan(qp.y, qp.x);
  float arms = pow(max(0.5 + 0.5 * cos(a * 2.0 + r * 7.0 - t * 1.2), 0.0001), 2.0);
  float haze = proFbm(qp * 4.0 - t * 0.3);
  vec3 cIce = mix(vec3(0.28, 0.76, 0.98), proPalette(0.54), 0.30);
  vec3 col = cIce * arms * exp(-r * 2.2) * (0.55 + 0.55 * haze) + vec3(1.0, 0.96, 0.82) * exp(-r * 5.2);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CSM16_GLITTER_BASH_STARS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 col = proPalette(0.74) * proFbm(p * 2.4 + t * 0.1) * 0.28;

  for (int i = 0; i < 16; i++) {
    float fi = float(i);
    vec2 pos = vec2((hash11(fi * 3.1) - 0.5) * 2.2, (hash11(fi * 7.7) - 0.5) * 1.4);
    vec2 qp = p - pos;
    float tw = 0.5 + 0.5 * sin(t * 2.6 + fi * 1.7);
    float flare = exp(-min(abs(qp.x), abs(qp.y)) * 36.0) * exp(-length(qp) * 6.5);
    col += vec3(0.95) * (exp(-length(qp) * 22.0) + flare) * tw;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CSM16_INFRARED_HYPERWARP = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.52;
  float r = length(p);
  float a = atan(p.y, p.x);
  float streaks = fract(0.9 / max(r, 0.05) + t * 2.4 + hash11(floor((a + PI) / TAU * 42.0)));
  float fa = abs(fract((a + PI) / TAU * 42.0) - 0.5);
  float beam = exp(-fa * 16.0) * smoothstep(0.1, 0.35, streaks) * (1.0 - smoothstep(0.4, 0.9, streaks));
  vec3 cInfra = mix(vec3(1.0, 0.38, 0.06), proPalette(0.08), 0.28);
  vec3 col = cInfra * beam * smoothstep(0.06, 0.32, r) * 1.25;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CSM16_SOLAR_REACTION_CORE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  float f = proFbm(p * 3.0 + vec2(cos(t), sin(t)) * 0.4);
  vec3 cAmber = mix(vec3(1.0, 0.46, 0.04), proPalette(0.10), 0.28);
  vec3 col = cAmber * exp(-r * (2.2 - 0.8 * f)) * (0.65 + 0.65 * f) + vec3(1.0, 0.92, 0.58) * exp(-r * 5.0);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

export const EXTRA_SHADERS_LIQ_CSM = [
  SHADER_LIQ16_UNDERWATER_GEL,
  SHADER_LIQ16_WATER_MESH_BLUE,
  SHADER_LIQ16_4D_TOPO_GRID,
  SHADER_LIQ16_ALIEN_ELECTRIC,
  SHADER_LIQ16_CHECKERED_FLOW,
  SHADER_LIQ16_DIMENSIONAL_RIFT,
  SHADER_LIQ16_GRID_DESTROYER,
  SHADER_LIQ16_HONEY_WARP_GOLD,
  SHADER_LIQ16_LIQUID_DREAM_NEON,
  SHADER_LIQ16_LIQUID_CURVED_GRID,
  SHADER_LIQ16_NEON_CILIA_FIRE,
  SHADER_LIQ16_AXIS_CHROME_BLOCKS,
  SHADER_LIQ16_BARREL_ROLL_GEL,
  SHADER_LIQ16_CONE_SWING_SILVER,
  SHADER_LIQ16_CUTOUT_SHELL_VIOLET,
  SHADER_LIQ16_GLASS_BEADS_RUBY,
  SHADER_CSM16_ARMAGGEDON_COMET,
  SHADER_CSM16_CELESTIAL_BLUE_ORB,
  SHADER_CSM16_ICE_COMET_TAIL,
  SHADER_CSM16_COSMIC_FIREFLIES,
  SHADER_CSM16_EAGLE_NEBULA_GOLD,
  SHADER_CSM16_GRAVITY_WELL_GALAXY,
  SHADER_CSM16_HELIX_NEBULA_EYE,
  SHADER_CSM16_ASTEROID_BELT_GLOW,
  SHADER_CSM16_ASTRAL_FLOW_WARP,
  SHADER_CSM16_BIPOLAR_NEBULA,
  SHADER_CSM16_COSMIC_RAYS_SHOWER,
  SHADER_CSM16_DARK_MATTER_RING,
  SHADER_CSM16_GALAXY_SPIN_CORE,
  SHADER_CSM16_GLITTER_BASH_STARS,
  SHADER_CSM16_INFRARED_HYPERWARP,
  SHADER_CSM16_SOLAR_REACTION_CORE
];
