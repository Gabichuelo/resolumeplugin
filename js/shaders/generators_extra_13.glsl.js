/**
 * AETHER-VJ: Extra Shaders Pack 13 — Mega-Banks AUD16 & SPH16 (Indices 504..535)
 *   - BANK AUD16 (504..519) [AUD16]: Subwoofers 3D, VU Meters, Engranajes & Bobinas Tesla (16)
 *   - BANK SPH16 (520..535) [SPH16]: Esferas Disco, Bolas de Cristal, Voxels & Geodésicas (16)
 */

import { COMMON_GLSL_HEADER } from './common.glsl.js';

// ============================================================================
// BANK AUD16 (504..519): SUBWOOFERS 3D, VU METERS, ENGRANAJES & BOBINAS TESLA
// ============================================================================

const SHADER_AUD16_DODECA_SUBWOOFER = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float s = 0.44 + 0.14 * uScale;
  vec2 qp = p * rot2D(sin(t * 0.4) * 0.25);

  float dHex = sdHexagon(qp, s);
  vec3 cDome = mix(vec3(0.14, 0.28, 0.72), proPalette(0.48), 0.35);
  vec3 col = shadeBevelShape(dHex, normalize(qp + 0.0001), 0.08, cDome, proPalette(0.46), 0.92);

  // Pulsing circular speaker cones inlaid across dodecahedron face
  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    vec2 cPos = (i == 0) ? vec2(0.0) : vec2(cos(fi * 2.0944 + t * 0.3), sin(fi * 2.0944 + t * 0.3)) * (0.22 * s / 0.44);
    float beatBump = 1.0 + 0.12 * uBeatPulse + 0.12 * uAudioFFT.x;
    float dCone = sdCircle(qp - cPos, 0.085 * beatBump);
    col = mix(col, shadeBevelShape(dCone, normalize(qp - cPos + 0.0001), 0.03, vec3(0.08, 0.10, 0.14), proPalette(0.46), 0.95), flatFill(dCone));
    col += renderNeonTube(abs(dCone + 0.025), 0.0035, proPalette(0.46)) * 0.85;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_AUD16_CRIMSON_SUB_RING = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float r = length(p);
  float a = atan(p.y, p.x);
  float w = mix(0.005, 0.016, uThickness);
  vec3 cRed = mix(vec3(0.98, 0.10, 0.14), proPalette(0.90), 0.3);
  vec3 col = vec3(0.0);

  // Concentric pulsing subwoofer ring
  float beatR = (0.34 + 0.1 * uScale) * (1.0 + 0.06 * uBeatPulse + 0.08 * uAudioFFT.x);
  col += renderNeonTube(abs(r - beatR), w * 1.4, cRed);
  col += renderNeonTube(abs(r - beatR * 0.62), w * 0.9, cRed) * 0.75;

  // Radial waveform tick ring outside woofer
  float wave = sin(a * 32.0 + t * 4.5) * 0.035 * (0.4 + uAudioFFT.y + uBeatPulse * 0.5);
  col += renderNeonTube(abs(r - (beatR + 0.14 + wave)), w * 0.55, proPalette(0.92)) * 0.85;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_AUD16_SUBS_PLASMA_WAVE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.50;
  vec3 col = vec3(0.0);
  float w = mix(0.0035, 0.011, uThickness);

  // Symmetric row of 4 glowing subwoofer cones
  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    float x = (fi - 1.5) * 0.42;
    float dSub = abs(length(p - vec2(x, 0.0)) - (0.14 + 0.025 * uBeatPulse));
    col += renderNeonTube(dSub, w, proPalette(0.46 + fi * 0.08));
    col += renderNeonTube(abs(dSub - 0.045), w * 0.6, proPalette(0.84)) * 0.7;
  }

  // Live oscilloscope plasma waveform across speakers
  float wave = 0.11 * sin(p.x * 16.0 - t * 6.5) * (0.5 + uAudioFFT.x + uBeatPulse * 0.5)
             + 0.04 * cos(p.x * 35.0 + t * 9.0) * (0.4 + uAudioFFT.z);
  col += renderNeonTube(abs(p.y - wave), w * 0.85, proPalette(0.86));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_AUD16_CHROME_SUB_EQ = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  vec3 col = vec3(0.0);

  // Horizontal bright cyan EQ bars on both sides
  float row = floor((p.y + 0.85) * 14.0);
  float fY = abs(fract((p.y + 0.85) * 14.0) - 0.5);
  float barLen = 0.25 + 0.35 * abs(sin(row * 0.9 - t * 3.2)) * (0.5 + uAudioFFT.x);
  float sideEq = step(0.42, abs(p.x)) * step(abs(p.x), 0.42 + barLen) * flatFill(fY - 0.32);
  col += proPalette(0.46) * sideEq * 0.9;

  // Central brushed-steel industrial subwoofer cone
  float r = length(p);
  float subR = (0.36 + 0.08 * uScale) * (1.0 + 0.06 * uBeatPulse);
  float dRing = sdCircle(p, subR);
  col = mix(col, shadeBevelShape(dRing, normalize(p + 0.0001), 0.09, vec3(0.22, 0.25, 0.30), proPalette(0.46), 0.95), flatFill(dRing));
  float dDustCap = sdCircle(p, subR * 0.38);
  col = mix(col, shadeBevelShape(dDustCap, normalize(p + 0.0001), 0.08, vec3(0.08, 0.10, 0.14), vec3(0.85), 0.95), flatFill(dDustCap));
  col += renderNeonTube(abs(r - subR * 0.72), 0.004, proPalette(0.46));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_AUD16_GOLD_CONE_SPIKES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float r = length(p);
  float a = atan(p.y, p.x);

  float coneR = 0.30 + 0.08 * uScale + 0.03 * uBeatPulse;
  float spikes = 0.08 + 0.18 * abs(sin(a * (24.0 + floor(uComplexity * 16.0)) + t * 3.0)) * (0.55 + uAudioFFT.x);
  float dSpikes = abs(r - (coneR + 0.12 + spikes));
  vec3 cGold = mix(vec3(0.98, 0.84, 0.14), proPalette(0.14), 0.3);

  vec3 col = shadeBevelShape(sdCircle(p, coneR * 0.65), normalize(p + 0.0001), 0.12, cGold, vec3(1.0), 0.95);
  col += renderNeonTube(abs(r - coneR), 0.006, cGold);
  col += renderNeonTube(dSpikes, 0.0045, proPalette(0.12)) * step(coneR + 0.06, r);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_AUD16_VUMETER_NEON = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.55;
  vec2 vp = p - vec2(0.0, -0.35);
  float r = length(vp);
  float a = atan(vp.y, vp.x);
  float w = mix(0.004, 0.012, uThickness);
  vec3 cVu = mix(vec3(0.96, 0.18, 0.86), proPalette(0.84), 0.35);
  vec3 col = cVu * 0.12 * (1.0 - smoothstep(0.15, 0.95, length(p)));

  // Scale arc & calibrated tick marks
  float arcMask = step(0.85, a) * step(a, 2.29);
  float ticks = (1.0 - smoothstep(0.04, 0.18, abs(fract((a - 0.85) * 14.0) - 0.5)));
  col += renderNeonTube(abs(r - 0.82), w, cVu) * arcMask;
  col += cVu * ticks * step(0.76, r) * step(r, 0.88) * arcMask * 0.85;

  // Swinging analog VU needle driven by bass & beat
  float level = clamp(0.28 + 0.45 * abs(sin(t * 2.8)) + 0.38 * uAudioFFT.x + 0.25 * uBeatPulse, 0.0, 1.0);
  float needleA = mix(2.22, 0.92, level);
  vec2 nTip = vec2(cos(needleA), sin(needleA)) * 0.84;
  float dNeedle = sdSegment(vp, vec2(0.0), nTip);
  col += renderNeonTube(dNeedle, w * 1.1, proPalette(0.12));

  float dFrame = abs(sdRoundedBox(p, vec2(0.78, 0.54), 0.06));
  col += renderNeonTube(dFrame, w, cVu) * 0.75;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_AUD16_QUAD_VUMETERS_BLUE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.56;
  vec2 g = p * 2.0;
  vec2 cid = floor(g);
  vec2 f = fract(g) - 0.5;
  vec3 cBlue = mix(vec3(0.18, 0.56, 1.0), proPalette(0.48), 0.35);

  vec2 vp = f - vec2(0.0, -0.22);
  float r = length(vp);
  float a = atan(vp.y, vp.x);
  float arcMask = step(0.8, a) * step(a, 2.34);
  float level = clamp(0.3 + 0.45 * abs(sin(t * 2.6 + hash21(cid) * 6.0)) + 0.35 * uAudioFFT.x, 0.0, 1.0);
  float needleA = mix(2.25, 0.88, level);
  float dNeedle = sdSegment(vp, vec2(0.0), vec2(cos(needleA), sin(needleA)) * 0.48);

  float dBezel = abs(sdRoundedBox(f, vec2(0.44, 0.38), 0.05));
  vec3 col = renderNeonTube(abs(r - 0.46), 0.01, cBlue) * arcMask * 0.8;
  col += renderNeonTube(dNeedle, 0.012, proPalette(0.14));
  col += renderNeonTube(dBezel, 0.012, cBlue) * 0.75;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_AUD16_SPEAKER_LED_TOWERS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.5;
  float cols = 5.0 + floor(uScale * 4.0);
  float tx = p.x * cols * 0.5;
  float tid = floor(tx + 0.5);
  float fx = tx - tid;

  float rowY = fract(p.y * 4.0 + t * 0.35 * ((mod(tid, 2.0) < 0.5) ? 1.0 : -1.0)) - 0.5;
  float dCab = abs(fx) - 0.36;
  float dDriver = sdCircle(vec2(fx, rowY), 0.24 + 0.04 * uBeatPulse);
  vec3 cTower = (mod(tid, 2.0) < 0.5) ? proPalette(0.46) : proPalette(0.86);

  vec3 col = vec3(0.08, 0.09, 0.14) * flatFill(dCab);
  col += renderNeonTube(abs(dDriver), 0.025, cTower) * flatFill(dCab);
  col += cTower * flatFill(dDriver + 0.1) * 0.55;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_AUD16_TECHNO_GEARS_3D = `${COMMON_GLSL_HEADER}
float aud512_gear(vec2 p, float r, float teeth, float rot) {
  float pr = length(p);
  float a = atan(p.y, p.x) + rot;
  float gearTooth = smoothstep(-0.2, 0.2, sin(a * teeth)) * 0.045;
  float dOuter = pr - (r + gearTooth);
  float dInner = (r * 0.38) - pr;
  return max(dOuter, dInner);
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 col = vec3(0.0);

  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    vec2 center = vec2((mod(fi, 2.0) - 0.5) * 0.55, (floor(fi * 0.5) - 0.5) * 0.48);
    float dir = (mod(fi, 2.0) < 0.5) ? 1.0 : -1.0;
    float dG = aud512_gear(p - center, 0.26 + 0.05 * uScale, 12.0 + floor(uComplexity * 6.0), t * dir);
    vec3 cGear = mix(vec3(0.42, 0.54, 0.72), proPalette(0.18 + fi * 0.2), 0.52);
    col += shadeBevelShape(dG, normalize(p - center + 0.0001), 0.035, cGear, proPalette(0.84), 0.95);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_AUD16_STEEL_CLOCKWORK_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 col = vec3(0.0);

  for (int i = 0; i < 5; i++) {
    float fi = float(i);
    vec2 c = vec2(cos(fi * 1.2566), sin(fi * 1.2566)) * 0.36;
    vec2 q = p - c;
    float r = length(q);
    float a = atan(q.y, q.x) + t * ((mod(fi, 2.0) < 0.5) ? 0.65 : -0.65);
    float teeth = 0.04 * step(0.0, sin(a * 14.0));
    float dG = max(r - (0.24 + teeth + 0.04 * uScale), 0.09 - r);
    col = mix(col, shadeBevelShape(dG, normalize(q + 0.0001), 0.03, vec3(0.68, 0.72, 0.78), vec3(0.95), 0.96), flatFill(dG));
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_AUD16_TESLA_COIL_ARCS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.56;
  vec2 sp = vec2(abs(p.x), p.y);
  vec3 col = vec3(0.0);

  // Industrial chrome Tesla coil towers
  float dTower = abs(sp.x - 0.52) - 0.14;
  float ribs = 0.65 + 0.35 * sin(p.y * 28.0);
  col += shadeBevelShape(dTower, vec2(sign(sp.x - 0.52), 0.0), 0.08, vec3(0.32, 0.38, 0.46) * ribs, proPalette(0.48), 0.95);

  // High-voltage electric lightning arcs jumping between towers
  float w = mix(0.004, 0.012, uThickness);
  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    float yOff = (fi - 1.5) * 0.34;
    float arcWave = sin(p.x * 18.0 + t * 9.0 + fi) * 0.06 + snoise2D(vec2(p.x * 12.0, t * 7.0 + fi)) * (0.04 + 0.04 * uAudioFFT.z);
    float dArc = abs(p.y - (yOff + arcWave));
    col += renderNeonTube(dArc, w, proPalette(0.46)) * step(abs(p.x), 0.52) * (0.9 + 0.4 * uBeatPulse);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_AUD16_TESLA_PULSE_CHAMBER = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.52;
  float r = length(p);
  float w = mix(0.004, 0.012, uThickness);

  // Concentric circular mechanical housings
  vec3 col = vec3(0.0);
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    float rad = (0.28 + fi * 0.18) * (0.8 + uScale * 0.32);
    float dRing = abs(r - rad) - 0.025;
    col += shadeBevelShape(dRing, normalize(p + 0.0001), 0.02, vec3(0.24, 0.30, 0.40), proPalette(0.46), 0.92);
    col += renderNeonTube(abs(dRing), w * 0.6, proPalette(0.48)) * 0.7;
  }

  // Horizontal blue plasma arcs pulsing across center
  float bolt = 0.05 * sin(p.x * 24.0 - t * 11.0) * (0.5 + uBeatPulse);
  col += renderNeonTube(abs(p.y - bolt), w, proPalette(0.46)) * step(abs(p.x), 0.75);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_AUD16_LED_SONAR_MATRIX = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float dens = 22.0 + floor(uScale * 18.0);
  vec2 g = p * dens * 0.5;
  vec2 cid = floor(g);
  vec2 f = fract(g) - 0.5;
  vec2 wc = (cid + 0.5) / (dens * 0.5);

  float r = length(wc);
  float sonar = (1.0 - smoothstep(0.03, 0.18, abs(fract(r * 2.8 - t * 0.65) - 0.5))) + (1.0 - smoothstep(0.01, 0.04, abs(r - 0.32)));
  float dDot = sdCircle(f, mix(0.22, 0.34, uThickness));
  vec3 cSonar = mix(vec3(0.75, 0.96, 1.0), proPalette(0.46), 0.35);
  vec3 col = cSonar * flatFill(dDot) * clamp(sonar, 0.0, 1.2) * (0.9 + 0.3 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_AUD16_RAINBOW_CRT_GRID = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float barrel = 1.0 - 0.18 * dot(p, p);
  vec2 cp = p / max(barrel, 0.35);
  vec2 g = cp * vec2(8.0 + uScale * 8.0, 10.0) + vec2(0.0, t * 0.6);
  vec2 f = abs(fract(g) - 0.5);
  float dLine = min(f.x, f.y);
  float w = mix(0.02, 0.06, uThickness);
  vec3 cRainbow = iqPalette(cp.y * 0.65 + t * 0.12);
  vec3 col = renderNeonTube(dLine, w, mix(cRainbow, proPalette(0.48), 0.22));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_AUD16_VIOLET_TURBINE_HOOPS = `${COMMON_GLSL_HEADER}
