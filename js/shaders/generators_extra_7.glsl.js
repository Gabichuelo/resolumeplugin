/**
 * AETHER-VJ: Extra Shaders Pack 7 — Mega-Banks HUD16 & EQ16 (Indices 312..343)
 *   - BANK HUD16 (312..327) [HUD16]: Sci-Fi HUD, Spheres, Reactors & Cyber Interfaces (16)
 *   - BANK EQ16  (328..343) [EQ16]:  Audio EQ, Oscilloscopes, Obsidian Cubes & Columns (16)
 */

import { COMMON_GLSL_HEADER } from './common.glsl.js';

// ============================================================================
// BANK HUD16 (312..327): SCI-FI HUD, ESFERAS, REACTORES E INTERFACES CYBER
// ============================================================================

const SHADER_HUD16_ORBITAL_RADAR = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 col = proPalette(0.08) * 0.02;

  float rings = 3.0 + floor(uComplexity * 4.0);
  float w = mix(0.004, 0.012, uThickness);
  float ang = atan(p.y, p.x);
  float r = length(p) / max(0.75 + uScale * 0.45, 0.2);

  for (int i = 0; i < 7; i++) {
    float fi = float(i);
    if (fi >= rings) break;
    float rad = 0.14 + fi * 0.11;
    float dir = (mod(fi, 2.0) < 0.5) ? 1.0 : -1.0;
    vec2 qp = p * rot2D(t * dir * (0.45 + fi * 0.14));
    qp.x *= mix(1.0, 1.38 + 0.18 * sin(t + fi), 0.35 + uChaos * 0.4);
    float dRing = abs(length(qp) - rad * (0.75 + uScale * 0.42));
    float qa = atan(qp.y, qp.x);
    float arcGate = smoothstep(-0.2, 0.2, sin(qa * (2.0 + mod(fi, 3.0)) + t * dir));
    vec3 cRing = proPalette(0.15 + fi * 0.13);
    col += renderNeonTube(dRing, w * (1.0 - fi * 0.07), cRing) * mix(0.35, 1.0, arcGate);

    float tickAng = floor(qa * 24.0 / TAU + 0.5) * (TAU / 24.0);
    vec2 tickDir = vec2(cos(tickAng), sin(tickAng));
    float dTick = sdSegment(qp, tickDir * (rad * 0.92), tickDir * (rad * 0.99));
    col += cRing * flatStroke(dTick, w * 0.45) * 0.45;
  }

  float sweepAng = fract(t * 0.28) * TAU - PI;
  float da = mod(ang - sweepAng + PI, TAU) - PI;
  float beam = exp(-abs(da) * 9.0) * step(da, 0.05) * smoothstep(0.95, 0.05, r);
  col += proPalette(0.72) * beam * (0.35 + 0.3 * uBeatPulse);

  float dCore = sdCircle(p, 0.06 + 0.02 * uBeatPulse);
  col += shadeBevelShape(dCore, normalize(p + 0.0001), 0.025, proPalette(0.55), vec3(1.0), 0.85);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HUD16_DNA_REACTOR_DIAL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 col = vec3(0.0);

  float scaleK = 0.78 + uScale * 0.42;
  vec2 q = p / max(scaleK, 0.2);
  float r = length(q);
  float a = atan(q.y, q.x);
  float w = mix(0.004, 0.013, uThickness);

  // Segmented precision vernier dial tracks
  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    float rad = 0.22 + fi * 0.16;
    float rotSpeed = (mod(fi, 2.0) < 0.5) ? 0.55 : -0.75;
    float ra = a + t * rotSpeed * (1.0 + fi * 0.22);
    float teeth = 16.0 + fi * 12.0 + floor(uComplexity * 12.0);
    float tickPhase = abs(fract(ra * teeth / TAU) - 0.5);
    float ringBand = abs(r - rad) - (0.026 + 0.008 * uBeatPulse);
    float tickCut = tickPhase - (0.16 + 0.12 * sin(t + fi));
    float dSeg = max(ringBand, tickCut * 0.08);
    vec3 cDial = proPalette(0.22 + fi * 0.19);
    col += renderNeonTube(dSeg, w * 0.7, cDial) * 0.75;

    float dTrack = abs(r - (rad + 0.055));
    float arcMask = smoothstep(-0.1, 0.2, cos(ra * 2.0 + fi * 1.3));
    col += cDial * flatStroke(dTrack, w * 0.45) * arcMask * 0.75;
  }

  // Orthogonal crosshair laser reticles
  float crossD = min(abs(q.x), abs(q.y));
  float crossMask = smoothstep(0.14, 0.18, r) * smoothstep(0.88, 0.80, r);
  col += proPalette(0.65) * flatStroke(crossD, w * 0.45) * crossMask * 0.55;

  // Inner reactor orb with bevel dome
  float dHub = sdCircle(q, 0.12 + 0.025 * uBeatPulse);
  vec3 hubCol = shadeBevelShape(dHub, normalize(q + 0.0001), 0.04, proPalette(0.10), proPalette(0.58), 0.9);
  col += hubCol + renderNeonTube(abs(dHub), w, proPalette(0.85)) * 0.65;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HUD16_GLITCH_ICOSPHERE_3D = `${COMMON_GLSL_HEADER}
float hud314_icoWire(vec3 p, float s) {
  vec3 ap = abs(p);
  float oct = (ap.x + ap.y + ap.z - s) * 0.57735027;
  vec3 q = ap;
  float f1 = abs(q.x - q.y);
  float f2 = abs(q.y - q.z);
  float f3 = abs(q.z - q.x);
  float e = min(f1, min(f2, f3));
  return max(abs(oct) - 0.025, -(e - 0.08));
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;

  // Controlled chromatic scan jitter
  float jitter = sin(p.y * 28.0 + t * 9.0) * step(0.86, sin(t * 3.1 + p.y * 5.0)) * (0.012 + 0.025 * uChaos);
  vec2 pr = p + vec2(jitter, 0.0);

  vec3 ro = vec3(0.0, 0.0, -3.1 + 0.25 * uBeatPulse);
  vec3 rd = normalize(vec3(pr, 1.55));
  float s = mix(0.75, 1.15, uScale);

  float dist = 0.0;
  bool hit = false;
  for (int i = 0; i < 52; i++) {
    vec3 q = ro + rd * dist;
    q = rot3Y(q, t * 0.72);
    q = rot3X(q, t * 0.48);
    float dShell = abs(length(q) - s) - 0.045;
    float dGeo = max(dShell, hud314_icoWire(q, s * 1.38));
    if (dGeo < 0.004) { hit = true; break; }
    dist += dGeo * 0.65;
    if (dist > 6.5) break;
  }

  vec3 col = proPalette(0.12) * 0.03 * exp(-dot(p, p) * 1.4);
  if (hit) {
    vec3 pos = ro + rd * dist;
    vec3 q = rot3X(rot3Y(pos, t * 0.72), t * 0.48);
    vec3 n = normalize(q);
    vec3 cBase = proPalette(0.32 + 0.25 * uAudioFFT.y);
    vec3 cAcc = proPalette(0.78);
    col += studioShade3D(n, rd, cBase, cAcc, 0.9) * (0.85 + 0.4 * uBeatPulse);
  }

  // Outer geodesic wireframe halo projection
  vec2 qp = p * rot2D(t * 0.25);
  float hexD = abs(sdHexagon(qp, s * 0.68));
  float triD = abs(sdEquilateralTriangle(qp * rot2D(PI / 6.0), s * 0.76));
  float wire = renderNeonTube(min(hexD, triD), mix(0.003, 0.009, uThickness), proPalette(0.62)).r;
  col += proPalette(0.62) * wire * 0.45;
  col.r += abs(jitter) * 4.0 * proPalette(0.9).r;
  col.b += abs(jitter) * 4.0 * proPalette(0.4).b;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HUD16_ISO_HEX_CUBE_HUD = `${COMMON_GLSL_HEADER}
