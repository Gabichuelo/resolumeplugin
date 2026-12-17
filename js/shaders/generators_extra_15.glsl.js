/**
 * AETHER-VJ: Extra Shaders Pack 15 — Mega-Banks DSC16 & DSP16 (Indices 568..599)
 *   - BANK DSC16 (568..583) [DSC16]: Discoball Tech — Bolas Disco LED, Prismas & Rayos (16)
 *   - BANK DSP16 (584..599) [DSP16]: Displaced — Muros de Relieve 3D Negro Mate Arquitectónico (16)
 */

import { COMMON_GLSL_HEADER } from './common.glsl.js';

// ============================================================================
// BANK DSC16 (568..583): DISCOBALL TECH — BOLAS DISCO LED & PRISMAS
// ============================================================================

const SHADER_DSC16_DISCO_FLAME = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float r = length(p);
  float a = atan(p.y, p.x);
  float R = 0.42 + 0.10 * uScale + 0.025 * uBeatPulse;

  // Radial flame rays behind the mirror ball
  float rays = 0.5 + 0.5 * sin(a * (14.0 + floor(uComplexity * 10.0)) + t * 1.4);
  float flameN = fbm2D(vec2(a * 3.0, r * 2.5 - t * 1.1));
  float halo = exp(-max(r - R, 0.0) * 3.8) * (0.45 + 0.55 * rays * (0.6 + 0.4 * flameN));
  vec3 cFlame = mix(vec3(1.0, 0.36, 0.06), proPalette(0.12), 0.35);
  vec3 col = cFlame * halo * 1.05;

  if (r <= R) {
    float z = sqrt(max(R * R - r * r, 0.0001));
    vec3 n = normalize(vec3(p, z));
    float lon = atan(n.x, n.z) + t * 0.65;
    float lat = asin(clamp(n.y, -0.999, 0.999));
    vec2 cell = floor(vec2(lon / TAU * 22.0, lat / PI * 11.0));
    vec2 f = fract(vec2(lon / TAU * 22.0, lat / PI * 11.0)) - 0.5;
    vec3 tileN = normalize(n + vec3((hash21(cell) - 0.5) * 0.34, (hash21(cell + 7.1) - 0.5) * 0.34, 0.0));
    float grout = smoothstep(0.42, 0.49, max(abs(f.x), abs(f.y)));
    float glint = pow(max(dot(tileN, normalize(vec3(-0.4, 0.55, 0.8))), 0.0001), 24.0);
    float spark = step(0.84, hash21(cell + floor(t * 2.5))) * 0.85;
    vec3 ballCol = studioShade3D(tileN, vec3(0.0, 0.0, -1.0), mix(vec3(0.22, 0.14, 0.10), proPalette(0.18), 0.45), cFlame, 1.0 - grout * 0.65);
    col = ballCol + cFlame * (glint * 0.9 + spark);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DSC16_DISCO_HEX = `${COMMON_GLSL_HEADER}
float dsc16_hexDist(vec2 uv, out vec2 id) {
  vec2 r = vec2(1.0, 1.7320508);
  vec2 h = r * 0.5;
  vec2 a = mod(uv, r) - h;
  vec2 b = mod(uv - h, r) - h;
  vec2 gv = (dot(a, a) < dot(b, b)) ? a : b;
  id = uv - gv;
  return sdHexagon(gv, 0.43);
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  float r = length(p);
  float R = 0.46 + 0.11 * uScale;

  // Ambient studio rim haze
  vec3 cAccent = proPalette(0.54);
  vec3 col = cAccent * exp(-abs(r - R) * 14.0) * (0.45 + 0.30 * uBeatPulse);

  if (r <= R) {
    float z = sqrt(max(R * R - r * r, 0.0001));
    vec3 n = normalize(vec3(p, z));
    float lon = atan(n.x, n.z) + t * 0.55;
    float lat = asin(clamp(n.y, -0.999, 0.999));
    vec2 sp = vec2(lon / TAU * 18.0, lat / PI * 10.0);
    vec2 hid;
    float dHex = dsc16_hexDist(sp, hid);
    float facetRand = hash21(hid);
    vec3 tileN = normalize(n + vec3((facetRand - 0.5) * 0.28, (fract(facetRand * 13.7) - 0.5) * 0.28, 0.0));
    float edgeGlow = flatStroke(dHex, 0.045) * (0.55 + 0.45 * sin(t * 2.2 + facetRand * TAU));
    vec3 baseTile = mix(vec3(0.14, 0.18, 0.24), proPalette(0.45 + facetRand * 0.25), 0.40);
    col = studioShade3D(tileN, vec3(0.0, 0.0, -1.0), baseTile, cAccent, 0.95) * flatFill(dHex);
    col += cAccent * edgeGlow * 0.95;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DSC16_DISCO_PRISM = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  float a = atan(p.y, p.x);
  float R = 0.44 + 0.12 * uScale;

  // Dispersive spectral light caustics
  float rayPhase = a * 6.0 - t * 0.9;
  vec3 prismRay = vec3(
    0.5 + 0.5 * sin(rayPhase),
    0.5 + 0.5 * sin(rayPhase + 2.094),
    0.5 + 0.5 * sin(rayPhase + 4.188)
  );
  vec3 col = prismRay * exp(-max(r - R * 0.92, 0.0) * 4.2) * (0.48 + 0.25 * uBeatPulse);

  if (r <= R) {
    float z = sqrt(max(R * R - r * r, 0.0001));
    vec3 n = normalize(vec3(p, z));
    float lon = atan(n.x, n.z) + t * 0.62;
    float lat = asin(clamp(n.y, -0.999, 0.999));
    vec2 gp = vec2(lon / TAU * 16.0, lat / PI * 8.0);
    vec2 cell = floor(gp);
    vec2 f = fract(gp) - 0.5;
    float diag = abs(f.x + f.y) + abs(f.x - f.y);
    float facet = hash21(cell);
    vec3 tileN = normalize(n + vec3((facet - 0.5) * 0.42, (hash21(cell + 3.3) - 0.5) * 0.42, 0.0));
    float specR = pow(max(dot(tileN, normalize(vec3(-0.35, 0.5, 0.8))), 0.0001), 18.0);
    float specG = pow(max(dot(tileN, normalize(vec3(-0.28, 0.55, 0.8))), 0.0001), 18.0);
    float specB = pow(max(dot(tileN, normalize(vec3(-0.20, 0.60, 0.8))), 0.0001), 18.0);
    vec3 disp = vec3(specR, specG, specB) * 1.25;
    vec3 baseCol = mix(proPalette(facet * 0.5), vec3(0.72, 0.82, 0.95), 0.35);
    col = studioShade3D(tileN, vec3(0.0, 0.0, -1.0), baseCol * 0.42, proPalette(0.72), 1.0 - smoothstep(0.65, 0.95, diag) * 0.5);
    col += disp;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DSC16_TECH_EQ_RING = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.45;
  float r = length(p);
  float a = atan(p.y, p.x);
  float R = 0.34 + 0.08 * uScale;

  // Floating equatorial circular EQ ring around mirror globe
  float bars = 32.0 + floor(uComplexity * 32.0);
  float sector = floor((a + PI) / TAU * bars);
  float localA = fract((a + PI) / TAU * bars) - 0.5;
  float bandAmp = 0.05 + (0.14 + 0.20 * uAudioFFT.x) * pow(max(0.5 + 0.5 * sin(sector * 0.7 - t * 2.4 + hash11(sector) * 4.0), 0.0001), 1.4);
  float ringStart = R + 0.07;
  float dBar = max(abs(localA) - 0.34, max(ringStart - r, r - (ringStart + bandAmp)));
  vec3 cEq = proPalette(fract(sector / bars + 0.15));
  vec3 col = renderNeonTube(dBar, mix(0.004, 0.014, uThickness), cEq) * 0.85;
  col += cEq * flatFill(dBar) * 0.55;

  if (r <= R) {
    float z = sqrt(max(R * R - r * r, 0.0001));
    vec3 n = normalize(vec3(p, z));
    float lon = atan(n.x, n.z) + t * 0.70;
    float lat = asin(clamp(n.y, -0.999, 0.999));
    vec2 cell = floor(vec2(lon / TAU * 18.0, lat / PI * 9.0));
    vec2 f = fract(vec2(lon / TAU * 18.0, lat / PI * 9.0)) - 0.5;
    vec3 tileN = normalize(n + vec3((hash21(cell) - 0.5) * 0.32, (hash21(cell + 5.2) - 0.5) * 0.32, 0.0));
    float seam = smoothstep(0.43, 0.49, max(abs(f.x), abs(f.y)));
    col = mix(col, studioShade3D(tileN, vec3(0.0, 0.0, -1.0), vec3(0.28, 0.34, 0.42), proPalette(0.52), 1.0 - seam * 0.7), 0.98);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DSC16_TECH_EQ_DUAL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float r = length(p);
  float R = 0.28 + 0.07 * uScale;
  vec3 col = vec3(0.0);

  // Dual tilted EQ gyroscope orbits behind & in front
  for (int i = 0; i < 2; i++) {
    float fi = float(i);
    vec2 qp = p * rot2D(t * 0.42 * (fi < 0.5 ? 1.0 : -1.2) + fi * 1.05);
    qp.y *= 2.25;
    float qr = length(qp);
    float qa = atan(qp.y, qp.x);
    float seg = abs(fract(qa / TAU * 28.0) - 0.5);
    float eqBoost = 0.02 + (0.04 + 0.05 * uAudioFFT.y) * (0.5 + 0.5 * sin(qa * 6.0 + t * 3.0 + fi));
    float dArc = abs(qr - (0.54 + fi * 0.14)) - eqBoost * step(seg, 0.32);
    vec3 arcCol = proPalette(0.18 + fi * 0.48);
    col += renderNeonTube(dArc, mix(0.005, 0.015, uThickness), arcCol) * 0.85;
  }

  if (r <= R) {
    float z = sqrt(max(R * R - r * r, 0.0001));
    vec3 n = normalize(vec3(p, z));
    float lon = atan(n.x, n.z) - t * 0.75;
    float lat = asin(clamp(n.y, -0.999, 0.999));
    vec2 cell = floor(vec2(lon / TAU * 16.0, lat / PI * 8.0));
    vec3 tileN = normalize(n + vec3((hash21(cell) - 0.5) * 0.35, (hash21(cell + 2.1) - 0.5) * 0.35, 0.0));
    col = mix(col, studioShade3D(tileN, vec3(0.0, 0.0, -1.0), vec3(0.24, 0.28, 0.34), proPalette(0.35), 0.96), 0.95);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DSC16_TECH_EQ_WALL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float r = length(p);
  float a = atan(p.y, p.x);
  float R = 0.32 + 0.07 * uScale;

  // Concentric curved stadium EQ rings behind disco ball
  float ringCoord = r * (6.0 + uComplexity * 6.0);
  float ringId = floor(ringCoord);
  float ringLocal = abs(fract(ringCoord) - 0.5);
  float sectId = floor((a + PI) / TAU * 24.0);
  float hEq = hash21(vec2(sectId, ringId));
  float activeBar = step(ringId, 2.0 + floor((2.0 + 4.0 * uAudioFFT.x) * (0.4 + 0.6 * sin(sectId * 0.8 + t * 2.2 + hEq * 5.0))));
  float dCell = max(ringLocal - 0.32, abs(fract((a + PI) / TAU * 24.0) - 0.5) - 0.36);
  vec3 cRing = proPalette(fract(ringId * 0.14 + sectId * 0.02));
  vec3 col = (renderNeonTube(dCell, 0.022, cRing) + cRing * flatFill(dCell) * 0.45) * activeBar * step(R * 1.05, r);

  if (r <= R) {
    float z = sqrt(max(R * R - r * r, 0.0001));
    vec3 n = normalize(vec3(p, z));
    float lon = atan(n.x, n.z) + t * 0.65;
    float lat = asin(clamp(n.y, -0.999, 0.999));
    vec2 cell = floor(vec2(lon / TAU * 18.0, lat / PI * 9.0));
    vec3 tileN = normalize(n + vec3((hash21(cell) - 0.5) * 0.30, (hash21(cell + 8.4) - 0.5) * 0.30, 0.0));
    col = studioShade3D(tileN, vec3(0.0, 0.0, -1.0), vec3(0.22, 0.25, 0.32), proPalette(0.60), 0.95);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DSC16_SPHERE_BEAMS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  float a = atan(p.y, p.x);
  float R = 0.38 + 0.09 * uScale;

  // Rotating volumetric mirror light beams cutting through club haze
  vec3 col = vec3(0.0);
  int beamCount = 8 + int(uComplexity * 6.0);
  for (int i = 0; i < 14; i++) {
    if (i >= beamCount) break;
    float fi = float(i);
    float ang = fi * TAU / float(beamCount) + t * 0.35 + sin(t * 0.5 + fi) * 0.12;
    float da = abs(atan(sin(a - ang), cos(a - ang)));
    float cone = exp(-da * (14.0 - 5.0 * uThickness)) * exp(-max(r - R, 0.0) * 1.15);
    col += proPalette(fi / float(beamCount)) * cone * (0.42 + 0.35 * uBeatPulse);
  }

  if (r <= R) {
    float z = sqrt(max(R * R - r * r, 0.0001));
    vec3 n = normalize(vec3(p, z));
    float lon = atan(n.x, n.z) + t * 0.55;
    float lat = asin(clamp(n.y, -0.999, 0.999));
    vec2 cell = floor(vec2(lon / TAU * 20.0, lat / PI * 10.0));
    vec3 tileN = normalize(n + vec3((hash21(cell) - 0.5) * 0.35, (hash21(cell + 1.9) - 0.5) * 0.35, 0.0));
    float glint = pow(max(dot(tileN, normalize(vec3(0.2, 0.4, 0.9))), 0.0001), 22.0);
    col = studioShade3D(tileN, vec3(0.0, 0.0, -1.0), vec3(0.25, 0.30, 0.38), proPalette(0.45), 0.96) + vec3(0.95) * glint * 0.85;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DSC16_SPHERE_LASER_GRID = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float r = length(p);
  float R = 0.36 + 0.09 * uScale;

  // Projected rotating spherical constellation of mirror dots on dome
  float a = atan(p.y, p.x);
  vec2 dome = vec2(a / TAU * 24.0 + t * 0.45, log(max(r, 0.08)) * 5.0 - t * 0.6);
  vec2 dc = floor(dome);
  vec2 df = fract(dome) - 0.5;
  float dotMask = (1.0 - smoothstep(0.05, 0.26, length(df))) * step(0.55, hash21(dc));
  vec3 col = proPalette(hash21(dc + 4.1)) * dotMask * smoothstep(R * 0.9, R * 1.4, r) * (0.75 + 0.45 * uBeatPulse);

  if (r <= R) {
    float z = sqrt(max(R * R - r * r, 0.0001));
    vec3 n = normalize(vec3(p, z));
    float lon = atan(n.x, n.z) - t * 0.65;
    float lat = asin(clamp(n.y, -0.999, 0.999));
    vec2 gp = vec2(lon / TAU * 18.0, lat / PI * 9.0);
    vec2 f = fract(gp) - 0.5;
    float led = (1.0 - smoothstep(0.10, 0.32, length(f)));
    vec3 cDot = proPalette(hash21(floor(gp)));
    col = studioShade3D(n, vec3(0.0, 0.0, -1.0), vec3(0.10, 0.12, 0.18), cDot, 0.95) + cDot * led * 0.95;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DSC16_SPHERE_RIBS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  float R = 0.46 + 0.11 * uScale;
  vec3 col = proPalette(0.45) * exp(-abs(r - R) * 14.0) * 0.42;

  if (r <= R) {
    float z = sqrt(max(R * R - r * r, 0.0001));
    vec3 n = normalize(vec3(p, z));
    vec3 nr = rot3Y(rot3X(n, 0.35 * sin(t * 0.6)), t * 0.72);
    float bandCount = 6.0 + floor(uComplexity * 6.0);
    float latCoord = (nr.y * 0.5 + 0.5) * bandCount;
    float bid = floor(latCoord);
    float fLat = abs(fract(latCoord) - 0.5);
    float slit = flatStroke(fLat - 0.28, mix(0.04, 0.12, uThickness));
    vec3 cBand = proPalette(fract(bid * 0.16 + 0.25));
    col = studioShade3D(n, vec3(0.0, 0.0, -1.0), vec3(0.07, 0.08, 0.11), cBand, 0.96);
    col += cBand * slit * (0.85 + 0.35 * uBeatPulse);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DSC16_SPHERE_MERIDIAN = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float r = length(p);
  float R = 0.46 + 0.11 * uScale;
  vec3 col = vec3(0.0);

  if (r <= R) {
    float z = sqrt(max(R * R - r * r, 0.0001));
    vec3 n = normalize(vec3(p, z));
    float lon = atan(n.x, n.z) + t * 0.58;
    float lat = asin(clamp(n.y, -0.999, 0.999));
    float mCount = 10.0 + floor(uComplexity * 8.0);
    float mCoord = lon / TAU * mCount;
    float midId = floor(mCoord);
    float mf = abs(fract(mCoord) - 0.5);
    float lf = abs(fract(lat / PI * 8.0) - 0.5);
    float dWire = min(mf, lf);
    vec3 tileN = normalize(n + vec3(cos(midId) * 0.15, sin(midId) * 0.15, 0.0));
    vec3 cMer = proPalette(fract(midId / mCount));
    col = studioShade3D(tileN, vec3(0.0, 0.0, -1.0), mix(vec3(0.10, 0.14, 0.22), cMer, 0.35), cMer, 0.92);
    col += renderNeonTube(dWire, mix(0.02, 0.07, uThickness), cMer) * 0.78;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DSC16_SPHERE_HALO = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  float R = 0.34 + 0.08 * uScale;
  vec3 col = vec3(0.0);

  // Triple tilted orbital halo rings
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    vec2 qp = p * rot2D(t * 0.35 * (fi - 1.0) + fi * 0.88);
    qp.y *= 2.8;
    float dRing = abs(length(qp) - (0.58 + fi * 0.09));
    vec3 rc = proPalette(0.15 + fi * 0.30);
    col += renderNeonTube(dRing, mix(0.008, 0.022, uThickness), rc) * 0.88;
  }

  if (r <= R) {
    float z = sqrt(max(R * R - r * r, 0.0001));
    vec3 n = normalize(vec3(p, z));
    float lon = atan(n.x, n.z) + t * 0.65;
    float lat = asin(clamp(n.y, -0.999, 0.999));
    vec2 cell = floor(vec2(lon / TAU * 20.0, lat / PI * 10.0));
    vec3 tileN = normalize(n + vec3((hash21(cell) - 0.5) * 0.32, (hash21(cell + 6.4) - 0.5) * 0.32, 0.0));
    vec3 ballCol = studioShade3D(tileN, vec3(0.0, 0.0, -1.0), vec3(0.24, 0.28, 0.36), proPalette(0.50), 0.96);
    col = mix(col, ballCol, 0.96);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DSC16_SPHERE_VORTEX = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float r = length(p);
  float a = atan(p.y, p.x);
  float R = 0.32 + 0.07 * uScale;

  // Swirling mirror confetti vortex around ball
  float spiralA = a + 2.4 / max(r, 0.2) - t * 1.1;
  vec2 vp = vec2(spiralA / TAU * 18.0, log(max(r, 0.1)) * 7.0 - t * 1.2);
  vec2 vc = floor(vp);
  vec2 vf = fract(vp) - 0.5;
  float tileMask = flatFill(sdBox2D(vf * rot2D(hash21(vc) * TAU + t), vec2(0.26)));
  vec3 cConf = proPalette(hash21(vc + 9.2));
  vec3 col = cConf * tileMask * smoothstep(R * 0.85, R * 1.35, r) * (0.65 + 0.45 * hash21(vc + 1.1));

  if (r <= R) {
    float z = sqrt(max(R * R - r * r, 0.0001));
    vec3 n = normalize(vec3(p, z));
    float lon = atan(n.x, n.z) + t * 0.72;
    float lat = asin(clamp(n.y, -0.999, 0.999));
    vec2 cell = floor(vec2(lon / TAU * 18.0, lat / PI * 9.0));
    vec3 tileN = normalize(n + vec3((hash21(cell) - 0.5) * 0.34, (hash21(cell + 3.8) - 0.5) * 0.34, 0.0));
    col = studioShade3D(tileN, vec3(0.0, 0.0, -1.0), vec3(0.20, 0.24, 0.32), proPalette(0.62), 0.96);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DSC16_SPHERE_CROWN = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float r = length(p);
  float a = atan(p.y, p.x);
  float R = 0.38 + 0.09 * uScale;

  // Sculpted diamond light crown around mirror sphere
  float pts = 8.0 + floor(uComplexity * 6.0);
  float sector = fract(a / TAU * pts + t * 0.15) - 0.5;
  float dCrown = abs(sector) * 0.65 + (r - R - 0.14);
  float crownBeam = exp(-max(abs(dCrown), 0.0) * 16.0) * step(R * 0.95, r);
  vec3 cCrown = proPalette(0.24 + 0.2 * sin(t));
  vec3 col = cCrown * crownBeam * (0.85 + 0.40 * uBeatPulse);

  if (r <= R) {
    float z = sqrt(max(R * R - r * r, 0.0001));
    vec3 n = normalize(vec3(p, z));
    float lon = atan(n.x, n.z) + t * 0.55;
    float lat = asin(clamp(n.y, -0.999, 0.999));
    vec2 cell = floor(vec2(lon / TAU * 20.0, lat / PI * 10.0));
    vec3 tileN = normalize(n + vec3((hash21(cell) - 0.5) * 0.36, (hash21(cell + 7.5) - 0.5) * 0.36, 0.0));
    col = studioShade3D(tileN, vec3(0.0, 0.0, -1.0), vec3(0.22, 0.24, 0.30), cCrown, 0.96);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DSC16_SPHERE_TWIN = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float sep = 0.42 + 0.10 * sin(t * 0.7);
  vec2 c1 = vec2(-sep, sin(t * 0.9) * 0.14);
  vec2 c2 = vec2(sep, -sin(t * 0.9) * 0.14);
  float R = 0.24 + 0.06 * uScale;

  // Electric specular arc bridging twin disco balls
  float dArc = sdSegment(p, c1, c2) + snoise2D(vec2(p.x * 8.0 - t * 3.0, p.y * 8.0)) * 0.025;
  vec3 cBridge = proPalette(0.55);
  vec3 col = renderNeonTube(abs(dArc), mix(0.006, 0.018, uThickness), cBridge) * 0.95;

  for (int i = 0; i < 2; i++) {
    vec2 cp = (i == 0) ? c1 : c2;
    vec2 lp = p - cp;
    float r = length(lp);
    if (r <= R) {
      float z = sqrt(max(R * R - r * r, 0.0001));
      vec3 n = normalize(vec3(lp, z));
      float lon = atan(n.x, n.z) + t * (i == 0 ? 0.75 : -0.75);
      float lat = asin(clamp(n.y, -0.999, 0.999));
      vec2 cell = floor(vec2(lon / TAU * 16.0, lat / PI * 8.0));
      vec3 tileN = normalize(n + vec3((hash21(cell) - 0.5) * 0.34, (hash21(cell + 2.3) - 0.5) * 0.34, 0.0));
      vec3 cBall = proPalette(i == 0 ? 0.22 : 0.76);
      col = studioShade3D(tileN, vec3(0.0, 0.0, -1.0), mix(vec3(0.18, 0.22, 0.28), cBall, 0.32), cBall, 0.96);
    }
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DSC16_SPHERE_CAGE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float r = length(p);
  float a = atan(p.y, p.x);
  float R = 0.34 + 0.08 * uScale;

  // Geodesic wireframe neon cage outside disco core
  float cageR = R * 1.48;
  float dHex = abs(sdHexagon(p * rot2D(t * 0.25), cageR));
  float dHex2 = abs(sdHexagon(p * rot2D(-t * 0.20 + 0.52), cageR * 0.88));
  float struts = exp(-abs(fract(a / TAU * 6.0 + t * 0.04) - 0.5) * 42.0) * smoothstep(R * 0.9, R * 1.0, r) * step(r, cageR);
  vec3 cCage = proPalette(0.68);
  vec3 col = renderNeonTube(min(dHex, dHex2), mix(0.006, 0.015, uThickness), cCage) + cCage * struts * 0.75;

  if (r <= R) {
    float z = sqrt(max(R * R - r * r, 0.0001));
    vec3 n = normalize(vec3(p, z));
    float lon = atan(n.x, n.z) + t * 0.65;
    float lat = asin(clamp(n.y, -0.999, 0.999));
    vec2 cell = floor(vec2(lon / TAU * 18.0, lat / PI * 9.0));
    vec3 tileN = normalize(n + vec3((hash21(cell) - 0.5) * 0.32, (hash21(cell + 4.9) - 0.5) * 0.32, 0.0));
    col = mix(col, studioShade3D(tileN, vec3(0.0, 0.0, -1.0), vec3(0.22, 0.25, 0.33), cCage, 0.96), 0.95);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DSC16_SPHERE_SUPERNOVA = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float r = length(p);
  float a = atan(p.y, p.x);
  float R = 0.30 + 0.07 * uScale;

  // Radial supernova light spears triggered per beat
  float raySeed = floor(a / TAU * 28.0);
  float rayPhase = fract(t * 0.75 + hash11(raySeed));
  float rayEnv = sin(rayPhase * PI);
  float dSpear = abs(fract(a / TAU * 28.0) - 0.5) * max(r, 0.25);
  float spear = exp(-dSpear * 26.0) * rayEnv * smoothstep(R * 0.95, R * 1.15, r);
  vec3 col = proPalette(hash11(raySeed + 2.0)) * spear * (1.1 + 0.45 * uBeatPulse);

  if (r <= R) {
    float z = sqrt(max(R * R - r * r, 0.0001));
    vec3 n = normalize(vec3(p, z));
    float lon = atan(n.x, n.z) + t * 0.85;
    float lat = asin(clamp(n.y, -0.999, 0.999));
    vec2 cell = floor(vec2(lon / TAU * 16.0, lat / PI * 8.0));
    vec3 tileN = normalize(n + vec3((hash21(cell) - 0.5) * 0.36, (hash21(cell + 9.1) - 0.5) * 0.36, 0.0));
    col = studioShade3D(tileN, vec3(0.0, 0.0, -1.0), vec3(0.26, 0.28, 0.35), proPalette(0.18), 0.96);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK DSP16 (584..599): DISPLACED — MUROS 3D NEGRO MATE ARQUITECTÓNICOS
// ============================================================================

const SHADER_DSP16_BIG_SQUARES_WAVE = `${COMMON_GLSL_HEADER}
vec3 dsp16_evalSqWall(vec2 uv, float t) {
  float g = 3.5 + floor(uScale * 4.5);
  vec2 q = uv * g;
  vec2 id = floor(q);
  vec2 f = fract(q) - 0.5;
  float h = sin(id.x * 0.55 - t * 1.35) * cos(id.y * 0.55 + t * 0.95);
  vec2 sh = f - vec2(0.0, h * 0.14);
  float d = sdRoundedBox(sh, vec2(0.41), 0.04);
  return vec3(d, h, id.x + id.y * 1.3);
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 res = dsp16_evalSqWall(p, t);
  float eps = 0.008;
  float dx = dsp16_evalSqWall(p + vec2(eps, 0.0), t).x - res.x;
  float dy = dsp16_evalSqWall(p + vec2(0.0, eps), t).x - res.x;

  vec3 obsidian = vec3(0.045, 0.048, 0.058) * (0.85 + 0.35 * res.y);
  vec3 rimAcc = proPalette(fract(res.z * 0.09 + res.y * 0.18));
  vec3 col = shadeBevelShape(res.x, vec2(dx, dy) / eps, 0.11, obsidian, rimAcc * 0.65, 0.72);
  // Crisp neon under-lighting in recessed seams
  float seam = exp(-max(res.x, 0.0) * 28.0) * (0.28 + 0.32 * max(res.y, 0.0) + 0.18 * uBeatPulse);
  col += rimAcc * seam * 0.55;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DSP16_BIG_SQUARES_RIPPLE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float g = 4.0 + floor(uScale * 5.0);
  vec2 q = p * g;
  vec2 id = floor(q);
  vec2 f = fract(q) - 0.5;
  float rad = length(id);
  float lift = sin(rad * 0.85 - t * 2.1 + uBeatPulse * 0.6);
  float boxW = 0.40 + 0.04 * lift;
  vec2 sp = f - vec2(0.0, lift * 0.11);
  float d = sdRoundedBox(sp, vec2(boxW), 0.035);
  vec2 grad = vec2(
    sdRoundedBox(sp + vec2(0.006, 0.0), vec2(boxW), 0.035) - d,
    sdRoundedBox(sp + vec2(0.0, 0.006), vec2(boxW), 0.035) - d
  ) / 0.006;

  vec3 baseObs = vec3(0.04, 0.045, 0.055) + vec3(0.03) * max(lift, 0.0);
  vec3 acc = proPalette(fract(rad * 0.06 - t * 0.05));
  vec3 col = shadeBevelShape(d, grad, 0.10, baseObs, acc * 0.72, 0.80);
  col += acc * exp(-max(abs(d), 0.0) * 32.0) * (0.18 + 0.35 * max(lift, 0.0));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DSP16_BIG_SQUARES_SCAN = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float g = 4.5 + floor(uScale * 4.5);
  vec2 q = p * g;
  vec2 id = floor(q);
  vec2 f = fract(q) - 0.5;

  float scanWave = exp(-pow(max(abs(sin((id.x + id.y) * 0.22 - t * 0.95)), 0.0001), 0.6) * 4.5);
  float d = sdRoundedBox(f, vec2(0.39 + 0.04 * scanWave), 0.03);
  vec2 grad = vec2(
    sdRoundedBox(f + vec2(0.006, 0.0), vec2(0.39 + 0.04 * scanWave), 0.03) - d,
    sdRoundedBox(f + vec2(0.0, 0.006), vec2(0.39 + 0.04 * scanWave), 0.03) - d
  ) / 0.006;

  vec3 cScan = proPalette(0.22 + scanWave * 0.42);
  vec3 col = shadeBevelShape(d, grad, 0.09, vec3(0.045, 0.048, 0.056), cScan * 0.78, 0.84);
  col += cScan * flatStroke(d, 0.015) * (0.15 + 0.85 * scanWave);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DSP16_BRICKS_STAGGER = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  vec2 scaleV = vec2(2.6 + floor(uScale * 3.0), 5.2 + floor(uScale * 6.0));
  vec2 q = p * scaleV;
  float row = floor(q.y);
  q.x += mod(abs(row), 2.0) * 0.5;
  vec2 id = floor(q);
  vec2 f = fract(q) - 0.5;

  float depth = 0.5 + 0.5 * sin(hash21(id) * TAU + t * 1.45);
  vec2 sp = f - vec2(0.0, (depth - 0.5) * 0.14);
  float d = sdRoundedBox(sp, vec2(0.44, 0.39), 0.03);
  vec2 grad = vec2(
    sdRoundedBox(sp + vec2(0.006, 0.0), vec2(0.44, 0.39), 0.03) - d,
    sdRoundedBox(sp + vec2(0.0, 0.006), vec2(0.44, 0.39), 0.03) - d
  ) / 0.006;

  vec3 acc = proPalette(0.18 + depth * 0.35);
  vec3 col = shadeBevelShape(d, grad, 0.10, vec3(0.05, 0.055, 0.065) * (0.75 + 0.5 * depth), acc * 0.65, 0.75);
  col += acc * exp(-max(d, 0.0) * 34.0) * 0.35 * depth;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DSP16_BRICKS_CASCADE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec2 q = vec2(p.x * (3.0 + floor(uScale * 3.0)), p.y * (6.0 + floor(uScale * 5.0)));
  float row = floor(q.y);
  q.x += mod(abs(row), 2.0) * 0.5;
  vec2 id = floor(q);
  vec2 f = fract(q) - 0.5;

  float cascade = 0.5 + 0.5 * sin(id.y * 0.65 + t * 2.1 + sin(id.x * 0.7) * 1.2);
  float tilt = (cascade - 0.5) * 0.35;
  vec2 qp = f * rot2D(tilt);
  float d = sdRoundedBox(qp, vec2(0.42, 0.37), 0.035);
  vec2 grad = vec2(
    sdRoundedBox((f + vec2(0.006, 0.0)) * rot2D(tilt), vec2(0.42, 0.37), 0.035) - d,
    sdRoundedBox((f + vec2(0.0, 0.006)) * rot2D(tilt), vec2(0.42, 0.37), 0.035) - d
  ) / 0.006;

  vec3 acc = proPalette(fract(cascade * 0.45 + id.x * 0.05));
  vec3 col = shadeBevelShape(d, grad, 0.10, vec3(0.045, 0.05, 0.06), acc * 0.70, 0.80);
  col += acc * flatStroke(d, 0.012) * 0.38 * cascade;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DSP16_CHAOS_SHARDS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.38;
  float sc = 3.0 + uScale * 4.0;
  vec2 n = floor(p * sc);
  vec2 f = fract(p * sc);

  float d1 = 8.0, d2 = 8.0;
  vec2 bestId = vec2(0.0);
  vec2 mr = vec2(0.0);
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = vec2(float(i), float(j));
      vec2 cid = n + g;
      vec2 o = hash22(cid);
      o = 0.5 + 0.38 * sin(t * 0.9 + TAU * o);
      vec2 r = g + o - f;
      float d = dot(r, r);
      if (d < d1) {
        d2 = d1;
        d1 = d;
        mr = r;
        bestId = cid;
      } else if (d < d2) {
        d2 = d;
      }
    }
  }

  float edgeDist = sqrt(max(d2, 0.0001)) - sqrt(max(d1, 0.0001));
  float height = hash21(bestId);
  vec3 tileN = normalize(vec3(mr * (0.9 + 0.8 * height), 0.72));
  vec3 acc = proPalette(fract(height * 0.55 + t * 0.04));
  vec3 slab = studioShade3D(tileN, vec3(0.0, 0.0, -1.0), vec3(0.055, 0.06, 0.075), acc * 0.72, smoothstep(0.0, 0.14, edgeDist));
  float seam = exp(-edgeDist * 24.0) * (0.45 + 0.35 * sin(t * 1.6 + height * TAU));
  vec3 col = slab + acc * seam * 0.55;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DSP16_CHAOS_FACETS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float sc = 3.5 + uScale * 4.5;
  vec2 q = p * sc;
  vec2 cid = floor(q);
  vec2 f = fract(q) - 0.5;
  bool triSide = (f.x + f.y) > 0.0;
  float fid = hash21(cid + (triSide ? vec2(0.5, 0.0) : vec2(0.0, 0.5)));

  float wave = sin(fid * TAU + t * 1.35 + (cid.x - cid.y) * 0.45);
  vec3 n = normalize(vec3((triSide ? 0.55 : -0.55) * (0.6 + 0.4 * wave), (triSide ? 0.45 : -0.45), 0.85));
  float crease = min(min(abs(f.x + f.y), abs(0.5 - abs(f.x))), abs(0.5 - abs(f.y)));
  vec3 acc = proPalette(fract(fid * 0.4 + wave * 0.15));
  vec3 col = studioShade3D(n, vec3(0.0, 0.0, -1.0), vec3(0.05, 0.055, 0.07), acc * 0.78, smoothstep(0.0, 0.08, crease));
  col += acc * exp(-crease * 36.0) * (0.22 + 0.32 * max(wave, 0.0));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DSP16_CHAOS_PILLARS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.45;
  vec3 ro = vec3(0.0, 2.8, -4.2);
  vec3 rd = normalize(vec3(p, 1.55));
  rd = rot3X(rd, 0.48);

  float dist = 0.0;
  bool hit = false;
  vec3 hitP = vec3(0.0);
  float cellPer = 0.62 - 0.14 * uScale;

  for (int i = 0; i < 60; i++) {
    vec3 pos = ro + rd * dist;
    vec2 wp = pos.xz + vec2(0.0, t * 1.4);
    vec2 cid = floor(wp / cellPer);
    vec2 local = mod(wp, cellPer) - 0.5 * cellPer;
    float colH = 0.55 + 0.45 * sin(cid.x * 0.75 + t * 1.1) * cos(cid.y * 0.65 - t * 0.85) + 0.15 * uBeatPulse;
    float dBox = sdRoundBox3D(vec3(local.x, pos.y - colH, local.y), vec3(cellPer * 0.36, 1.2, cellPer * 0.36), 0.03);
    if (dBox < 0.005) { hit = true; hitP = pos; break; }
    dist += clamp(dBox * 0.42, 0.02, 0.085);
    if (dist > 12.0) break;
  }

  vec3 col = vec3(0.0);
  if (hit) {
    vec2 cid = floor((hitP.xz + vec2(0.0, t * 1.4)) / cellPer);
    vec2 local = mod(hitP.xz + vec2(0.0, t * 1.4), cellPer) - 0.5 * cellPer;
    float bevelEdge = max(abs(local.x), abs(local.y)) / (cellPer * 0.36);
    vec3 n = normalize(vec3(local.x * 2.0, 1.4, local.y * 2.0));
    vec3 acc = proPalette(fract(cid.x * 0.12 + cid.y * 0.17 + t * 0.04));
    float fog = exp(-dist * 0.14);
    col = studioShade3D(n, rd, vec3(0.03, 0.035, 0.045), acc * 0.72, fog);
    col += acc * smoothstep(0.84, 0.99, bevelEdge) * exp(-dist * 0.16) * 0.55;
  }

  vec3 color = proStageFinish(col, vUv);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DSP16_CROSSES_RELIEF = `${COMMON_GLSL_HEADER}
float dsp16_sdCross(vec2 p, float arm, float thick) {
  float d1 = sdRoundedBox(p, vec2(arm, thick), 0.02);
  float d2 = sdRoundedBox(p, vec2(thick, arm), 0.02);
  return min(d1, d2);
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  float g = 3.2 + floor(uScale * 4.0);
  vec2 q = p * g;
  vec2 id = floor(q);
  vec2 f = fract(q) - 0.5;

  float pulse = 0.5 + 0.5 * sin(id.x * 0.6 + id.y * 0.5 - t * 1.5);
  float arm = 0.36 + 0.05 * pulse;
  float thick = 0.13 + 0.04 * uThickness;
  float d = dsp16_sdCross(f, arm, thick);
  vec2 grad = vec2(
    dsp16_sdCross(f + vec2(0.006, 0.0), arm, thick) - d,
    dsp16_sdCross(f + vec2(0.0, 0.006), arm, thick) - d
  ) / 0.006;

  vec3 acc = proPalette(fract((id.x + id.y) * 0.09 + pulse * 0.25));
  vec3 col = shadeBevelShape(d, grad, 0.08, vec3(0.045, 0.05, 0.06), acc * 0.68, 0.78);
  col += acc * exp(-max(d, 0.0) * 32.0) * (0.25 + 0.40 * pulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DSP16_CROSSES_ROTATE = `${COMMON_GLSL_HEADER}
