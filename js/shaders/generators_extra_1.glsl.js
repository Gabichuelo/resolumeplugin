/**
 * AETHER-VJ: Extra Shaders Pack 1 — Banks P..T (Indices 120..159)
 *   - BANK P (120..127) [NEO]: Neón & Espejos Infinitos
 *   - BANK Q (128..135) [LAS]: Láseres 3D & Abanicos de Escenario
 *   - BANK R (136..143) [CYB]: Túneles Cyber & Portales 3D
 *   - BANK S (144..151) [PRZ]: Prismas & Figuras 3D Color
 *   - BANK T (152..159) [DOT]: Juegos de Puntos, Esferas & Matrices LED
 */

import { COMMON_GLSL_HEADER } from './common.glsl.js';

// ============================================================================
// BANK P (120..127) [NEO]: NEÓN & ESPEJOS INFINITOS
// ============================================================================

const SHADER_NEO_INFINITY_MIRROR = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.24;
  float zoom = mix(0.85, 1.45, uScale);
  vec2 q = p * zoom;
  vec3 col = vec3(0.0);
  const int MIRRORS = 10;
  float w = mix(0.007, 0.024, uThickness);
  for (int i = 0; i < MIRRORS; i++) {
    float fi = float(i);
    float z = fract(fi / float(MIRRORS) + t * 0.35);
    float rad = 0.06 * exp(z * 2.9);
    float twist = sin(t * 0.8 + fi * 0.35) * (0.12 + uChaos * 0.28) * (1.0 - z);
    vec2 rp = (q - vec2(sin(t * 0.5) * 0.08 * (1.0 - z), 0.0)) * rot2D(twist);
    float d = sdRoundedBox(rp, vec2(rad * 1.15, rad * 0.82), rad * 0.14);
    float dRefl = sdRoundedBox(rp * 1.06, vec2(rad * 1.15, rad * 0.82), rad * 0.14);
    float fade = smoothstep(0.05, 0.25, z) * smoothstep(1.0, 0.82, z);
    vec3 cNeon = proPalette(fract(z * 0.55 + t * 0.10));
    col += renderNeonTube(d, w * (0.4 + 0.7 * z), cNeon) * fade * 0.85;
    col += cNeon * exp(-abs(dRefl) * 14.0) * fade * 0.22;
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_NEO_WET_ARCH_HALL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.28;
  float horizonY = -0.18;
  bool isFloor = (p.y < horizonY);
  vec2 rp = p;
  if (isFloor) {
    float dy = horizonY - p.y;
    float ripple = sin(dy * 42.0 - t * 3.8 + sin(p.x * 12.0 + t)) * 0.016 * min(dy * 2.5, 1.0);
    rp = vec2(p.x + ripple, horizonY + dy * 1.15);
  }
  rp.y -= horizonY + 0.36;
  vec3 col = vec3(0.0);
  const int ARCHES = 8;
  float w = mix(0.008, 0.025, uThickness);
  for (int i = 0; i < ARCHES; i++) {
    float fi = float(i);
    float z = fract(fi / float(ARCHES) + t * 0.30);
    float sc = 0.14 * exp(z * 2.5) * mix(0.85, 1.25, uScale);
    vec2 ap = rp;
    ap.y = max(ap.y, 0.0);
    float dCircleTop = length(vec2(ap.x, rp.y - 0.15 * sc)) - 0.45 * sc;
    float dLegs = abs(abs(rp.x) - 0.45 * sc);
    float dArch = (rp.y > 0.15 * sc) ? dCircleTop : min(dLegs, max(rp.y - 0.15 * sc, -0.55 * sc - rp.y));
    float clipBot = step(-0.55 * sc, rp.y);
    float fade = smoothstep(0.04, 0.22, z) * smoothstep(1.0, 0.85, z) * clipBot;
    vec3 cArch = proPalette(fract(z * 0.4 + fi * 0.08 + t * 0.06));
    col += renderNeonTube(abs(dArch), w * (0.4 + 0.6 * z), cArch) * fade;
  }
  if (isFloor) {
    float floorFade = exp(-(horizonY - p.y) * 3.2) * 0.55;
    col *= floorFade;
    col += proPalette(0.55) * exp(-abs(p.y - horizonY) * 45.0) * 0.45;
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_NEO_CROSSED_TUBES_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.30;
  float spacing = mix(0.32, 0.16, uScale);
  vec3 col = vec3(0.0);
  int lbm = resolveLineBeatMode(true);
  for (int layer = 0; layer < 2; layer++) {
    float fl = float(layer);
    float dir = (layer == 0) ? 1.0 : -1.0;
    vec2 qp = p * rot2D(0.55 * dir + sin(t * 0.35 + fl) * 0.18);
    float coord = qp.x / spacing + t * dir * 0.65;
    float id = floor(coord + 0.5);
    float fx = fract(coord + 0.5) - 0.5;
    float dTube = abs(fx) * spacing;
    float dSh = abs(fx - 0.09) * spacing;
    float w = mix(0.006, 0.026, uThickness);
    float occ = smoothstep(w * 3.2, w * 0.8, dSh) * 0.55;
    vec3 tubeCol = (lbm == 1 || lbm == 2) ? beatAltColor(id + fl) : proPalette(fract(id * 0.14 + fl * 0.45 + t * 0.04));
    if (layer == 1) col *= (1.0 - occ);
    col += renderNeonTube(dTube, w, tubeCol) * (0.72 + 0.25 * uBeatPulse);
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_NEO_MIRROR_DIAMONDS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.25;
  vec3 col = vec3(0.0);
  float prog = t * 0.7 + uComplexity * 2.5;
  const float eps = 0.004;
  const int N = 9;
  for (int i = 0; i < N; i++) {
    float fi = float(i);
    float z = fract(fi / float(N) + t * 0.28);
    float r = 0.06 * exp(z * 2.95) * mix(0.85, 1.35, uScale);
    float ph = prog + fi * 0.2;
    vec2 qp = p * rot2D(sin(t * 0.45 + fi * 0.3) * 0.35);
    float d = sdMorphProg(qp, r, ph);
    float dBand = abs(d) - mix(0.014, 0.038, uThickness) * (0.4 + 0.75 * z);
    float dx = abs(sdMorphProg(qp + vec2(eps, 0.0), r, ph)) - abs(d);
    float dy = abs(sdMorphProg(qp + vec2(0.0, eps), r, ph)) - abs(d);
    float fade = smoothstep(0.04, 0.22, z) * smoothstep(1.0, 0.82, z);
    vec3 c = proPalette(fract(z * 0.5 + fi * 0.11));
    vec3 cAcc = proPalette(fract(z * 0.5 + fi * 0.11 + 0.42));
    // Soft ambient occlusion halo strictly beneath this crystalline frame
    col *= (1.0 - smoothstep(0.06, -0.01, dBand) * 0.40 * fade);
    col += shadeBevelShape(dBand, vec2(dx, dy) / eps, 0.018, c * 0.75, cAcc, 0.8) * fade;
    col += renderNeonTube(d, mix(0.004, 0.015, uThickness), c) * fade * 0.72;
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_NEO_STAIRCASE_GLOW = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.26;
  vec3 col = vec3(0.0);
  // Pintar de atras (z=1) hacia adelante (z=0) para oclusion 3D limpia
  for (int i = 7; i >= 0; i--) {
    float fi = float(i);
    float z = fract(fi / 8.0 - t * 0.32);
    float yTop = mix(-0.75, 0.85, z);
    float wStep = mix(0.95, 0.22, z) * mix(0.85, 1.25, uScale);
    float hStep = 0.060 * (1.12 - 0.38 * z);
    float swayX = sin(t + fi * 0.4) * 0.06 * uChaos;
    vec2 sp = p - vec2(swayX, yTop);
    float dStep = sdRoundedBox(sp, vec2(wStep, hStep), 0.012);
    float dLip = abs(sp.y - hStep * 0.85) + step(wStep, abs(sp.x)) * 2.0;
    vec3 cStep = proPalette(fract(fi * 0.14 + t * 0.05));
    vec3 cAcc = proPalette(fract(fi * 0.14 + 0.48));

    // Sombra bajo el escalon proyectada sobre el escalon inferior
    float dUnder = sdBox2D(p - vec2(swayX, yTop - hStep * 1.45), vec2(wStep * 0.98, hStep * 0.65));
    float underShadow = smoothstep(0.04, -0.02, dUnder) * 0.58;
    col *= (1.0 - underShadow * (1.0 - flatFill(dStep)));

    vec2 grad = vec2(sp.x, sp.y * 1.4);
    float depthDim = mix(0.95, 0.32, z);
    vec3 stepBody = shadeBevelShape(dStep, grad, 0.024, cStep * 0.46, cAcc, 0.65) * depthDim;
    float fillMask = flatFill(dStep);
    col = mix(col, stepBody, fillMask);
    col += renderNeonTube(dLip, mix(0.004, 0.015, uThickness), cStep) * smoothstep(1.0, 0.05, z) * 0.95;
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_NEO_GEODESIC_DOME = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.28;
  float rad = mix(0.62, 0.92, uScale);
  float r = length(p);
  vec3 col = vec3(0.0);
  if (r < rad) {
    float z = sqrt(max(rad * rad - r * r, 0.0001));
    vec3 sp = normalize(vec3(p.x, p.y, z));
    float ca = cos(t * 0.65), sa = sin(t * 0.65);
    sp.xz = mat2(ca, -sa, sa, ca) * sp.xz;
    float cb = cos(t * 0.35), sb = sin(t * 0.35);
    sp.yz = mat2(cb, -sb, sb, cb) * sp.yz;
    float latLines = abs(fract(sp.y * (4.0 + uComplexity * 6.0)) - 0.5);
    float lonLines = abs(fract((atan(sp.z, sp.x) / TAU) * (6.0 + uComplexity * 8.0)) - 0.5);
    float gridD = min(latLines, lonLines * max(length(sp.xz), 0.15));
    float lw = mix(0.015, 0.06, uThickness);
    float rim = exp(-abs(r - rad) * 28.0) * 0.55;
    vec3 cDome = proPalette(fract(sp.y * 0.4 + t * 0.08));
    col += renderNeonTube(gridD, lw, cDome) * (0.45 + 0.55 * z / rad);
    col += proPalette(0.55) * rim;
  } else {
    float aura = exp(-(r - rad) * 14.0) * 0.42;
    col += proPalette(0.55) * aura;
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_NEO_DOUBLE_FRAME_BEAT = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.26;
  vec3 col = vec3(0.0);
  float swap = beatSwapFactor();
  const int RINGS = 7;
  for (int i = 0; i < RINGS; i++) {
    float fi = float(i);
    float z = fract(fi / float(RINGS) + t * 0.25);
    float sx = 0.08 * exp(z * 2.7) * mix(0.9, 1.2, uScale);
    float sy = sx * 0.72;
    float w = mix(0.005, 0.025, uThickness);
    vec2 ap = abs(p);
    float dH = abs(ap.y - sy) + step(sx, ap.x) * 2.0;
    float dV = abs(ap.x - sx) + step(sy, ap.y) * 2.0;
    float fade = smoothstep(0.04, 0.22, z) * smoothstep(1.0, 0.85, z);
    vec3 c1 = mix(proPalette(0.12), proPalette(0.62), swap);
    vec3 c2 = mix(proPalette(0.62), proPalette(0.12), swap);
    col += renderNeonTube(dH, w, c1) * fade;
    col += renderNeonTube(dV, w, c2) * fade;
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_NEO_SCULPT_RIBBONS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.34;
  // Fondo terciopelo oscuro con degradado suave para profundidad
  vec3 col = mix(proPalette(0.68), proPalette(0.12), smoothstep(-1.0, 1.0, p.y)) * 0.06;
  float w = mix(0.010, 0.034, uThickness);
  float num = 5.0 + floor(uComplexity * 4.0);
  for (int i = 0; i < 9; i++) {
    float fi = float(i);
    if (fi >= num) break;
    float phase = fi / max(num, 1.0);
    float freq = 1.65 + fi * 0.22 + uScale * 0.45;
    float yCurve = (0.42 * sin(p.x * freq - t + fi * 0.82) + 0.12 * cos(p.x * freq * 1.9 + t * 0.65 - fi)) * (0.72 + 0.28 * cos(t * 0.32 + fi * 0.45));
    float dy = p.y - yCurve;
    float d = abs(dy);
    float depth = 0.55 + 0.45 * sin(t * 0.5 + fi * 1.1);
    vec3 cRib = proPalette(fract(fi * 0.14 + p.x * 0.16 + t * 0.05));
    // Cuerpo sedoso translúcido con brillo especular superior en cada cinta 3D
    float silkBody = exp(-d * 6.8) * (0.28 + 0.20 * smoothstep(-0.18, 0.18, dy));
    float crest = exp(-abs(dy - 0.022) * 38.0) * 0.42;
    col += cRib * (silkBody * depth + crest) * (0.85 + 0.25 * uBeatPulse);
    col += renderNeonTube(d, w * (0.68 + 0.32 * depth), mix(cRib, vec3(1.0), 0.18)) * (0.58 + 0.32 * depth);
    // Resplandor ambiental en el borde inferior para efecto volumétrico
    col += proPalette(fract(phase + 0.35)) * exp(-max(-dy, 0.0) * 14.0) * (1.0 - smoothstep(-0.02, 0.06, dy)) * 0.10;
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK Q (128..135) [LAS]: LÁSERES 3D & ABANICOS DE ESCENARIO
// ============================================================================

const SHADER_LAS_DUAL_FAN_CROSS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.36;
  vec3 col = vec3(0.0);
  float rays = floor(6.0 + uComplexity * 8.0);
  float w = mix(0.003, 0.018, uThickness);
  for (int s = 0; s < 2; s++) {
    float signX = (s == 0) ? -1.0 : 1.0;
    vec2 orig = vec2(signX * (0.72 + 0.15 * sin(t * 0.4)), 0.96);
    vec2 rel = p - orig;
    float ang = atan(rel.x, -rel.y) + sin(t * 0.75) * 0.35 * signX;
    float dist = length(rel);
    float sector = fract(ang * rays / PI + 0.5) - 0.5;
    float dRay = abs(sector) * dist * (PI / rays);
    float coneMask = smoothstep(0.95, 0.55, abs(atan(rel.x, -rel.y)));
    vec3 cLas = (s == 0) ? proPalette(0.14) : proPalette(0.60);
    col += cLas * (exp(-dRay / max(w, 0.002)) * 0.85 + smoothstep(w * 0.9, w * 0.2, dRay) * 0.5) * coneMask * exp(-dist * 0.55);
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LAS_PYRAMID_CAGE_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.34;
  float sc = mix(0.55, 0.92, uScale);
  float angY = t * 0.75;
  vec3 apex = vec3(0.0, 0.65 * sc, 0.0);
  vec2 b0 = vec2(cos(angY), sin(angY)) * sc * 0.75;
  vec2 b1 = vec2(-sin(angY), cos(angY)) * sc * 0.75;
  vec2 b2 = -b0;
  vec2 b3 = -b1;
  float yBase = -0.45 * sc;
  vec2 pA = apex.xy / (2.0 + 0.25 * sin(t));
  vec2 q0 = vec2(b0.x, yBase + b0.y * 0.38);
  vec2 q1 = vec2(b1.x, yBase + b1.y * 0.38);
  vec2 q2 = vec2(b2.x, yBase + b2.y * 0.38);
  vec2 q3 = vec2(b3.x, yBase + b3.y * 0.38);
  float dMin = min(min(sdSegment(p, pA, q0), sdSegment(p, pA, q1)), min(sdSegment(p, pA, q2), sdSegment(p, pA, q3)));
  float dBase = min(min(sdSegment(p, q0, q1), sdSegment(p, q1, q2)), min(sdSegment(p, q2, q3), sdSegment(p, q3, q0)));
  float w = mix(0.004, 0.022, uThickness);
  vec3 col = renderNeonTube(dMin, w, proPalette(0.18)) + renderNeonTube(dBase, w * 0.85, proPalette(0.65));
  col += proPalette(0.40) * exp(-length(p - pA) * 6.0) * (0.35 + 0.25 * uBeatPulse);
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LAS_BEAT_CURTAIN = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.38;
  float cols = floor(6.0 + uScale * 14.0);
  float tilt = sin(t * 0.45) * 0.18;
  vec2 q = p * rot2D(tilt);
  float coord = q.x * cols * 0.5;
  float id = floor(coord + 0.5);
  float fx = abs(fract(coord + 0.5) - 0.5);
  float w = mix(0.008, 0.085, uThickness);
  float pulse = 0.55 + 0.45 * sin(t * 1.4 + id * 0.55);
  float dBeam = fx / (cols * 0.5);
  vec3 cLas = beatAltColor(id);
  float fog = exp(-abs(q.y) * 0.65) * 0.25;
  vec3 col = renderNeonTube(dBeam, w * 0.25, cLas) * pulse + cLas * fog * smoothstep(0.25, 0.0, fx);
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LAS_HORIZON_SHEET = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 col = vec3(0.0);
  float w = mix(0.006, 0.028, uThickness);
  for (int i = 0; i < 8; i++) {
    float fi = float(i);
    float wave = 0.14 * sin(p.x * (2.2 + fi * 0.35) - t * 1.5 + fi * 0.85) * cos(p.x * 1.2 + t * 0.45);
    float baseLine = (fi - 3.5) * 0.12 * mix(0.55, 1.35, uScale);
    float d = abs(p.y - (wave + baseLine));
    vec3 c = proPalette(fract(fi * 0.13 + p.x * 0.10 + t * 0.05));
    col += renderNeonTube(d, w * 0.52, c) * (0.48 + 0.42 * uBeatPulse);
  }
  col = col / (1.0 + col * 0.38);
  vec3 color = proStageFinish(col, vUv);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LAS_QUAD_CANNONS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.38;
  vec3 col = vec3(0.0);
  float w = mix(0.004, 0.020, uThickness);
  for (int c = 0; c < 4; c++) {
    float sx = (c == 0 || c == 2) ? -1.05 : 1.05;
    float sy = (c < 2) ? 0.92 : -0.92;
    vec2 orig = vec2(sx, sy);
    vec2 tgt = vec2(sin(t * 0.7 + float(c) * 1.57) * 0.45, cos(t * 0.55 + float(c) * 1.57) * 0.35);
    vec2 dir = normalize(tgt - orig);
    vec2 perp = vec2(-dir.y, dir.x);
    float d1 = abs(dot(p - orig, perp));
    float d2 = abs(dot(p - orig, perp * rot2D(0.18 + 0.1 * sin(t))));
    float d3 = abs(dot(p - orig, perp * rot2D(-0.18 - 0.1 * sin(t))));
    float dMin = min(d1, min(d2, d3));
    vec3 cCanon = proPalette(fract(float(c) * 0.25 + t * 0.08));
    col += renderNeonTube(dMin, w, cCanon) * exp(-length(p - orig) * 0.35);
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LAS_VOLUMETRIC_STAR = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.32;
  float r = length(p);
  float a = atan(p.y, p.x) + t * 0.35;
  float beams = floor(8.0 + uComplexity * 16.0);
  float sector = abs(fract(a * beams / TAU) - 0.5);
  float dBeam = sector * r * (TAU / beams);
  float haze = smoothstep(0.45, 0.0, sector) * exp(-r * 1.1) * 0.28;
  vec3 cLas = proPalette(fract(floor(a * beams / TAU) * 0.14 + t * 0.05));
  float w = mix(0.003, 0.018, uThickness);
  vec3 col = renderNeonTube(dBeam, w, cLas) * smoothstep(0.05, 0.22, r) + cLas * haze;
  col += proPalette(0.15) * exp(-r * 6.5) * (0.45 + 0.35 * uBeatPulse);
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LAS_OCTAGON_TUNNEL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.30;
  vec3 col = vec3(0.0);
  const int RINGS = 10;
  for (int i = 0; i < RINGS; i++) {
    float fi = float(i);
    float z = fract(fi / float(RINGS) + t * 0.32);
    float rad = 0.05 * exp(z * 3.1) * mix(0.85, 1.3, uScale);
    vec2 qp = p * rot2D(t * 0.25 + fi * 0.22);
    vec2 ap = abs(qp);
    float dOct = max(max(ap.x, ap.y), (ap.x + ap.y) * 0.7071) - rad;
    float fade = smoothstep(0.04, 0.22, z) * smoothstep(1.0, 0.84, z);
    vec3 c = proPalette(fract(z * 0.55 + fi * 0.09));
    col += renderNeonTube(abs(dOct), mix(0.004, 0.020, uThickness), c) * fade;
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LAS_NODE_LOCK_GRID = `${COMMON_GLSL_HEADER}
vec2 plexusNode135(vec2 cid, float t, float layerIdx) {
  float h1 = hash21(cid + vec2(layerIdx * 17.3, 5.1));
  float h2 = hash21(cid * 1.37 + vec2(9.7, layerIdx * 23.1));
  return cid + 0.5 + 0.34 * vec2(sin(t * (0.75 + h1 * 0.55) + h2 * TAU), cos(t * (0.65 + h2 * 0.55) + h1 * TAU));
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;

  vec3 cBeam = proPalette(0.20);
  vec3 cNode = proPalette(0.66);
  float haze = proFbm(vec2(p.x * 1.8 - t * 0.2, p.y * 1.8 + t * 0.15));
  vec3 col = mix(cNode, cBeam, haze) * 0.08 * exp(-dot(p, p) * 0.45);

  float baseDensity = mix(2.2, 4.2, uScale);
  float lineW = mix(0.004, 0.014, uThickness);

  // Dos planos paralelos de constelación láser 3D conectados por segmentos y nodos con mira
  for (int l = 0; l < 2; l++) {
    float fl = float(l);
    float layerScale = baseDensity * (1.0 + fl * 0.55);
    vec2 lp = p * rot2D(t * 0.08 * (fl < 0.5 ? 1.0 : -1.0) + fl * 0.45) * layerScale + vec2(t * (0.22 - fl * 0.12), -t * 0.14);
    vec2 baseCid = floor(lp);
    float depthGain = (fl < 0.5) ? 1.0 : 0.48;
    vec3 layerColA = mix(cBeam, cNode, fl * 0.35);
    vec3 layerColB = mix(cNode, cBeam, fl * 0.35);

    for (int dy = -1; dy <= 1; dy++) {
      for (int dx = -1; dx <= 1; dx++) {
        vec2 cA = baseCid + vec2(float(dx), float(dy));
        vec2 nA = plexusNode135(cA, t, fl);
        float dNode = length(lp - nA);

        // Mira circular giratoria en nodos principales
        float nodeRing = exp(-abs(dNode - 0.14) * 36.0) * (0.55 + 0.45 * step(0.15, hash21(cA)));
        float nodeCore = exp(-dNode * 22.0) * (0.65 + 0.35 * uBeatPulse);
        col += layerColB * (nodeCore * 0.72 + nodeRing * 0.48) * depthGain;

        // Enlaces láser hacia 4 vecinos adelantados (sin duplicar segmentos)
        for (int e = 0; e < 4; e++) {
          vec2 stepOff = (e == 0) ? vec2(1.0, 0.0) : ((e == 1) ? vec2(0.0, 1.0) : ((e == 2) ? vec2(1.0, 1.0) : vec2(1.0, -1.0)));
          vec2 cB = cA + stepOff;
          vec2 nB = plexusNode135(cB, t, fl);
          float edgeLen = length(nB - nA);
          float distFade = smoothstep(1.65, 0.55, edgeLen);
          if (distFade > 0.01) {
            float dSeg = sdSegment(lp, nA, nB);
            float beam = exp(-dSeg / max(lineW * layerScale * 1.15, 0.008));
            // Pulso fotónico viajando a lo largo del enlace láser
            float proj = clamp(dot(lp - nA, nB - nA) / max(dot(nB - nA, nB - nA), 0.0001), 0.0, 1.0);
            float pulse = exp(-abs(proj - fract(t * 0.65 + hash21(cA + stepOff))) * 14.0) * 0.85;
            col += layerColA * beam * distFade * (0.45 + pulse) * depthGain;
          }
        }
      }
    }
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK R (136..143) [CYB]: TÚNELES CYBER & PORTALES 3D
// ============================================================================

const SHADER_CYB_STEPPED_SQUARE_V2 = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.28;
  vec3 col = vec3(0.0);
  const int FRAMES = 11;
  for (int i = 0; i < FRAMES; i++) {
    float fi = float(i);
    float z = fract(fi / float(FRAMES) + t * 0.26);
    float r = 0.055 * exp(z * 3.05) * mix(0.85, 1.3, uScale);
    vec2 qp = p * rot2D(sin(t * 0.4) * 0.15 * (1.0 - z));
    float dBox = sdBox2D(qp, vec2(r * 1.15, r * 0.85));
    float wall = smoothstep(0.03 * r, 0.0, abs(dBox));
    vec3 slit = renderNeonTube(dBox, mix(0.004, 0.016, uThickness), proPalette(fract(fi * 0.14 + t * 0.06)));
    float fade = smoothstep(0.04, 0.20, z) * smoothstep(1.0, 0.84, z);
    col += (vec3(0.09, 0.11, 0.14) * wall + slit * 0.88) * fade;
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CYB_TRIANGLE_VAULT = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.26;
  vec3 col = vec3(0.0);
  const int N = 11;
  for (int i = 0; i < N; i++) {
    float fi = float(i);
    float z = fract(fi / float(N) + t * 0.28);
    float r = 0.05 * exp(z * 3.15) * mix(0.85, 1.25, uScale);
    float dir = (mod(fi, 2.0) < 0.5) ? 1.0 : -1.0;
    vec2 qp = p * rot2D(t * 0.22 * dir + fi * 0.18);
    float d = sdEquilateralTriangle(qp, r);
    float fade = smoothstep(0.04, 0.22, z) * smoothstep(1.0, 0.84, z);
    vec3 c = proPalette(fract(z * 0.45 + fi * 0.11));
    col += renderNeonTube(d, mix(0.004, 0.022, uThickness), c) * fade;
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CYB_HEX_DATA_TUNNEL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.30;
  vec3 col = vec3(0.0);
  const int RINGS = 10;
  for (int i = 0; i < RINGS; i++) {
    float fi = float(i);
    float z = fract(fi / float(RINGS) + t * 0.28);
    float r = 0.055 * exp(z * 2.95) * mix(0.85, 1.3, uScale);
    float d = sdHexagon(p * rot2D(t * 0.14 + fi * 0.06), r);
    float ang = atan(p.y, p.x);
    float dataPulse = 0.35 + 0.65 * smoothstep(0.5, 0.95, sin(ang * 6.0 - t * 3.5 + fi));
    float fade = smoothstep(0.05, 0.22, z) * smoothstep(1.0, 0.84, z);
    vec3 c = proPalette(fract(z * 0.55 + t * 0.08));
    col += renderNeonTube(d, mix(0.004, 0.020, uThickness), c) * dataPulse * fade;
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CYB_CHROME_RINGS_HALL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.34;
  float r = length(p);
  float a = atan(p.y, p.x);

  // Aura de punto de fuga y reflejos en suelo/paredes del corredor cromado
  vec3 cMetal = proPalette(0.18);
  vec3 cNeon = proPalette(0.62);
  vec3 col = cNeon * exp(-r * 3.8) * 0.32;
  float wallGlow = exp(-abs(abs(p.x) - 0.95) * 6.0) * 0.14;
  col += cMetal * wallGlow;

  const int RINGS = 12;
  float ringThick = mix(0.018, 0.055, uThickness);

  for (int i = 0; i < RINGS; i++) {
    float fi = float(i);
    float z = fract(fi / float(RINGS) + t * 0.28);
    float rad = 0.055 * exp(z * 3.15) * mix(0.85, 1.32, uScale);
    vec2 centerOff = vec2(sin(t * 0.5 + z * 3.5), cos(t * 0.42 + z * 2.8)) * 0.09 * (1.0 - z) * (0.4 + 0.6 * uChaos);
    vec2 rp = p - centerOff;
    float rr = length(rp);
    float ra = atan(rp.y, rp.x);

    float halfW = ringThick * (0.35 + 1.15 * z);
    float dRing = abs(rr - rad) - halfW;
    float fillMask = smoothstep(0.012, -0.008, dRing);

    // Normal toroidal metálica 3D + especular cromado y arista neón
    float tubeSigned = clamp((rr - rad) / max(halfW, 0.004), -1.0, 1.0);
    float tubeZ = sqrt(max(1.0 - tubeSigned * tubeSigned, 0.0001));
    vec2 rDir = rp / max(rr, 0.0001);
    vec3 n = normalize(vec3(rDir * tubeSigned, tubeZ));
    float sheen = 0.5 + 0.5 * cos(ra * 2.0 - t * 1.6 + fi * 0.4);
    float diff = 0.25 + 0.75 * max(dot(n, normalize(vec3(-0.45, 0.72, 0.84))), 0.0);
    float spec = pow(max(dot(n, normalize(vec3(-0.25, 0.45, 0.92))), 0.0001), 32.0) * 0.92;
    float fade = smoothstep(0.03, 0.22, z) * smoothstep(1.0, 0.85, z);

    vec3 ringCol = mix(cMetal, cNeon, sheen) * diff + mix(cNeon, vec3(1.0), 0.65) * spec;
    ringCol += renderNeonTube(abs(rr - rad) - halfW * 0.82, max(halfW * 0.22, 0.003), mix(cNeon, cMetal, 0.35)) * 0.55;
    col = mix(col, ringCol * fade + col * 0.18, fillMask * fade);
    col += cNeon * exp(-max(dRing, 0.0) * 26.0) * fade * 0.24;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CYB_CROSS_PORTAL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.28;
  vec3 col = vec3(0.0);
  const int N = 10;
  for (int i = 0; i < N; i++) {
    float fi = float(i);
    float z = fract(fi / float(N) + t * 0.28);
    float r = 0.05 * exp(z * 3.0) * mix(0.85, 1.3, uScale);
    vec2 qp = p * rot2D((mod(fi, 2.0) < 0.5 ? 0.0 : PI * 0.25) + t * 0.2 * (mod(fi, 2.0) < 0.5 ? 1.0 : -1.0));
    float d = sdSquare(qp, r);
    float fade = smoothstep(0.05, 0.22, z) * smoothstep(1.0, 0.84, z);
    vec3 c = beatAltColor(fi);
    col += renderNeonTube(d, mix(0.005, 0.020, uThickness), c) * fade;
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CYB_PARALLEL_BAR_TUBE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.34;
  float r = length(p);
  float a = atan(p.y, p.x);
  float lanes = floor(12.0 + uScale * 16.0);
  float laneCoord = (a / TAU) * lanes + sin(r * 4.0 - t * 2.2) * (0.25 + uComplexity * 0.45);
  float id = floor(laneCoord + 0.5);
  float dist = abs(fract(laneCoord + 0.5) - 0.5) * r * (TAU / lanes);
  float depthFade = smoothstep(0.08, 0.26, r);
  float seg = 0.55 + 0.45 * sin(r * 14.0 - t * 4.0);
  vec3 col = renderNeonTube(dist, mix(0.004, 0.018, uThickness), beatAltColor(id)) * depthFade * seg;
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CYB_WINDOW_VORTEX = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.28;
  float r = max(length(p), 0.06);
  float a = atan(p.y, p.x);
  vec2 logUv = vec2(log(r) * (2.2 + uScale * 1.4) - t * 1.8, (a / TAU) * 8.0 + sin(t * 0.4) * 0.5);
  vec2 cid = floor(logUv);
  vec2 f = fract(logUv) - 0.5;
  float dWin = abs(sdBox2D(f, vec2(0.36, 0.36)));
  float mask = smoothstep(0.08, 0.02, dWin) * smoothstep(0.06, 0.24, r);
  vec3 c = proPalette(fract(hash21(cid) * 0.5 + cid.x * 0.12 + t * 0.05));
  vec3 col = renderNeonTube(dWin, mix(0.02, 0.08, uThickness), c) * smoothstep(0.06, 0.24, r) + c * mask * 0.22;
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CYB_STARGATE_RINGS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.30;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec3 col = vec3(0.0);
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float rad = (0.22 + fi * 0.12) * mix(0.8, 1.2, uScale);
    float dir = (mod(fi, 2.0) < 0.5) ? 1.0 : -1.0;
    float gSeg = fract((a * 12.0 / TAU) + t * 0.45 * dir + fi * 0.25);
    float glyph = smoothstep(0.24, 0.36, gSeg) * (1.0 - smoothstep(0.88, 0.98, gSeg));
    float dRing = abs(r - rad);
    vec3 c = proPalette(fract(fi * 0.18 + t * 0.05));
    col += renderNeonTube(dRing, mix(0.005, 0.018, uThickness), c) * mix(0.38, 1.0, glyph);
  }
  col += proPalette(0.62) * exp(-abs(r - 0.16) * 22.0) * (0.45 + 0.35 * uBeatPulse);
  vec3 color = proStageFinish(col, vUv);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK S (144..151) [PRZ]: PRISMAS & FIGURAS 3D COLOR
// ============================================================================

const SHADER_PRZ_FLOATING_CUBES_WAVE = `${COMMON_GLSL_HEADER}
float cubeFieldDist144(vec3 q, float t, float amp, out vec2 bestCid, out float bestH) {
  vec2 c0 = floor(q.xz);
  vec2 f0 = fract(q.xz) - 0.5;
  float sx = (f0.x >= 0.0) ? 1.0 : -1.0;
  float sz = (f0.y >= 0.0) ? 1.0 : -1.0;
  float dMin = 1e5;
  bestCid = c0;
  bestH = 0.0;
  for (int ix = 0; ix < 2; ix++) {
    for (int iz = 0; iz < 2; iz++) {
      vec2 cid = c0 + vec2(float(ix) * sx, float(iz) * sz);
      vec2 lc = q.xz - (cid + 0.5);
      float h = amp * (sin(cid.x * 0.62 + cid.y * 0.52 - t * 2.0) * 0.7 + cos(length(cid) * 0.52 - t * 1.4) * 0.3);
      float dBox = sdRoundBox3D(vec3(lc.x, q.y - h, lc.y), vec3(0.34, 0.52, 0.34), 0.055);
      if (dBox < dMin) {
        dMin = dBox;
        bestCid = cid;
        bestH = h;
      }
    }
  }
  return dMin;
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.32;
  float sc = mix(1.9, 3.8, uScale);
  float amp = 0.28 + 0.20 * uComplexity;

  vec2 camCenter = vec2(t * 0.65, -t * 0.42);
  vec3 ro = vec3(camCenter.x, 4.2, camCenter.y) + vec3(-2.8, 0.0, -2.8);
  vec3 ta = vec3(camCenter.x, -0.1, camCenter.y);
  vec3 ww = normalize(ta - ro);
  vec3 uu = normalize(cross(ww, vec3(0.0, 1.0, 0.0)));
  vec3 vv = cross(uu, ww);
  vec3 rayOrg = ro + (uu * p.x + vv * p.y) * sc;
  vec3 rd = normalize(ww);

  float marchT = max(0.0, (0.85 - rayOrg.y) / min(rd.y, -0.05));
  bool hit = false;
  vec2 cid = vec2(0.0);
  float h = 0.0;
  for (int i = 0; i < 36; i++) {
    vec3 q = rayOrg + rd * marchT;
    if (q.y < -0.95) break;
    float d = cubeFieldDist144(q, t, amp, cid, h);
    if (d < 0.0025) {
      hit = true;
      break;
    }
    marchT += clamp(d * 0.92, 0.012, 0.25);
  }

  vec3 col = proPalette(0.62) * 0.045 * exp(-dot(p, p) * 0.7);
  if (hit) {
    vec3 pos = rayOrg + rd * marchT;
    vec2 f = pos.xz - (cid + 0.5);
    vec3 lc = vec3(f.x, pos.y - h, f.y);
    float eps = 0.005;
    vec3 n = normalize(vec3(
      sdRoundBox3D(lc + vec3(eps, 0.0, 0.0), vec3(0.34, 0.52, 0.34), 0.055) - sdRoundBox3D(lc - vec3(eps, 0.0, 0.0), vec3(0.34, 0.52, 0.34), 0.055),
      sdRoundBox3D(lc + vec3(0.0, eps, 0.0), vec3(0.34, 0.52, 0.34), 0.055) - sdRoundBox3D(lc - vec3(0.0, eps, 0.0), vec3(0.34, 0.52, 0.34), 0.055),
      sdRoundBox3D(lc + vec3(0.0, 0.0, eps), vec3(0.34, 0.52, 0.34), 0.055) - sdRoundBox3D(lc - vec3(0.0, 0.0, eps), vec3(0.34, 0.52, 0.34), 0.055)
    ));
    float ao = clamp(0.55 + 0.45 * smoothstep(-0.42, 0.45, pos.y - h), 0.35, 1.0);
    float hashVal = hash21(cid);
    vec3 baseCol = proPalette(fract(hashVal * 0.65 + (sin(t * 0.4 + cid.x * 0.35) * 0.5 + 0.5) * 0.28));
    vec3 accCol = proPalette(fract(hashVal * 0.65 + 0.46));
    col = studioShade3D(n, rd, baseCol, accCol, ao);
    float topEdge = smoothstep(0.04, 0.0, abs(pos.y - h - 0.46));
    col += accCol * topEdge * 0.16;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_PRZ_TILED_PYRAMIDS_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.30;
  vec2 q = abs(p) * mix(1.6, 3.8, uScale);
  vec2 cid = floor(q);
  vec2 f = fract(q) - 0.5;
  float h = hash21(cid);

  // Piramide 3D autentica: 4 planos triangulares con normales 3D reales inclinadas
  float d1 = f.x + f.y;
  float d2 = f.x - f.y;
  vec2 sx = (d1 > 0.0) ? ((d2 > 0.0) ? vec2(1.0, 0.0) : vec2(0.0, 1.0)) : ((d2 > 0.0) ? vec2(0.0, -1.0) : vec2(-1.0, 0.0));
  float heightScale = 0.55 + 0.45 * sin(t * 1.3 + dot(cid, vec2(0.75, 0.95)) + h * TAU);
  vec3 n = normalize(vec3(sx * (0.75 + 0.35 * heightScale), 0.72));

  // Luz de estudio giratoria 3D + Fresnel en aristas
  vec3 lightDir = normalize(vec3(cos(t * 0.65) * 0.75, sin(t * 0.52) * 0.68, 0.82));
  vec3 halfV = normalize(lightDir + vec3(0.0, 0.0, 1.0));
  float diff = 0.22 + 0.78 * max(dot(n, lightDir), 0.0);
  float spec = pow(max(dot(n, halfV), 0.0001), 24.0);

  float groove = min(abs(d1), abs(d2)) * 0.7071;
  float border = min(0.5 - abs(f.x), 0.5 - abs(f.y));
  float minCrease = min(groove, border);
  float ao = smoothstep(0.0, 0.09, minCrease);
  float peak = smoothstep(0.18, 0.0, length(f)) * 0.24;

  vec3 baseCol = proPalette(fract(h * 0.55 + heightScale * 0.25 + (sx.x * 0.12 + sx.y * 0.08)));
  vec3 ridgeCol = proPalette(fract(h * 0.55 + 0.52));
  vec3 col = baseCol * diff * mix(0.45, 1.0, ao)
           + mix(baseCol, vec3(1.0), 0.5) * spec * 0.58 * ao
           + ridgeCol * (smoothstep(0.025, 0.004, minCrease) * 0.32 + peak);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_PRZ_JEWEL_FACETS = `${COMMON_GLSL_HEADER}
float jewelScene146(vec3 pos, float t, float sc, out int hitId) {
  float dMin = 1e5;
  hitId = 0;
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    vec3 center = vec3(
      sin(t * 0.58 + fi * 1.25) * 0.62,
      cos(t * 0.46 + fi * 1.65) * 0.42,
      sin(t * 0.38 + fi * 2.1) * 0.35
    ) * sc;
    vec3 lp = pos - center;
    lp = rot3Y(lp, t * (0.55 + fi * 0.08) * (mod(fi, 2.0) < 0.5 ? 1.0 : -1.0));
    lp = rot3X(lp, t * 0.42 + fi * 0.7);
    float rad = (0.20 + 0.05 * sin(t + fi)) * sc;
    float dObj = (mod(fi, 2.0) < 0.5)
      ? sdCrystalOcta3D(lp, rad * 1.35)
      : sdHexPrism3D(lp, vec2(rad * 0.85, rad * 0.52));
    if (dObj < dMin) {
      dMin = dObj;
      hitId = i;
    }
  }
  return dMin;
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.32;
  float sc = mix(0.85, 1.28, uScale);

  vec3 ro = vec3(0.0, 0.0, -2.15);
  vec3 rd = normalize(vec3(p, 1.65));

  float marchT = 0.7;
  bool hit = false;
  int hitId = 0;
  for (int i = 0; i < 34; i++) {
    vec3 pos = ro + rd * marchT;
    float d = jewelScene146(pos, t, sc, hitId);
    if (d < 0.0025) {
      hit = true;
      break;
    }
    marchT += clamp(d, 0.015, 0.18);
    if (marchT > 3.8) break;
  }

  vec3 col = proPalette(0.65) * 0.045 * exp(-dot(p, p) * 0.9);
  if (hit) {
    vec3 pos = ro + rd * marchT;
    int dummy;
    float eps = 0.003;
    vec3 n = normalize(vec3(
      jewelScene146(pos + vec3(eps, 0.0, 0.0), t, sc, dummy) - jewelScene146(pos - vec3(eps, 0.0, 0.0), t, sc, dummy),
      jewelScene146(pos + vec3(0.0, eps, 0.0), t, sc, dummy) - jewelScene146(pos - vec3(0.0, eps, 0.0), t, sc, dummy),
      jewelScene146(pos + vec3(0.0, 0.0, eps), t, sc, dummy) - jewelScene146(pos - vec3(0.0, 0.0, eps), t, sc, dummy)
    ));
    vec3 cMain = proPalette(fract(float(hitId) / 6.0 + t * 0.06));
    vec3 cAcc = proPalette(fract(float(hitId) / 6.0 + 0.45 + t * 0.06));
    float ao = clamp(0.6 + 0.4 * (1.0 - (marchT - 1.2) * 0.3), 0.4, 1.0);
    col = studioShade3D(n, rd, cMain, cAcc, ao);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_PRZ_MULTI_PISTONS_3D = `${COMMON_GLSL_HEADER}
float pistonScene147(vec3 q, float t, out vec2 bestCid, out float bestH, out int bestType, out float bestSpin) {
  vec2 c0 = floor(q.xz);
  vec2 f0 = fract(q.xz) - 0.5;
  float sx = (f0.x >= 0.0) ? 1.0 : -1.0;
  float sz = (f0.y >= 0.0) ? 1.0 : -1.0;

  float dMin = q.y + 0.42; // Plataforma base oscura en y = -0.42
  bestCid = c0;
  bestH = -0.42;
  bestType = -1;
  bestSpin = 0.0;

  for (int ix = 0; ix < 2; ix++) {
    for (int iz = 0; iz < 2; iz++) {
      vec2 cid = c0 + vec2(float(ix) * sx, float(iz) * sz);
      vec2 lc = q.xz - (cid + 0.5);
      float hSeed = hash21(cid);
      float lift = 0.22 + 0.42 * sin(t * 1.65 + cid.x * 0.65 + cid.y * 0.55 + hSeed * TAU) + 0.16 * uBeatPulse;
      float spin = t * 0.85 * ((mod(cid.x + cid.y, 2.0) < 0.5) ? 1.0 : -1.0) + hSeed * TAU;
      int shapeType = int(mod(floor(hSeed * 4.0 + floor(t * 0.25)), 4.0));

      vec3 lp = vec3(lc.x, q.y - lift, lc.y);
      lp = rot3Y(lp, spin);
      float dObj = 1e5;
      if (shapeType == 0) {
        dObj = sdCrystalOcta3D(lp * vec3(1.0, 0.72, 1.0), 0.36);
      } else if (shapeType == 1) {
        dObj = sdHexPrism3D(lp.xzy, vec2(0.28, 0.28));
      } else if (shapeType == 2) {
        dObj = length(vec2(max(length(lp.xz) - 0.26, 0.0), max(abs(lp.y) - 0.32, 0.0))) - 0.04;
      } else {
        dObj = sdRoundBox3D(lp, vec3(0.24, 0.30, 0.24), 0.055);
      }
      // Vástago cilíndrico inferior conectando la cabeza escultórica con la base
      float dStem = max(length(lc) - 0.10, q.y - lift);
      float dPist = min(dObj, dStem);

      if (dPist < dMin) {
        dMin = dPist;
        bestCid = cid;
        bestH = lift;
        bestType = shapeType;
        bestSpin = spin;
      }
    }
  }
  return dMin;
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.36;
  float sc = mix(1.4, 2.8, uScale);

  vec2 camTrack = vec2(t * 0.48, -t * 0.32);
  vec3 ro = vec3(camTrack.x - 2.6, 2.85, camTrack.y - 2.8);
  vec3 ta = vec3(camTrack.x + 0.8, 0.10, camTrack.y + 0.8);
  vec3 ww = normalize(ta - ro);
  vec3 uu = normalize(cross(ww, vec3(0.0, 1.0, 0.0)));
  vec3 vv = cross(uu, ww);
  vec3 rd = normalize(uu * p.x * sc * 0.45 + vv * p.y * sc * 0.45 + ww * 1.45);

  float marchT = max(0.0, (1.15 - ro.y) / min(rd.y, -0.08));
  bool hit = false;
  vec2 cid = vec2(0.0);
  float h = 0.0;
  int stype = 0;
  float spin = 0.0;

  for (int i = 0; i < 36; i++) {
    vec3 q = ro + rd * marchT;
    if (q.y < -0.45 || marchT > 14.0) break;
    float d = pistonScene147(q, t, cid, h, stype, spin);
    if (d < 0.0028) {
      hit = true;
      break;
    }
    marchT += clamp(d * 0.88, 0.015, 0.25);
  }

  vec3 fogCol = proPalette(0.65) * 0.05;
  vec3 col = fogCol;
  if (hit) {
    vec3 pos = ro + rd * marchT;
    vec2 dC;
    float dH, dS;
    int dT;
    if (stype < 0) {
      // Base metálica con aros luminosos alrededor de cada zócalo
      vec2 lc = fract(pos.xz) - 0.5;
      float dSocket = abs(length(lc) - 0.22);
      col = vec3(0.04, 0.05, 0.07) + proPalette(fract(hash21(cid) + 0.45)) * exp(-dSocket * 28.0) * 0.65;
    } else {
      float eps = 0.004;
      vec3 n = normalize(vec3(
        pistonScene147(pos + vec3(eps, 0.0, 0.0), t, dC, dH, dT, dS) - pistonScene147(pos - vec3(eps, 0.0, 0.0), t, dC, dH, dT, dS),
        pistonScene147(pos + vec3(0.0, eps, 0.0), t, dC, dH, dT, dS) - pistonScene147(pos - vec3(0.0, eps, 0.0), t, dC, dH, dT, dS),
        pistonScene147(pos + vec3(0.0, 0.0, eps), t, dC, dH, dT, dS) - pistonScene147(pos - vec3(0.0, 0.0, eps), t, dC, dH, dT, dS)
      ));
      float hVal = hash21(cid);
      vec3 cMain = proPalette(fract(hVal * 0.72 + float(stype) * 0.16 + t * 0.05));
      vec3 cAcc = proPalette(fract(hVal * 0.72 + 0.48 + t * 0.05));
      float ao = clamp(0.45 + 0.55 * smoothstep(-0.42, 0.25, pos.y), 0.35, 1.0);
      col = studioShade3D(n, rd, cMain, cAcc, ao);
      // Collar neón en la cintura de cada pistón
      float collar = exp(-abs(pos.y - h) * 32.0);
      col += cAcc * collar * 0.42;
    }
    col = mix(col, fogCol, smoothstep(4.0, 12.5, marchT));
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_PRZ_ROTATING_TOTEMS = `${COMMON_GLSL_HEADER}
float totemField148(vec3 q, float t, out float outId, out float outSpin) {
  outId = floor(q.x + 0.5);
  float fx = fract(q.x + 0.5) - 0.5;
  outSpin = t * 1.2 + outId * 0.65;
  vec3 lp = vec3(fx, q.y, q.z);
  lp = rot3Y(lp, outSpin);
  float halfH = 0.92 + 0.14 * sin(outId * 0.9 + t);
  float dCol = sdRoundBox3D(lp, vec3(0.24, halfH, 0.12), 0.04);
  float wall = 0.5 - abs(fx) + 0.03;
  return min(dCol, wall);
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.32;
  float cols = mix(2.2, 4.6, uScale);
  vec3 ro = vec3(0.0, 0.0, -2.55);
  vec3 rayOrg = vec3(p.x * cols * 0.5, p.y, -2.55);
  vec3 rd = normalize(vec3(p.x * 0.14, p.y * 0.10, 1.0));

  float marchT = 1.65;
  bool hit = false;
  float hitId = 0.0;
  float hitSpin = 0.0;
  for (int i = 0; i < 32; i++) {
    vec3 q = rayOrg + rd * marchT;
    float d = totemField148(q, t, hitId, hitSpin);
    if (d < 0.003) {
      hit = true;
      break;
    }
    marchT += clamp(d * 0.85, 0.02, 0.22);
    if (marchT > 4.2) break;
  }

  vec3 col = proPalette(0.6) * 0.04 * exp(-abs(p.y) * 1.4);
  if (hit) {
    vec3 pos = rayOrg + rd * marchT;
    float fx = fract(pos.x + 0.5) - 0.5;
    float halfH = 0.92 + 0.14 * sin(hitId * 0.9 + t);
    vec3 lp = rot3Y(vec3(fx, pos.y, pos.z), hitSpin);
    float eps = 0.006;
    vec3 localN = normalize(vec3(
      sdRoundBox3D(lp + vec3(eps, 0.0, 0.0), vec3(0.24, halfH, 0.12), 0.04) - sdRoundBox3D(lp - vec3(eps, 0.0, 0.0), vec3(0.24, halfH, 0.12), 0.04),
      sdRoundBox3D(lp + vec3(0.0, eps, 0.0), vec3(0.24, halfH, 0.12), 0.04) - sdRoundBox3D(lp - vec3(0.0, eps, 0.0), vec3(0.24, halfH, 0.12), 0.04),
      sdRoundBox3D(lp + vec3(0.0, 0.0, eps), vec3(0.24, halfH, 0.12), 0.04) - sdRoundBox3D(lp - vec3(0.0, 0.0, eps), vec3(0.24, halfH, 0.12), 0.04)
    ));
    vec3 n = rot3Y(localN, -hitSpin);
    vec3 baseCol = proPalette(fract(abs(hitId) * 0.15 + 0.10));
    vec3 accCol = proPalette(fract(abs(hitId) * 0.15 + 0.55));
    col = studioShade3D(n, rd, baseCol, accCol, 0.92);
    float edgeStrip = smoothstep(0.035, 0.0, abs(abs(lp.x) - 0.22));
    col += accCol * edgeStrip * 0.22;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_PRZ_ISO_CONVEYOR = `${COMMON_GLSL_HEADER}
float isoConveyorDist149(vec3 q, float t, out vec2 bestCid, out float bestBand, out float bestH) {
  bestBand = floor(q.z);
  float dMin = q.y + 0.02;
  bestCid = vec2(0.0);
  bestH = 0.0;

  for (int iz = -1; iz <= 1; iz++) {
    float band = bestBand + float(iz);
    float dir = (mod(band, 2.0) < 0.5) ? 1.0 : -1.0;
    float shiftX = q.x + t * dir * 1.15;
    float bx0 = floor(shiftX);
    for (int ix = 0; ix <= 1; ix++) {
      float cx = bx0 + float(ix) - ((fract(shiftX) < 0.5) ? 1.0 : 0.0);
      vec2 cid = vec2(cx, band);
      float r = hash21(cid);
      float h = 0.24 + 0.46 * r + 0.12 * sin(t * 1.8 + cx * 0.65) + 0.12 * uBeatPulse;
      vec3 lp = vec3(shiftX - (cx + 0.5), q.y - h * 0.5, q.z - (band + 0.5));
      float dBox = sdRoundBox3D(lp, vec3(0.36, h * 0.5, 0.34), 0.055);
      if (dBox < dMin) {
        dMin = dBox;
        bestCid = cid;
        bestH = h;
      }
    }
  }
  return dMin;
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  float sc = mix(1.8, 3.6, uScale);

  // Vista isométrica 3D real por raymarching SDF sobre carriles contradeslizantes
  vec3 ro = vec3(-3.2, 3.8, -3.2);
  vec3 ta = vec3(0.0, 0.15, 0.0);
  vec3 ww = normalize(ta - ro);
  vec3 uu = normalize(cross(ww, vec3(0.0, 1.0, 0.0)));
  vec3 vv = cross(uu, ww);
  vec3 rayOrg = ro + (uu * p.x + vv * p.y) * sc;
  vec3 rd = normalize(ww);

  float marchT = max(0.0, (0.95 - rayOrg.y) / min(rd.y, -0.1));
  bool hit = false;
  vec2 cid = vec2(0.0);
  float band = 0.0;
  float h = 0.0;

  for (int i = 0; i < 34; i++) {
    vec3 q = rayOrg + rd * marchT;
    if (q.y < -0.04 || marchT > 12.0) break;
    float d = isoConveyorDist149(q, t, cid, band, h);
    if (d < 0.003) {
      hit = true;
      break;
    }
    marchT += clamp(d * 0.90, 0.015, 0.25);
  }

  vec3 col = proPalette(0.62) * 0.04;
  if (hit) {
    vec3 pos = rayOrg + rd * marchT;
    vec2 dC;
    float dB, dH;
    if (h <= 0.01) {
      float trackLine = exp(-abs(fract(pos.z) - 0.5) * 18.0);
      col = vec3(0.03, 0.035, 0.05) + proPalette(fract(floor(pos.z) * 0.15)) * trackLine * 0.22;
    } else {
      float eps = 0.004;
      vec3 n = normalize(vec3(
        isoConveyorDist149(pos + vec3(eps, 0.0, 0.0), t, dC, dB, dH) - isoConveyorDist149(pos - vec3(eps, 0.0, 0.0), t, dC, dB, dH),
        isoConveyorDist149(pos + vec3(0.0, eps, 0.0), t, dC, dB, dH) - isoConveyorDist149(pos - vec3(0.0, eps, 0.0), t, dC, dB, dH),
        isoConveyorDist149(pos + vec3(0.0, 0.0, eps), t, dC, dB, dH) - isoConveyorDist149(pos - vec3(0.0, 0.0, eps), t, dC, dB, dH)
      ));
      float seed = hash21(cid);
      vec3 cBase = proPalette(fract(seed * 0.72 + cid.y * 0.16 + t * 0.04));
      vec3 cAcc = proPalette(fract(seed * 0.72 + cid.y * 0.16 + 0.46 + t * 0.04));
      float ao = clamp(0.45 + 0.55 * smoothstep(0.0, 0.45, pos.y), 0.38, 1.0);
      col = studioShade3D(n, rd, cBase, cAcc, ao);
      float topGlow = exp(-abs(pos.y - h) * 32.0) * (1.0 - smoothstep(0.35, 0.85, n.y));
      col += mix(cAcc, vec3(1.0), 0.4) * topGlow * 0.65;
    }
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_PRZ_CENTER_DIAMOND_3D = `${COMMON_GLSL_HEADER}
float jewelCutSdf150(vec3 q, float t) {
  q = rot3Y(q, t * 0.65);
  q = rot3X(q, 0.34 + 0.20 * sin(t * 0.42));
  vec3 qCut = rot3Y(q, 0.785398);
  float dOctA = sdCrystalOcta3D(q * vec3(1.0, 0.78, 1.0), 0.74);
  float dOctB = sdCrystalOcta3D(qCut * vec3(1.0, 0.85, 1.0), 0.76);
  float dTable = abs(q.y) - 0.56; // Corona plana estilo diamante tallado
  return max(max(dOctA, dOctB), dTable);
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.30;
  float sc = mix(0.85, 1.32, uScale);
  vec3 ro = vec3(0.0, 0.0, -2.05);
  vec3 rd = normalize(vec3(p / sc, 1.65));

  float marchT = 0.6;
  bool hit = false;
  for (int i = 0; i < 36; i++) {
    vec3 pos = ro + rd * marchT;
    float d = jewelCutSdf150(pos, t);
    if (d < 0.002) {
      hit = true;
      break;
    }
    marchT += clamp(d, 0.01, 0.16);
    if (marchT > 3.6) break;
  }

  float aura = exp(-length(p / sc) * 2.4) * (0.18 + 0.10 * uBeatPulse);
  vec3 col = proPalette(0.22) * aura;
  if (hit) {
    vec3 pos = ro + rd * marchT;
    float eps = 0.0025;
    vec3 n = normalize(vec3(
      jewelCutSdf150(pos + vec3(eps, 0.0, 0.0), t) - jewelCutSdf150(pos - vec3(eps, 0.0, 0.0), t),
      jewelCutSdf150(pos + vec3(0.0, eps, 0.0), t) - jewelCutSdf150(pos - vec3(0.0, eps, 0.0), t),
      jewelCutSdf150(pos + vec3(0.0, 0.0, eps), t) - jewelCutSdf150(pos - vec3(0.0, 0.0, eps), t)
    ));
    float facetHue = fract(atan(n.z, n.x) / TAU + n.y * 0.35 + t * 0.06);
    vec3 baseCol = proPalette(facetHue);
    vec3 accCol = proPalette(fract(facetHue + 0.42));
    // Dispersion cromatica interna en las facetas de cristal
    vec3 refr = refract(rd, n, 0.72);
    float disp = 0.5 + 0.5 * sin(dot(refr, vec3(7.0, 5.0, 6.0)) + t);
    vec3 gemCol = mix(baseCol, accCol, disp * 0.45);
    col = studioShade3D(n, rd, gemCol, accCol, 0.96);
    col += mix(accCol, vec3(1.0), 0.55) * pow(max(1.0 - max(dot(n, -rd), 0.0), 0.0001), 3.0) * 0.45;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_PRZ_ORIGAMI_WALL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.28;
  vec2 g = p * mix(2.0, 4.6, uScale);
  g.x += 0.28 * sin(g.y * 1.4 + t);
  vec2 cid = floor(g);
  vec2 f = fract(g);
  float upper = step(f.y, f.x);
  vec2 tid = cid * 2.0 + vec2(upper, 0.0);
  float h = hash21(tid);

  // Normales 3D analiticas para cada cara triangular plegada
  float foldWave = sin(t * 1.3 + dot(cid, vec2(0.75, 0.55)) + upper * 1.9);
  vec3 n = normalize(vec3(
    (upper > 0.5 ? 0.58 : -0.58) * (0.65 + 0.35 * foldWave),
    (upper > 0.5 ? -0.42 : 0.42) * (0.65 + 0.35 * foldWave),
    0.78
  ));
  vec3 lightDir = normalize(vec3(cos(t * 0.52) * 0.65, 0.62, 0.78));
  vec3 halfV = normalize(lightDir + vec3(0.0, 0.0, 1.0));
  float diff = 0.24 + 0.76 * max(dot(n, lightDir), 0.0);
  float spec = pow(max(dot(n, halfV), 0.0001), 22.0);

  float fold = abs(f.x - f.y) * 0.7071;
  float edge = min(fold, min(min(f.x, 1.0 - f.x), min(f.y, 1.0 - f.y)));
  float ao = smoothstep(0.0, 0.065, edge);

  vec3 c = proPalette(fract(h * 0.75 + upper * 0.28 + t * 0.05));
  vec3 cAcc = proPalette(fract(h * 0.75 + 0.52));
  vec3 col = c * diff * mix(0.42, 1.0, ao)
           + mix(c, vec3(1.0), 0.48) * spec * 0.52 * ao
           + cAcc * smoothstep(0.022, 0.003, edge) * 0.26;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK T (152..159) [DOT]: JUEGOS DE PUNTOS, ESFERAS & MATRICES LED
// ============================================================================

const SHADER_DOT_SPHERE_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.30;
  float rad = mix(0.56, 0.86, uScale);
  float r = length(p);

  // Fondo estelar sutil + halo ambiental detrás de la esfera
  vec2 sp = p * 22.0 + vec2(t * 0.2, 0.0);
  float star = smoothstep(0.89, 0.99, hash21(floor(sp))) * exp(-length(fract(sp) - 0.5) * 9.0);
  vec3 col = proPalette(0.64) * (0.05 + 0.32 * exp(-max(r - rad * 0.8, 0.0) * 3.0)) + vec3(0.92, 0.96, 1.0) * star * 0.45;

  // Anillo orbital inclinado trasero
  vec2 rp = p * rot2D(-0.28);
  float dOrbit = abs(length(rp / vec2(rad * 1.48, rad * 0.42)) - 1.0) * rad * 0.42;
  float backMask = 1.0 - smoothstep(-0.04, 0.04, rp.y);
  col += renderNeonTube(dOrbit, 0.008, proPalette(0.16)) * backMask * 0.65;

  // Esfera LED 3D con núcleo de cristal oscuro, Fresnel y borde anti-aliased
  float sphMask = 1.0 - smoothstep(rad - 0.016, rad + 0.016, r);
  float rC = min(r, rad * 0.999);
  float z = sqrt(max(rad * rad - rC * rC, 0.0001));
  vec3 n = normalize(vec3(p.x, p.y, z));
  vec3 nR = rot3Y(rot3X(n, 0.24 * sin(t * 0.4)), t * 0.72);
  float rings = floor(10.0 + uComplexity * 10.0);
  float latVal = (nR.y * 0.5 + 0.5) * rings;
  float latId = floor(latVal);
  float latF = fract(latVal) - 0.5;
  float lonPerRing = max(6.0, floor(rings * 2.0 * sqrt(max(1.0 - nR.y * nR.y, 0.05))));
  float lonF = fract((atan(nR.z, nR.x) / TAU + 0.5) * lonPerRing) - 0.5;
  float dDot = length(vec2(lonF, latF));
  float dSize = mix(0.15, 0.36, uThickness);
  float dotMask = 1.0 - smoothstep(dSize * 0.32, dSize * 1.15, dDot);
  float fres = pow(max(1.0 - max(n.z, 0.0), 0.0001), 2.6);
  float spec = pow(max(dot(n, normalize(vec3(0.45, 0.55, 0.72))), 0.0001), 20.0) * 0.55;
  vec3 cDot = proPalette(fract(latId / max(rings, 1.0) + t * 0.08));
  vec3 sphCol = vec3(0.03, 0.04, 0.08) + cDot * dotMask * (0.45 + 0.65 * n.z) * (0.90 + 0.28 * uBeatPulse) + proPalette(0.58) * fres * 0.85 + vec3(0.95) * spec;
  col = mix(col, sphCol, sphMask);

  // Anillo orbital delantero
  col += renderNeonTube(dOrbit, 0.009, proPalette(0.16)) * (1.0 - backMask) * 0.88;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DOT_OCEAN_WAVE_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.36;
  vec3 col = vec3(0.0);
  float persp = 1.0 / max(0.85 - p.y * 0.65, 0.14);
  vec2 gp = vec2(p.x * persp * mix(1.4, 3.0, uScale), persp * 2.2 - t * 2.4);
  vec2 cid = floor(gp);
  vec2 f = fract(gp) - 0.5;
  float swell = 0.5 + 0.5 * sin(cid.x * 0.55 + cid.y * 0.45 - t * 2.0);
  float dDot = length(f);
  float dotSz = mix(0.12, 0.36, uThickness) * (0.55 + 0.45 * swell);
  float fade = smoothstep(0.95, 0.2, p.y) * smoothstep(1.2, 0.1, abs(p.y + 0.3));
  vec3 c = proPalette(fract(swell * 0.55 + cid.y * 0.04));
  col += c * (smoothstep(dotSz, dotSz * 0.2, dDot) + exp(-dDot * 8.0) * 0.38) * fade;
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DOT_CONSTELLATION_MORPH = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.32;
  vec2 gp = p * mix(2.5, 6.0, uScale);
  vec2 cid = floor(gp);
  vec2 f = fract(gp) - 0.5;
  float h = hash21(cid);
  vec2 pt = (vec2(sin(t + h * TAU), cos(t * 0.8 + h * TAU)) * 0.28);
  float dDot = length(f - pt);
  float phase = 0.5 + 0.5 * sin(t * 0.65 + (cid.x + cid.y) * 0.4);
  // Punto redondo que se alarga y conecta en línea de constelación con su vecino
  vec2 neighbor = vec2(1.0 + sin(t + hash21(cid + vec2(1.0, 0.0)) * TAU) * 0.28, cos(t * 0.8 + hash21(cid + vec2(1.0, 0.0)) * TAU) * 0.28);
  float linkLen = smoothstep(0.25, 0.85, phase);
  float dLine = sdSegment(f, pt, mix(pt, neighbor, linkLen));
  float dUnion = min(dDot - mix(0.06, 0.14, uThickness), dLine - mix(0.015, 0.045, uThickness));
  vec3 c = proPalette(fract(h * 0.75 + phase * 0.25));
  vec3 col = renderNeonTube(dUnion, 0.025, c);
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DOT_DISCO_CASCADE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  float cols = floor(8.0 + uScale * 14.0);
  vec2 gp = vec2(p.x * cols * 0.5, p.y * cols * 0.5);
  float colId = floor(gp.x + 0.5);
  float hCol = hash21(vec2(colId, 7.3));
  gp.y += t * (1.2 + hCol * 1.4);
  vec2 cid = floor(gp + vec2(0.5, 0.0));
  vec2 f = fract(gp + vec2(0.5, 0.0)) - 0.5;
  float d = length(f);
  float sz = mix(0.14, 0.36, uThickness);
  float spark = 0.35 + 0.65 * sin(cid.y * 0.7 + hCol * TAU);
  vec3 c = proPalette(fract(hCol * 0.8 + cid.y * 0.06));
  vec3 col = c * (smoothstep(sz, sz * 0.25, d) + exp(-d * 9.0) * 0.45) * spark;
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DOT_DOUBLE_SPIRAL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.32;
  float r = length(p) / mix(0.85, 1.35, uScale);
  float a = atan(p.y, p.x);
  float logR = log(max(r, 0.05));
  float spiralAng = a - logR * (2.5 + uComplexity * 2.5) - t * 1.4;
  vec2 sp = vec2(logR * 7.5 - t * 1.8, (spiralAng / TAU) * 24.0);
  vec2 f = fract(sp) - 0.5;
  float armMask = 0.25 + 0.75 * pow(max(0.5 + 0.5 * cos(spiralAng * 2.0), 0.0001), 2.0);
  float d = length(f);
  float sz = mix(0.12, 0.32, uThickness);
  vec3 c = proPalette(fract(r * 0.45 + t * 0.08));
  vec3 col = c * (smoothstep(sz, sz * 0.25, d) + exp(-d * 9.5) * 0.4) * armMask * smoothstep(0.05, 0.16, r);
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DOT_CHROME_BALLS_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.30;
  vec2 gp = p * mix(2.4, 5.4, uScale);
  vec2 cid = floor(gp);
  vec2 f = fract(gp) - 0.5;
  float wave = 0.5 + 0.5 * sin(length(cid) * 0.75 - t * 2.4 + 0.5 * uBeatPulse);
  float rad = mix(0.20, 0.43, uThickness * 0.45 + wave * 0.55);
  float d = length(f);

  vec3 cBall = proPalette(fract(wave * 0.45 + hash21(cid) * 0.28 + t * 0.03));
  vec3 cRim = proPalette(fract(wave * 0.45 + 0.48));
  // Resplandor ambiental suave bajo cada esfera cromada
  vec3 col = cBall * exp(-d * 3.8) * (0.28 + 0.22 * wave);

  // Esfera metálica/iridiscente 3D con borde anti-aliased, doble luz y Fresnel
  float ballMask = 1.0 - smoothstep(rad - 0.024, rad + 0.024, d);
  float dC = min(d, rad * 0.999);
  float z = sqrt(max(rad * rad - dC * dC, 0.0001)) / max(rad, 0.01);
  vec3 n = normalize(vec3(f / max(rad, 0.01), z));
  vec3 lKey = normalize(vec3(0.48, 0.68, 0.58));
  vec3 lFill = normalize(vec3(-0.62, -0.35, 0.42));
  float diff = 0.20 + 0.80 * max(dot(n, lKey), 0.0);
  float fill = 0.35 * max(dot(n, lFill), 0.0);
  float spec = pow(max(dot(n, normalize(lKey + vec3(0.0, 0.0, 1.0))), 0.0001), 22.0) * 0.92;
  float fres = pow(max(1.0 - max(n.z, 0.0), 0.0001), 2.4);
  vec3 ballCol = cBall * diff + cRim * (fill + fres * 0.78) + mix(cBall, vec3(0.98), 0.65) * spec * (0.85 + 0.35 * uBeatPulse);
  col = mix(col, ballCol, ballMask);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DOT_ORBITAL_RINGS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.32;
  vec3 col = vec3(0.0);
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    vec2 qp = p * rot2D(fi * 0.42 + sin(t * 0.3 + fi) * 0.25);
    qp.y *= (1.6 + 0.6 * sin(t * 0.4 + fi));
    float rad = (0.34 + fi * 0.10) * mix(0.85, 1.25, uScale);
    float a = atan(qp.y, qp.x) + t * (0.45 + fi * 0.08) * (mod(fi, 2.0) < 0.5 ? 1.0 : -1.0);
    float beads = 24.0;
    float beadF = abs(fract((a / TAU) * beads) - 0.5);
    float dDot = length(vec2(length(qp) - rad, beadF * rad * (TAU / beads)));
    float sz = mix(0.008, 0.024, uThickness);
    vec3 c = proPalette(fract(fi * 0.17 + t * 0.06));
    col += c * (smoothstep(sz, sz * 0.25, dDot) + exp(-dDot / max(sz * 2.2, 0.003)) * 0.45);
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DOT_MATRIX_EQ_MIRROR = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.36;
  bool isMirror = (p.y < 0.0);
  float absY = abs(p.y);
  float cols = floor(10.0 + uScale * 14.0);
  float rows = 10.0;
  vec2 gp = vec2(p.x * cols * 0.5, absY * rows);
  float colId = floor(gp.x + 0.5);
  float rowId = floor(gp.y);
  vec2 f = fract(gp + vec2(0.5, 0.0)) - 0.5;
  float level = (0.25 + 0.72 * (0.5 + 0.5 * sin(colId * 0.55 - t * 2.2)) * (0.6 + 0.4 * cos(colId * 0.3 + t * 1.4))) * rows;
  float lit = step(rowId, level);
  float dDot = length(f);
  float sz = mix(0.14, 0.34, uThickness);
  vec3 c = proPalette(fract((rowId / rows) * 0.65 + 0.15));
  float reflFade = isMirror ? exp(-absY * 2.8) * 0.45 : 1.0;
  vec3 col = c * (smoothstep(sz, sz * 0.25, dDot) + exp(-dDot * 8.0) * 0.35) * lit * reflFade;
  col += proPalette(0.55) * exp(-absY * 42.0) * 0.45;
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

export const EXTRA_SHADERS_P_TO_T = [
  // BANK P (120..127) [NEO]
  SHADER_NEO_INFINITY_MIRROR,
  SHADER_NEO_WET_ARCH_HALL,
  SHADER_NEO_CROSSED_TUBES_3D,
  SHADER_NEO_MIRROR_DIAMONDS,
  SHADER_NEO_STAIRCASE_GLOW,
  SHADER_NEO_GEODESIC_DOME,
  SHADER_NEO_DOUBLE_FRAME_BEAT,
  SHADER_NEO_SCULPT_RIBBONS,
  // BANK Q (128..135) [LAS]
  SHADER_LAS_DUAL_FAN_CROSS,
  SHADER_LAS_PYRAMID_CAGE_3D,
  SHADER_LAS_BEAT_CURTAIN,
  SHADER_LAS_HORIZON_SHEET,
  SHADER_LAS_QUAD_CANNONS,
  SHADER_LAS_VOLUMETRIC_STAR,
  SHADER_LAS_OCTAGON_TUNNEL,
  SHADER_LAS_NODE_LOCK_GRID,
  // BANK R (136..143) [CYB]
  SHADER_CYB_STEPPED_SQUARE_V2,
  SHADER_CYB_TRIANGLE_VAULT,
  SHADER_CYB_HEX_DATA_TUNNEL,
  SHADER_CYB_CHROME_RINGS_HALL,
  SHADER_CYB_CROSS_PORTAL,
  SHADER_CYB_PARALLEL_BAR_TUBE,
  SHADER_CYB_WINDOW_VORTEX,
  SHADER_CYB_STARGATE_RINGS,
  // BANK S (144..151) [PRZ]
  SHADER_PRZ_FLOATING_CUBES_WAVE,
  SHADER_PRZ_TILED_PYRAMIDS_3D,
  SHADER_PRZ_JEWEL_FACETS,
  SHADER_PRZ_MULTI_PISTONS_3D,
  SHADER_PRZ_ROTATING_TOTEMS,
  SHADER_PRZ_ISO_CONVEYOR,
  SHADER_PRZ_CENTER_DIAMOND_3D,
  SHADER_PRZ_ORIGAMI_WALL,
  // BANK T (152..159) [DOT]
  SHADER_DOT_SPHERE_3D,
  SHADER_DOT_OCEAN_WAVE_3D,
  SHADER_DOT_CONSTELLATION_MORPH,
  SHADER_DOT_DISCO_CASCADE,
  SHADER_DOT_DOUBLE_SPIRAL,
  SHADER_DOT_CHROME_BALLS_3D,
  SHADER_DOT_ORBITAL_RINGS,
  SHADER_DOT_MATRIX_EQ_MIRROR
];
