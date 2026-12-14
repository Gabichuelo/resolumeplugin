/**
 * AETHER-VJ: Extra Shaders Pack 20 — Mega-Banks MCH16 & SQR16 (Indices 728..759)
 *   - BANK MCH16 (728..743) [MCH16]: Bass Machines, Star War Gates & Tech Chambers (16)
 *   - BANK SQR16 (744..759) [SQR16]: Squared Off, Retro Stripe & Láser Zafiro Geometric (16)
 */

import { COMMON_GLSL_HEADER } from './common.glsl.js';

// ============================================================================
// BANK MCH16 (728..743): BASS MACHINES, STAR WAR GATES & TECH CHAMBERS
// ============================================================================

const SHADER_MCH16_ACTIVE_PISTON = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float cols = 5.0 + floor(uScale * 5.0);
  float xCoord = p.x * cols;
  float cid = floor(xCoord);
  float fx = fract(xCoord) - 0.5;
  float strokeY = 0.25 + 0.35 * sin(t * 1.8 + cid * 1.1) + 0.14 * uAudioFFT.x;
  float dShaft = max(abs(fx) - 0.18, abs(p.y) - 0.92);
  float dHead = sdRoundedBox(vec2(fx, abs(p.y) - strokeY), vec2(0.36, 0.12), 0.02);
  vec2 gradH = vec2(dFdx(dHead), dFdy(dHead));

  vec3 cGlow = proPalette(fract(cid * 0.14 + 0.2));
  vec3 col = studioShade3D(vec3(fx * 3.0, 0.0, 1.0), vec3(0.0, 0.0, -1.0), vec3(0.06, 0.07, 0.09), cGlow, 0.92) * flatFill(dShaft);
  col = mix(col, shadeBevelShape(dHead, gradH, 0.04, vec3(0.14, 0.16, 0.22), cGlow, 0.88), flatFill(dHead));
  col += renderNeonTube(abs(dHead), 0.008, cGlow) * 0.72;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_MCH16_DIG45_TURBINE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  float a = atan(p.y, p.x);
  float blades = 12.0 + floor(uComplexity * 6.0);
  float fan = sin((a + t * 0.55 + sin(r * 4.0) * 0.3) * blades);
  float shade = 0.25 + 0.75 * smoothstep(-0.6, 0.6, fan);
  float dRing = abs(r - 0.42);
  vec3 cCore = proPalette(0.14);
  vec3 col = vec3(0.12, 0.14, 0.18) * shade * smoothstep(0.08, 0.24, r);
  col += renderNeonTube(dRing, mix(0.006, 0.018, uThickness), cCore) * 0.95;
  col += cCore * exp(-r * 6.0) * (0.85 + 0.4 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_MCH16_GOLDEN_GATE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 cGold = mix(vec3(0.96, 0.72, 0.18), proPalette(0.14), 0.30);
  vec3 col = vec3(0.015, 0.012, 0.01);
  float w = mix(0.005, 0.014, uThickness);
  const int GATES = 7;

  for (int i = 0; i < GATES; i++) {
    float fi = float(i);
    float z = fract(fi / float(GATES) + t * 0.20);
    float rad = 0.09 * exp(z * 2.75) * (0.85 + 0.25 * uScale);
    vec2 ap = vec2(abs(p.x), p.y);
    float dDoor = max(abs(ap.y) - rad * 0.78, max(ap.x - rad * 0.95, (ap.x + abs(ap.y) * 0.55) - rad * 1.18));
    float dHole = max(abs(ap.y) - rad * 0.58, abs(ap.x) - rad * 0.72);
    float dFrame = max(dDoor, -dHole);
    float env = smoothstep(0.04, 0.22, z) * (1.0 - smoothstep(0.84, 1.0, z));
    col = mix(col, vec3(0.08, 0.06, 0.03), flatFill(dFrame) * env);
    col += renderNeonTube(abs(dFrame), w, cGold) * env * 0.90;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_MCH16_HARVESTER_CORE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec3 cReactor = proPalette(0.08);
  vec3 cSteel = vec3(0.12, 0.14, 0.19);
  vec3 col = cReactor * exp(-r * 3.8) * (0.85 + 0.45 * uBeatPulse);

  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    float jaws = abs(mod(a + t * 0.35 * (mod(fi, 2.0) < 0.5 ? 1.0 : -1.0), TAU / 4.0) - TAU / 8.0);
    float jawGap = step(0.18, jaws);
    float dBand = abs(r - (0.26 + fi * 0.14)) - 0.045;
    float m = flatFill(dBand) * jawGap;
    col = mix(col, cSteel * (0.7 + 0.3 * sin(fi + r * 8.0)), m);
    col += renderNeonTube(abs(dBand), 0.006, cReactor) * jawGap * 0.78;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_MCH16_RECURSERON_VAULT = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 col = vec3(0.0);
  float w = mix(0.004, 0.012, uThickness);
  const int DEPTH = 8;

  for (int i = 0; i < DEPTH; i++) {
    float fi = float(i);
    float z = fract(fi / float(DEPTH) + t * 0.22);
    float rad = 0.08 * exp(z * 2.85) * (0.85 + 0.25 * uScale);
    vec2 qp = p * rot2D(t * 0.18 + fi * 0.15);
    float dOct = max(abs(qp.x), abs(qp.y)) - rad;
    dOct = max(dOct, (abs(qp.x) + abs(qp.y)) * 0.7071 - rad * 1.15);
    float notch = step(0.12, abs(qp.x)) * step(0.12, abs(qp.y));
    float env = smoothstep(0.04, 0.20, z) * (1.0 - smoothstep(0.85, 1.0, z));
    vec3 vc = proPalette(fract(z * 0.5 + 0.45));
    col += renderNeonTube(abs(dOct), w, vc) * notch * env * 0.85;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_MCH16_STAR_WAR_GATE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 col = vec3(0.0);
  float w = mix(0.005, 0.014, uThickness);
  vec3 cLaser = proPalette(0.54);
  vec3 cGate = vec3(0.07, 0.09, 0.13);

  // Heavy blast bay doors sliding open radially
  float open = 0.16 + 0.24 * (0.5 + 0.5 * sin(t * 0.95));
  for (int k = 0; k < 2; k++) {
    float sgn = (k == 0) ? -1.0 : 1.0;
    vec2 qp = p - vec2(sgn * (0.55 + open), 0.0);
    float dBay = sdBox2D(qp, vec2(0.55, 0.78));
    dBay = max(dBay, -(abs(p.y) - 0.24));
    vec2 grad = vec2(dFdx(dBay), dFdy(dBay));
    col = mix(col, shadeBevelShape(dBay, grad, 0.05, cGate, cLaser, 0.8), flatFill(dBay));
    col += renderNeonTube(abs(dBay), w, cLaser) * 0.78;
  }

  // Deep hangar hyperspace grid through central gap
  float centerMask = step(abs(p.x), open + 0.05);
  float z = 0.75 / max(abs(p.y) + 0.08, 0.05) + t * 2.2;
  vec2 guv = vec2(p.x * 8.0, z * 1.4);
  float gridL = exp(-min(abs(fract(guv.x) - 0.5), abs(fract(guv.y) - 0.5)) * 18.0);
  col += proPalette(0.14) * gridL * centerMask * 0.85;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_MCH16_PULSE_SPHERE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float r = length(p);
  float R = 0.36 + 0.08 * uScale + 0.04 * uBeatPulse;
  vec3 cPulse = proPalette(0.16);
  vec3 col = cPulse * exp(-abs(r - R) * 14.0) * 0.85;

  // Concentric shock rings pulsing outward
  for (int i = 0; i < 4; i++) {
    float z = fract(float(i) * 0.25 + t * 0.35);
    float rr = R + z * 0.75;
    float env = smoothstep(0.0, 0.15, z) * (1.0 - smoothstep(0.7, 1.0, z));
    col += renderNeonTube(abs(r - rr), 0.005, proPalette(0.55)) * env * 0.75;
  }

  if (r <= R) {
    float z = sqrt(max(R * R - r * r, 0.0001));
    vec3 n = normalize(vec3(p, z));
    float ribs = 0.5 + 0.5 * sin(n.y * 18.0 + t * 3.0);
    col = studioShade3D(n, vec3(0.0, 0.0, -1.0), mix(vec3(0.04, 0.05, 0.08), cPulse, ribs * 0.45), cPulse, 0.96);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_MCH16_RED_PULSAR = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec3 cRed = mix(vec3(0.98, 0.14, 0.18), proPalette(0.06), 0.30);

  // Dual astrophysical relativistic jet cones + glowing spinning neutron core
  float jetCone = exp(-abs(p.x) * (12.0 - 4.0 * abs(p.y))) * smoothstep(0.06, 0.3, abs(p.y));
  float eqRing = exp(-abs(p.y * 3.5) * 10.0) * exp(-abs(r - 0.42) * 10.0);
  float rays = 0.5 + 0.5 * sin(a * 16.0 - t * 2.5);
  vec3 col = cRed * (jetCone * 1.15 + eqRing * 0.95 + exp(-r * 6.5) * (0.9 + 0.4 * rays));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_MCH16_SPACE_STATION = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.38;
  vec2 qp = p * rot2D(t * 0.22);
  float r = length(qp);
  float a = atan(qp.y, qp.x);
  vec3 cMetal = vec3(0.14, 0.16, 0.22);
  vec3 cHud = proPalette(0.52);

  // Outer rotating orbital habitat ring + radial docking spokes
  float dRing = abs(r - 0.56) - 0.085;
  float dHub = length(qp) - 0.16;
  float spokes = abs(fract(a / TAU * 4.0 + 0.5) - 0.5) * max(r, 0.1) - 0.028;
  float dStation = min(min(dRing, dHub), max(spokes, max(0.14 - r, r - 0.56)));
  vec2 grad = vec2(dFdx(dStation), dFdy(dStation));

  vec3 col = shadeBevelShape(dStation, grad, 0.032, cMetal, cHud, 0.85);
  float windows = step(0.45, fract(a / TAU * 36.0)) * flatStroke(r - 0.56, 0.015);
  col += cHud * windows * 0.95;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_MCH16_BEAT_SHUTTLE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  vec3 col = vec3(0.0);
  float w = mix(0.005, 0.014, uThickness);
  const int BAY = 8;

  for (int i = 0; i < BAY; i++) {
    float fi = float(i);
    float z = fract(fi / float(BAY) + t * 0.26);
    float sc = 0.08 * exp(z * 2.8);
    vec2 ap = vec2(abs(p.x), p.y);
    float dPod = max(abs(ap.x - sc * 0.82) - sc * 0.25, abs(ap.y) - sc * 0.48);
    float env = smoothstep(0.04, 0.20, z) * (1.0 - smoothstep(0.84, 1.0, z));
    vec3 pc = proPalette(fract(z * 0.65 + 0.1));
    col = mix(col, vec3(0.05, 0.06, 0.09), flatFill(dPod) * env);
    col += renderNeonTube(abs(dPod), w, pc) * env * 0.90;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_MCH16_SAPPHIRE_METABALLS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float field = 0.0;
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    vec2 pos = vec2(cos(t * (0.65 + fi * 0.14) + fi * 1.1), sin(t * (0.85 - fi * 0.11) + fi * 1.9)) * 0.42;
    field += 0.022 / max(dot(p - pos, p - pos), 0.004);
  }
  float surface = smoothstep(1.0, 1.12, field);
  vec2 grad = vec2(dFdx(field), dFdy(field)) * 18.0;
  vec3 n = normalize(vec3(-grad, 1.0));
  vec3 cSapph = mix(vec3(0.10, 0.56, 1.0), proPalette(0.56), 0.35);
  vec3 col = studioShade3D(n, vec3(0.0, 0.0, -1.0), cSapph * 0.45, proPalette(0.75), 0.96) * surface;
  col += cSapph * exp(-abs(field - 1.0) * 6.0) * 0.55;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_MCH16_PAN_GROW_TWIST = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec2 qp = vec2(abs(p.x), p.y);
  vec3 cSapph = mix(vec3(0.14, 0.72, 1.0), proPalette(0.54), 0.35);
  vec3 col = vec3(0.015, 0.02, 0.03);

  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    vec2 pos = vec2(0.28 + 0.18 * sin(t * 0.9 + fi), 0.25 * cos(t * 1.1 + fi * 1.4));
    float rad = 0.09 + 0.06 * sin(t * 1.5 + fi) + 0.03 * uBeatPulse;
    float d = length(qp - pos) - rad;
    if (d < 0.04) {
      vec2 gn = (qp - pos) / max(rad, 0.02);
      float z = sqrt(max(1.0 - dot(gn, gn), 0.0001));
      col = mix(col, studioShade3D(normalize(vec3(gn, z)), vec3(0.0, 0.0, -1.0), vec3(0.08, 0.14, 0.24), cSapph, 0.96), flatFill(d));
    }
    col += cSapph * exp(-max(d, 0.0) * 24.0) * 0.65;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_MCH16_PISTON_ZOOM = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec2 ap = vec2(abs(p.x), abs(p.y));
  float gap = 0.16 + 0.14 * sin(t * 1.35) + 0.04 * uBeatPulse;
  float dPillar = gap - ap.x;
  float shade = 0.28 + 0.72 * smoothstep(gap, gap + 0.42, ap.x);
  vec3 cBlue = mix(vec3(0.12, 0.62, 1.0), proPalette(0.54), 0.35);
  vec3 col = cBlue * shade * flatFill(-dPillar) * 0.75;
  col += renderNeonTube(abs(dPillar), mix(0.006, 0.016, uThickness), cBlue) * 0.95;
  col += cBlue * exp(-abs(p.x) * 8.0) * 0.25;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_MCH16_SQUARE_STEPS_MIRROR = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec2 ap = vec2(abs(p.x), abs(p.y));
  vec3 cCyn = mix(vec3(0.12, 0.94, 0.98), proPalette(0.52), 0.35);
  vec3 col = vec3(0.0);

  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float xPos = 0.18 + fi * 0.15 + 0.04 * sin(t * 1.4 - fi * 0.6);
    float barH = 0.68 - fi * 0.09;
    float dBar = sdRoundedBox(ap - vec2(xPos, 0.0), vec2(0.032, barH), 0.01);
    col += renderNeonTube(abs(dBar), mix(0.004, 0.012, uThickness), cCyn) * (0.95 - fi * 0.10);
    col += cCyn * flatFill(dBar) * 0.55;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_MCH16_ALTERED_CARBON = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec3 col = vec3(0.015, 0.018, 0.025);
  vec3 cVio = proPalette(0.78);
  vec3 cCyn = proPalette(0.50);

  for (int i = 0; i < 5; i++) {
    float fi = float(i);
    float ringR = 0.24 + fi * 0.14;
    float seg = abs(fract((a + t * 0.25 * (mod(fi, 2.0) < 0.5 ? 1.0 : -1.0)) / TAU * (4.0 + fi)) - 0.5);
    float rib = flatFill(max(abs(r - ringR) - 0.045, seg - 0.28));
    vec3 rc = mix(cVio, cCyn, fi * 0.22);
    col = mix(col, vec3(0.14, 0.15, 0.20), rib);
    col += rc * flatStroke(abs(r - ringR) - 0.045, 0.008) * step(seg, 0.28) * 0.90;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_MCH16_BLACKLIGHT_TANGO = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 cUv = mix(vec3(0.88, 0.14, 0.92), proPalette(0.84), 0.35);
  vec3 col = cUv * exp(-length(p) * 4.5) * 0.42;
  float w = mix(0.005, 0.014, uThickness);

  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    vec2 qp = p * rot2D(t * 0.32 * (mod(fi, 2.0) < 0.5 ? 1.0 : -1.0) + fi * 0.52);
    qp.y *= 1.55;
    float dRing = abs(length(qp) - (0.30 + fi * 0.10));
    col += renderNeonTube(dRing, w, mix(cUv, proPalette(0.52), mod(fi, 2.0))) * 0.88;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK SQR16 (744..759): SQUARED OFF, RETRO STRIPE & LÁSER ZAFIRO
// ============================================================================

const SHADER_SQR16_AMBER_FRAME_HUD = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 cAmb = mix(vec3(1.0, 0.62, 0.12), proPalette(0.14), 0.30);
  vec3 cRed = proPalette(0.04);
  float w = mix(0.005, 0.014, uThickness);
  vec3 col = vec3(0.0);

  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float rad = 0.24 + fi * 0.11;
    float dSq = abs(sdSquare(p, rad));
    col += renderNeonTube(dSq, w, mix(cAmb, cRed, mod(fi, 2.0))) * 0.85;
  }
  // Diagonal hatched core center square
  float coreMask = flatFill(sdSquare(p, 0.19));
  float hatch = step(0.5, fract((p.x + p.y) * 18.0 - t * 1.4));
  col = mix(col, cAmb * (0.25 + 0.65 * hatch), coreMask);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SQR16_DIAMOND_DOT_GRID = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 cAmb = proPalette(0.14);
  vec3 col = vec3(0.0);
  vec2 rp = p * rot2D(0.7854);
  float g = 4.0 + floor(uScale * 4.0);
  vec2 f = fract(rp * g) - 0.5;
  float dots = exp(-length(f) * 14.0) * 0.45;
  col += cAmb * dots;

  for (int i = 0; i < 5; i++) {
    float fi = float(i);
    float rad = fract(fi * 0.20 + t * 0.22) * 0.95;
    float env = smoothstep(0.05, 0.25, rad) * (1.0 - smoothstep(0.72, 0.95, rad));
    col += renderNeonTube(abs(sdDiamond(p, rad)), mix(0.005, 0.015, uThickness), cAmb) * env * 0.92;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SQR16_NEON_SQUARE_WELL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 col = vec3(0.0);
  vec3 cGold = mix(vec3(1.0, 0.74, 0.16), proPalette(0.14), 0.30);
  float w = mix(0.006, 0.018, uThickness);
  const int FRAMES = 9;

  for (int i = 0; i < FRAMES; i++) {
    float fi = float(i);
    float z = fract(fi / float(FRAMES) + t * 0.25);
    float rad = 0.06 * exp(z * 2.95) * (0.85 + 0.25 * uScale);
    float dSq = abs(sdSquare(p, rad));
    float env = smoothstep(0.04, 0.20, z) * (1.0 - smoothstep(0.85, 1.0, z));
    col += renderNeonTube(dSq, w * (0.5 + 0.6 * z), cGold) * env * 0.92;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SQR16_ROTATING_WIRE_CUBES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 col = vec3(0.0);
  float w = mix(0.004, 0.013, uThickness);
  const int RINGS = 10;

  for (int i = 0; i < RINGS; i++) {
    float fi = float(i);
    float rad = 0.14 + fi * 0.085;
    vec2 qp = p * rot2D(fi * 0.22 + t * 0.35 * (mod(fi, 2.0) < 0.5 ? 1.0 : -1.0));
    float dSq = abs(sdSquare(qp, rad));
    col += renderNeonTube(dSq, w, proPalette(fract(0.12 + fi * 0.06))) * 0.82;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SQR16_NESTED_GOLD_TUNNEL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  vec3 col = vec3(0.0);
  float w = mix(0.004, 0.013, uThickness);
  const int GATES = 12;

  for (int i = 0; i < GATES; i++) {
    float fi = float(i);
    float z = fract(fi / float(GATES) + t * 0.26);
    float rad = 0.06 * exp(z * 2.98);
    vec2 qp = p * rot2D(z * 1.15 - t * 0.32);
    float dSq = abs(sdSquare(qp, rad));
    float env = smoothstep(0.04, 0.20, z) * (1.0 - smoothstep(0.85, 1.0, z));
    vec3 gc = proPalette(fract(0.14 + z * 0.35));
    col += renderNeonTube(dSq, w * (0.4 + 0.6 * z), gc) * env * 0.88;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SQR16_SPIRAL_SQUARE_VORTEX = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 col = vec3(0.0);
  float w = mix(0.004, 0.012, uThickness);
  const int STEPS = 14;

  for (int i = 0; i < STEPS; i++) {
    float fi = float(i);
    float prog = fi / float(STEPS);
    float rad = (0.10 + prog * 0.86) * (0.85 + 0.25 * uScale);
    vec2 qp = p * rot2D(fi * 0.16 + sin(t * 0.6) * 0.45 + t * 0.2);
    float dSq = abs(sdSquare(qp, rad));
    col += renderNeonTube(dSq, w, proPalette(fract(0.12 + prog * 0.25))) * 0.78;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SQR16_GLITCH_SQUARE_FLASH = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.50;
  vec3 col = vec3(0.0);
  float w = mix(0.005, 0.015, uThickness);

  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float rad = 0.20 + fi * 0.12;
    float jitter = (hash11(floor(t * 6.0) + fi * 3.1) - 0.5) * 0.08 * uBeatPulse;
    vec2 qp = p - vec2(jitter, 0.0);
    float dSq = abs(sdSquare(qp, rad));
    float seg = step(0.25, fract(atan(qp.y, qp.x) / TAU * 4.0 + fi * 0.18));
    col += renderNeonTube(dSq, w, proPalette(fract(0.10 + fi * 0.12))) * seg * 0.92;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SQR16_DIAGONAL_AMBER_BEAMS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec2 qp = p * rot2D(0.7854);
  float lanes = 6.0 + floor(uScale * 6.0);
  float coord = qp.x * lanes - t * 1.4;
  float lid = floor(coord);
  float fx = abs(fract(coord) - 0.5);
  float beam = flatFill(fx - mix(0.12, 0.34, uThickness));
  vec3 cAmb = proPalette(fract(0.10 + hash11(lid) * 0.16));
  vec3 col = cAmb * beam * (0.45 + 0.55 * sin(t * 2.0 + lid)) + renderNeonTube(abs(fx - 0.25), 0.015, cAmb) * 0.55;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SQR16_RETRO_SPIRAL_TUNNEL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 col = vec3(0.0);
  float w = mix(0.005, 0.015, uThickness);
  const int GATES = 10;

  for (int i = 0; i < GATES; i++) {
    float fi = float(i);
    float z = fract(fi / float(GATES) + t * 0.24);
    float rad = 0.07 * exp(z * 2.9);
    vec2 qp = p * rot2D(fi * 0.28 + t * 0.28);
    float dSq = abs(sdSquare(qp, rad));
    float env = smoothstep(0.04, 0.20, z) * (1.0 - smoothstep(0.84, 1.0, z));
    vec3 rc = proPalette(fract(z * 0.8 + fi * 0.10));
    col += renderNeonTube(dSq, w * (0.5 + 0.5 * z), rc) * env * 0.90;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SQR16_RETRO_CIRCUIT_TARGET = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec3 col = vec3(0.0);
  float w = mix(0.005, 0.014, uThickness);

  for (int i = 0; i < 5; i++) {
    float fi = float(i);
    float ringR = 0.20 + fi * 0.14;
    float notch = step(0.18, fract((a + t * 0.3 * (mod(fi, 2.0) < 0.5 ? 1.0 : -1.0)) / TAU * (2.0 + fi)));
    float dR = abs(r - ringR);
    col += renderNeonTube(dR, w, proPalette(fract(fi * 0.20 + 0.35))) * notch * 0.90;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SQR16_BLUE_GEO_CHEVRON = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  vec3 cSapph = mix(vec3(0.16, 0.64, 1.0), proPalette(0.54), 0.32);
  vec3 col = vec3(0.0);
  float w = mix(0.006, 0.016, uThickness);

  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float yShift = fract(fi / 6.0 - t * 0.30) * 1.8 - 0.9;
    float dChev = abs((abs(p.x) * 0.65 + (p.y - yShift)));
    col += renderNeonTube(dChev, w, mix(cSapph, vec3(0.95), mod(fi, 2.0) * 0.5)) * (1.0 - smoothstep(0.1, 0.95, abs(p.x))) * 0.90;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SQR16_BLUE_GEO_XBEAM = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 cSapph = mix(vec3(0.16, 0.68, 1.0), proPalette(0.54), 0.32);
  float w = mix(0.008, 0.024, uThickness);
  vec2 ap = abs(p * rot2D(0.15 * sin(t * 0.7)));
  float dX = min(abs(ap.x - ap.y), abs(ap.x - 0.65));
  vec3 col = renderNeonTube(dX, w, cSapph);
  col += renderNeonTube(abs(sdDiamond(p, 0.48 + 0.08 * uBeatPulse)), w * 0.7, vec3(0.94));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SQR16_BLUE_GEO_TUNNEL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  vec3 cSapph = mix(vec3(0.16, 0.64, 1.0), proPalette(0.54), 0.32);
  vec3 col = vec3(0.0);
  float w = mix(0.005, 0.015, uThickness);

  for (int i = 0; i < 10; i++) {
    float fi = float(i);
    float z = fract(fi / 10.0 + t * 0.28);
    float rad = 0.06 * exp(z * 2.95) * (0.85 + 0.25 * uScale);
    float dSq = abs(sdSquare(p, rad));
    float env = smoothstep(0.04, 0.20, z) * (1.0 - smoothstep(0.85, 1.0, z));
    col += renderNeonTube(dSq, w * (0.5 + 0.6 * z), mix(cSapph, vec3(0.95), 0.35 * mod(fi, 2.0))) * env * 0.90;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SQR16_BLUE_GEO_INVERT_TRI = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 cSapph = mix(vec3(0.16, 0.68, 1.0), proPalette(0.54), 0.32);
  vec3 col = vec3(0.0);
  float w = mix(0.005, 0.015, uThickness);

  for (int i = 0; i < 8; i++) {
    float fi = float(i);
    float z = fract(fi / 8.0 + t * 0.24);
    float rad = 0.08 * exp(z * 2.8);
    vec2 qp = p * rot2D(PI + sin(t * 0.4 + fi * 0.3) * 0.14);
    float dTri = abs(sdEquilateralTriangle(qp, rad));
    float env = smoothstep(0.04, 0.20, z) * (1.0 - smoothstep(0.84, 1.0, z));
    col += renderNeonTube(dTri, w, cSapph) * env * 0.92;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SQR16_SYNTH_OCTAHEDRON = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 cSynth = mix(vec3(0.68, 0.22, 0.96), proPalette(0.76), 0.35);
  vec3 col = cSynth * exp(-length(p) * 3.8) * 0.35;
  float w = mix(0.005, 0.014, uThickness);

  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    float s = 0.32 + fi * 0.14;
    vec2 qp = p * rot2D(sin(t * 0.55 + fi * 0.4) * 0.25);
    float dDia = sdDiamond(qp, s);
    float dVert = abs(qp.x);
    col = mix(col, vec3(0.05, 0.03, 0.12), flatFill(dDia) * 0.55);
    col += renderNeonTube(abs(dDia), w, cSynth) * 0.90;
    col += renderNeonTube(dVert, w * 0.5, proPalette(0.45)) * flatFill(dDia) * 0.72;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SQR16_CROSS_HATCH_LASER = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float g = 3.5 + floor(uScale * 4.5);
  vec2 gp1 = (p * rot2D(0.7854) + vec2(t * 0.25, 0.0)) * g;
  vec2 gp2 = (p * rot2D(-0.7854) - vec2(0.0, t * 0.25)) * g;
  float d1 = abs(fract(gp1.x) - 0.5);
  float d2 = abs(fract(gp2.x) - 0.5);
  float w = mix(0.018, 0.055, uThickness);
  vec3 col = renderNeonTube(d1, w, proPalette(0.54)) * 0.85 + renderNeonTube(d2, w, proPalette(0.18)) * 0.85;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

export const EXTRA_SHADERS_MCH_SQR = [
  SHADER_MCH16_ACTIVE_PISTON,
  SHADER_MCH16_DIG45_TURBINE,
  SHADER_MCH16_GOLDEN_GATE,
  SHADER_MCH16_HARVESTER_CORE,
  SHADER_MCH16_RECURSERON_VAULT,
  SHADER_MCH16_STAR_WAR_GATE,
  SHADER_MCH16_PULSE_SPHERE,
  SHADER_MCH16_RED_PULSAR,
  SHADER_MCH16_SPACE_STATION,
  SHADER_MCH16_BEAT_SHUTTLE,
  SHADER_MCH16_SAPPHIRE_METABALLS,
  SHADER_MCH16_PAN_GROW_TWIST,
  SHADER_MCH16_PISTON_ZOOM,
  SHADER_MCH16_SQUARE_STEPS_MIRROR,
  SHADER_MCH16_ALTERED_CARBON,
  SHADER_MCH16_BLACKLIGHT_TANGO,
  SHADER_SQR16_AMBER_FRAME_HUD,
  SHADER_SQR16_DIAMOND_DOT_GRID,
  SHADER_SQR16_NEON_SQUARE_WELL,
  SHADER_SQR16_ROTATING_WIRE_CUBES,
  SHADER_SQR16_NESTED_GOLD_TUNNEL,
  SHADER_SQR16_SPIRAL_SQUARE_VORTEX,
  SHADER_SQR16_GLITCH_SQUARE_FLASH,
  SHADER_SQR16_DIAGONAL_AMBER_BEAMS,
  SHADER_SQR16_RETRO_SPIRAL_TUNNEL,
  SHADER_SQR16_RETRO_CIRCUIT_TARGET,
  SHADER_SQR16_BLUE_GEO_CHEVRON,
  SHADER_SQR16_BLUE_GEO_XBEAM,
  SHADER_SQR16_BLUE_GEO_TUNNEL,
  SHADER_SQR16_BLUE_GEO_INVERT_TRI,
  SHADER_SQR16_SYNTH_OCTAHEDRON,
  SHADER_SQR16_CROSS_HATCH_LASER
];