float aud518_map(vec3 p, float t) {
  float d = 10.0;
  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    vec3 q = rot3Y(p, t * (0.4 + fi * 0.14) + fi * 0.78);
    q = rot3X(q, t * 0.35 - fi * 0.52);
    float torus = length(vec2(length(q.xy) - (0.46 + fi * 0.14), q.z)) - 0.055;
    d = min(d, torus);
  }
  return d;
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 ro = vec3(0.0, 0.0, -3.1);
  vec3 rd = normalize(vec3(p, 1.6));

  float dist = 0.0;
  bool hit = false;
  for (int i = 0; i < 56; i++) {
    float d = aud518_map(ro + rd * dist, t);
    if (d < 0.004) { hit = true; break; }
    dist += d * 0.7;
    if (dist > 7.0) break;
  }

  vec3 col = proPalette(0.76) * 0.03;
  if (hit) {
    vec3 pos = ro + rd * dist;
    vec2 e = vec2(0.005, 0.0);
    vec3 n = normalize(vec3(
      aud518_map(pos + e.xyy, t) - aud518_map(pos - e.xyy, t),
      aud518_map(pos + e.yxy, t) - aud518_map(pos - e.yxy, t),
      aud518_map(pos + e.yyx, t) - aud518_map(pos - e.yyx, t)
    ));
    col = studioShade3D(n, rd, proPalette(0.74), vec3(0.95), 0.94);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_AUD16_SPIRAL_PISTON_SILVER = `${COMMON_GLSL_HEADER}
float aud519_map(vec3 p, float t) {
  vec3 q = rot3Y(rot3X(p, 0.48), -0.58);
  float rep = 0.34;
  float idx = floor(q.z / rep + 0.5);
  vec3 rq = vec3(q.xy, q.z - idx * rep);
  float rad = 0.36 + 0.14 * sin(idx * 0.55 - t * 2.2);
  float disc = max(length(rq.xy) - rad, abs(rq.z) - 0.055);
  float bore = 0.14 - length(rq.xy);
  return max(disc, bore) * 0.8;
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 ro = vec3(0.0, 0.0, -3.0);
  vec3 rd = normalize(vec3(p, 1.55));

  float dist = 0.0;
  bool hit = false;
  for (int i = 0; i < 60; i++) {
    float d = aud519_map(ro + rd * dist, t);
    if (d < 0.004) { hit = true; break; }
    dist += d * 0.72;
    if (dist > 8.5) break;
  }

  vec3 col = proPalette(0.76) * 0.03;
  if (hit) {
    vec3 pos = ro + rd * dist;
    vec2 e = vec2(0.005, 0.0);
    vec3 n = normalize(vec3(
      aud519_map(pos + e.xyy, t) - aud519_map(pos - e.xyy, t),
      aud519_map(pos + e.yxy, t) - aud519_map(pos - e.yxy, t),
      aud519_map(pos + e.yyx, t) - aud519_map(pos - e.yyx, t)
    ));
    col = mix(col, studioShade3D(n, rd, vec3(0.82, 0.85, 0.90), proPalette(0.84), 0.95), exp(-dist * 0.12));
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK SPH16 (520..535): ESFERAS DISCO, BOLAS DE CRISTAL, VOXELS & GEODÉSICAS
// ============================================================================

const SHADER_SPH16_STAINED_GLASS_GLOBE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float R = 0.42 + 0.14 * uScale;
  float r = length(p);
  vec3 col = vec3(0.0);

  if (r <= R) {
    float z = sqrt(max(R * R - r * r, 0.0001));
    vec3 n = normalize(vec3(p, z));
    float lon = atan(n.x, n.z) + t * 0.75;
    float lat = asin(clamp(n.y, -0.999, 0.999));
    vec2 sp = vec2(lon / TAU * 14.0, lat / PI * 7.0);
    vec2 cid = floor(sp);
    vec2 f = fract(sp) - 0.5;
    float triMask = step(0.05, min(abs(f.x - 0.5), min(abs(f.y - 0.5), abs(f.x + f.y) * 0.5)));
    vec3 cTile = proPalette(0.14 + hash21(cid) * 0.78);
    col = cTile * triMask * (0.45 + 0.75 * max(n.z, 0.0)) * (0.95 + 0.35 * uBeatPulse);
  }
  col += renderNeonTube(abs(r - R), 0.004, proPalette(0.84)) * 0.55;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SPH16_MIRRORBALL_HUD_FRAMES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float R = 0.34 + 0.12 * uScale;
  float r = length(p);
  vec3 col = vec3(0.0);

  if (r <= R) {
    float z = sqrt(max(R * R - r * r, 0.0001));
    vec3 n = normalize(vec3(p, z));
    float lon = atan(n.x, n.z) + t * 0.85;
    float lat = asin(clamp(n.y, -0.999, 0.999));
    vec2 tile = fract(vec2(lon / TAU * 18.0, lat / PI * 9.0)) - 0.5;
    float facet = flatFill(sdRoundedBox(tile, vec2(0.42), 0.04));
    vec3 cBlue = mix(vec3(0.16, 0.48, 0.98), proPalette(0.48), 0.35);
    col = studioShade3D(n, vec3(0.0, 0.0, -1.0), cBlue * facet, vec3(0.95), 0.95);
  }

  float w = mix(0.004, 0.011, uThickness);
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float ang = fi * TAU / 6.0 + t * 0.45;
    vec2 fp = (p - vec2(cos(ang), sin(ang)) * (R + 0.24)) * rot2D(ang);
    col += renderNeonTube(abs(sdSquare(fp, 0.065)), w, proPalette(0.48 + fi * 0.08));
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SPH16_DISCO_SPIRAL_FLOOR = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float tilt = max(0.95 - p.y * 0.65, 0.18);
  vec2 gp = vec2(p.x / tilt, (p.y + 0.3) / tilt);
  float r = length(gp);
  float a = atan(gp.y, gp.x);

  float spiral = r * (14.0 + uScale * 10.0) - a * 2.0 / TAU * 6.0 - t * 2.2;
  vec2 f = vec2(fract(spiral) - 0.5, fract((a + PI) / TAU * 48.0) - 0.5);
  float dDot = sdCircle(f, mix(0.2, 0.36, uThickness));
  vec3 cCyan = mix(vec3(0.18, 0.90, 0.98), proPalette(0.46), 0.35);
  vec3 col = cCyan * flatFill(dDot) * exp(-r * 0.45) * (0.95 + 0.3 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SPH16_SPIKED_MIRRORBALL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float r = length(p);
  float a = atan(p.y, p.x);

  // Volumetric blue god-rays behind mirrorball
  float rays = 0.45 + 0.55 * sin(a * 14.0 + t * 0.9);
  vec3 col = proPalette(0.46) * rays * exp(-r * 1.45) * (0.85 + 0.4 * uBeatPulse);

  // Spiked crown silhouette + center mirrorball mosaic
  float spikeR = 0.38 + 0.14 * abs(sin(a * 16.0 - t * 0.8));
  float dSpike = r - spikeR;
  float R = 0.28 + 0.08 * uScale;
  if (r <= R) {
    float z = sqrt(max(R * R - r * r, 0.0001));
    vec3 n = normalize(vec3(p, z));
    vec2 tile = fract(vec2(atan(n.x, n.z) / TAU * 16.0 + t * 0.6, asin(clamp(n.y, -0.999, 0.999)) / PI * 8.0)) - 0.5;
    float mir = flatFill(sdRoundedBox(tile, vec2(0.4), 0.04));
    col = mix(col, studioShade3D(n, vec3(0.0, 0.0, -1.0), vec3(0.75, 0.82, 0.96) * mir, proPalette(0.48), 0.95), 0.98);
  } else if (dSpike < 0.0) {
    col = mix(col, vec3(0.28, 0.36, 0.52) * (0.5 + 0.5 * cos(a * 16.0)), 0.85);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SPH16_BULB_COLUMNS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float cols = 6.0 + floor(uScale * 4.0);
  vec2 g = p * cols * 0.5 + vec2(0.0, t * 0.55);
  vec2 cid = floor(g);
  vec2 f = fract(g) - 0.5;

  float rBulb = mix(0.28, 0.42, uThickness);
  float dB = sdCircle(f, rBulb);
  float h = hash21(cid);
  float glow = 0.45 + 0.55 * sin(t * 2.4 + h * TAU);
  vec3 cBulb = proPalette(0.12 + h * 0.78);
  vec3 col = shadeBevelShape(dB, normalize(f + 0.0001), rBulb * 0.7, cBulb * glow, vec3(1.0), 1.0);
  col += cBulb * exp(-max(dB, 0.0) * 14.0) * glow * 0.35;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SPH16_DISCO_BULB_DNA = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.50;
  vec3 col = vec3(0.0);

  for (int i = 0; i < 16; i++) {
    float fi = float(i);
    float x = mix(-0.78, 0.78, fi / 15.0);
    float ph = fi * 0.52 - t * 2.2;
    for (int s = 0; s < 2; s++) {
      float fs = float(s);
      float sgn = (s == 0) ? 1.0 : -1.0;
      float y = sgn * 0.28 * sin(ph);
      float z = 0.65 + 0.35 * cos(ph) * sgn;
      float rad = mix(0.032, 0.056, z) * (0.85 + 0.25 * uThickness);
      float dBulb = sdCircle(p - vec2(x, y), rad);
      vec3 cB = proPalette(0.12 + fi * 0.06 + fs * 0.4);
      vec3 lit = shadeBevelShape(dBulb, normalize(p - vec2(x, y) + 0.0001), rad * 0.7, cB, vec3(1.0), 1.0);
      col += lit + cB * exp(-max(dBulb, 0.0) * 26.0) * 0.42;
    }
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SPH16_RUBIK_LED_CUBE_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 ro = vec3(0.0, 0.0, -3.1);
  vec3 rd = normalize(vec3(p, 1.65));
  float s = mix(0.62, 0.96, uScale);

  float dist = 0.0;
  bool hit = false;
  vec3 qHit = vec3(0.0);
  for (int i = 0; i < 52; i++) {
    vec3 q = rot3X(rot3Y(ro + rd * dist, t * 0.65), t * 0.45);
    float d = sdRoundBox3D(q, vec3(s), 0.05);
    if (d < 0.004) { hit = true; qHit = q; break; }
    dist += d * 0.78;
    if (dist > 7.0) break;
  }

  vec3 col = vec3(0.0);
  if (hit) {
    vec3 cell = floor((qHit / max(s, 0.1) + 1.0) * 2.5);
    vec3 f = abs(fract((qHit / max(s, 0.1) + 1.0) * 2.5) - 0.5);
    float bevelMask = step(max(max(f.x, f.y), f.z), 0.42);
    float h = hash11(dot(cell, vec3(13.0, 27.0, 41.0)) + floor(t * 0.8) * 0.0);
    vec3 tileCol = proPalette(0.14 + h * 0.76);
    vec3 n = normalize(sign(qHit) * smoothstep(vec3(s * 0.8), vec3(s), abs(qHit)));
    col = studioShade3D(n, rd, mix(vec3(0.05), tileCol, bevelMask), vec3(0.95), 0.95);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SPH16_VORONOI_NEON_SPHERE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float R = 0.42 + 0.14 * uScale;
  float r = length(p);
  vec3 col = vec3(0.0);

  if (r <= R) {
    float z = sqrt(max(R * R - r * r, 0.0001));
    vec3 n = normalize(vec3(p, z));
    float lon = atan(n.x, n.z) + t * 0.55;
    float lat = asin(clamp(n.y, -0.999, 0.999));
    vec2 sp = vec2(lon / TAU * 8.0, lat / PI * 4.0);
    vec2 g = floor(sp);
    vec2 f = fract(sp);
    float m1 = 8.0, m2 = 8.0;
    for (int j = -1; j <= 1; j++) {
      for (int i = -1; i <= 1; i++) {
        vec2 o = vec2(float(i), float(j));
        vec2 rV = o + hash22(g + o) - f;
        float d = dot(rV, rV);
        if (d < m1) { m2 = m1; m1 = d; }
        else if (d < m2) { m2 = d; }
      }
    }
    float edge = sqrt(max(m2, 0.0001)) - sqrt(max(m1, 0.0001));
    vec3 cCrack = proPalette(0.16 + m1 * 0.6);
    float glow = exp(-edge * 16.0);
    col = studioShade3D(n, vec3(0.0, 0.0, -1.0), vec3(0.08, 0.10, 0.16), cCrack, 0.92) + cCrack * glow * 1.25;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SPH16_ZEBRA_STRIPED_SPHERES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.45;
  vec3 col = vec3(0.0);

  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    vec2 center = (i == 0) ? vec2(0.0, 0.0) : vec2(cos(fi * 1.2566 + t * 0.4), sin(fi * 1.2566 + t * 0.4)) * 0.56;
    float R = (i == 0) ? (0.32 + 0.08 * uScale) : 0.14;
    vec2 d = p - center;
    float r = length(d);
    if (r <= R) {
      float z = sqrt(max(R * R - r * r, 0.0001));
      vec3 n = normalize(vec3(d, z));
      float stripe = smoothstep(-0.15, 0.15, sin((n.y * 8.0 + n.x * 3.0) + t * 2.2 + fi));
      vec3 zebra = mix(vec3(0.04), vec3(0.96), stripe);
      col = mix(col, studioShade3D(n, vec3(0.0, 0.0, -1.0), zebra, vec3(1.0), 0.96), 1.0);
    }
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SPH16_WHITE_PEARL_HEX = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float sz = mix(0.28, 0.16, uScale);
  vec2 r = vec2(1.0, 1.7320508) * sz;
  vec2 h = r * 0.5;
  vec2 a = mod(p, r) - h;
  vec2 b = mod(p - h, r) - h;
  vec2 gv = (dot(a, a) < dot(b, b)) ? a : b;
  vec2 cid = floor((p - gv) / max(sz, 0.01) + 0.5);

  float dHex = abs(sdHexagon(gv, sz * 0.48));
  float pulse = 0.5 + 0.5 * sin(length(cid) * 0.7 - t * 2.2);
  float dPearl = sdCircle(gv, sz * 0.24 * (0.65 + 0.35 * pulse));

  vec3 wall = vec3(0.14, 0.16, 0.20) * flatStroke(dHex, sz * 0.06);
  vec3 pearl = shadeBevelShape(dPearl, normalize(gv + 0.0001), sz * 0.18, vec3(0.96), proPalette(0.45), 1.0);
  vec3 col = wall + pearl;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SPH16_WHITE_GEODESICS_FLOOR = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  // Clean bright white dimpled floor plane in lower half
  float floorMask = (1.0 - smoothstep(-0.25, 0.08, p.y));
  vec2 gp = vec2(p.x, p.y - 0.1) / max(0.35 - p.y * 0.65, 0.15);
  vec2 f = fract(gp * 3.0) - 0.5;
  vec3 bgFloor = vec3(0.76, 0.79, 0.84) * (0.8 + 0.2 * flatFill(sdCircle(f, 0.35))) * floorMask + vec3(0.88, 0.90, 0.94) * (1.0 - floorMask);

  // Floating white faceted geodesic orb
  float R = 0.26 + 0.08 * uScale;
  float r = length(p);
  vec3 col = bgFloor;
  if (r <= R) {
    float z = sqrt(max(R * R - r * r, 0.0001));
    vec3 n = normalize(vec3(p, z));
    float facets = abs(sin(n.x * 10.0 + t) * sin(n.y * 10.0) * sin(n.z * 10.0));
    col = studioShade3D(n, vec3(0.0, 0.0, -1.0), vec3(0.84 + 0.14 * facets), vec3(1.0), 0.95);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SPH16_LED_SPHERE_CORONA = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float R = 0.36 + 0.12 * uScale;
  float r = length(p);
  float a = atan(p.y, p.x);

  // Radial light-bar corona outside sphere
  float spokes = (1.0 - smoothstep(0.08, 0.24, abs(fract((a + PI) / TAU * 32.0 + t * 0.25) - 0.5)));
  vec3 col = proPalette(0.46 + a / TAU) * spokes * smoothstep(R, R + 0.08, r) * exp(-max(r - R, 0.0) * 2.5);

  if (r <= R) {
    float z = sqrt(max(R * R - r * r, 0.0001));
    vec3 n = normalize(vec3(p, z));
    vec2 sp = floor(vec2(atan(n.x, n.z) / TAU * 16.0 + t * 1.4, asin(clamp(n.y, -0.999, 0.999)) / PI * 8.0));
    vec3 cLed = proPalette(0.14 + hash21(sp) * 0.72);
    col = cLed * (0.5 + 0.7 * max(n.z, 0.0)) * (0.95 + 0.3 * uBeatPulse);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SPH16_TRIANGLE_DISCO_TUNNEL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float r = max(length(p), 0.05);
  float a = atan(p.y, p.x);
  vec3 col = vec3(0.0);

  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float z = fract(fi / 6.0 + t * 0.18);
    float size = 0.07 * exp(z * 2.75) * (0.8 + uScale * 0.35);
    float dTri = abs(sdEquilateralTriangle(p * rot2D(z * 1.2 + fi * 0.4), size));
    float fade = smoothstep(0.04, 0.22, z) * (1.0 - smoothstep(0.84, 1.0, z));
    col += renderNeonTube(dTri, 0.005, proPalette(0.14 + fi * 0.15)) * fade;
  }

  float spoke = pow(max(0.5 + 0.5 * sin(a * 12.0 - t * 2.0), 0.0001), 12.0);
  col += proPalette(0.46) * spoke * smoothstep(0.1, 0.45, r) * 0.45;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SPH16_TRIDISCO_MOSAIC_DIAMONDS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  // Vertical neon drop lines behind diamond mosaic crystals
  float lx = abs(fract(p.x * 8.0 + t * 0.25) - 0.5);
  vec3 col = proPalette(0.32 + floor(p.x * 8.0) * 0.15) * flatStroke(lx, 0.03) * 0.45;

  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    vec2 dp = p - vec2((fi - 1.0) * 0.42, 0.18 * sin(t * 1.2 + fi * 1.6));
    float dDia = sdDiamond(dp, 0.18 + 0.05 * uScale);
    vec2 cell = floor(dp * 28.0);
    vec3 cMos = proPalette(0.14 + hash21(cell + fi) * 0.76);
    vec3 crys = shadeBevelShape(dDia, normalize(dp + 0.0001), 0.06, cMos, vec3(1.0), 0.95);
    col = mix(col, crys, flatFill(dDia));
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SPH16_EMERALD_ORBITAL_CHROME = `${COMMON_GLSL_HEADER}
float sph534_map(vec3 p, float t) {
  vec3 q = rot3Y(p, t * 0.55);
  vec3 q2 = rot3X(q, t * 0.42);
  float t1 = length(vec2(length(q.xy) - 0.56, q.z)) - 0.055;
  float t2 = length(vec2(length(q2.xz) - 0.42, q2.y)) - 0.045;
  float bead = length(q - vec3(0.56 * cos(t * 2.0), 0.56 * sin(t * 2.0), 0.0)) - 0.11;
  return min(min(t1, t2), bead);
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 ro = vec3(0.0, 0.0, -3.0);
  vec3 rd = normalize(vec3(p, 1.6));

  float dist = 0.0;
  bool hit = false;
  for (int i = 0; i < 56; i++) {
    float d = sph534_map(ro + rd * dist, t);
    if (d < 0.004) { hit = true; break; }
    dist += d * 0.72;
    if (dist > 7.0) break;
  }

  vec3 col = proPalette(0.36) * 0.03;
  if (hit) {
    vec3 pos = ro + rd * dist;
    vec2 e = vec2(0.005, 0.0);
    vec3 n = normalize(vec3(
      sph534_map(pos + e.xyy, t) - sph534_map(pos - e.xyy, t),
      sph534_map(pos + e.yxy, t) - sph534_map(pos - e.yxy, t),
      sph534_map(pos + e.yyx, t) - sph534_map(pos - e.yyx, t)
    ));
    col = studioShade3D(n, rd, mix(vec3(0.45, 0.78, 0.62), proPalette(0.36), 0.35), vec3(0.96), 0.96);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SPH16_VIOLET_SPIRAL_GLOBE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float R = 0.42 + 0.14 * uScale;
  float r = length(p);
  vec3 col = vec3(0.0);

  if (r <= R) {
    float z = sqrt(max(R * R - r * r, 0.0001));
    vec3 n = normalize(vec3(p, z));
    float lon = atan(n.x, n.z) + t * 0.75;
    float lat = asin(clamp(n.y, -0.999, 0.999));
    float spiral = abs(fract(lon / TAU * 4.0 + lat * 2.5 - t * 0.5) - 0.5);
    float w = mix(0.03, 0.09, uThickness);
    vec3 cVio = mix(vec3(0.72, 0.28, 1.0), proPalette(0.80), 0.35);
    col = renderNeonTube(spiral, w, cVio) * (0.45 + 0.75 * max(n.z, 0.0));
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

export const EXTRA_SHADERS_AUD_SPH = [
  // BANK AUD16 (504..519)
  SHADER_AUD16_DODECA_SUBWOOFER,
  SHADER_AUD16_CRIMSON_SUB_RING,
  SHADER_AUD16_SUBS_PLASMA_WAVE,
  SHADER_AUD16_CHROME_SUB_EQ,
  SHADER_AUD16_GOLD_CONE_SPIKES,
  SHADER_AUD16_VUMETER_NEON,
  SHADER_AUD16_QUAD_VUMETERS_BLUE,
  SHADER_AUD16_SPEAKER_LED_TOWERS,
  SHADER_AUD16_TECHNO_GEARS_3D,
  SHADER_AUD16_STEEL_CLOCKWORK_3D,
  SHADER_AUD16_TESLA_COIL_ARCS,
  SHADER_AUD16_TESLA_PULSE_CHAMBER,
  SHADER_AUD16_LED_SONAR_MATRIX,
  SHADER_AUD16_RAINBOW_CRT_GRID,
  SHADER_AUD16_VIOLET_TURBINE_HOOPS,
  SHADER_AUD16_SPIRAL_PISTON_SILVER,
  // BANK SPH16 (520..535)
  SHADER_SPH16_STAINED_GLASS_GLOBE,
  SHADER_SPH16_MIRRORBALL_HUD_FRAMES,
  SHADER_SPH16_DISCO_SPIRAL_FLOOR,
  SHADER_SPH16_SPIKED_MIRRORBALL,
  SHADER_SPH16_BULB_COLUMNS,
  SHADER_SPH16_DISCO_BULB_DNA,
  SHADER_SPH16_RUBIK_LED_CUBE_3D,
  SHADER_SPH16_VORONOI_NEON_SPHERE,
  SHADER_SPH16_ZEBRA_STRIPED_SPHERES,
  SHADER_SPH16_WHITE_PEARL_HEX,
  SHADER_SPH16_WHITE_GEODESICS_FLOOR,
  SHADER_SPH16_LED_SPHERE_CORONA,
  SHADER_SPH16_TRIANGLE_DISCO_TUNNEL,
  SHADER_SPH16_TRIDISCO_MOSAIC_DIAMONDS,
  SHADER_SPH16_EMERALD_ORBITAL_CHROME,
  SHADER_SPH16_VIOLET_SPIRAL_GLOBE
];
