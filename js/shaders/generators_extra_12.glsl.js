/**
 * AETHER-VJ: Extra Shaders Pack 12 — Mega-Banks ARC16 & HYT16 (Indices 472..503)
 *   - BANK ARC16 (472..487) [ARC16]: Arquitectura Bronce 3D, Núcleos y Salas Futuristas (16)
 *   - BANK HYT16 (488..503) [HYT16]: Hiper-Túneles 3D, Portales Eléctricos y Puertas Transformer (16)
 */

import { COMMON_GLSL_HEADER } from './common.glsl.js';

// ============================================================================
// BANK ARC16 (472..487): ARQUITECTURA BRONCE 3D, NÚCLEOS Y SALAS FUTURISTAS
// ============================================================================

const SHADER_ARC16_BRONZE_DIAMOND_VAULT = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec2 sp = vec2(abs(p.x), abs(p.y));
  vec3 bronze = mix(vec3(0.72, 0.52, 0.34), proPalette(0.14), 0.32);
  vec3 col = bronze * 0.04;

  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    float s = (0.28 + fi * 0.16) * (0.78 + uScale * 0.36);
    float dDia = sdDiamond(p * rot2D(0.05 * sin(t + fi)), s);
    float rib = abs(dDia) - mix(0.014, 0.032, uThickness);
    col += shadeBevelShape(rib, normalize(p + 0.0001), 0.024, bronze * (0.45 + 0.15 * fi), proPalette(0.16), 0.95);
    col += renderNeonTube(abs(dDia), 0.003, proPalette(0.16)) * 0.35;
  }

  float crossBeam = abs(sp.x - sp.y * 0.65) - 0.018;
  col += shadeBevelShape(crossBeam, normalize(sp + 0.0001), 0.02, bronze * 0.6, vec3(1.0, 0.85, 0.65), 0.9);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ARC16_CHROME_BRONZE_ARCHES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 bronze = mix(vec3(0.76, 0.58, 0.42), proPalette(0.16), 0.35);
  vec3 col = vec3(0.0);

  for (int i = 0; i < 5; i++) {
    float fi = float(i);
    float z = fract(fi * 0.2 + t * 0.14);
    float rad = mix(0.16, 0.88, z) * (0.8 + uScale * 0.35);
    float archW = mix(0.025, 0.075, uThickness) * (0.5 + 0.6 * z);
    float dArch = abs(length(vec2(p.x, p.y * 0.85)) - rad) - archW;
    float fade = smoothstep(0.04, 0.22, z) * (1.0 - smoothstep(0.82, 1.0, z));
    col += shadeBevelShape(dArch, normalize(p + 0.0001), archW * 0.7, bronze * (0.5 + 0.5 * z), vec3(1.0, 0.88, 0.7), 0.96) * fade;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ARC16_TITANIUM_GOTHIC_ARCH = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec2 sp = vec2(abs(p.x), p.y);
  vec3 titanium = mix(vec3(0.54, 0.56, 0.62), proPalette(0.14), 0.22);
  vec3 col = vec3(0.0);

  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    float sc = 0.26 + fi * 0.18 + 0.06 * sin(t + fi * 0.8);
    float dArch = abs(length(vec2(sp.x * 1.15, sp.y + 0.25)) - sc) - 0.03;
    col += shadeBevelShape(dArch, normalize(vec2(sp.x, sp.y + 0.25) + 0.0001), 0.028, titanium, proPalette(0.14), 0.96);
    col += renderNeonTube(abs(dArch + 0.025), 0.003, proPalette(0.14)) * 0.45;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ARC16_MECHANICAL_IRIS_VAULT = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  float a = atan(p.y, p.x);

  float ribs = 12.0 + floor(uComplexity * 8.0);
  float ribDist = abs(fract((a + PI) / TAU * ribs + 0.2 * sin(r * 6.0 - t * 1.4)) - 0.5) - 0.18;
  vec3 bronze = mix(vec3(0.74, 0.52, 0.30), proPalette(0.14), 0.35);
  float blade = (1.0 - smoothstep(-0.02, 0.08, ribDist)) * smoothstep(0.15, 0.32, r);
  float ring = exp(-abs(r - (0.34 + 0.1 * uScale)) * 12.0);
  vec3 col = bronze * blade * (0.55 + 0.45 * cos(r * 14.0 - t * 2.0)) + proPalette(0.16) * ring * 0.85;
  col += proPalette(0.14) * exp(-abs(p.y) * 24.0) * 0.45;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ARC16_GOLDEN_ARCH_RIBS_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = max(length(p), 0.04);
  float a = atan(p.y, p.x);

  float zRib = 0.7 / r + t * 1.1;
  float fRib = fract(zRib) - 0.5;
  float dRib = abs(fRib) - mix(0.12, 0.28, uThickness);
  float panels = 0.55 + 0.45 * cos(a * (8.0 + floor(uComplexity * 6.0)));
  vec3 bronze = mix(vec3(0.76, 0.56, 0.36), proPalette(0.14), 0.35);
  vec3 col = bronze * flatFill(dRib) * panels * smoothstep(0.05, 0.32, r) * (0.9 + 0.25 * uBeatPulse);
  col += proPalette(0.16) * exp(-abs(dRib) * 14.0) * smoothstep(0.05, 0.32, r) * 0.45;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ARC16_GYROSCOPE_DOME_GOLD = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec2 sp = vec2(abs(p.x), p.y);
  vec3 gold = mix(vec3(0.86, 0.64, 0.28), proPalette(0.14), 0.35);
  vec3 col = vec3(0.0);

  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    vec2 center = vec2(0.32, 0.0);
    float dRing = abs(length(sp - center) - (0.28 + fi * 0.14) * (0.78 + uScale * 0.35)) - mix(0.012, 0.032, uThickness);
    col += shadeBevelShape(dRing, normalize(sp - center + 0.0001), 0.025, gold * (0.6 + 0.1 * fi), vec3(1.0, 0.9, 0.6), 0.96);
  }
  float spoke = abs(p.y - 0.18 * sin(p.x * 6.0 + t)) - 0.012;
  col += renderNeonTube(spoke, 0.004, gold) * 0.55;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ARC16_COPPER_PANORAMIC_HALL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float persp = max(abs(p.y), 0.06);
  vec2 hall = vec2(p.x / persp, 0.45 / persp + t * 0.85);
  float ribZ = abs(fract(hall.y) - 0.5) - mix(0.1, 0.24, uThickness);
  float sideBand = smoothstep(0.18, 0.8, abs(p.x));

  vec3 copper = mix(vec3(0.72, 0.44, 0.26), proPalette(0.12), 0.35);
  vec3 col = copper * flatFill(ribZ) * smoothstep(0.06, 0.28, persp) * (0.65 + 0.35 * sideBand);
  col += proPalette(0.14) * exp(-abs(p.y) * 18.0) * 0.35;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ARC16_CUBE_CORE_ARCS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 col = vec3(0.0);
  float w = mix(0.004, 0.012, uThickness);

  // Beveled glowing cyan hex/cube core
  float dHex = sdHexagon(p * rot2D(t * 0.35), 0.22 + 0.06 * uScale + 0.025 * uBeatPulse);
  col += shadeBevelShape(dHex, normalize(p + 0.0001), 0.04, proPalette(0.46), vec3(0.95), 0.95);
  col += renderNeonTube(abs(dHex), w, proPalette(0.48)) * 0.85;

  // Radial rotating segmented crimson/teal HUD arcs
  float r = length(p);
  float a = atan(p.y, p.x);
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    float dir = (mod(fi, 2.0) < 0.5) ? 1.0 : -1.0;
    float gate = smoothstep(0.0, 0.14, sin(a * (3.0 + fi) + t * dir * 1.4));
    float dRing = abs(r - (0.34 + fi * 0.11) * (0.8 + uScale * 0.35));
    col += renderNeonTube(dRing, w * 0.85, (i == 1 ? proPalette(0.90) : proPalette(0.46))) * gate;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ARC16_PRISM_ORBITAL_RINGS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.45;
  vec3 col = vec3(0.0);
  float w = mix(0.004, 0.012, uThickness);

  // Dark faceted triangle prism core
  vec2 tp = p * rot2D(t * 0.38);
  float dTri = sdEquilateralTriangle(tp, 0.26 + 0.08 * uScale);
  col += shadeBevelShape(dTri, normalize(tp + 0.0001), 0.045, vec3(0.10, 0.16, 0.24), proPalette(0.46), 0.92);
  col += renderNeonTube(abs(dTri), w * 0.75, proPalette(0.46)) * 0.75;

  // Tilted orbital crimson laser rings
  for (int i = 0; i < 2; i++) {
    float fi = float(i);
    vec2 ep = p * rot2D(0.55 * (fi == 0.0 ? 1.0 : -1.0) + t * 0.25);
    ep.y *= 2.4;
    float dOrbit = abs(length(ep) - (0.48 + 0.12 * uScale));
    col += renderNeonTube(dOrbit, w, proPalette(0.92));
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ARC16_ISOMETRIC_NEON_TEMPLE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 col = vec3(0.0);
  float w = mix(0.004, 0.012, uThickness);

  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    float yShift = (fi - 1.5) * 0.22 + 0.05 * sin(t * 2.0 + fi);
    vec2 qp = vec2(p.x, (p.y - yShift) * 1.75) * rot2D(0.785398);
    float rad = (0.38 - fi * 0.055) * (0.8 + uScale * 0.35);
    float dTier = sdRoundedBox(qp, vec2(rad), 0.03);
    vec3 cTier = (mod(fi, 2.0) < 0.5) ? proPalette(0.52) : proPalette(0.86);
    vec3 tierBody = shadeBevelShape(dTier, normalize(qp + 0.0001), 0.04, cTier * 0.35, cTier, 0.9);
    col = mix(col, tierBody + renderNeonTube(abs(dTier), w, cTier), flatFill(dTier) + 0.2);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ARC16_EXTRUDED_TRIANGLES_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 col = vec3(0.0);
  float w = mix(0.004, 0.012, uThickness);

  // Subtle LED dot backdrop
  vec2 f = fract(p * 14.0) - 0.5;
  col += proPalette(0.46) * flatFill(sdCircle(f, 0.16)) * 0.24;

  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    float s = (0.58 - fi * 0.12) * (0.8 + uScale * 0.32);
    float dTri = sdEquilateralTriangle(p + vec2(0.0, -0.06 + fi * 0.025 * sin(t * 2.0)), s);
    vec3 cTri = (mod(fi, 2.0) < 0.5) ? proPalette(0.52) : proPalette(0.90);
    col += shadeBevelShape(abs(dTri) - 0.025, normalize(p + 0.0001), 0.022, cTri * 0.65, vec3(0.95), 0.9);
    col += renderNeonTube(abs(dTri), w, cTri) * 0.75;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ARC16_ANTIMATTER_CURVED_HALL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float pillars = 14.0 + floor(uScale * 10.0);
  float curveY = abs(p.y) + 0.14 * (p.x * p.x);

  float gx = abs(fract(p.x * pillars * 0.5 + t * 0.35) - 0.5);
  float dPillar = gx - 0.38;
  float stripGlow = exp(-abs(curveY - 0.52) * 18.0);
  vec3 cCyan = mix(vec3(0.18, 0.68, 1.0), proPalette(0.46), 0.35);

  vec3 walls = vec3(0.14, 0.18, 0.26) * flatFill(dPillar) * (1.0 - smoothstep(0.42, 0.52, curveY));
  vec3 col = walls + cCyan * stripGlow * (flatFill(dPillar - 0.04) * 1.15 + 0.45) * (0.9 + 0.3 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ARC16_AQUATICA_SPHERE_CAVERN = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = max(length(p), 0.06);
  float a = atan(p.y, p.x);

  vec2 polar = vec2(0.7 / r - t * 1.1, (a + PI) / TAU * (14.0 + floor(uComplexity * 8.0)));
  vec2 cid = floor(polar);
  vec2 f = fract(polar) - 0.5;
  float h = hash21(cid);
  float sRad = mix(0.24, 0.42, h);
  float dSphere = sdCircle(f, sRad);
  vec3 cDrop = mix(vec3(0.16, 0.54, 0.96), proPalette(0.46 + h * 0.18), 0.4);
  vec3 col = shadeBevelShape(dSphere, normalize(f + 0.0001), sRad * 0.65, cDrop, vec3(0.95), 1.0) * smoothstep(0.06, 0.34, r);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ARC16_CURVED_ARENA_MATRIX = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float curve = 1.0 - 0.25 * p.x * p.x;
  vec2 cp = vec2(p.x, p.y / max(curve, 0.35));
  vec2 g = cp * vec2(14.0 + uScale * 10.0, 10.0);
  vec2 cid = floor(g + vec2(t * 2.2, 0.0));
  vec2 f = fract(g + vec2(t * 2.2, 0.0)) - 0.5;

  float bar = 0.5 + 0.5 * sin(cid.x * 0.4 - t * 2.8 + cos(cid.y * 0.8));
  float dCell = sdRoundedBox(f, vec2(0.40, 0.36), 0.04);
  vec3 cBlue = mix(vec3(0.32, 0.52, 1.0), vec3(0.96), smoothstep(0.65, 0.98, bar));
  vec3 col = mix(cBlue, proPalette(0.48), 0.28) * flatFill(dCell) * (0.22 + 0.95 * bar) * exp(-abs(p.y) * 0.5);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ARC16_PYRAMID_PORTAL_3D = `${COMMON_GLSL_HEADER}
float arc486_map(vec3 p, float t) {
  vec3 q = rot3Y(p - vec3(0.0, 0.15 + 0.06 * sin(t * 1.4), 0.0), t * 0.55);
  float s = 0.68 + 0.2 * uScale;
  float cone = max(abs(q.x) + abs(q.z) - (0.65 + q.y * 0.55) * s, abs(q.y) - 0.72 * s);
  return cone * 0.7;
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 ro = vec3(0.0, 0.25, -2.9);
  vec3 rd = normalize(vec3(p.x, p.y - 0.05, 1.6));

  float dist = 0.0;
  bool hit = false;
  for (int i = 0; i < 48; i++) {
    float d = arc486_map(ro + rd * dist, t);
    if (d < 0.004) { hit = true; break; }
    dist += d * 0.72;
    if (dist > 7.0) break;
  }

  vec3 col = proPalette(0.46) * 0.05;
  // Glowing cyan floor portal ring
  vec2 floorP = vec2(p.x, (p.y + 0.58) * 3.2);
  float dRing = abs(length(floorP) - (0.58 + 0.08 * uScale));
  col += renderNeonTube(dRing, 0.015, proPalette(0.46)) * 0.85;

  if (hit) {
    vec3 pos = ro + rd * dist;
    vec2 e = vec2(0.005, 0.0);
    vec3 n = normalize(vec3(
      arc486_map(pos + e.xyy, t) - arc486_map(pos - e.xyy, t),
      arc486_map(pos + e.yxy, t) - arc486_map(pos - e.yxy, t),
      arc486_map(pos + e.yyx, t) - arc486_map(pos - e.yyx, t)
    ));
    float seam = exp(-abs(fract(pos.y * 4.0) - 0.5) * 14.0);
    col = mix(col, studioShade3D(n, rd, vec3(0.10, 0.14, 0.22), proPalette(0.48), 0.94) + proPalette(0.48) * seam * 0.85, 0.95);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ARC16_SPLIT_OCTA_MONOLITH = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 col = proPalette(0.48) * 0.04;
  float w = mix(0.004, 0.011, uThickness);

  // Split central diamond monolith
  float gap = 0.03 + 0.025 * uBeatPulse;
  vec2 mp = vec2(p.x, abs(p.y) - gap);
  float dMono = sdDiamond(mp, 0.34 + 0.1 * uScale);
  col += shadeBevelShape(dMono, normalize(mp + 0.0001), 0.05, vec3(0.10, 0.16, 0.26), proPalette(0.48), 0.95);
  col += renderNeonTube(abs(dMono), w, proPalette(0.48));

  // Flanking floating diamond crystals
  for (int i = 0; i < 2; i++) {
    float sgn = (i == 0) ? -1.0 : 1.0;
    vec2 sp = p - vec2(sgn * 0.62, 0.06 * sin(t * 1.4 + sgn));
    float dSat = sdDiamond(sp, 0.12);
    col += shadeBevelShape(dSat, normalize(sp + 0.0001), 0.03, vec3(0.12, 0.18, 0.28), proPalette(0.48), 0.9);
    col += renderNeonTube(abs(dSat), w * 0.7, proPalette(0.48));
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK HYT16 (488..503): HIPER-TÚNELES 3D, PORTALES ELÉCTRICOS & PUERTAS
// ============================================================================

const SHADER_HYT16_HYPER_SPIRAL_TWIST = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.56;
  float r = max(length(p), 0.04);
  float a = atan(p.y, p.x);

  float swirl = a * 2.0 + 1.1 / r - t * 2.2;
  float streaks = pow(max(0.5 + 0.5 * sin(swirl * (8.0 + uComplexity * 6.0)), 0.0001), 4.0);
  float fade = smoothstep(0.05, 0.32, r);
  vec3 cWarp = mix(proPalette(0.78), proPalette(0.46), streaks);
  vec3 col = cWarp * streaks * fade * (1.1 + 0.35 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HYT16_AQUA_PINWHEEL_DOTS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.50;
  float r = max(length(p), 0.04);
  float a = atan(p.y, p.x);

  float arms = 12.0 + floor(uComplexity * 8.0);
  float zLog = log(r) * 2.2 - t * 1.4;
  vec2 g = vec2(zLog * 2.4, (a + PI) / TAU * arms + zLog * 1.4);
  vec2 f = fract(g) - 0.5;
  float dDot = sdCircle(f, mix(0.18, 0.36, uThickness));
  vec3 cAqua = mix(vec3(0.14, 0.86, 1.0), proPalette(0.46), 0.35);
  vec3 col = cAqua * (flatFill(dDot) + exp(-max(dDot, 0.0) * 12.0) * 0.45) * smoothstep(0.05, 0.3, r);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HYT16_STAINED_GLASS_DIAMOND = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float d = max(abs(p.x) + abs(p.y), 0.06);
  float z = 0.7 / d + t * 1.3;
  float a = atan(p.y, p.x);

  vec2 g = vec2(z * 2.0, (a + PI) / TAU * 16.0);
  vec2 cid = floor(g);
  vec2 f = fract(g) - 0.5;
  float dTile = sdRoundedBox(f, vec2(0.40), 0.04);
  vec3 cGlass = proPalette(0.14 + hash21(cid) * 0.75);
  vec3 col = shadeBevelShape(dTile, normalize(f + 0.0001), 0.12, cGlass, vec3(0.95), 0.9) * smoothstep(0.06, 0.3, d);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HYT16_ELECTRIC_DIAMOND_BOLTS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.55;
  vec3 col = vec3(0.0);
  float w = mix(0.004, 0.013, uThickness);

  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    float z = fract(fi * 0.25 + t * 0.22);
    float s = 0.08 * exp(z * 2.75) * (0.78 + uScale * 0.36);
    float boltJitter = snoise2D(p * 12.0 + vec2(t * 4.0, fi)) * (0.018 + 0.025 * uChaos + 0.02 * uAudioFFT.z);
    float dDia = abs(sdDiamond(p, s) + boltJitter);
    float fade = smoothstep(0.04, 0.22, z) * (1.0 - smoothstep(0.82, 1.0, z));
    col += renderNeonTube(dDia, w * (0.45 + 0.7 * z), mix(vec3(0.22, 0.52, 1.0), proPalette(0.48), 0.35)) * fade;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HYT16_PLASMA_SILK_WARP = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.52;
  vec2 bend = p + vec2(0.18 * sin(t * 1.1), 0.14 * cos(t * 0.9));
  float r = max(length(bend), 0.04);
  float a = atan(bend.y, bend.x);

  float flow = 0.65 / r - t * 1.8 + 0.5 * sin(a * 3.0 + t);
  float lines = 0.5 + 0.5 * sin(a * (10.0 + floor(uComplexity * 8.0)) + flow * 2.5);
  float silk = pow(max(lines, 0.0001), 3.0);
  vec3 cSilk = mix(proPalette(0.76), vec3(0.95, 0.78, 1.0), silk * 0.65);
  vec3 col = cSilk * (0.25 + 0.95 * silk) * smoothstep(0.04, 0.28, r);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HYT16_TRIANGLE_DOT_TUNNEL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  vec3 col = vec3(0.0);
  const int RINGS = 10;

  for (int i = 0; i < RINGS; i++) {
    float fi = float(i);
    float z = fract(fi / float(RINGS) + t * 0.18);
    float size = 0.06 * exp(z * 2.95) * (0.8 + uScale * 0.35);
    vec2 qp = p * rot2D(z * 1.2 - t * 0.25);
    float dTri = abs(sdEquilateralTriangle(qp, size));
    float a = atan(qp.y, qp.x);
    float dots = (1.0 - smoothstep(0.12, 0.28, abs(fract(a * 24.0 / TAU) - 0.5)));
    float fade = smoothstep(0.04, 0.2, z) * (1.0 - smoothstep(0.84, 1.0, z));
    col += proPalette(0.18 + z * 0.65) * renderNeonTube(dTri, 0.005, proPalette(0.18 + z * 0.65)).r * dots * fade * 1.25;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HYT16_HALLSHINE_OCTA_CORRIDOR = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.5;
  float r = max(length(p), 0.05);
  float a = atan(p.y, p.x);

  float sectors = 8.0;
  float sec = abs(fract((a + PI) / TAU * sectors) - 0.5);
  float dSec = sec - 0.42;
  float panels = (1.0 - smoothstep(-0.04, 0.0, dSec)) * smoothstep(0.24, 0.36, r);
  float pulse = 0.65 + 0.35 * sin(floor((a + PI) / TAU * sectors) * 1.7 + t * 4.0);
  vec3 cPanel = mix(vec3(0.96), proPalette(0.76), 0.22);
  vec3 col = cPanel * panels * pulse * (0.9 + 0.3 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HYT16_HEX_VORTEX_BLOCKS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.5;
  float r = max(length(p), 0.05);
  float a = atan(p.y, p.x);

  float z = 0.65 / r + t * 1.5;
  vec2 g = vec2(z * 2.2, (a + PI) / TAU * 14.0 + z * 0.8);
  vec2 cid = floor(g);
  vec2 f = fract(g) - 0.5;
  float dHex = sdHexagon(f, mix(0.26, 0.40, uThickness));
  vec3 cBlock = (mod(cid.x + cid.y, 2.0) < 0.5) ? proPalette(0.86) : proPalette(0.46);
  vec3 col = shadeBevelShape(dHex, normalize(f + 0.0001), 0.12, cBlock, vec3(0.95), 0.9) * smoothstep(0.05, 0.32, r);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HYT16_TRANSFORMER_GATE_RADIAL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float r = length(p);
  float a = atan(p.y, p.x);

  float blades = 10.0 + floor(uComplexity * 6.0);
  float sec = abs(fract((a + PI) / TAU * blades + t * 0.15) - 0.5);
  float slide = 0.24 + 0.16 * sin(t * 1.8) + 0.05 * uBeatPulse;
  float dArm = max(abs(sec) - 0.36, slide - r);
  vec3 metal = mix(vec3(0.18, 0.42, 0.88), proPalette(0.48), 0.45);
  vec3 col = shadeBevelShape(dArm, normalize(p + 0.0001), 0.06, metal, proPalette(0.32), 0.95);
  col += renderNeonTube(abs(r - slide), 0.005, proPalette(0.48)) * 0.7;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HYT16_TRIPLE_TURBINE_GATE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  float a = atan(p.y, p.x);

  float sec = abs(fract((a + PI) / TAU * 3.0 + t * 0.12) - 0.5);
  float gateR = 0.26 + 0.08 * sin(t * 1.6);
  float dBulkhead = max(abs(sec) - 0.40, gateR - r);
  vec3 metal = mix(vec3(0.12, 0.58, 0.72), proPalette(0.46), 0.4);
  vec3 col = shadeBevelShape(dBulkhead, normalize(p + 0.0001), 0.06, metal, vec3(0.95), 0.94);
  col += renderNeonTube(abs(sdEquilateralTriangle(p * rot2D(t * 0.12), gateR * 0.65)), 0.005, proPalette(0.46));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HYT16_CYAN_BLOCK_TUNNEL_3D = `${COMMON_GLSL_HEADER}
float hyt498_map(vec3 p, float t, out float hueVal) {
  float a = atan(p.y, p.x);
  float r = length(p.xy);
  vec2 g = vec2(a * 16.0 / TAU, p.z + t * 1.8);
  vec2 cid = floor(g);
  hueVal = hash21(cid);
  float disp = 0.18 * sin(hueVal * TAU + t * 2.2) + 0.08 * uBeatPulse;
  float dTube = (0.98 + 0.16 * uScale) - r - disp;
  return dTube * 0.65;
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 ro = vec3(0.0, 0.0, 0.0);
  vec3 rd = normalize(vec3(p, 1.45));

  float dist = 0.0;
  bool hit = false;
  float hv = 0.0;
  for (int i = 0; i < 56; i++) {
    float d = hyt498_map(ro + rd * dist, t, hv);
    if (d < 0.004) { hit = true; break; }
    dist += d * 0.72;
    if (dist > 14.0) break;
  }

  vec3 col = proPalette(0.46) * 0.04;
  if (hit) {
    vec3 pos = ro + rd * dist;
    vec2 e = vec2(0.006, 0.0);
    float h0;
    vec3 n = normalize(vec3(
      hyt498_map(pos + e.xyy, t, h0) - hyt498_map(pos - e.xyy, t, h0),
      hyt498_map(pos + e.yxy, t, h0) - hyt498_map(pos - e.yxy, t, h0),
      hyt498_map(pos + e.yyx, t, h0) - hyt498_map(pos - e.yyx, t, h0)
    ));
    vec3 cAqua = mix(vec3(0.22, 0.84, 0.98), proPalette(0.46 + hv * 0.18), 0.38);
    col = mix(col, studioShade3D(n, rd, cAqua, vec3(0.95), 0.94), exp(-dist * 0.11));
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HYT16_HYPER_REACTOR_RING = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.56;
  float r = max(length(p), 0.04);
  float a = atan(p.y, p.x);

  float streaks = pow(max(0.5 + 0.5 * sin(a * 24.0 + 0.4 / r - t * 4.5), 0.0001), 3.0);
  vec3 cBlue = mix(vec3(0.18, 0.72, 1.0), proPalette(0.48), 0.35);
  vec3 col = cBlue * streaks * smoothstep(0.18, 0.55, r) * 0.95;

  float coreR = 0.22 + 0.04 * uBeatPulse;
  col += renderNeonTube(abs(r - coreR), 0.012, vec3(0.88, 0.94, 1.0)) * 1.2;
  col += proPalette(0.46) * exp(-abs(r - coreR) * 8.0) * 0.65;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HYT16_GOLD_EQ_TUNNEL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.5;
  float r = max(length(p), 0.05);
  float a = atan(p.y, p.x);

  float cols = 28.0 + floor(uComplexity * 16.0);
  float cid = floor((a + PI) / TAU * cols);
  float fA = abs(fract((a + PI) / TAU * cols) - 0.5);
  float eqR = 0.28 + 0.28 * abs(sin(cid * 0.7 + t * 3.4)) * (0.55 + uAudioFFT.x * 0.9);
  float barMask = step(fA, 0.32) * step(0.18, r) * step(r, eqR + 0.18);
  vec3 cGold = mix(vec3(1.0, 0.68, 0.10), proPalette(0.12), 0.32);
  vec3 col = cGold * barMask * smoothstep(0.16, 0.34, r) * (0.95 + 0.35 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HYT16_EMERALD_CIRCUIT_HALL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float dBox = max(abs(p.x), abs(p.y));
  float z = 0.65 / max(dBox, 0.04) + t * 1.4;
  float wallPos = (abs(p.x) > abs(p.y)) ? p.y / max(abs(p.x), 0.04) : p.x / max(abs(p.y), 0.04);

  vec2 uv = vec2(z * 1.8, wallPos * 4.0);
  vec2 f = abs(fract(uv) - 0.5);
  float dCircuit = min(f.x, f.y);
  float w = mix(0.025, 0.075, uThickness);
  vec3 cLime = mix(vec3(0.45, 0.98, 0.16), proPalette(0.32), 0.35);
  vec3 col = renderNeonTube(dCircuit, w, cLime) * smoothstep(0.05, 0.28, dBox);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HYT16_LASER_PYRAMID_CUBE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float dTri = sdEquilateralTriangle(p + vec2(0.0, -0.05), 0.42 + 0.1 * uScale);
  float stripes = abs(fract((p.y + abs(p.x) * 1.1) * 6.0 - t * 1.4) - 0.5);
  float dLine = flatStroke(stripes, mix(0.03, 0.08, uThickness));
  vec3 col = mix(vec3(0.96), proPalette(0.90), 0.2) * dLine * smoothstep(-0.1, 0.35, abs(dTri));

  float dHex = sdHexagon(p * rot2D(t * 0.28), 0.18 + 0.03 * uBeatPulse);
  col += renderNeonTube(abs(dHex), 0.006, proPalette(0.90));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HYT16_CYBER_STAR_8 = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float scaleK = 0.78 + uScale * 0.36;
  vec2 qp = p * rot2D(t * 0.2);

  float dS1 = sdSquare(qp, 0.34 * scaleK);
  float dS2 = sdSquare(qp * rot2D(PI / 4.0), 0.34 * scaleK);
  float dStar8 = min(dS1, dS2);
  vec3 cCyber = mix(vec3(0.22, 0.72, 1.0), proPalette(0.48), 0.35);
  vec3 col = renderNeonTube(abs(dStar8), mix(0.005, 0.015, uThickness), cCyber) * (1.0 + 0.35 * uBeatPulse);

  // Outer kinetic tile ring
  float r = length(p);
  float a = atan(p.y, p.x);
  float tiles = step(0.45, r) * step(r, 0.78) * (1.0 - smoothstep(0.04, 0.18, abs(fract((a + PI) / TAU * 16.0 - t * 0.4) - 0.5)));
  col += proPalette(0.56) * tiles * 0.65;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

export const EXTRA_SHADERS_ARC_HYT = [
  // BANK ARC16 (472..487)
  SHADER_ARC16_BRONZE_DIAMOND_VAULT,
  SHADER_ARC16_CHROME_BRONZE_ARCHES,
  SHADER_ARC16_TITANIUM_GOTHIC_ARCH,
  SHADER_ARC16_MECHANICAL_IRIS_VAULT,
  SHADER_ARC16_GOLDEN_ARCH_RIBS_3D,
  SHADER_ARC16_GYROSCOPE_DOME_GOLD,
  SHADER_ARC16_COPPER_PANORAMIC_HALL,
  SHADER_ARC16_CUBE_CORE_ARCS,
  SHADER_ARC16_PRISM_ORBITAL_RINGS,
  SHADER_ARC16_ISOMETRIC_NEON_TEMPLE,
  SHADER_ARC16_EXTRUDED_TRIANGLES_3D,
  SHADER_ARC16_ANTIMATTER_CURVED_HALL,
  SHADER_ARC16_AQUATICA_SPHERE_CAVERN,
  SHADER_ARC16_CURVED_ARENA_MATRIX,
  SHADER_ARC16_PYRAMID_PORTAL_3D,
  SHADER_ARC16_SPLIT_OCTA_MONOLITH,
  // BANK HYT16 (488..503)
  SHADER_HYT16_HYPER_SPIRAL_TWIST,
  SHADER_HYT16_AQUA_PINWHEEL_DOTS,
  SHADER_HYT16_STAINED_GLASS_DIAMOND,
  SHADER_HYT16_ELECTRIC_DIAMOND_BOLTS,
  SHADER_HYT16_PLASMA_SILK_WARP,
  SHADER_HYT16_TRIANGLE_DOT_TUNNEL,
  SHADER_HYT16_HALLSHINE_OCTA_CORRIDOR,
  SHADER_HYT16_HEX_VORTEX_BLOCKS,
  SHADER_HYT16_TRANSFORMER_GATE_RADIAL,
  SHADER_HYT16_TRIPLE_TURBINE_GATE,
  SHADER_HYT16_CYAN_BLOCK_TUNNEL_3D,
  SHADER_HYT16_HYPER_REACTOR_RING,
  SHADER_HYT16_GOLD_EQ_TUNNEL,
  SHADER_HYT16_EMERALD_CIRCUIT_HALL,
  SHADER_HYT16_LASER_PYRAMID_CUBE,
  SHADER_HYT16_CYBER_STAR_8
];