float dsp16_sdCrossRot(vec2 p, float ang, float arm, float thick) {
  vec2 rp = p * rot2D(ang);
  return min(sdRoundedBox(rp, vec2(arm, thick), 0.02), sdRoundedBox(rp, vec2(thick, arm), 0.02));
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float g = 3.0 + floor(uScale * 3.5);
  vec2 q = p * g;
  vec2 id = floor(q);
  vec2 f = fract(q) - 0.5;

  float ang = t * 0.55 * (mod(abs(id.x + id.y), 2.0) < 0.5 ? 1.0 : -1.0);
  float d = dsp16_sdCrossRot(f, ang, 0.38, 0.13 + 0.04 * uThickness);
  vec2 grad = vec2(
    dsp16_sdCrossRot(f + vec2(0.006, 0.0), ang, 0.38, 0.13 + 0.04 * uThickness) - d,
    dsp16_sdCrossRot(f + vec2(0.0, 0.006), ang, 0.38, 0.13 + 0.04 * uThickness) - d
  ) / 0.006;

  vec3 acc = proPalette(fract(hash21(id) * 0.5 + 0.2));
  vec3 col = shadeBevelShape(d, grad, 0.085, vec3(0.042, 0.046, 0.058), acc * 0.72, 0.80);
  col += acc * flatStroke(d, 0.014) * 0.38;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DSP16_HOLLOW_BOX_GRID = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  float g = 3.2 + floor(uScale * 4.0);
  vec2 q = p * g;
  vec2 id = floor(q);
  vec2 f = fract(q) - 0.5;

  float phase = sin(id.x * 0.65 + id.y * 0.45 - t * 1.45);
  float outerS = 0.42;
  float innerS = 0.21 + 0.06 * phase;
  float dOuter = sdRoundedBox(f, vec2(outerS), 0.025);
  float dInner = sdRoundedBox(f, vec2(innerS), 0.02);
  float dFrame = max(dOuter, -dInner);
  vec2 grad = vec2(
    max(sdRoundedBox(f + vec2(0.006, 0.0), vec2(outerS), 0.025), -sdRoundedBox(f + vec2(0.006, 0.0), vec2(innerS), 0.02)) - dFrame,
    max(sdRoundedBox(f + vec2(0.0, 0.006), vec2(outerS), 0.025), -sdRoundedBox(f + vec2(0.0, 0.006), vec2(innerS), 0.02)) - dFrame
  ) / 0.006;

  vec3 acc = proPalette(fract((id.x - id.y) * 0.08 + phase * 0.2));
  vec3 col = shadeBevelShape(dFrame, grad, 0.075, vec3(0.045, 0.05, 0.06), acc * 0.72, 0.78);
  col += acc * exp(-max(abs(dInner), 0.0) * 32.0) * (0.28 + 0.35 * max(phase, 0.0));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DSP16_HOLLOW_BOX_TUNNEL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.38;
  vec3 col = vec3(0.02, 0.022, 0.028);

  const int LAYERS = 7;
  for (int i = 0; i < LAYERS; i++) {
    float fi = float(i);
    float z = fract(fi / float(LAYERS) + t * 0.22);
    float rad = 0.08 * exp(z * 2.85) * (0.85 + 0.3 * uScale);
    vec2 qp = (p - vec2(sin(t * 0.4 + fi * 0.3), cos(t * 0.35 + fi * 0.3)) * 0.06 * (1.0 - z)) * rot2D(sin(t * 0.3 + z * 2.0) * 0.14);
    float dOuter = sdRoundedBox(qp, vec2(rad), rad * 0.08);
    float dInner = sdRoundedBox(qp, vec2(rad * 0.68), rad * 0.06);
    float dFrame = max(dOuter, -dInner);
    vec2 grad = vec2(dFdx(dFrame), dFdy(dFrame));
    vec3 acc = proPalette(fract(z * 0.6 + fi * 0.08));
    float env = smoothstep(0.04, 0.22, z) * (1.0 - smoothstep(0.85, 1.0, z));
    vec3 frameLit = shadeBevelShape(dFrame, grad, max(rad * 0.12, 0.015), vec3(0.05, 0.055, 0.07), acc * 0.75, 0.82);
    col = mix(col, frameLit, flatFill(dFrame) * env);
    col += acc * flatStroke(dInner, 0.005) * env * 0.45;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DSP16_HOLLOW_BOX_SHIFT = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  float g = 3.0 + floor(uScale * 4.0);
  vec2 q = p * g;
  vec2 id = floor(q);
  vec2 f = fract(q) - 0.5;

  vec2 shift = vec2(sin(t * 1.1 + id.y * 0.8), cos(t * 0.9 + id.x * 0.8)) * 0.11;
  float dOuter = sdRoundedBox(f, vec2(0.42), 0.025);
  float dInner = sdRoundedBox(f - shift, vec2(0.20), 0.02);
  float dFrame = max(dOuter, -dInner);
  vec2 grad = vec2(
    max(sdRoundedBox(f + vec2(0.006, 0.0), vec2(0.42), 0.025), -sdRoundedBox(f + vec2(0.006, 0.0) - shift, vec2(0.20), 0.02)) - dFrame,
    max(sdRoundedBox(f + vec2(0.0, 0.006), vec2(0.42), 0.025), -sdRoundedBox(f + vec2(0.0, 0.006) - shift, vec2(0.20), 0.02)) - dFrame
  ) / 0.006;

  vec3 acc = proPalette(fract(hash21(id) * 0.45 + 0.15));
  vec3 col = shadeBevelShape(dFrame, grad, 0.08, vec3(0.045, 0.05, 0.062), acc * 0.72, 0.82);
  col += acc * flatStroke(dInner, 0.012) * 0.45;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DSP16_HOLLOW_CIRCLE_WALL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float g = 3.2 + floor(uScale * 4.2);
  vec2 q = p * g;
  vec2 id = floor(q);
  vec2 f = fract(q) - 0.5;

  float wH = 0.5 + 0.5 * sin(id.x * 0.55 - t * 1.45 + cos(id.y * 0.65));
  float dOuter = length(f) - 0.43;
  float dInner = length(f) - (0.17 + 0.08 * wH);
  float dRing = max(dOuter, -dInner);
  vec2 grad = normalize(f + vec2(0.0001)) * ((abs(dOuter) < abs(dInner)) ? 1.0 : -1.0);

  vec3 acc = proPalette(fract(wH * 0.45 + (id.x + id.y) * 0.05));
  vec3 col = shadeBevelShape(dRing, grad, 0.075, vec3(0.042, 0.048, 0.058), acc * 0.70, 0.84);
  col += acc * exp(-max(abs(dInner), 0.0) * 34.0) * (0.25 + 0.35 * wH);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DSP16_HOLLOW_CIRCLE_PULSE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  vec3 col = vec3(0.02, 0.022, 0.028);

  const int RINGS = 7;
  for (int i = 0; i < RINGS; i++) {
    float fi = float(i);
    float ringR = 0.14 + fi * (0.11 + 0.04 * uScale);
    float thick = 0.036 + 0.018 * sin(t * 1.8 - fi * 0.85) + 0.012 * uBeatPulse;
    float dRing = abs(r - ringR) - thick;
    vec2 grad = normalize(p + vec2(0.0001)) * sign(r - ringR);
    vec3 acc = proPalette(fract(fi * 0.14 + t * 0.05));
    vec3 ringLit = shadeBevelShape(dRing, grad, thick * 0.9, vec3(0.048, 0.052, 0.065), acc * 0.78, 0.86);
    col = mix(col, ringLit, flatFill(dRing));
    col += acc * exp(-max(abs(dRing), 0.0) * 36.0) * (0.20 + 0.35 * (0.5 + 0.5 * sin(t * 1.8 - fi * 0.85)));
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DSP16_HONEYCOMB_OBSIDIAN = `${COMMON_GLSL_HEADER}
float dsp16_hexWall(vec2 uv, out vec2 hid) {
  vec2 r = vec2(1.0, 1.7320508);
  vec2 h = r * 0.5;
  vec2 a = mod(uv, r) - h;
  vec2 b = mod(uv - h, r) - h;
  vec2 gv = (dot(a, a) < dot(b, b)) ? a : b;
  hid = uv - gv;
  return sdHexagon(gv, 0.44);
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float sc = 3.6 + floor(uScale * 4.5);
  vec2 hid;
  float d = dsp16_hexWall(p * sc, hid);
  float wave = 0.5 + 0.5 * sin(length(hid) * 0.65 - t * 1.55);
  vec2 hidX, hidY;
  float eps = 0.008;
  vec2 grad = vec2(
    dsp16_hexWall((p + vec2(eps, 0.0)) * sc, hidX) - d,
    dsp16_hexWall((p + vec2(0.0, eps)) * sc, hidY) - d
  ) / eps;

  vec3 acc = proPalette(fract(wave * 0.45 + hash21(hid) * 0.15));
  vec3 col = shadeBevelShape(d, grad, 0.095, vec3(0.042, 0.046, 0.056) * (0.7 + 0.6 * wave), acc * 0.72, 0.84);
  col += acc * exp(-max(d, 0.0) * 32.0) * (0.22 + 0.36 * wave);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

export const EXTRA_SHADERS_DSC_DSP = [
  SHADER_DSC16_DISCO_FLAME,
  SHADER_DSC16_DISCO_HEX,
  SHADER_DSC16_DISCO_PRISM,
  SHADER_DSC16_TECH_EQ_RING,
  SHADER_DSC16_TECH_EQ_DUAL,
  SHADER_DSC16_TECH_EQ_WALL,
  SHADER_DSC16_SPHERE_BEAMS,
  SHADER_DSC16_SPHERE_LASER_GRID,
  SHADER_DSC16_SPHERE_RIBS,
  SHADER_DSC16_SPHERE_MERIDIAN,
  SHADER_DSC16_SPHERE_HALO,
  SHADER_DSC16_SPHERE_VORTEX,
  SHADER_DSC16_SPHERE_CROWN,
  SHADER_DSC16_SPHERE_TWIN,
  SHADER_DSC16_SPHERE_CAGE,
  SHADER_DSC16_SPHERE_SUPERNOVA,
  SHADER_DSP16_BIG_SQUARES_WAVE,
  SHADER_DSP16_BIG_SQUARES_RIPPLE,
  SHADER_DSP16_BIG_SQUARES_SCAN,
  SHADER_DSP16_BRICKS_STAGGER,
  SHADER_DSP16_BRICKS_CASCADE,
  SHADER_DSP16_CHAOS_SHARDS,
  SHADER_DSP16_CHAOS_FACETS,
  SHADER_DSP16_CHAOS_PILLARS,
  SHADER_DSP16_CROSSES_RELIEF,
  SHADER_DSP16_CROSSES_ROTATE,
  SHADER_DSP16_HOLLOW_BOX_GRID,
  SHADER_DSP16_HOLLOW_BOX_TUNNEL,
  SHADER_DSP16_HOLLOW_BOX_SHIFT,
  SHADER_DSP16_HOLLOW_CIRCLE_WALL,
  SHADER_DSP16_HOLLOW_CIRCLE_PULSE,
  SHADER_DSP16_HONEYCOMB_OBSIDIAN
];
