/**
 * AETHER-VJ: Extra Shaders Pack 8 — Mega-Banks SCU16 & STR16 (Indices 344..375)
 *   - BANK SCU16 (344..359) [SCU16]: Tubos Esculturales 3D, Hélices, Cables y Espirales Orgánicas (16)
 *   - BANK STR16 (360..375) [STR16]: Estrellas, Vectores Minimalistas de Club y Túneles Hipnóticos (16)
 */

import { COMMON_GLSL_HEADER } from './common.glsl.js';

// ============================================================================
// BANK SCU16 (344..359): TUBOS ESCULTURALES 3D, HÉLICES, CABLES Y ESPIRALES
// ============================================================================

const SHADER_SCU16_GYROSCOPE_CAGE_ORB = `${COMMON_GLSL_HEADER}
float scu344_map(vec3 p, float t, out float isCore) {
  float rCore = 0.28 + 0.04 * uBeatPulse;
  float dCore = length(p) - rCore;

  float dCage = 10.0;
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    vec3 q = rot3Y(p, t * (0.65 + fi * 0.25) + fi * 1.04);
    q = rot3X(q, t * (0.48 + fi * 0.18) - fi * 0.72);
    float rad = 0.56 + fi * 0.18;
    float thick = mix(0.03, 0.065, uThickness);
    float torus = length(vec2(length(q.xy) - rad, q.z)) - thick;
    dCage = min(dCage, torus);
  }

  isCore = step(dCore, dCage);
  return min(dCore, dCage);
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.45;
  vec3 ro = vec3(0.0, 0.0, -3.2 / max(0.75 + uScale * 0.35, 0.2));
  vec3 rd = normalize(vec3(p, 1.65));

  float dist = 0.0;
  bool hit = false;
  float isCore = 0.0;
  for (int i = 0; i < 60; i++) {
    float d = scu344_map(ro + rd * dist, t, isCore);
    if (d < 0.0035) { hit = true; break; }
    dist += d * 0.72;
    if (dist > 7.5) break;
  }

  vec3 col = proPalette(0.22) * 0.04 * exp(-dot(p, p) * 1.6);
  if (hit) {
    vec3 pos = ro + rd * dist;
    vec2 e = vec2(0.004, 0.0);
    float ic0;
    vec3 n = normalize(vec3(
      scu344_map(pos + e.xyy, t, ic0) - scu344_map(pos - e.xyy, t, ic0),
      scu344_map(pos + e.yxy, t, ic0) - scu344_map(pos - e.yxy, t, ic0),
      scu344_map(pos + e.yyx, t, ic0) - scu344_map(pos - e.yyx, t, ic0)
    ));
    vec3 metal = studioShade3D(n, rd, vec3(0.55, 0.62, 0.74), proPalette(0.45), 0.92);
    vec3 orb = studioShade3D(n, rd, proPalette(0.82), vec3(1.0), 1.0) * (1.2 + 0.4 * uBeatPulse);
    col = mix(metal, orb, isCore);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SCU16_CORKSCREW_RINGS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 col = vec3(0.0);
  float w = mix(0.004, 0.012, uThickness);
  const int RINGS = 14;

  for (int i = 0; i < RINGS; i++) {
    float fi = float(i);
    float z = fract(fi / float(RINGS) + t * 0.16);
    float rad = mix(0.08, 0.72, z * z) * (0.78 + uScale * 0.42);
    float ang = fi * 0.55 - t * 1.8;
    vec2 offset = vec2(cos(ang), sin(ang)) * (0.28 * (1.0 - z * 0.65));
    float dRing = abs(length(p - offset) - rad);
    float fade = smoothstep(0.04, 0.25, z) * smoothstep(1.0, 0.82, z);
    vec3 cRing = (mod(fi, 2.0) < 0.5) ? proPalette(0.24) : proPalette(0.76);
    col += renderNeonTube(dRing, w * (0.4 + 0.8 * z), cRing) * fade * 0.78;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SCU16_BRAIDED_CABLES_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.50;
  vec3 col = vec3(0.0);
  float strands = 4.0 + floor(uComplexity * 3.0);
  float freq = 2.6 + uScale * 2.2;
  float thick = mix(0.025, 0.068, uThickness);

  for (int i = 0; i < 7; i++) {
    float fi = float(i);
    if (fi >= strands) break;
    float phase = fi * TAU / strands + t * 1.4;
    float yCurve = 0.42 * sin(p.x * freq + phase);
    float zDepth = cos(p.x * freq + phase);
    float dy = p.y - yCurve;
    float dTube = abs(dy) - thick * (0.78 + 0.25 * zDepth);
    float gradY = dy / max(thick, 0.01);
    float mask = flatFill(dTube);

    if (mask > 0.001) {
      vec3 base = proPalette(0.14 + fi * 0.16);
      float shine = pow(max(1.0 - abs(gradY), 0.0001), 2.2);
      float spec = pow(max(1.0 - abs(gradY - 0.35) * 1.5, 0.0001), 6.0);
      vec3 lit = (base * (0.45 + 0.65 * shine) + vec3(spec * 0.85)) * (0.65 + 0.35 * zDepth);
      col = mix(col, lit, mask * step(-0.2, zDepth + 0.3));
    }
    col += proPalette(0.14 + fi * 0.16) * exp(-max(dTube, 0.0) * 18.0) * 0.35;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SCU16_WARPED_STAR_CURTAIN = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float warp = 0.35 * sin(p.x * 2.4 + t * 1.2) * cos(p.y * 2.1 - t * 0.9) * (0.5 + uChaos);
  vec2 q = p + vec2(warp, 0.22 * cos(p.x * 2.8 - t));
  float dens = 8.0 + floor(uScale * 10.0);
  vec2 grid = q * dens * 0.5;
  vec2 f = abs(fract(grid) - 0.5);

  float dWire = min(f.x, f.y);
  float dDot = length(f);
  float w = mix(0.025, 0.075, uThickness);
  vec3 cGrid = proPalette(0.28 + length(q) * 0.35);

  vec3 col = cGrid * (flatStroke(dWire, w) * 0.55 + exp(-dWire * 16.0) * 0.22);
  col += proPalette(0.84) * flatFill(dDot - w * 1.8) * (0.9 + 0.35 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SCU16_ELECTRIC_LASER_GRID = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.50;
  float n1 = snoise2D(p * 2.2 + vec2(t * 0.5, -t * 0.4));
  float n2 = snoise2D(p * 3.4 - vec2(t * 0.6, t * 0.3));
  vec2 qp = p + vec2(n1, n2) * (0.12 + 0.18 * uChaos + 0.08 * uAudioFFT.z);

  float freq = 5.0 + floor(uScale * 7.0);
  vec2 f = abs(fract(qp * freq * 0.5) - 0.5);
  float dGrid = min(f.x, f.y);
  float w = mix(0.02, 0.065, uThickness);

  vec3 cLaser = proPalette(0.18 + n1 * 0.35 + length(p) * 0.25);
  vec3 col = renderNeonTube(dGrid, w, cLaser) * (0.9 + 0.35 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SCU16_TOPO_CONTOUR_WAVES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float elevation = fbm2D(p * (1.8 + uScale * 1.5) + vec2(t * 0.28, -t * 0.22))
                  + 0.35 * sin(p.x * 2.4 + p.y * 1.8 - t);
  float bands = 8.0 + floor(uComplexity * 10.0);
  float v = elevation * bands;
  float dLine = abs(fract(v) - 0.5);
  float w = mix(0.03, 0.095, uThickness);

  float lineMask = flatStroke(dLine, w);
  float glow = exp(-dLine * 14.0) * 0.42;
  vec3 cTopo = proPalette(0.12 + floor(v) * 0.09);
  vec3 col = cTopo * (lineMask + glow) * (0.9 + 0.3 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SCU16_COILED_RIBBON_TUNNEL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float r = max(length(p), 0.04);
  float a = atan(p.y, p.x);

  float coil = a * 2.0 + 0.85 / r - t * 2.2;
  float ribDist = abs(fract(coil / TAU) - 0.5);
  float waveW = mix(0.08, 0.22, uThickness);
  float mask = smoothstep(waveW, waveW * 0.45, ribDist);

  float shade = 0.55 + 0.45 * cos(coil * 2.0);
  float depthFade = smoothstep(0.05, 0.3, r);
  vec3 cRib = proPalette(0.18 + fract(coil / TAU) * 0.45 + 0.2 / r);
  vec3 col = cRib * mask * shade * depthFade * (0.92 + 0.35 * uBeatPulse);
  col += cRib * exp(-max(ribDist - waveW * 0.5, 0.0) * 14.0) * depthFade * 0.38;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SCU16_SPRING_TORUS_WIRE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.45;
  float R = 0.42 + uScale * 0.16;
  float coils = 28.0 + floor(uComplexity * 24.0);
  float w = mix(0.003, 0.01, uThickness);
  vec3 col = vec3(0.0);

  float a = atan(p.y, p.x);
  float r = length(p);
  float springR = R + 0.14 * sin((a + t * 0.5) * coils);
  float dCoil = abs(r - springR);
  float dRingOuter = abs(r - (R + 0.16));
  float dRingInner = abs(r - (R - 0.16));

  col += renderNeonTube(dCoil, w, proPalette(0.28 + a / TAU));
  col += renderNeonTube(min(dRingOuter, dRingInner), w * 0.65, proPalette(0.75)) * 0.65;

  // Cross-coil phase harmonic wire
  float springR2 = R + 0.14 * cos((a - t * 0.45) * coils);
  col += renderNeonTube(abs(r - springR2), w * 0.85, proPalette(0.62)) * 0.72;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SCU16_HELIX_DOT_RIBBON = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.5;
  vec3 col = vec3(0.0);
  float dotSize = mix(0.014, 0.032, uThickness);
  float span = 0.72 + uScale * 0.25;

  for (int i = 0; i < 24; i++) {
    float fi = float(i);
    float x = mix(-span, span, fi / 23.0);
    float phase = fi * 0.42 - t * 2.6;
    for (int row = 0; row < 2; row++) {
      float sgn = (row == 0) ? 1.0 : -1.0;
      float y = sgn * 0.28 * sin(phase);
      float z = 0.55 + 0.45 * cos(phase) * sgn;
      vec2 bp = p - vec2(x, y);
      float dDot = sdCircle(bp, dotSize * (0.65 + 0.5 * z));
      vec3 cDot = (row == 0) ? proPalette(0.42 + fi * 0.02) : proPalette(0.84 + fi * 0.02);
      col += cDot * (flatFill(dDot) + exp(-max(dDot, 0.0) * 28.0) * 0.45) * z * (0.9 + 0.3 * uBeatPulse);
    }
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SCU16_BOKEH_DISCO_TUNNEL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = max(length(p), 0.04);
  float a = atan(p.y, p.x);

  float zLog = log(r) * 1.8 - t * 1.4;
  float slices = 10.0 + floor(uComplexity * 6.0);
  vec2 g = vec2(zLog * 2.2, (a + PI) / TAU * slices);
  vec2 cid = floor(g);
  vec2 f = fract(g) - 0.5;

  float dBokeh = sdCircle(f, mix(0.24, 0.42, uThickness));
  float softDisc = smoothstep(0.08, -0.14, dBokeh);
  float coreDot = flatFill(dBokeh + 0.16);
  float fade = smoothstep(0.05, 0.28, r);
  vec3 cDot = mix(proPalette(0.12 + hash21(cid) * 0.35), vec3(1.0, 0.85, 0.6), 0.25);

  vec3 col = cDot * (softDisc * 0.72 + coreDot * 0.65) * fade * (0.9 + 0.35 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SCU16_NAUTILUS_SPHERES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 col = vec3(0.0);

  for (int i = 0; i < 24; i++) {
    float fi = float(i);
    float u = fi / 23.0;
    float ang = fi * 0.58 - t * 1.25;
    float rad = 0.05 + pow(max(u, 0.0001), 1.35) * (0.68 + uScale * 0.28);
    vec2 sp = vec2(cos(ang), sin(ang)) * rad;
    float sRad = mix(0.018, 0.085, u) * (0.75 + uThickness * 0.5) * (1.0 + 0.12 * uBeatPulse);
    float dS = sdCircle(p - sp, sRad);
    vec2 gS = normalize((p - sp) + 0.0001);
    vec3 lit = shadeBevelShape(dS, gS, sRad * 0.65, proPalette(0.12 + u * 0.78), vec3(1.0), 1.0);
    col = mix(col, lit, flatFill(dS));
    col += proPalette(0.12 + u * 0.78) * exp(-max(dS, 0.0) * 28.0) * 0.25;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SCU16_CHROME_GEAR_VORTEX = `${COMMON_GLSL_HEADER}
