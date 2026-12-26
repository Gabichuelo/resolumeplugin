/**
 * AETHER-VJ: Extra Shaders Pack 29 — Mega-Banks LSR16 & FRF16 (Indices 1016..1047)
 *   - BANK LSR16 (1016..1031) [LSR16]: Laser Bass — Volumetric Stage Laser Fans & Crossing Prism Beams (16)
 *   - BANK FRF16 (1032..1047) [FRF16]: Ferrofluids & 3D Greeble — Liquid Chrome, Magnetic Peaks & Totems (16)
 */

import { COMMON_GLSL_HEADER } from './common.glsl.js';

// ============================================================================
// BANK LSR16 (1016..1031): LASER BASS — VOLUMETRIC STAGE LASER FANS
// ============================================================================

const SHADER_LSR16_BLUG_LASER_PULSE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.56;
  vec3 cA = mix(vec3(0.08, 0.96, 0.42), proPalette(0.32), 0.30);
  vec3 cB = mix(vec3(0.10, 0.55, 1.00), proPalette(0.62), 0.35);
  float haze = (0.35 + 0.65 * proFbm(p * 1.8 + vec2(t * 0.25, -t * 0.18))) * (0.45 + 0.55 * uAudioFFT.x);
  vec3 col = mix(cB, cA, 0.5 + 0.5 * sin(p.x * 2.0 + t)) * haze * 0.18;
  float w = mix(0.004, 0.012, uThickness);

  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float side = (mod(fi, 2.0) < 0.5) ? -1.0 : 1.0;
    vec2 orig = vec2(side * (0.58 + 0.18 * sin(t * 0.7 + fi)), -0.78);
    float ang = 1.5708 - side * (0.28 + 0.26 * sin(t * (0.9 + fi * 0.17) + fi * 1.4));
    vec2 dir = vec2(cos(ang), sin(ang));
    vec2 d = p - orig;
    float proj = dot(d, dir);
    float perp = abs(d.x * dir.y - d.y * dir.x);
    float forward = smoothstep(-0.02, 0.12, proj);
    float fade = exp(-max(proj, 0.0) * 0.48) * forward;
    vec3 bc = (side < 0.0) ? cA : cB;
    float core = w / max(perp + w * 0.5, 0.002);
    float fan = exp(-perp * 8.5) * (0.35 + 0.65 * haze);
    col += bc * (core * 0.65 + fan * 0.42) * fade * (0.78 + 0.52 * uBeatPulse);
  }
  col += mix(cA, cB, 0.5) * exp(-length(p - vec2(0.0, -0.75)) * 2.6) * (0.35 + 0.35 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LSR16_CHROMA_LASER_SKY = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  vec2 orig = vec2(0.0, -0.82);
  vec2 d = p - orig;
  float dist = length(d);
  float ang = atan(d.y, d.x);
  float fan = smoothstep(0.35, 0.95, sin(ang) * 1.05);
  float n1 = proFbm(vec2(ang * 3.8 + t * 0.35, dist * 1.4 - t * 0.42));
  float n2 = proFbm(vec2(ang * 6.5 - t * 0.55, dist * 2.1 - t * 0.30));
  vec3 cHue = proPalette(fract(ang * 0.55 + t * 0.14));
  float rays = pow(max(0.5 + 0.5 * sin(ang * (14.0 + 10.0 * uComplexity) + t * 1.1), 0.0001), 4.0);
  float sheet = (0.35 * n1 + 0.65 * n2) * fan * exp(-dist * 0.55);
  vec3 col = cHue * (sheet * 1.25 + rays * fan * exp(-dist * 0.42) * 0.95) * (0.75 + 0.55 * uAudioFFT.y);
  col += vec3(0.95, 0.98, 1.0) * exp(-dist * 3.4) * (0.6 + 0.5 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LSR16_CHROMATIC_BEAT = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.54;
  vec2 orig = vec2(0.0, -0.04);
  vec2 d = p - orig;
  float dist = length(d);
  float ang = atan(d.y, d.x);
  vec3 col = vec3(0.0);
  float w = mix(0.004, 0.011, uThickness);

  for (int i = 0; i < 8; i++) {
    float fi = float(i);
    float side = (fi < 4.0) ? -1.0 : 1.0;
    float k = mod(fi, 4.0);
    float sweep = 0.08 + k * 0.11 + 0.06 * sin(t * 1.3 + fi * 0.8);
    float target = (side > 0.0) ? sweep : (PI - sweep);
    float diff = abs(sin(ang - target));
    float ray = (w / max(diff + w * 0.35, 0.003)) * smoothstep(-0.08, 0.18, d.x * side);
    vec3 rc = proPalette(fract(fi * 0.14 + t * 0.12));
    col += rc * ray * exp(-dist * 0.65) * 0.72;
  }
  float horizon = exp(-abs(d.y) * 32.0) * exp(-abs(d.x) * 0.7);
  col += proPalette(0.55) * horizon * (0.9 + 0.7 * uBeatPulse);
  col += vec3(1.0) * exp(-dist * 6.5) * (0.85 + 0.6 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LSR16_CRIMSON_LASER_BEAT = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.52;
  vec2 d = p - vec2(0.0, -0.08);
  float dist = length(d);
  float ang = atan(d.y, d.x);
  float haze = 0.45 + 0.55 * proFbm(vec2(p.x * 2.5 + t * 0.4, p.y * 2.2 - t * 0.25));
  vec3 cRed = mix(vec3(1.0, 0.12, 0.08), proPalette(0.05), 0.25);
  vec3 cCore = mix(vec3(1.0, 0.62, 0.24), vec3(1.0), 0.35);
  float fan = smoothstep(-0.02, 0.25, d.y) * exp(-dist * 0.65);
  float rays = pow(max(0.5 + 0.5 * sin(ang * (18.0 + 12.0 * uComplexity) + sin(t * 0.8) * 1.6), 0.0001), 6.0);
  float floorGlow = exp(-abs(d.y) * 14.0) * exp(-abs(d.x) * 1.1);
  vec3 col = cRed * fan * (haze * 0.85 + rays * 1.55) * (0.78 + 0.55 * uBeatPulse);
  col += cCore * floorGlow * 0.72;
  col += cCore * exp(-dist * 5.0) * (0.7 + 0.5 * uAudioFFT.x);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LSR16_CROSSING_CHROMA = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.58;
  vec3 col = vec3(0.0);
  float w = mix(0.0035, 0.011, uThickness);

  for (int i = 0; i < 10; i++) {
    float fi = float(i);
    float side = (fi < 5.0) ? -1.0 : 1.0;
    float idx = mod(fi, 5.0);
    vec2 orig = vec2(side * 0.14, -0.10);
    float ang = (side > 0.0)
      ? (0.16 + idx * 0.13 + 0.08 * sin(t * 1.1 + idx))
      : (PI - (0.16 + idx * 0.13 + 0.08 * cos(t * 1.0 + idx)));
    vec2 dir = vec2(cos(ang), sin(ang));
    vec2 d = p - orig;
    float proj = dot(d, dir);
    float perp = abs(d.x * dir.y - d.y * dir.x);
    float mask = smoothstep(-0.02, 0.08, proj) * exp(-max(proj, 0.0) * 0.42);
    vec3 lc = proPalette(fract(fi * 0.11 + t * 0.09));
    col += lc * (w / max(perp + w * 0.45, 0.002)) * mask * 0.85;
  }
  col += proPalette(0.5) * exp(-abs(p.y + 0.10) * 28.0) * exp(-abs(p.x) * 0.8) * 0.85;
  col += vec3(1.0) * exp(-length(p - vec2(0.0, -0.10)) * 5.2) * (0.7 + 0.5 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LSR16_DARKNESS_BEAMS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.60;
  vec3 col = vec3(0.0);
  vec3 cMag = mix(vec3(0.98, 0.16, 0.86), proPalette(0.84), 0.30);
  vec3 cInd = mix(vec3(0.32, 0.36, 1.00), proPalette(0.62), 0.30);
  float w = mix(0.003, 0.009, uThickness);

  for (int i = 0; i < 8; i++) {
    float fi = float(i);
    float side = (fi < 4.0) ? -1.0 : 1.0;
    float idx = mod(fi, 4.0);
    vec2 orig = vec2(side * 0.68, -0.82);
    float a = 1.5708 - side * (0.14 + idx * 0.14 + 0.18 * sin(t * 0.95 + fi * 0.7));
    vec2 dir = vec2(cos(a), sin(a));
    vec2 d = p - orig;
    float proj = dot(d, dir);
    float perp = abs(d.x * dir.y - d.y * dir.x);
    float mask = smoothstep(-0.02, 0.06, proj) * exp(-max(proj, 0.0) * 0.32);
    vec3 lc = mix(cMag, cInd, idx / 3.0);
    col += renderNeonTube(perp, w, lc) * mask * 0.78 * (0.8 + 0.45 * uBeatPulse);
  }
  col += cMag * exp(-length(p - vec2(-0.68, -0.82)) * 3.8) * 0.55;
  col += cInd * exp(-length(p - vec2( 0.68, -0.82)) * 3.8) * 0.55;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LSR16_DUAL_LASER_BEAT = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.58;
  vec3 cG = mix(vec3(0.32, 1.00, 0.18), proPalette(0.34), 0.25);
  vec3 cY = mix(vec3(1.00, 0.92, 0.22), proPalette(0.16), 0.25);
  vec2 o1 = vec2(-0.36 + 0.16 * sin(t * 0.7), 0.62);
  vec2 o2 = vec2( 0.36 - 0.16 * cos(t * 0.6), -0.62);
  vec3 col = vec3(0.0);
  float haze = 0.5 + 0.5 * proFbm(p * 2.4 + vec2(t * 0.3, -t * 0.2));

  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    vec2 orig = (i < 3) ? o1 : o2;
    float baseA = (i < 3) ? -1.5708 : 1.5708;
    float a = baseA + (mod(fi, 3.0) - 1.0) * 0.34 + 0.28 * sin(t * 1.15 + fi * 1.2);
    vec2 dir = vec2(cos(a), sin(a));
    vec2 d = p - orig;
    float proj = dot(d, dir);
    float perp = abs(d.x * dir.y - d.y * dir.x);
    float beam = (0.008 / max(perp + 0.004, 0.002) + exp(-perp * 11.0) * 0.45 * haze);
    beam *= smoothstep(-0.02, 0.10, proj) * exp(-max(proj, 0.0) * 0.42);
    col += mix(cG, cY, fi / 5.0) * beam * 0.68 * (0.8 + 0.5 * uBeatPulse);
  }
  col += vec3(1.0, 1.0, 0.85) * (exp(-length(p - o1) * 5.0) + exp(-length(p - o2) * 5.0)) * 0.75;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LSR16_FIRE_LASERS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.50;
  vec2 pm = vec2(abs(p.x), p.y);
  vec2 orig = vec2(0.42, 0.68);
  vec2 d = pm - orig;
  float dist = length(d);
  float ang = atan(d.y, d.x);
  float smoke = proFbm(pm * 3.0 + vec2(-t * 0.35, t * 0.42));
  float fan = smoothstep(0.18, 0.85, -sin(ang)) * exp(-dist * 0.48);
  float rays = pow(max(0.5 + 0.5 * sin(ang * (12.0 + 10.0 * uComplexity) + t * 1.4), 0.0001), 5.0);
  vec3 cFire = mix(vec3(1.0, 0.16, 0.04), vec3(1.0, 0.78, 0.12), smoke * 0.75 + rays * 0.25);
  cFire = mix(cFire, proPalette(0.08 + 0.12 * smoke), 0.25);
  vec3 col = cFire * (fan * (0.45 + 0.85 * smoke) + fan * rays * 1.35) * (0.78 + 0.55 * uAudioFFT.x);
  col += vec3(1.0, 0.90, 0.55) * exp(-dist * 4.5) * 0.92;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LSR16_FULL_SPECTRUM_RAYS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  vec2 orig = vec2(0.0, 0.08);
  vec2 d = p - orig;
  float dist = length(d);
  float ang = atan(d.y, d.x);
  float fanMask = smoothstep(-0.02, 0.18, -d.y) * exp(-dist * 0.38);
  float stripe = pow(max(0.5 + 0.5 * sin(ang * (28.0 + 18.0 * uComplexity) + sin(t * 0.6) * 2.0), 0.0001), 6.0);
  float hue = fract((ang + PI) / PI + t * 0.12);
  vec3 cSpec = proPalette(hue);
  vec3 col = cSpec * (stripe * 1.45 + 0.18) * fanMask * (0.82 + 0.48 * uAudioFFT.y);
  col += vec3(1.0) * exp(-abs(d.y) * 36.0) * exp(-abs(d.x) * 0.65) * 0.85;
  col += vec3(1.0) * exp(-dist * 7.0) * (0.8 + 0.5 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LSR16_LASER_CROSSING_WEB = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 cGrn = mix(vec3(0.16, 0.98, 0.28), proPalette(0.33), 0.25);
  vec3 col = vec3(0.0);
  float w = mix(0.0025, 0.007, uThickness);

  for (int i = 0; i < 14; i++) {
    float fi = float(i);
    float u = (fi / 13.0) * 2.0 - 1.0;
    vec2 a = vec2(u * 1.1, 0.88);
    vec2 b = vec2(-u * 1.1 + 0.35 * sin(t + fi * 0.45), -0.88);
    float d = sdSegment(p, a, b);
    col += cGrn * (w / max(d + w * 0.4, 0.002)) * 0.42;
    vec2 c = vec2(u * 1.25, -0.88);
    vec2 e = vec2(sin(t * 0.8 + fi * 0.3) * 0.85, 0.88);
    col += cGrn * (w / max(sdSegment(p, c, e) + w * 0.4, 0.002)) * 0.28;
  }
  col *= (0.75 + 0.55 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LSR16_LASER_FALLS_CURTAIN = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.52;
  vec2 pm = vec2(abs(p.x), p.y);
  vec3 cCyan = mix(vec3(0.10, 0.65, 1.0), proPalette(0.55), 0.30);
  vec3 cAcid = mix(vec3(0.32, 1.0, 0.24), proPalette(0.34), 0.25);
  vec2 origA = vec2(0.0, 0.72);
  vec2 origB = vec2(0.58, -0.78);
  vec2 dA = pm - origA;
  vec2 dB = pm - origB;
  float angA = atan(dA.y, dA.x);
  float angB = atan(dB.y, dB.x);
  float fanA = smoothstep(0.0, 0.35, -dA.y) * exp(-length(dA) * 0.48);
  float fanB = smoothstep(0.0, 0.35, dB.y) * exp(-length(dB) * 0.52);
  float raysA = pow(max(0.5 + 0.5 * sin(angA * 18.0 + t * 0.9), 0.0001), 6.0);
  float raysB = pow(max(0.5 + 0.5 * sin(angB * 22.0 - t * 1.3), 0.0001), 7.0);
  float haze = 0.45 + 0.55 * proFbm(pm * 2.5 + vec2(0.0, t * 0.4));
  vec3 col = cCyan * fanA * (0.35 * haze + raysA * 1.35) + cAcid * fanB * (0.28 * haze + raysB * 1.45);
  col += vec3(0.95, 1.0, 1.0) * (exp(-length(dA) * 5.0) + exp(-length(dB) * 5.2)) * (0.6 + 0.5 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LSR16_LASER_RED_BEAT = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.54;
  vec3 cRed = mix(vec3(1.0, 0.08, 0.08), proPalette(0.04), 0.25);
  vec3 cWht = vec3(0.96, 0.98, 1.0);
  vec2 oL = vec2(-0.32, 0.66);
  vec2 oR = vec2( 0.52, 0.66);
  vec3 col = vec3(0.0);
  float w = mix(0.003, 0.0085, uThickness);

  for (int i = 0; i < 10; i++) {
    float fi = float(i);
    float u = (fi / 9.0) * 2.0 - 1.0;
    vec2 bL = vec2(-0.32 + u * (0.72 + 0.14 * sin(t * 1.2)), -0.92);
    vec2 bR = vec2( 0.52 + u * (0.68 + 0.14 * cos(t * 1.1)), -0.92);
    col += cRed * (w / max(sdSegment(p, oL, bL) + w * 0.4, 0.002)) * 0.55;
    col += cWht * (w / max(sdSegment(p, oR, bR) + w * 0.4, 0.002)) * 0.42;
  }
  col += (cRed * exp(-length(p - oL) * 4.5) + cWht * exp(-length(p - oR) * 4.5)) * (0.7 + 0.5 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LSR16_PRIZMA_LASERS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.50;
  vec3 col = vec3(0.0);
  float w = mix(0.003, 0.009, uThickness);
  vec2 pm = vec2(abs(p.x), p.y);

  for (int i = 0; i < 7; i++) {
    float fi = float(i);
    float phase = fi * 0.85 + t * 0.8;
    vec2 a = vec2(0.0, 0.36 + 0.22 * sin(phase));
    vec2 b = vec2(0.95 + 0.25 * cos(phase * 0.7), -0.68 + fi * 0.18);
    vec3 lc = proPalette(fract(fi * 0.15 + 0.65 + t * 0.08));
    col += renderNeonTube(sdSegment(pm, a, b), w, lc) * 0.62;
    vec2 c = vec2(0.28 + 0.35 * sin(phase * 0.6), -0.65);
    vec2 e = vec2(0.85, 0.55 - fi * 0.14);
    col += renderNeonTube(sdSegment(pm, c, e), w * 0.85, lc) * 0.46;
  }
  col *= (0.78 + 0.48 * uBeatPulse);
  col += proPalette(0.75) * exp(-length(p - vec2(0.0, 0.3)) * 3.8) * 0.35;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LSR16_PULSOTRON_LASER = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.52;
  vec2 pm = vec2(abs(p.x), p.y);
  vec2 orig = vec2(0.56, 0.52);
  vec2 d = pm - orig;
  float ang = atan(d.y, d.x);
  float dist = length(d);
  vec3 cPink = mix(vec3(1.0, 0.16, 0.72), proPalette(0.86), 0.30);
  vec3 cCyan = mix(vec3(0.08, 0.82, 1.0), proPalette(0.54), 0.30);
  float haze = 0.4 + 0.6 * proFbm(pm * 2.2 + vec2(0.0, -t * 0.3));
  float fan = smoothstep(0.05, 0.35, -d.y) * exp(-dist * 0.45);
  float rays = pow(max(0.5 + 0.5 * sin(ang * 20.0 + sin(t) * 1.4), 0.0001), 6.0);
  float horizon = exp(-abs(p.y + 0.14) * 14.0) * (0.4 + 0.6 * uAudioFFT.x);
  vec3 col = cPink * fan * (rays * 1.4 + haze * 0.25) + cCyan * horizon * (0.5 + 0.5 * haze);
  col += vec3(1.0, 0.92, 1.0) * exp(-dist * 5.2) * (0.85 + 0.5 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LSR16_SKYWARD_BEAMS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  vec3 cIce = mix(vec3(0.28, 0.92, 1.0), proPalette(0.52), 0.30);
  vec3 col = vec3(0.0);
  float w = mix(0.003, 0.009, uThickness);
  vec2 pm = vec2(abs(p.x), p.y);

  for (int i = 0; i < 12; i++) {
    float fi = float(i);
    float u = fi / 11.0;
    vec2 orig = vec2(0.16 + 0.08 * sin(t * 0.7), -0.68);
    float a = 0.24 + u * 1.28 + 0.08 * sin(t * 1.05 + fi * 0.6);
    vec2 target = orig + vec2(cos(a), sin(a)) * 2.2;
    col += cIce * (w / max(sdSegment(pm, orig, target) + w * 0.4, 0.002)) * 0.38;
  }
  float mist = proFbm(pm * 2.6 + vec2(t * 0.2, -t * 0.3)) * smoothstep(-0.85, 0.2, p.y);
  col += cIce * mist * exp(-length(pm - vec2(0.16, -0.68)) * 1.25) * 0.55;
  col += vec3(0.95, 1.0, 1.0) * exp(-length(pm - vec2(0.16, -0.68)) * 4.2) * (0.85 + 0.5 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LSR16_TRIBEAMS_STAGE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.54;
  vec2 pm = vec2(abs(p.x), p.y);
  vec2 orig = vec2(0.54, 0.56);
  vec3 cR = mix(vec3(1.0, 0.14, 0.24), proPalette(0.96), 0.25);
  vec3 cB = mix(vec3(0.12, 0.48, 1.0), proPalette(0.62), 0.25);
  vec3 col = vec3(0.0);
  float w = mix(0.003, 0.0085, uThickness);

  for (int i = 0; i < 8; i++) {
    float fi = float(i);
    float u = fi / 7.0;
    float a = -2.25 + u * 1.25 + 0.12 * sin(t * 1.2 + fi * 0.5);
    vec2 dst = orig + vec2(cos(a), sin(a)) * 2.1;
    vec3 lc = mix(cR, cB, u);
    col += lc * (w / max(sdSegment(pm, orig, dst) + w * 0.45, 0.002)) * 0.56;
  }
  float glow = exp(-length(pm - orig) * 3.8);
  col += mix(cR, vec3(1.0), 0.45) * glow * (0.9 + 0.5 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK FRF16 (1032..1047): FERROFLUIDS & 3D GREEBLE CHROME
// ============================================================================

const SHADER_FRF16_ADUI_SLIP_CHROME = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec2 pm = vec2(abs(p.x), p.y);
  float warp = proFbm(pm * 2.6 + vec2(t * 0.25, -t * 0.2));
  float h = exp(-length(pm - vec2(0.0, 0.05)) * 1.85) * (0.85 + 0.65 * sin(pm.y * 8.0 - warp * 5.5 - t * 1.5));
  h += 0.28 * exp(-length(pm - vec2(0.32, -0.18)) * 3.2) * (0.6 + 0.4 * cos(t * 1.2));
  float hx = exp(-length(pm + vec2(0.015, 0.0) - vec2(0.0, 0.05)) * 1.85) * (0.85 + 0.65 * sin(pm.y * 8.0 - warp * 5.5 - t * 1.5));
  float hy = exp(-length(pm + vec2(0.0, 0.015) - vec2(0.0, 0.05)) * 1.85) * (0.85 + 0.65 * sin((pm.y + 0.015) * 8.0 - warp * 5.5 - t * 1.5));
  vec3 n = normalize(vec3((h - hx) * 14.0, (h - hy) * 14.0, 1.0));
  vec3 lDir = normalize(vec3(sin(t * 0.7), 0.75, 0.85));
  float diff = max(dot(n, lDir), 0.0);
  float spec = pow(max(dot(reflect(-lDir, n), vec3(0.0, 0.0, 1.0)), 0.0001), 24.0);
  float fres = pow(max(1.0 - max(n.z, 0.0), 0.0001), 3.0);
  vec3 env = mix(vec3(0.05, 0.06, 0.09), vec3(0.95, 0.98, 1.0), smoothstep(0.1, 0.9, 0.5 + 0.5 * sin(n.y * 6.0 + n.x * 4.0)));
  vec3 col = env * smoothstep(0.08, 0.42, h) * (0.45 + 0.75 * diff) + mix(vec3(1.0), proPalette(0.55), 0.28) * (spec * 1.35 + fres * 0.75 * smoothstep(0.08, 0.45, h));

  // Orbiting chrome beads safely bounded
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    vec2 bp = vec2(0.58 + 0.22 * sin(fi * 1.7 + t * 0.6), (fi - 2.5) * 0.26 + 0.08 * cos(t + fi));
    float db = length(pm - bp);
    col += vec3(0.92, 0.96, 1.0) * (1.0 - smoothstep(0.025, 0.06, db)) * 0.85;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FRF16_ATLAS_REACTOR_CUBE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 ro = vec3(0.0, 0.35, -3.2);
  vec3 rd = normalize(vec3(p, 1.55));
  float d = 0.0;
  float hit = 0.0;
  vec3 pos = ro;
  for (int i = 0; i < 36; i++) {
    pos = ro + rd * d;
    vec3 q = pos;
    q.xz *= rot2D(t * 0.45);
    q.yz *= rot2D(0.42 + 0.18 * sin(t * 0.35));
    float disp = 0.12 * sin(q.x * 7.5 + t * 1.8) * cos(q.y * 7.5 - t * 1.4) * sin(q.z * 7.5 + t * 1.2);
    float s = sdRoundBox3D(q, vec3(0.62), 0.14) + disp;
    if (s < 0.008) { hit = 1.0; break; }
    d += s * 0.72;
    if (d > 6.5) break;
  }
  vec3 col = vec3(0.0);
  if (hit > 0.5) {
    vec3 q = pos;
    q.xz *= rot2D(t * 0.45);
    q.yz *= rot2D(0.42 + 0.18 * sin(t * 0.35));
    vec3 n = normalize(q + 0.16 * vec3(cos(q.x * 7.5 + t * 1.8), sin(q.y * 7.5 - t * 1.4), cos(q.z * 7.5 + t * 1.2)));
    float fres = pow(max(1.0 - max(dot(n, -rd), 0.0), 0.0001), 3.0);
    float spec = pow(max(dot(reflect(-rd, n), normalize(vec3(0.4, 0.8, 0.6))), 0.0001), 22.0);
    vec3 cRim = mix(vec3(0.85, 0.94, 1.0), proPalette(0.56), 0.35);
    col = vec3(0.04, 0.05, 0.08) + cRim * (fres * 1.35 + spec * 1.25) * (0.85 + 0.4 * uBeatPulse);
  }
  // Framing bracket rails
  vec2 pm = vec2(abs(p.x), p.y);
  float brk = min(sdSegment(pm, vec2(0.55, -0.58), vec2(0.88, -0.58)), sdSegment(pm, vec2(0.88, -0.58), vec2(0.88, -0.18)));
  col += renderNeonTube(brk, mix(0.005, 0.013, uThickness), vec3(0.92, 0.96, 1.0)) * 0.82;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FRF16_CROSS_PHOTIC_CHROME = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec2 pm = vec2(abs(p.x), abs(p.y));
  vec2 q = pm * rot2D(0.7854 + 0.14 * sin(t * 0.5));
  float rib = sin(q.x * 18.0 - t * 2.2) * 0.5 + 0.5;
  float crossBar = min(abs(p.x - p.y * 0.85), abs(p.x + p.y * 0.85));
  float metal = (1.0 - smoothstep(0.0, 0.18, crossBar - 0.12)) * (0.35 + 0.65 * rib);
  vec3 cIce = mix(vec3(0.32, 0.92, 1.0), proPalette(0.52), 0.30);
  vec3 col = mix(vec3(0.15, 0.18, 0.22), vec3(0.96, 0.98, 1.0), metal);
  col += renderNeonTube(abs(crossBar - 0.16), mix(0.005, 0.014, uThickness), cIce) * 0.92;
  col += cIce * exp(-length(p - vec2(0.0, 0.36)) * 2.8) * (0.65 + 0.4 * uBeatPulse);
  col += cIce * exp(-length(p) * 4.5) * 0.55;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FRF16_DONUT_TECH_MERCURY = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 ro = vec3(0.0, 0.1, -2.9);
  vec3 rd = normalize(vec3(p, 1.5));
  float d = 0.0;
  float hit = 0.0;
  vec3 pos = ro;
  for (int i = 0; i < 36; i++) {
    pos = ro + rd * d;
    vec3 q = pos;
    q.xz *= rot2D(t * 0.42);
    q.xy *= rot2D(t * 0.28);
    float torus = length(vec2(length(q.xz) - 0.72, q.y)) - (0.26 + 0.05 * sin(atan(q.z, q.x) * 6.0 - t * 2.0));
    if (torus < 0.008) { hit = 1.0; break; }
    d += torus * 0.75;
    if (d > 6.5) break;
  }
  vec3 col = vec3(0.0);
  if (hit > 0.5) {
    vec3 q = pos;
    q.xz *= rot2D(t * 0.42);
    q.xy *= rot2D(t * 0.28);
    vec2 ringC = normalize(q.xz + 0.0001) * 0.72;
    vec3 n = normalize(q - vec3(ringC.x, 0.0, ringC.y));
    float refl = 0.5 + 0.5 * sin(n.x * 8.0 + n.y * 6.0 + t);
    float fres = pow(max(1.0 - max(dot(n, -rd), 0.0), 0.0001), 2.8);
    float spec = pow(max(dot(reflect(-rd, n), normalize(vec3(0.5, 0.7, 0.6))), 0.0001), 24.0);
    vec3 cTint = mix(vec3(0.32, 0.90, 0.96), proPalette(0.52), 0.30);
    col = mix(vec3(0.10, 0.14, 0.16), vec3(0.95, 0.98, 1.0), refl) * 0.62 + cTint * fres * 0.95 + vec3(1.0) * spec * 1.15;
  }
  col += proPalette(0.52) * exp(-length(p) * 3.8) * 0.28;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FRF16_FLUID_CUBE_TECH = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec2 pm = vec2(abs(p.x), abs(p.y));
  vec2 gp = pm * (3.2 + 2.0 * uScale);
  vec2 cid = floor(gp);
  vec2 f = fract(gp) - 0.5;
  float h = 0.5 + 0.5 * sin(cid.x * 1.3 + cid.y * 1.7 + t * 1.6);
  float box = sdRoundedBox(f, vec2(0.32 - 0.08 * h), 0.04);
  float fill = flatFill(box);
  float edge = 1.0 - smoothstep(0.0, 0.06, abs(box));
  vec3 cCyan = mix(vec3(0.20, 0.88, 1.0), proPalette(0.54), 0.30);
  vec3 cGold = mix(vec3(1.0, 0.72, 0.22), proPalette(0.12), 0.30);
  vec3 cellCol = mix(vec3(0.16, 0.19, 0.22), vec3(0.84, 0.88, 0.92), h);
  vec3 glowCol = (mod(cid.x + cid.y, 2.0) < 0.5) ? cCyan : cGold;
  vec3 col = cellCol * fill * (0.45 + 0.55 * (1.0 - length(f))) + glowCol * edge * (0.75 + 0.45 * uBeatPulse);
  float persp = 1.0 - smoothstep(0.1, 1.35, length(p));
  col *= (0.55 + 0.55 * persp);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FRF16_GREEBLE_FLOW_LIQUID = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float w1 = sin(p.x * 6.5 + proFbm(p * 2.8 + vec2(0.0, t * 0.4)) * 5.0);
  float w2 = cos(p.y * 5.5 - proFbm(p * 3.1 - vec2(t * 0.3, 0.0)) * 4.5);
  float h = w1 * 0.55 + w2 * 0.45;
  vec3 n = normalize(vec3(cos(p.x * 6.5) * 0.9, -sin(p.y * 5.5) * 0.9, 1.0));
  vec3 lDir = normalize(vec3(0.5, 0.7, 0.75));
  float spec = pow(max(dot(reflect(-lDir, n), vec3(0.0, 0.0, 1.0)), 0.0001), 28.0);
  float seam = exp(-abs(h) * 8.0);
  vec3 cMolten = mix(vec3(1.0, 0.56, 0.14), proPalette(0.10), 0.35);
  vec3 col = vec3(0.10, 0.11, 0.13) + vec3(0.92, 0.95, 1.0) * spec * 1.35 + cMolten * seam * 0.75 * (0.75 + 0.5 * uAudioFFT.x);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FRF16_KURMIR_MAGNET_PEAKS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float maskEnv = exp(-p.x * p.x * 1.15);
  float n1 = proFbm(vec2(p.x * 3.8 + t * 0.18, p.y * 2.2 - t * 0.32));
  float spikes = pow(max(0.5 + 0.5 * sin(p.x * 16.0 + n1 * 7.0), 0.0001), 2.5) * maskEnv;
  float horizon = p.y - (-0.65 + spikes * 1.15 * (0.75 + 0.45 * uAudioFFT.x));
  float body = 1.0 - smoothstep(-0.02, 0.03, horizon);
  float lava = exp(-abs(horizon) * 26.0) + exp(-abs(sin(p.x * 16.0 + n1 * 7.0)) * 7.0) * body * 0.45;
  float spec = pow(max(0.5 + 0.5 * cos(p.x * 16.0 + n1 * 7.0 + 0.8), 0.0001), 16.0) * body;
  vec3 cLava = mix(vec3(1.0, 0.42, 0.06), proPalette(0.08), 0.30);
  vec3 col = vec3(0.08, 0.09, 0.11) * body + vec3(0.88, 0.92, 0.98) * spec * 1.15 + cLava * lava * (0.95 + 0.45 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FRF16_LIQUILINE_MERCURY = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec2 q = p * 2.2;
  for (int i = 0; i < 3; i++) {
    q += 0.35 * vec2(sin(q.y * 2.1 + t * 0.8), cos(q.x * 2.1 - t * 0.7));
  }
  float ridge = sin(q.x * 3.8 + q.y * 2.4);
  float spec = pow(max(1.0 - abs(ridge) * 1.35, 0.0001), 4.0);
  float sharp = pow(max(abs(cos(q.x * 3.8 - q.y * 2.4)), 0.0001), 18.0);
  vec3 col = mix(vec3(0.06, 0.07, 0.09), vec3(0.95, 0.98, 1.0), spec * 0.88 + sharp * 0.65);
  col = mix(col, proPalette(0.55) * (spec + sharp), 0.18);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FRF16_LIQUITECH_RIBBON = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float yWave = p.y - 0.22 * sin(p.x * 3.2 - t * 1.2) - 0.16 * p.x;
  float teeth = abs(fract(p.x * 4.5 - t * 0.6) - 0.5) * 0.22;
  float dRibbon = abs(yWave) - (0.09 + teeth);
  float fill = flatFill(dRibbon);
  float shade = 0.45 + 0.55 * cos((p.x * 4.5 - t * 0.6) * TAU);
  float rim = 1.0 - smoothstep(0.0, 0.025, abs(dRibbon));
  vec3 col = mix(vec3(0.24, 0.26, 0.28), vec3(0.92, 0.95, 0.98), shade) * fill + proPalette(0.55) * rim * 0.55;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FRF16_LIQUID_COLLIDER = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec2 pm = vec2(abs(p.x), abs(p.y));
  float wave = sin(pm.y * 14.0 - t * 2.2) * exp(-pm.x * 2.2);
  float ring = abs(length(vec2(pm.x * 1.4, pm.y * 0.9)) - (0.34 + 0.08 * sin(t * 1.3)));
  float metal = pow(max(1.0 - abs(wave) * 1.5, 0.0001), 4.0);
  vec3 cIce = mix(vec3(0.22, 0.92, 1.0), proPalette(0.54), 0.30);
  vec3 col = vec3(0.88, 0.92, 0.96) * metal * 0.72 + renderNeonTube(ring, mix(0.004, 0.012, uThickness), cIce) * 0.9;
  col += cIce * exp(-abs(pm.x - 0.52) * 16.0) * exp(-abs(pm.y - 0.14) * 18.0) * 1.2;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FRF16_PHOTON_BOXING = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec2 q = p * rot2D(0.18 * sin(t * 0.6));
  float dOut = sdRoundedBox(q, vec2(0.42), 0.05);
  float dIn = sdRoundedBox(q, vec2(0.26), 0.03);
  float frame = max(dOut, -dIn);
  float fill = flatFill(frame);
  float bevel = 0.4 + 0.6 * sin(q.x * 10.0 + q.y * 8.0 + t * 1.6);
  vec3 col = mix(vec3(0.16, 0.18, 0.22), vec3(0.95, 0.97, 1.0), bevel) * fill;
  // Radiating speed lines
  float ang = atan(p.y, p.x);
  float beams = pow(max(0.5 + 0.5 * sin(ang * 24.0 + t), 0.0001), 6.0) * smoothstep(0.32, 0.95, length(p));
  col += mix(vec3(0.85, 0.92, 1.0), proPalette(0.55), 0.25) * beams * 0.65;
  col += proPalette(0.55) * exp(-abs(frame) * 32.0) * 0.85;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FRF16_PROTO_TECH_TOTEM = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec2 pm = vec2(abs(p.x), p.y);
  float body = sdRoundedBox(pm - vec2(0.0, -0.05), vec2(0.26 + 0.12 * cos(pm.y * 4.0), 0.62), 0.12);
  float plate = 0.45 + 0.55 * sin(pm.y * 12.0 + pm.x * 10.0 - t * 1.5);
  float fill = flatFill(body);
  vec3 cAmb = mix(vec3(1.0, 0.55, 0.08), proPalette(0.08), 0.28);
  vec3 col = mix(vec3(0.08, 0.09, 0.11), vec3(0.75, 0.78, 0.82), plate) * fill;
  // Twin diagonal amber neon tubes framing the totem
  float rail = sdSegment(pm, vec2(0.22, -0.18), vec2(0.76, 0.36));
  col += renderNeonTube(rail, mix(0.008, 0.02, uThickness), cAmb) * (0.95 + 0.4 * uBeatPulse);
  col += cAmb * exp(-abs(body) * 24.0) * 0.75;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FRF16_SPHERE_SUB_CHROME = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 ro = vec3(0.0, 0.0, -3.1);
  vec3 rd = normalize(vec3(p, 1.55));
  float d = 0.0;
  float hit = 0.0;
  vec3 pos = ro;
  for (int i = 0; i < 36; i++) {
    pos = ro + rd * d;
    vec3 q = pos;
    q.xz *= rot2D(t * 0.38);
    q.yz *= rot2D(t * 0.25);
    float box = sdRoundBox3D(q, vec3(0.68), 0.08);
    float sph = length(q) - 0.86;
    float s = max(box, -sph);
    if (s < 0.008) { hit = 1.0; break; }
    d += s * 0.8;
    if (d > 6.5) break;
  }
  vec3 col = vec3(0.0);
  if (hit > 0.5) {
    vec3 q = pos;
    q.xz *= rot2D(t * 0.38);
    q.yz *= rot2D(t * 0.25);
    float tex = proFbm(q.xy * 4.5 + vec2(q.z * 2.0, t * 0.2));
    vec3 n = normalize(q + 0.22 * vec3(sin(tex * 10.0), cos(tex * 9.0), sin(tex * 8.0)));
    float fres = pow(max(1.0 - max(dot(n, -rd), 0.0), 0.0001), 2.5);
    float spec = pow(max(dot(reflect(-rd, n), normalize(vec3(0.5, 0.7, 0.5))), 0.0001), 20.0);
    col = vec3(0.14, 0.16, 0.18) + vec3(0.95, 0.98, 1.0) * (fres * 0.95 + spec * 1.25);
    col = mix(col, proPalette(0.58) * (fres + spec), 0.22);
  }
  col += proPalette(0.58) * exp(-length(p) * 3.8) * 0.32;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FRF16_TECH_CASCADE_DROP = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec2 pm = vec2(abs(p.x), p.y);
  float chev = abs(pm.x + pm.y * 0.75);
  float strips = sin(chev * 26.0 - t * 2.8);
  float maskTop = smoothstep(-0.2, 0.5, p.y);
  vec3 col = vec3(0.88, 0.92, 0.96) * smoothstep(0.0, 0.85, strips) * maskTop * 0.85;
  // Metallic liquid spheres below
  float dropMask = 1.0 - smoothstep(-0.35, 0.25, p.y);
  float bub = proFbm(vec2(pm.x * 5.2, pm.y * 4.5 + t * 0.6));
  float spec = pow(max(bub, 0.0001), 4.0);
  col += mix(vec3(0.12, 0.14, 0.16), vec3(1.0), spec) * dropMask * (0.55 + 0.45 * uBeatPulse);
  col += proPalette(0.55) * exp(-abs(chev - 0.38) * 18.0) * 0.38;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FRF16_THROUGHPUT_VORTEX = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float r = max(length(p), 0.001);
  float a = atan(p.y, p.x);
  float ripple = sin(1.6 / r - t * 2.4 + sin(a * 6.0 + r * 4.0) * 1.4);
  float wall = smoothstep(0.22, 0.52, r);
  float spec = pow(max(0.5 + 0.5 * ripple, 0.0001), 5.0) * wall;
  vec3 cTint = mix(vec3(0.86, 0.94, 0.98), proPalette(0.52), 0.25);
  vec3 col = cTint * spec * 1.25;
  // Luminous central pupil so there is no dead black patch
  col += mix(cTint, vec3(1.0), 0.4) * exp(-r * 3.8) * (0.7 + 0.5 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FRF16_GREEBLE_SPIRAL_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float r = max(length(p), 0.001);
  float a = atan(p.y, p.x);
  float spiral = fract((a / TAU) * 3.0 + log(r) * 0.85 - t * 0.25);
  float blocks = sin(a * 28.0 + t) * cos(log(r) * 22.0 - t * 2.2);
  vec3 cCrimson = mix(vec3(0.98, 0.16, 0.28), proPalette(0.96), 0.30);
  vec3 cMetal = mix(vec3(0.76, 0.78, 0.82), cCrimson, smoothstep(0.2, 0.8, spiral));
  float mask = smoothstep(0.08, 0.22, r) * (0.45 + 0.55 * step(0.0, blocks));
  vec3 col = cMetal * mask * (0.55 + 0.45 * abs(blocks)) * (0.78 + 0.4 * uBeatPulse);
  // Bright glowing central pupil
  col += mix(cCrimson, vec3(1.0), 0.45) * exp(-r * 4.2) * (0.85 + 0.45 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

export const EXTRA_SHADERS_LSR_FRF = [
  // LSR16 (1016..1031)
  SHADER_LSR16_BLUG_LASER_PULSE,
  SHADER_LSR16_CHROMA_LASER_SKY,
  SHADER_LSR16_CHROMATIC_BEAT,
  SHADER_LSR16_CRIMSON_LASER_BEAT,
  SHADER_LSR16_CROSSING_CHROMA,
  SHADER_LSR16_DARKNESS_BEAMS,
  SHADER_LSR16_DUAL_LASER_BEAT,
  SHADER_LSR16_FIRE_LASERS,
  SHADER_LSR16_FULL_SPECTRUM_RAYS,
  SHADER_LSR16_LASER_CROSSING_WEB,
  SHADER_LSR16_LASER_FALLS_CURTAIN,
  SHADER_LSR16_LASER_RED_BEAT,
  SHADER_LSR16_PRIZMA_LASERS,
  SHADER_LSR16_PULSOTRON_LASER,
  SHADER_LSR16_SKYWARD_BEAMS,
  SHADER_LSR16_TRIBEAMS_STAGE,
  // FRF16 (1032..1047)
  SHADER_FRF16_ADUI_SLIP_CHROME,
  SHADER_FRF16_ATLAS_REACTOR_CUBE,
  SHADER_FRF16_CROSS_PHOTIC_CHROME,
  SHADER_FRF16_DONUT_TECH_MERCURY,
  SHADER_FRF16_FLUID_CUBE_TECH,
  SHADER_FRF16_GREEBLE_FLOW_LIQUID,
  SHADER_FRF16_KURMIR_MAGNET_PEAKS,
  SHADER_FRF16_LIQUILINE_MERCURY,
  SHADER_FRF16_LIQUITECH_RIBBON,
  SHADER_FRF16_LIQUID_COLLIDER,
  SHADER_FRF16_PHOTON_BOXING,
  SHADER_FRF16_PROTO_TECH_TOTEM,
  SHADER_FRF16_SPHERE_SUB_CHROME,
  SHADER_FRF16_TECH_CASCADE_DROP,
  SHADER_FRF16_THROUGHPUT_VORTEX,
  SHADER_FRF16_GREEBLE_SPIRAL_3D
];
