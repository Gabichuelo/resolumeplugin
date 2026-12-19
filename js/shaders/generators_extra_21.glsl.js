/**
 * AETHER-VJ: Extra Shaders Pack 21 — Mega-Banks ORB16 & RBG16 (Indices 760..791)
 *   - BANK ORB16 (760..775) [ORB16]: Orb Emission — Matrices 3D de Esferas LED & Destellos (16)
 *   - BANK RBG16 (776..791) [RBG16]: Red Giants & Florescent — Trusses Rubí, ECG & Subwoofers (16)
 */

import { COMMON_GLSL_HEADER } from './common.glsl.js';

const ORB16_SPHERE_HELPER = `
vec3 orb16_bead(vec2 local, float rad, vec3 col, float glowAmt) {
  float d = length(local);
  float mask = smoothstep(rad + 0.04, rad - 0.02, d);
  vec2 gn = local / max(rad, 0.01);
  float r2 = dot(gn, gn);
  float z = sqrt(max(1.0 - r2, 0.0001));
  vec3 n = normalize(vec3(gn, z));
  float spec = pow(max(dot(n, normalize(vec3(-0.4, 0.6, 0.85))), 0.0001), 24.0);
  float flare = exp(-min(abs(local.x), abs(local.y)) * 18.0) * exp(-d * 4.5) * glowAmt;
  vec3 darkShell = col * (0.14 + 0.55 * max(dot(n, vec3(-0.4, 0.6, 0.8)), 0.0));
  return (darkShell + mix(col, vec3(1.0), 0.55) * spec * 0.9) * mask + col * exp(-d * 6.5) * glowAmt + vec3(0.95) * flare;
}
`;

// ============================================================================
// BANK ORB16 (760..775): ORB EMISSION & MEGA PIXEL — MATRICES LED 3D
// ============================================================================

const SHADER_ORB16_COLOR_TUBE = `${COMMON_GLSL_HEADER}
${ORB16_SPHERE_HELPER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec2 center = p - vec2(0.16 * sin(t * 0.6), 0.12 * cos(t * 0.5));
  float r = length(center);
  float a = atan(center.y, center.x);
  float rings = 8.0 + floor(uScale * 6.0);
  float spokes = 22.0 + floor(uComplexity * 10.0);
  vec2 polar = vec2(a / TAU * spokes + t * 0.6, log(max(r, 0.05)) * rings * 0.4 - t * 1.8);
  vec2 cid = floor(polar);
  vec2 f = fract(polar) - 0.5;
  float blink = step(0.42, sin(cid.y * 0.8 - t * 2.5 + hash21(cid) * TAU));
  vec3 cLed = mix(proPalette(0.84), proPalette(0.54), fract(cid.x / spokes));
  vec3 col = orb16_bead(f, 0.28, cLed, 0.25 + 0.75 * blink) * smoothstep(0.05, 0.28, r);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ORB16_DUAL_HORIZON_BANDS = `${COMMON_GLSL_HEADER}
