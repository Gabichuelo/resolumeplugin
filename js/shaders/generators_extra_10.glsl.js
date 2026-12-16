/**
 * AETHER-VJ: Extra Shaders Pack 10 — Mega-Banks SAC16 & GOB16 (Indices 408..439)
 *   - BANK SAC16 (408..423) [SAC16]: Geometría Sagrada, Mandalas, Fractales 3D & Arpas (16)
 *   - BANK GOB16 (424..439) [GOB16]: Gobos B&W Op-Art, Minimal Club & Circuitos Cyber (16)
 */

import { COMMON_GLSL_HEADER } from './common.glsl.js';

// ============================================================================
// BANK SAC16 (408..423): GEOMETRÍA SAGRADA, MANDALAS, FRACTALES 3D & ARPAS
// ============================================================================

const SHADER_SAC16_SPIROGRAPH_TRIANGLE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  float a = atan(p.y, p.x);
  float w = mix(0.0035, 0.011, uThickness);
  float scaleK = 0.78 + uScale * 0.35;
  vec3 col = vec3(0.0);

  // Outer woven spirograph lace ring
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float dRing = abs(r - (0.58 * scaleK + 0.08 * sin(a * (6.0 + fi) + t * (1.2 + fi * 0.15))));
    col += renderNeonTube(dRing, w * 0.55, proPalette(0.28 + fi * 0.08)) * 0.42;
  }

  // Nested luminous equilateral sacred triangle
  float dTri = abs(sdEquilateralTriangle(p * rot2D(sin(t * 0.3) * 0.15), 0.36 * scaleK));
  col += renderNeonTube(dTri, w * 1.2, proPalette(0.55));
  col += renderNeonTube(abs(r - 0.68 * scaleK), w, proPalette(0.45));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SAC16_WOVEN_PENTAGRAM = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float w = mix(0.0035, 0.011, uThickness);
  float s = 0.62 * (0.78 + uScale * 0.36);
  vec3 col = vec3(0.0);

  // 5-fold woven sacred mandala chords
  for (int i = 0; i < 5; i++) {
    float fi = float(i);
    vec2 qp = p * rot2D(fi * TAU / 5.0 + t * 0.24);
    float dChord = abs(qp.y - 0.24 * s) + 0.06 * abs(qp.x);
    col += renderNeonTube(dChord, w * 0.85, proPalette(0.28 + fi * 0.06)) * smoothstep(s, s * 0.4, length(p));
    float dPet = abs(length(qp - vec2(0.0, 0.26 * s)) - 0.34 * s);
    col += renderNeonTube(dPet, w * 0.65, proPalette(0.18 + fi * 0.08)) * 0.7;
  }

  col += renderNeonTube(abs(length(p) - s), w, proPalette(0.24));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SAC16_METATRON_MANDALA = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float scaleK = 0.78 + uScale * 0.38;
  float w = mix(0.003, 0.0095, uThickness);
  vec3 col = vec3(0.0);

  vec2 qp = p * rot2D(t * 0.16);
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float ang = fi * TAU / 6.0;
    vec2 node = vec2(cos(ang), sin(ang)) * 0.38 * scaleK;
    float dSeed = abs(length(qp - node) - 0.28 * scaleK);
    col += renderNeonTube(dSeed, w * 0.75, proPalette(0.18 + fi * 0.12)) * 0.72;
    float dAxis = sdSegment(qp, -node * 1.4, node * 1.4);
    col += renderNeonTube(dAxis, w * 0.55, proPalette(0.84)) * 0.55;
  }

  float dHex1 = abs(sdHexagon(qp, 0.38 * scaleK));
  float dHex2 = abs(sdHexagon(qp * rot2D(PI / 6.0), 0.38 * scaleK));
  col += renderNeonTube(min(dHex1, dHex2), w, proPalette(0.55));
  col += renderNeonTube(abs(length(p) - 0.68 * scaleK), w * 0.9, proPalette(0.92));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SAC16_HEX_STAR_NODES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float scaleK = 0.78 + uScale * 0.36;
  vec2 qp = p * rot2D(t * 0.22);
  vec3 col = vec3(0.0);

  // Central hex crystal star
  float dT1 = sdEquilateralTriangle(qp, 0.32 * scaleK);
  float dT2 = sdEquilateralTriangle(qp * rot2D(PI), 0.32 * scaleK);
  float dStar = min(dT1, dT2);
  col += shadeBevelShape(dStar, normalize(qp + 0.0001), 0.06, proPalette(0.16), vec3(1.0), 1.0);

  // Six glowing beveled hex satellites orbiting
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float ang = fi * TAU / 6.0;
    vec2 center = vec2(cos(ang), sin(ang)) * 0.52 * scaleK;
    float dSat = sdHexagon(qp - center, 0.11 * scaleK);
    vec3 cSat = proPalette(0.45 + fi * 0.1);
    col += shadeBevelShape(dSat, normalize(qp - center + 0.0001), 0.03, cSat, vec3(1.0), 0.9);
    col += renderNeonTube(abs(dSat), mix(0.003, 0.008, uThickness), cSat) * 0.85;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SAC16_TRI_PRISM_ASTRONOMY = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float scaleK = 0.78 + uScale * 0.36;
  float w = mix(0.0035, 0.011, uThickness);
  vec3 col = proPalette(0.88) * 0.04 * exp(-dot(p, p) * 1.4);

  // Astronomical rings around center
  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    float dR = abs(length(p) - (0.34 + fi * 0.11) * scaleK);
    col += renderNeonTube(dR, w * 0.65, proPalette(0.82 - fi * 0.08)) * 0.65;
  }

  // Beveled 3D crystal tri-prism core
  vec2 tp = p * rot2D(t * 0.35);
  float dTri = sdEquilateralTriangle(tp, 0.32 * scaleK);
  float dTriInner = sdEquilateralTriangle(tp * rot2D(PI), 0.14 * scaleK);
  col += shadeBevelShape(dTri, normalize(tp + 0.0001), 0.08, proPalette(0.55), proPalette(0.90), 0.95);
  col += renderNeonTube(abs(dTriInner), w, vec3(0.95)) * 0.95;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SAC16_SIERPINSKI_GOLD_3D = `${COMMON_GLSL_HEADER}
float sac413_map(vec3 p, float t) {
  vec3 q = rot3Y(p, t * 0.55);
  q = rot3X(q, 0.35);
  float s = 0.85 + 0.25 * uScale;
  for (int i = 0; i < 4; i++) {
    if (q.x + q.y < 0.0) q.xy = -q.yx;
    if (q.x + q.z < 0.0) q.xz = -q.zx;
    if (q.y + q.z < 0.0) q.zy = -q.yz;
    q = q * 2.0 - vec3(1.0) * s * 0.72;
  }
  return (length(q) - 0.28) * pow(2.0, -4.0);
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;

  // Hexagonal magenta/gold background grid
  vec2 gp = p * (4.0 + uScale * 3.0);
  vec2 r = vec2(1.0, 1.7320508);
  vec2 h = r * 0.5;
  vec2 a = mod(gp, r) - h;
  vec2 b = mod(gp - h, r) - h;
  vec2 gv = (dot(a, a) < dot(b, b)) ? a : b;
  vec3 col = proPalette(0.86) * flatStroke(abs(sdHexagon(gv, 0.46)), 0.03) * 0.52;

  vec3 ro = vec3(0.0, 0.0, -2.7);
  vec3 rd = normalize(vec3(p, 1.6));
  float dist = 0.0;
  bool hit = false;
  for (int i = 0; i < 56; i++) {
    float d = sac413_map(ro + rd * dist, t);
    if (d < 0.003) { hit = true; break; }
    dist += d * 0.75;
    if (dist > 6.5) break;
  }

  if (hit) {
    vec3 pos = ro + rd * dist;
    vec2 e = vec2(0.004, 0.0);
    vec3 n = normalize(vec3(
      sac413_map(pos + e.xyy, t) - sac413_map(pos - e.xyy, t),
      sac413_map(pos + e.yxy, t) - sac413_map(pos - e.yxy, t),
      sac413_map(pos + e.yyx, t) - sac413_map(pos - e.yyx, t)
    ));
    vec3 gold = mix(vec3(0.98, 0.80, 0.16), proPalette(0.14), 0.35);
    col = mix(col, studioShade3D(n, rd, gold, vec3(1.0), 0.96), 0.96);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SAC16_FLOWER_OF_LIFE_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float rad = 0.24 + 0.09 * uScale;
  vec2 qp = p * rot2D(t * 0.14);
  float dMin = abs(length(qp) - rad);

  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float ang = fi * TAU / 6.0;
    vec2 c1 = vec2(cos(ang), sin(ang)) * rad;
    vec2 c2 = vec2(cos(ang + PI / 6.0), sin(ang + PI / 6.0)) * rad * 1.73205;
    dMin = min(dMin, abs(length(qp - c1) - rad));
    dMin = min(dMin, abs(length(qp - c2) - rad));
  }

  float w = mix(0.012, 0.028, uThickness);
  vec3 goldBronze = mix(vec3(0.88, 0.62, 0.34), proPalette(0.16), 0.4);
  vec3 bgPattern = proPalette(0.12) * 0.06;
  vec3 col = bgPattern + shadeBevelShape(dMin - w, normalize(qp + 0.0001), w * 0.8, goldBronze, vec3(1.0), 0.95);
  col += renderNeonTube(dMin, w * 0.45, goldBronze) * 0.45;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SAC16_FRACTAL_SNOWFLAKE_GOLD = `${COMMON_GLSL_HEADER}
