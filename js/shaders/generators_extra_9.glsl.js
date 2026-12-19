/**
 * AETHER-VJ: Extra Shaders Pack 9 — Mega-Banks MAP16 & FER16 (Indices 376..407)
 *   - BANK MAP16 (376..391) [MAP16]: 3D Projection Mapping & Relieve Arquitectónico (16)
 *   - BANK FER16 (392..407) [FER16]: Ferrofluidos, Mercurio Cromo & Líquidos Neón (16)
 */

import { COMMON_GLSL_HEADER } from './common.glsl.js';

// ============================================================================
// BANK MAP16 (376..391): 3D PROJECTION MAPPING & RELIEVE ARQUITECTÓNICO
// ============================================================================

const SHADER_MAP16_HEX_PISTONS_WAVE = `${COMMON_GLSL_HEADER}
float map376_map(vec3 p, float t, out vec2 cid, out float waveH) {
  float sz = mix(0.84, 0.52, uScale);
  vec2 r = vec2(1.0, 1.7320508) * sz;
  vec2 h = r * 0.5;
  vec2 a = mod(p.xz, r) - h;
  vec2 b = mod(p.xz - h, r) - h;
  vec2 gv = (dot(a, a) < dot(b, b)) ? a : b;
  cid = floor((p.xz - gv) / max(sz, 0.01) + 0.5);

  float w = 0.5 + 0.5 * sin(cid.x * 0.45 - t * 2.1 + cos(cid.y * 0.45) * 1.4);
  waveH = w;
  float hgt = (0.32 + 0.68 * w + 0.22 * uBeatPulse) * mix(0.65, 1.3, uComplexity);
  float hexR = sz * mix(0.38, 0.46, uThickness);
  vec3 q = vec3(gv.x, gv.y, p.y - hgt * 0.5 + 0.45);
  return sdHexPrism3D(q, vec2(hexR, max(0.18, hgt * 0.65))) - 0.022;
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 ro = vec3(sin(t * 0.22) * 0.5, 2.75, -3.6 + t * 0.4);
  vec3 rd = normalize(vec3(p.x, p.y - 0.52, 1.48));

  float dist = 0.0;
  bool hit = false;
  vec2 cid = vec2(0.0);
  float wh = 0.5;
  for (int i = 0; i < 60; i++) {
    float d = map376_map(ro + rd * dist, t, cid, wh);
    if (d < 0.004) { hit = true; break; }
    dist += d * 0.68;
    if (dist > 14.0) break;
  }

  vec3 col = proPalette(0.45) * 0.03;
  if (hit) {
    vec3 pos = ro + rd * dist;
    vec2 e = vec2(0.005, 0.0);
    vec2 c0; float w0;
    vec3 n = normalize(vec3(
      map376_map(pos + e.xyy, t, c0, w0) - map376_map(pos - e.xyy, t, c0, w0),
      map376_map(pos + e.yxy, t, c0, w0) - map376_map(pos - e.yxy, t, c0, w0),
      map376_map(pos + e.yyx, t, c0, w0) - map376_map(pos - e.yyx, t, c0, w0)
    ));
    vec3 cobalt = mix(vec3(0.20, 0.44, 0.94), proPalette(0.48 + wh * 0.25), 0.36);
    col = mix(col, studioShade3D(n, rd, cobalt, proPalette(0.65), 0.5 + 0.5 * wh), exp(-dist * 0.1));
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_MAP16_ISO_CROSS_RELIEF = `${COMMON_GLSL_HEADER}
float map377_sdPlus(vec2 p, float w, float l) {
  float dH = sdRoundedBox(p, vec2(l, w), 0.02);
  float dV = sdRoundedBox(p, vec2(w, l), 0.02);
  return min(dH, dV);
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float dens = 4.0 + floor(uScale * 5.0);
  vec2 g = p * dens * 0.5 + vec2(t * 0.18, 0.0);
  vec2 cid = floor(g);
  vec2 f = fract(g) - 0.5;

  float depthH = 0.5 + 0.5 * sin(cid.x * 0.8 + cid.y * 0.5 - t * 2.0 + hash21(cid) * 2.0);
  float dPlus = map377_sdPlus(f, mix(0.12, 0.19, uThickness), 0.44);
  vec3 cTile = mix(vec3(0.32, 0.48, 0.78), proPalette(0.42 + depthH * 0.35), 0.42);
  vec3 col = shadeBevelShape(dPlus, normalize(f + 0.0001), 0.12, cTile * (0.55 + 0.6 * depthH), proPalette(0.75), 0.85);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_MAP16_OCTAGON_RELIEF_STAR = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float r = length(p);
  float a = atan(p.y, p.x);

  // Octagonal 3D architectural relief step mosaic
  float sectors = 8.0;
  float sa = abs(fract((a + PI) / TAU * sectors + t * 0.08) - 0.5) - 0.5;
  float stepR = floor(r * (8.0 + uScale * 6.0));
  float fR = fract(r * (8.0 + uScale * 6.0)) - 0.5;
  float wave = 0.5 + 0.5 * sin(stepR * 0.85 - t * 2.4 + abs(sa) * 4.0);

  vec2 cellGrad = normalize(vec2(cos(a) * fR, sin(a) * fR) + 0.0001);
  float dBlock = max(abs(fR) - 0.42, (abs(sa) - 0.42) * 0.35);
  vec3 metal = mix(vec3(0.24, 0.38, 0.72), proPalette(0.45 + wave * 0.3), 0.44);
  vec3 col = shadeBevelShape(dBlock, cellGrad, 0.14, metal * (0.45 + 0.75 * wave), proPalette(0.78), 0.92);
  col *= (0.9 + 0.25 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_MAP16_WHITE_LOUVERS_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float dens = 6.0 + floor(uScale * 6.0);
  vec2 g = p * rot2D(0.12) * dens * 0.5;
  vec2 cid = floor(g);
  vec2 f = fract(g) - 0.5;

  float flip = sin(cid.x * 0.55 - t * 2.4 + cid.y * 0.35);
  float slatW = mix(0.24, 0.42, uThickness) * (0.45 + 0.55 * abs(flip));
  float dSlat = sdRoundedBox(f, vec2(slatW, 0.42), 0.04);
  vec3 baseWhite = mix(vec3(0.82, 0.86, 0.92), proPalette(0.46 + flip * 0.15), 0.18 + 0.25 * max(flip, 0.0));
  vec3 col = shadeBevelShape(dSlat, normalize(f + 0.0001), 0.15, baseWhite, vec3(1.0), 0.95);
  col += vec3(0.05, 0.06, 0.08);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_MAP16_ROTOR_CUBE_TILES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float dens = 5.0 + floor(uScale * 5.0);
  vec2 g = p * dens * 0.5;
  vec2 cid = floor(g);
  vec2 f = fract(g) - 0.5;

  float rotAngle = t * 0.9 + cid.x * 0.45 + cid.y * 0.45;
  vec2 rf = f * rot2D(rotAngle);
  float dCube = sdRoundedBox(rf, vec2(0.32), 0.04);
  float dCap = sdRoundedBox(rf - vec2(0.0, 0.16), vec2(0.24, 0.09), 0.02);

  vec3 body = shadeBevelShape(dCube, normalize(rf + 0.0001), 0.12, vec3(0.75, 0.80, 0.88), proPalette(0.45), 0.95);
  vec3 capCol = proPalette(0.82 + hash21(cid) * 0.15) * flatFill(dCap) * (0.9 + 0.35 * uBeatPulse);
  vec3 col = mix(vec3(0.05, 0.08, 0.16), body + capCol, max(flatFill(dCube), 0.0));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_MAP16_CUBE_COLUMN_TUNNEL = `${COMMON_GLSL_HEADER}
float map381_map(vec3 p, float t, out float hVal) {
  float pitch = mix(0.9, 0.58, uScale);
  vec2 cid = floor(p.xz / pitch + 0.5);
  vec2 q = p.xz - cid * pitch;
  float wave = 0.5 + 0.5 * sin(cid.x * 0.55 - t * 2.0 + cid.y * 0.42);
  hVal = wave;
  float h = 0.25 + 0.85 * wave + 0.18 * uBeatPulse;
  vec3 b = vec3(q.x, p.y + 1.0 - h * 0.5, q.y);
  return sdRoundBox3D(b, vec3(pitch * 0.36, h * 0.5, pitch * 0.36), 0.025);
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 ro = vec3(0.0, 1.75, t * 1.4);
  vec3 rd = normalize(vec3(p.x, p.y - 0.35, 1.5));

  float dist = 0.0;
  bool hit = false;
  float hv = 0.5;
  for (int i = 0; i < 60; i++) {
    float d = map381_map(ro + rd * dist, t, hv);
    if (d < 0.004) { hit = true; break; }
    dist += d * 0.65;
    if (dist > 15.0) break;
  }

  vec3 col = proPalette(0.68) * 0.05;
  if (hit) {
    vec3 pos = ro + rd * dist;
    vec2 e = vec2(0.005, 0.0);
    float h0;
    vec3 n = normalize(vec3(
      map381_map(pos + e.xyy, t, h0) - map381_map(pos - e.xyy, t, h0),
      map381_map(pos + e.yxy, t, h0) - map381_map(pos - e.yxy, t, h0),
      map381_map(pos + e.yyx, t, h0) - map381_map(pos - e.yyx, t, h0)
    ));
    vec3 violet = mix(vec3(0.42, 0.36, 0.96), proPalette(0.66 + hv * 0.25), 0.45);
    col = mix(col, studioShade3D(n, rd, violet, proPalette(0.84), 0.65 + 0.35 * hv), exp(-dist * 0.095));
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_MAP16_SPIRAL_CYLINDERS_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec2 c = p - vec2(0.45, 0.0);
  float r = length(c);
  float a = atan(c.y, c.x);

  float ringDens = 10.0 + floor(uScale * 8.0);
  float cellR = floor(r * ringDens);
  float fR = fract(r * ringDens) - 0.5;
  float angBins = 16.0 + cellR * 4.0;
  float cellA = floor((a + PI) / TAU * angBins + t * 1.4);
  float fA = fract((a + PI) / TAU * angBins + t * 1.4) - 0.5;

  float colorWave = sin(cellR * 0.65 - t * 2.8 + cos(cellA * 0.25));
  float dStud = sdRoundedBox(vec2(fR, fA), vec2(0.36, 0.34), 0.06);
  vec3 cPrism = proPalette(0.18 + fract(colorWave * 0.4 + cellR * 0.08));
  vec3 col = shadeBevelShape(dStud, normalize(vec2(fR, fA) + 0.0001), 0.14, cPrism, vec3(1.0), 0.92);
  col *= (0.85 + 0.3 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_MAP16_RADIAL_BLOCKS_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float r = length(p);
  float a = atan(p.y, p.x);

  float rings = 8.0 + floor(uScale * 8.0);
  float ringIdx = floor(r * rings);
  float fR = fract(r * rings) - 0.5;
  float spokeCount = max(8.0, ringIdx * 6.0);
  float spin = (mod(ringIdx, 2.0) < 0.5 ? 1.0 : -1.0) * t * 0.8;
  float spokePos = (a + PI) / TAU * spokeCount + spin;
  float fA = fract(spokePos) - 0.5;

  float pulse = 0.5 + 0.5 * sin(ringIdx * 0.9 - t * 3.0);
  float dBlock = sdRoundedBox(vec2(fR, fA), vec2(0.36, 0.38), 0.05);
  vec3 metal = mix(vec3(0.35, 0.42, 0.48), proPalette(0.24 + pulse * 0.35), 0.48);
  vec3 col = shadeBevelShape(dBlock, normalize(vec2(fR, fA) + 0.0001), 0.14, metal * (0.45 + 0.75 * pulse), proPalette(0.84), 0.95);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_MAP16_FLIPPING_PRISMS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float dens = 5.0 + floor(uScale * 6.0);
  vec2 g = p * dens * 0.5;
  vec2 cid = floor(g);
  vec2 f = fract(g) - 0.5;

  // Split square cell into two diagonal triangle prism plates
  float diag = f.x + f.y;
  float triSide = step(0.0, diag);
  vec2 triCenter = f - vec2(0.18 * (triSide * 2.0 - 1.0));
  float wave = 0.5 + 0.5 * sin(cid.x * 0.65 - cid.y * 0.55 - t * 2.2 + triSide * 1.4);

  float slit = abs(diag);
  float gap = min(min(abs(f.x - 0.5), abs(f.x + 0.5)), min(abs(f.y - 0.5), abs(f.y + 0.5)));
  float dTri = min(slit, gap) - 0.03;
  float mask = smoothstep(0.0, 0.03, dTri);

  vec3 n = normalize(vec3((triSide - 0.5) * 1.1 + 0.4 * sin(wave * PI), 0.35 * cos(wave * PI), 0.85));
  vec3 baseCol = mix(vec3(0.06, 0.09, 0.18), proPalette(0.18 + wave * 0.28), 0.32 + 0.45 * wave);
  vec3 col = studioShade3D(n, normalize(vec3(p, 1.5)), baseCol, proPalette(0.55), 0.9) * mask;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_MAP16_BLUE_ORIGAMI_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec2 qp = p * rot2D(0.18 * sin(t * 0.4));
  float dens = 3.5 + floor(uScale * 4.5);
  vec2 g = qp * dens * 0.5;
  vec2 cid = floor(g);
  vec2 f = fract(g) - 0.5;

  float crease1 = f.x - f.y;
  float crease2 = f.x + f.y;
  float sectorId = step(0.0, crease1) * 2.0 + step(0.0, crease2);
  float foldAngle = sin(t * 1.5 + hash21(cid) * TAU + sectorId * 0.85);
  vec3 n = normalize(vec3(sin(sectorId * 1.57 + foldAngle) * 0.8, cos(sectorId * 1.57 + foldAngle) * 0.8, 0.72));

  float edgeDist = min(abs(crease1), abs(crease2));
  float specCrease = exp(-edgeDist * 26.0) * 0.55;
  vec3 cobalt = mix(vec3(0.12, 0.32, 0.88), proPalette(0.48 + 0.2 * foldAngle), 0.38);
  vec3 col = studioShade3D(n, normalize(vec3(p, 1.6)), cobalt, vec3(0.95), 0.92) + vec3(0.75, 0.88, 1.0) * specCrease;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_MAP16_MOLTEN_TRIANGLE_MESH = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float dens = 4.0 + floor(uScale * 5.0);
  vec2 g = vec2(p.x * dens * 0.5, p.y * dens * 0.5);
  g.x += 0.5 * floor(g.y);
  vec2 cid = floor(g);
  vec2 f = fract(g) - 0.5;

  float dTri = abs(sdEquilateralTriangle(f, 0.42));
  float pulse = 0.5 + 0.5 * sin(cid.x * 0.65 - t * 2.6 + cid.y * 0.45);
  vec3 cLava = mix(vec3(0.95, 0.22, 0.08), proPalette(0.88), 0.35);
  vec3 plate = vec3(0.06, 0.03, 0.03) * flatFill(sdEquilateralTriangle(f, 0.42));
  vec3 edges = renderNeonTube(dTri, mix(0.025, 0.065, uThickness), cLava) * (0.55 + 0.75 * pulse);
  vec3 col = plate + edges * (0.9 + 0.35 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_MAP16_INCANDESCENT_DIAMONDS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float dens = 4.0 + floor(uScale * 5.0);
  vec2 g = p * dens * 0.5;
  vec2 cid = floor(g);
  vec2 f = fract(g) - 0.5;

  float dDia = abs(sdDiamond(f, 0.34));
  float dDia2 = abs(sdDiamond(f, 0.20));
  float dEdge = min(dDia, dDia2);
  float wave = 0.5 + 0.5 * cos(length(cid) * 0.85 - t * 2.5);
  vec3 ember = mix(vec3(0.98, 0.38, 0.06), proPalette(0.12), 0.38);

  vec3 plate = shadeBevelShape(sdDiamond(f, 0.34), normalize(f + 0.0001), 0.1, vec3(0.09, 0.04, 0.03), ember * 0.4, 0.7);
  vec3 col = plate + renderNeonTube(dEdge, mix(0.02, 0.055, uThickness), ember) * (0.6 + 0.75 * wave);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_MAP16_WHITE_TRIANGLE_FLIP = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float dens = 4.0 + floor(uScale * 5.0);
  vec2 g = p * dens * 0.5;
  vec2 cid = floor(g);
  vec2 f = fract(g) - 0.5;

  float diag = f.x + f.y;
  float halfSide = step(0.0, diag);
  float lift = 0.5 + 0.5 * sin(cid.x * 0.55 - t * 1.9 + cid.y * 0.7 + halfSide * 1.2);
  float gap = min(abs(diag), min(abs(f.x - 0.5), abs(f.x + 0.5)));
  float ao = smoothstep(0.0, 0.06, gap);

  vec3 n = normalize(vec3((halfSide - 0.5) * 0.65 * lift, 0.45 * (1.0 - lift), 1.0));
  vec3 pureWhite = mix(vec3(0.78, 0.80, 0.84), vec3(0.97, 0.98, 1.0), lift);
  vec3 col = studioShade3D(n, normalize(vec3(p, 1.5)), pureWhite, vec3(1.0), 0.78 + 0.22 * ao) * mix(0.65, 1.0, ao);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_MAP16_BLOCK_SCANNER_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float dens = 5.0 + floor(uScale * 6.0);
  vec2 g = p * dens * 0.5;
  vec2 cid = floor(g);
  vec2 f = fract(g) - 0.5;

  float scanY = sin(t * 1.1) * 0.75;
  float scanDist = abs((cid.y + 0.5) / (dens * 0.5) - scanY);
  float scanGlow = exp(-scanDist * 7.5);
  float ribs = 0.72 + 0.28 * sin(f.y * 32.0);
  float dBlock = sdRoundedBox(f, vec2(0.41), 0.04);

  vec3 metal = mix(vec3(0.18, 0.20, 0.25), proPalette(0.46), scanGlow * 0.65);
  vec3 col = shadeBevelShape(dBlock, normalize(f + 0.0001), 0.14, metal * ribs * (0.55 + 0.7 * scanGlow), proPalette(0.65), 0.9);
  col += proPalette(0.55) * exp(-scanDist * 18.0) * 0.45;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_MAP16_OBSIDIAN_GOLD_BEVEL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float dens = 4.0 + floor(uScale * 5.0);
  vec2 qp = p * rot2D(0.28);
  vec2 g = qp * dens * 0.5 + vec2(t * 0.25, -t * 0.18);
  vec2 cid = floor(g);
  vec2 f = fract(g) - 0.5;

  float dBox = sdRoundedBox(f, vec2(0.40), 0.06);
  float rimD = abs(dBox + 0.025);
  vec3 obsidian = shadeBevelShape(dBox, normalize(f + 0.0001), 0.14, vec3(0.06, 0.07, 0.10), vec3(0.32), 0.95);
  vec3 gold = mix(vec3(0.98, 0.74, 0.20), proPalette(0.14), 0.35);
  float glowMask = 0.55 + 0.45 * sin(cid.x * 0.9 + cid.y * 0.7 - t * 2.2);
  vec3 col = obsidian + renderNeonTube(rimD, mix(0.015, 0.045, uThickness), gold) * glowMask;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_MAP16_CONCRETE_CUBES_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  float dens = 4.0 + floor(uScale * 5.0);
  vec2 g = p * dens * 0.5;
  vec2 cid = floor(g);
  vec2 f = fract(g) - 0.5;

  float h = 0.5 + 0.5 * sin(cid.x * 0.75 + cos(cid.y * 0.85) + t * 1.6);
  float dCube = sdRoundedBox(f, vec2(0.43), 0.03);
  vec3 concrete = mix(vec3(0.32, 0.34, 0.38), vec3(0.78, 0.80, 0.84), h);
  vec3 col = shadeBevelShape(dCube, normalize(f + 0.0001), 0.12, concrete, vec3(0.95), 0.65);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK FER16 (392..407): FERROFLUIDOS, MERCURIO CROMO & LÍQUIDOS NEÓN
// ============================================================================

const SHADER_FER16_FERRO_CUBE_REACTOR = `${COMMON_GLSL_HEADER}
float fer392_map(vec3 p, float t) {
  vec3 q = rot3Y(p, t * 0.55);
  q = rot3X(q, t * 0.42);
  float s = 0.62 + 0.22 * uScale;
  float box = sdRoundBox3D(q, vec3(s), 0.08);
  float spikes = 0.095 * sin(q.x * 11.0 + t * 2.8) * cos(q.y * 11.0 - t * 2.1) * sin(q.z * 11.0 + t * 2.4);
  return box + spikes * (0.65 + 0.55 * uChaos + 0.35 * uBeatPulse);
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 ro = vec3(0.0, 0.0, -3.1);
  vec3 rd = normalize(vec3(p, 1.65));

  float dist = 0.0;
  bool hit = false;
  for (int i = 0; i < 60; i++) {
    float d = fer392_map(ro + rd * dist, t);
    if (d < 0.0035) { hit = true; break; }
    dist += d * 0.65;
    if (dist > 6.5) break;
  }

  vec3 col = vec3(0.02);
  if (hit) {
    vec3 pos = ro + rd * dist;
    vec2 e = vec2(0.005, 0.0);
    vec3 n = normalize(vec3(
      fer392_map(pos + e.xyy, t) - fer392_map(pos - e.xyy, t),
      fer392_map(pos + e.yxy, t) - fer392_map(pos - e.yxy, t),
      fer392_map(pos + e.yyx, t) - fer392_map(pos - e.yyx, t)
    ));
    col = studioShade3D(n, rd, vec3(0.06, 0.07, 0.10), vec3(0.88, 0.94, 1.0), 0.95);
  }

  // White angled HUD containment brackets around ferrofluid reactor
  vec2 bp = vec2(abs(p.x), abs(p.y));
  float dBrkV = sdBox2D(bp - vec2(0.74, 0.28), vec2(0.015, 0.22));
  float dBrkH = sdBox2D(bp - vec2(0.62, 0.485), vec2(0.135, 0.015));
  float dBrk = min(dBrkV, dBrkH);
  col += vec3(0.92) * flatFill(dBrk) * 0.85;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FER16_MERCURY_KNOT_3D = `${COMMON_GLSL_HEADER}
float fer393_map(vec3 p, float t) {
  vec3 q = rot3Y(p, t * 0.5);
  q = rot3X(q, t * 0.35);
  float a = atan(q.y, q.x);
  float majorR = 0.62 + 0.16 * uScale;
  vec2 tref = vec2(length(q.xy) - majorR, q.z);
  vec2 twisted = tref * rot2D(a * 1.5 + t * 0.6);
  float subR = 0.18 + 0.04 * sin(a * 3.0 + t * 2.0);
  float d1 = length(twisted - vec2(subR, 0.0)) - mix(0.11, 0.18, uThickness);
  float d2 = length(twisted + vec2(subR, 0.0)) - mix(0.11, 0.18, uThickness);
  return min(d1, d2);
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 ro = vec3(0.0, 0.0, -3.1);
  vec3 rd = normalize(vec3(p, 1.6));

  float dist = 0.0;
  bool hit = false;
  for (int i = 0; i < 60; i++) {
    float d = fer393_map(ro + rd * dist, t);
    if (d < 0.0035) { hit = true; break; }
    dist += d * 0.62;
    if (dist > 7.0) break;
  }

  vec3 col = proPalette(0.45) * 0.03;
  if (hit) {
    vec3 pos = ro + rd * dist;
    vec2 e = vec2(0.005, 0.0);
    vec3 n = normalize(vec3(
      fer393_map(pos + e.xyy, t) - fer393_map(pos - e.xyy, t),
      fer393_map(pos + e.yxy, t) - fer393_map(pos - e.yxy, t),
      fer393_map(pos + e.yyx, t) - fer393_map(pos - e.yyx, t)
    ));
    vec3 refl = reflect(rd, n);
    vec3 envTint = mix(vec3(0.65, 0.72, 0.80), proPalette(0.48 + refl.y * 0.3), 0.35);
    col = studioShade3D(n, rd, envTint, vec3(1.0), 0.96);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FER16_LIQUID_METAL_WALL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec2 uv = p * (2.2 + uScale * 2.0);
  float h0 = snoise2D(uv + vec2(t * 0.45, -t * 0.35)) + 0.55 * snoise2D(uv * 2.1 - vec2(t * 0.6, t * 0.4));
  float e = 0.025;
  float hx = snoise2D(uv + vec2(e, 0.0) + vec2(t * 0.45, -t * 0.35)) + 0.55 * snoise2D((uv + vec2(e, 0.0)) * 2.1 - vec2(t * 0.6, t * 0.4));
  float hy = snoise2D(uv + vec2(0.0, e) + vec2(t * 0.45, -t * 0.35)) + 0.55 * snoise2D((uv + vec2(0.0, e)) * 2.1 - vec2(t * 0.6, t * 0.4));

  vec3 n = normalize(vec3((h0 - hx) * 14.0, (h0 - hy) * 14.0, 1.0));
  vec3 blackChrome = mix(vec3(0.05, 0.06, 0.08), vec3(0.55, 0.62, 0.72), smoothstep(0.1, 0.7, h0));
  vec3 col = studioShade3D(n, normalize(vec3(p, 1.5)), blackChrome, proPalette(0.45), 0.95);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FER16_FERRO_EMBER_PEAKS = `${COMMON_GLSL_HEADER}
float fer395_height(vec2 xz, float t) {
  float peaks = abs(sin(xz.x * 2.4 + t * 0.8) * cos(xz.y * 2.4 - t * 0.6));
  float sp = pow(max(peaks, 0.0001), 2.2) * (1.2 + 0.6 * uScale + 0.3 * uBeatPulse);
  return sp - 0.35;
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 ro = vec3(0.0, 1.75, -3.2 + t * 0.5);
  vec3 rd = normalize(vec3(p.x, p.y - 0.38, 1.5));

  float dist = 0.0;
  bool hit = false;
  for (int i = 0; i < 56; i++) {
    vec3 pos = ro + rd * dist;
    float d = pos.y - fer395_height(pos.xz, t);
    if (d < 0.006) { hit = true; break; }
    dist += d * 0.52;
    if (dist > 12.0) break;
  }

  vec3 col = vec3(0.015);
  if (hit) {
    vec3 pos = ro + rd * dist;
    float e = 0.015;
    float h = fer395_height(pos.xz, t);
    float hx = fer395_height(pos.xz + vec2(e, 0.0), t);
    float hz = fer395_height(pos.xz + vec2(0.0, e), t);
    vec3 n = normalize(vec3(h - hx, e * 1.4, h - hz));
    vec3 blackFerro = studioShade3D(n, rd, vec3(0.05, 0.06, 0.08), vec3(0.85), 0.95);
    float ember = smoothstep(0.18, -0.32, h);
    vec3 molten = mix(vec3(0.98, 0.35, 0.04), proPalette(0.12), 0.3) * ember * (0.9 + 0.4 * uBeatPulse);
    col = mix(col, blackFerro + molten, exp(-dist * 0.11));
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FER16_SILVER_MERCURY_FLOW = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.45;
  vec2 q = p * (2.0 + uScale * 1.8);
  vec2 warp = vec2(fbm2D(q + vec2(t * 0.35, -t * 0.25)), fbm2D(q * 1.3 - vec2(t * 0.28, t * 0.4)));
  float v = sin((q.x + warp.x * 2.6) * 4.5 + (q.y + warp.y * 2.6) * 3.8 - t);
  float ridge = smoothstep(-0.25, 0.35, v);
  float chromeEdge = exp(-abs(v) * 6.5);

  vec3 cSilver = mix(vec3(0.04, 0.05, 0.07), vec3(0.88, 0.92, 0.98), ridge);
  vec3 col = cSilver + vec3(0.95) * chromeEdge * 0.45;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FER16_CHROME_SYMMETRY_RIBS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.45;
  vec2 sp = vec2(abs(p.x), p.y);
  float wave = sin(length(sp - vec2(0.32, 0.0)) * (14.0 + uScale * 10.0) - t * 2.8)
             + cos(sp.y * 8.0 + sp.x * 6.0 + t * 1.6) * 0.5;
  float e = 0.015;
  float wX = sin(length(sp + vec2(e, 0.0) - vec2(0.32, 0.0)) * (14.0 + uScale * 10.0) - t * 2.8);
  float wY = sin(length(sp + vec2(0.0, e) - vec2(0.32, 0.0)) * (14.0 + uScale * 10.0) - t * 2.8);
  vec3 n = normalize(vec3((wave - wX) * 6.0, (wave - wY) * 6.0, 1.0));

  vec3 whiteChrome = mix(vec3(0.55, 0.62, 0.72), vec3(0.96, 0.98, 1.0), smoothstep(-0.3, 0.8, wave));
  vec3 col = studioShade3D(n, normalize(vec3(p, 1.5)), whiteChrome, proPalette(0.48), 0.95);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FER16_ABYSS_BIOLUM_ORBS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  float a = atan(p.y, p.x);

  // Dark undulating organic abyssal filaments
  float tendrils = sin(a * (14.0 + floor(uComplexity * 10.0)) + r * 6.0 - t * 1.6) * 0.5 + 0.5;
  vec3 col = vec3(0.06, 0.04, 0.03) * tendrils * smoothstep(0.15, 0.9, r);

  // Glowing amber bioluminescent orbs pulsing inside tendrils
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float ang = fi * 1.0472 + sin(t * 0.5 + fi) * 0.35;
    float orbDist = (0.28 + 0.32 * fract(fi * 0.41 + 0.2)) * (0.8 + uScale * 0.32);
    vec2 op = vec2(cos(ang), sin(ang)) * orbDist;
    float dOrb = sdCircle(p - op, 0.065 + 0.02 * uBeatPulse);
    vec3 cAmber = mix(vec3(1.0, 0.55, 0.08), proPalette(0.12 + fi * 0.06), 0.38);
    col += cAmber * (flatFill(dOrb) * 0.9 + exp(-max(dOrb, 0.0) * 16.0) * 0.65);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FER16_ORIGAMI_CHROME_FLOWERS = `${COMMON_GLSL_HEADER}
float fer399_map(vec3 p, float t) {
  vec3 q = rot3Y(p, t * 0.48);
  q = rot3X(q, t * 0.32);
  float r = length(q.xy);
  float a = atan(q.y, q.x);
  float petals = 5.0;
  float petalFold = abs(cos(a * petals * 0.5 + r * 1.8));
  float s = 0.68 + 0.22 * uScale;
  float flower = length(vec2(r - s * 0.42 * petalFold, q.z)) - 0.16;
  return max(flower, length(q) - s * 1.15);
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 ro = vec3(0.0, 0.0, -2.9);
  vec3 rd = normalize(vec3(p, 1.6));

  float dist = 0.0;
  bool hit = false;
  for (int i = 0; i < 56; i++) {
    float d = fer399_map(ro + rd * dist, t);
    if (d < 0.004) { hit = true; break; }
    dist += d * 0.62;
    if (dist > 6.5) break;
  }

  vec3 col = vec3(0.14, 0.16, 0.20) * (0.4 + 0.4 * smoothstep(1.2, 0.1, length(p)));
  if (hit) {
    vec3 pos = ro + rd * dist;
    vec2 e = vec2(0.005, 0.0);
    vec3 n = normalize(vec3(
      fer399_map(pos + e.xyy, t) - fer399_map(pos - e.xyy, t),
      fer399_map(pos + e.yxy, t) - fer399_map(pos - e.yxy, t),
      fer399_map(pos + e.yyx, t) - fer399_map(pos - e.yyx, t)
    ));
    col = studioShade3D(n, rd, vec3(0.76, 0.80, 0.86), proPalette(0.45), 0.96);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FER16_BIOLUM_ANEMONE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  vec3 col = proPalette(0.42) * 0.03;

  // Swaying deep-sea filaments tipped with glowing emerald/cyan bioluminescence
  float stems = 8.0 + floor(uScale * 8.0);
  float sx = p.x * stems * 0.5;
  float sid = floor(sx + 0.5);
  float fx = sx - sid;

  float sway = 0.22 * sin(p.y * 3.5 - t * 2.2 + sid * 0.9);
  float stemX = fx - sway;
  float dStem = abs(stemX) - mix(0.06, 0.14, uThickness);
  float tipY = 0.22 + 0.35 * hash11(sid * 13.7) + 0.12 * sin(t * 1.4 + sid);
  float inStem = step(p.y, tipY);

  vec3 darkStem = proPalette(0.55) * 0.22 * flatFill(dStem) * inStem;
  float dTip = length(vec2(stemX * (1.0 / (0.5 * stems)), p.y - tipY));
  vec3 glowTip = proPalette(0.36 + hash11(sid) * 0.25) * (flatFill(dTip - 0.025) + exp(-dTip * 22.0) * 0.85) * (0.9 + 0.35 * uBeatPulse);
  col += darkStem + glowTip;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FER16_FIRE_ANEMONE_TUNNEL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.5;
  float r = max(length(p), 0.04);
  float a = atan(p.y, p.x);

  float arms = 14.0 + floor(uComplexity * 10.0);
  float flow = 0.65 / r - t * 1.9 + 0.45 * sin(a * 3.0 + t);
  float tentacle = abs(fract((a + PI) / TAU * arms + 0.25 * sin(flow * 2.0)) - 0.5);
  float seg = smoothstep(0.24, 0.04, tentacle) * smoothstep(0.18, 0.02, abs(fract(flow) - 0.5));
  float depthFade = smoothstep(0.05, 0.3, r);

  vec3 cFire = mix(proPalette(0.12), proPalette(0.52), 0.35 * sin(flow * 1.5) + 0.35);
  vec3 col = cFire * seg * depthFade * (1.1 + 0.35 * uBeatPulse);
  col += cFire * exp(-tentacle * 12.0) * depthFade * 0.32;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FER16_TOPO_4D_WIRE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float fVal = snoise2D(p * (2.2 + uScale * 1.8) + vec2(t * 0.25, -t * 0.22)) * 2.0
             + sin(p.x * 4.5 + p.y * 3.5 + t * 0.9) * 0.65;
  float levels = 10.0 + floor(uComplexity * 10.0);
  float dLine = abs(fract(fVal * levels * 0.5) - 0.5);
  float w = mix(0.025, 0.075, uThickness);

  vec3 lineCol = mix(vec3(0.95), proPalette(0.45 + fVal * 0.15), 0.22);
  vec3 col = lineCol * (flatStroke(dLine, w) + exp(-dLine * 16.0) * 0.22);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FER16_CHECKERED_CYAN_WAVES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float persp = max(1.05 - p.y * 0.65, 0.22);
  vec2 gp = vec2(p.x / persp, (p.y + 0.2) / persp);

  float r = length(gp) * (4.5 + uScale * 4.0) - t * 1.8;
  float wave = sin(r * 4.0) + 0.5 * cos(gp.x * 5.0 - t * 1.5);
  float dRing = abs(fract(wave * 1.4) - 0.5);
  float w = mix(0.04, 0.12, uThickness);

  vec3 cCyan = mix(vec3(0.22, 0.86, 0.98), proPalette(0.45), 0.35);
  vec3 col = cCyan * (flatStroke(dRing, w) + exp(-dRing * 12.0) * 0.35) * exp(-length(gp) * 0.35);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FER16_DIMENSIONAL_RIFT = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.50;
  float ripple = sin(p.x * 7.5 + t * 2.2) * 0.06 + snoise2D(vec2(p.x * 4.0, t)) * 0.05;
  float dRift = abs(p.y - ripple);
  float w = mix(0.015, 0.045, uThickness);

  vec3 cBlue = mix(vec3(0.32, 0.62, 1.0), proPalette(0.48), 0.35);
  float rays = 0.6 + 0.4 * sin(p.x * 22.0 + t * 3.0);
  vec3 col = renderNeonTube(dRift, w, cBlue) * (1.1 + 0.35 * uBeatPulse);
  col += cBlue * exp(-dRift * 6.5) * rays * 0.55;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FER16_NEON_WATER_CAUSTICS = `${COMMON_GLSL_HEADER}
float fer405_voronoiEdge(vec2 x, float t) {
  vec2 n = floor(x);
  vec2 f = fract(x);
  float m1 = 8.0, m2 = 8.0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = vec2(float(i), float(j));
      vec2 o = hash22(n + g);
      o = 0.5 + 0.42 * sin(t * 1.4 + TAU * o);
      vec2 r = g + o - f;
      float d = dot(r, r);
      if (d < m1) { m2 = m1; m1 = d; }
      else if (d < m2) { m2 = d; }
    }
  }
  return sqrt(max(m2, 0.0001)) - sqrt(max(m1, 0.0001));
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float sc = 3.0 + uScale * 2.8;
  // Cáusticas bioluminiscentes 3D en doble capa parallax
  float edge = fer405_voronoiEdge(p * sc + vec2(t * 0.14, -t * 0.10), t);
  float edgeBg = fer405_voronoiEdge(p * sc * 0.62 - vec2(t * 0.11, t * 0.08) + 2.7, t * 0.72);
  float w = mix(0.022, 0.068, uThickness);
  vec3 cAqua = mix(vec3(0.28, 0.94, 1.0), proPalette(0.45), 0.32);
  vec3 cDeep = mix(vec3(0.05, 0.18, 0.42), proPalette(0.68), 0.40);
  vec3 cSpec = mix(vec3(0.88, 0.98, 1.0), proPalette(0.18), 0.22);

  // Subsurface scattering interior + cresta especular cristalina 3D
  float pulse = 0.65 + 0.35 * sin(length(p) * 3.8 - t * 2.4);
  float sss = exp(-edge * 3.6);
  float ridge = pow(max(1.0 - clamp(edge * 2.6, 0.0, 1.0), 0.0001), 4.5);
  vec3 col = cDeep * (0.28 + 0.62 * exp(-edgeBg * 2.8)) + cAqua * exp(-edgeBg * 8.5) * 0.34;
  col += cAqua * sss * (0.42 + 0.24 * pulse);
  col += renderNeonTube(edge, w * 0.72, cAqua) * (0.85 + 0.32 * uBeatPulse);
  col += cSpec * ridge * (0.65 + 0.35 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FER16_GOLD_POP_MARBLE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec2 q = p * (1.8 + uScale * 1.5);
  float w = fbm2D(q + vec2(t * 0.25, -t * 0.22)) * 2.4 + snoise2D(q * 1.8 - t * 0.3);
  float band = fract(w * 2.2);

  vec3 gold = mix(vec3(0.98, 0.80, 0.08), proPalette(0.14), 0.3);
  vec3 obsidian = vec3(0.04, 0.04, 0.06);
  vec3 cream = vec3(0.97, 0.97, 0.98);

  vec3 col = obsidian;
  col = mix(col, cream, smoothstep(0.28, 0.32, band) * smoothstep(0.48, 0.44, band));
  col = mix(col, gold, smoothstep(0.52, 0.56, band) * smoothstep(0.88, 0.84, band));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FER16_MAGNETIC_LOOPS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float field = sin(p.x * 4.5 + sin(p.y * 3.8 + t) * 1.8) + cos(p.y * 4.2 - cos(p.x * 3.2 - t * 0.8) * 1.6);
  float loops = (field * (2.5 + uScale * 2.2));
  float dLoop = abs(fract(loops) - 0.5);
  float w = mix(0.03, 0.085, uThickness);

  vec3 cMag = (mod(floor(loops), 2.0) < 0.5) ? proPalette(0.10) : proPalette(0.52);
  vec3 col = renderNeonTube(dLoop, w, cMag) * (0.95 + 0.3 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

export const EXTRA_SHADERS_MAP_FER = [
  // BANK MAP16 (376..391)
  SHADER_MAP16_HEX_PISTONS_WAVE,
  SHADER_MAP16_ISO_CROSS_RELIEF,
  SHADER_MAP16_OCTAGON_RELIEF_STAR,
  SHADER_MAP16_WHITE_LOUVERS_3D,
  SHADER_MAP16_ROTOR_CUBE_TILES,
  SHADER_MAP16_CUBE_COLUMN_TUNNEL,
  SHADER_MAP16_SPIRAL_CYLINDERS_3D,
  SHADER_MAP16_RADIAL_BLOCKS_3D,
  SHADER_MAP16_FLIPPING_PRISMS,
  SHADER_MAP16_BLUE_ORIGAMI_3D,
  SHADER_MAP16_MOLTEN_TRIANGLE_MESH,
  SHADER_MAP16_INCANDESCENT_DIAMONDS,
  SHADER_MAP16_WHITE_TRIANGLE_FLIP,
  SHADER_MAP16_BLOCK_SCANNER_3D,
  SHADER_MAP16_OBSIDIAN_GOLD_BEVEL,
  SHADER_MAP16_CONCRETE_CUBES_3D,
  // BANK FER16 (392..407)
  SHADER_FER16_FERRO_CUBE_REACTOR,
  SHADER_FER16_MERCURY_KNOT_3D,
  SHADER_FER16_LIQUID_METAL_WALL,
  SHADER_FER16_FERRO_EMBER_PEAKS,
  SHADER_FER16_SILVER_MERCURY_FLOW,
  SHADER_FER16_CHROME_SYMMETRY_RIBS,
  SHADER_FER16_ABYSS_BIOLUM_ORBS,
  SHADER_FER16_ORIGAMI_CHROME_FLOWERS,
  SHADER_FER16_BIOLUM_ANEMONE,
  SHADER_FER16_FIRE_ANEMONE_TUNNEL,
  SHADER_FER16_TOPO_4D_WIRE,
  SHADER_FER16_CHECKERED_CYAN_WAVES,
  SHADER_FER16_DIMENSIONAL_RIFT,
  SHADER_FER16_NEON_WATER_CAUSTICS,
  SHADER_FER16_GOLD_POP_MARBLE,
  SHADER_FER16_MAGNETIC_LOOPS
];
