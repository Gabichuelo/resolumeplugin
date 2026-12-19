/**
 * AETHER-VJ: Extra Shaders Pack 16 — Mega-Banks EDG16 & PLX16 (Indices 600..631)
 *   - BANK EDG16 (600..615) [EDG16]: Edged Out — Esculturas Wireframe 3D & Cinta de Möbius (16)
 *   - BANK PLX16 (616..631) [PLX16]: Polyflow, Plexus 3D & Constelaciones Conectadas (16)
 */

import { COMMON_GLSL_HEADER } from './common.glsl.js';

// ============================================================================
// BANK EDG16 (600..615): EDGED OUT — ESCULTURAS WIREFRAME 3D & MÖBIUS
// ============================================================================

const SHADER_EDG16_DEBEG_RIBBON = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 ro = vec3(0.0, 0.0, -3.2);
  vec3 rd = normalize(vec3(p, 1.55));
  float dist = 0.0;
  bool hit = false;
  vec3 qHit = vec3(0.0);

  for (int i = 0; i < 42; i++) {
    vec3 q = rot3Y(rot3X(ro + rd * dist, 0.45 * sin(t * 0.7)), t * 0.55);
    q.xy *= rot2D(q.z * 1.1 + t * 0.5);
    float dRibbon = sdRoundBox3D(q, vec3(0.95, 0.16, 0.24), 0.02);
    if (dRibbon < 0.005) { hit = true; qHit = q; break; }
    dist += dRibbon * 0.65;
    if (dist > 6.5) break;
  }

  vec3 cEdgeA = mix(vec3(0.96, 0.18, 0.36), proPalette(0.08), 0.35);
  vec3 cEdgeB = mix(vec3(0.14, 0.94, 0.96), proPalette(0.54), 0.35);
  vec3 col = cEdgeB * exp(-length(p) * 3.0) * 0.22;

  if (hit) {
    vec3 edges = abs(qHit) / vec3(0.95, 0.16, 0.24);
    float edgeMask = smoothstep(0.76, 0.99, max(edges.y, edges.z));
    vec3 n = normalize(qHit);
    col = studioShade3D(n, rd, vec3(0.04, 0.05, 0.08), cEdgeB, 0.95);
    col += mix(cEdgeA, cEdgeB, step(0.0, qHit.y)) * edgeMask * (1.1 + 0.35 * uBeatPulse);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_EDG16_EURWAY_ARCHES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 col = vec3(0.0);
  float w = mix(0.005, 0.014, uThickness);
  vec3 c1 = proPalette(0.08);
  vec3 c2 = proPalette(0.56);

  const int ARCHES = 8;
  for (int i = 0; i < ARCHES; i++) {
    float fi = float(i);
    float z = fract(fi / float(ARCHES) + t * 0.25);
    float sc = 0.18 + z * (1.2 + 0.35 * uScale);
    vec2 qp = (p + vec2(0.0, 0.12 - z * 0.15)) * rot2D(sin(t * 0.6 + fi * 0.4) * 0.22);
    float dBox = sdRoundedBox(qp, vec2(sc * 0.62, sc * 0.78), sc * 0.30);
    float dInner = sdRoundedBox(qp, vec2(sc * 0.48, sc * 0.64), sc * 0.24);
    float env = smoothstep(0.04, 0.22, z) * (1.0 - smoothstep(0.85, 1.0, z));
    col *= (1.0 - flatFill(max(dBox, -dInner)) * 0.55 * env);
    col += renderNeonTube(abs(dBox), w * (0.5 + 0.6 * z), mix(c1, c2, z)) * env * 0.85;
    col += renderNeonTube(abs(dInner), w * 0.6, mix(c2, c1, z)) * env * 0.60;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_EDG16_FILED_PLATES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 col = vec3(0.0);
  float w = mix(0.005, 0.015, uThickness);

  const int PLATES = 7;
  for (int i = 0; i < PLATES; i++) {
    float fi = float(i);
    float slide = sin(t * 0.85 + fi * 0.9) * 0.32;
    vec2 qp = (p - vec2(slide, (fi - 3.0) * 0.16)) * rot2D(0.32);
    float dPlate = sdRoundedBox(qp, vec2(0.68, 0.075), 0.015);
    float mask = flatFill(dPlate);
    vec3 baseCol = vec3(0.05, 0.06, 0.09);
    vec3 edgeCol = proPalette(fract(fi * 0.18 + 0.1));
    col = mix(col, baseCol * (0.7 + 0.4 * fi / 7.0), mask);
    col += renderNeonTube(dPlate, w, edgeCol) * 0.88;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_EDG16_FLASH_WIRE_CUBE = `${COMMON_GLSL_HEADER}
float edg16_projWireBox(vec2 uv, vec3 rotAng, float halfSize, float aspect) {
  float minD = 9.0;
  // Project 8 vertices of cube edges analytically via SDF segments
  vec3 v000 = rot3Y(rot3X(vec3(-1.0, -1.0, -1.0) * halfSize, rotAng.x), rotAng.y);
  vec3 v100 = rot3Y(rot3X(vec3( 1.0, -1.0, -1.0) * halfSize, rotAng.x), rotAng.y);
  vec3 v010 = rot3Y(rot3X(vec3(-1.0,  1.0, -1.0) * halfSize, rotAng.x), rotAng.y);
  vec3 v110 = rot3Y(rot3X(vec3( 1.0,  1.0, -1.0) * halfSize, rotAng.x), rotAng.y);
  vec3 v001 = rot3Y(rot3X(vec3(-1.0, -1.0,  1.0) * halfSize, rotAng.x), rotAng.y);
  vec3 v101 = rot3Y(rot3X(vec3( 1.0, -1.0,  1.0) * halfSize, rotAng.x), rotAng.y);
  vec3 v011 = rot3Y(rot3X(vec3(-1.0,  1.0,  1.0) * halfSize, rotAng.x), rotAng.y);
  vec3 v111 = rot3Y(rot3X(vec3( 1.0,  1.0,  1.0) * halfSize, rotAng.x), rotAng.y);
  float zCam = 2.8;
  vec2 p000 = v000.xy / (zCam - v000.z) * aspect;
  vec2 p100 = v100.xy / (zCam - v100.z) * aspect;
  vec2 p010 = v010.xy / (zCam - v010.z) * aspect;
  vec2 p110 = v110.xy / (zCam - v110.z) * aspect;
  vec2 p001 = v001.xy / (zCam - v001.z) * aspect;
  vec2 p101 = v101.xy / (zCam - v101.z) * aspect;
  vec2 p011 = v011.xy / (zCam - v011.z) * aspect;
  vec2 p111 = v111.xy / (zCam - v111.z) * aspect;
  minD = min(minD, sdSegment(uv, p000, p100));
  minD = min(minD, sdSegment(uv, p010, p110));
  minD = min(minD, sdSegment(uv, p001, p101));
  minD = min(minD, sdSegment(uv, p011, p111));
  minD = min(minD, sdSegment(uv, p000, p010));
  minD = min(minD, sdSegment(uv, p100, p110));
  minD = min(minD, sdSegment(uv, p001, p011));
  minD = min(minD, sdSegment(uv, p101, p111));
  minD = min(minD, sdSegment(uv, p000, p001));
  minD = min(minD, sdSegment(uv, p100, p101));
  minD = min(minD, sdSegment(uv, p010, p011));
  minD = min(minD, sdSegment(uv, p110, p111));
  return minD;
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.45;
  float w = mix(0.004, 0.014, uThickness);
  vec3 c1 = proPalette(0.10);
  vec3 c2 = proPalette(0.58);
  vec3 col = vec3(0.0);

  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    float s = (0.34 + 0.16 * fi) * (0.85 + 0.25 * uScale);
    vec3 rotA = vec3(t * (0.45 + fi * 0.15), t * (0.65 - fi * 0.22), 0.0);
    float dEdge = edg16_projWireBox(p, rotA, s, 2.2);
    float flashGain = (i == 1) ? (0.85 + 0.55 * uBeatPulse) : 0.85;
    col += renderNeonTube(dEdge, w * (1.0 - fi * 0.15), mix(c1, c2, fi * 0.45)) * flashGain;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_EDG16_FLOID_CURVES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 col = vec3(0.0);
  float w = mix(0.005, 0.016, uThickness);
  int ribs = 8 + int(uComplexity * 6.0);

  for (int i = 0; i < 14; i++) {
    if (i >= ribs) break;
    float fi = float(i);
    float z = fi / float(ribs);
    float yCurve = sin(p.x * (2.6 + z * 1.4) + t * 1.4 + fi * 0.55) * (0.28 + 0.18 * uScale)
                 + (z - 0.5) * 0.72;
    float dRib = abs(p.y - yCurve);
    vec3 rc = mix(proPalette(0.08), proPalette(0.56), z);
    col += renderNeonTube(dRib, w * (0.7 + 0.4 * sin(t + fi)), rc) * 0.55;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_EDG16_FLOSSER_STRINGS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 col = vec3(0.0);
  float w = mix(0.003, 0.010, uThickness);
  float R = 0.62 + 0.16 * uScale;
  int strings = 14 + int(uComplexity * 10.0);

  for (int i = 0; i < 24; i++) {
    if (i >= strings) break;
    float fi = float(i);
    float a1 = fi * TAU / float(strings) + t * 0.35;
    float a2 = a1 + 1.65 + 0.85 * sin(t * 0.6);
    vec2 p1 = vec2(cos(a1) * R, sin(a1) * R * 0.42 + 0.38);
    vec2 p2 = vec2(cos(a2) * R, sin(a2) * R * 0.42 - 0.38);
    float d = sdSegment(p, p1, p2);
    vec3 sc = mix(proPalette(0.12), proPalette(0.62), 0.5 + 0.5 * sin(a1));
    col += renderNeonTube(d, w, sc) * 0.45;
  }
  // Glowing top/bottom anchor rings
  vec3 cRing = proPalette(0.45);
  col += renderNeonTube(abs(length(vec2(p.x, (p.y - 0.38) / 0.42)) - R), w * 1.4, cRing) * 0.6;
  col += renderNeonTube(abs(length(vec2(p.x, (p.y + 0.38) / 0.42)) - R), w * 1.4, cRing) * 0.6;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_EDG16_HORUS_EYE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float w = mix(0.005, 0.016, uThickness);
  vec3 cCrimson = proPalette(0.06);
  vec3 cCyan = proPalette(0.54);

  // Almond lens eye outline + wing struts
  float lensH = 0.34 + 0.08 * uScale;
  float dAlmond = max(length(p - vec2(0.0, -0.42)) - 0.72, length(p - vec2(0.0, 0.42)) - 0.72);
  float dIris = abs(length(p) - 0.24 * (0.9 + 0.2 * uBeatPulse));
  float dPupil = abs(sdDiamond(p * rot2D(t * 0.3), 0.14));

  vec3 col = renderNeonTube(abs(dAlmond), w * 1.1, cCrimson);
  col += renderNeonTube(dIris, w, cCyan);
  col += renderNeonTube(dPupil, w * 0.85, cCrimson);

  // Symmetrical architectural edge-wings
  vec2 ap = vec2(abs(p.x), p.y);
  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    vec2 a = vec2(0.62, 0.05 - fi * 0.08);
    vec2 b = vec2(1.22 - fi * 0.10, 0.28 - fi * 0.14);
    float dWing = sdSegment(ap, a, b);
    col += renderNeonTube(dWing, w * 0.85, mix(cCyan, cCrimson, fi * 0.3)) * 0.85;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_EDG16_MAITAI_PRISM = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 ro = vec3(0.0, 0.0, -3.0);
  vec3 rd = normalize(vec3(p, 1.65));
  float dist = 0.0;
  bool hit = false;
  vec3 qHit = vec3(0.0);

  for (int i = 0; i < 44; i++) {
    vec3 q = rot3Y(rot3X(ro + rd * dist, t * 0.45), t * 0.72);
    float d = sdCrystalOcta3D(q, 0.78 + 0.18 * uScale);
    if (d < 0.004) { hit = true; qHit = q; break; }
    dist += d * 0.78;
    if (dist > 6.5) break;
  }

  vec3 c1 = proPalette(0.10);
  vec3 c2 = proPalette(0.58);
  vec3 col = c1 * exp(-length(p) * 3.4) * 0.25;

  if (hit) {
    vec3 a = abs(qHit);
    float edgeMask = (1.0 - smoothstep(0.005, 0.10, min(min(a.x, a.y), a.z)));
    vec3 n = normalize(sign(qHit));
    col = studioShade3D(n, rd, vec3(0.035, 0.04, 0.06), c2, 0.96);
    col += mix(c1, c2, 0.5 + 0.5 * sin(qHit.y * 4.0 + t)) * edgeMask * 1.25;
  }

  // Outer dual wireframe prism cage
  float w = mix(0.004, 0.013, uThickness);
  col += renderNeonTube(abs(sdDiamond(p * rot2D(t * 0.25), 0.72)), w, c1) * 0.72;
  col += renderNeonTube(abs(sdDiamond(p * rot2D(-t * 0.20 + 0.4), 0.82)), w * 0.75, c2) * 0.65;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_EDG16_MANGIC_KNOT = `${COMMON_GLSL_HEADER}
float edg16_sdTorusKnot(vec3 p, float t) {
  float a = atan(p.z, p.x);
  float r = length(p.xz);
  vec2 q = vec2(r - 0.62, p.y);
  q *= rot2D(a * 1.5 + t * 0.8);
  float d1 = length(q - vec2(0.20, 0.0)) - 0.10;
  float d2 = length(q + vec2(0.20, 0.0)) - 0.10;
  return min(d1, d2);
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 ro = vec3(0.0, 0.0, -2.5);
  vec3 rd = normalize(vec3(p, 1.65));
  float dist = 0.0;
  bool hit = false;
  vec3 hitQ = vec3(0.0);

  for (int i = 0; i < 48; i++) {
    vec3 q = rot3X(rot3Y(ro + rd * dist, t * 0.55), 0.65 + 0.2 * sin(t * 0.4));
    float d = edg16_sdTorusKnot(q, t);
    if (d < 0.005) { hit = true; hitQ = q; break; }
    dist += d * 0.62;
    if (dist > 6.0) break;
  }

  vec3 cEdge1 = proPalette(0.08);
  vec3 cEdge2 = proPalette(0.55);
  vec3 col = vec3(0.015, 0.018, 0.025);

  if (hit) {
    float a = atan(hitQ.z, hitQ.x);
    vec3 n = normalize(hitQ);
    float fres = pow(max(1.0 - max(dot(n, -rd), 0.0), 0.0001), 2.2);
    float seam = smoothstep(0.55, 0.98, abs(sin(a * 9.0 + hitQ.y * 12.0)));
    col = studioShade3D(n, rd, vec3(0.035, 0.04, 0.055), cEdge2, 0.96);
    col += mix(cEdge1, cEdge2, fres) * (fres * 1.15 + seam * 0.65);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_EDG16_MOBIUS_RIP = `${COMMON_GLSL_HEADER}
float edg16_sdMobius(vec3 p, float t) {
  float a = atan(p.z, p.x);
  float r = length(p.xz);
  vec2 q = vec2(r - 0.68, p.y);
  q *= rot2D(a * 0.5 + t * 0.35);
  return sdRoundedBox(q, vec2(0.055, 0.24), 0.015);
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 ro = vec3(0.0, 0.15, -2.55);
  vec3 rd = normalize(vec3(p, 1.65));
  float dist = 0.0;
  bool hit = false;
  vec3 hitQ = vec3(0.0);

  for (int i = 0; i < 48; i++) {
    vec3 q = rot3X(rot3Y(ro + rd * dist, t * 0.52), 0.55);
    float d = edg16_sdMobius(q, t);
    if (d < 0.004) { hit = true; hitQ = q; break; }
    dist += d * 0.65;
    if (dist > 6.0) break;
  }

  vec3 c1 = proPalette(0.10);
  vec3 c2 = proPalette(0.56);
  vec3 col = vec3(0.012, 0.014, 0.02);

  if (hit) {
    float eps = 0.008;
    float d0 = edg16_sdMobius(hitQ, t);
    vec3 n = normalize(vec3(
      edg16_sdMobius(hitQ + vec3(eps, 0.0, 0.0), t) - d0,
      edg16_sdMobius(hitQ + vec3(0.0, eps, 0.0), t) - d0,
      edg16_sdMobius(hitQ + vec3(0.0, 0.0, eps), t) - d0
    ));
    float fres = pow(max(1.0 - max(dot(n, -rd), 0.0), 0.0001), 1.8);
    float wireStripe = smoothstep(0.75, 0.98, abs(sin(atan(hitQ.z, hitQ.x) * 16.0)));
    col = studioShade3D(n, rd, vec3(0.04, 0.045, 0.06), c2, 0.96);
    col += mix(c1, c2, fres) * (fres * 1.25 + wireStripe * 0.55);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_EDG16_NOTING_SPIRAL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 col = vec3(0.0);
  float w = mix(0.004, 0.013, uThickness);
  int steps = 16;

  for (int i = 0; i < steps; i++) {
    float fi = float(i);
    float prog = fract(fi / float(steps) + t * 0.16);
    float ang = prog * TAU * 1.5 + t * 0.4;
    float rad = 0.14 + prog * (0.72 + 0.18 * uScale);
    vec2 stepC = vec2(cos(ang), sin(ang)) * rad * 0.35;
    vec2 qp = (p - stepC) * rot2D(-ang);
    float dBox = sdRoundedBox(qp, vec2(0.22 * prog + 0.05, 0.08 * prog + 0.025), 0.01);
    float env = smoothstep(0.04, 0.18, prog) * (1.0 - smoothstep(0.85, 1.0, prog));
    col = mix(col, vec3(0.04, 0.045, 0.06), flatFill(dBox) * env * 0.75);
    col += renderNeonTube(abs(dBox), w * (0.5 + 0.6 * prog), proPalette(fract(prog * 0.75 + 0.08))) * env * 0.82;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_EDG16_OPENING_GATE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float w = mix(0.005, 0.015, uThickness);
  float open = 0.20 + 0.40 * (0.5 + 0.5 * sin(t * 1.10));
  vec3 c1 = proPalette(0.08);
  vec3 c2 = proPalette(0.56);

  // Reactor volumétrico de plasma giratorio tras las compuertas
  float r = length(p);
  float a = atan(p.y, p.x);
  float rays = 0.5 + 0.5 * sin(a * 12.0 - t * 2.2);
  vec3 col = c2 * exp(-r * 2.6) * (0.68 + 0.42 * rays + 0.40 * uBeatPulse);
  col += renderNeonTube(abs(r - 0.28), w, c2) * 0.95;
  col += renderNeonTube(abs(r - 0.44), w * 0.72, mix(c2, c1, 0.45)) * (0.45 + 0.55 * sin(a * 6.0 + t * 1.8));
  col += mix(c2, vec3(0.95), 0.45) * exp(-r * 9.0) * (0.75 + 0.35 * uBeatPulse);

  // Compuertas blindadas 3D de acero cepillado con bisel especular
  vec2 ap = vec2(abs(p.x) - open, p.y);
  float dGate = sdBox2D(ap - vec2(0.55, 0.0), vec2(0.55, 0.78));
  dGate = max(dGate, (0.16 - ap.x) * 0.707 + abs(ap.y) * 0.707 - 0.48);
  vec2 grad = vec2(dFdx(dGate), dFdy(dGate));
  float mask = 1.0 - smoothstep(-0.008, 0.010, dGate);
  float brushed = 0.88 + 0.12 * sin(p.y * 160.0 + hash11(floor(p.y * 65.0)) * 6.0);
  vec3 armor = shadeBevelShape(dGate, grad, 0.09, vec3(0.06, 0.07, 0.10) * brushed, c1, 0.88);
  float slit = exp(-abs(mod(abs(p.y), 0.28) - 0.14) * 32.0) * (1.0 - smoothstep(0.18, 0.42, abs(ap.x - 0.18)));
  col = mix(col, armor + c1 * slit * 0.48, mask);
  col += renderNeonTube(abs(dGate), w * 1.12, c1) * 1.02;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_EDG16_POLIBLAST_BURST = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float r = length(p);
  float w = mix(0.004, 0.012, uThickness);
  // Vórtice central luminoso para profundidad de explosión 3D
  vec3 col = mix(proPalette(0.56), proPalette(0.08), smoothstep(0.0, 1.1, r)) * (0.06 + 0.34 * exp(-r * 3.0)) * (0.85 + 0.35 * uBeatPulse);
  col += mix(vec3(0.98), proPalette(0.14), 0.45) * exp(-r * 11.0) * 0.72;

  const int SHARDS = 12;
  for (int i = 0; i < SHARDS; i++) {
    float fi = float(i);
    float z = fract(fi / float(SHARDS) * 0.5 + t * 0.32 + hash11(fi));
    float ang = fi * TAU / float(SHARDS) + sin(t * 0.5 + fi) * 0.24;
    vec2 center = vec2(cos(ang), sin(ang)) * (0.10 + z * 0.96);
    vec2 qp = (p - center) * rot2D(ang + t * 1.15);
    float dPoly = sdEquilateralTriangle(qp, 0.065 + z * 0.145);
    float env = smoothstep(0.05, 0.22, z) * (1.0 - smoothstep(0.78, 0.98, z));
    vec3 edgeCol = mix(proPalette(0.08), proPalette(0.56), fract(fi * 0.31));
    // Facetas cristal/metal 3D biseladas
    vec2 grad = vec2(dFdx(dPoly), dFdy(dPoly));
    float fillMask = (1.0 - smoothstep(-0.006, 0.008, dPoly)) * env;
    vec3 shardCol = shadeBevelShape(dPoly, grad, 0.045, edgeCol * 0.26, edgeCol, 0.92);
    col = mix(col, shardCol, fillMask * 0.82);
    col += renderNeonTube(abs(dPoly), w, edgeCol) * env * 0.96;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_EDG16_POLYGEL_MESH = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float sc = 3.2 + floor(uScale * 4.5);
  vec2 warp = p + vec2(sin(p.y * 2.5 + t), cos(p.x * 2.5 - t * 0.8)) * (0.14 + 0.10 * uChaos);
  vec2 q = warp * sc;
  vec2 id = floor(q);
  vec2 f = fract(q) - 0.5;

  float dDiag = abs(f.x + f.y) * 0.7071;
  float dGrid = min(min(0.5 - abs(f.x), 0.5 - abs(f.y)), dDiag);
  float w = mix(0.018, 0.055, uThickness);
  float shade = 0.5 + 0.5 * sin(id.x * 0.7 + id.y * 0.6 - t * 1.4);
  vec3 ec = mix(proPalette(0.10), proPalette(0.58), shade);
  vec3 col = vec3(0.03, 0.035, 0.05) * (0.6 + 0.5 * shade) + renderNeonTube(dGrid, w, ec) * 0.92;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_EDG16_REMOUNT_RINGS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 col = vec3(0.0);
  float w = mix(0.005, 0.015, uThickness);

  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float rad = 0.22 + fi * 0.11;
    vec2 qp = p * rot2D(t * 0.35 * (mod(fi, 2.0) < 0.5 ? 1.0 : -1.0) + fi * 0.4);
    float dOuter = sdHexagon(qp, rad);
    float dInner = sdHexagon(qp, rad - 0.065);
    float dRing = max(dOuter, -dInner);
    vec3 edgeC = mix(proPalette(0.08), proPalette(0.55), fi / 5.0);
    col = mix(col, vec3(0.04, 0.045, 0.06), flatFill(dRing) * 0.85);
    col += renderNeonTube(abs(dRing), w, edgeC) * 0.92;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_EDG16_TRAPPIC_TUNNEL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  vec3 col = vec3(0.0);
  float w = mix(0.004, 0.013, uThickness);
  const int GATES = 10;

  for (int i = 0; i < GATES; i++) {
    float fi = float(i);
    float z = fract(fi / float(GATES) + t * 0.28);
    float rad = 0.06 * exp(z * 3.1) * (0.85 + 0.3 * uScale);
    vec2 qp = p * rot2D(sin(t * 0.4 + z * 2.5) * 0.25);
    // Trapezoidal keystone silhouette
    float dTrap = max(abs(qp.x) - rad * (0.78 + 0.28 * qp.y / max(rad, 0.1)), abs(qp.y) - rad * 0.68);
    float env = smoothstep(0.03, 0.20, z) * (1.0 - smoothstep(0.84, 1.0, z));
    vec3 lc = mix(proPalette(0.08), proPalette(0.56), mod(fi, 2.0));
    col += renderNeonTube(abs(dTrap), w * (0.5 + 0.6 * z), lc) * env * 0.85;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK PLX16 (616..631): POLYFLOW, PLEXUS 3D & CONSTELACIONES CONECTADAS
// ============================================================================

const SHADER_PLX16_ICOSA_LADDER = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 col = vec3(0.0);
  float w = mix(0.0035, 0.010, uThickness);

  // Stacked rotating 3D hexagonal/triangular plexus cage rings connected by diagonal struts
  const int LEVELS = 6;
  vec2 ringPts[6];
  for (int lv = 0; lv < LEVELS; lv++) {
    float fl = float(lv);
    float yOff = (fl - 2.5) * 0.26;
    float spin = t * 0.48 + fl * 0.52;
    float rad = 0.34 + 0.10 * uScale;
    for (int k = 0; k < 6; k++) {
      float a = float(k) * TAU / 6.0 + spin;
      vec3 v = vec3(cos(a) * rad, yOff, sin(a) * rad);
      vec2 proj = v.xy / (1.8 - v.z * 0.45);
      if (lv > 0) {
        col += renderNeonTube(sdSegment(p, ringPts[k], proj), w * 0.85, proPalette(0.52)) * 0.48;
      }
      ringPts[k] = proj;
    }
    for (int k = 0; k < 6; k++) {
      vec2 a = ringPts[k];
      vec2 b = ringPts[(k + 1) % 6];
      col += renderNeonTube(sdSegment(p, a, b), w, proPalette(0.22 + fl * 0.08)) * 0.72;
      col += proPalette(0.75) * exp(-length(p - a) * 32.0) * 0.85;
    }
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// Helper for seamless 3x3 neighbor plexus constellations
const PLX16_NEIGHBOR_HELPERS = `
vec2 plx16_nodePos(vec2 id, float t) {
  vec2 h = hash22(id);
  return id + 0.5 + 0.38 * sin(t * 0.85 + TAU * h);
}
float plx16_segDist(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a, ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 0.00001), 0.0, 1.0);
  return length(pa - ba * h);
}
`;

const SHADER_PLX16_INTRICATE_WEB = `${COMMON_GLSL_HEADER}
${PLX16_NEIGHBOR_HELPERS}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  vec3 col = vec3(0.0);

  for (int layer = 0; layer < 2; layer++) {
    float fl = float(layer);
    float sc = (2.4 + fl * 1.4) * (0.85 + 0.4 * uScale);
    vec2 qp = p * sc + vec2(t * (0.18 + fl * 0.12), -t * 0.11);
    vec2 gid = floor(qp);
    vec2 pts[9];
    int idx = 0;
    for (int y = -1; y <= 1; y++) {
      for (int x = -1; x <= 1; x++) {
        pts[idx++] = plx16_nodePos(gid + vec2(float(x), float(y)), t + fl * 3.1);
      }
    }
    vec3 lc = proPalette(0.18 + fl * 0.42);
    for (int i = 0; i < 9; i++) {
      float dn = length(qp - pts[i]);
      col += lc * exp(-dn * 18.0) * (0.85 - fl * 0.28);
      for (int j = 0; j < 9; j++) {
        if (j <= i) continue;
        float distPts = length(pts[i] - pts[j]);
        if (distPts < 1.38) {
          float fade = (1.0 - smoothstep(0.35, 1.38, distPts));
          float ds = plx16_segDist(qp, pts[i], pts[j]);
          col += lc * exp(-ds * mix(65.0, 28.0, uThickness)) * fade * (0.52 - fl * 0.16);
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

const SHADER_PLX16_JYNGO_POLYFLOW = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float sc = 3.2 + floor(uScale * 4.0);
  vec2 warp = p + vec2(0.0, sin(p.x * 2.2 - t * 1.1) * 0.18);
  vec2 q = warp * sc;
  vec2 cid = floor(q);
  vec2 f = fract(q) - 0.5;
  bool topTri = (f.x + f.y) > 0.0;
  float wave = 0.5 + 0.5 * sin(cid.x * 0.75 + cid.y * 0.55 - t * 1.45 + (topTri ? 0.4 : 0.0));
  float edge = min(min(abs(f.x + f.y), 0.5 - abs(f.x)), 0.5 - abs(f.y));
  float vert = min(length(f - vec2(0.5, 0.5)), min(length(f - vec2(-0.5, 0.5)), min(length(f - vec2(0.5, -0.5)), length(f - vec2(-0.5, -0.5)))));
  vec3 cFace = proPalette(fract(wave * 0.45 + cid.x * 0.05));
  vec3 cEdge = proPalette(0.68);
  vec3 col = cFace * (0.14 + 0.32 * wave) + renderNeonTube(edge, mix(0.015, 0.045, uThickness), cEdge) * 0.85;
  col += vec3(0.95) * exp(-vert * 14.0) * 0.75;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_PLX16_CONSTELLATIONS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.38;
  vec3 col = vec3(0.0);
  const int STARS = 16;
  vec2 proj[STARS];

  for (int i = 0; i < STARS; i++) {
    float fi = float(i);
    float a = fi * 2.39996 + t * 0.28;
    float r3 = 0.25 + 0.55 * hash11(fi * 3.1 + 1.0);
    vec3 v = vec3(cos(a) * r3, (hash11(fi * 7.3) - 0.5) * 0.9, sin(a) * r3);
    v = rot3X(rot3Y(v, t * 0.35), 0.25);
    proj[i] = v.xy / (1.85 - v.z * 0.45) * (0.9 + 0.3 * uScale);
  }

  float w = mix(0.0025, 0.0085, uThickness);
  for (int i = 0; i < STARS; i++) {
    vec3 nc = proPalette(float(i) / float(STARS));
    float dStar = length(p - proj[i]);
    col += nc * exp(-dStar * 28.0) * 1.1;
    for (int j = i + 1; j < STARS; j++) {
      float sep = length(proj[i] - proj[j]);
      if (sep < 0.62) {
        float ds = sdSegment(p, proj[i], proj[j]);
        float alpha = (1.0 - smoothstep(0.18, 0.62, sep));
        col += mix(nc, proPalette(0.55), 0.4) * renderNeonTube(ds, w, nc) * alpha * 0.38;
      }
    }
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_PLX16_NEARLY_CONNECTED = `${COMMON_GLSL_HEADER}
${PLX16_NEIGHBOR_HELPERS}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.52;
  float sc = 2.8 + uScale * 2.5;
  vec2 qp = p * sc;
  vec2 gid = floor(qp);
  vec2 pts[9];
  int idx = 0;
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      pts[idx++] = plx16_nodePos(gid + vec2(float(x), float(y)), t * 1.15);
    }
  }

  vec3 col = vec3(0.0);
  vec3 cHot = proPalette(0.14);
  vec3 cLink = proPalette(0.62);
  for (int i = 0; i < 9; i++) {
    float dn = length(qp - pts[i]);
    col += cHot * exp(-dn * 16.0) * (0.9 + 0.35 * uBeatPulse);
    for (int j = 0; j < 9; j++) {
      if (j <= i) continue;
      float dNodes = length(pts[i] - pts[j]);
      if (dNodes < 1.08) {
        float snap = (1.0 - smoothstep(0.45, 1.08, dNodes));
        float ds = plx16_segDist(qp, pts[i], pts[j]);
        col += mix(cLink, vec3(0.95), snap * 0.4) * exp(-ds * 42.0) * snap * 0.95;
      }
    }
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_PLX16_NET_CONNECT = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  float a = atan(p.y, p.x);
  // Polar dome neural net with travelling data packet pulses
  float rings = 5.0 + floor(uComplexity * 4.0);
  float spokes = 12.0 + floor(uScale * 6.0);
  float rCoord = r * rings;
  float aCoord = a / TAU * spokes + sin(r * 3.0 - t * 0.8) * 0.35;
  float dRing = abs(fract(rCoord) - 0.5);
  float dSpoke = abs(fract(aCoord) - 0.5) * max(r * rings * 0.45, 0.25);
  float dNet = min(dRing, dSpoke);
  float pulsePacket = exp(-pow(max(abs(fract(rCoord * 0.35 - t * 0.65) - 0.5), 0.0001), 0.8) * 14.0);
  vec3 cNet = proPalette(0.48);
  vec3 cPulse = proPalette(0.12);
  vec3 col = renderNeonTube(dNet, mix(0.015, 0.045, uThickness), cNet) * 0.72;
  col += cPulse * exp(-max(dRing * dRing + dSpoke * dSpoke, 0.0) * 18.0) * (0.75 + 0.85 * pulsePacket);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_PLX16_PLEXUS_FULL = `${COMMON_GLSL_HEADER}
${PLX16_NEIGHBOR_HELPERS}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 col = vec3(0.0);

  for (int layer = 0; layer < 3; layer++) {
    float fl = float(layer);
    float sc = 1.9 + fl * 1.45 + uScale * 1.2;
    vec2 qp = p * rot2D(fl * 0.45) * sc + vec2(t * (0.14 + fl * 0.07), t * 0.09);
    vec2 gid = floor(qp);
    vec2 pts[9];
    int idx = 0;
    for (int y = -1; y <= 1; y++) {
      for (int x = -1; x <= 1; x++) {
        pts[idx++] = plx16_nodePos(gid + vec2(float(x), float(y)), t + fl * 2.3);
      }
    }
    vec3 lc = proPalette(fract(0.15 + fl * 0.31));
    float depthGain = 1.0 - fl * 0.24;
    for (int i = 0; i < 9; i++) {
      float dn = length(qp - pts[i]);
      col += lc * exp(-dn * (14.0 + fl * 4.0)) * depthGain * 0.85;
      for (int j = 0; j < 9; j++) {
        if (j <= i) continue;
        float distPts = length(pts[i] - pts[j]);
        if (distPts < 1.32) {
          float fade = (1.0 - smoothstep(0.32, 1.32, distPts));
          float ds = plx16_segDist(qp, pts[i], pts[j]);
          col += lc * exp(-ds * 46.0) * fade * depthGain * 0.52;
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

const SHADER_PLX16_POINT_ZOOMER = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.50;
  vec3 col = vec3(0.0);
  const int RINGS = 7;
  const int NODES = 8;

  for (int i = 0; i < RINGS; i++) {
    float fi = float(i);
    float z = fract(fi / float(RINGS) + t * 0.26);
    float rad = 0.07 * exp(z * 2.95) * (0.85 + 0.3 * uScale);
    float spin = t * 0.25 + z * 1.1;
    float env = smoothstep(0.04, 0.22, z) * (1.0 - smoothstep(0.85, 1.0, z));
    vec3 rc = proPalette(fract(z * 0.65 + fi * 0.05));
    for (int k = 0; k < NODES; k++) {
      float a1 = float(k) * TAU / float(NODES) + spin;
      float a2 = float(k + 1) * TAU / float(NODES) + spin;
      vec2 v1 = vec2(cos(a1), sin(a1)) * rad;
      vec2 v2 = vec2(cos(a2), sin(a2)) * rad;
      col += rc * exp(-sdSegment(p, v1, v2) * mix(95.0, 38.0, uThickness)) * env * 0.55;
      col += rc * exp(-length(p - v1) * 24.0) * env * 0.95;
    }
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_PLX16_POLARITY_FIELD = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec2 poleA = vec2(-0.55, 0.22 * sin(t * 0.7));
  vec2 poleB = vec2( 0.55, -0.22 * sin(t * 0.7));
  vec3 cA = proPalette(0.14);
  vec3 cB = proPalette(0.58);
  vec3 cMid = mix(cA, cB, smoothstep(-0.65, 0.65, p.x));

  // Nebulosa magnética ambiental suave en toda la pantalla
  float neb = proFbm(p * 1.8 + vec2(t * 0.12, -t * 0.08));
  vec3 col = cMid * (0.06 + 0.14 * smoothstep(0.2, 0.8, neb));

  float dA = length(p - poleA);
  float dB = length(p - poleB);
  float fieldAng = atan(p.y - poleA.y, p.x - poleA.x) - atan(p.y - poleB.y, p.x - poleB.x);
  float fluxLines = abs(fract(fieldAng / PI * (4.0 + floor(uComplexity * 5.0)) - t * 0.25) - 0.5);
  float potential = dA + dB;
  float ribbon = exp(-fluxLines * 10.0) * (1.0 - smoothstep(0.65, 2.35, potential));
  float nodeGrid = exp(-fluxLines * 24.0) * (1.0 - smoothstep(0.60, 2.25, potential));
  col += cMid * (ribbon * 0.34 + nodeGrid * 0.96) * (0.85 + 0.25 * uBeatPulse);

  // Perlas luminosas de energía viajando por las líneas de flujo
  float dots = exp(-abs(fract(potential * 4.5 - t * 0.9) - 0.5) * 26.0) * nodeGrid;
  col += mix(cMid, vec3(0.98), 0.62) * dots * 1.05;

  // Orbes polares 3D con brillo Fresnel y halo volumétrico
  col += cA * exp(-dA * 3.8) * 0.72 + cB * exp(-dB * 3.8) * 0.72;
  float orbR = 0.13;
  float mA = 1.0 - smoothstep(orbR - 0.015, orbR + 0.015, dA);
  float mB = 1.0 - smoothstep(orbR - 0.015, orbR + 0.015, dB);
  float zA = sqrt(max(orbR * orbR - min(dA, orbR * 0.999) * min(dA, orbR * 0.999), 0.0001)) / orbR;
  float zB = sqrt(max(orbR * orbR - min(dB, orbR * 0.999) * min(dB, orbR * 0.999), 0.0001)) / orbR;
  vec3 orbACol = cA * (0.45 + 0.55 * zA) + vec3(0.98) * pow(max(1.0 - zA, 0.0001), 2.2) * 0.85;
  vec3 orbBCol = cB * (0.45 + 0.55 * zB) + vec3(0.98) * pow(max(1.0 - zB, 0.0001), 2.2) * 0.85;
  col = mix(col, orbACol, mA);
  col = mix(col, orbBCol, mB);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_PLX16_WRAPPED_TORUS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 col = vec3(0.0);
  float w = mix(0.003, 0.009, uThickness);
  const int U_STEPS = 14;
  const int V_STEPS = 8;

  for (int iu = 0; iu < U_STEPS; iu++) {
    float u1 = float(iu) * TAU / float(U_STEPS) + t * 0.28;
    float u2 = float(iu + 1) * TAU / float(U_STEPS) + t * 0.28;
    for (int iv = 0; iv < V_STEPS; iv++) {
      float v1 = float(iv) * TAU / float(V_STEPS) + t * 0.45;
      float R = 0.52 + 0.10 * uScale;
      float r = 0.22;
      vec3 q1 = rot3X(vec3((R + r * cos(v1)) * cos(u1), r * sin(v1), (R + r * cos(v1)) * sin(u1)), 0.72);
      vec3 q2 = rot3X(vec3((R + r * cos(v1)) * cos(u2), r * sin(v1), (R + r * cos(v1)) * sin(u2)), 0.72);
      vec2 p1 = q1.xy / (1.9 - q1.z * 0.45);
      vec2 p2 = q2.xy / (1.9 - q2.z * 0.45);
      float ds = sdSegment(p, p1, p2);
      vec3 tc = proPalette(fract(float(iu) / float(U_STEPS) + 0.2));
      col += tc * exp(-ds * mix(115.0, 50.0, uThickness)) * (0.40 + 0.30 * q1.z);
      col += tc * exp(-length(p - p1) * 32.0) * 0.55;
    }
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_PLX16_CHROMA_FLOW = `${COMMON_GLSL_HEADER}
${PLX16_NEIGHBOR_HELPERS}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float sc = 2.6 + uScale * 2.0;
  vec2 qp = (p + vec2(0.0, sin(p.x * 1.8 - t) * 0.14)) * sc;
  vec2 gid = floor(qp);
  vec2 pts[9];
  int idx = 0;
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      pts[idx++] = plx16_nodePos(gid + vec2(float(x), float(y)), t * 0.9);
    }
  }

  vec3 col = vec3(0.0);
  // Flowing iridescent gradient ribbons underneath plexus triangles
  float ribbonWave = 0.5 + 0.5 * sin(p.x * 3.0 + p.y * 2.0 - t * 1.2);
  col += proPalette(ribbonWave * 0.65) * 0.16;

  for (int i = 0; i < 9; i++) {
    float dn = length(qp - pts[i]);
    vec3 nc = proPalette(fract(pts[i].x * 0.15 + pts[i].y * 0.12 + 0.1));
    col += nc * exp(-dn * 18.0) * 0.95;
    for (int j = 0; j < 9; j++) {
      if (j <= i) continue;
      float dPts = length(pts[i] - pts[j]);
      if (dPts < 1.35) {
        float ds = plx16_segDist(qp, pts[i], pts[j]);
        col += nc * exp(-ds * 42.0) * (1.0 - smoothstep(0.35, 1.35, dPts)) * 0.65;
      }
    }
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_PLX16_ECHOPLEX_LINEZ = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float r = length(p);
  float w = mix(0.004, 0.012, uThickness);
  // Fondo prismático sutil y núcleo diamante central luminoso
  vec3 col = mix(proPalette(0.64), proPalette(0.16), smoothstep(0.0, 1.2, r)) * (0.04 + 0.26 * exp(-r * 2.8));
  int rays = 14 + int(uComplexity * 10.0);

  for (int i = 0; i < 24; i++) {
    if (i >= rays) break;
    float fi = float(i);
    float ang = fi * TAU / float(rays) + sin(t * 0.45 + fi * 0.2) * 0.15;
    vec2 dir = vec2(cos(ang), sin(ang));
    float dRay = abs(dot(p, vec2(-dir.y, dir.x)));
    float pulse = fract(r * 1.7 - t * 0.85 + hash11(fi));
    float packet = exp(-abs(pulse - 0.5) * 10.0) * smoothstep(0.05, 0.32, r);
    vec3 rc = proPalette(fract(fi / float(rays) + 0.15 + t * 0.03));
    float shaft = exp(-dRay * 18.0) * 0.22;
    col += (renderNeonTube(dRay, w * 0.58, rc) + rc * shaft) * (0.28 + 0.78 * packet * (1.0 + 0.35 * uBeatPulse));
  }

  // Halos prismáticos concéntricos y lente central
  float ringA = abs(r - (0.32 + 0.04 * sin(t * 1.4)));
  float ringB = abs(r - (0.64 + 0.05 * cos(t * 1.1)));
  col += proPalette(0.56) * exp(-ringA * 26.0) * 0.42 + proPalette(0.14) * exp(-ringB * 22.0) * 0.32;
  float diamond = abs(p.x) + abs(p.y);
  col += mix(vec3(0.98), proPalette(0.16), 0.38) * exp(-diamond * 12.0) * (0.85 + 0.35 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_PLX16_MANDALA_DIAMOND = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  vec2 sp = vec2(abs(p.x), abs(p.y));
  vec3 col = vec3(0.0);
  float w = mix(0.003, 0.010, uThickness);

  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float r = 0.22 + fi * 0.11;
    vec2 a = vec2(r, 0.0);
    vec2 b = vec2(0.0, r * (0.85 + 0.25 * sin(t * 0.8 + fi)));
    vec2 c = vec2(r * 0.52, r * 0.52);
    vec3 mc = proPalette(fract(fi * 0.16 + t * 0.05));
    col += renderNeonTube(sdSegment(sp, a, b), w, mc) * 0.72;
    col += renderNeonTube(sdSegment(sp, a, c), w * 0.7, mc) * 0.58;
    col += mc * exp(-length(sp - c) * 28.0) * 0.85;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_PLX16_PLEXUS_BALL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float R = 0.48 + 0.10 * uScale;
  vec3 col = proPalette(0.55) * exp(-abs(length(p) - R) * 14.0) * 0.35;

  const int PTS = 14;
  vec2 proj[PTS];
  for (int i = 0; i < PTS; i++) {
    float fi = float(i);
    float y = 1.0 - (fi / float(PTS - 1)) * 2.0;
    float radiusAtY = sqrt(max(1.0 - y * y, 0.0001));
    float theta = fi * 2.399963 + t * 0.55;
    vec3 v = vec3(cos(theta) * radiusAtY, y, sin(theta) * radiusAtY) * R;
    v = rot3X(v, t * 0.32);
    proj[i] = v.xy / (1.85 - v.z * 0.35);
  }

  float w = mix(0.0025, 0.008, uThickness);
  for (int i = 0; i < PTS; i++) {
    vec3 nc = proPalette(fract(float(i) * 0.09 + 0.15));
    col += nc * exp(-length(p - proj[i]) * 26.0) * 0.95;
    for (int j = i + 1; j < PTS; j++) {
      float sep = length(proj[i] - proj[j]);
      if (sep < R * 1.45) {
        col += nc * renderNeonTube(sdSegment(p, proj[i], proj[j]), w, nc) * 0.32;
      }
    }
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_PLX16_SQUARED_ECHO = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 col = vec3(0.0);
  float w = mix(0.004, 0.014, uThickness);
  const int ECHOES = 9;

  for (int i = 0; i < ECHOES; i++) {
    float fi = float(i);
    float prog = fract(fi / float(ECHOES) + t * 0.24);
    float rad = 0.09 * exp(prog * 2.75) * (0.85 + 0.3 * uScale);
    vec2 qp = p * rot2D(sin(t * 0.65 - prog * 2.2) * (0.28 + 0.2 * uChaos));
    float dSq = abs(sdSquare(qp, rad));
    float env = smoothstep(0.04, 0.20, prog) * (1.0 - smoothstep(0.84, 1.0, prog));
    vec3 ec = proPalette(fract(prog * 0.72 + fi * 0.06));
    col += renderNeonTube(dSq, w * (0.5 + 0.6 * prog), ec) * env * 0.78;
    // Corner vertex nodes
    vec2 cCorner = abs(qp) - vec2(rad);
    col += ec * exp(-length(cCorner) * 28.0) * env * 0.95;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_PLX16_STREAKZ_MATRIX = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.52;
  vec2 qp = p * rot2D(0.35 + 0.25 * uRotation);
  // Fondo atmosférico diagonal tipo prisma suave
  vec3 col = mix(proPalette(0.62), proPalette(0.84), smoothstep(-1.0, 1.0, qp.y)) * (0.05 + 0.04 * uBeatPulse);

  // Dos capas de profundidad (fondo parallax suave + primer plano nítido) con feathering vertical
  for (int layer = 0; layer < 2; layer++) {
    float fl = float(layer);
    float lanes = (layer == 0) ? (5.0 + floor(uScale * 5.0)) : (7.0 + floor(uScale * 7.0));
    vec2 lp = qp + vec2(fl * 2.13, fl * 0.37);
    float laneY = floor(lp.y * lanes);
    float localY = abs(fract(lp.y * lanes) - 0.5);
    float laneFeather = 1.0 - smoothstep(0.30, 0.49, localY);
    float dir = (mod(abs(laneY + fl), 2.0) < 0.5) ? 1.0 : -1.0;
    float spd = (layer == 0) ? (0.75 + 0.55 * hash11(laneY + 9.0)) : (1.2 + 0.85 * hash11(laneY));
    float speedOff = t * spd * dir + hash11(laneY * 3.7 + fl * 11.3) * 5.0;
    float seg = fract(lp.x * (layer == 0 ? 1.05 : 1.45) - speedOff);
    float wrapFade = smoothstep(0.05, 0.20, seg) * (1.0 - smoothstep(0.84, 0.98, seg));
    float beamLen = smoothstep(0.06, 0.32, seg) * (1.0 - smoothstep(0.55, 0.88, seg));
    float headNode = exp(-length(vec2(seg - 0.78, localY * 0.28)) * (layer == 0 ? 11.0 : 15.0)) * wrapFade;
    float sharpness = (layer == 0) ? mix(13.0, 6.5, uThickness) : mix(22.0, 9.5, uThickness);
    float lineGlow = exp(-localY * sharpness) * beamLen * laneFeather;
    float amp = (layer == 0) ? 0.45 : (0.92 + 0.22 * uBeatPulse);

    vec3 lc = proPalette(fract(hash11(laneY + fl * 5.1) * 0.65 + fl * 0.22));
    col += (lc * lineGlow * amp + mix(lc, vec3(0.98), 0.55) * headNode * laneFeather * (layer == 0 ? 0.32 : 0.72));
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

export const EXTRA_SHADERS_EDG_PLX = [
  SHADER_EDG16_DEBEG_RIBBON,
  SHADER_EDG16_EURWAY_ARCHES,
  SHADER_EDG16_FILED_PLATES,
  SHADER_EDG16_FLASH_WIRE_CUBE,
  SHADER_EDG16_FLOID_CURVES,
  SHADER_EDG16_FLOSSER_STRINGS,
  SHADER_EDG16_HORUS_EYE,
  SHADER_EDG16_MAITAI_PRISM,
  SHADER_EDG16_MANGIC_KNOT,
  SHADER_EDG16_MOBIUS_RIP,
  SHADER_EDG16_NOTING_SPIRAL,
  SHADER_EDG16_OPENING_GATE,
  SHADER_EDG16_POLIBLAST_BURST,
  SHADER_EDG16_POLYGEL_MESH,
  SHADER_EDG16_REMOUNT_RINGS,
  SHADER_EDG16_TRAPPIC_TUNNEL,
  SHADER_PLX16_ICOSA_LADDER,
  SHADER_PLX16_INTRICATE_WEB,
  SHADER_PLX16_JYNGO_POLYFLOW,
  SHADER_PLX16_CONSTELLATIONS,
  SHADER_PLX16_NEARLY_CONNECTED,
  SHADER_PLX16_NET_CONNECT,
  SHADER_PLX16_PLEXUS_FULL,
  SHADER_PLX16_POINT_ZOOMER,
  SHADER_PLX16_POLARITY_FIELD,
  SHADER_PLX16_WRAPPED_TORUS,
  SHADER_PLX16_CHROMA_FLOW,
  SHADER_PLX16_ECHOPLEX_LINEZ,
  SHADER_PLX16_MANDALA_DIAMOND,
  SHADER_PLX16_PLEXUS_BALL,
  SHADER_PLX16_SQUARED_ECHO,
  SHADER_PLX16_STREAKZ_MATRIX
];