float hud315_map(vec3 p, float t, out float cellTint) {
  vec3 q = rot3Y(p, 0.785398 + sin(t * 0.35) * 0.25);
  q = rot3X(q, 0.61548);
  vec3 c = floor(q * 1.45 + 0.5);
  vec3 r = q * 1.45 - c;
  cellTint = hash11(dot(c, vec3(13.0, 29.0, 47.0)));
  float pulse = 0.26 + 0.14 * sin(t * 2.2 + cellTint * TAU) + 0.06 * uBeatPulse;
  float bound = length(q) - (0.72 + uScale * 0.35);
  float box = sdRoundBox3D(r, vec3(pulse), 0.04) / 1.45;
  return max(box, bound);
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 ro = vec3(0.0, 0.0, -2.7);
  vec3 rd = normalize(vec3(p, 1.6));

  float dist = 0.0;
  bool hit = false;
  float ct = 0.0;
  for (int i = 0; i < 56; i++) {
    float d = hud315_map(ro + rd * dist, t, ct);
    if (d < 0.0035) { hit = true; break; }
    dist += d * 0.72;
    if (dist > 6.5) break;
  }

  vec3 col = vec3(0.0);
  if (hit) {
    vec3 pos = ro + rd * dist;
    vec2 e = vec2(0.004, 0.0);
    float ct0;
    vec3 n = normalize(vec3(
      hud315_map(pos + e.xyy, t, ct0) - hud315_map(pos - e.xyy, t, ct0),
      hud315_map(pos + e.yxy, t, ct0) - hud315_map(pos - e.yxy, t, ct0),
      hud315_map(pos + e.yyx, t, ct0) - hud315_map(pos - e.yyx, t, ct0)
    ));
    col = studioShade3D(n, rd, proPalette(0.2 + ct * 0.55), proPalette(0.75), 0.92);
  }

  // Glowing hexagonal HUD viewfinder frame around isometric cube cluster
  float hexSize = 0.62 + uScale * 0.25;
  float dHex = abs(sdHexagon(p * rot2D(0.15 * sin(t * 0.5)), hexSize));
  float w = mix(0.004, 0.011, uThickness);
  col += renderNeonTube(dHex, w, proPalette(0.52));
  float dHex2 = abs(sdHexagon(p * rot2D(-0.15 * sin(t * 0.5)), hexSize + 0.09));
  col += proPalette(0.82) * flatStroke(dHex2, w * 0.45) * 0.65;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HUD16_OPTICAL_BUBBLES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 col = proPalette(0.06) * 0.04;

  // Eccentric nested luminous rings
  float w = mix(0.004, 0.012, uThickness);
  int count = 4 + int(uComplexity * 4.0);
  for (int i = 0; i < 8; i++) {
    if (i >= count) break;
    float fi = float(i);
    vec2 center = vec2(sin(t * 0.7 + fi * 0.9), cos(t * 0.55 + fi * 1.1)) * (0.08 + fi * 0.02) * (0.4 + uChaos);
    float rad = (0.14 + fi * 0.095) * (0.75 + uScale * 0.45);
    float dRing = abs(length(p - center) - rad);
    col += renderNeonTube(dRing, w * 0.8, proPalette(0.15 + fi * 0.11)) * 0.68;
  }

  // Translucent shaded optical glass bubbles orbiting cleanly (no clipped grid)
  for (int j = 0; j < 7; j++) {
    float fj = float(j);
    float a = fj * 0.89759 + t * (0.35 + fj * 0.06);
    float orbitR = 0.22 + 0.36 * fract(fj * 0.37 + 0.15);
    vec2 bPos = vec2(cos(a), sin(a * 1.2)) * orbitR * (0.8 + uScale * 0.35);
    float bRad = 0.055 + 0.03 * sin(t * 1.4 + fj) + 0.015 * uBeatPulse;
    float dB = sdCircle(p - bPos, bRad);
    vec2 gB = normalize((p - bPos) + 0.0001);
    vec3 rim = renderNeonTube(abs(dB), w * 0.7, proPalette(0.62 + fj * 0.08));
    vec3 spec = shadeBevelShape(dB, gB, bRad * 0.55, proPalette(0.24) * 0.32, proPalette(0.76), 1.0);
    col += spec * 0.7 + rim * 0.85;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HUD16_PLASMA_CRYSTAL_ORB = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float rOrb = (0.36 + 0.14 * uScale) * (1.0 + 0.08 * uBeatPulse);
  float r = length(p);
  vec3 col = proPalette(0.05) * 0.025;

  // Translucent plasma crystal orb with internal caustics
  if (r < rOrb + 0.05) {
    float z = sqrt(max(rOrb * rOrb - min(r * r, rOrb * rOrb), 0.0001));
    vec3 n = normalize(vec3(p.xy, z));
    float caust = fbm2D(n.xy * (3.2 + uComplexity * 2.5) + vec2(t * 0.55, -t * 0.42));
    float caust2 = fbm2D(n.yz * 4.0 - vec2(t * 0.4, t * 0.5));
    float veins = pow(max(1.0 - abs(caust - caust2) * 3.8, 0.0001), 2.2);
    float fresnel = pow(max(1.0 - max(n.z, 0.0), 0.0001), 2.4);
    float mask = smoothstep(rOrb + 0.005, rOrb - 0.008, r);
    vec3 orbBody = proPalette(0.18 + veins * 0.45) * (0.25 + veins * 1.15) + proPalette(0.72) * fresnel * 0.95;
    float spec = pow(max(dot(n, normalize(vec3(-0.45, 0.65, 0.72))), 0.0001), 36.0);
    col += (orbBody + vec3(spec * 0.9)) * mask;
  }

  // Orbiting plasma beads around the sphere
  float w = mix(0.003, 0.01, uThickness);
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float ang = t * (0.9 + fi * 0.12) + fi * 1.0472;
    vec2 tiltP = vec2(cos(ang) * (rOrb + 0.22), sin(ang) * 0.14) * rot2D(fi * 0.52 + t * 0.15);
    float dBead = sdCircle(p - tiltP, 0.028 + 0.012 * uBeatPulse);
    col += renderNeonTube(abs(dBead), w, proPalette(0.45 + fi * 0.12));
    col += proPalette(0.45 + fi * 0.12) * flatFill(dBead) * 0.85;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HUD16_DIAMOND_READOUT = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 col = vec3(0.0);
  float w = mix(0.0035, 0.011, uThickness);

  // Horizontal telemetry HUD bar + waveform ticks
  float barBand = abs(p.y) - (0.08 + 0.04 * uScale);
  float barBox = abs(sdBox2D(p, vec2(0.88, 0.09 + 0.04 * uScale)));
  col += renderNeonTube(barBox, w * 0.75, proPalette(0.25)) * 0.65;

  float tickStep = 0.055;
  float tx = fract(p.x / tickStep) - 0.5;
  float barId = floor(p.x / tickStep);
  float hAmp = 0.025 + 0.055 * abs(sin(barId * 0.45 + t * 2.5 + uAudioFFT.y * 2.0));
  float tickD = sdBox2D(vec2(tx * tickStep, p.y), vec2(tickStep * 0.18, hAmp));
  float inBar = step(abs(p.x), 0.84) * step(0.14, length(p));
  col += proPalette(0.42 + barId * 0.03) * flatFill(tickD) * inBar * 0.75;

  // Central rotating beveled diamond iris aperture
  float dSz = 0.19 + 0.08 * uScale + 0.03 * uBeatPulse;
  for (int k = 0; k < 3; k++) {
    float fk = float(k);
    vec2 dp = p * rot2D(t * 0.35 * (fk - 1.0) + fk * 0.25);
    float dDia = sdDiamond(dp, dSz * (1.0 - fk * 0.22));
    col += renderNeonTube(abs(dDia), w, proPalette(0.16 + fk * 0.26));
  }
  float dCore = sdDiamond(p * rot2D(t * 0.5), dSz * 0.36);
  col += shadeBevelShape(dCore, normalize(p + 0.0001), 0.03, proPalette(0.75), vec3(1.0), 0.9);

  float scanY = exp(-abs(p.y - 0.26 * sin(t * 1.3)) * 28.0) * step(abs(p.x), 0.86);
  col += proPalette(0.88) * scanY * 0.35;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HUD16_STAIRCASE_PIXEL_NEON = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  vec2 qp = p * rot2D(0.785398);
  float dens = floor(6.0 + uScale * 10.0 + uComplexity * 6.0);
  vec2 g = qp * dens;

  // Diagonal stepped staircase pixel paths
  vec2 cell = floor(g);
  float stepShift = floor(sin(cell.x * 0.35 + t * 1.4) * 2.0 + t * 2.0);
  float diagId = cell.x + cell.y;
  float staircase = abs(fract((g.x - floor(g.y)) * 0.25 + t * 0.35) - 0.5);
  float pulse = exp(-abs(sin((cell.x + cell.y) * 0.45 - t * 3.2)) * 5.0);

  vec2 f = abs(fract(g) - 0.5);
  float dCell = max(f.x, f.y) - 0.42;
  float dOutline = abs(max(f.x, f.y) - 0.42);
  float w = mix(0.04, 0.14, uThickness);

  float diagGate = smoothstep(0.22, 0.04, staircase) + 0.28 * pulse;
  vec3 cLine = proPalette(0.18 + diagId * 0.045);
  float stroke = flatStroke(dOutline, w);
  float pixelFill = flatFill(dCell + 0.14) * 0.25 * (0.5 + 0.5 * stepShift * 0.0 + uBeatPulse);

  vec3 col = cLine * (stroke + pixelFill) * clamp(diagGate, 0.0, 1.35);
  col += cLine * exp(-abs(dOutline) * 14.0) * 0.3 * clamp(diagGate, 0.0, 1.0);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HUD16_TAGI_RADAR_TURBINE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float scaleK = 0.78 + uScale * 0.38;
  vec2 q = p / max(scaleK, 0.2);
  float r = length(q);
  float a = atan(q.y, q.x);
  vec3 col = vec3(0.0);

  // Outer brushed-chrome 3D turbine blades
  float blades = 12.0 + floor(uComplexity * 12.0);
  float aRot = a - t * 0.55;
  float sector = abs(fract(aRot * blades / TAU) - 0.5) - 0.22;
  float dBlade = max(abs(r - 0.56) - 0.18, sector * 0.14);
  vec2 gBlade = normalize(q + 0.0001);
  col += shadeBevelShape(dBlade, gBlade, 0.035, vec3(0.58, 0.62, 0.68), proPalette(0.12), 0.95);

  // Segmented crimson/accent scan ring
  float w = mix(0.005, 0.014, uThickness);
  float scanArc = abs(r - 0.33);
  float gate = smoothstep(0.0, 0.15, sin(a * 3.0 + t * 1.4));
  col += renderNeonTube(scanArc, w, proPalette(0.88)) * (0.4 + 0.8 * gate);

  // Inner metallic bezel + core lens
  float dHub = sdCircle(q, 0.21);
  col += shadeBevelShape(dHub, gBlade, 0.045, vec3(0.28, 0.32, 0.38), proPalette(0.88), 0.85);
  float dCore = abs(r - (0.09 + 0.02 * uBeatPulse));
  col += renderNeonTube(dCore, w * 0.8, proPalette(0.95));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HUD16_XRAD_MECHA_ENGINE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec2 sp = vec2(abs(p.x), abs(p.y)) / max(0.8 + uScale * 0.35, 0.2);
  vec3 col = proPalette(0.1) * 0.02;

  // Symmetrical sci-fi mecha radiator fins (chrome + cyan)
  float dArm = sdBox2D((sp - vec2(0.42, 0.24)) * rot2D(0.42 + 0.08 * sin(t)), vec2(0.26, 0.075));
  float dWing = sdBox2D(sp - vec2(0.55, 0.06), vec2(0.22, 0.045));
  float dShell = min(dArm, dWing);
  vec2 gradS = normalize(vec2(sign(p.x), sign(p.y)) * (sp - vec2(0.42, 0.18)) + 0.0001);
  col += shadeBevelShape(dShell, gradS, 0.035, vec3(0.76, 0.82, 0.88), proPalette(0.42), 1.0);

  // Glowing cyan plasma conduits inside the mecha frame
  float w = mix(0.004, 0.011, uThickness);
  float dConduit = sdSegment(sp, vec2(0.14, 0.0), vec2(0.52, 0.26));
  col += renderNeonTube(dConduit, w, proPalette(0.46));

  // Central fusion hex core
  float dHex = sdHexagon(p, 0.22 + 0.03 * uBeatPulse);
  col += shadeBevelShape(dHex, normalize(p + 0.0001), 0.04, vec3(0.16, 0.20, 0.28), proPalette(0.46), 0.9);
  col += renderNeonTube(abs(dHex - 0.02), w, proPalette(0.50));
  col += proPalette(0.55) * exp(-length(p) * 9.0) * (0.7 + 0.5 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HUD16_TURNTABLE_HUD_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  // Tilted 3D perspective plane projection
  float tilt = 0.58 + 0.16 * sin(t * 0.4);
  float denom = max(1.15 - p.y * tilt, 0.25);
  vec2 gp = vec2(p.x, (p.y + 0.15) * 1.4) / denom;
  gp *= mix(0.95, 1.45, 1.0 - uScale * 0.45);

  float r = length(gp);
  float a = atan(gp.y, gp.x);
  float w = mix(0.005, 0.014, uThickness);
  vec3 col = vec3(0.0);

  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float rad = 0.22 + fi * 0.16;
    float dir = (mod(fi, 2.0) < 0.5) ? 1.0 : -1.0;
    float ar = a + t * dir * (0.65 + fi * 0.12);
    float dRing = abs(r - rad);
    float gate = smoothstep(0.0, 0.15, sin(ar * (3.0 + fi) + fi));
    vec3 cHud = (mod(fi, 2.0) < 0.5) ? proPalette(0.48) : proPalette(0.92);
    col += renderNeonTube(dRing, w * (1.2 - fi * 0.08), cHud) * mix(0.28, 1.05, gate);
  }

  float fog = exp(-length(gp) * 0.42);
  col *= fog * (0.88 + 0.35 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HUD16_COLOSSEUM_TURBINE_3D = `${COMMON_GLSL_HEADER}
float hud323_map(vec3 p, float t, out float ringId) {
  float r = length(p.xz);
  float a = atan(p.z, p.x);
  float stepR = floor(r * 1.8);
  ringId = stepR;
  float notch = sin(a * 12.0 + t * (1.5 + mod(stepR, 2.0) * -3.0) + stepR);
  float wallH = 0.28 * stepR + 0.18 * step(0.15, notch) + 0.12 * sin(t * 2.0 - stepR * 0.8);
  float gap = abs(fract(r * 1.8) - 0.5) - 0.34;
  return max(p.y - wallH, gap * 0.5);
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 ro = vec3(sin(t * 0.3) * 0.8, 3.2, -3.6);
  vec3 rd = normalize(vec3(p.x, p.y - 0.58, 1.45));

  float dist = 0.0;
  bool hit = false;
  float rid = 0.0;
  for (int i = 0; i < 60; i++) {
    float d = hud323_map(ro + rd * dist, t, rid);
    if (d < 0.004) { hit = true; break; }
    dist += d * 0.58;
    if (dist > 14.0) break;
  }

  vec3 col = proPalette(0.12) * 0.03;
  if (hit) {
    vec3 pos = ro + rd * dist;
    vec2 e = vec2(0.006, 0.0);
    float r0;
    vec3 n = normalize(vec3(
      hud323_map(pos + e.xyy, t, r0) - hud323_map(pos - e.xyy, t, r0),
      hud323_map(pos + e.yxy, t, r0) - hud323_map(pos - e.yxy, t, r0),
      hud323_map(pos + e.yyx, t, r0) - hud323_map(pos - e.yyx, t, r0)
    ));
    vec3 baseCol = mix(vec3(0.18, 0.22, 0.32), proPalette(0.2 + rid * 0.14), 0.52);
    col = mix(col, studioShade3D(n, rd, baseCol, proPalette(0.74), 0.9), exp(-dist * 0.09));
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HUD16_ORBITAL_DATA_PULSE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  // Curved cylindrical arc telemetry ribbon
  vec2 qp = p * rot2D(-0.18 + 0.08 * sin(t * 0.5));
  float curveY = qp.y - 0.24 * (qp.x * qp.x);
  float dens = floor(12.0 + uScale * 14.0);
  float streamX = qp.x * dens - t * 4.5;
  float colId = floor(streamX);
  float rowId = floor(curveY * 14.0);

  vec3 col = vec3(0.0);
  float ribbonMask = smoothstep(0.46, 0.38, abs(curveY));
  float cellX = abs(fract(streamX) - 0.5);
  float cellY = abs(fract(curveY * 14.0) - 0.5);
  float segOn = step(0.35, hash21(vec2(colId, rowId)));
  float dPod = sdRoundedBox(vec2(cellX, cellY), vec2(0.36, 0.28), 0.06);
  col += proPalette(0.42 + rowId * 0.08) * flatFill(dPod) * segOn * ribbonMask * 0.82;

  // Glowing triangle data beacons riding along curved arc
  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    float bx = fract(t * 0.28 + fi * 0.25) * 2.4 - 1.2;
    vec2 bp = qp - vec2(bx, 0.24 * bx * bx + sin(fi * 2.1) * 0.16);
    float dTri = sdEquilateralTriangle(bp * rot2D(-PI * 0.5), 0.042 + 0.015 * uBeatPulse);
    col += renderNeonTube(abs(dTri), 0.004, proPalette(0.90)) + proPalette(0.90) * flatFill(dTri) * 0.7;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HUD16_DATA_CAPSULES_WALL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  // Tilted 3D wall perspective grid of glowing cubic data pods
  float tiltX = max(1.15 + p.x * 0.45, 0.32);
  vec2 gp = vec2(p.x * 1.4, p.y) / tiltX;
  float scaleG = 6.0 + uScale * 6.0;
  vec2 grid = gp * scaleG + vec2(t * 0.85, 0.0);
  vec2 cid = floor(grid);
  vec2 f = fract(grid) - 0.5;

  float wipeWave = sin(cid.x * 0.42 - t * 2.8 + cid.y * 0.25);
  float activePod = smoothstep(-0.2, 0.5, wipeWave) * (0.45 + 0.55 * hash21(cid));
  float podSize = mix(0.22, 0.38, uThickness) * (0.7 + 0.3 * activePod);
  float dPod = sdRoundedBox(f, vec2(podSize), 0.05);
  vec2 gradP = normalize(f + 0.0001);

  vec3 cPod = proPalette(0.18 + hash21(cid) * 0.45);
  vec3 litPod = shadeBevelShape(dPod, gradP, 0.12, cPod * (0.35 + 0.85 * activePod), proPalette(0.75), 0.85);
  vec3 col = litPod * exp(-abs(p.x) * 0.35);
  col += cPod * exp(-max(dPod, 0.0) * 14.0) * activePod * 0.45;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HUD16_CIRCUIT_STARBURST = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec3 col = vec3(0.0);

  // Radial bifurcating circuit-tree starburst
  float w = mix(0.003, 0.009, uThickness);
  float branches = 8.0 + floor(uComplexity * 8.0);
  float rScaled = r / max(0.78 + uScale * 0.4, 0.2);

  for (int layer = 0; layer < 3; layer++) {
    float fl = float(layer);
    float mul = pow(2.0, fl);
    float segCount = branches * mul;
    float aShift = a + t * 0.15 * ((mod(fl, 2.0) < 0.5) ? 1.0 : -1.0);
    float secA = (fract(aShift * segCount / TAU) - 0.5) * (TAU / segCount);
    float rMin = fl * 0.24 + 0.06;
    float rMax = rMin + 0.26;
    float dBranch = max(abs(secA) * max(rScaled, 0.06), max(rMin - rScaled, rScaled - rMax));
    float dNode = sdCircle(vec2(secA * max(rScaled, 0.06), rScaled - rMax), 0.018);

    float pulse = 0.55 + 0.45 * sin(rScaled * 12.0 - t * 4.5 + fl * 1.2);
    vec3 cTrace = proPalette(0.2 + fl * 0.25);
    col += renderNeonTube(dBranch, w, cTrace) * pulse;
    col += proPalette(0.82) * flatFill(dNode) * (0.75 + 0.4 * uBeatPulse);
  }

  col += proPalette(0.55) * exp(-r * 8.0) * (0.65 + 0.35 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HUD16_HEX_ARMOR_BLADES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 col = proPalette(0.08) * 0.02;

  float blades = 6.0;
  float r = length(p);
  float openAmt = 0.22 + 0.10 * sin(t * 1.4) + 0.05 * uBeatPulse;
  float scaleK = 0.78 + uScale * 0.42;

  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float ang = fi * (TAU / blades) + t * 0.35;
    vec2 dir = vec2(cos(ang), sin(ang));
    vec2 bp = (p / max(scaleK, 0.2) - dir * openAmt) * rot2D(ang + 0.38);
    float dPlate = sdRoundedBox(bp, vec2(0.24, 0.095), 0.03);
    vec2 gPlate = normalize(bp + 0.0001);
    vec3 plateCol = shadeBevelShape(dPlate, gPlate, 0.038, vec3(0.22, 0.26, 0.34), proPalette(0.45 + fi * 0.08), 0.95);
    float trim = flatStroke(abs(dPlate + 0.015), 0.004);
    col += plateCol + proPalette(0.5 + fi * 0.08) * trim * 0.85;
  }

  // Central illuminated hex core
  float dHex = sdHexagon(p * rot2D(-t * 0.6), 0.14 + 0.025 * uBeatPulse);
  col += renderNeonTube(abs(dHex), mix(0.004, 0.01, uThickness), proPalette(0.85));
  col += proPalette(0.85) * exp(-r * 9.0) * 0.55;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK EQ16 (328..343): AUDIO EQ, OSCILOSCOPIOS, CUBOS OBSIDIANA Y COLUMNAS
// ============================================================================

const SHADER_EQ16_RING_OSCILLOSCOPE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.55;
  float r = length(p);
  float a = atan(p.y, p.x);
  float w = mix(0.004, 0.012, uThickness);
  vec3 col = vec3(0.0);

  // Live circular oscilloscope waveform
  float wave = sin(a * (6.0 + floor(uComplexity * 8.0)) + t * 4.5) * 0.055 * (0.5 + uAudioFFT.y * 1.4 + uBeatPulse * 0.5)
             + sin(a * 13.0 - t * 6.5) * 0.028 * (0.4 + uAudioFFT.z);
  float baseR = (0.36 + 0.12 * uScale);
  float dWave = abs(r - (baseR + wave));
  col += renderNeonTube(dWave, w, proPalette(0.24));

  // Inner concentric EQ radial bars
  float bars = 48.0;
  float bId = floor((a + PI) / TAU * bars);
  float bDist = abs(fract((a + PI) / TAU * bars) - 0.5);
  float bAmp = 0.05 + 0.14 * abs(sin(bId * 0.65 + t * 3.8)) * (0.55 + uAudioFFT.x * 1.2);
  float barMask = step(bDist, 0.28) * step(baseR + 0.07, r) * step(r, baseR + 0.07 + bAmp);
  col += proPalette(0.68 + bId * 0.02) * barMask * 0.92;

  // Symmetric horizontal spectrum bridge
  float hWave = sin(p.x * 18.0 - t * 6.0) * 0.06 * (0.4 + uAudioFFT.x + uBeatPulse * 0.4);
  float dBridge = abs(p.y - hWave);
  col += renderNeonTube(dBridge, w * 0.65, proPalette(0.85)) * step(abs(p.x), baseR * 0.85);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_EQ16_DIAMOND_LIGHTNING_EQ = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.52;
  float w = mix(0.0045, 0.014, uThickness);
  vec3 col = vec3(0.0);

  // Rotating beveled neon diamond frame
  float dSz = 0.42 + uScale * 0.18 + 0.03 * uBeatPulse;
  vec2 dp = p * rot2D(t * 0.25 + 0.12 * sin(t * 0.9));
  float dDia = sdDiamond(dp, dSz);
  col += renderNeonTube(abs(dDia), w, proPalette(0.22));
  col += renderNeonTube(abs(dDia + 0.075), w * 0.65, proPalette(0.52));

  // Crisp lightning oscilloscope filament across center
  float bolt = 0.0;
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    float fNoise = sin(p.x * (16.0 + fi * 11.0) + t * (5.5 + fi * 2.2)) * 0.055 * (1.0 - fi * 0.25)
                 + sin(p.x * 41.0 - t * 11.0 + fi) * 0.025 * (0.5 + uChaos + uAudioFFT.z);
    float ampGate = smoothstep(0.55, 0.05, abs(p.x));
    float dLine = abs(p.y - fNoise * ampGate * (0.65 + uBeatPulse * 0.7));
    col += renderNeonTube(dLine, w * (0.75 - fi * 0.18), proPalette(0.76 + fi * 0.08)) * smoothstep(0.65, 0.35, abs(p.x));
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_EQ16_SOLAR_STARBURST_EQ = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.5;
  float r = length(p);
  float a = atan(p.y, p.x);

  float rays = 64.0 + floor(uComplexity * 48.0);
  float rid = floor((a + PI) / TAU * rays);
  float rLocal = abs(fract((a + PI) / TAU * rays) - 0.5);

  float barW = mix(0.18, 0.36, uThickness);
  float amp = (0.28 + 0.45 * hash11(rid * 7.13 + floor(t * 6.0) * 0.0)) * (0.6 + 0.4 * abs(sin(rid * 0.45 + t * 3.8)));
  amp = mix(0.25, 0.85, amp) * (0.65 + uScale * 0.45 + uAudioFFT.x * 0.35);

  float coreR = 0.16 + 0.03 * uBeatPulse;
  float rayMask = smoothstep(barW, barW - 0.08, rLocal) * smoothstep(coreR, coreR + 0.015, r) * smoothstep(amp + 0.02, amp - 0.02, r);
  vec3 rayCol = proPalette(0.16 + rid * 0.015 + r * 0.35);

  vec3 col = rayCol * rayMask * (0.95 + 0.35 * uBeatPulse);
  col += rayCol * exp(-max(r - amp, 0.0) * 8.0) * smoothstep(barW + 0.08, barW - 0.05, rLocal) * step(coreR, r) * 0.35;
  // Crisp obsidian solar eclipse center
  col *= smoothstep(coreR - 0.01, coreR + 0.01, r);
  col += renderNeonTube(abs(r - coreR), 0.005, proPalette(0.88));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_EQ16_PYRAMID_LED_EQ = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.5;
  vec3 col = vec3(0.0);

  // Background vertical LED dot-matrix equalizer curtains
  float cols = 26.0 + floor(uScale * 18.0);
  vec2 g = vec2(p.x * cols * 0.5, p.y * cols * 0.5);
  vec2 cid = floor(g);
  vec2 f = fract(g) - 0.5;
  float colH = 3.0 + 7.0 * abs(sin(cid.x * 0.55 + t * 2.4)) * (0.6 + uAudioFFT.x * 0.8);
  float ledOn = step(abs(cid.y), colH);
  float dDot = sdCircle(f, mix(0.22, 0.34, uThickness));
  col += proPalette(0.55 + cid.x * 0.04) * flatFill(dDot) * ledOn * 0.58;

  // Center luminous EQ triangle pyramid
  float triSize = 0.36 + uScale * 0.16 + 0.04 * uBeatPulse;
  float w = mix(0.005, 0.014, uThickness);
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    float dTri = sdEquilateralTriangle(p + vec2(0.0, -0.05), triSize * (1.0 - fi * 0.24));
    col += renderNeonTube(abs(dTri), w * (1.0 - fi * 0.2), proPalette(0.14 + fi * 0.24));
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_EQ16_DUEL_TOWERS_EQ_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.5;
  vec3 col = vec3(0.0);

  // Twin facing 3D perspective EQ skyscraper walls closing cleanly toward center without bottom horizon line
  float depth = max(abs(p.x), 0.055);
  float side = sign(p.x);
  vec2 wallUV = vec2(0.45 / depth + t * 0.55, p.y / depth);
  vec2 g = vec2(wallUV.x * 4.5, wallUV.y * 12.0);
  vec2 cid = floor(g);
  vec2 f = fract(g) - 0.5;

  float eqAmp = 0.24 + 0.66 * abs(sin(cid.x * 0.85 - t * 2.6 + side * 1.4)) * (0.65 + uAudioFFT.x * 0.7);
  float litBar = step(abs(cid.y), eqAmp * 6.0);
  float dLed = sdRoundedBox(f, vec2(0.38, 0.32), 0.05);
  float fog = smoothstep(0.03, 0.22, abs(p.x)) * exp(-0.14 / depth);

  vec3 cWall = (side < 0.0) ? proPalette(0.22 + cid.x * 0.04) : proPalette(0.72 + cid.x * 0.04);
  col += cWall * flatFill(dLed) * litBar * fog * (0.95 + 0.35 * uBeatPulse);
  col += cWall * exp(-abs(dLed) * 10.0) * litBar * fog * 0.30;

  // Haz vertical sutil uniendo ambas torres (sin línea roja horizontal debajo)
  col += mix(proPalette(0.22), proPalette(0.72), 0.5 + 0.5 * sin(t)) * exp(-abs(p.x) * 16.0) * (0.28 + 0.16 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_EQ16_CYLINDER_DOME_EQ = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float curve = 1.0 - 0.28 * dot(p, p);
  vec2 cp = vec2(atan(p.x, 0.85) * 1.5, p.y / max(curve, 0.35));

  float bands = 18.0 + floor(uScale * 14.0);
  vec2 g = vec2(cp.x * bands * 0.5 + t * 0.6, cp.y * 14.0);
  vec2 cid = floor(g);
  vec2 f = fract(g) - 0.5;

  float specH = 1.5 + 4.8 * (0.5 + 0.5 * sin(cid.x * 0.6 + t * 3.1)) * (0.55 + uAudioFFT.x * 0.9 + uBeatPulse * 0.3);
  float inEq = step(abs(cid.y), specH);
  float dTile = sdRoundedBox(f, vec2(0.38, 0.36), 0.06);
  vec3 baseCol = proPalette(0.18 + abs(cid.y) * 0.08 + cid.x * 0.03);
  vec3 lit = shadeBevelShape(dTile, normalize(f + 0.0001), 0.12, baseCol, proPalette(0.85), 0.85);
  vec3 col = mix(baseCol * 0.08, lit * 1.1, inEq) * smoothstep(1.35, 0.25, length(p));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_EQ16_BIT_BLASTER_PYRAMID = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 col = vec3(0.0);

  // Stacked 3D perspective horizontal data-bar EQ pyramid
  float rows = 20.0 + floor(uComplexity * 16.0);
  float yIdx = floor((p.y + 0.85) * rows * 0.5);
  float yLocal = abs(fract((p.y + 0.85) * rows * 0.5) - 0.5);
  float pyramidHalfW = mix(0.75, 0.06, clamp((p.y + 0.8) / 1.6, 0.0, 1.0)) * (0.8 + uScale * 0.35);
  float jitterW = 0.14 * sin(yIdx * 1.7 + t * 4.2) * (0.5 + uAudioFFT.y + uBeatPulse * 0.4);
  float halfW = max(pyramidHalfW + jitterW, 0.03);

  float barMask = smoothstep(0.36, 0.24, yLocal) * smoothstep(halfW, halfW - 0.015, abs(p.x));
  vec3 cBar = proPalette(0.24 + yIdx * 0.04);
  col += cBar * barMask * (0.88 + 0.35 * uBeatPulse);

  // Sparkling side diamond bits flying off pyramid edges
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float side = (mod(fi, 2.0) < 0.5) ? 1.0 : -1.0;
    float bx = side * (0.42 + 0.35 * fract(fi * 0.37 + t * 0.4));
    float by = (fract(fi * 0.61 + 0.2) - 0.5) * 1.1;
    float dBit = sdDiamond(p - vec2(bx, by), 0.022 + 0.008 * uBeatPulse);
    col += proPalette(0.84) * flatFill(dBit) * 0.85;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_EQ16_OBSIDIAN_LED_CITY = `${COMMON_GLSL_HEADER}
float eq335_map(vec3 p, float t, out vec2 cid) {
  float pitch = mix(1.05, 0.68, uScale);
  cid = floor(p.xz / pitch + 0.5);
  vec2 q = p.xz - cid * pitch;
  float hHash = hash21(cid);
  float h = 0.8 + 2.2 * hHash + 0.35 * sin(t * 1.8 + hHash * TAU) + 0.25 * uBeatPulse;
  vec3 box = vec3(q.x, p.y + 1.2 - h * 0.5, q.y);
  return sdRoundBox3D(box, vec3(pitch * 0.36, h * 0.5, pitch * 0.36), 0.03);
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 ro = vec3(sin(t * 0.25) * 1.2, 2.2, t * 1.4);
  vec3 rd = normalize(vec3(p.x, p.y - 0.32, 1.55));

  float dist = 0.0;
  bool hit = false;
  vec2 cid = vec2(0.0);
  for (int i = 0; i < 64; i++) {
    float d = eq335_map(ro + rd * dist, t, cid);
    if (d < 0.004) { hit = true; break; }
    dist += d * 0.68;
    if (dist > 16.0) break;
  }

  vec3 col = proPalette(0.85) * 0.025;
  if (hit) {
    vec3 pos = ro + rd * dist;
    vec2 e = vec2(0.005, 0.0);
    vec2 c0;
    vec3 n = normalize(vec3(
      eq335_map(pos + e.xyy, t, c0) - eq335_map(pos - e.xyy, t, c0),
      eq335_map(pos + e.yxy, t, c0) - eq335_map(pos - e.yxy, t, c0),
      eq335_map(pos + e.yyx, t, c0) - eq335_map(pos - e.yyx, t, c0)
    ));
    vec3 obsidian = studioShade3D(n, rd, vec3(0.07, 0.08, 0.12), proPalette(0.88), 0.9);
    float slit = flatStroke(abs(fract(pos.x * 2.2) - 0.5) - 0.03, 0.025) + flatStroke(abs(fract(pos.y * 1.4 - t * 0.6) - 0.5), 0.02);
    vec3 neonSlit = proPalette(0.88 + hash21(cid) * 0.2) * slit * 0.85;
    col = mix(col, obsidian + neonSlit, exp(-dist * 0.095));
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_EQ16_OBSIDIAN_NEON_CUBE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 ro = vec3(0.0, 0.0, -3.2);
  vec3 rd = normalize(vec3(p, 1.65));
  float s = mix(0.68, 1.08, uScale);

  float dist = 0.0;
  bool hit = false;
  vec3 qHit = vec3(0.0);
  for (int i = 0; i < 56; i++) {
    vec3 q = ro + rd * dist;
    q = rot3Y(q, t * 0.62);
    q = rot3X(q, t * 0.44);
    float dMain = sdRoundBox3D(q, vec3(s), 0.06);
    float dSlit = min(min(abs(q.x), abs(q.y)), abs(q.z)) - 0.035;
    float d = max(dMain, -dSlit + 0.012);
    if (d < 0.0035) { hit = true; qHit = q; break; }
    dist += d * 0.75;
    if (dist > 7.0) break;
  }

  vec3 col = proPalette(0.55) * 0.02;
  if (hit) {
    vec3 n = normalize(sign(qHit) * smoothstep(vec3(s * 0.8), vec3(s), abs(qHit)));
    vec3 body = studioShade3D(n, rd, vec3(0.06, 0.07, 0.11), proPalette(0.45), 0.95);
    float edgeGap = min(min(abs(qHit.x), abs(qHit.y)), abs(qHit.z));
    float seam = exp(-edgeGap * 22.0);
    col = body + proPalette(0.42 + uBeatPulse * 0.15) * seam * (1.2 + 0.4 * uBeatPulse);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_EQ16_OBSIDIAN_CROSS_GRID = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec2 qp = p * rot2D(0.45 + 0.12 * sin(t * 0.4));
  float dens = 4.0 + floor(uScale * 5.5);
  vec2 g = qp * dens + vec2(t * 0.35, -t * 0.25);
  vec2 cid = floor(g);
  vec2 f = fract(g) - 0.5;

  // Monolitos obsidiana 3D biselados con reflejos metálicos cálidos/fríos
  float dCube = sdRoundedBox(f, vec2(0.415), 0.065);
  vec3 rimTint = (mod(cid.x + cid.y, 2.0) < 0.5) ? proPalette(0.16) : proPalette(0.58);
  vec3 cubeCol = shadeBevelShape(dCube, normalize(f + 0.0001), 0.13, vec3(0.06, 0.075, 0.12), rimTint, 0.96);
  float borderRim = exp(-abs(dCube) * 34.0) * 0.42;

  // Cruces de energía empotradas con máscara suave (sin step duro) y halo luminoso
  float crossD = min(abs(f.x), abs(f.y));
  float slitMask = 1.0 - smoothstep(0.28, 0.37, max(abs(f.x), abs(f.y)));
  float w = mix(0.022, 0.056, uThickness);
  float pulse = 0.52 + 0.48 * sin(cid.x * 0.8 + cid.y * 0.6 - t * 3.2);
  vec3 slitCol = (mod(cid.x + cid.y, 2.0) < 0.5) ? proPalette(0.32) : proPalette(0.84);
  float crossGlow = exp(-crossD * 14.0) * 0.52 + flatStroke(crossD, w) * 0.95;
  vec3 col = cubeCol + rimTint * borderRim * 0.55 + slitCol * crossGlow * slitMask * pulse * (0.95 + 0.42 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_EQ16_VACUUM_TUBE_PLASMA = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.52;
  float tubes = 4.0 + floor(uScale * 6.0);
  float tx = p.x * tubes * 0.5;
  float tid = floor(tx + 0.5);
  float fx = tx - tid;

  // Dark glass vacuum tube housing
  float dGlass = abs(fx) - 0.34;
  float glassShade = flatFill(dGlass) * (0.12 + 0.22 * pow(max(abs(fx) / 0.34, 0.0001), 3.0));
  vec3 col = vec3(0.16, 0.22, 0.32) * glassShade;

  // Wiggling electric plasma bolt inside each glass column
  float boltX = sin(p.y * (8.0 + tid * 1.3) + t * 5.2 + tid) * 0.14 * (0.4 + uChaos + uAudioFFT.z)
              + sin(p.y * 23.0 - t * 9.0 + tid * 2.1) * 0.05;
  float dBolt = abs(fx - boltX);
  float w = mix(0.025, 0.075, uThickness);
  vec3 cPlasma = proPalette(0.22 + tid * 0.14);
  col += renderNeonTube(dBolt, w, cPlasma) * (0.9 + 0.35 * uBeatPulse) * step(abs(fx), 0.36);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_EQ16_DISCO_CUBES_TUNNEL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float r = max(length(p), 0.04);
  float a = atan(p.y, p.x);

  // Deep 3D perspective corridor of multicolored outlined cubes
  float zFlow = 0.65 / r + t * 1.4;
  float segs = 8.0 + floor(uComplexity * 6.0);
  vec2 g = vec2((a + PI) / TAU * segs, zFlow);
  vec2 cid = floor(g);
  vec2 f = fract(g) - 0.5;

  float dCube = sdRoundedBox(f, vec2(0.36), 0.05);
  float w = mix(0.03, 0.08, uThickness);
  vec3 cTile = proPalette(0.15 + hash21(cid) * 0.72);
  float glowRing = renderNeonTube(abs(dCube), w, cTile).r;
  float coreGlow = flatFill(dCube + 0.12) * 0.18;
  float depthFade = smoothstep(0.06, 0.28, r);

  vec3 col = cTile * (glowRing + coreGlow) * depthFade * (0.88 + 0.35 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_EQ16_LED_CURTAIN_AMBER = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float dens = 16.0 + floor(uScale * 16.0);
  float waveY = p.y + 0.16 * sin(p.x * 3.5 + t * 1.8) + 0.08 * cos(p.x * 6.5 - t * 2.4);
  vec2 g = vec2(p.x * dens * 0.5, waveY * dens * 0.5);
  vec2 cid = floor(g);
  vec2 f = fract(g) - 0.5;

  float pulse = 0.45 + 0.55 * sin(cid.x * 0.45 - t * 3.2 + sin(cid.y * 0.5));
  float dotR = mix(0.18, 0.32, uThickness) * (0.65 + 0.35 * pulse);
  float dDot = sdCircle(f, dotR);
  vec3 cAmber = mix(proPalette(0.10), vec3(1.0, 0.68, 0.22), 0.45);
  vec3 col = cAmber * (flatFill(dDot) + exp(-max(dDot, 0.0) * 10.0) * 0.42) * pulse * (0.9 + 0.3 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_EQ16_LED_RAIN_MATRIX = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.56;
  float cols = 18.0 + floor(uScale * 16.0);
  vec2 g = p * cols * 0.5;
  vec2 cid = floor(g);
  vec2 f = fract(g) - 0.5;

  float colSeed = hash11(cid.x * 17.3);
  float rainPhase = fract(cid.y * 0.09 + t * (0.45 + colSeed * 0.65) + colSeed * 5.0);
  float trail = pow(max(1.0 - rainPhase, 0.0001), 2.6);
  float headBoost = smoothstep(0.08, 0.0, rainPhase) * 0.85;

  float dDot = sdCircle(f, mix(0.18, 0.32, uThickness));
  vec3 cGold = mix(proPalette(0.14), vec3(1.0, 0.82, 0.28), 0.4);
  vec3 col = cGold * flatFill(dDot) * (trail * 0.9 + headBoost) * (0.9 + 0.3 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_EQ16_GODRAY_CUBES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float r = max(length(p), 0.001);
  float a = atan(p.y, p.x);

  // Volumetric radial god-rays from center
  float rays = 0.5 + 0.5 * sin(a * 14.0 + t * 0.8) * cos(a * 7.0 - t * 0.5);
  vec3 bgRays = proPalette(0.24 + rays * 0.32) * (0.35 + 0.65 * rays) * exp(-r * 1.15) * (0.85 + 0.45 * uBeatPulse);

  // Floating silhouette cubes occluding god-rays with sharp rim highlight
  float occ = 0.0;
  float rim = 0.0;
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float ang = fi * 1.0472 + t * 0.28;
    vec2 cp = vec2(cos(ang), sin(ang)) * (0.28 + 0.22 * sin(t * 0.6 + fi)) * (0.8 + uScale * 0.35);
    vec2 q = (p - cp) * rot2D(t * 0.5 + fi);
    float dBox = sdRoundedBox(q, vec2(0.075 + 0.025 * mod(fi, 2.0)), 0.015);
    occ = max(occ, flatFill(dBox));
    rim = max(rim, flatStroke(abs(dBox), 0.006));
  }

  vec3 col = bgRays * (1.0 - occ * 0.92) + proPalette(0.85) * rim * 0.85;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_EQ16_OCTA_BLUEPRINT_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;

  // Etched hexagonal blueprint floor grid in background
  vec2 bp = p * (4.0 + uScale * 4.0) * rot2D(0.18);
  vec2 r = vec2(1.0, 1.7320508);
  vec2 h = r * 0.5;
  vec2 a = mod(bp, r) - h;
  vec2 b = mod(bp - h, r) - h;
  vec2 gv = (dot(a, a) < dot(b, b)) ? a : b;
  float hexWire = flatStroke(abs(sdHexagon(gv, 0.45)), 0.035);
  vec3 col = proPalette(0.48) * hexWire * 0.42;

  // Raymarched metallic crystal octahedron hovering above blueprint
  vec3 ro = vec3(0.0, 0.0, -3.0);
  vec3 rd = normalize(vec3(p, 1.65));
  float s = mix(0.68, 1.08, uScale);
  float dist = 0.0;
  bool hit = false;
  for (int i = 0; i < 48; i++) {
    vec3 q = ro + rd * dist;
    q = rot3Y(q, t * 0.7);
    q = rot3X(q, t * 0.45);
    float d = sdCrystalOcta3D(q, s);
    if (d < 0.0035) { hit = true; break; }
    dist += d * 0.78;
    if (dist > 6.5) break;
  }

  if (hit) {
    vec3 pos = ro + rd * dist;
    vec3 q = rot3X(rot3Y(pos, t * 0.7), t * 0.45);
    vec3 n = normalize(sign(q));
    col = mix(col, studioShade3D(n, rd, vec3(0.70, 0.76, 0.86), proPalette(0.48), 0.95), 0.92);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

export const EXTRA_SHADERS_HUD_EQ = [
  // BANK HUD16 (312..327)
  SHADER_HUD16_ORBITAL_RADAR,
  SHADER_HUD16_DNA_REACTOR_DIAL,
  SHADER_HUD16_GLITCH_ICOSPHERE_3D,
  SHADER_HUD16_ISO_HEX_CUBE_HUD,
  SHADER_HUD16_OPTICAL_BUBBLES,
  SHADER_HUD16_PLASMA_CRYSTAL_ORB,
  SHADER_HUD16_DIAMOND_READOUT,
  SHADER_HUD16_STAIRCASE_PIXEL_NEON,
  SHADER_HUD16_TAGI_RADAR_TURBINE,
  SHADER_HUD16_XRAD_MECHA_ENGINE,
  SHADER_HUD16_TURNTABLE_HUD_3D,
  SHADER_HUD16_COLOSSEUM_TURBINE_3D,
  SHADER_HUD16_ORBITAL_DATA_PULSE,
  SHADER_HUD16_DATA_CAPSULES_WALL,
  SHADER_HUD16_CIRCUIT_STARBURST,
  SHADER_HUD16_HEX_ARMOR_BLADES,
  // BANK EQ16 (328..343)
  SHADER_EQ16_RING_OSCILLOSCOPE,
  SHADER_EQ16_DIAMOND_LIGHTNING_EQ,
  SHADER_EQ16_SOLAR_STARBURST_EQ,
  SHADER_EQ16_PYRAMID_LED_EQ,
  SHADER_EQ16_DUEL_TOWERS_EQ_3D,
  SHADER_EQ16_CYLINDER_DOME_EQ,
  SHADER_EQ16_BIT_BLASTER_PYRAMID,
  SHADER_EQ16_OBSIDIAN_LED_CITY,
  SHADER_EQ16_OBSIDIAN_NEON_CUBE,
  SHADER_EQ16_OBSIDIAN_CROSS_GRID,
  SHADER_EQ16_VACUUM_TUBE_PLASMA,
  SHADER_EQ16_DISCO_CUBES_TUNNEL,
  SHADER_EQ16_LED_CURTAIN_AMBER,
  SHADER_EQ16_LED_RAIN_MATRIX,
  SHADER_EQ16_GODRAY_CUBES,
  SHADER_EQ16_OCTA_BLUEPRINT_3D
];
