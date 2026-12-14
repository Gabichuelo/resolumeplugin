/**
 * AETHER-VJ: Extra Shaders Pack 11 — Mega-Banks LAS16 & COS16 (Indices 440..471)
 *   - BANK LAS16 (440..455) [LAS16]: Láseres de Festival, Pirotecnia y Muros LED (16)
 *   - BANK COS16 (456..471) [COS16]: Cosmos, Agujeros Negros, Vórtices y Bokeh (16)
 */

import { COMMON_GLSL_HEADER } from './common.glsl.js';

// ============================================================================
// BANK LAS16 (440..455): LÁSERES DE FESTIVAL, PIROTECNIA Y MUROS LED
// ============================================================================

const SHADER_LAS16_DUAL_CROSSING_LASER = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.52;
  vec3 col = vec3(0.0);

  int beams = 6 + int(uComplexity * 6.0);
  float w = mix(0.003, 0.011, uThickness);
  for (int emitter = 0; emitter < 2; emitter++) {
    float fe = float(emitter);
    vec2 orig = vec2((fe == 0.0 ? -0.45 : 0.45), 0.72);
    vec2 d = p - orig;
    float a = atan(d.y, d.x);
    float dist = length(d);
    vec3 cFan = (emitter == 0) ? proPalette(0.46) : proPalette(0.32);
    for (int i = 0; i < 12; i++) {
      if (i >= beams) break;
      float fi = float(i);
      float targetA = -PI * 0.5 + (fi - float(beams) * 0.5 + 0.5) * (0.09 + 0.03 * uScale) + 0.35 * sin(t * 0.9 + fe * 1.6);
      float dBeam = abs(a - targetA) * max(dist, 0.08);
      col += renderNeonTube(dBeam, w, cFan) * exp(-dist * 0.55) * (0.85 + 0.4 * uBeatPulse);
    }
    col += cFan * exp(-dist * 10.0) * 0.65;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LAS16_CHROMA_SKY_CURTAIN = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  vec2 orig = vec2(0.0, -0.68);
  vec2 d = p - orig;
  float a = atan(d.y, d.x);
  float r = length(d);

  float curtain = sin(a * (14.0 + uComplexity * 10.0) + t * 1.4) * 0.5 + 0.5;
  float sheet = pow(max(curtain, 0.0001), mix(2.2, 4.5, 1.0 - uThickness));
  float haze = smoothstep(0.0, 0.4, d.y) * exp(-r * 0.55);
  vec3 cSky = mix(proPalette(0.46), proPalette(0.84), smoothstep(-0.7, 0.7, p.x + 0.25 * sin(t)));
  vec3 col = cSky * sheet * haze * (1.0 + 0.45 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LAS16_HORIZON_TWIN_BEAMS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.54;
  vec3 col = vec3(0.0);
  float w = mix(0.003, 0.011, uThickness);

  for (int s = 0; s < 2; s++) {
    float fs = float(s);
    vec2 orig = vec2(0.0, 0.0);
    float sideDir = (s == 0) ? -1.0 : 1.0;
    for (int i = 0; i < 6; i++) {
      float fi = float(i);
      float ang = sideDir * (0.15 + fi * 0.14) + 0.22 * sin(t * 1.1 + fi * 0.5) * sideDir;
      vec2 dir = vec2(cos(ang) * sideDir, sin(ang));
      float proj = max(dot(p - orig, dir), 0.0);
      float perp = length(p - orig - dir * proj);
      vec3 cBeam = proPalette(0.18 + fi * 0.14 + fs * 0.35);
      col += renderNeonTube(perp, w, cBeam) * exp(-proj * 0.5) * step(0.01, proj);
    }
  }
  col += vec3(0.95) * exp(-length(p) * 12.0) * (0.8 + 0.5 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LAS16_CRIMSON_LASER_BEAT = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.5;
  vec2 orig = vec2(0.0, 0.55);
  vec2 d = p - orig;
  float a = atan(d.y, d.x);
  float dist = length(d);

  float sweep = sin(a * (9.0 + floor(uComplexity * 6.0)) + t * 1.6) * 0.5 + 0.5;
  float sheet = pow(max(sweep, 0.0001), 2.8) * (1.0 - smoothstep(-0.4, 0.05, d.y));
  vec3 cRuby = mix(vec3(0.98, 0.08, 0.14), proPalette(0.90), 0.32);
  vec3 col = cRuby * sheet * exp(-dist * 0.45) * (0.8 + 0.65 * uAudioFFT.x + 0.4 * uBeatPulse);
  col += cRuby * exp(-abs(d.y) * 16.0) * 0.35;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LAS16_PRISMA_CROSS_RAYS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.54;
  vec3 col = vec3(0.0);
  float w = mix(0.003, 0.012, uThickness);
  int rays = 8 + int(uComplexity * 6.0);

  for (int i = 0; i < 14; i++) {
    if (i >= rays) break;
    float fi = float(i);
    float side = (mod(fi, 2.0) < 0.5) ? -1.0 : 1.0;
    float ang = (fi * 0.22 - 0.85) + 0.32 * sin(t * 1.2 + fi * 0.4);
    vec2 dir = vec2(cos(ang), sin(ang) * 0.65);
    float dRay = abs(dot(p, vec2(-dir.y, dir.x)) - 0.12 * side * cos(t + fi));
    vec3 cRay = proPalette(0.14 + fi * 0.09);
    col += renderNeonTube(dRay, w, cRay) * 0.55;
  }
  col *= (0.88 + 0.38 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LAS16_TWIN_LASER_CONES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.5;
  vec3 col = vec3(0.0);
  float w = mix(0.0028, 0.009, uThickness);

  for (int c = 0; c < 2; c++) {
    float fc = float(c);
    vec2 apex = vec2((fc == 0.0 ? -0.48 : 0.48), -0.66);
    vec2 d = p - apex;
    float a = atan(d.y, d.x);
    float dist = length(d);
    for (int i = 0; i < 7; i++) {
      float fi = float(i);
      float targetA = PI * 0.5 + (fi - 3.0) * 0.12 + 0.25 * sin(t * 1.3 + fc * 2.0);
      float dBeam = abs(a - targetA) * max(dist, 0.06);
      vec3 cBeam = (mod(fi, 2.0) < 0.5) ? proPalette(0.84) : proPalette(0.48);
      col += renderNeonTube(dBeam, w, cBeam) * exp(-dist * 0.48) * step(0.0, d.y);
    }
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LAS16_SKYSCANNER_EMERALD = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.52;
  vec2 apex = vec2(0.0, -0.72);
  vec2 d = p - apex;
  float a = atan(d.y, d.x);
  float dist = length(d);

  float count = 18.0 + floor(uComplexity * 18.0);
  float waveA = a * count + sin(t * 1.6) * 2.4;
  float beam = pow(max(0.5 + 0.5 * sin(waveA), 0.0001), mix(5.0, 10.0, 1.0 - uThickness));
  float fanMask = smoothstep(0.02, 0.2, d.y) * exp(-dist * 0.4);
  vec3 cEmerald = mix(vec3(0.08, 0.98, 0.24), proPalette(0.32), 0.3);
  vec3 col = cEmerald * beam * fanMask * (1.05 + 0.4 * uBeatPulse);
  col += cEmerald * exp(-dist * 9.0) * 0.6;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LAS16_VENETIAN_SWEEP_CURTAIN = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  vec2 apex = vec2(sin(t * 0.5) * 0.2, -0.72);
  vec2 d = p - apex;
  float a = atan(d.y, d.x);
  float dist = length(d);

  float fine = 26.0 + floor(uScale * 22.0);
  float striation = pow(max(0.5 + 0.5 * cos(a * fine - sin(t * 1.1) * 3.0), 0.0001), 4.0);
  float cone = (1.0 - smoothstep(0.25, 1.35, abs(a - PI * 0.5)));
  vec3 cGreen = mix(vec3(0.14, 1.0, 0.36), proPalette(0.36), 0.35);
  vec3 col = cGreen * (0.28 + 0.95 * striation) * cone * smoothstep(0.0, 0.22, d.y) * exp(-dist * 0.35);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LAS16_PYRO_FLAME_JETS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.62;
  vec3 col = vec3(0.0);

  for (int j = 0; j < 3; j++) {
    float fj = float(j);
    float xPos = (fj - 1.0) * (0.48 + 0.12 * uScale);
    float hJet = 0.72 + 0.35 * sin(t * 2.2 + fj * 2.1) + 0.25 * uAudioFFT.x + 0.22 * uBeatPulse;
    float px = p.x - xPos;
    float normY = clamp((p.y + 0.8) / max(hJet * 1.3, 0.2), 0.0, 1.5);
    float turb = snoise2D(vec2(px * 6.5, p.y * 4.0 - t * 6.5) + fj * 3.1) * (0.06 + 0.05 * uChaos);
    float jetW = mix(0.045, 0.11, uThickness) * (1.0 - normY * 0.35);
    float flame = exp(-abs(px + turb) / max(jetW, 0.015)) * (1.0 - smoothstep(0.15, 1.25, normY)) * smoothstep(-0.85, -0.68, p.y);
    vec3 cFire = mix(vec3(1.0, 0.32, 0.02), vec3(1.0, 0.92, 0.45), clamp(flame, 0.0, 1.0));
    col += mix(cFire, proPalette(0.12), 0.24) * flame * 1.15;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LAS16_STAGE_LED_CIRCULAR = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float curve = 1.0 + 0.28 * (p.x * p.x);
  vec2 sp = vec2(p.x * 1.2, p.y / curve);

  float cols = 28.0 + floor(uScale * 18.0);
  vec2 g = sp * cols * 0.5;
  vec2 cid = floor(g);
  vec2 f = fract(g) - 0.5;
  vec2 worldC = (cid + 0.5) / (cols * 0.5);

  float ringD = abs(length(worldC) - (0.36 + 0.08 * sin(t * 1.4)));
  float ringGate = (1.0 - smoothstep(0.02, 0.18, ringD)) + 0.28 * (1.0 - smoothstep(0.05, 0.25, abs(fract(length(worldC) * 3.0 - t * 1.2) - 0.5)));
  float floorMask = smoothstep(-0.62, -0.45, p.y);
  float dLed = sdRoundedBox(f, vec2(0.36), 0.06);

  vec3 cLed = proPalette(0.72 + length(worldC) * 0.25);
  vec3 col = cLed * flatFill(dLed) * clamp(ringGate, 0.0, 1.2) * floorMask * (0.9 + 0.35 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LAS16_STAGE_LED_CHEVRON = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.52;
  float dens = 26.0 + floor(uScale * 16.0);
  vec2 g = p * dens * 0.5;
  vec2 cid = floor(g);
  vec2 f = fract(g) - 0.5;
  vec2 wc = (cid + 0.5) / (dens * 0.5);

  float chev = fract((wc.y + abs(wc.x) * 0.85) * 2.2 - t * 1.1);
  float band = smoothstep(0.05, 0.14, chev) * (1.0 - smoothstep(0.42, 0.55, chev));
  float dDot = sdCircle(f, mix(0.22, 0.35, uThickness));

  vec3 cStage = mix(proPalette(0.84), vec3(0.95, 0.45, 0.98), 0.3);
  vec3 col = cStage * flatFill(dDot) * (0.14 + band * 1.05) * (0.9 + 0.35 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LAS16_WAVE_STAGE_PANELS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float waveZ = 1.0 + 0.22 * sin(p.x * 4.5 + t * 1.6) * cos(p.y * 3.0 - t * 1.2);
  vec2 qp = p * waveZ;
  float dens = 24.0 + floor(uScale * 18.0);
  vec2 cid = floor(qp * dens * 0.5);
  vec2 f = fract(qp * dens * 0.5) - 0.5;

  float panelGlow = 0.45 + 0.55 * sin(cid.x * 0.25 + cid.y * 0.35 - t * 2.8);
  float dDot = sdCircle(f, mix(0.2, 0.36, uThickness));
  vec3 cPanel = mix(vec3(0.75, 0.72, 1.0), proPalette(0.62 + panelGlow * 0.25), 0.55);
  vec3 col = cPanel * flatFill(dDot) * panelGlow * (0.95 + 0.3 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LAS16_CURVED_CRYSTAL_WALL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float bend = 1.0 - 0.22 * dot(p, p);
  vec2 cp = p / max(bend, 0.35);
  float dens = 10.0 + floor(uScale * 10.0);
  vec2 g = cp * dens * 0.5 + vec2(t * 0.35, 0.0);
  vec2 cid = floor(g);
  vec2 f = fract(g) - 0.5;

  float wave = 0.5 + 0.5 * sin(cid.x * 0.45 - t * 2.4 + cos(cid.y * 0.6));
  float dTile = sdRoundedBox(f, vec2(0.41), 0.04);
  vec3 cWall = mix(vec3(0.22, 0.62, 0.98), proPalette(0.46 + wave * 0.2), 0.45);
  vec3 col = shadeBevelShape(dTile, normalize(f + 0.0001), 0.14, cWall * (0.35 + 0.85 * wave), vec3(0.96), 0.95);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LAS16_STADIUM_STROBE_GRID = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.52;
  float curve = 1.0 + 0.25 * p.x * p.x;
  vec2 cp = vec2(p.x, p.y / curve);
  float dens = 16.0 + floor(uScale * 12.0);
  vec2 cid = floor(cp * dens * 0.5);
  vec2 f = fract(cp * dens * 0.5) - 0.5;

  float sweepX = exp(-abs(cp.x - sin(t * 1.5) * 0.8) * 5.0);
  float sweepY = exp(-abs(cp.y - cos(t * 1.1) * 0.45) * 6.0);
  float strobe = clamp(sweepX + sweepY + 0.3 * uBeatPulse, 0.0, 1.4);
  float dLed = sdRoundedBox(f, vec2(0.36), 0.04);
  vec3 cStrobe = mix(proPalette(0.92), vec3(0.96), clamp(sweepY * 0.85, 0.0, 1.0));
  vec3 col = cStrobe * flatFill(dLed) * (0.18 + strobe);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LAS16_FIREBALL_PLASMA_BLAST = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.55;
  float r = length(p);
  float n = fbm2D(p * (2.6 + uComplexity * 2.2) - normalize(p + 0.001) * t * 1.4);
  float rad = 0.42 + 0.16 * uScale + 0.18 * n + 0.08 * uBeatPulse;
  float body = smoothstep(rad + 0.25, rad * 0.25, r);
  vec3 cFire = mix(vec3(0.92, 0.22, 0.02), vec3(1.0, 0.88, 0.38), clamp(body * (0.7 + n * 0.6), 0.0, 1.0));
  vec3 col = mix(cFire, proPalette(0.12), 0.22) * body * 1.15;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LAS16_SOLAR_SHOCKWAVE_SPARKS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.52;
  float r = length(p);
  float a = atan(p.y, p.x);

  float waveR = fract(t * 0.35) * 1.1;
  float turb = snoise2D(vec2(cos(a) * 3.0, sin(a) * 3.0) + t) * 0.08;
  float shock = exp(-abs(r - (waveR + turb)) * 11.0);
  float coreGlow = exp(-r * (3.2 - uScale * 1.2)) * (0.7 + 0.4 * uBeatPulse);

  // Ember spark dust ring
  float sparkDots = pow(max(0.5 + 0.5 * sin(a * 42.0 + r * 14.0 - t * 4.0), 0.0001), 10.0) * exp(-abs(r - 0.52) * 3.5);
  vec3 cSun = mix(vec3(1.0, 0.55, 0.08), proPalette(0.14), 0.32);
  vec3 col = cSun * (shock * 1.1 + coreGlow + sparkDots * 1.4);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK COS16 (456..471): COSMOS, AGUJEROS NEGROS, VÓRTICES Y BOKEH
// ============================================================================

const SHADER_COS16_BLACK_HOLE_SUN = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float r = length(p);
  float a = atan(p.y, p.x);
  float sunR = 0.28 + 0.1 * uScale;

  float coronaNoise = fbm2D(vec2(cos(a) * 2.5, sin(a) * 2.5) * 2.0 + p * 2.8 - normalize(p + 0.001) * t * 1.2);
  float halo = exp(-max(r - sunR, 0.0) * (7.5 - 3.0 * coronaNoise));
  float eclipse = smoothstep(sunR - 0.015, sunR + 0.025, r + 0.02 * coronaNoise);

  vec3 cCorona = mix(vec3(1.0, 0.56, 0.06), proPalette(0.14), 0.32);
  vec3 col = cCorona * halo * eclipse * (1.2 + 0.4 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_COS16_VIOLET_BLACKHOLE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float r = max(length(p), 0.001);
  float a = atan(p.y, p.x);

  float swirl = a + 1.4 / max(r, 0.14) - t * 1.8;
  float gas = fbm2D(vec2(cos(swirl), sin(swirl)) * (1.8 + uScale * 1.4) + r * 2.0);
  float horizon = smoothstep(0.16, 0.34, r);
  float outerFade = (1.0 - smoothstep(0.32, 1.15, r));
  vec3 cHole = mix(proPalette(0.82), proPalette(0.68), gas);
  vec3 col = cHole * (0.4 + 0.9 * gas) * horizon * outerFade * (1.05 + 0.3 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_COS16_BLUE_ICE_COMET = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  vec2 head = vec2(0.24, 0.0);
  vec2 d = p - head;
  float rHead = 0.24 + 0.08 * uScale;

  float trailMask = (1.0 - smoothstep(-0.8, 0.45, p.x)) * exp(-abs(p.y) * (3.2 + max(p.x, 0.0) * 4.0));
  float plume = fbm2D(p * 3.5 + vec2(t * 1.4, 0.0));
  float orb = smoothstep(rHead + 0.14, rHead * 0.4, length(d));

  vec3 cIce = mix(vec3(0.32, 0.82, 1.0), proPalette(0.46), 0.3);
  vec3 col = cIce * (orb * 1.1 + trailMask * (0.45 + 0.8 * plume)) * (0.95 + 0.3 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_COS16_FRACTURED_LAVA_PLANET = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float R = 0.36 + 0.12 * uScale;
  float r = length(p);
  vec3 col = vec3(0.0);

  float rim = exp(-max(abs(r - R), 0.0) * 16.0);
  vec3 cLava = mix(vec3(1.0, 0.26, 0.04), proPalette(0.90), 0.28);
  col += cLava * rim * (0.95 + 0.35 * uBeatPulse);

  if (r <= R) {
    float z = sqrt(max(R * R - r * r, 0.0001));
    vec3 n = normalize(vec3(p, z));
    float lon = atan(n.x, n.z) + t * 0.4;
    float crackVal = abs(snoise2D(vec2(lon * 2.6, n.y * 4.2)) + 0.45 * snoise2D(vec2(lon * 6.0, n.y * 7.5)));
    float veins = exp(-crackVal * 18.0);
    col += cLava * veins * 1.45 + vec3(0.04, 0.02, 0.03) * max(n.z, 0.0);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_COS16_MAGNETIC_NEBULA = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.38;
  vec2 q = p * (1.8 + uScale * 1.4);
  float n1 = fbm2D(q + vec2(t * 0.22, -t * 0.18));
  float n2 = fbm2D(q * 1.6 - vec2(t * 0.18, t * 0.25) + n1);
  float dust = smoothstep(0.18, 0.92, n2);

  vec3 cNeb = mix(proPalette(0.88), proPalette(0.14), n1);
  vec3 col = cNeb * dust * (0.95 + 0.3 * uBeatPulse);
  float starCell = pow(max(hash21(floor(p * 42.0)), 0.0001), 24.0);
  col += vec3(0.95) * starCell;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_COS16_SAPPHIRE_NOVA = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  float r = length(p);
  float n1 = fbm2D(p * (2.2 + uScale * 1.6) + vec2(t * 0.2, t * 0.15));
  float n2 = fbm2D(p * 3.1 + n1 * 1.4 - vec2(t * 0.25, -t * 0.2));
  float nova = smoothstep(0.2, 0.95, n2) * (1.0 - smoothstep(0.15, 1.3, r));

  vec3 cSapphire = mix(proPalette(0.48), proPalette(0.80), n1);
  vec3 col = cSapphire * nova * (1.05 + 0.35 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_COS16_CRIMSON_SILK_VORTEX = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float r = max(length(p), 0.03);
  float a = atan(p.y, p.x);

  float twist = a * 2.0 - log(r) * (3.6 + uScale * 2.0) - t * 1.8;
  float silk = 0.5 + 0.5 * sin(twist + 0.8 * sin(twist * 2.0));
  vec3 cBlood = mix(vec3(0.65, 0.04, 0.22), proPalette(0.88), 0.4);
  vec3 col = cBlood * (0.25 + 0.85 * silk) + vec3(0.95, 0.55, 0.78) * exp(-r * 6.0) * 0.65;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_COS16_OBSIDIAN_RED_SWIRL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float r = length(p);
  float a = atan(p.y, p.x);

  float curve = a - r * (4.5 + uScale * 2.5) - t * 1.4;
  float band = smoothstep(-0.35, 0.55, sin(curve));
  vec3 cRed = mix(vec3(0.96, 0.14, 0.10), proPalette(0.92), 0.28);
  vec3 col = mix(vec3(0.03, 0.01, 0.02), cRed, band) * (0.75 + 0.35 * cos(curve * 2.0));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_COS16_FLAMING_ROSE_VORTEX = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.45;
  float r = length(p);
  float a = atan(p.y, p.x);

  float petals = a * 3.0 + r * (5.2 + uScale * 2.4) - t * 1.6;
  float fold = 0.5 + 0.5 * sin(petals + fbm2D(p * 3.0 - t * 0.4) * 2.2);
  vec3 cRose = mix(vec3(0.88, 0.18, 0.02), vec3(1.0, 0.72, 0.16), fold);
  vec3 col = mix(cRose, proPalette(0.12), 0.28) * (0.4 + 0.75 * fold) * (1.0 - smoothstep(0.08, 1.35, r));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_COS16_GHOST_SMOKE_VORTEX = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  float a = atan(p.y, p.x);

  float swirl = a * 2.0 - r * (4.0 + uScale * 2.2) - t * 1.4;
  float smoke = fbm2D(vec2(cos(swirl), sin(swirl)) * 1.5 + p * 2.0);
  float eye = exp(-r * 5.2);
  vec3 cSilver = mix(vec3(0.24, 0.26, 0.36), vec3(0.95, 0.96, 1.0), smoothstep(0.2, 0.85, smoke + eye * 0.6));
  vec3 col = mix(cSilver, proPalette(0.62), 0.18);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_COS16_NOVA_PRISM_VORTEX = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float r = length(p);
  float a = atan(p.y, p.x);

  float twist = a + r * (3.8 + uScale * 2.4) - t * 1.6;
  float band = 0.5 + 0.5 * sin(twist * 2.0 + snoise2D(p * 3.0 + t * 0.5));
  vec3 cPrism = iqPalette(twist / TAU + t * 0.08);
  vec3 col = mix(cPrism, proPalette(0.45), 0.25) * (0.55 + 0.55 * band) * (0.92 + 0.28 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_COS16_GOLD_BOKEH_ORBS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 col = proPalette(0.12) * 0.04;

  // 2 multi-depth layers with 3x3 neighbor loop so bokeh discs never clip at tile edges
  for (int layer = 0; layer < 2; layer++) {
    float fl = float(layer);
    float sc = mix(3.5, 6.5, fl) * (0.8 + uScale * 0.4);
    vec2 g = p * sc + vec2(t * (0.28 + fl * 0.18), -t * 0.16);
    vec2 n = floor(g);
    vec2 f = fract(g) - 0.5;
    for (int j = -1; j <= 1; j++) {
      for (int i = -1; i <= 1; i++) {
        vec2 o = vec2(float(i), float(j));
        vec2 seed = hash22(n + o + fl * 17.0);
        vec2 pos = o + (seed - 0.5) * 0.65 + 0.12 * sin(t + seed * TAU);
        float d = length(pos - f);
        float rad = mix(0.24, 0.42, seed.x);
        float orb = smoothstep(rad + 0.08, rad * 0.35, d);
        vec3 cGold = mix(vec3(1.0, 0.72, 0.12), proPalette(0.14 + seed.y * 0.18), 0.35);
        col += cGold * orb * (0.35 + 0.4 * seed.y) * (0.9 + 0.3 * uBeatPulse);
      }
    }
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_COS16_ANAMORPHIC_BOKEH_ROWS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 col = proPalette(0.55) * 0.03;

  float rows = 5.0 + floor(uComplexity * 4.0);
  float rIdx = floor((p.y + 0.85) * rows * 0.5);
  float fY = fract((p.y + 0.85) * rows * 0.5) - 0.5;
  float xScroll = p.x * 4.5 + t * (0.4 + 0.3 * hash11(rIdx * 7.3));
  float cIdx = floor(xScroll);
  float fX = fract(xScroll) - 0.5;

  float seed = hash21(vec2(cIdx, rIdx));
  float dBokeh = length(vec2(fX * 0.65, fY));
  float orb = (1.0 - smoothstep(0.18, 0.42, dBokeh)) * (0.4 + 0.6 * sin(t * 2.0 + seed * TAU));
  float flare = exp(-abs(fY) * 14.0) * 0.25 * seed;
  vec3 cRow = (mod(rIdx, 2.0) < 0.5) ? proPalette(0.48) : proPalette(0.86);
  col += cRow * (orb + flare) * (0.9 + 0.35 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_COS16_PIXEL_GOLD_BOKEH = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float dens = 6.0 + floor(uScale * 6.0);
  vec2 g = p * dens * 0.5 + vec2(0.0, -t * 0.45);
  vec2 cid = floor(g);
  vec2 f = fract(g) - 0.5;

  float h = hash21(cid);
  float fade = smoothstep(0.15, 0.95, sin(t * 1.8 + h * TAU) * 0.5 + 0.5) * step(0.28, h);
  float dTile = sdRoundedBox(f, vec2(mix(0.22, 0.38, uThickness)), 0.03);
  vec3 cTile = mix(vec3(1.0, 0.78, 0.25), proPalette(0.14 + h * 0.4), 0.45);
  vec3 col = cTile * (flatFill(dTile) * 0.85 + exp(-max(dTile, 0.0) * 8.0) * 0.38) * fade * (0.9 + 0.35 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_COS16_AMBER_BOKEH_RINGS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 col = proPalette(0.10) * 0.03;

  float sc = 3.2 + uScale * 2.5;
  vec2 g = p * sc + vec2(t * 0.25, t * 0.14);
  vec2 n = floor(g);
  vec2 f = fract(g) - 0.5;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 o = vec2(float(i), float(j));
      vec2 s = hash22(n + o);
      vec2 pos = o + (s - 0.5) * 0.62 + 0.1 * vec2(sin(t + s.x * 6.0), cos(t + s.y * 6.0));
      float dRing = abs(length(pos - f) - mix(0.22, 0.38, s.x));
      float glow = exp(-dRing * mix(16.0, 9.0, uThickness));
      vec3 cAmb = mix(vec3(1.0, 0.46, 0.04), proPalette(0.12 + s.y * 0.2), 0.35);
      col += cAmb * glow * (0.45 + 0.55 * s.y);
    }
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_COS16_AURORA_BOREALIS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float wave = fbm2D(vec2(p.x * (2.2 + uScale * 1.4) + t * 0.25, p.y * 0.45));
  float curtain = exp(-abs(p.y * 0.65 - (wave - 0.45) * 0.8) * 3.8);
  float rays = 0.5 + 0.5 * sin(p.x * 24.0 + wave * 12.0 - t * 1.5);

  vec3 cAurora = mix(vec3(0.08, 0.96, 0.48), proPalette(0.46), clamp(p.y * 0.5 + 0.5, 0.0, 1.0));
  vec3 col = cAurora * curtain * (0.55 + 0.45 * rays) * (0.95 + 0.25 * uBeatPulse);
  col += vec3(0.9) * pow(max(hash21(floor(p * 48.0)), 0.0001), 28.0) * 0.6;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

export const EXTRA_SHADERS_LAS_COS = [
  // BANK LAS16 (440..455)
  SHADER_LAS16_DUAL_CROSSING_LASER,
  SHADER_LAS16_CHROMA_SKY_CURTAIN,
  SHADER_LAS16_HORIZON_TWIN_BEAMS,
  SHADER_LAS16_CRIMSON_LASER_BEAT,
  SHADER_LAS16_PRISMA_CROSS_RAYS,
  SHADER_LAS16_TWIN_LASER_CONES,
  SHADER_LAS16_SKYSCANNER_EMERALD,
  SHADER_LAS16_VENETIAN_SWEEP_CURTAIN,
  SHADER_LAS16_PYRO_FLAME_JETS,
  SHADER_LAS16_STAGE_LED_CIRCULAR,
  SHADER_LAS16_STAGE_LED_CHEVRON,
  SHADER_LAS16_WAVE_STAGE_PANELS,
  SHADER_LAS16_CURVED_CRYSTAL_WALL,
  SHADER_LAS16_STADIUM_STROBE_GRID,
  SHADER_LAS16_FIREBALL_PLASMA_BLAST,
  SHADER_LAS16_SOLAR_SHOCKWAVE_SPARKS,
  // BANK COS16 (456..471)
  SHADER_COS16_BLACK_HOLE_SUN,
  SHADER_COS16_VIOLET_BLACKHOLE,
  SHADER_COS16_BLUE_ICE_COMET,
  SHADER_COS16_FRACTURED_LAVA_PLANET,
  SHADER_COS16_MAGNETIC_NEBULA,
  SHADER_COS16_SAPPHIRE_NOVA,
  SHADER_COS16_CRIMSON_SILK_VORTEX,
  SHADER_COS16_OBSIDIAN_RED_SWIRL,
  SHADER_COS16_FLAMING_ROSE_VORTEX,
  SHADER_COS16_GHOST_SMOKE_VORTEX,
  SHADER_COS16_NOVA_PRISM_VORTEX,
  SHADER_COS16_GOLD_BOKEH_ORBS,
  SHADER_COS16_ANAMORPHIC_BOKEH_ROWS,
  SHADER_COS16_PIXEL_GOLD_BOKEH,
  SHADER_COS16_AMBER_BOKEH_RINGS,
  SHADER_COS16_AURORA_BOREALIS
];