float sac415_juliaTrap(vec2 z, vec2 c, float ringTarget, int iters) {
  float orbitTrap = 10.0;
  for (int i = 0; i < 20; i++) {
    if (i >= iters) break;
    z = vec2(z.x * z.x - z.y * z.y, 2.0 * z.x * z.y) + c;
    orbitTrap = min(orbitTrap, abs(length(z) - ringTarget));
    if (dot(z, z) > 16.0) break;
  }
  return orbitTrap;
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec2 c = vec2(0.355 + 0.04 * cos(t * 0.45), 0.355 + 0.04 * sin(t * 0.38));

  // Capa 1: Tapiz fractal hexagonal/caleidoscópico continuo cubriendo 100% del 16:9
  vec2 qBg = p * rot2D(t * 0.06);
  float tileScale = mix(0.68, 1.25, uScale);
  vec2 zBg = abs(fract(qBg * tileScale + 0.5) - 0.5) * 2.15;
  vec2 foldN = vec2(0.5, 0.8660254);
  zBg -= 2.0 * min(0.0, dot(zBg, foldN)) * foldN;
  zBg = abs(zBg) * rot2D(-t * 0.09);

  float trapBg = sac415_juliaTrap(zBg, c, 0.58, 16);
  float edgeBg = exp(-trapBg * (8.5 + uComplexity * 7.5));
  vec3 cBg = proPalette(0.62 + trapBg * 0.85) * edgeBg * 0.72;

  // Capa 2: Filigrana fractal protagonista panorámica que integra centro y bordes
  vec2 zHero = p * (0.78 - 0.22 * uScale) * rot2D(t * 0.12);
  float trapHero = sac415_juliaTrap(zHero, c, 0.55, 20);
  float edgeHero = exp(-trapHero * (9.5 + uComplexity * 9.5));
  vec3 cHero = proPalette(0.14 + trapHero * 0.90) * edgeHero * 0.95;

  vec3 col = max(cBg, cHero) + cBg * cHero * 0.35;
  col *= (1.05 + 0.32 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SAC16_FRACTAL_DUMBBELL_3D = `${COMMON_GLSL_HEADER}
float sac416_map(vec3 p, float t) {
  vec3 q = rot3Y(p, t * 0.45);
  q = rot3X(q, 0.28);
  vec3 s = abs(q);
  float dEnd = length(vec2(max(s.x - 0.55, 0.0), length(s.yz) - 0.42)) - 0.18;
  float neck = length(s.yz) - (0.14 + 0.25 * pow(max(abs(q.x), 0.0001), 1.6));
  float dShell = max(neck, s.x - 0.85);
  float ripples = 0.035 * sin(s.x * 24.0 + s.y * 20.0 + t * 1.4);
  return min(dEnd, dShell) + ripples * (0.6 + 0.4 * uComplexity);
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 ro = vec3(0.0, 0.0, -3.0);
  vec3 rd = normalize(vec3(p, 1.6));

  float dist = 0.0;
  bool hit = false;
  for (int i = 0; i < 60; i++) {
    float d = sac416_map(ro + rd * dist, t);
    if (d < 0.0035) { hit = true; break; }
    dist += d * 0.65;
    if (dist > 7.0) break;
  }

  vec3 col = proPalette(0.52) * 0.03;
  if (hit) {
    vec3 pos = ro + rd * dist;
    vec2 e = vec2(0.004, 0.0);
    vec3 n = normalize(vec3(
      sac416_map(pos + e.xyy, t) - sac416_map(pos - e.xyy, t),
      sac416_map(pos + e.yxy, t) - sac416_map(pos - e.yxy, t),
      sac416_map(pos + e.yyx, t) - sac416_map(pos - e.yyx, t)
    ));
    float band = 0.5 + 0.5 * sin(pos.x * 16.0);
    col = studioShade3D(n, rd, proPalette(0.45 + band * 0.22), vec3(0.92), 0.95);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SAC16_MENGER_SPONGE_3D = `${COMMON_GLSL_HEADER}
float sac417_map(vec3 p, float t) {
  vec3 q = mod(p + vec3(0.0, 0.0, t * 1.2) + 1.0, 2.0) - 1.0;
  float d = sdRoundBox3D(q, vec3(0.95), 0.02);
  float s = 1.0;
  for (int m = 0; m < 3; m++) {
    vec3 a = mod(q * s, 2.0) - 1.0;
    s *= 3.0;
    vec3 r = abs(1.0 - 3.0 * abs(a));
    float da = max(r.x, r.y);
    float db = max(r.y, r.z);
    float dc = max(r.z, r.x);
    float c = (min(da, min(db, dc)) - 1.0) / s;
    d = max(d, c);
  }
  return d;
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  vec3 ro = vec3(0.28 * sin(t * 0.4), 0.28 * cos(t * 0.35), 0.0);
  vec3 rd = normalize(vec3(p, 1.45));

  float dist = 0.0;
  bool hit = false;
  for (int i = 0; i < 60; i++) {
    float d = sac417_map(ro + rd * dist, t);
    if (d < 0.0035) { hit = true; break; }
    dist += d * 0.72;
    if (dist > 10.0) break;
  }

  vec3 col = proPalette(0.14) * 0.04;
  if (hit) {
    vec3 pos = ro + rd * dist;
    vec2 e = vec2(0.004, 0.0);
    vec3 n = normalize(vec3(
      sac417_map(pos + e.xyy, t) - sac417_map(pos - e.xyy, t),
      sac417_map(pos + e.yxy, t) - sac417_map(pos - e.yxy, t),
      sac417_map(pos + e.yyx, t) - sac417_map(pos - e.yyx, t)
    ));
    vec3 gold = mix(vec3(0.95, 0.56, 0.14), proPalette(0.84), 0.38);
    col = mix(col, studioShade3D(n, rd, gold, proPalette(0.12), 0.94), exp(-dist * 0.16));
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SAC16_MANDELBULB_ORB = `${COMMON_GLSL_HEADER}
float sac418_map(vec3 p, float t, out float trap) {
  vec3 z = rot3Y(p, t * 0.35) * 1.15;
  float dr = 1.0;
  float r = 0.0;
  trap = 1.0;
  float pwr = 6.0 + 2.0 * sin(t * 0.4);
  for (int i = 0; i < 5; i++) {
    r = length(z);
    if (r > 2.2) break;
    trap = min(trap, r);
    float theta = acos(clamp(z.z / max(r, 0.0001), -1.0, 1.0));
    float phi = atan(z.y, z.x);
    float rP = pow(max(r, 0.0001), pwr - 1.0);
    dr = rP * pwr * dr + 1.0;
    float zr = rP * r;
    theta *= pwr;
    phi *= pwr;
    z = zr * vec3(sin(theta) * cos(phi), sin(phi) * sin(theta), cos(theta)) + p * 1.15;
  }
  return 0.5 * log(max(r, 0.0001)) * r / max(dr, 0.0001);
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  float r = max(length(p), 0.001);
  vec3 col = proPalette(0.84) * 0.28 * exp(-r * 2.2) * (0.7 + 0.3 * sin(atan(p.y, p.x) * 12.0 + t));

  vec3 ro = vec3(0.0, 0.0, -2.4);
  vec3 rd = normalize(vec3(p, 1.65));
  float dist = 0.0;
  bool hit = false;
  float trap = 1.0;
  for (int i = 0; i < 52; i++) {
    float d = sac418_map(ro + rd * dist, t, trap);
    if (d < 0.0035) { hit = true; break; }
    dist += d * 0.72;
    if (dist > 5.0) break;
  }

  if (hit) {
    vec3 pos = ro + rd * dist;
    vec2 e = vec2(0.004, 0.0);
    float tr0;
    vec3 n = normalize(vec3(
      sac418_map(pos + e.xyy, t, tr0) - sac418_map(pos - e.xyy, t, tr0),
      sac418_map(pos + e.yxy, t, tr0) - sac418_map(pos - e.yxy, t, tr0),
      sac418_map(pos + e.yyx, t, tr0) - sac418_map(pos - e.yyx, t, tr0)
    ));
    col = studioShade3D(n, rd, proPalette(0.76 + trap * 0.45), proPalette(0.18), 0.96);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SAC16_HARMONIC_STRING_HARP = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec2 sp = vec2(abs(p.x), p.y);
  float w = mix(0.0028, 0.0085, uThickness);
  vec3 col = vec3(0.0);

  int count = 8 + int(uComplexity * 6.0);
  for (int i = 0; i < 14; i++) {
    if (i >= count) break;
    float fi = float(i);
    float phase = fi * 0.35 + t * 1.1;
    float wave = 0.28 * sin(sp.x * (3.5 + uScale * 2.5) + phase) * cos(sp.y * 2.5 - phase * 0.6);
    float dStr = abs(sp.y - wave - (fi - 4.0) * 0.065);
    col += renderNeonTube(dStr, w, proPalette(0.32 + fi * 0.04)) * 0.42;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SAC16_LISSAJOUS_CAGE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec2 sp = vec2(abs(p.x), p.y);
  float w = mix(0.003, 0.0095, uThickness);
  vec3 col = vec3(0.0);
  float scaleK = 0.78 + uScale * 0.35;

  for (int i = 0; i < 8; i++) {
    float fi = float(i);
    float ph = fi * 0.44 + t * 0.9;
    float curveX = 0.65 * scaleK * sin(sp.y * 2.4 + ph);
    float curveY = 0.55 * scaleK * cos(sp.x * 2.8 - ph * 1.1);
    float d1 = abs(sp.x - abs(curveX));
    float d2 = abs(sp.y - curveY);
    col += renderNeonTube(d1, w, proPalette(0.14 + fi * 0.11)) * 0.45;
    col += renderNeonTube(d2, w, proPalette(0.58 + fi * 0.09)) * 0.45;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SAC16_SPIROGRAPH_ROSE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float r = length(p);
  float a = atan(p.y, p.x);
  float w = mix(0.003, 0.0095, uThickness);
  float petals = 6.0 + floor(uComplexity * 6.0);
  vec3 col = vec3(0.0);

  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float roseR = (0.38 + fi * 0.065) * (0.76 + uScale * 0.36) * abs(cos(a * petals * 0.5 + t * 0.45 + fi * 0.25));
    float dRose = abs(r - roseR);
    col += renderNeonTube(dRose, w, proPalette(0.42 + fi * 0.06)) * 0.62;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SAC16_CYMATIC_SNOWFLAKE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p) * (8.0 + uScale * 6.0);
  float a = atan(p.y, p.x);

  float m = 6.0;
  float n = 5.0 + floor(uComplexity * 4.0);
  float cym = sin(r * 1.4 - t * 1.5) * cos(m * a) + cos(r * 0.9 + t * 1.1) * sin(n * a * 2.0);
  float dNode = abs(cym);
  float w = mix(0.035, 0.095, uThickness);
  vec3 cIce = mix(vec3(0.75, 0.86, 1.0), proPalette(0.62), 0.38);
  vec3 col = renderNeonTube(dNode, w, cIce) * smoothstep(1.2, 0.05, length(p)) * (0.95 + 0.35 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SAC16_ATOMIC_FLOWER_STARBURST = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float r = length(p);
  float a = atan(p.y, p.x);
  float w = mix(0.003, 0.0095, uThickness);
  vec3 col = vec3(0.0);

  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    vec2 qp = p * rot2D(fi * PI / 6.0 + t * 0.25);
    qp.x *= 2.4;
    float dEllipse = abs(length(qp) - (0.48 + 0.14 * uScale));
    vec3 cOrb = (mod(fi, 2.0) < 0.5) ? proPalette(0.14) : proPalette(0.84);
    col += renderNeonTube(dEllipse, w, cOrb) * 0.72;
  }

  col += proPalette(0.88) * exp(-r * 10.0) * (0.8 + 0.5 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK GOB16 (424..439): GOBOS B&W OP-ART, MINIMAL CLUB Y CIRCUITOS CYBER
// ============================================================================

const SHADER_GOB16_OPART_DOTS_MANDALA = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  float a = atan(p.y, p.x);

  float rings = 8.0 + floor(uScale * 6.0);
  float rIdx = floor(r * rings);
  float fR = fract(r * rings) - 0.5;
  float dots = max(8.0, rIdx * 6.0);
  float spin = (mod(rIdx, 2.0) < 0.5 ? 1.0 : -1.0) * t * 0.7;
  float fA = fract((a + PI) / TAU * dots + spin) - 0.5;

  float dotSize = mix(0.18, 0.36, uThickness) * (0.7 + 0.3 * sin(rIdx - t * 3.0));
  float mask = flatFill(sdCircle(vec2(fR, fA), dotSize));
  vec3 fg = mix(proPalette(0.18 + rIdx * 0.08), vec3(0.84, 0.88, 0.94), 0.32) * 0.82;
  vec3 col = fg * mask * (0.90 + 0.22 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_GOB16_CHECKER_SPHERE_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float R = 0.42 + 0.14 * uScale;
  float r = length(p);
  float scaleG = 6.0 + floor(uComplexity * 6.0);
  vec3 col = vec3(0.0);

  if (r <= R) {
    float z = sqrt(max(R * R - r * r, 0.0001));
    vec3 n = normalize(vec3(p, z));
    float lon = atan(n.x, n.z) + t * 0.9;
    float lat = asin(clamp(n.y, -0.999, 0.999));
    vec2 chk = floor(vec2(lon / TAU * scaleG * 2.0, lat / PI * scaleG));
    float bw = mod(chk.x + chk.y, 2.0);
    col = mix(vec3(0.04), vec3(0.96), bw) * (0.45 + 0.65 * max(n.z, 0.0));
  } else {
    float dFloor = abs(p.y);
    if (dFloor > 0.08) {
      vec2 fp = vec2(p.x / dFloor, 0.5 / dFloor - t * 0.8);
      vec2 chk = floor(fp * scaleG * 0.5);
      float bw = mod(chk.x + chk.y, 2.0);
      col = mix(vec3(0.03), vec3(0.95), bw) * smoothstep(0.08, 0.28, dFloor);
    }
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_GOB16_SUNBURST_CHECKER_TUNNEL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float r = max(length(p), 0.04);
  float a = atan(p.y, p.x);

  float depthZ = 0.55 / r - t * 1.4;
  float rays = 20.0 + floor(uComplexity * 16.0);
  float chk = mod(floor(depthZ * 3.0) + floor((a + PI) / TAU * rays + t * 0.8), 2.0);
  float sunRays = mod(floor((a + PI) / TAU * rays), 2.0);
  float blendZone = smoothstep(0.22, 0.55, r);
  float pattern = mix(chk, sunRays, blendZone * 0.65);

  vec3 col = mix(vec3(0.03), vec3(0.97), pattern) * smoothstep(0.04, 0.2, r);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_GOB16_BIPOLAR_TORUS_OP = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec2 f1 = p - vec2(0.32, 0.0);
  vec2 f2 = p + vec2(0.32, 0.0);
  float u = log(max(length(f1) / max(length(f2), 0.02), 0.0001));
  float v = atan(f1.y, f1.x) - atan(f2.y, f2.x);

  float dens = 4.0 + floor(uScale * 4.0);
  float chk = mod(floor(u * dens - t * 1.6) + floor(v / TAU * dens * 4.0), 2.0);
  vec3 col = mix(vec3(0.03), vec3(0.97), chk);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_GOB16_CELESTIAL_STENCIL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float dens = 2.5 + floor(uScale * 3.5);
  vec2 f = fract(p * dens * 0.5) - 0.5;
  float w = mix(0.015, 0.045, uThickness);

  float dRing1 = abs(length(f) - 0.44);
  float dRing2 = abs(length(f * rot2D(t * 0.3)) - 0.24);
  float dDia = abs(sdDiamond(f * rot2D(-t * 0.3), 0.28));
  float gobo = max(flatStroke(min(dRing1, min(dRing2, dDia)), w), flatFill(sdSquare(f, 0.07)));

  vec3 col = mix(vec3(0.96), proPalette(0.45), 0.14) * clamp(gobo, 0.0, 1.0);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_GOB16_WAVY_SUNBURST_BW = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float r = length(p);
  float a = atan(p.y, p.x);

  float rays = 14.0 + floor(uComplexity * 10.0);
  float wave = a * rays + sin(r * (8.0 + uScale * 6.0) - t * 2.6) * 2.2 - t * 1.4;
  float bw = smoothstep(-0.14, 0.14, sin(wave));
  vec3 hiCol = mix(proPalette(0.20 + r * 0.18), vec3(0.80, 0.85, 0.92), 0.40) * 0.78;
  vec3 col = mix(vec3(0.03), hiCol, bw);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_GOB16_DIAMOND_OP_CORRIDOR = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float persp = max(abs(p.x) + abs(p.y) * 0.45, 0.06);
  vec2 uv = vec2(0.55 / persp - t * 1.2, atan(p.y, p.x) / TAU * 8.0);
  vec2 f = fract(uv * (2.5 + uScale * 2.5)) - 0.5;

  float dDia = abs(sdDiamond(f, 0.34));
  float w = mix(0.04, 0.11, uThickness);
  float stroke = flatStroke(dDia, w);
  float bw = mix(stroke, 1.0 - stroke, mod(floor(uv.x) + floor(uv.y), 2.0) * 0.25);
  vec3 col = vec3(0.96) * clamp(bw, 0.0, 1.0) * smoothstep(0.05, 0.25, persp);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_GOB16_STAR_GOBO_MANDALA = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float r = length(p);
  float a = atan(p.y, p.x);
  float w = mix(0.004, 0.012, uThickness);
  float scaleK = 0.78 + uScale * 0.36;
  vec3 col = vec3(0.0);

  vec2 qp = p * rot2D(t * 0.22);
  float petals = 8.0;
  float mandala1 = abs(r - (0.34 + 0.10 * cos(a * petals + t)) * scaleK);
  float mandala2 = abs(r - (0.58 + 0.06 * sin(a * petals * 2.0 - t)) * scaleK);
  float dSq1 = abs(sdSquare(qp, 0.26 * scaleK));
  float dSq2 = abs(sdSquare(qp * rot2D(PI / 4.0), 0.26 * scaleK));

  float line = flatStroke(min(min(mandala1, mandala2), min(dSq1, dSq2)), w);
  float outerDots = flatFill(sdCircle(vec2(abs(fract((a + PI) / TAU * 24.0) - 0.5), (r - 0.72 * scaleK) * 18.0), 0.22));
  col = vec3(0.97) * clamp(line + outerDots, 0.0, 1.0);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_GOB16_MINIMAL_SQUARE_TUNNEL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float w = mix(0.003, 0.01, uThickness);
  vec3 col = vec3(0.0);
  const int FRAMES = 10;

  for (int i = 0; i < FRAMES; i++) {
    float fi = float(i);
    float z = fract(fi / float(FRAMES) + t * 0.16);
    float size = 0.05 * exp(z * 2.95) * (0.8 + uScale * 0.35);
    float dSq = abs(sdSquare(p * rot2D(z * 1.15 - t * 0.25), size));
    float fade = smoothstep(0.04, 0.22, z) * smoothstep(1.0, 0.85, z);
    col += vec3(0.97) * flatStroke(dSq, w * (0.4 + 0.8 * z)) * fade;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_GOB16_MINIMAL_WHITE_RINGS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.45;
  float r = length(p);
  float a = atan(p.y, p.x);
  float w = mix(0.005, 0.018, uThickness);
  vec3 col = vec3(0.0);

  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    float rad = (0.18 + fi * 0.14) * (0.78 + uScale * 0.36);
    float dir = (mod(fi, 2.0) < 0.5) ? 1.0 : -1.0;
    float gate = smoothstep(0.0, 0.12, sin(a * (2.0 + fi) + t * dir * 1.2));
    float dRing = abs(r - rad);
    col += vec3(0.95) * flatStroke(dRing, w * (1.2 - fi * 0.15)) * gate;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_GOB16_TURQUOISE_LOZENGES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float dens = 3.5 + floor(uScale * 4.5);
  vec2 f = fract(p * dens * 0.5) - 0.5;

  float dEye = abs(length(vec2(f.x, f.y * 1.45)) - 0.36);
  float dEye2 = abs(length(vec2(f.x, f.y * 1.45)) - 0.22);
  float w = mix(0.02, 0.055, uThickness);
  vec3 cTurq = mix(vec3(0.18, 0.90, 0.92), proPalette(0.45), 0.35);
  float pulse = 0.72 + 0.28 * sin(t * 2.2);
  vec3 col = renderNeonTube(min(dEye, dEye2), w, cTurq) * pulse;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_GOB16_HEX_BEACON_MINIMAL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float w = mix(0.006, 0.022, uThickness);
  float size = 0.28 + 0.12 * uScale + 0.04 * uBeatPulse;
  vec2 qp = p * rot2D(t * 0.2);

  float dHex1 = abs(sdHexagon(qp, size));
  float dHex2 = abs(sdHexagon(qp * rot2D(PI / 6.0), size * 1.25));
  float a = atan(qp.y, qp.x);
  float rays = 0.45 + 0.55 * abs(sin(a * 6.0 + t * 0.9));

  vec3 col = vec3(0.96) * (flatStroke(dHex1, w) + flatStroke(dHex2, w * 0.65) * 0.85);
  col += vec3(0.92) * exp(-dHex1 * 12.0) * rays * 0.45;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_GOB16_MINIMAL_STACK_FRAMES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float w = mix(0.005, 0.015, uThickness);
  vec3 col = vec3(0.0);

  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    float ang = t * (0.45 + fi * 0.15) * ((mod(fi, 2.0) < 0.5) ? 1.0 : -1.0);
    vec2 center = vec2(cos(t * 0.8 + fi * 1.57), sin(t * 0.7 + fi * 1.57)) * 0.14;
    vec2 qp = (p - center) * rot2D(ang);
    float dSq = abs(sdSquare(qp, (0.28 + fi * 0.06) * (0.78 + uScale * 0.35)));
    col += renderNeonTube(dSq, w, proPalette(0.18 + fi * 0.22)) * 0.85;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_GOB16_TWIN_LED_ROULETTE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.5;
  vec3 col = vec3(0.0);

  for (int side = 0; side < 2; side++) {
    float sgn = (side == 0) ? -1.0 : 1.0;
    vec2 wp = p - vec2(sgn * 0.44, 0.0);
    float r = length(wp);
    float a = atan(wp.y, wp.x);
    float ringIdx = floor(r * 16.0);
    float fR = fract(r * 16.0) - 0.5;
    float fA = fract((a + PI) / TAU * 36.0 + t * sgn * (0.6 + ringIdx * 0.1)) - 0.5;
    float onGate = step(r, 0.42) * step(0.08, r);
    float dSeg = sdRoundedBox(vec2(fR, fA), vec2(0.32, 0.28), 0.04);
    col += proPalette(0.14 + ringIdx * 0.18) * flatFill(dSeg) * onGate * (0.9 + 0.35 * uBeatPulse);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_GOB16_PCB_CIRCUIT_COBALT = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec2 sp = vec2(abs(p.x), abs(p.y));
  float dens = 4.0 + floor(uScale * 4.0);
  vec2 f = abs(fract(sp * dens) - 0.5);

  float dTrace = min(f.x, f.y);
  float dDiag = abs(f.x - f.y) * 0.7071;
  float w = mix(0.018, 0.055, uThickness);
  float pulse = 0.45 + 0.55 * sin((sp.x + sp.y) * 10.0 - t * 3.8);

  vec3 cCobalt = mix(vec3(0.16, 0.42, 1.0), proPalette(0.48), 0.35);
  vec3 col = renderNeonTube(min(dTrace, dDiag), w, cCobalt) * pulse * (0.9 + 0.3 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_GOB16_CYBER_MOTHERBOARD_AMBER = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec2 sp = vec2(abs(p.x), abs(p.y));
  float dens = 5.0 + floor(uScale * 6.0);
  vec2 g = sp * dens;
  vec2 cid = floor(g);
  vec2 f = fract(g) - 0.5;

  float blockGate = step(0.42, hash21(cid + floor(t * 0.5)));
  float dPad = sdRoundedBox(f, vec2(0.36, 0.24), 0.04);
  float dBus = min(abs(f.x), abs(f.y));
  vec3 cAmber = mix(vec3(0.98, 0.72, 0.12), proPalette(0.12), 0.35);

  vec3 col = cAmber * (flatFill(dPad) * blockGate * 0.88 + flatStroke(dBus, 0.03) * 0.55);
  col += cAmber * exp(-max(dPad, 0.0) * 12.0) * blockGate * 0.35;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

export const EXTRA_SHADERS_SAC_GOB = [
  // BANK SAC16 (408..423)
  SHADER_SAC16_SPIROGRAPH_TRIANGLE,
  SHADER_SAC16_WOVEN_PENTAGRAM,
  SHADER_SAC16_METATRON_MANDALA,
  SHADER_SAC16_HEX_STAR_NODES,
  SHADER_SAC16_TRI_PRISM_ASTRONOMY,
  SHADER_SAC16_SIERPINSKI_GOLD_3D,
  SHADER_SAC16_FLOWER_OF_LIFE_3D,
  SHADER_SAC16_FRACTAL_SNOWFLAKE_GOLD,
  SHADER_SAC16_FRACTAL_DUMBBELL_3D,
  SHADER_SAC16_MENGER_SPONGE_3D,
  SHADER_SAC16_MANDELBULB_ORB,
  SHADER_SAC16_HARMONIC_STRING_HARP,
  SHADER_SAC16_LISSAJOUS_CAGE,
  SHADER_SAC16_SPIROGRAPH_ROSE,
  SHADER_SAC16_CYMATIC_SNOWFLAKE,
  SHADER_SAC16_ATOMIC_FLOWER_STARBURST,
  // BANK GOB16 (424..439)
  SHADER_GOB16_OPART_DOTS_MANDALA,
  SHADER_GOB16_CHECKER_SPHERE_3D,
  SHADER_GOB16_SUNBURST_CHECKER_TUNNEL,
  SHADER_GOB16_BIPOLAR_TORUS_OP,
  SHADER_GOB16_CELESTIAL_STENCIL,
  SHADER_GOB16_WAVY_SUNBURST_BW,
  SHADER_GOB16_DIAMOND_OP_CORRIDOR,
  SHADER_GOB16_STAR_GOBO_MANDALA,
  SHADER_GOB16_MINIMAL_SQUARE_TUNNEL,
  SHADER_GOB16_MINIMAL_WHITE_RINGS,
  SHADER_GOB16_TURQUOISE_LOZENGES,
  SHADER_GOB16_HEX_BEACON_MINIMAL,
  SHADER_GOB16_MINIMAL_STACK_FRAMES,
  SHADER_GOB16_TWIN_LED_ROULETTE,
  SHADER_GOB16_PCB_CIRCUIT_COBALT,
  SHADER_GOB16_CYBER_MOTHERBOARD_AMBER
];