float scu355_map(vec3 p, float t, out float depthTint) {
  vec3 q = p;
  q.z = mod(q.z + t * 1.8, 1.6) - 0.8;
  float sliceId = floor((p.z + t * 1.8) / 1.6);
  q.xy = q.xy * rot2D(sliceId * 0.42 + t * 0.4);
  depthTint = fract(sliceId * 0.17);

  float a = atan(q.y, q.x);
  float rad = 0.72 + 0.14 * sin(a * 8.0 + t * 2.0) + 0.08 * uScale;
  float dRing = length(vec2(length(q.xy) - rad, q.z)) - mix(0.08, 0.16, uThickness);
  return dRing;
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 ro = vec3(0.0, 0.0, -2.5);
  vec3 rd = normalize(vec3(p, 1.45));

  float dist = 0.0;
  bool hit = false;
  float dt0 = 0.0;
  for (int i = 0; i < 60; i++) {
    float d = scu355_map(ro + rd * dist, t, dt0);
    if (d < 0.004) { hit = true; break; }
    dist += d * 0.68;
    if (dist > 14.0) break;
  }

  vec3 col = proPalette(0.18) * 0.03;
  if (hit) {
    vec3 pos = ro + rd * dist;
    vec2 e = vec2(0.005, 0.0);
    float d0;
    vec3 n = normalize(vec3(
      scu355_map(pos + e.xyy, t, d0) - scu355_map(pos - e.xyy, t, d0),
      scu355_map(pos + e.yxy, t, d0) - scu355_map(pos - e.yxy, t, d0),
      scu355_map(pos + e.yyx, t, d0) - scu355_map(pos - e.yyx, t, d0)
    ));
    vec3 chrome = studioShade3D(n, rd, vec3(0.76, 0.80, 0.86), proPalette(0.45 + dt0), 0.92);
    col = mix(col, chrome, exp(-dist * 0.12));
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SCU16_LIQUID_CHROME_SPIRAL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  float a = atan(p.y, p.x);

  float arm = a * (2.0 + floor(uComplexity * 2.0)) + log(max(r, 0.03)) * (4.2 + uScale * 2.5) - t * 2.4;
  float ridge = sin(arm);
  float height = smoothstep(-0.2, 0.85, ridge);
  vec2 grad = normalize(vec2(cos(a) * (4.2 + uScale * 2.5) - sin(a) * 2.5, sin(a) * (4.2 + uScale * 2.5) + cos(a) * 2.5) + 0.0001) * cos(arm);
  vec3 n = normalize(vec3(grad * 0.85, 0.55));

  vec3 obsidian = vec3(0.05, 0.08, 0.14);
  vec3 cyanChrome = proPalette(0.45 + 0.2 * height);
  vec3 baseCol = mix(obsidian, cyanChrome, height);
  vec3 col = studioShade3D(n, normalize(vec3(p, 1.4)), baseCol, vec3(0.95), 0.95) * smoothstep(1.25, 0.08, r);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SCU16_SPIRAL_STAIRCASE_3D = `${COMMON_GLSL_HEADER}
float scu357_map(vec3 p, float t, out float stepH) {
  float r = length(p.xy);
  float a = atan(p.y, p.x);
  float pitch = 1.6;
  float zTurn = p.z * 1.4 + a / TAU * pitch - t * 1.5;
  float cellZ = fract(zTurn) - 0.5;
  stepH = fract(floor(zTurn) * 0.11);

  float stepRadial = abs(r - (0.58 + uScale * 0.2)) - 0.36;
  float angleSlit = abs(fract(a * 16.0 / TAU) - 0.5) - 0.38;
  return max(max(stepRadial, abs(cellZ) - 0.18), angleSlit * 0.25);
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 ro = vec3(0.0, 0.0, -2.8);
  vec3 rd = normalize(vec3(p, 1.55));

  float dist = 0.0;
  bool hit = false;
  float sh = 0.0;
  for (int i = 0; i < 64; i++) {
    float d = scu357_map(ro + rd * dist, t, sh);
    if (d < 0.004) { hit = true; break; }
    dist += d * 0.55;
    if (dist > 14.0) break;
  }

  vec3 col = proPalette(0.14) * 0.03;
  if (hit) {
    vec3 pos = ro + rd * dist;
    vec2 e = vec2(0.005, 0.0);
    float s0;
    vec3 n = normalize(vec3(
      scu357_map(pos + e.xyy, t, s0) - scu357_map(pos - e.xyy, t, s0),
      scu357_map(pos + e.yxy, t, s0) - scu357_map(pos - e.yxy, t, s0),
      scu357_map(pos + e.yyx, t, s0) - scu357_map(pos - e.yyx, t, s0)
    ));
    vec3 gold = mix(vec3(0.95, 0.72, 0.22), proPalette(0.14 + sh), 0.45);
    col = mix(col, studioShade3D(n, rd, gold, vec3(1.0, 0.9, 0.6), 0.92), exp(-dist * 0.11));
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SCU16_VERTEBRAE_RIBCAGE = `${COMMON_GLSL_HEADER}
float scu358_map(vec3 p, float t, out float ribId) {
  vec3 q = rot3Y(p, sin(t * 0.4) * 0.5);
  float repY = 0.28;
  float cy = floor(q.y / repY + 0.5);
  ribId = cy;
  vec3 rq = vec3(q.x, q.y - cy * repY, q.z);
  float ribRadius = (0.48 + 0.16 * cos(cy * 0.45 + t * 1.4)) * (0.75 + uScale * 0.35);
  float ribRing = length(vec2(length(rq.xz) - ribRadius, rq.y)) - mix(0.035, 0.068, uThickness);
  float gapCut = abs(q.z + 0.25) - 0.12;
  float rib = max(ribRing, -gapCut * 0.5);
  float spine = length(vec2(q.x, q.z - ribRadius * 0.85)) - 0.08;
  float bound = abs(q.y) - 1.15;
  return max(min(rib, spine), bound);
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 ro = vec3(0.0, 0.0, -3.2);
  vec3 rd = normalize(vec3(p, 1.6));

  float dist = 0.0;
  bool hit = false;
  float rid = 0.0;
  for (int i = 0; i < 60; i++) {
    float d = scu358_map(ro + rd * dist, t, rid);
    if (d < 0.004) { hit = true; break; }
    dist += d * 0.72;
    if (dist > 8.0) break;
  }

  vec3 col = proPalette(0.52) * 0.025;
  if (hit) {
    vec3 pos = ro + rd * dist;
    vec2 e = vec2(0.005, 0.0);
    float r0;
    vec3 n = normalize(vec3(
      scu358_map(pos + e.xyy, t, r0) - scu358_map(pos - e.xyy, t, r0),
      scu358_map(pos + e.yxy, t, r0) - scu358_map(pos - e.yxy, t, r0),
      scu358_map(pos + e.yyx, t, r0) - scu358_map(pos - e.yyx, t, r0)
    ));
    vec3 cobalt = mix(vec3(0.18, 0.36, 0.88), proPalette(0.55 + rid * 0.08), 0.45);
    col = studioShade3D(n, rd, cobalt, proPalette(0.85), 0.94);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SCU16_RUBY_HELIX_TRUSS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  vec3 col = vec3(0.0);
  float freq = 3.2 + uScale * 2.5;
  float amp = 0.28 + 0.06 * uBeatPulse;
  float w = mix(0.012, 0.032, uThickness);

  for (int h = 0; h < 2; h++) {
    float fh = float(h);
    vec2 qp = p * rot2D(0.55 * (fh - 0.5));
    for (int s = 0; s < 2; s++) {
      float fs = float(s);
      float curveY = amp * sin(qp.x * freq + t * 2.2 + fs * PI + fh * 1.2);
      float dTube = abs(qp.y - curveY);
      vec3 cGlass = mix(vec3(0.95, 0.16, 0.28), proPalette(0.88 + fh * 0.2), 0.42);
      col += renderNeonTube(dTube, w, cGlass) * 0.72;
    }
    // Cross truss rungs connecting double helix
    float rungX = fract(qp.x * freq / PI + t * 0.7) - 0.5;
    float env = abs(qp.y) - abs(amp * sin(qp.x * freq + t * 2.2 + fh * 1.2));
    float dRung = max(abs(rungX) - 0.05, env);
    col += proPalette(0.94) * flatFill(dRung) * 0.68;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK STR16 (360..375): ESTRELLAS, VECTORES MINIMALISTAS Y TÚNELES HIPNÓTICOS
// ============================================================================

const SHADER_STR16_STAR_SDF_HELP = `
float str360_sdStar5(vec2 p, float r, float rf) {
  const vec2 k1 = vec2(0.809016994375, -0.587785252292);
  const vec2 k2 = vec2(-k1.x, k1.y);
  p.x = abs(p.x);
  p -= 2.0 * max(dot(k1, p), 0.0) * k1;
  p -= 2.0 * max(dot(k2, p), 0.0) * k2;
  p.x = abs(p.x);
  p.y -= r;
  vec2 ba = rf * vec2(-k1.y, k1.x) - vec2(0.0, 1.0);
  float h = clamp(dot(p, ba) / max(dot(ba, ba), 0.0001), 0.0, r);
  return length(p - ba * h) * sign(p.y * ba.x - p.x * ba.y);
}
`;

const SHADER_STR16_LED_STAR_MATRIX = `${COMMON_GLSL_HEADER}
${SHADER_STR16_STAR_SDF_HELP}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.5;
  float dens = 22.0 + floor(uScale * 18.0);
  vec2 g = p * dens * 0.5;
  vec2 cid = floor(g);
  vec2 f = fract(g) - 0.5;
  vec2 center = (cid + 0.5) / (dens * 0.5);

  float dStar = str360_sdStar5(center * rot2D(t * 0.25), 0.65, 0.45);
  float ringPulse = abs(fract(dStar * 3.8 - t * 1.4) - 0.5);
  float onLed = smoothstep(0.26, 0.08, ringPulse) * smoothstep(0.15, -0.35, dStar - 0.45);

  float dDot = sdCircle(f, mix(0.22, 0.36, uThickness));
  vec3 cStar = proPalette(0.16 + fract(dStar * 1.5) * 0.5);
  vec3 col = cStar * flatFill(dDot) * onLed * (1.0 + 0.4 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_STR16_STAR_EMANATION = `${COMMON_GLSL_HEADER}
${SHADER_STR16_STAR_SDF_HELP}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float w = mix(0.004, 0.014, uThickness);
  vec3 col = vec3(0.0);
  const int STARS = 8;

  for (int i = 0; i < STARS; i++) {
    float fi = float(i);
    float z = fract(fi / float(STARS) + t * 0.22);
    float rad = 0.06 * exp(z * 2.95) * (0.8 + uScale * 0.38);
    float dS = abs(str360_sdStar5(p * rot2D(0.25 * (1.0 - z) + t * 0.15), rad, 0.44));
    float fade = smoothstep(0.04, 0.22, z) * smoothstep(1.0, 0.84, z);
    col += renderNeonTube(dS, w * (0.45 + 0.7 * z), proPalette(0.18 + z * 0.65)) * fade * 0.85;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_STR16_STAR_CONSTELLATION_GLOBE = `${COMMON_GLSL_HEADER}
${SHADER_STR16_STAR_SDF_HELP}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float R = (0.44 + 0.16 * uScale) * (1.0 + 0.06 * uBeatPulse);
  float r = length(p);
  vec3 col = vec3(0.0);

  if (r <= R) {
    float z = sqrt(max(R * R - r * r, 0.0001));
    vec3 n = normalize(vec3(p, z));
    float lon = atan(n.x, n.z) + t * 0.85;
    float lat = asin(clamp(n.y, -0.999, 0.999));
    vec2 sp = vec2(lon / TAU * 8.0, lat / PI * 4.0);
    vec2 cid = floor(sp);
    vec2 f = fract(sp) - 0.5;
    float dStar = str360_sdStar5(f, 0.34, 0.45);
    float litStar = smoothstep(0.02, -0.02, dStar);
    float fresnel = pow(max(1.0 - max(n.z, 0.0), 0.0001), 2.2);
    vec3 baseCol = mix(vec3(0.05, 0.07, 0.14), proPalette(0.2 + hash21(cid) * 0.6), litStar);
    col = baseCol * (0.45 + 0.75 * max(n.z, 0.0)) + proPalette(0.75) * fresnel * 0.75;
  }
  col += renderNeonTube(abs(r - R), mix(0.003, 0.01, uThickness), proPalette(0.68)) * 0.75;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_STR16_STARS_OF_PARTICLES = `${COMMON_GLSL_HEADER}
${SHADER_STR16_STAR_SDF_HELP}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 col = vec3(0.0);
  float dStar = str360_sdStar5(p * rot2D(t * 0.18), 0.45 + uScale * 0.25, 0.45);
  float a = atan(p.y, p.x);

  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    float z = fract(fi * 0.25 + t * 0.20);
    float targetD = dStar + 0.35 - z * 0.55;
    float dustCount = 48.0 + floor(uComplexity * 36.0);
    float bin = floor((a + PI) / TAU * dustCount);
    float aDist = abs(fract((a + PI) / TAU * dustCount) - 0.5);
    float jit = (hash11(bin + fi * 19.0) - 0.5) * 0.035;
    float pDist = length(vec2(aDist * 0.09, targetD + jit));
    float pMask = smoothstep(0.026, 0.006, pDist);
    float fade = smoothstep(0.05, 0.25, z) * smoothstep(1.0, 0.8, z);
    col += proPalette(0.22 + fi * 0.19) * pMask * fade * (1.0 + 0.4 * uBeatPulse);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_STR16_BURTONESQUE_STRIPES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float r = max(length(p), 0.04);
  float a = atan(p.y, p.x);

  float twist = a + 0.72 / r + 0.45 * sin(3.0 * a - t) - t * 0.9;
  float pillar = sin(a * (5.0 + floor(uComplexity * 4.0)) + t * 1.2);
  float stripe = sin(twist * (8.0 + uScale * 8.0));
  float bw = smoothstep(-0.15, 0.15, stripe);
  float shade = (0.45 + 0.55 * smoothstep(-0.5, 0.8, pillar)) * smoothstep(0.05, 0.32, r);

  vec3 cHigh = mix(vec3(0.96), proPalette(0.24), 0.22);
  vec3 cLow = proPalette(0.76) * 0.08;
  vec3 col = mix(cLow, cHigh, bw) * shade * (0.9 + 0.25 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_STR16_CAVES_OF_STEEL = `${COMMON_GLSL_HEADER}
float str365_map(vec3 p, float t, out float facetTint) {
  float a = atan(p.y, p.x);
  float r = length(p.xy);
  float spikes = 0.26 * abs(sin(a * 6.0 + p.z * 0.9 + t * 0.5)) + 0.18 * cos(p.z * 2.2 - a * 3.0);
  facetTint = fract(spikes * 2.5);
  return 1.05 + 0.2 * uScale - r - spikes * (0.65 + 0.35 * uComplexity);
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  vec3 ro = vec3(0.0, 0.0, t * 2.0);
  vec3 rd = normalize(vec3(p, 1.45));

  float dist = 0.0;
  bool hit = false;
  float ft = 0.0;
  for (int i = 0; i < 60; i++) {
    float d = str365_map(ro + rd * dist, t, ft);
    if (d < 0.004) { hit = true; break; }
    dist += d * 0.62;
    if (dist > 14.0) break;
  }

  vec3 col = proPalette(0.45) * 0.04;
  if (hit) {
    vec3 pos = ro + rd * dist;
    vec2 e = vec2(0.006, 0.0);
    float f0;
    vec3 n = normalize(vec3(
      str365_map(pos + e.xyy, t, f0) - str365_map(pos - e.xyy, t, f0),
      str365_map(pos + e.yxy, t, f0) - str365_map(pos - e.yxy, t, f0),
      str365_map(pos + e.yyx, t, f0) - str365_map(pos - e.yyx, t, f0)
    ));
    vec3 iceSteel = mix(vec3(0.62, 0.78, 0.94), proPalette(0.48 + ft * 0.2), 0.38);
    col = mix(col, studioShade3D(n, rd, iceSteel, vec3(0.95), 0.9), exp(-dist * 0.11));
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_STR16_CALIBRE_STAR_TUNNEL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float rawR = length(p);
  float r = max(rawR, 0.045);
  float a = atan(p.y, p.x);

  float arms = 5.0 + floor(uComplexity * 3.0);
  float swirl = a * arms + sin(0.8 / r - t * 2.5) * 1.4 - t * 1.2;
  float starDist = abs(sin(swirl * 0.5)) + 0.15 * sin(0.9 / r - t * 3.0);
  float thresh = mix(0.32, 0.62, uThickness);
  float highContrast = 1.0 - smoothstep(thresh - 0.05, thresh + 0.05, starDist);

  vec3 cFG = mix(vec3(0.96), proPalette(0.28 + 0.2 / r), 0.35);
  vec3 cRim = proPalette(0.72);
  vec3 col = mix(vec3(0.02, 0.02, 0.05), cFG, highContrast) * smoothstep(0.06, 0.24, rawR) * (0.92 + 0.28 * uBeatPulse);

  // Pupila central oscura nítida + borde de fuga estilo OPT-83
  float pupil = 1.0 - smoothstep(0.055, 0.11, rawR);
  col *= (1.0 - pupil * 0.94);
  col += mix(cFG, cRim, 0.5) * exp(-abs(rawR - 0.105) * 28.0) * (1.0 - pupil * 0.70) * (0.38 + 0.18 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_STR16_DIMPLED_LED_RING = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  float w = mix(0.006, 0.018, uThickness);

  // Dark shaded dimple wall grid
  float dens = 8.0 + floor(uScale * 8.0);
  vec2 f = fract(p * dens * 0.5) - 0.5;
  float dDimple = sdCircle(f, 0.34);
  vec3 wallCol = shadeBevelShape(dDimple, normalize(f + 0.0001), 0.14, vec3(0.11, 0.13, 0.18), proPalette(0.55), 0.75);

  // Luminous crisp white LED center ring
  float ledR = 0.28 + 0.12 * uScale + 0.03 * uBeatPulse;
  float dRing = abs(r - ledR);
  vec3 ledCol = renderNeonTube(dRing, w, mix(vec3(0.96), proPalette(0.45), 0.25));

  vec3 col = wallCol * smoothstep(0.12, 0.38, abs(r - ledR) + 0.12) + ledCol;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_STR16_MINIMAL_TANGENT_ORBITS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float w = mix(0.0028, 0.0085, uThickness);
  vec3 col = vec3(0.0);

  for (int i = 0; i < 5; i++) {
    float fi = float(i);
    float rad = (0.14 + fi * 0.12) * (0.78 + uScale * 0.38);
    float dRing = abs(length(p) - rad);
    col += renderNeonTube(dRing, w, proPalette(0.18 + fi * 0.16)) * 0.85;

    float ang = t * (0.4 + fi * 0.14) * ((mod(fi, 2.0) < 0.5) ? 1.0 : -1.0) + fi * 1.1;
    vec2 qp = p * rot2D(ang);
    float dTan = max(abs(qp.y - rad), abs(qp.x) - (0.35 + fi * 0.08));
    col += renderNeonTube(dTan, w * 0.8, proPalette(0.65 + fi * 0.12)) * 0.75;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_STR16_DIAGONAL_NEON_BARS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  vec2 qp = p * rot2D(0.785398);
  float pitch = mix(0.30, 0.16, uScale);
  float baseLane = floor(qp.x / pitch + 0.5);
  float w = mix(0.008, 0.022, uThickness);
  float yCellLen = 1.15;

  vec3 col = vec3(0.0);
  // Multi-neighbor capsule SDF evaluation eliminates tile-edge bloom clipping and square shadow boxes
  for (int k = -1; k <= 1; k++) {
    float idx = baseLane + float(k);
    float fx = qp.x - idx * pitch;
    float parity = mod(abs(idx), 2.0);
    float dir = (parity < 0.5) ? 1.0 : -1.0;
    float yShift = qp.y - t * 0.52 * dir + idx * 0.37;
    float baseSeg = floor(yShift / yCellLen + 0.5);
    vec3 cBar = (parity < 0.5) ? proPalette(0.24) : proPalette(0.84);

    for (int j = -1; j <= 1; j++) {
      float seg = baseSeg + float(j);
      float fy = yShift - seg * yCellLen;
      float halfLen = mix(0.18, 0.34, hash21(vec2(idx, seg))) * (0.85 + 0.25 * uComplexity);
      float dBar = length(vec2(fx, max(abs(fy) - halfLen, 0.0)));
      col += renderNeonTube(dBar, w, cBar) * (0.82 + 0.28 * uBeatPulse);
    }
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_STR16_SERRATED_APERTURE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec2 qp = p * rot2D(0.24 + 0.15 * sin(t * 0.6));
  float sizeK = 0.75 + uScale * 0.35;
  float dRect = abs(sdRoundedBox(qp, vec2(0.55, 0.36) * sizeK, 0.03));
  float w = mix(0.004, 0.012, uThickness);
  vec3 col = renderNeonTube(dRect, w, proPalette(0.22));

  // Serrated radial calibration tick marks outside rectangular aperture
  float a = atan(qp.y, qp.x);
  float teeth = 36.0 + floor(uComplexity * 24.0);
  float tPhase = abs(fract((a + PI) / TAU * teeth + t * 0.2) - 0.5);
  float dBoxOuter = sdRoundedBox(qp, vec2(0.55, 0.36) * sizeK, 0.03);
  float tickBand = step(0.03, dBoxOuter) * step(dBoxOuter, 0.14 + 0.04 * uBeatPulse);
  float tickMask = smoothstep(0.24, 0.14, tPhase) * tickBand;
  col += proPalette(0.78) * tickMask * 0.95;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_STR16_GOLD_ISO_CUBE_SPARKS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.45;
  float r = length(p);
  float a = atan(p.y, p.x);

  // Cubo 3D isométrico real con 3 caras diferenciadas + aristas luminosas + chispas orbitales
  float coreR = (0.24 + 0.09 * uScale) * (1.0 + 0.07 * uBeatPulse);
  vec2 hp = p * rot2D(sin(t * 0.28) * 0.16);
  float dHex = sdHexagon(hp * rot2D(PI / 6.0), coreR);
  float insideCube = flatFill(dHex);

  float relA = atan(hp.y, hp.x);
  // Caras isométricas: superior, izquierda y derecha (normales simuladas 3D)
  float isTop = step(PI / 6.0, relA) * step(relA, 5.0 * PI / 6.0);
  float isRight = (1.0 - isTop) * step(0.0, hp.x);
  vec3 goldHi = mix(vec3(1.0, 0.88, 0.45), proPalette(0.14), 0.28);
  vec3 goldMid = mix(vec3(0.84, 0.56, 0.14), proPalette(0.26), 0.35);
  vec3 goldDark = mix(vec3(0.36, 0.22, 0.06), proPalette(0.68), 0.35);

  float gradTop = clamp(0.75 + hp.y * 0.9 - hp.x * 0.4, 0.5, 1.1);
  float gradSide = clamp(0.65 - abs(hp.x) * 0.8 + hp.y * 0.35, 0.35, 1.0);
  vec3 faceCol = (isTop > 0.5)
    ? (goldHi * gradTop)
    : ((isRight > 0.5) ? (goldMid * gradSide) : (goldDark * (0.75 + 0.35 * gradSide)));

  // Aristas en Y internas del cubo isométrico + marco exterior biselado
  float dEdgeY1 = sdSegment(hp, vec2(0.0, 0.0), vec2(0.0, -coreR * 1.15));
  float dEdgeY2 = sdSegment(hp, vec2(0.0, 0.0), vec2(coreR * 0.996, coreR * 0.575));
  float dEdgeY3 = sdSegment(hp, vec2(0.0, 0.0), vec2(-coreR * 0.996, coreR * 0.575));
  float dSeams = min(dEdgeY1, min(dEdgeY2, dEdgeY3));
  float wEdge = mix(0.004, 0.011, uThickness);

  vec3 col = faceCol * insideCube;
  col += renderNeonTube(dSeams, wEdge * 0.72, goldHi) * insideCube * 0.85;
  col += renderNeonTube(abs(dHex), wEdge, goldHi) * 0.95;

  // Doble estela de chispas doradas contrarrotatorias alrededor del cubo 3D
  float sparkR1 = coreR + 0.16;
  float arcA1 = fract((a - t * 1.35) / TAU);
  float crescent1 = smoothstep(0.04, 0.22, arcA1) * (1.0 - smoothstep(0.45, 0.78, arcA1));
  float dots1 = 1.0 - smoothstep(0.08, 0.25, abs(fract(arcA1 * 32.0) - 0.5));
  col += renderNeonTube(abs(r - sparkR1), wEdge * 0.9, goldHi) * crescent1 * (0.45 + 0.85 * dots1);

  float sparkR2 = coreR + 0.26;
  float arcA2 = fract((a + t * 0.95 + 0.5) / TAU);
  float crescent2 = smoothstep(0.05, 0.25, arcA2) * (1.0 - smoothstep(0.42, 0.74, arcA2));
  float dots2 = 1.0 - smoothstep(0.08, 0.24, abs(fract(arcA2 * 24.0) - 0.5));
  col += renderNeonTube(abs(r - sparkR2), wEdge * 0.72, proPalette(0.68)) * crescent2 * (0.40 + 0.80 * dots2);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_STR16_CRUMPLED_ORIGAMI_3D = `${COMMON_GLSL_HEADER}
float str372_map(vec3 p, float t) {
  vec3 q = rot3Y(p, t * 0.55);
  q = rot3X(q, t * 0.38);
  float s = 0.62 + 0.25 * uScale;
  float dOct = sdCrystalOcta3D(q, s * 1.35);
  float fold = 0.08 * (sin(q.x * 7.0 + t * 1.6) * cos(q.y * 7.0) + sin(q.z * 8.0));
  return dOct + fold * (0.5 + 0.6 * uChaos);
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 ro = vec3(0.0, 0.0, -3.0);
  vec3 rd = normalize(vec3(p, 1.6));

  float dist = 0.0;
  bool hit = false;
  for (int i = 0; i < 56; i++) {
    float d = str372_map(ro + rd * dist, t);
    if (d < 0.0035) { hit = true; break; }
    dist += d * 0.68;
    if (dist > 6.5) break;
  }

  vec3 col = vec3(0.02);
  if (hit) {
    vec3 pos = ro + rd * dist;
    vec2 e = vec2(0.005, 0.0);
    vec3 n = normalize(vec3(
      str372_map(pos + e.xyy, t) - str372_map(pos - e.xyy, t),
      str372_map(pos + e.yxy, t) - str372_map(pos - e.yxy, t),
      str372_map(pos + e.yyx, t) - str372_map(pos - e.yyx, t)
    ));
    col = studioShade3D(n, rd, vec3(0.84, 0.86, 0.90), proPalette(0.45) * 0.35, 0.95);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_STR16_CHEVRON_RIDGE_WIRE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.5;
  float lines = 12.0 + floor(uScale * 14.0);
  float ridge = abs(p.x) * (1.2 + 0.4 * sin(t * 0.7)) + 0.14 * sin(p.x * 6.0 - t * 1.4);
  float v = (p.y + ridge * 0.45) * lines * 0.5 - t * 1.2;
  float dWire = abs(fract(v) - 0.5);
  float w = mix(0.025, 0.08, uThickness);

  vec3 cLine = mix(vec3(0.95), proPalette(0.28 + floor(v) * 0.06), 0.45);
  vec3 col = cLine * (flatStroke(dWire, w) + exp(-dWire * 16.0) * 0.28) * (0.9 + 0.3 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_STR16_KINETIC_ARROWS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.5;
  vec3 col = vec3(0.0);
  float w = mix(0.005, 0.015, uThickness);

  // Interlocking geometric kinetic arrows on left & right converging toward center
  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    float sgn = (mod(fi, 2.0) < 0.5) ? 1.0 : -1.0;
    float shift = fract(t * 0.45 + fi * 0.25);
    float xPos = sgn * mix(0.95, 0.22, shift);
    vec2 ap = vec2(abs(p.x - xPos) * sgn, abs(p.y));
    float chev = abs(abs(p.y) - (p.x - xPos) * (-sgn) * 0.85);
    float arrowMask = step(abs(p.y), 0.34) * step(abs(p.x - xPos), 0.22);
    col += renderNeonTube(chev, w * 1.6, proPalette(0.18 + fi * 0.22)) * arrowMask * (1.0 - shift * 0.3);
  }

  // Central beveled frame box
  float dBox = abs(sdSquare(p, 0.19 + 0.06 * uScale + 0.03 * uBeatPulse));
  col += renderNeonTube(dBox, w, proPalette(0.84));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_STR16_TRIANGLE_LOG_SPIRAL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float w = mix(0.0035, 0.011, uThickness);
  vec3 col = vec3(0.0);
  const int STEPS = 18;

  for (int i = 0; i < STEPS; i++) {
    float fi = float(i);
    float u = fract(fi / float(STEPS) + t * 0.14);
    float size = 0.035 * exp(u * 3.1) * (0.78 + uScale * 0.38);
    float rotA = u * (4.2 + uComplexity * 2.5) - t * 0.4;
    float dTri = abs(sdEquilateralTriangle(p * rot2D(rotA), size));
    float fade = smoothstep(0.04, 0.22, u) * smoothstep(1.0, 0.85, u);
    col += renderNeonTube(dTri, w * (0.4 + 0.7 * u), proPalette(0.15 + u * 0.72)) * fade * 0.65;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

export const EXTRA_SHADERS_SCU_STR = [
  // BANK SCU16 (344..359)
  SHADER_SCU16_GYROSCOPE_CAGE_ORB,
  SHADER_SCU16_CORKSCREW_RINGS,
  SHADER_SCU16_BRAIDED_CABLES_3D,
  SHADER_SCU16_WARPED_STAR_CURTAIN,
  SHADER_SCU16_ELECTRIC_LASER_GRID,
  SHADER_SCU16_TOPO_CONTOUR_WAVES,
  SHADER_SCU16_COILED_RIBBON_TUNNEL,
  SHADER_SCU16_SPRING_TORUS_WIRE,
  SHADER_SCU16_HELIX_DOT_RIBBON,
  SHADER_SCU16_BOKEH_DISCO_TUNNEL,
  SHADER_SCU16_NAUTILUS_SPHERES,
  SHADER_SCU16_CHROME_GEAR_VORTEX,
  SHADER_SCU16_LIQUID_CHROME_SPIRAL,
  SHADER_SCU16_SPIRAL_STAIRCASE_3D,
  SHADER_SCU16_VERTEBRAE_RIBCAGE,
  SHADER_SCU16_RUBY_HELIX_TRUSS,
  // BANK STR16 (360..375)
  SHADER_STR16_LED_STAR_MATRIX,
  SHADER_STR16_STAR_EMANATION,
  SHADER_STR16_STAR_CONSTELLATION_GLOBE,
  SHADER_STR16_STARS_OF_PARTICLES,
  SHADER_STR16_BURTONESQUE_STRIPES,
  SHADER_STR16_CAVES_OF_STEEL,
  SHADER_STR16_CALIBRE_STAR_TUNNEL,
  SHADER_STR16_DIMPLED_LED_RING,
  SHADER_STR16_MINIMAL_TANGENT_ORBITS,
  SHADER_STR16_DIAGONAL_NEON_BARS,
  SHADER_STR16_SERRATED_APERTURE,
  SHADER_STR16_GOLD_ISO_CUBE_SPARKS,
  SHADER_STR16_CRUMPLED_ORIGAMI_3D,
  SHADER_STR16_CHEVRON_RIDGE_WIRE,
  SHADER_STR16_KINETIC_ARROWS,
  SHADER_STR16_TRIANGLE_LOG_SPIRAL
];