${ORB16_SPHERE_HELPER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float denom = max(abs(p.y) + 0.14, 0.08);
  vec2 grid = vec2(p.x / denom, 0.95 / denom + t * 1.6) * (3.2 + uScale * 2.0);
  vec2 cid = floor(grid);
  vec2 f = fract(grid) - 0.5;
  float bandMask = exp(-abs(p.y) * 9.0) + 0.25 * step(0.82, hash21(cid + floor(t * 1.5)));
  vec3 cLed = proPalette(0.54);
  vec3 col = orb16_bead(f, 0.30, cLed, bandMask) * smoothstep(0.03, 0.25, abs(p.y));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ORB16_FLASH_CUBE_ROOM = `${COMMON_GLSL_HEADER}
${ORB16_SPHERE_HELPER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  // Curved LED cube chamber warp
  float r = length(p);
  vec2 curved = p * (1.0 + 0.45 * r * r) * (6.5 + floor(uScale * 5.0));
  vec2 cid = floor(curved);
  vec2 f = fract(curved) - 0.5;
  float sweep = 0.5 + 0.5 * sin(cid.x * 0.45 + cid.y * 0.45 - t * 2.4);
  vec3 cRoom = mix(proPalette(0.54), proPalette(0.45), sweep);
  vec3 col = orb16_bead(f, 0.34, cRoom, 0.35 + 0.65 * sweep);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ORB16_FRUITLOOP_HALO = `${COMMON_GLSL_HEADER}
${ORB16_SPHERE_HELPER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec2 g = p * (9.0 + floor(uScale * 6.0));
  vec2 cid = floor(g);
  vec2 f = fract(g) - 0.5;
  // Glowing orbital elliptical ring over twinkling dark pearl grid
  vec2 ringP = p * rot2D(0.12 * sin(t * 0.6));
  ringP.y *= 3.4;
  float ringDist = abs(length(ringP) - 0.62);
  float haloPulse = exp(-ringDist * 14.0) * (0.9 + 0.3 * uBeatPulse);
  float twinkle = step(0.88, hash21(cid + floor(t * 2.0))) * 0.85;
  vec3 cOrb = proPalette(0.76);
  vec3 col = orb16_bead(f, 0.28, cOrb, clamp(haloPulse + twinkle, 0.08, 1.1));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ORB16_GREEN_KILO_HIGHWAY = `${COMMON_GLSL_HEADER}
${ORB16_SPHERE_HELPER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float py = abs(p.y) + 0.12;
  vec2 uv = vec2(p.x / py, 0.85 / py + t * 2.2) * 3.5;
  vec2 cid = floor(uv);
  vec2 f = fract(uv) - 0.5;
  float highwayBeam = exp(-abs(p.x / max(py, 0.1)) * 3.2);
  vec3 cEm = mix(vec3(0.22, 0.98, 0.38), proPalette(0.36), 0.30);
  vec3 col = orb16_bead(f, 0.30, cEm, 0.15 + highwayBeam * 0.95) * smoothstep(0.04, 0.28, abs(p.y));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ORB16_LED_TRAVELLER_RUNWAY = `${COMMON_GLSL_HEADER}
${ORB16_SPHERE_HELPER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.50;
  float horizon = 0.04;
  vec3 col = proPalette(0.54) * exp(-abs(p.y - horizon) * 14.0) * 0.45;
  if (p.y < horizon - 0.02) {
    float z = 0.72 / abs(p.y - horizon);
    vec2 uv = vec2(p.x * z, z + t * 2.6) * 2.8;
    vec2 cid = floor(uv);
    vec2 f = fract(uv) - 0.5;
    float lane = step(0.5, sin(cid.y * 0.7 + t * 2.5)) + step(abs(cid.x), 1.5);
    float fog = exp(-z * 0.12);
    col += orb16_bead(f, 0.28, vec3(0.75, 0.88, 1.0), clamp(lane * 0.45, 0.1, 0.95)) * fog;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ORB16_LIGHT_ROTATION_MANDALA = `${COMMON_GLSL_HEADER}
${ORB16_SPHERE_HELPER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec2 g = p * (10.0 + floor(uScale * 6.0));
  vec2 cid = floor(g);
  vec2 f = fract(g) - 0.5;
  vec2 worldC = (cid + 0.5) / (10.0 + floor(uScale * 6.0));
  float r = length(worldC);
  float a = atan(worldC.y, worldC.x) + t * 0.45 * sign(sin(r * 8.0));
  float petal = 0.5 + 0.5 * cos(a * 8.0) * sin(r * 14.0 - t * 1.4);
  vec3 col = orb16_bead(f, 0.34, mix(vec3(0.88, 0.94, 1.0), proPalette(0.54), 0.35), petal);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ORB16_LITE_BRITE_SPIRAL = `${COMMON_GLSL_HEADER}
${ORB16_SPHERE_HELPER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec2 g = p * (11.0 + floor(uScale * 6.0));
  vec2 cid = floor(g);
  vec2 f = fract(g) - 0.5;
  vec2 wc = cid / 12.0;
  float spiral = sin(atan(wc.y, wc.x) * 6.0 + length(wc) * 14.0 - t * 2.2);
  vec3 cRainbow = proPalette(fract(atan(wc.y, wc.x) / TAU + length(wc) * 0.45 + t * 0.08));
  vec3 col = orb16_bead(f, 0.33, cRainbow, smoothstep(-0.2, 0.8, spiral) * 0.85);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ORB16_LIVE_LITE_DIAGONALS = `${COMMON_GLSL_HEADER}
${ORB16_SPHERE_HELPER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec2 g = p * (10.0 + floor(uScale * 6.0));
  vec2 cid = floor(g);
  vec2 f = fract(g) - 0.5;
  float stripe = 0.5 + 0.5 * sin((cid.x + cid.y) * 0.55 - t * 2.4);
  vec3 cLed = mix(proPalette(0.54), proPalette(0.84), step(0.5, fract(cid.x * 0.14 - t * 0.3)));
  vec3 col = orb16_bead(f, 0.34, cLed, pow(max(stripe, 0.0001), 1.8));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ORB16_ROLLING_DIAMOND_MATRIX = `${COMMON_GLSL_HEADER}
${ORB16_SPHERE_HELPER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec2 g = p * (10.0 + floor(uScale * 6.0));
  vec2 cid = floor(g);
  vec2 f = fract(g) - 0.5;
  float dDia = abs(cid.x) + abs(cid.y);
  float wave = 0.5 + 0.5 * sin(dDia * 0.65 - t * 2.6);
  vec3 cEm = mix(vec3(0.24, 0.98, 0.44), proPalette(0.38), 0.28);
  vec3 col = orb16_bead(f, 0.34, cEm, wave * (0.85 + 0.25 * uBeatPulse));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ORB16_SIDE_FLASHER_COMETS = `${COMMON_GLSL_HEADER}
${ORB16_SPHERE_HELPER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float denom = max(abs(p.y) + 0.15, 0.09);
  vec2 grid = vec2(p.x / denom, 0.9 / denom + t * 2.4) * 3.2;
  vec2 cid = floor(grid);
  vec2 f = fract(grid) - 0.5;
  float streak = smoothstep(0.5, 0.95, sin(cid.y * 0.9 + hash11(cid.x) * TAU + t * 3.0));
  vec3 cIce = vec3(0.68, 0.86, 1.0);
  vec3 col = orb16_bead(f, 0.30, cIce, 0.22 + 0.85 * streak) * smoothstep(0.05, 0.28, abs(p.y));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ORB16_SUN_BANDS_TUNNEL = `${COMMON_GLSL_HEADER}
${ORB16_SPHERE_HELPER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec2 polar = vec2(a / TAU * 20.0 + sin(t * 0.4) * 2.0, log(max(r, 0.05)) * 6.0 - t * 1.9);
  vec2 cid = floor(polar);
  vec2 f = fract(polar) - 0.5;
  float sunFlare = smoothstep(0.4, 0.95, cos(a * 5.0 + t * 0.6));
  vec3 cSun = mix(proPalette(0.06), proPalette(0.16), sunFlare);
  vec3 col = orb16_bead(f, 0.30, cSun, 0.35 + 0.65 * sunFlare) * smoothstep(0.05, 0.30, r);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ORB16_TUBULAR_HOURGLASS = `${COMMON_GLSL_HEADER}
${ORB16_SPHERE_HELPER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec2 g = p * (9.5 + floor(uScale * 5.0));
  vec2 cid = floor(g);
  vec2 f = fract(g) - 0.5;
  float pinch = abs(p.y) * 1.15 + 0.14 - abs(p.x);
  float curMask = (1.0 - smoothstep(-0.05, 0.35, abs(pinch)));
  vec3 cIce = mix(vec3(0.78, 0.90, 1.0), proPalette(0.55), 0.30);
  vec3 col = orb16_bead(f, 0.33, cIce, 0.25 + 0.75 * curMask);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ORB16_CURVED_STAGE_LED = `${COMMON_GLSL_HEADER}
${ORB16_SPHERE_HELPER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  // Concave stadium mega-pixel LED wall
  vec2 curved = vec2(p.x, p.y / (1.0 - 0.28 * p.x * p.x)) * (8.5 + floor(uScale * 5.0));
  vec2 cid = floor(curved);
  vec2 f = fract(curved) - 0.5;
  float wave = 0.5 + 0.5 * sin(cid.x * 0.4 + t * 2.2) * cos(cid.y * 0.5 - t * 1.5);
  vec3 cStage = proPalette(fract(cid.x * 0.06 + t * 0.08));
  vec3 col = orb16_bead(f, 0.34, cStage, 0.25 + 0.75 * wave);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ORB16_CROSS_STAGE_BEAMS = `${COMMON_GLSL_HEADER}
${ORB16_SPHERE_HELPER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec2 g = p * (9.5 + floor(uScale * 5.0));
  vec2 cid = floor(g);
  vec2 f = fract(g) - 0.5;
  float crossBeam = max(exp(-abs(p.x - p.y * 1.2 + 0.3 * sin(t)) * 5.0), exp(-abs(p.x + p.y * 1.2 - 0.3 * sin(t)) * 5.0));
  vec3 cStage = mix(proPalette(0.18), proPalette(0.58), step(0.0, p.x));
  vec3 col = orb16_bead(f, 0.33, cStage, clamp(0.18 + crossBeam * 0.95, 0.1, 1.1));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ORB16_RAINBOW_KICK_DOTS = `${COMMON_GLSL_HEADER}
${ORB16_SPHERE_HELPER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  vec2 g = p * (9.0 + floor(uScale * 6.0));
  vec2 cid = floor(g);
  vec2 f = fract(g) - 0.5;
  float spark = step(0.68, hash21(cid + floor(t * 3.0))) + 0.55 * uBeatPulse * step(0.45, hash21(cid));
  vec3 cOrb = proPalette(hash21(cid * 1.7));
  vec3 col = orb16_bead(f, 0.32, cOrb, clamp(spark, 0.08, 1.15));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK RBG16 (776..791): RED GIANTS & FLORESCENT — TRUSSES RUBÍ & ECG
// ============================================================================

const SHADER_RBG16_RUBY_DNA_TRUSS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 cRuby = mix(vec3(0.98, 0.10, 0.16), proPalette(0.04), 0.32);
  vec3 cGlass = vec3(0.28, 0.02, 0.04);
  float w = mix(0.008, 0.022, uThickness);
  float x1 = sin(p.y * 3.2 + t * 1.4) * 0.42;
  float x2 = sin(p.y * 3.2 + t * 1.4 + PI) * 0.42;
  vec3 col = renderNeonTube(abs(p.x - x1), w, cRuby) + renderNeonTube(abs(p.x - x2), w, cRuby);
  // Diagonal ruby lattice truss bars between helical chords
  float lattice = abs(fract(p.y * 4.0 + p.x * 2.5) - 0.5);
  float inHull = step(min(x1, x2), p.x) * step(p.x, max(x1, x2));
  col += cRuby * exp(-lattice * 24.0) * inHull * 0.72 + cGlass * inHull * 0.35;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_RBG16_RUBY_TRUSS_CORRIDOR = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 cRuby = mix(vec3(0.96, 0.10, 0.14), proPalette(0.04), 0.30);
  vec3 col = vec3(0.0);
  float w = mix(0.005, 0.015, uThickness);
  const int BAYS = 9;

  for (int i = 0; i < BAYS; i++) {
    float fi = float(i);
    float z = fract(fi / float(BAYS) + t * 0.24);
    float rad = 0.07 * exp(z * 2.9);
    float dBox = sdRoundedBox(p, vec2(rad * 1.15, rad * 0.85), 0.02);
    float dIn = sdRoundedBox(p, vec2(rad * 0.98, rad * 0.70), 0.015);
    float dTruss = max(dBox, -dIn);
    float env = smoothstep(0.04, 0.20, z) * (1.0 - smoothstep(0.85, 1.0, z));
    col = mix(col, vec3(0.18, 0.015, 0.025), flatFill(dTruss) * env * 0.75);
    col += renderNeonTube(abs(dTruss), w * (0.5 + 0.5 * z), cRuby) * env * 0.90;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_RBG16_LED_ECG_HEARTBEAT = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  vec3 cRuby = mix(vec3(0.98, 0.12, 0.22), proPalette(0.04), 0.30);
  vec3 cRose = mix(vec3(1.0, 0.58, 0.72), proPalette(0.84), 0.32);

  // Heartbeat SDF con relleno volumétrico 3D, borde Fresnel y ondas de eco por beat
  vec2 hp = p * vec2(1.0, 1.15) - vec2(0.0, -0.10);
  float beat = 1.0 + 0.08 * sin(t * 3.8) + 0.11 * uBeatPulse;
  hp /= beat;
  float hX = abs(hp.x);
  float heartY = hp.y - sqrt(max(hX, 0.0001)) * 0.55;
  float sdf = length(vec2(hX, heartY)) - 0.42;
  float dHeart = abs(sdf);

  // Atmósfera de escenario suave
  vec3 col = cRuby * exp(-max(sdf, 0.0) * 3.1) * (0.28 + 0.18 * uBeatPulse);
  // Ondas de eco expansivas alrededor del corazón
  for (int i = 0; i < 3; i++) {
    float ep = fract(t * 0.55 + float(i) * 0.333);
    float echoD = abs(sdf - ep * 0.65);
    float echoFade = (1.0 - ep) * smoothstep(0.0, 0.12, ep);
    col += cRuby * exp(-echoD * 28.0) * echoFade * 0.48;
  }

  // Interior rubí translúcido 3D con brillo Fresnel suave
  float coreMask = 1.0 - smoothstep(-0.02, 0.04, sdf);
  float innerGlow = pow(max(1.0 - clamp(abs(sdf) / 0.42, 0.0, 1.0), 0.0001), 1.8);
  vec3 coreFill = mix(cRuby * 0.22, cRose * 0.65, innerGlow * 0.65) * coreMask;
  col += coreFill * (0.85 + 0.28 * uBeatPulse);
  col += renderNeonTube(dHeart, mix(0.009, 0.022, uThickness), cRuby) * 0.96;

  // Onda ECG con envolvente suave (sin step duro en p.x) y estela luminosa
  float xWrap = fract(p.x * 0.62 - t * 0.72);
  float spike = exp(-pow(max(abs(xWrap - 0.5) * 14.0, 0.0001), 2.0)) * 0.28
              - exp(-pow(max(abs(xWrap - 0.56) * 18.0, 0.0001), 2.0)) * 0.14;
  float ecgEnv = 1.0 - smoothstep(0.32, 0.58, abs(p.x));
  float dEcg = abs(p.y - spike);
  float trail = smoothstep(0.15, 0.50, xWrap) * (1.0 - smoothstep(0.50, 0.66, xWrap));
  col += (renderNeonTube(dEcg, 0.008, vec3(1.0, 0.70, 0.75)) + cRose * exp(-dEcg * 14.0) * (0.28 + 0.42 * trail)) * ecgEnv;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_RBG16_RUBY_HEX_RING = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 cRuby = mix(vec3(0.98, 0.12, 0.18), proPalette(0.04), 0.30);
  vec3 col = vec3(0.0);
  float w = mix(0.006, 0.016, uThickness);

  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float rad = 0.20 + fi * 0.12;
    vec2 qp = p * rot2D(t * 0.24 * (mod(fi, 2.0) < 0.5 ? 1.0 : -1.0));
    float dHex = sdHexagon(qp, rad);
    float dIn = sdHexagon(qp, rad - 0.06);
    float dRing = max(dHex, -dIn);
    col = mix(col, vec3(0.16, 0.02, 0.03), flatFill(dRing) * 0.75);
    col += renderNeonTube(abs(dRing), w, cRuby) * 0.90;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_RBG16_RUBY_EIGHT_REACTOR = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec3 cRuby = mix(vec3(0.98, 0.10, 0.16), proPalette(0.04), 0.30);
  float arms = abs(fract((a + t * 0.32) / TAU * 8.0) - 0.5) * max(r, 0.15) - 0.045;
  float dRing = abs(r - 0.44) - 0.055;
  float dReactor = min(dRing, max(arms, 0.16 - r));
  vec2 grad = vec2(dFdx(dReactor), dFdy(dReactor));
  vec3 col = shadeBevelShape(dReactor, grad, 0.035, vec3(0.24, 0.02, 0.04), cRuby, 0.88);
  col += renderNeonTube(abs(dReactor), 0.008, cRuby) * 0.92;
  col += cRuby * exp(-r * 6.0) * (0.85 + 0.4 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_RBG16_HYPERBOLIC_WIRE_WELL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float px = max(abs(p.x) * 0.55 + 0.14, 0.08);
  float depthZ = 0.85 / px;
  vec2 uv = vec2(depthZ + t * 1.8, p.y * depthZ * 0.75);
  vec2 gf = abs(fract(uv * 2.2) - 0.5);
  float dGrid = min(gf.x, gf.y);
  float well = smoothstep(0.14, 0.48, abs(p.x));
  vec3 cRuby = mix(vec3(0.98, 0.12, 0.18), proPalette(0.04), 0.30);
  vec3 col = renderNeonTube(dGrid, mix(0.018, 0.05, uThickness), cRuby) * well * exp(-depthZ * 0.08);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_RBG16_TWIN_RUBY_DOMES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec2 ap = vec2(abs(p.x) - 0.46, p.y);
  vec3 cRuby = mix(vec3(0.98, 0.12, 0.18), proPalette(0.04), 0.30);
  vec3 col = vec3(0.0);
  float w = mix(0.005, 0.015, uThickness);

  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    float rad = 0.18 + fi * 0.09;
    float dRing = abs(length(ap) - rad);
    col += renderNeonTube(dRing, w, cRuby) * 0.88;
  }
  float dArchFrame = abs(sdRoundedBox(p, vec2(0.86, 0.56), 0.14));
  col += renderNeonTube(dArchFrame, w * 0.8, cRuby) * 0.72;
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_RBG16_HEX_EYE_PORTAL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 cRuby = mix(vec3(0.98, 0.12, 0.18), proPalette(0.04), 0.30);
  vec3 col = vec3(0.0);
  float w = mix(0.006, 0.016, uThickness);

  for (int i = 0; i < 7; i++) {
    float fi = float(i);
    float z = fract(fi / 7.0 + t * 0.22);
    float rad = 0.08 * exp(z * 2.8);
    vec2 qp = p * vec2(0.85, 1.25);
    float dHex = abs(sdHexagon(qp, rad));
    float env = smoothstep(0.04, 0.20, z) * (1.0 - smoothstep(0.84, 1.0, z));
    col += renderNeonTube(dHex, w * (0.5 + 0.6 * z), cRuby) * env * 0.92;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_RBG16_RUBY_SUBWOOFER_TOTEM = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  vec3 cRuby = mix(vec3(0.98, 0.12, 0.18), proPalette(0.04), 0.30);
  vec3 col = vec3(0.0);
  float punch = 1.0 + 0.16 * uBeatPulse + 0.12 * uAudioFFT.x;

  for (int row = -1; row <= 1; row++) {
    for (int side = -1; side <= 1; side += 2) {
      vec2 cp = vec2(float(side) * 0.56, float(row) * 0.42);
      float d = length(p - cp);
      float dCone = abs(d - 0.15 * punch);
      float dEdge = abs(d - 0.22);
      col += renderNeonTube(min(dCone, dEdge), 0.008, cRuby) * 0.88;
      col += cRuby * flatFill(d - 0.06 * punch) * 0.72;
    }
  }
  float dTower = abs(sdRoundedBox(p, vec2(0.24, 0.82), 0.02));
  col += renderNeonTube(dTower, 0.009, cRuby);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_RBG16_RUBY_SPEAKER_WALL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float g = 3.0 + floor(uScale * 3.0);
  vec2 q = p * g;
  vec2 id = floor(q);
  vec2 f = fract(q) - 0.5;
  float thump = 1.0 + 0.18 * sin(t * 2.8 + hash21(id) * 2.0) + 0.20 * uAudioFFT.x;
  float r = length(f);
  float dCab = abs(sdRoundedBox(f, vec2(0.44), 0.03));
  float dRing = abs(r - 0.32 * thump);
  float dDust = r - 0.11 * thump;
  vec3 cRuby = mix(vec3(0.98, 0.12, 0.18), proPalette(0.04), 0.30);
  vec3 col = vec3(0.05, 0.015, 0.02) * flatFill(dCab) + renderNeonTube(min(dCab, dRing), 0.018, cRuby) * 0.88;
  col += cRuby * flatFill(dDust) * 0.75;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_RBG16_RUBY_PULSE_RIBS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 cRuby = mix(vec3(0.98, 0.12, 0.18), proPalette(0.04), 0.30);
  float ribs = 7.0 + floor(uScale * 6.0);
  float py = abs(p.y) * ribs - t * 1.4;
  float rid = floor(py);
  float fy = abs(fract(py) - 0.5);
  float arch = fy - 0.22;
  float span = 0.65 + 0.25 * sin(rid * 0.6 + t);
  float dRib = max(arch, abs(p.x) - span);
  vec2 grad = vec2(dFdx(dRib), dFdy(dRib));
  vec3 col = shadeBevelShape(dRib, grad, 0.04, vec3(0.22, 0.02, 0.03), cRuby, 0.88);
  col += renderNeonTube(abs(dRib), 0.008, cRuby) * 0.82;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_RBG16_RUBY_BEAM_GRID = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 cRuby = mix(vec3(0.98, 0.12, 0.18), proPalette(0.04), 0.30);
  vec2 qp = p * (3.5 + floor(uScale * 4.0));
  vec2 gf = abs(fract(qp) - 0.5);
  float dGrid = min(gf.x, gf.y);
  float wave = 0.5 + 0.5 * sin(p.x * 3.0 + p.y * 2.0 - t * 2.2);
  vec3 col = renderNeonTube(dGrid, mix(0.018, 0.048, uThickness), cRuby) * (0.45 + 0.65 * wave);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_RBG16_FLORESCENT_TRUSS_X = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 cFlor1 = proPalette(0.54);
  vec3 cFlor2 = proPalette(0.84);
  float w = mix(0.008, 0.022, uThickness);
  vec2 ap = abs(p);
  float dX = min(abs(ap.x - ap.y * 1.15), abs(ap.x - 0.72));
  float rung = exp(-abs(fract(length(p) * 8.0 - t * 1.2) - 0.5) * 18.0);
  vec3 col = renderNeonTube(dX, w, mix(cFlor1, cFlor2, smoothstep(0.0, 0.8, ap.x)));
  col += cFlor2 * rung * 0.45;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_RBG16_FLORESCENT_ARCH_RIG = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 col = vec3(0.0);
  float w = mix(0.006, 0.016, uThickness);

  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float rad = 0.24 + fi * 0.14;
    float flash = 0.5 + 0.5 * sin(t * 2.2 - fi * 0.7);
    vec2 qp = p - vec2(0.0, -0.35);
    float dArch = abs(length(qp) - rad);
    col += renderNeonTube(dArch, w, proPalette(fract(0.45 + fi * 0.12))) * (0.45 + 0.65 * flash) * step(-0.35, p.y);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_RBG16_FLORESCENT_CEILING = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float py = max(abs(p.y) + 0.14, 0.10);
  vec2 uv = vec2(p.x / py, 0.9 / py + t * 2.0) * 2.5;
  vec2 cid = floor(uv);
  vec2 f = fract(uv) - 0.5;
  float dTube = abs(f.y) - 0.08;
  float pulse = 0.5 + 0.5 * sin(cid.y * 0.9 - t * 2.8);
  vec3 cFlor = proPalette(fract(cid.y * 0.08 + 0.45));
  vec3 col = renderNeonTube(dTube, 0.035, cFlor) * (0.45 + 0.65 * pulse) * exp(-0.18 / py);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_RBG16_FLORESCENT_STAGE_GATE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 col = vec3(0.0);
  float w = mix(0.006, 0.016, uThickness);

  for (int i = 0; i < 5; i++) {
    float fi = float(i);
    float rad = 0.28 + fi * 0.13;
    float strobeGate = 0.5 + 0.5 * sin(t * 2.4 + fi * 0.8);
    float dBox = abs(sdRoundedBox(p, vec2(rad * 1.15, rad * 0.72), 0.04));
    col += renderNeonTube(dBox, w, proPalette(fract(0.14 + fi * 0.15))) * (0.45 + 0.65 * strobeGate);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

export const EXTRA_SHADERS_ORB_RBG = [
  SHADER_ORB16_COLOR_TUBE,
  SHADER_ORB16_DUAL_HORIZON_BANDS,
  SHADER_ORB16_FLASH_CUBE_ROOM,
  SHADER_ORB16_FRUITLOOP_HALO,
  SHADER_ORB16_GREEN_KILO_HIGHWAY,
  SHADER_ORB16_LED_TRAVELLER_RUNWAY,
  SHADER_ORB16_LIGHT_ROTATION_MANDALA,
  SHADER_ORB16_LITE_BRITE_SPIRAL,
  SHADER_ORB16_LIVE_LITE_DIAGONALS,
  SHADER_ORB16_ROLLING_DIAMOND_MATRIX,
  SHADER_ORB16_SIDE_FLASHER_COMETS,
  SHADER_ORB16_SUN_BANDS_TUNNEL,
  SHADER_ORB16_TUBULAR_HOURGLASS,
  SHADER_ORB16_CURVED_STAGE_LED,
  SHADER_ORB16_CROSS_STAGE_BEAMS,
  SHADER_ORB16_RAINBOW_KICK_DOTS,
  SHADER_RBG16_RUBY_DNA_TRUSS,
  SHADER_RBG16_RUBY_TRUSS_CORRIDOR,
  SHADER_RBG16_LED_ECG_HEARTBEAT,
  SHADER_RBG16_RUBY_HEX_RING,
  SHADER_RBG16_RUBY_EIGHT_REACTOR,
  SHADER_RBG16_HYPERBOLIC_WIRE_WELL,
  SHADER_RBG16_TWIN_RUBY_DOMES,
  SHADER_RBG16_HEX_EYE_PORTAL,
  SHADER_RBG16_RUBY_SUBWOOFER_TOTEM,
  SHADER_RBG16_RUBY_SPEAKER_WALL,
  SHADER_RBG16_RUBY_PULSE_RIBS,
  SHADER_RBG16_RUBY_BEAM_GRID,
  SHADER_RBG16_FLORESCENT_TRUSS_X,
  SHADER_RBG16_FLORESCENT_ARCH_RIG,
  SHADER_RBG16_FLORESCENT_CEILING,
  SHADER_RBG16_FLORESCENT_STAGE_GATE
];
