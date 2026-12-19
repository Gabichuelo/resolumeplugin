/**
 * AETHER-VJ: Extra Shaders Pack 19 — Mega-Banks GMB16 & FRX16 (Indices 696..727)
 *   - BANK GMB16 (696..711) [GMB16]: Gimbal Cyber-Neon — Giroscopios, Cubos & Esferas 3D (16)
 *   - BANK FRX16 (712..727) [FRX16]: Spry Recursion & Fractals — Espirales Nautilus & Ciudadelas (16)
 */

import { COMMON_GLSL_HEADER } from './common.glsl.js';

// ============================================================================
// BANK GMB16 (696..711): GIMBAL CYBER-NEON — GIROSCOPIOS, CUBOS & ESFERAS 3D
// ============================================================================

const SHADER_GMB16_GYRO_RINGS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 cMag = mix(vec3(0.96, 0.14, 0.72), proPalette(0.84), 0.35);
  vec3 cCyn = mix(vec3(0.12, 0.92, 0.98), proPalette(0.52), 0.35);
  vec3 col = cCyn * exp(-length(p) * 5.0) * (0.45 + 0.35 * uBeatPulse);
  float w = mix(0.006, 0.016, uThickness);

  for (int i = 0; i < 5; i++) {
    float fi = float(i);
    float tilt = 1.15 + 0.65 * sin(t * 0.65 + fi * 0.9);
    vec2 qp = p * rot2D(t * 0.38 * (mod(fi, 2.0) < 0.5 ? 1.0 : -1.0) + fi * 0.52);
    qp.y *= tilt;
    float R = (0.28 + fi * 0.11) * (0.85 + 0.25 * uScale);
    float dRing = abs(length(qp) - R);
    vec3 rc = mix(cMag, cCyn, mod(fi, 2.0));
    col += renderNeonTube(dRing, w, rc) * 0.88;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_GMB16_TRIPLE_GYRO = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 ro = vec3(0.0, 0.0, -3.1);
  vec3 rd = normalize(vec3(p, 1.65));
  float dist = 0.0;
  bool hit = false;
  int hitIdx = 0;
  vec3 hitQ = vec3(0.0);

  for (int i = 0; i < 48; i++) {
    vec3 pos = ro + rd * dist;
    float d = 9.0;
    for (int k = 0; k < 3; k++) {
      float fk = float(k);
      vec3 q = rot3X(rot3Y(pos, t * (0.55 + fk * 0.22)), t * (0.40 - fk * 0.18) + fk * 1.05);
      float R = 0.38 + fk * 0.22;
      float dTorus = length(vec2(length(q.xz) - R, q.y)) - 0.045;
      if (dTorus < d) { d = dTorus; hitIdx = k; hitQ = q; }
    }
    if (d < 0.004) { hit = true; break; }
    dist += d * 0.78;
    if (dist > 6.5) break;
  }

  vec3 c1 = proPalette(0.82);
  vec3 c2 = proPalette(0.52);
  vec3 col = c2 * exp(-length(p) * 3.8) * 0.28;
  if (hit) {
    vec3 n = normalize(hitQ);
    vec3 rc = mix(c1, c2, float(hitIdx) * 0.5);
    col = studioShade3D(n, rd, vec3(0.04, 0.05, 0.08), rc, 0.96) + rc * pow(max(1.0 - max(dot(n, -rd), 0.0), 0.0001), 2.0) * 0.9;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_GMB16_CIRCLE_TUNNEL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 col = vec3(0.0);
  float w = mix(0.005, 0.015, uThickness);
  const int RINGS = 9;

  for (int i = 0; i < RINGS; i++) {
    float fi = float(i);
    float z = fract(fi / float(RINGS) + t * 0.24);
    float rad = 0.07 * exp(z * 2.95) * (0.85 + 0.3 * uScale);
    vec2 qp = p * rot2D(t * 0.35 + z * 1.4);
    qp.x *= 1.0 + 0.35 * sin(t * 0.8 + fi);
    float dRing = abs(length(qp) - rad);
    float seg = smoothstep(0.12, 0.22, fract(atan(qp.y, qp.x) / TAU * 3.0));
    float env = smoothstep(0.04, 0.20, z) * (1.0 - smoothstep(0.85, 1.0, z));
    vec3 rc = mix(proPalette(0.84), proPalette(0.52), mod(fi, 2.0));
    col += renderNeonTube(dRing, w * (0.5 + 0.6 * z), rc) * seg * env * 0.92;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_GMB16_ORBIT_PENDULUM = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 col = vec3(0.0);
  float w = mix(0.004, 0.013, uThickness);

  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float ang = sin(t * 0.95 + fi * 0.55) * 0.85;
    vec2 qp = p * rot2D(ang);
    float R = 0.22 + fi * 0.11;
    float dArc = abs(length(qp) - R);
    float arcGate = smoothstep(0.15, 0.35, -qp.y / max(R, 0.1) + 0.2);
    vec3 gc = proPalette(fract(0.82 - fi * 0.12));
    col += renderNeonTube(dArc, w, gc) * arcGate * 0.88;
    vec2 orbPos = vec2(sin(ang), -cos(ang)) * R;
    col += gc * exp(-length(p - orbPos) * 26.0) * 0.95;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_GMB16_NESTED_CUBES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 col = vec3(0.0);
  float w = mix(0.004, 0.014, uThickness);

  for (int i = 0; i < 7; i++) {
    float fi = float(i);
    float rad = (0.16 + fi * 0.105) * (0.85 + 0.25 * uScale);
    vec2 qp = p * rot2D(t * 0.32 * (mod(fi, 2.0) < 0.5 ? 1.0 : -1.0) + fi * 0.22);
    float dBox = sdRoundedBox(qp, vec2(rad), rad * 0.06);
    float dIn = sdRoundedBox(qp, vec2(rad - 0.04), rad * 0.04);
    float dFrame = max(dBox, -dIn);
    vec3 cc = mix(proPalette(0.84), proPalette(0.52), mod(fi, 2.0));
    col = mix(col, vec3(0.035, 0.04, 0.065), flatFill(dFrame) * 0.85);
    col += renderNeonTube(abs(dFrame), w, cc) * 0.88;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_GMB16_CUBE_PILLARS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 col = vec3(0.0);
  float w = mix(0.005, 0.014, uThickness);
  const int PILLARS = 8;

  for (int i = 0; i < PILLARS; i++) {
    float fi = float(i);
    float z = fract(fi / float(PILLARS) + t * 0.22);
    float sc = 0.08 * exp(z * 2.75);
    float xOff = 0.65 * (0.25 + z);
    vec2 pL = (p - vec2(-xOff, 0.0)) * rot2D(sin(t * 0.7 + fi) * 0.15);
    vec2 pR = (p - vec2( xOff, 0.0)) * rot2D(-sin(t * 0.7 + fi) * 0.15);
    float dL = sdRoundedBox(pL, vec2(sc * 0.28, sc * 1.15), 0.015);
    float dR = sdRoundedBox(pR, vec2(sc * 0.28, sc * 1.15), 0.015);
    float env = smoothstep(0.04, 0.20, z) * (1.0 - smoothstep(0.84, 1.0, z));
    vec3 pc = mix(proPalette(0.84), proPalette(0.52), mod(fi, 2.0));
    col = mix(col, vec3(0.03, 0.035, 0.05), (flatFill(dL) + flatFill(dR)) * env * 0.8);
    col += (renderNeonTube(abs(dL), w, pc) + renderNeonTube(abs(dR), w, pc)) * env * 0.88;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_GMB16_CUBE_CORRIDOR = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 col = vec3(0.0);
  float w = mix(0.004, 0.013, uThickness);
  const int FRAMES = 10;

  for (int i = 0; i < FRAMES; i++) {
    float fi = float(i);
    float z = fract(fi / float(FRAMES) + t * 0.26);
    float rad = 0.065 * exp(z * 3.0) * (0.85 + 0.25 * uScale);
    vec2 qp = p * rot2D(sin(t * 0.45 + z * 1.8) * 0.32);
    float dSq = abs(sdSquare(qp, rad));
    float env = smoothstep(0.04, 0.20, z) * (1.0 - smoothstep(0.85, 1.0, z));
    vec3 fc = mix(proPalette(0.84), proPalette(0.52), z);
    col += renderNeonTube(dSq, w * (0.5 + 0.6 * z), fc) * env * 0.85;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_GMB16_SLIDER_RIBS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 col = vec3(0.0);
  float w = mix(0.005, 0.014, uThickness);
  int ribs = 8 + int(uComplexity * 6.0);

  for (int i = 0; i < 14; i++) {
    if (i >= ribs) break;
    float fi = float(i);
    float u = (fi / float(ribs - 1)) * 2.0 - 1.0;
    float slideY = sin(t * 1.35 + fi * 0.48) * 0.28;
    vec2 qp = p - vec2(u * 0.92, slideY);
    float dRib = sdRoundedBox(qp, vec2(0.042, 0.36 + 0.14 * sin(t + fi)), 0.012);
    vec3 rc = mix(proPalette(0.84), proPalette(0.52), fi / float(ribs));
    col = mix(col, vec3(0.035, 0.04, 0.06), flatFill(dRib));
    col += renderNeonTube(abs(dRib), w * 0.85, rc) * 0.85;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_GMB16_SLIDER_PINWHEEL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 col = vec3(0.0);
  float w = mix(0.004, 0.013, uThickness);
  const int BLADES = 8;

  for (int i = 0; i < BLADES; i++) {
    float fi = float(i);
    float ang = fi * TAU / float(BLADES) + t * 0.45;
    vec2 qp = p * rot2D(-ang) - vec2(0.38 + 0.14 * sin(t * 1.1 + fi), 0.0);
    float dBlade = sdRoundedBox(qp, vec2(0.28, 0.055), 0.015);
    vec3 bc = mix(proPalette(0.84), proPalette(0.52), mod(fi, 2.0));
    col = mix(col, vec3(0.04, 0.045, 0.065), flatFill(dBlade));
    col += renderNeonTube(abs(dBlade), w, bc) * 0.88;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_GMB16_SLIDER_STAGE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 col = vec3(0.0);
  float w = mix(0.005, 0.015, uThickness);

  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float z = fract(fi / 6.0 + t * 0.22);
    float yOff = (0.5 - z) * 0.45;
    float halfW = 0.22 + z * 0.92;
    float dArch = abs(max(abs(p.x) - halfW, p.y - (yOff + 0.42)));
    float env = smoothstep(0.04, 0.22, z) * (1.0 - smoothstep(0.84, 1.0, z));
    vec3 ac = mix(proPalette(0.84), proPalette(0.52), z);
    col += renderNeonTube(dArch, w, ac) * step(-0.55, p.y) * env * 0.90;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_GMB16_SLIDER_CROSS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 col = vec3(0.0);
  float w = mix(0.005, 0.014, uThickness);

  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float shift = sin(t * 1.15 + fi * 0.8) * 0.34;
    vec2 pH = p - vec2(shift, (fi - 2.5) * 0.22);
    float dBar = sdRoundedBox(pH, vec2(0.48, 0.045), 0.012);
    vec3 bc = mix(proPalette(0.84), proPalette(0.52), mod(fi, 2.0));
    col = mix(col, vec3(0.035, 0.04, 0.06), flatFill(dBar));
    col += renderNeonTube(abs(dBar), w, bc) * 0.88;
  }
  float dVert = sdRoundedBox(p, vec2(0.055, 0.78), 0.015);
  col = mix(col, vec3(0.04, 0.045, 0.065), flatFill(dVert));
  col += renderNeonTube(abs(dVert), w * 1.15, proPalette(0.52));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_GMB16_SPHERE_SLICE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float R = 0.48 + 0.10 * uScale;
  float r = length(p);
  vec3 cMag = proPalette(0.84);
  vec3 cCyn = proPalette(0.52);
  vec3 col = cMag * exp(-abs(r - R) * 14.0) * 0.45;

  if (r <= R) {
    float z = sqrt(max(R * R - r * r, 0.0001));
    vec3 n = normalize(vec3(p, z));
    vec3 nr = rot3Y(rot3X(n, 0.35 * sin(t * 0.7)), t * 0.65);
    float slice = abs(fract(nr.y * 5.0 + 0.25 * sin(nr.x * 3.0)) - 0.5);
    float neonSeam = exp(-abs(slice - 0.18) * 32.0);
    col = studioShade3D(n, vec3(0.0, 0.0, -1.0), vec3(0.04, 0.045, 0.06), cCyn, 0.96);
    col += mix(cMag, cCyn, 0.5 + 0.5 * nr.x) * neonSeam * 1.15;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_GMB16_SPHERE_SHELLS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  float R = 0.40 + 0.09 * uScale;
  vec3 cMag = proPalette(0.84);
  vec3 cCyn = proPalette(0.52);
  vec3 col = vec3(0.0);

  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    vec2 qp = p * rot2D(t * 0.45 * (fi - 1.0) + fi * 0.8);
    qp.y *= 1.45;
    float dShell = abs(length(qp) - (R + 0.14 + fi * 0.09));
    float arc = smoothstep(0.0, 0.2, sin(atan(qp.y, qp.x) * 2.0 + t + fi));
    col += renderNeonTube(dShell, mix(0.006, 0.015, uThickness), mix(cMag, cCyn, fi * 0.5)) * arc * 0.88;
  }

  if (r <= R) {
    float z = sqrt(max(R * R - r * r, 0.0001));
    vec3 n = normalize(vec3(p, z));
    col = studioShade3D(n, vec3(0.0, 0.0, -1.0), vec3(0.045, 0.05, 0.07), cMag, 0.96);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_GMB16_SPHERE_CORE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  float R = 0.46 + 0.09 * uScale;
  vec3 cCore = proPalette(0.84);
  vec3 cRing = proPalette(0.52);
  vec3 col = cRing * exp(-abs(r - R * 1.18) * 18.0) * 0.65;

  if (r <= R) {
    float z = sqrt(max(R * R - r * r, 0.0001));
    vec3 n = normalize(vec3(p, z));
    vec3 nr = rot3X(rot3Y(n, t * 0.55), 0.35);
    float bandGap = abs(nr.y);
    float coreGlow = exp(-bandGap * 14.0) * (1.0 + 0.4 * uBeatPulse);
    col = studioShade3D(n, vec3(0.0, 0.0, -1.0), vec3(0.035, 0.04, 0.055), cRing, 0.95);
    col += cCore * coreGlow * 1.25;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_GMB16_TRI_PRISM = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 col = vec3(0.0);
  float w = mix(0.005, 0.014, uThickness);

  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float rad = (0.18 + fi * 0.11) * (0.85 + 0.25 * uScale);
    vec2 qp = p * rot2D(t * 0.30 * (mod(fi, 2.0) < 0.5 ? 1.0 : -1.0) + fi * 0.28);
    float dOuter = sdEquilateralTriangle(qp, rad);
    float dInner = sdEquilateralTriangle(qp, rad - 0.05);
    float dFrame = max(dOuter, -dInner);
    vec3 tc = mix(proPalette(0.84), proPalette(0.52), mod(fi, 2.0));
    col = mix(col, vec3(0.035, 0.04, 0.06), flatFill(dFrame) * 0.88);
    col += renderNeonTube(abs(dFrame), w, tc) * 0.88;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_GMB16_TRI_TUNNEL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 col = vec3(0.0);
  float w = mix(0.004, 0.013, uThickness);
  const int FRAMES = 9;

  for (int i = 0; i < FRAMES; i++) {
    float fi = float(i);
    float z = fract(fi / float(FRAMES) + t * 0.25);
    float rad = 0.07 * exp(z * 2.95) * (0.85 + 0.25 * uScale);
    vec2 qp = p * rot2D(sin(t * 0.45 + z * 1.5) * 0.28);
    float dTri = abs(sdEquilateralTriangle(qp, rad));
    float env = smoothstep(0.04, 0.20, z) * (1.0 - smoothstep(0.84, 1.0, z));
    vec3 tc = mix(proPalette(0.84), proPalette(0.52), z);
    col += renderNeonTube(dTri, w * (0.5 + 0.6 * z), tc) * env * 0.88;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK FRX16 (712..727): SPRY RECURSION & FRACTALS — NAUTILUS & CIUDADELAS 3D
// ============================================================================

const SHADER_FRX16_GOLD_LEAF_NAUTILUS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.38;
  vec3 cGold = mix(vec3(0.95, 0.72, 0.22), proPalette(0.14), 0.30);
  vec3 col = vec3(0.015, 0.012, 0.010);

  const int SCALES = 28;
  for (int i = 0; i < SCALES; i++) {
    float fi = float(i);
    float prog = fi / float(SCALES);
    float a = fi * 0.62 - t * 0.85;
    float r = 0.06 * exp(prog * 2.45) * (0.85 + 0.25 * uScale);
    vec2 center = vec2(cos(a), sin(a)) * r * 0.55;
    vec2 qp = p - center;
    float sRad = 0.04 + prog * 0.16;
    float d = length(qp) - sRad;
    if (d < 0.03) {
      vec2 gn = qp / max(sRad, 0.01);
      float z = sqrt(max(1.0 - dot(gn, gn), 0.0001));
      vec3 n = normalize(vec3(gn, z));
      col = mix(col, studioShade3D(n, vec3(0.0, 0.0, -1.0), cGold * (0.45 + 0.5 * prog), vec3(0.98, 0.88, 0.55), 0.95), flatFill(d));
    }
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FRX16_ELECTRIC_NAUTILUS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 cPurp = mix(vec3(0.62, 0.24, 0.98), proPalette(0.76), 0.35);
  vec3 cEdge = proPalette(0.45);
  vec3 col = vec3(0.015, 0.01, 0.03);

  const int SHELLS = 26;
  for (int i = 0; i < SHELLS; i++) {
    float fi = float(i);
    float prog = fi / float(SHELLS);
    float a = fi * 0.55 + t * 0.9;
    float r = 0.05 * exp(prog * 2.5);
    vec2 qp = (p - vec2(cos(a), sin(a)) * r * 0.52) * rot2D(-a);
    float rad = 0.035 + prog * 0.15;
    float d = sdHexagon(qp, rad);
    vec2 grad = vec2(dFdx(d), dFdy(d));
    vec3 shellLit = shadeBevelShape(d, grad, max(rad * 0.28, 0.015), cPurp * (0.35 + 0.5 * prog), cEdge, 0.85);
    col = mix(col, shellLit, flatFill(d));
    col += cEdge * flatStroke(d, 0.004) * 0.65;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FRX16_MATH_FERN = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  vec3 cMint = mix(vec3(0.14, 0.88, 0.72), proPalette(0.42), 0.35);
  vec3 cDeep = vec3(0.04, 0.16, 0.22);
  vec3 col = vec3(0.015, 0.025, 0.03);

  const int FRONDS = 24;
  for (int i = 0; i < FRONDS; i++) {
    float fi = float(i);
    float prog = fi / float(FRONDS);
    float ang = prog * TAU * 1.4 - t * 0.6;
    vec2 center = vec2((prog - 0.5) * 1.25, sin(prog * 5.0 + t * 0.9) * 0.28);
    vec2 qp = (p - center) * rot2D(ang);
    float rad = 0.06 + 0.14 * sin(prog * PI);
    float d = sdRoundedBox(qp, vec2(rad, rad * 0.42), 0.02);
    vec2 grad = vec2(dFdx(d), dFdy(d));
    vec3 leafLit = shadeBevelShape(d, grad, 0.03, mix(cDeep, cMint, prog), cMint, 0.78);
    col = mix(col, leafLit, flatFill(d));
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FRX16_SHELL_VORTEX = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float r = length(p);
  float a = atan(p.y, p.x);
  float spiral = log(max(r, 0.04)) * 4.5 + a * 1.0 - t * 1.1;
  float ribs = 0.5 + 0.5 * sin(spiral * 6.0);
  float plate = smoothstep(0.15, 0.85, ribs);
  vec3 cSteel = mix(vec3(0.32, 0.56, 0.78), proPalette(0.55), 0.35);
  vec3 col = cSteel * (0.25 + 0.75 * plate) * smoothstep(0.04, 0.25, r);
  col += proPalette(0.75) * pow(max(plate, 0.0001), 4.0) * 0.45;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FRX16_TWIZZLER_ANEMONE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  float a = atan(p.y, p.x);
  float arms = 12.0 + floor(uComplexity * 8.0);
  float twist = a + sin(r * 5.0 - t * 1.4) * 0.65;
  float ridge = 0.5 + 0.5 * cos(twist * arms);
  float dRing = abs(r - (0.38 + 0.14 * sin(twist * arms * 0.5)));
  vec3 cRuby = mix(vec3(0.95, 0.16, 0.32), proPalette(0.06), 0.35);
  vec3 col = mix(vec3(0.12, 0.14, 0.18), cRuby, ridge) * exp(-dRing * 5.5) * (0.75 + 0.45 * ridge);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FRX16_ALIEN_SHELL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 col = vec3(0.015, 0.01, 0.025);
  const int RINGS = 16;

  for (int i = 0; i < RINGS; i++) {
    float fi = float(i);
    float prog = fract(fi / float(RINGS) + t * 0.18);
    float rad = 0.08 * exp(prog * 2.65);
    float dots = 10.0;
    float spin = t * 0.35 + prog * 1.8;
    float env = smoothstep(0.05, 0.25, prog) * (1.0 - smoothstep(0.82, 1.0, prog));
    for (int k = 0; k < 10; k++) {
      float a = float(k) * TAU / dots + spin;
      vec2 center = vec2(cos(a), sin(a)) * rad;
      float orbR = 0.025 + prog * 0.045;
      float d = length(p - center) - orbR;
      if (d < 0.015) {
        vec3 oc = mix(proPalette(0.75), proPalette(0.38), mod(fi, 2.0));
        col += oc * (flatFill(d) * 0.75 + exp(-max(d, 0.0) * 32.0) * 0.5) * env;
      }
    }
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FRX16_ABYSS_RIBS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  float a = atan(p.y, p.x);
  float ribs = 16.0 + floor(uComplexity * 10.0);
  float spiralA = a + log(max(r, 0.05)) * 1.8 - t * 0.9;
  float ribVal = 0.5 + 0.5 * cos(spiralA * ribs);
  float ribbon = smoothstep(0.25, 0.78, ribVal);
  vec3 cViolet = proPalette(0.76);
  vec3 cIce = proPalette(0.50);
  vec3 col = mix(cViolet, cIce, smoothstep(-0.5, 0.6, p.y)) * ribbon * smoothstep(0.06, 0.45, r) * 1.15;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FRX16_SPIRAL_TURBINE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  float a = atan(p.y, p.x);
  float blades = 18.0 + floor(uComplexity * 10.0);
  float swirl = a + 1.4 / max(r, 0.14) - t * 1.15;
  float vane = sin(swirl * blades);
  float shade = 0.32 + 0.68 * smoothstep(-0.8, 0.8, vane);
  vec3 cChrome = mix(vec3(0.68, 0.74, 0.82), proPalette(0.55), 0.25);
  vec3 col = cChrome * shade * smoothstep(0.05, 0.22, r);
  col += proPalette(0.18) * exp(-abs(r - 0.14) * 18.0) * 0.75;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FRX16_EVILUTION_ECLIPSE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float r = length(p);
  float a = atan(p.y, p.x);
  // Chrome liquid droplet field orbiting glowing eclipse rim
  float dRing = abs(r - (0.30 + 0.06 * uScale));
  vec3 col = vec3(0.95) * exp(-dRing * 22.0) * (0.9 + 0.35 * uBeatPulse);

  float cellA = a / TAU * 20.0 + sin(r * 6.0 - t * 0.8) * 0.3;
  float cellR = r * 9.0 - t * 1.6;
  vec2 cid = floor(vec2(cellA, cellR));
  vec2 cf = fract(vec2(cellA, cellR)) - 0.5;
  float drop = flatFill(length(cf) - (0.16 + 0.14 * hash21(cid))) * smoothstep(0.28, 0.55, r);
  float chromeSpec = 0.35 + 0.65 * smoothstep(-0.3, 0.3, cf.x + cf.y);
  col += vec3(0.75, 0.80, 0.88) * drop * chromeSpec;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FRX16_GOURDYNE_FLOOR = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float py = abs(p.y) + 0.055;
  float z = 0.85 / py;
  vec2 uv = vec2(p.x * z, z + t * 1.8);

  // Sustrato metálico oscuro + circuitos fractales dorados biselados
  vec2 g = uv * (1.25 + 0.45 * uScale);
  for (int i = 0; i < 3; i++) {
    g = abs(fract(g) - 0.5) * 2.0;
  }
  float trace = min(g.x, g.y);
  float gridLine = min(abs(fract(uv.x * 0.5) - 0.5), abs(fract(uv.y * 0.5) - 0.5));
  float fog = exp(-z * 0.095) * smoothstep(0.055, 0.24, py);

  vec3 cGold = mix(vec3(0.98, 0.74, 0.20), proPalette(0.14), 0.32);
  vec3 cCyan = proPalette(0.56);
  vec3 cMetal = vec3(0.05, 0.055, 0.085) + cCyan * exp(-gridLine * 16.0) * 0.16;

  // Paquetes de datos luminosos viajando por el circuito en perspectiva
  float packet = exp(-abs(fract(uv.y * 0.22 - t * 0.85) - 0.5) * 14.0);
  float bevelCore = 1.0 - smoothstep(0.02, 0.11, trace);
  float traceGlow = exp(-trace * 8.5);
  vec3 col = cMetal * fog;
  col += cGold * (traceGlow * 1.05 + bevelCore * 0.55) * fog;
  col += mix(cGold, vec3(1.0, 0.96, 0.82), 0.55) * packet * traceGlow * fog * (0.90 + 0.45 * uBeatPulse);

  // Bruma luminosa en el horizonte para eliminar la franja negra en p.y == 0
  float horizonMist = exp(-abs(p.y) * 5.8);
  col += mix(cGold, cCyan, 0.42 + 0.18 * sin(t * 0.6)) * horizonMist * (0.42 + 0.22 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FRX16_GEO_CORRIDOR = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 col = vec3(0.02, 0.025, 0.035);
  float w = mix(0.004, 0.013, uThickness);
  const int ARCHES = 10;

  for (int i = 0; i < ARCHES; i++) {
    float fi = float(i);
    float z = fract(fi / float(ARCHES) + t * 0.24);
    float sc = 0.07 * exp(z * 2.95) * (0.85 + 0.25 * uScale);
    vec2 qp = p * rot2D(z * 0.55 * sin(t * 0.4));
    float dOuter = sdHexagon(qp, sc);
    float dInner = sdHexagon(qp, sc * 0.74);
    float dFrame = max(dOuter, -dInner);
    float env = smoothstep(0.04, 0.20, z) * (1.0 - smoothstep(0.84, 1.0, z));
    vec3 ac = proPalette(fract(z * 0.65 + fi * 0.08));
    col = mix(col, studioShade3D(vec3(qp * 2.0, 1.0), vec3(0.0, 0.0, -1.0), ac * 0.28, ac, 0.94), flatFill(dFrame) * env);
    col += renderNeonTube(abs(dInner), w, ac) * env * 0.75;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FRX16_TRISCAPE_FRACTAL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec2 q = p * (1.35 + 0.45 * uScale) * rot2D(t * 0.14);
  float trap = 9.0;
  for (int i = 0; i < 4; i++) {
    q = abs(q);
    if (q.x < q.y) q = q.yx;
    q = q * 1.45 - vec2(0.78 + 0.08 * sin(t * 0.7), 0.36);
    q *= rot2D(0.45);
    trap = min(trap, abs(sdEquilateralTriangle(q, 0.28)));
  }
  vec3 c1 = proPalette(0.18);
  vec3 c2 = proPalette(0.62);
  vec3 col = mix(c1, c2, clamp(length(q) * 0.4, 0.0, 1.0)) * exp(-trap * 12.0) * 1.2;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FRX16_MERKADIA_CITADEL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 ro = vec3(0.0, 0.0, -3.2);
  vec3 rd = normalize(vec3(p, 1.65));
  float dist = 0.0;
  bool hit = false;
  vec3 hitQ = vec3(0.0);

  for (int i = 0; i < 40; i++) {
    vec3 q = rot3Y(rot3X(ro + rd * dist, 0.45 + 0.18 * sin(t * 0.6)), t * 0.48);
    for (int k = 0; k < 3; k++) {
      q = abs(q) - vec3(0.32, 0.28, 0.32);
      q.xz *= rot2D(0.55);
    }
    float d = sdRoundBox3D(q, vec3(0.18), 0.02);
    if (d < 0.005) { hit = true; hitQ = q; break; }
    dist += d * 0.72;
    if (dist > 6.5) break;
  }

  vec3 cCitadel = proPalette(0.24);
  vec3 cAccent = proPalette(0.66);
  vec3 col = cAccent * exp(-length(p) * 3.4) * 0.25;
  if (hit) {
    vec3 n = normalize(sign(hitQ));
    col = studioShade3D(n, rd, cCitadel * 0.35, cAccent, 0.94);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FRX16_SPHERICAL_WEB = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float r = length(p);
  float R = 0.50 + 0.10 * uScale;
  vec3 cWeb = proPalette(0.52);
  vec3 col = cWeb * exp(-abs(r - R) * 14.0) * 0.42;

  if (r <= R) {
    float z = sqrt(max(R * R - r * r, 0.0001));
    vec3 n = normalize(vec3(p, z));
    vec3 nr = rot3Y(rot3X(n, t * 0.4), t * 0.65);
    float s1 = abs(fract(nr.x * 5.0 + nr.y * 4.0) - 0.5);
    float s2 = abs(fract(nr.z * 5.0 - nr.y * 4.0) - 0.5);
    float web = min(s1, s2);
    col = studioShade3D(n, vec3(0.0, 0.0, -1.0), vec3(0.03, 0.04, 0.07), cWeb, 0.95);
    col += renderNeonTube(web, 0.032, cWeb) * 0.95;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FRX16_PULSE_TENTACLES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 col = vec3(0.0);
  const int ARMS = 10;

  for (int i = 0; i < ARMS; i++) {
    float fi = float(i);
    float baseA = fi * TAU / float(ARMS) + t * 0.25;
    vec2 qp = p * rot2D(-baseA);
    float waveY = sin(qp.x * 6.5 - t * 2.4 + fi) * 0.08 * smoothstep(0.0, 0.5, qp.x);
    float dArm = abs(qp.y - waveY);
    float armMask = step(0.04, qp.x) * (1.0 - smoothstep(0.15, 1.25, qp.x));
    float seg = 0.5 + 0.5 * sin(qp.x * 28.0 - t * 4.0);
    vec3 ac = proPalette(fract(fi / float(ARMS) + 0.15));
    col += ac * exp(-dArm * 38.0) * (0.45 + 0.55 * seg) * armMask;
  }
  col += proPalette(0.18) * exp(-length(p) * 7.0) * (0.85 + 0.4 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FRX16_ALUMINUM_GEAR = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  vec3 col = vec3(0.02, 0.025, 0.032);
  vec3 cMetal = mix(vec3(0.72, 0.78, 0.86), proPalette(0.55), 0.25);

  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    float dir = (mod(fi, 2.0) < 0.5) ? 1.0 : -1.0;
    float r = length(p);
    float a = atan(p.y, p.x) + t * (0.35 + fi * 0.18) * dir;
    float R = 0.28 + fi * 0.22;
    float teeth = 12.0 + fi * 6.0;
    float gearR = R + 0.045 * smoothstep(-0.3, 0.3, cos(a * teeth));
    float dGear = max(r - gearR, (R - 0.11) - r);
    vec2 grad = vec2(dFdx(dGear), dFdy(dGear));
    vec3 gLit = shadeBevelShape(dGear, grad, 0.028, cMetal * (0.48 + 0.16 * fi), proPalette(0.45), 0.88);
    col = mix(col, gLit, flatFill(dGear));
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

export const EXTRA_SHADERS_GMB_FRX = [
  SHADER_GMB16_GYRO_RINGS,
  SHADER_GMB16_TRIPLE_GYRO,
  SHADER_GMB16_CIRCLE_TUNNEL,
  SHADER_GMB16_ORBIT_PENDULUM,
  SHADER_GMB16_NESTED_CUBES,
  SHADER_GMB16_CUBE_PILLARS,
  SHADER_GMB16_CUBE_CORRIDOR,
  SHADER_GMB16_SLIDER_RIBS,
  SHADER_GMB16_SLIDER_PINWHEEL,
  SHADER_GMB16_SLIDER_STAGE,
  SHADER_GMB16_SLIDER_CROSS,
  SHADER_GMB16_SPHERE_SLICE,
  SHADER_GMB16_SPHERE_SHELLS,
  SHADER_GMB16_SPHERE_CORE,
  SHADER_GMB16_TRI_PRISM,
  SHADER_GMB16_TRI_TUNNEL,
  SHADER_FRX16_GOLD_LEAF_NAUTILUS,
  SHADER_FRX16_ELECTRIC_NAUTILUS,
  SHADER_FRX16_MATH_FERN,
  SHADER_FRX16_SHELL_VORTEX,
  SHADER_FRX16_TWIZZLER_ANEMONE,
  SHADER_FRX16_ALIEN_SHELL,
  SHADER_FRX16_ABYSS_RIBS,
  SHADER_FRX16_SPIRAL_TURBINE,
  SHADER_FRX16_EVILUTION_ECLIPSE,
  SHADER_FRX16_GOURDYNE_FLOOR,
  SHADER_FRX16_GEO_CORRIDOR,
  SHADER_FRX16_TRISCAPE_FRACTAL,
  SHADER_FRX16_MERKADIA_CITADEL,
  SHADER_FRX16_SPHERICAL_WEB,
  SHADER_FRX16_PULSE_TENTACLES,
  SHADER_FRX16_ALUMINUM_GEAR
];
