/**
 * AETHER-VJ: Extra Shaders Pack 3 — Banks Z..AB (Indices 200..223)
 *   - BANK Z  (200..207) [REL]: Relieve 3D Real, Biseles Cromados & Escultura
 *   - BANK AA (208..215) [TNL]: Túneles 3D Arquitectónicos, Tuberías & Mecha
 *   - BANK AB (216..223) [FLW]: Cuerdas 3D, Plexus, Ferrofluido & Ondas
 */

import { COMMON_GLSL_HEADER } from './common.glsl.js';

// ============================================================================
// BANK Z (200..207) [REL]: RELIEVE 3D REAL, BISELES & ESCULTURA
// ============================================================================

const SHADER_REL_BEVEL_METAL_CUBES = `${COMMON_GLSL_HEADER}
float rel200_map(vec3 p, float t, out vec2 cellId, out float waveH) {
  float cellSz = mix(1.05, 0.68, uScale);
  vec2 xz = p.xz / cellSz;
  cellId = floor(xz + 0.5);
  vec2 localXZ = (xz - cellId) * cellSz;
  float h = sin(cellId.x * 0.65 + t * 1.45) * cos(cellId.y * 0.65 - t * 1.15);
  float pulse = 0.5 + 0.5 * sin(length(cellId) * 0.55 - t * 2.1);
  waveH = 0.5 + 0.5 * h;
  float extrude = (0.35 + 0.55 * waveH + 0.25 * pulse) * (0.65 + uComplexity * 0.55) + uBeatPulse * 0.14;
  float boxScale = cellSz * mix(0.32, 0.42, uThickness);
  float bevel = cellSz * 0.06;
  vec3 q = vec3(localXZ.x, p.y - extrude * 0.5 + 0.4, localXZ.y);
  return sdRoundBox3D(q, vec3(boxScale, max(0.18, extrude * 0.65), boxScale), bevel);
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 ro = vec3(sin(t * 0.22) * 0.8, 3.35 - uChaos * 0.45, -4.6 + t * 0.6);
  vec3 rd = normalize(vec3(p.x, p.y - 0.58, 1.45));
  rd = rot3Y(rd, 0.22 * sin(t * 0.18));

  float dist = 0.0;
  bool hit = false;
  vec2 cid = vec2(0.0);
  float wh = 0.5;
  for (int i = 0; i < 64; i++) {
    vec3 pos = ro + rd * dist;
    float d = rel200_map(pos, t, cid, wh);
    if (d < 0.0035) { hit = true; break; }
    dist += d * 0.72;
    if (dist > 18.0) break;
  }

  vec3 col = proPalette(0.05) * 0.03 * exp(-length(p) * 0.8);
  if (hit) {
    vec3 pos = ro + rd * dist;
    vec2 e = vec2(0.004, 0.0);
    vec2 d1; float w1;
    vec3 n = normalize(vec3(
      rel200_map(pos + e.xyy, t, d1, w1) - rel200_map(pos - e.xyy, t, d1, w1),
      rel200_map(pos + e.yxy, t, d1, w1) - rel200_map(pos - e.yxy, t, d1, w1),
      rel200_map(pos + e.yyx, t, d1, w1) - rel200_map(pos - e.yyx, t, d1, w1)
    ));
    float tone = fract(hash21(cid) * 0.55 + wh * 0.45);
    vec3 baseCol = mix(proPalette(tone), vec3(0.75, 0.82, 0.92), 0.25);
    vec3 accentCol = proPalette(fract(tone + 0.45));
    float ao = clamp(0.45 + 0.55 * wh, 0.25, 1.0);
    vec3 lit = studioShade3D(n, rd, baseCol, accentCol, ao);
    // Crossed specular star glint on top edges
    float edgeHighlight = pow(max(1.0 - abs(n.y), 0.0001), 3.0) * (0.45 + 0.35 * uBeatPulse);
    lit += accentCol * edgeHighlight * 0.65;
    float fog = exp(-dist * 0.095);
    col = mix(vec3(0.01, 0.015, 0.03), lit, fog);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_REL_HEX_MAPPING_3D = `${COMMON_GLSL_HEADER}
vec4 rel201_hexGrid(vec2 uv) {
  vec2 r = vec2(1.0, 1.7320508);
  vec2 h = r * 0.5;
  vec2 a = mod(uv, r) - h;
  vec2 b = mod(uv - h, r) - h;
  vec2 gv = (dot(a, a) < dot(b, b)) ? a : b;
  vec2 id = uv - gv;
  return vec4(gv.x, gv.y, id.x, id.y);
}

float rel201_height(vec2 id, vec2 local, float t) {
  float wave = sin(id.x * 0.55 - id.y * 0.45 - t * 1.8) * 0.5 + 0.5;
  float diagPulse = smoothstep(0.35, 0.95, sin((id.x + id.y) * 0.45 - t * 2.4));
  float hexD = sdHexagon(local, 0.46);
  float pyramid = clamp(-hexD / 0.46, 0.0, 1.0);
  return mix(0.18, 0.95, wave * 0.6 + diagPulse * 0.4) * pow(max(pyramid, 0.0001), 0.65);
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.45;
  float zoom = mix(2.8, 6.2, uScale);
  vec2 gp = p * rot2D(0.18 * sin(t * 0.25)) * zoom;
  vec4 hg = rel201_hexGrid(gp);
  vec2 local = hg.xy;
  vec2 id = hg.zw;

  float h0 = rel201_height(id, local, t);
  float eps = 0.025;
  float hx = rel201_height(id, local + vec2(eps, 0.0), t) - rel201_height(id, local - vec2(eps, 0.0), t);
  float hy = rel201_height(id, local + vec2(0.0, eps), t) - rel201_height(id, local - vec2(0.0, eps), t);
  vec3 n = normalize(vec3(-hx * 12.0, -hy * 12.0, 1.0));

  vec3 lightDir = normalize(vec3(cos(t * 0.55) * 0.7, sin(t * 0.45) * 0.7 + 0.25, 0.85));
  float diff = 0.22 + 0.78 * max(dot(n, lightDir), 0.0);
  vec3 halfV = normalize(lightDir + vec3(0.0, 0.0, 1.0));
  float spec = pow(max(dot(n, halfV), 0.0001), 24.0) * 0.65;

  float dHex = sdHexagon(local, 0.46);
  float seam = flatStroke(dHex + 0.02, mix(0.012, 0.032, uThickness));
  float pulse = 0.5 + 0.5 * sin(id.x * 0.7 + id.y * 0.5 - t * 2.2);

  vec3 baseCol = mix(proPalette(0.12 + pulse * 0.35), vec3(0.82, 0.88, 0.96), 0.32);
  vec3 rimCol = proPalette(0.68 + pulse * 0.25);
  float ao = smoothstep(-0.02, 0.14, -dHex);

  vec3 col = baseCol * diff * (0.45 + 0.55 * ao) + vec3(0.95) * spec * ao;
  col += rimCol * seam * (0.45 + 0.55 * pulse + 0.35 * uBeatPulse);
  if (uStyleMode == 2) {
    col = rimCol * seam * (0.75 + 0.4 * pulse);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_REL_VOXEL_WALL_3D = `${COMMON_GLSL_HEADER}
float rel202_map(vec3 p, float t, out vec2 cellId, out float depthH) {
  float cellSz = mix(0.95, 0.52, uScale);
  vec2 g = p.xy / cellSz;
  cellId = floor(g + 0.5);
  vec2 loc = (g - cellId) * cellSz;
  float h = hash21(cellId);
  float wave = sin(cellId.x * 0.55 + t * 1.2) * cos(cellId.y * 0.55 - t * 0.95);
  float zExtrude = (0.45 + 0.55 * (0.5 + 0.5 * wave) + 0.35 * sin(h * TAU + t * 1.4)) * (0.55 + 0.65 * uComplexity);
  depthH = zExtrude;
  float w = cellSz * mix(0.36, 0.46, uThickness);
  vec3 q = vec3(loc.x, loc.y, p.z - zExtrude);
  return sdRoundBox3D(q, vec3(w, w, 1.2), cellSz * 0.05);
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.38;
  vec3 ro = vec3(sin(t * 0.25) * 0.45, cos(t * 0.21) * 0.35, -3.6);
  vec3 rd = normalize(vec3(p.x, p.y, 1.55));

  float dist = 0.0;
  bool hit = false;
  vec2 cid = vec2(0.0);
  float dh = 0.0;
  for (int i = 0; i < 60; i++) {
    vec3 pos = ro + rd * dist;
    float d = rel202_map(pos, t, cid, dh);
    if (d < 0.003) { hit = true; break; }
    dist += d * 0.72;
    if (dist > 10.0) break;
  }

  vec3 col = vec3(0.02);
  if (hit) {
    vec3 pos = ro + rd * dist;
    vec2 e = vec2(0.004, 0.0);
    vec2 c1; float d1;
    vec3 n = normalize(vec3(
      rel202_map(pos + e.xyy, t, c1, d1) - rel202_map(pos - e.xyy, t, c1, d1),
      rel202_map(pos + e.yxy, t, c1, d1) - rel202_map(pos - e.yxy, t, c1, d1),
      rel202_map(pos + e.yyx, t, c1, d1) - rel202_map(pos - e.yyx, t, c1, d1)
    ));
    float ao = clamp(0.40 + 0.60 * clamp(dh * 0.7, 0.0, 1.0), 0.30, 1.0);
    vec3 baseCol = mix(vec3(0.18, 0.20, 0.24), proPalette(fract(hash21(cid) * 0.45)), 0.35);
    vec3 accentCol = proPalette(fract(dh * 0.65 + 0.4));
    col = studioShade3D(n, rd, baseCol, accentCol, ao);
    float rimGlow = pow(max(1.0 - abs(n.z), 0.0001), 2.5) * (0.28 + 0.30 * uBeatPulse);
    col += accentCol * rimGlow;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_REL_GIMBAL_PYRAMIDS_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float gridN = mix(2.2, 5.0, uScale);
  vec2 gp = p * gridN;
  vec2 cid = floor(gp + 0.5);
  vec2 f = gp - cid;

  float h = hash21(cid);
  float spin = t * (0.7 + h * 0.5) * (mod(cid.x + cid.y, 2.0) < 0.5 ? 1.0 : -1.0);
  float tilt = sin(t * 0.9 + cid.x * 0.7 + cid.y * 0.5);
  vec2 fp = f * rot2D(spin);
  fp.x /= max(abs(cos(tilt * 0.7)), 0.38);

  float rad = mix(0.24, 0.36, uComplexity) * (1.0 + 0.1 * uBeatPulse);
  float dTri = sdEquilateralTriangle(fp, rad);
  float dInner = sdEquilateralTriangle(fp * rot2D(PI), rad * 0.45);

  vec2 eps = vec2(0.005, 0.0);
  vec2 grad = vec2(
    sdEquilateralTriangle((f + eps.xy) * rot2D(spin), rad) - sdEquilateralTriangle((f - eps.xy) * rot2D(spin), rad),
    sdEquilateralTriangle((f + eps.yx) * rot2D(spin), rad) - sdEquilateralTriangle((f - eps.yx) * rot2D(spin), rad)
  );

  vec3 colA = proPalette(fract(h * 0.5 + 0.1));
  vec3 colB = proPalette(fract(h * 0.5 + 0.62));
  vec3 fillCol = shadeBevelShape(dTri, grad, 0.14, colA, colB, 0.85);
  vec3 edgeNeon = renderNeonTube(dTri, mix(0.010, 0.028, uThickness), colB);
  vec3 innerEdge = renderNeonTube(dInner, mix(0.008, 0.020, uThickness), mix(colA, vec3(1.0), 0.35));

  vec3 bg = proPalette(0.04) * 0.03;
  vec3 col = bg + fillCol * 0.9 + edgeNeon * 0.85 + innerEdge * 0.65;
  if (uStyleMode == 2) col = edgeNeon + innerEdge * 0.7;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_REL_CRYSTAL_GIMBAL_CORE = `${COMMON_GLSL_HEADER}
float rel204_torus(vec3 p, vec2 t) {
  vec2 q = vec2(length(p.xz) - t.x, p.y);
  return length(q) - t.y;
}

float rel204_map(vec3 p, float t, out int matId) {
  vec3 pCore = rot3Y(rot3X(p, t * 0.75), t * 1.1);
  float dCore = sdCrystalOcta3D(pCore, 0.72 * (0.85 + 0.25 * uScale + 0.12 * uBeatPulse));

  vec3 pR1 = rot3X(rot3Y(p, t * 0.9), 0.55 + t * 0.6);
  float dR1 = rel204_torus(pR1, vec2(1.12, mix(0.05, 0.11, uThickness)));

  vec3 pR2 = rot3Y(rot3X(p, -t * 0.8), 1.2 - t * 0.5);
  float dR2 = rel204_torus(pR2, vec2(1.32, mix(0.045, 0.10, uThickness)));

  float d = dCore;
  matId = 0;
  if (dR1 < d) { d = dR1; matId = 1; }
  if (dR2 < d) { d = dR2; matId = 2; }
  return d;
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.55;

  // Outer HUD hexagonal gate
  float dGate = sdHexagon(p * rot2D(sin(t * 0.2) * 0.15), mix(0.76, 0.92, uScale));
  vec3 bgHud = renderNeonTube(dGate, 0.012, proPalette(0.55)) * 0.65;
  bgHud += renderNeonTube(dGate + 0.08, 0.006, proPalette(0.18)) * 0.45;
  bgHud += proPalette(0.82) * exp(-length(p) * 3.2) * (0.28 + 0.22 * uBeatPulse);

  vec3 ro = vec3(0.0, 0.0, -3.45);
  vec3 rd = normalize(vec3(p, 1.45));
  float dist = 0.0;
  bool hit = false;
  int matId = 0;
  for (int i = 0; i < 64; i++) {
    float d = rel204_map(ro + rd * dist, t, matId);
    if (d < 0.0025) { hit = true; break; }
    dist += d * 0.8;
    if (dist > 8.0) break;
  }

  vec3 col = bgHud;
  if (hit) {
    vec3 pos = ro + rd * dist;
    vec2 e = vec2(0.003, 0.0);
    int m1;
    vec3 n = normalize(vec3(
      rel204_map(pos + e.xyy, t, m1) - rel204_map(pos - e.xyy, t, m1),
      rel204_map(pos + e.yxy, t, m1) - rel204_map(pos - e.yxy, t, m1),
      rel204_map(pos + e.yyx, t, m1) - rel204_map(pos - e.yyx, t, m1)
    ));
    vec3 baseCol = (matId == 0) ? proPalette(0.85) : (matId == 1 ? proPalette(0.22) : proPalette(0.45));
    vec3 accCol = (matId == 0) ? vec3(1.0, 0.85, 0.98) : proPalette(0.65);
    col = studioShade3D(n, rd, baseCol, accCol, 0.95);
    if (matId == 0) col += accCol * (0.25 + 0.25 * uBeatPulse);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_REL_EQ_MOUNTAINS_3D = `${COMMON_GLSL_HEADER}
float rel205_map(vec3 p, float t, out vec2 cellId, out float colH) {
  float sz = mix(0.65, 0.36, uScale);
  vec2 g = p.xz / sz;
  cellId = floor(g + 0.5);
  vec2 loc = (g - cellId) * sz;
  float n1 = sin(cellId.x * 0.35 + t * 1.4) * cos(cellId.y * 0.32 - t * 1.1);
  float n2 = snoise2D(cellId * 0.16 + vec2(0.0, t * 0.35));
  colH = clamp(0.5 + 0.35 * n1 + 0.35 * n2 + uBeatPulse * 0.18, 0.05, 1.35);
  float h = colH * mix(0.8, 1.85, uComplexity);
  float w = sz * mix(0.32, 0.43, uThickness);
  vec3 q = vec3(loc.x, p.y - h * 0.5 + 0.65, loc.y);
  return sdRoundBox3D(q, vec3(w, max(0.1, h * 0.55), w), sz * 0.04);
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.45;
  vec3 ro = vec3(sin(t * 0.18) * 1.2, 2.55, -4.4 + t * 0.85);
  vec3 rd = normalize(vec3(p.x, p.y - 0.38, 1.45));

  float dist = 0.0;
  bool hit = false;
  vec2 cid = vec2(0.0);
  float ch = 0.0;
  for (int i = 0; i < 64; i++) {
    float d = rel205_map(ro + rd * dist, t, cid, ch);
    if (d < 0.004) { hit = true; break; }
    dist += d * 0.68;
    if (dist > 16.0) break;
  }

  vec3 col = proPalette(0.10) * 0.04 * exp(-abs(p.y + 0.1) * 2.5);
  if (hit) {
    vec3 pos = ro + rd * dist;
    vec2 e = vec2(0.005, 0.0);
    vec2 c1; float h1;
    vec3 n = normalize(vec3(
      rel205_map(pos + e.xyy, t, c1, h1) - rel205_map(pos - e.xyy, t, c1, h1),
      rel205_map(pos + e.yxy, t, c1, h1) - rel205_map(pos - e.yxy, t, c1, h1),
      rel205_map(pos + e.yyx, t, c1, h1) - rel205_map(pos - e.yyx, t, c1, h1)
    ));
    vec3 baseCol = proPalette(fract(ch * 0.6 + 0.15));
    vec3 accCol = proPalette(fract(ch * 0.6 + 0.55));
    float ao = clamp(0.35 + 0.65 * ch, 0.3, 1.0);
    vec3 lit = studioShade3D(n, rd, baseCol, accCol, ao);
    lit += accCol * smoothstep(0.65, 1.15, ch) * 0.35;
    float fog = exp(-dist * 0.10);
    col = mix(vec3(0.01, 0.01, 0.03), lit, fog);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_REL_CROSS_BLOCKS_3D = `${COMMON_GLSL_HEADER}
float rel206_cross3D(vec3 p, float arm, float thick, float depth) {
  float b1 = sdRoundBox3D(p, vec3(arm, thick, depth), thick * 0.18);
  float b2 = sdRoundBox3D(p, vec3(thick, arm, depth), thick * 0.18);
  return min(b1, b2);
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.45;
  vec3 col = vec3(0.0);

  const int LAYERS = 7;
  int activeN = 3 + int(uComplexity * 4.0);
  for (int i = 0; i < LAYERS; i++) {
    if (i >= activeN) break;
    float fi = float(i);
    float z = fract(fi / float(activeN) + t * 0.22);
    float sc = mix(0.18, 1.85, z) * mix(0.75, 1.25, uScale);
    vec2 center = vec2(sin(fi * 2.3 + t * 0.4), cos(fi * 1.7 - t * 0.35)) * 0.42 * (1.0 - z * 0.4);
    vec2 qp = (p - center) * rot2D(t * 0.4 * (mod(fi, 2.0) < 0.5 ? 1.0 : -1.0) + fi);
    float arm = 0.28 * sc;
    float thick = 0.10 * sc * mix(0.7, 1.35, uThickness);

    float d1 = sdBox2D(qp, vec2(arm, thick));
    float d2 = sdBox2D(qp, vec2(thick, arm));
    float dCross = min(d1, d2);
    float dCore = sdBox2D(qp, vec2(thick * 0.55));

    vec2 eps = vec2(0.004, 0.0);
    vec2 grad = vec2(
      min(sdBox2D(qp + eps.xy, vec2(arm, thick)), sdBox2D(qp + eps.xy, vec2(thick, arm))) -
      min(sdBox2D(qp - eps.xy, vec2(arm, thick)), sdBox2D(qp - eps.xy, vec2(thick, arm))),
      min(sdBox2D(qp + eps.yx, vec2(arm, thick)), sdBox2D(qp + eps.yx, vec2(thick, arm))) -
      min(sdBox2D(qp - eps.yx, vec2(arm, thick)), sdBox2D(qp - eps.yx, vec2(thick, arm)))
    );

    float fade = smoothstep(0.03, 0.25, z) * smoothstep(1.0, 0.78, z);
    vec3 c1 = proPalette(fract(fi * 0.18 + 0.1));
    vec3 c2 = proPalette(fract(fi * 0.18 + 0.55));
    vec3 body = shadeBevelShape(dCross, grad, 0.06 * sc, c1, c2, 0.85);
    vec3 ledCore = mix(c2, vec3(1.0), 0.45) * flatFill(dCore) * (0.75 + 0.35 * uBeatPulse);
    vec3 frame = renderNeonTube(dCross, 0.005 * sc, vec3(0.95));

    col += (body + ledCore + frame * 0.35) * fade;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_REL_CHROME_X_MONOLITH = `${COMMON_GLSL_HEADER}
float rel207_sdf(vec2 q, float t) {
  vec2 aq = abs(q);
  float w = mix(0.055, 0.13, uThickness);
  float diag1 = abs(aq.x - aq.y) * 0.70710678 - w;
  float bound = sdBox2D(aq, vec2(0.78 * mix(0.8, 1.15, uScale)));
  float dX = max(diag1, bound);

  float ribs = abs(fract(length(aq) * (4.0 + uComplexity * 5.0) - t * 0.6) - 0.5) * 0.12 - 0.02;
  float dFrame = abs(sdDiamond(q, 0.58 * mix(0.8, 1.15, uScale))) - w * 0.45;
  return min(dX, max(dFrame, -ribs * 0.2));
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.38;
  vec2 qp = p * rot2D(sin(t * 0.25) * 0.12);

  float d = rel207_sdf(qp, t);
  vec2 eps = vec2(0.003, 0.0);
  vec2 grad = vec2(
    rel207_sdf(qp + eps.xy, t) - rel207_sdf(qp - eps.xy, t),
    rel207_sdf(qp + eps.yx, t) - rel207_sdf(qp - eps.yx, t)
  );

  // Ornamental filigree curves behind the X
  vec2 ap = abs(qp);
  float fil = abs(sin(ap.x * 10.0 + cos(ap.y * 8.0 + t)) - 0.25) * 0.08;
  float filLine = flatStroke(fil, 0.004) * smoothstep(1.1, 0.25, length(ap));
  vec3 filCol = proPalette(0.42) * filLine * 0.55;

  vec3 metalBase = mix(vec3(0.48, 0.54, 0.64), proPalette(0.15), 0.35);
  vec3 metalSpec = mix(vec3(0.95), proPalette(0.75), 0.35);
  vec3 mono = shadeBevelShape(d, grad, 0.05, metalBase, metalSpec, 1.0);
  vec3 rim = renderNeonTube(d, 0.006, proPalette(0.78)) * (0.45 + 0.30 * uBeatPulse);

  vec3 col = filCol + mono + rim;
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK AA (208..215) [TNL]: TÚNELES 3D ARQUITECTÓNICOS, TUBERÍAS & MECHA
// ============================================================================

const SHADER_TNL_HEX_HONEYCOMB_SPOKES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 col = vec3(0.0);

  const int RINGS = 10;
  for (int i = 0; i < RINGS; i++) {
    float fi = float(i);
    float z = fract(fi / float(RINGS) + t * 0.24);
    float rad = 0.08 * exp(z * 2.85) * mix(0.78, 1.25, uScale);
    float rot = (1.0 - z) * 0.45 + sin(t * 0.3) * 0.2;
    vec2 qp = p * rot2D(rot);

    float dHex = sdHexagon(qp, rad);
    float dInner = sdHexagon(qp, rad * 0.88);
    float panelBand = max(dHex, -dInner);
    float panelMask = flatFill(panelBand);

    // Perforated LED dots inside each wall panel
    vec2 cellP = qp * (6.0 / max(rad, 0.08));
    vec2 fDot = fract(cellP) - 0.5;
    float ledDot = smoothstep(0.24, 0.08, length(fDot)) * panelMask;

    // 6 structural spokes every 3rd ring
    float spokeMask = 0.0;
    if (mod(fi, 2.0) < 0.5) {
      float ang = atan(qp.y, qp.x);
      float sec = abs(mod(ang, TAU / 6.0) - PI / 6.0);
      float rDist = length(qp);
      float dSpoke = rDist * sin(sec);
      spokeMask = flatStroke(dSpoke, 0.008 * mix(0.6, 1.5, uThickness) * z) * step(rDist, rad * 0.92);
    }

    float fade = smoothstep(0.04, 0.25, z) * smoothstep(1.0, 0.84, z);
    vec3 metal = proPalette(0.18 + z * 0.3) * 0.22 * panelMask;
    vec3 dots = proPalette(0.58 + fi * 0.08) * ledDot * (0.45 + 0.35 * uComplexity);
    vec3 frame = renderNeonTube(dHex, 0.004 * z + 0.002, proPalette(0.62));
    vec3 spokes = proPalette(0.72) * spokeMask * (0.75 + 0.35 * uBeatPulse);

    col += (metal + dots + frame * 0.55 + spokes) * fade;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TNL_NEON_CONDUIT_PIPES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 col = vec3(0.0);

  const int PIPES = 9;
  for (int i = 0; i < PIPES; i++) {
    float fi = float(i);
    float z = fract(fi / float(PIPES) + t * 0.22);
    float sc = 0.10 * exp(z * 2.75) * mix(0.78, 1.24, uScale);
    vec2 aspectBox = vec2(sc * 1.45, sc * 0.88);
    float cornerR = sc * 0.18;
    vec2 sway = vec2(sin(t * 0.35 + fi * 0.4), cos(t * 0.28 + fi * 0.4)) * 0.06 * (1.0 - z);
    float dBox = sdRoundedBox(p - sway, aspectBox, cornerR);

    float pipeW = mix(0.006, 0.032, uThickness) * (0.35 + 0.85 * z);
    float dTube = abs(dBox) - pipeW;
    // Cylindrical pipe bevel profile
    float cyl = clamp(1.0 - max(dTube + pipeW, 0.0) / max(pipeW, 0.001), 0.0, 1.0);
    float specPipe = pow(max(cyl, 0.0001), 2.6);
    float mask = flatFill(dTube);

    // Current pulse running along perimeter
    float perim = atan((p.y - sway.y) * 1.45, p.x - sway.x) / TAU;
    float pulse = 0.55 + 0.45 * sin(perim * TAU * 2.0 - t * 2.4 + fi * 0.9);
    // Metallic flanges at corners
    float flange = smoothstep(0.92, 0.98, abs(sin(perim * TAU * 4.0)));

    float fade = smoothstep(0.04, 0.24, z) * smoothstep(1.0, 0.86, z);
    vec3 tubeCol = mix(proPalette(0.18 + z * 0.25), proPalette(0.65), specPipe * 0.65);
    vec3 glow = proPalette(0.55) * exp(-max(dTube, 0.0) * 24.0) * 0.38;
    vec3 flangeCol = vec3(0.78, 0.84, 0.92) * flange * mask * 0.45;

    col += (tubeCol * mask * (0.55 + 0.65 * specPipe) * pulse + glow + flangeCol) * fade;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TNL_HUD_TURBINE_IRIS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec3 col = vec3(0.0);

  const int RINGS = 10;
  for (int i = 0; i < RINGS; i++) {
    float fi = float(i);
    float z = fract(fi / float(RINGS) + t * 0.22);
    float rad = 0.06 * exp(z * 2.95) * mix(0.8, 1.25, uScale);
    float spin = t * (0.55 + 0.35 * mod(fi, 3.0)) * (mod(fi, 2.0) < 0.5 ? 1.0 : -1.0);
    float ang = mod(a + spin + TAU, TAU);

    // Segmented HUD arc gates
    float segCount = 3.0 + floor(mod(fi, 3.0) + uComplexity * 4.0);
    float arcPhase = fract(ang * segCount / TAU);
    float arcGate = smoothstep(0.06, 0.12, arcPhase) * (1.0 - smoothstep(0.68, 0.74, arcPhase));

    float ringW = mix(0.005, 0.025, uThickness) * z;
    float dRing = abs(r - rad) - ringW;
    float ringMask = flatFill(dRing) * arcGate;
    float fineLine = flatStroke(r - rad * 0.93, 0.0025 * z + 0.001);

    float fade = smoothstep(0.04, 0.22, z) * smoothstep(1.0, 0.86, z);
    vec3 ringCol = proPalette(fract(0.15 + fi * 0.12 + z * 0.3));
    col += (ringCol * ringMask * 0.95 + mix(ringCol, vec3(0.95), 0.4) * fineLine * 0.6) * fade;
  }

  // Central turbine iris blades
  float irisR = 0.22 * mix(0.75, 1.2, uScale);
  float blades = sin(a * 12.0 - r * 18.0 + t * 2.2);
  float irisMask = smoothstep(irisR, irisR * 0.25, r) * smoothstep(-0.2, 0.6, blades);
  col += proPalette(0.75) * irisMask * (0.45 + 0.35 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TNL_BRUTALIST_CUBE_CANYON = `${COMMON_GLSL_HEADER}
float rel211_map(vec3 p, float t, out float ringTone) {
  float segZ = 1.4;
  float zId = floor(p.z / segZ);
  vec3 q = vec3(p.x, p.y, mod(p.z, segZ) - segZ * 0.5);
  float rot = zId * 0.22 + sin(zId * 0.5 + t * 0.5) * 0.35;
  q.xy *= rot2D(rot);

  // Symmetric 4-corner architectural cube pillars forming a tunnel
  vec3 aq = vec3(abs(q.x), abs(q.y), q.z);
  float gap = mix(0.78, 1.15, uScale) + 0.15 * sin(zId * 0.7 - t * 1.3);
  vec3 blockPos = aq - vec3(gap, gap * 0.85, 0.0);
  float dBox = sdRoundBox3D(blockPos, vec3(0.55, 0.55, 0.52), 0.05);
  float dCrossBeam = sdRoundBox3D(aq - vec3(gap * 1.15, 0.0, 0.0), vec3(0.32, 0.45, 0.48), 0.04);
  ringTone = fract(zId * 0.17);
  return min(dBox, dCrossBeam);
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.52;
  vec3 ro = vec3(sin(t * 0.35) * 0.18, cos(t * 0.28) * 0.15, t * 2.2);
  vec3 rd = normalize(vec3(p, 1.35));
  rd.xy *= rot2D(sin(t * 0.2) * 0.18);

  float dist = 0.0;
  bool hit = false;
  float rTone = 0.0;
  for (int i = 0; i < 64; i++) {
    float d = rel211_map(ro + rd * dist, t, rTone);
    if (d < 0.003) { hit = true; break; }
    dist += d * 0.78;
    if (dist > 18.0) break;
  }

  vec3 col = proPalette(0.68) * exp(-length(p) * 3.5) * (0.45 + 0.25 * uBeatPulse);
  if (hit) {
    vec3 pos = ro + rd * dist;
    vec2 e = vec2(0.004, 0.0);
    float rt;
    vec3 n = normalize(vec3(
      rel211_map(pos + e.xyy, t, rt) - rel211_map(pos - e.xyy, t, rt),
      rel211_map(pos + e.yxy, t, rt) - rel211_map(pos - e.yxy, t, rt),
      rel211_map(pos + e.yyx, t, rt) - rel211_map(pos - e.yyx, t, rt)
    ));
    vec3 baseCol = mix(vec3(0.24, 0.25, 0.30), proPalette(rTone), 0.45);
    vec3 accCol = proPalette(fract(rTone + 0.5));
    vec3 lit = studioShade3D(n, rd, baseCol, accCol, 0.92);
    float fog = exp(-dist * 0.12);
    col = mix(proPalette(0.68) * 0.18, lit, fog);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TNL_LIQUID_NEON_GRID = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.50;

  vec2 center = vec2(sin(t * 0.45), cos(t * 0.38)) * (0.18 + uChaos * 0.18);
  vec2 q = p - center;
  float r = max(length(q), 0.035);
  float a = atan(q.y, q.x);

  float depth = 1.25 / r + t * 1.4;
  float warpA = a + sin(depth * 0.65 + t * 0.7) * (0.35 + uChaos * 0.4);

  float cols = floor(8.0 + uComplexity * 10.0);
  float rows = mix(1.6, 3.2, uScale);

  float gU = abs(fract(warpA * cols / TAU) - 0.5);
  float gV = abs(fract(depth * rows) - 0.5);
  float lineW = mix(0.03, 0.12, uThickness);

  float gridLine = max(
    smoothstep(lineW, lineW * 0.2, gU),
    smoothstep(lineW, lineW * 0.2, gV)
  );
  float glow = exp(-min(gU, gV) * 14.0) * 0.55;
  float fade = smoothstep(0.04, 0.26, r);

  vec3 c1 = proPalette(fract(depth * 0.08 + 0.12));
  vec3 c2 = proPalette(fract(warpA / TAU + 0.55));
  vec3 col = mix(c1, c2, 0.45) * (gridLine + glow) * fade;
  col += proPalette(0.85) * exp(-r * 6.5) * (0.45 + 0.25 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TNL_ROTATING_PORTAL_DUST = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 col = vec3(0.0);

  // Deep starfield dust in background
  for (int s = 0; s < 2; s++) {
    float fs = float(s);
    vec2 sp = p * (6.0 + fs * 5.0) + vec2(t * (0.15 + fs * 0.1), -t * 0.08);
    vec2 sid = floor(sp);
    vec2 sf = fract(sp) - 0.5;
    float h = hash21(sid + fs * 23.0);
    if (h > 0.72) {
      vec2 off = (vec2(h, fract(h * 13.7)) - 0.5) * 0.42;
      float star = exp(-length(sf - off) * 26.0) * (0.4 + 0.4 * sin(t * 2.5 + h * 12.0));
      col += proPalette(fract(h + 0.3)) * star * 0.75;
    }
  }

  // Rotating neon double-tube square portals
  const int PORTALS = 10;
  for (int i = 0; i < PORTALS; i++) {
    float fi = float(i);
    float z = fract(fi / float(PORTALS) + t * 0.22);
    float sz = 0.06 * exp(z * 2.95) * mix(0.8, 1.22, uScale);
    float rot = (1.0 - z) * (1.2 + uComplexity * 0.9) + t * 0.16;
    vec2 qp = p * rot2D(rot);
    float dBox = sdSquare(qp, sz);
    float dBox2 = sdSquare(qp, sz * 0.93);
    float fade = smoothstep(0.04, 0.24, z) * smoothstep(1.0, 0.85, z);
    float w = mix(0.0025, 0.014, uThickness) * z + 0.0015;
    vec3 c = proPalette(fract(0.18 + fi * 0.11));
    col += (renderNeonTube(dBox, w, c) + renderNeonTube(dBox2, w * 0.65, mix(c, vec3(1.0), 0.3)) * 0.6) * fade;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TNL_MECHA_PANELS_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 col = vec3(0.0);

  const int LAYERS = 10;
  for (int i = 0; i < LAYERS; i++) {
    float fi = float(i);
    float z = fract(fi / float(LAYERS) + t * 0.24);
    float sc = 0.08 * exp(z * 2.85) * mix(0.8, 1.25, uScale);
    vec2 qp = p * rot2D(fi * 0.38 + sin(t * 0.3 + fi) * 0.25);

    // 4 beveled mecha armor plates around the center
    vec2 aq = abs(qp);
    vec2 plateP = aq - vec2(sc * 0.95, sc * 0.58);
    float dPlate = sdRoundedBox(plateP * rot2D(0.35), vec2(sc * 0.46, sc * 0.18), sc * 0.04);
    vec2 eps = vec2(0.003, 0.0);
    vec2 grad = vec2(
      sdRoundedBox((aq + eps.xy - vec2(sc * 0.95, sc * 0.58)) * rot2D(0.35), vec2(sc * 0.46, sc * 0.18), sc * 0.04) -
      sdRoundedBox((aq - eps.xy - vec2(sc * 0.95, sc * 0.58)) * rot2D(0.35), vec2(sc * 0.46, sc * 0.18), sc * 0.04),
      sdRoundedBox((aq + eps.yx - vec2(sc * 0.95, sc * 0.58)) * rot2D(0.35), vec2(sc * 0.46, sc * 0.18), sc * 0.04) -
      sdRoundedBox((aq - eps.yx - vec2(sc * 0.95, sc * 0.58)) * rot2D(0.35), vec2(sc * 0.46, sc * 0.18), sc * 0.04)
    );

    float fade = smoothstep(0.04, 0.25, z) * smoothstep(1.0, 0.82, z);
    vec3 baseCol = mix(vec3(0.35, 0.40, 0.48), proPalette(fract(fi * 0.16)), 0.45);
    vec3 accCol = proPalette(fract(fi * 0.16 + 0.55));
    vec3 plate = shadeBevelShape(dPlate, grad, 0.04 * sc + 0.008, baseCol, accCol, 0.85);
    vec3 edge = renderNeonTube(dPlate, 0.003 * z + 0.001, accCol) * 0.6;
    col += (plate + edge) * fade;
  }

  col += proPalette(0.65) * exp(-length(p) * 4.2) * (0.4 + 0.25 * uBeatPulse);
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TNL_CUBIC_LASER_GRID = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.52;
  vec3 col = vec3(0.0);

  // 4-wall perspective laser grid tunnel (floor, ceiling, left, right)
  float ax = abs(p.x);
  float ay = abs(p.y);
  bool isHoriz = (ay > ax * 0.72);
  float wallCoord = isHoriz ? p.x / max(ay, 0.025) : p.y / max(ax, 0.025);
  float depth = (isHoriz ? 1.0 / max(ay, 0.025) : 1.0 / max(ax, 0.025)) + t * 2.2;

  float freqU = mix(3.0, 7.0, uComplexity);
  float freqZ = mix(1.4, 3.0, uScale);
  float dU = abs(fract(wallCoord * freqU) - 0.5);
  float dZ = abs(fract(depth * freqZ) - 0.5);

  float lineW = mix(0.02, 0.075, uThickness);
  float beamU = smoothstep(lineW, lineW * 0.15, dU);
  float beamZ = smoothstep(lineW, lineW * 0.15, dZ);
  float glow = exp(-min(dU, dZ) * 18.0) * 0.65;

  // Travelling laser chaser pulse
  float chaser = smoothstep(0.15, 0.0, abs(fract(depth * 0.22 - t * 0.45) - 0.5));
  float depthFog = smoothstep(0.03, 0.25, max(ax * 0.72, ay));

  vec3 cGrid = proPalette(0.28 + chaser * 0.35);
  vec3 cPulse = proPalette(0.75);
  col = (cGrid * (beamU + beamZ + glow) + cPulse * chaser * (beamU + beamZ) * 0.9) * depthFog;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK AB (216..223) [FLW]: CUERDAS 3D, PLEXUS, FERROFLUIDO & ONDAS
// ============================================================================

const SHADER_FLW_STRING_LISSAJOUS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 col = vec3(0.0);

  vec2 symP = vec2(abs(p.x), p.y);
  const int CURVES = 14;
  int activeN = 6 + int(uComplexity * 8.0);
  float sc = mix(0.72, 1.15, uScale);

  for (int i = 0; i < CURVES; i++) {
    if (i >= activeN) break;
    float fi = float(i);
    float phase = fi * 0.38 + t * 0.75;
    float yCurve1 = sin(symP.x * (2.6 + fi * 0.14) + phase) * 0.42 * sc + cos(symP.x * 1.4 - t * 0.5 + fi) * 0.22;
    float yCurve2 = cos(symP.x * (2.1 + fi * 0.12) - phase * 0.85) * 0.48 * sc;
    float d = min(abs(symP.y - yCurve1), abs(symP.y - yCurve2));

    float w = mix(0.002, 0.011, uThickness);
    float core = smoothstep(w, w * 0.2, d);
    float halo = exp(-d * 38.0) * 0.45;
    vec3 c = proPalette(fract(fi / float(activeN) * 0.65 + 0.12));
    col += c * (core * 0.55 + halo) * (0.75 + 0.25 * uBeatPulse);
  }

  col += proPalette(0.82) * exp(-length(p) * 3.8) * 0.35;
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FLW_GLASS_RIBBONS_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  vec3 col = vec3(0.0);

  const int RIBBONS = 6;
  for (int i = 0; i < RIBBONS; i++) {
    float fi = float(i);
    float a = fi * (TAU / float(RIBBONS)) + t * 0.25;
    vec2 qp = p * rot2D(a);
    float wave = sin(qp.x * (2.2 + uComplexity * 1.6) + t * (0.9 + fi * 0.12)) * (0.28 + 0.15 * uChaos);
    float ribbonW = mix(0.05, 0.14, uThickness) * mix(0.75, 1.15, uScale);
    float d = abs(qp.y - wave) - ribbonW;

    float mask = flatFill(d);
    if (mask > 0.001) {
      float inner = clamp(-d / max(ribbonW, 0.001), 0.0, 1.0);
      float glassEdge = pow(max(1.0 - inner, 0.0001), 2.2);
      float spec = pow(max(sin(inner * PI), 0.0001), 4.0) * 0.75;
      vec3 cBase = proPalette(fract(fi * 0.16 + 0.15));
      vec3 cRim = proPalette(fract(fi * 0.16 + 0.62));
      vec3 rib = cBase * (0.35 + 0.45 * inner) + cRim * glassEdge * 0.85 + vec3(0.95) * spec;
      col += rib * mask * 0.68;
    }
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FLW_PLEXUS_LASER_NET = `${COMMON_GLSL_HEADER}
vec2 flw218_node(float idx, float t, float sc) {
  float a = idx * 2.39996 + t * (0.35 + 0.15 * sin(idx));
  float r = (0.22 + 0.68 * fract(sin(idx * 12.9898) * 43758.5453)) * sc;
  r *= 0.85 + 0.22 * sin(t * 0.9 + idx * 1.3);
  return vec2(cos(a), sin(a)) * r;
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.45;
  vec3 col = vec3(0.0);

  const int NODES = 14;
  float sc = mix(0.72, 1.18, uScale);
  float connectDist = mix(0.55, 0.95, uComplexity) * sc;
  float lineW = mix(0.0022, 0.0075, uThickness);

  for (int i = 0; i < NODES; i++) {
    vec2 pi = flw218_node(float(i), t, sc);
    float dNode = length(p - pi);
    vec3 cNode = proPalette(fract(float(i) * 0.11 + 0.15));
    col += mix(cNode, vec3(1.0), 0.45) * (exp(-dNode * 34.0) * 0.85 + smoothstep(0.028, 0.008, dNode) * 0.7);

    for (int j = i + 1; j < NODES; j++) {
      vec2 pj = flw218_node(float(j), t, sc);
      float distIJ = length(pi - pj);
      if (distIJ < connectDist) {
        float wFade = 1.0 - distIJ / connectDist;
        float dSeg = sdSegment(p, pi, pj);
        float beam = flatStroke(dSeg, lineW) * 0.7 + exp(-dSeg * 55.0) * 0.45;
        vec3 cEdge = mix(proPalette(fract(float(i) * 0.11)), proPalette(fract(float(j) * 0.11)), 0.5);
        col += cEdge * beam * wFade * (0.85 + 0.35 * uBeatPulse);
      }
    }
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FLW_FERROFLUID_MERCURY = `${COMMON_GLSL_HEADER}
float flw219_field(vec2 p, float t) {
  float sc = mix(1.4, 3.2, uScale);
  vec2 q = p * sc;
  float w1 = snoise2D(q + vec2(t * 0.38, -t * 0.31));
  float w2 = snoise2D(q * 1.9 - vec2(t * 0.45, t * 0.27) + w1 * (0.8 + uChaos * 0.9));
  float ridge = 1.0 - abs(w2);
  return pow(max(ridge, 0.0001), mix(1.6, 3.0, uComplexity));
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;

  float f0 = flw219_field(p, t);
  float eps = 0.012;
  float fx = flw219_field(p + vec2(eps, 0.0), t) - flw219_field(p - vec2(eps, 0.0), t);
  float fy = flw219_field(p + vec2(0.0, eps), t) - flw219_field(p - vec2(0.0, eps), t);
  vec3 n = normalize(vec3(-fx * 14.0, -fy * 14.0, 1.0));

  vec3 viewDir = normalize(vec3(-p * 0.35, 1.0));
  vec3 refl = reflect(-viewDir, n);
  float envBands = 0.5 + 0.5 * sin(refl.x * 7.0 + refl.y * 5.0 + t * 0.6);
  float spec1 = pow(max(dot(n, normalize(vec3(-0.5, 0.7, 0.8))), 0.0001), 36.0);
  float spec2 = pow(max(dot(n, normalize(vec3(0.6, -0.5, 0.7))), 0.0001), 22.0);
  float fresnel = pow(max(1.0 - max(dot(n, viewDir), 0.0), 0.0001), 2.5);

  vec3 chromeBase = mix(vec3(0.06, 0.07, 0.10), vec3(0.65, 0.72, 0.82), envBands * f0);
  vec3 col = chromeBase * (0.45 + 0.65 * f0)
           + proPalette(0.25) * spec2 * 0.55
           + mix(vec3(1.0), proPalette(0.75), 0.35) * spec1 * 0.95
           + proPalette(0.58) * fresnel * (0.42 + 0.25 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FLW_POLAR_SPIDER_WEB = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  float a = atan(p.y, p.x);

  float disp = sin(a * (5.0 + floor(uComplexity * 4.0)) - t * 1.4) * 0.08 * (0.5 + uChaos);
  float rWarp = r + disp + sin(r * 8.0 - t * 1.8) * 0.035;

  float ringsFreq = mix(5.0, 11.0, uScale);
  float spokesFreq = 12.0 + floor(uComplexity * 12.0);

  float dRing = abs(fract(rWarp * ringsFreq - t * 0.45) - 0.5);
  float dSpoke = abs(fract((a + t * 0.15) * spokesFreq / TAU) - 0.5);

  float w = mix(0.025, 0.09, uThickness);
  float ringLine = smoothstep(w, w * 0.2, dRing);
  float spokeLine = smoothstep(w * 0.85, w * 0.18, dSpoke) * smoothstep(0.06, 0.22, r);
  float webGlow = exp(-min(dRing, dSpoke) * 16.0) * 0.45;

  vec3 cRing = proPalette(fract(rWarp * 0.45 + 0.15));
  vec3 cSpoke = proPalette(fract(a / TAU + 0.55));
  vec3 col = cRing * ringLine + cSpoke * spokeLine * 0.85 + mix(cRing, cSpoke, 0.5) * webGlow;
  col *= (0.85 + 0.25 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FLW_ZEBRA_WAVES_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;

  float horizon = 0.28;
  vec3 col = vec3(0.0);
  if (p.y < horizon) {
    float depth = 1.0 / max(horizon - p.y, 0.02);
    vec2 g = vec2(p.x * depth, depth);
    float wave = sin(g.x * 0.65 + t * 1.1) * cos(g.y * 0.45 - t * 1.4) * (0.4 + uChaos * 0.45);
    float bandCoord = (g.y + wave * 1.8) * mix(0.6, 1.5, uScale) - t * 1.6;
    float band = smoothstep(-0.12, 0.12, sin(bandCoord * PI));
    float edgeSpec = exp(-abs(sin(bandCoord * PI)) * 12.0) * 0.45;
    float fog = exp(-depth * 0.085);

    vec3 cDark = proPalette(0.10) * 0.08;
    vec3 cBright = mix(vec3(0.88, 0.92, 0.98), proPalette(0.58), 0.38);
    col = mix(cDark, cBright, band) + proPalette(0.75) * edgeSpec;
    col *= fog;
  } else {
    float skyGlow = exp(-(p.y - horizon) * 6.0);
    col = proPalette(0.55) * skyGlow * 0.35;
  }
  col += proPalette(0.65) * exp(-abs(p.y - horizon) * 38.0) * (0.55 + 0.25 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FLW_PHOTON_SPIRAL_TRAILS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.56;
  float r = max(length(p), 0.02);
  float a = atan(p.y, p.x);

  float arms = 4.0 + floor(uComplexity * 6.0);
  float twist = 3.2 * log(r + 0.22) - t * 1.65;
  float spiralA = a * arms + twist;
  float band = 0.5 + 0.5 * cos(spiralA);

  float ribbonW = mix(0.25, 0.62, uThickness);
  float sharp = smoothstep(1.0 - ribbonW, 1.0, band);
  float core = pow(max(band, 0.0001), 6.0);
  float radial = smoothstep(0.02, 0.22, r) * exp(-r * 0.55);

  vec3 c1 = proPalette(fract(a / TAU + r * 0.35 + 0.1));
  vec3 c2 = mix(proPalette(0.75), vec3(1.0), 0.45);
  vec3 col = (c1 * sharp * 0.85 + c2 * core * 0.75) * (0.45 + 0.85 * radial);
  col += proPalette(0.65) * exp(-r * 5.2) * (0.45 + 0.30 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FLW_MOLECULAR_BUTTERFLY = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.38;
  vec2 sp = vec2(abs(p.x), p.y);
  vec3 col = vec3(0.0);

  const int SHELLS = 18;
  float sc = mix(0.55, 0.95, uScale);
  for (int i = 0; i < SHELLS; i++) {
    float fi = float(i);
    float u = fi / float(SHELLS) * PI;
    float wing = sin(u * 2.0 + t * 0.8) * 0.45 + 0.55;
    vec2 center = vec2(sin(u) * 0.65 * wing, cos(u * 2.0) * 0.55) * sc;
    float ringR = (0.14 + 0.16 * sin(u * 3.0 - t)) * sc;

    // Sample discrete molecular dots along this orbital shell
    float dToShell = abs(length(sp - center) - ringR);
    float angShell = atan(sp.y - center.y, sp.x - center.x);
    float dotsPerRing = 10.0 + floor(uComplexity * 10.0);
    float dotGrid = abs(fract(angShell * dotsPerRing / TAU - t * 0.25) - 0.5);
    float dotGlow = exp(-dToShell * mix(48.0, 22.0, uThickness)) * (1.0 - smoothstep(0.06, 0.45, dotGrid));
    float wire = exp(-dToShell * 65.0) * 0.22;

    vec3 c = proPalette(fract(fi / float(SHELLS) * 0.75 + 0.1));
    col += c * (dotGlow * 0.75 + wire);
  }

  col *= (0.85 + 0.25 * uBeatPulse);
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

export const EXTRA_SHADERS_Z_TO_AB = [
  // BANK Z (200..207) [REL]
  SHADER_REL_BEVEL_METAL_CUBES,
  SHADER_REL_HEX_MAPPING_3D,
  SHADER_REL_VOXEL_WALL_3D,
  SHADER_REL_GIMBAL_PYRAMIDS_3D,
  SHADER_REL_CRYSTAL_GIMBAL_CORE,
  SHADER_REL_EQ_MOUNTAINS_3D,
  SHADER_REL_CROSS_BLOCKS_3D,
  SHADER_REL_CHROME_X_MONOLITH,
  // BANK AA (208..215) [TNL]
  SHADER_TNL_HEX_HONEYCOMB_SPOKES,
  SHADER_TNL_NEON_CONDUIT_PIPES,
  SHADER_TNL_HUD_TURBINE_IRIS,
  SHADER_TNL_BRUTALIST_CUBE_CANYON,
  SHADER_TNL_LIQUID_NEON_GRID,
  SHADER_TNL_ROTATING_PORTAL_DUST,
  SHADER_TNL_MECHA_PANELS_3D,
  SHADER_TNL_CUBIC_LASER_GRID,
  // BANK AB (216..223) [FLW]
  SHADER_FLW_STRING_LISSAJOUS,
  SHADER_FLW_GLASS_RIBBONS_3D,
  SHADER_FLW_PLEXUS_LASER_NET,
  SHADER_FLW_FERROFLUID_MERCURY,
  SHADER_FLW_POLAR_SPIDER_WEB,
  SHADER_FLW_ZEBRA_WAVES_3D,
  SHADER_FLW_PHOTON_SPIRAL_TRAILS,
  SHADER_FLW_MOLECULAR_BUTTERFLY
];
