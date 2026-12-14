/**
 * AETHER-VJ: Extra Shaders Pack 25 — Mega-Banks FLX16 & SPD16 (Indices 888..919)
 *   - BANK FLX16 (888..903) [FLX16]: Floodlights, Animeters VU & City Equalizers (16)
 *   - BANK SPD16 (904..919) [SPD16]: Speed Tunnels & Alpha Subdivide — Túneles Cristalinos (16)
 */

import { COMMON_GLSL_HEADER } from './common.glsl.js';

// ============================================================================
// BANK FLX16 (888..903): FLOODLIGHTS, ANIMETERS VU & CITY EQUALIZERS
// ============================================================================

const SHADER_FLX16_TUNGSTEN_BLINDER_WALL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec2 g = p * vec2(7.0 + floor(uScale * 4.0), 4.0 + floor(uScale * 3.0));
  vec2 cid = floor(g);
  vec2 f = fract(g) - 0.5;
  float bulbOn = 0.25 + 0.75 * smoothstep(0.3, 0.9, sin(cid.x * 0.8 + t * 2.4) * cos(cid.y * 0.9 - t * 1.8));
  float d = length(f);
  vec3 cWarm = mix(vec3(1.0, 0.82, 0.56), proPalette(0.14), 0.25);
  vec3 col = cWarm * (exp(-d * 4.5) * 1.15 + (1.0 - smoothstep(0.08, 0.28, d)) * 0.85) * bulbOn * (0.85 + 0.35 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FLX16_BLINDER_CROSS_FLASH = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  vec2 g = p * vec2(8.0, 5.0);
  vec2 cid = floor(g);
  vec2 f = fract(g) - 0.5;
  float diag = min(abs(cid.x - cid.y), abs(cid.x + cid.y));
  float pulse = exp(-diag * 0.65) * (0.5 + 0.5 * sin(t * 3.0)) + 0.3 * uBeatPulse;
  vec3 cWarm = mix(vec3(1.0, 0.78, 0.48), proPalette(0.14), 0.25);
  vec3 col = cWarm * exp(-length(f) * 4.2) * clamp(pulse, 0.12, 1.25);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FLX16_SPARSE_HORIZON_LAMP = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec2 g = p * vec2(8.0, 4.0);
  vec2 cid = floor(g);
  vec2 f = fract(g) - 0.5;
  float rowGlow = exp(-abs(p.y + 0.05 * sin(t * 1.4)) * 3.8);
  vec3 cWarm = mix(vec3(1.0, 0.84, 0.62), proPalette(0.14), 0.22);
  vec3 col = cWarm * exp(-length(f) * 4.0) * (0.12 + rowGlow * 1.15);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FLX16_FLOOR_MOVING_HEADS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 col = vec3(0.0);
  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    vec2 base = vec2((fi - 1.5) * 0.62, -0.78);
    float aim = sin(t * 1.15 + fi * 0.8) * 0.52;
    vec2 dir = vec2(sin(aim), cos(aim));
    float dRay = abs(dot(p - base, vec2(-dir.y, dir.x)));
    float along = dot(p - base, dir);
    float cone = exp(-dRay * (14.0 / (0.35 + max(along, 0.0)))) * step(0.0, along);
    vec3 bc = mix(proPalette(0.18), proPalette(0.54), mod(fi, 2.0));
    col += bc * cone * 0.85;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FLX16_DUAL_BEAM_SWEEP = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec2 ap = vec2(abs(p.x), p.y);
  float aim = 0.45 + 0.35 * sin(t * 1.25);
  vec2 base = vec2(0.75, -0.72);
  vec2 dir = vec2(-sin(aim), cos(aim));
  float dBeam = abs(dot(ap - base, vec2(-dir.y, dir.x)));
  float along = dot(ap - base, dir);
  float cone = exp(-dBeam * (16.0 / (0.3 + max(along, 0.0)))) * step(0.0, along);
  vec3 col = mix(proPalette(0.84), proPalette(0.54), smoothstep(0.0, 1.0, along)) * cone * 1.1;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FLX16_AUDIO_FOCUS_TOWERS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float cols = 8.0 + floor(uScale * 6.0);
  vec2 q = p * rot2D(0.15) * cols;
  vec2 id = floor(q);
  vec2 f = fract(q) - 0.5;
  float maxRow = 1.0 + floor((2.5 + 2.5 * uAudioFFT.x) * (0.5 + 0.5 * sin(id.x * 0.65 - t * 2.2)));
  float lit = step(abs(id.y), maxRow);
  float dBox = sdRoundedBox(f, vec2(0.36), 0.03);
  vec2 grad = vec2(dFdx(dBox), dFdy(dBox));
  vec3 col = shadeBevelShape(dBox, grad, 0.08, mix(vec3(0.14), vec3(0.84), lit * 0.7), proPalette(0.54), 0.82) * (0.25 + 0.75 * lit);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FLX16_BEAT_SLICER_VU = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float cols = 12.0 + floor(uScale * 8.0);
  float cid = floor(p.x * cols);
  float fx = abs(fract(p.x * cols) - 0.5);
  float fy = abs(fract(p.y * 14.0) - 0.5);
  float peak = 0.20 + (0.55 + 0.25 * uAudioFFT.x) * (0.5 + 0.5 * sin(cid * 0.85 - t * 2.6));
  float seg = flatFill(fx - 0.34) * flatFill(fy - 0.32) * step(abs(p.y), peak);
  vec3 col = mix(vec3(0.86, 0.92, 1.0), proPalette(0.54), 0.35) * seg + proPalette(0.54) * exp(-abs(p.y) * 8.0) * 0.16;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FLX16_GHOST_METERS_BACKLIT = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float cols = 10.0 + floor(uScale * 6.0);
  float cid = floor(p.x * cols);
  float fx = abs(fract(p.x * cols) - 0.5);
  float h = 0.18 + 0.52 * (0.5 + 0.5 * sin(cid * 0.7 - t * 2.1)) + 0.18 * uAudioFFT.y;
  float dBar = max(fx - 0.36, abs(p.y) - h);
  float r = length(p - vec2(0.0, 0.3));
  vec3 cBack = mix(vec3(0.42, 0.56, 0.95), proPalette(0.56), 0.35);
  vec3 col = cBack * exp(-r * 1.45) * 0.45 + renderNeonTube(abs(dBar), 0.014, vec3(0.88, 0.94, 1.0)) * 0.88;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FLX16_IRIS_BEAT_BURST = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  float a = atan(p.y, p.x);
  float beams = 18.0 + floor(uComplexity * 10.0);
  float ray = pow(max(0.5 + 0.5 * sin(a * beams - t * 1.2), 0.0001), 3.0);
  vec3 cVio = mix(vec3(0.74, 0.32, 1.0), proPalette(0.78), 0.35);
  vec3 col = cVio * ray * exp(-r * 1.1) * 0.95;

  // Isometric equalizer block strip layered over radial burst
  float dStrip = sdRoundedBox(p * rot2D(0.45), vec2(0.58, 0.14), 0.02);
  col = mix(col, vec3(0.06, 0.05, 0.10), flatFill(dStrip) * 0.85);
  col += renderNeonTube(abs(dStrip), 0.006, vec3(0.95)) * 0.85;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FLX16_MARCHING_BEAT_CUBES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec2 iso = vec2(p.x * 0.866 + p.y * 0.5, -p.x * 0.866 + p.y * 0.5) * (4.5 + floor(uScale * 4.0));
  vec2 id = floor(iso);
  vec2 f = fract(iso) - 0.5;
  float h = 0.5 + 0.5 * sin(id.x * 0.7 - t * 2.2 + cos(id.y * 0.6));
  float dBox = sdRoundedBox(f - vec2(0.0, (h - 0.5) * 0.18), vec2(0.38), 0.03);
  vec2 grad = vec2(dFdx(dBox), dFdy(dBox));
  vec3 cTop = mix(proPalette(0.32), proPalette(0.54), step(0.5, fract(id.y * 0.5)));
  vec3 col = shadeBevelShape(dBox, grad, 0.09, cTop * (0.45 + 0.55 * h), cTop, 0.85);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FLX16_OSCILLOPSIA_HORIZON = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float cols = 12.0 + floor(uScale * 6.0);
  float xId = floor(p.x * cols);
  float fx = abs(fract(p.x * cols) - 0.5);
  float boxH = 0.14 + 0.12 * sin(xId * 0.8 - t * 2.4) + 0.10 * uAudioFFT.y;
  float dBox = max(fx - 0.36, abs(p.y) - boxH);
  vec3 cPink = mix(vec3(1.0, 0.32, 0.68), proPalette(0.84), 0.35);
  vec3 col = cPink * exp(-abs(p.y) * 5.0) * 0.45 + renderNeonTube(abs(dBox), 0.016, vec3(0.95)) * 0.88;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FLX16_RISING_VOLUME_WALL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  vec2 curved = p * (1.0 + 0.35 * r * r) * (7.0 + floor(uScale * 5.0));
  vec2 id = floor(curved);
  vec2 f = fract(curved) - 0.5;
  float lit = step(abs(id.y), 1.5 + 3.0 * (0.5 + 0.5 * sin(id.x * 0.55 - t * 2.2)));
  float dCell = sdRoundedBox(f, vec2(0.39), 0.03);
  vec3 cVio = proPalette(0.82);
  vec3 col = cVio * (0.14 + 0.78 * lit) * flatFill(dCell) + vec3(0.95) * flatStroke(dCell, 0.025) * 0.45;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FLX16_CITY_EQUALIZER_NEON = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float towers = 10.0 + floor(uScale * 6.0);
  float tid = floor(p.x * towers);
  float fx = abs(fract(p.x * towers) - 0.5);
  float fy = abs(fract(p.y * 16.0) - 0.5);
  float hTower = -0.35 + 0.85 * (0.4 + 0.6 * hash11(tid)) * (0.55 + 0.45 * sin(t * 2.2 + tid * 1.1) + 0.25 * uAudioFFT.x);
  float inBuilding = step(fx, 0.40) * step(p.y, hTower);
  float win = flatFill(fx - 0.30) * flatFill(fy - 0.28) * step(-0.92, p.y);
  vec3 cCity = mix(proPalette(0.54), proPalette(0.84), fract(tid * 0.17 + max(p.y, 0.0)));
  vec3 col = mix(vec3(0.02, 0.02, 0.04), vec3(0.03, 0.03, 0.07) + cCity * win * 1.15, inBuilding);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FLX16_CITY_SKYLINE_PULSE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 col = vec3(0.015, 0.02, 0.04);
  for (int layer = 0; layer < 2; layer++) {
    float fl = float(layer);
    float cols = 8.0 + fl * 6.0;
    float tid = floor(p.x * cols + t * (0.3 + fl * 0.25));
    float fx = abs(fract(p.x * cols + t * (0.3 + fl * 0.25)) - 0.5);
    float hB = -0.30 + 0.68 * hash11(tid + fl * 19.0) + 0.16 * sin(t * 2.0 + tid) * (0.5 + 0.5 * uAudioFFT.x);
    float inside = step(fx, 0.38) * step(p.y, hB);
    float winLit = step(0.42, hash21(vec2(tid, floor(p.y * 14.0))));
    vec3 bc = proPalette(0.52 + fl * 0.32);
    col = mix(col, vec3(0.02, 0.025, 0.05) + bc * winLit * (0.85 - fl * 0.25), inside);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FLX16_CUBIC_EQUALIZER_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec2 qp = p * rot2D(t * 0.25);
  float g = 6.0;
  vec2 id = floor(qp * g);
  vec2 f = fract(qp * g) - 0.5;
  float inCube = step(max(abs(qp.x), abs(qp.y)), 0.44);
  float bandLit = step(abs(id.y), 1.0 + 2.0 * (0.5 + 0.5 * sin(id.x * 0.9 - t * 2.8)));
  vec3 cEq = mix(proPalette(0.84), proPalette(0.54), smoothstep(-0.4, 0.4, qp.y));
  vec3 col = cEq * (0.18 + 0.82 * bandLit) * flatFill(sdRoundedBox(f, vec2(0.38), 0.03)) * inCube;
  col += renderNeonTube(abs(sdSquare(qp, 0.45)), 0.008, proPalette(0.54));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_FLX16_CYLINDRICAL_EQ_DRUM = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float inDrum = step(abs(p.x), 0.62) * step(abs(p.y), 0.48);
  float lon = asin(clamp(p.x / 0.62, -0.999, 0.999));
  vec2 grid = vec2(lon / PI * 14.0, p.y * 12.0);
  vec2 cid = floor(grid);
  vec2 f = fract(grid) - 0.5;
  float eqH = 2.0 + 3.5 * (0.5 + 0.5 * sin(cid.x * 0.7 - t * 2.5 + uAudioFFT.x * 2.5));
  float lit = step(abs(cid.y), eqH);
  float cylShade = sqrt(max(1.0 - (p.x / 0.62) * (p.x / 0.62), 0.05));
  vec3 cDrum = mix(proPalette(0.54), proPalette(0.84), abs(cid.y) / 6.0);
  vec3 col = cDrum * (0.14 + 0.86 * lit) * flatFill(sdRoundedBox(f, vec2(0.38), 0.03)) * cylShade * inDrum;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK SPD16 (904..919): SPEED TUNNELS & ALPHA SUBDIVIDE
// ============================================================================

const SHADER_SPD16_CHRYSALIDS_SHARD = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec2 uv = vec2(a / TAU * 12.0 + sin(r * 4.0 - t) * 0.4, 0.9 / max(r, 0.05) + t * 2.2);
  vec2 cid = floor(uv);
  vec2 f = fract(uv) - 0.5;
  float tilt = hash21(cid) * TAU;
  float dShard = sdDiamond(f * rot2D(tilt), 0.36);
  vec2 grad = vec2(dFdx(dShard), dFdy(dShard));
  vec3 cLav = proPalette(0.76);
  vec3 col = shadeBevelShape(dShard, grad, 0.07, vec3(0.08, 0.06, 0.14), cLav, 0.86) * smoothstep(0.05, 0.32, r);
  col += cLav * flatStroke(dShard, 0.02) * 0.55 * smoothstep(0.05, 0.32, r);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SPD16_CODE_TUNNEL_GREEN = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.50;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec2 uv = vec2(a / TAU * 18.0, 0.9 / max(r, 0.05) + t * 2.4);
  vec2 cid = floor(uv);
  vec2 f = fract(uv) - 0.5;
  float on = step(0.42, hash21(cid));
  vec3 cAcid = mix(vec3(0.26, 0.98, 0.32), proPalette(0.36), 0.30);
  vec3 col = cAcid * flatFill(sdRoundedBox(f, vec2(0.36, 0.28), 0.02)) * on * smoothstep(0.06, 0.34, r);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SPD16_DARK_CRYSTAL_TUNNEL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec2 uv = vec2(a / TAU * 10.0 + r * 1.4, 0.85 / max(r, 0.06) + t * 1.7);
  vec2 cid = floor(uv);
  vec2 f = fract(uv) - 0.5;
  float facet = (1.0 - smoothstep(0.05, 0.45, abs(f.x) + abs(f.y)));
  vec3 cIce = mix(vec3(0.42, 0.48, 0.68), proPalette(0.56), 0.35);
  vec3 col = cIce * (0.25 + 0.75 * hash21(cid)) * facet * smoothstep(0.06, 0.35, r);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SPD16_DATURA_MAGENTA = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float r = length(p);
  float a = atan(p.y, p.x);
  float rays = 24.0 + floor(uComplexity * 12.0);
  float weave = sin(a * rays + r * 6.0 - t * 2.0) * cos(r * 18.0 - t * 2.6);
  vec3 cMag = mix(vec3(0.98, 0.26, 0.86), proPalette(0.84), 0.30);
  vec3 col = cMag * smoothstep(-0.2, 0.8, weave) * smoothstep(0.08, 0.32, r) * 1.15;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SPD16_HEXONYX_GOLD_TUNNEL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  vec3 cGold = mix(vec3(0.98, 0.72, 0.16), proPalette(0.14), 0.30);
  vec3 col = vec3(0.02);
  const int RINGS = 10;

  for (int i = 0; i < RINGS; i++) {
    float fi = float(i);
    float z = fract(fi / float(RINGS) + t * 0.26);
    float rad = 0.08 * exp(z * 2.85);
    vec2 qp = p * rot2D(z * 0.65 + t * 0.25);
    float dHex = sdHexagon(qp, rad);
    float dIn = sdHexagon(qp, rad * 0.74);
    float dRing = max(dHex, -dIn);
    float env = smoothstep(0.04, 0.22, z) * (1.0 - smoothstep(0.84, 1.0, z));
    vec2 grad = vec2(dFdx(dRing), dFdy(dRing));
    col = mix(col, shadeBevelShape(dRing, grad, 0.03, vec3(0.05, 0.05, 0.06), cGold, 0.85), flatFill(dRing) * env);
    col += renderNeonTube(abs(dIn), 0.005, cGold) * env * 0.72;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SPD16_ILIUM_TECH_RAIL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float px = max(abs(p.x) + 0.12, 0.06);
  float z = 0.85 / px + t * 2.2;
  float rails = abs(fract(p.y * 5.0 * px + 0.5) - 0.5);
  vec3 cMint = proPalette(0.42);
  vec3 cMag = proPalette(0.84);
  vec3 col = mix(cMag, cMint, smoothstep(0.15, 0.7, abs(p.x))) * exp(-rails * 14.0) * smoothstep(0.08, 0.4, abs(p.x));
  col += cMint * exp(-abs(fract(z * 1.4) - 0.5) * 18.0) * 0.45;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SPD16_MOON_SEQUENCE_HEX = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec2 uv = vec2(a / TAU * 12.0, log(max(r, 0.04)) * 5.0 - t * 1.5);
  vec2 f = fract(uv) - 0.5;
  float dHex = abs(sdHexagon(f, 0.42));
  vec3 cSilver = mix(vec3(0.76, 0.86, 0.98), proPalette(0.54), 0.25);
  vec3 col = renderNeonTube(dHex, 0.032, cSilver) * smoothstep(0.05, 0.35, r) * 0.95;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SPD16_REVERSION_MAGENTA = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec2 uv = vec2(a / TAU * 16.0, 0.9 / max(r, 0.06) + t * 2.0);
  vec2 cid = floor(uv);
  vec2 f = fract(uv) - 0.5;
  float dBox = sdRoundedBox(f, vec2(0.38, 0.32), 0.02);
  vec3 cPink = proPalette(0.84);
  vec3 col = vec3(0.06, 0.05, 0.08) * flatFill(dBox) + renderNeonTube(abs(dBox), 0.025, cPink) * step(0.35, hash21(cid));
  col *= smoothstep(0.06, 0.36, r);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SPD16_SPEED_RACER_VORTEX = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.52;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec2 uv = vec2(a / TAU * 14.0 + log(max(r, 0.04)) * 1.4, log(max(r, 0.04)) * 6.0 - t * 2.2);
  vec2 cid = floor(uv);
  vec2 f = fract(uv) - 0.5;
  float shard = flatFill(sdEquilateralTriangle(f, 0.32));
  vec3 cRacer = mix(proPalette(0.36), proPalette(0.16), hash21(cid));
  vec3 col = cRacer * shard * smoothstep(0.06, 0.35, r) * 1.1;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SPD16_STRIPESANITY_OP = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float wall = max(abs(p.x), abs(p.y));
  float z = 0.85 / max(wall, 0.05) + t * 1.8;
  float zone = floor(z * 1.2);
  float ang = (mod(zone, 2.0) < 0.5) ? (p.x + p.y) : (p.x - p.y);
  float bw = smoothstep(-0.1, 0.1, sin(ang * 24.0 * PI));
  vec3 col = mix(vec3(0.04), vec3(0.92), bw) * smoothstep(0.06, 0.32, wall);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SPD16_TANGLE_TUNNEL_BLUE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 cBlue = mix(vec3(0.16, 0.72, 1.0), proPalette(0.54), 0.30);
  vec3 col = cBlue * exp(-length(p - vec2(-0.18, 0.14)) * 3.8) * 0.75;
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float dTube = abs(length(p - vec2(sin(t + fi) * 0.18, cos(t + fi) * 0.15)) - (0.28 + fi * 0.11));
    col += renderNeonTube(dTube, 0.008, cBlue) * 0.65;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SPD16_ELECTRO_DROP_DOME = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec3 cGold = mix(vec3(1.0, 0.72, 0.16), proPalette(0.14), 0.30);
  float domeR = 0.56 + 0.08 * uScale;
  vec3 col = vec3(0.02);

  if (r <= domeR) {
    float z = sqrt(max(domeR * domeR - r * r, 0.0001));
    vec3 n = normalize(vec3(p, z));
    float grid = min(abs(fract(n.x * 6.0 + t * 0.4) - 0.5), abs(fract(n.y * 6.0) - 0.5));
    col = studioShade3D(n, vec3(0.0, 0.0, -1.0), vec3(0.08, 0.05, 0.03), cGold, 0.95);
    col += renderNeonTube(grid, 0.028, cGold) * 0.95;
  }
  col += cGold * exp(-abs(r - domeR) * 14.0) * 0.65;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SPD16_FIBER_OPTIC_TUNNEL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec3 cIce = mix(vec3(0.24, 0.84, 1.0), proPalette(0.54), 0.30);
  float net1 = abs(fract(a / TAU * 16.0 + sin(r * 6.0 - t) * 0.4) - 0.5);
  float net2 = abs(fract(0.85 / max(r, 0.05) + t * 1.9) - 0.5);
  float line = min(net1, net2);
  vec3 col = cIce * exp(-line * 20.0) * smoothstep(0.05, 0.32, r) + vec3(0.95) * exp(-r * 6.5) * 0.85;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SPD16_MAGIC_SNOWFLAKE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  float r = length(p);
  float a = atan(p.y, p.x) + t * 0.16;
  float fold = abs(mod(a, TAU / 6.0) - TAU / 12.0);
  vec2 kp = vec2(cos(fold), sin(fold)) * r;
  float strut = min(abs(kp.y), abs(kp.x - kp.y * 1.732));
  float rings = abs(fract(r * 5.0 - t * 0.8) - 0.5);
  vec3 cSilver = mix(vec3(0.88, 0.94, 1.0), proPalette(0.54), 0.25);
  vec3 col = renderNeonTube(min(strut, rings * 0.2), 0.008, cSilver) * 0.90;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SPD16_REVOLUTION_CRIMSON = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float r = length(p);
  float a = atan(p.y, p.x);
  float rays = 16.0;
  float rayMask = step(0.5, fract((a + t * 0.2) / TAU * rays));
  vec3 cRed = mix(vec3(0.98, 0.12, 0.18), proPalette(0.04), 0.30);
  vec3 col = cRed * rayMask * 0.65;
  // Rotating dark faceted crystal core at center
  float dCore = sdHexagon(p * rot2D(-t * 0.45), 0.44);
  col = mix(col, vec3(0.04, 0.04, 0.06), flatFill(dCore));
  col += renderNeonTube(abs(dCore), 0.008, cRed);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SPD16_TESLA_TREE_SHARDS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  float a = atan(p.y, p.x);
  float fold = abs(mod(a + t * 0.14, TAU / 6.0) - TAU / 12.0);
  vec2 kp = vec2(cos(fold), sin(fold)) * r;
  float shards = snoise2D(kp * 8.0 - vec2(t * 1.4, 0.0));
  vec3 cViolet = mix(vec3(0.56, 0.64, 1.0), proPalette(0.72), 0.35);
  vec3 col = cViolet * exp(-abs(shards) * 6.5) * 1.15;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

export const EXTRA_SHADERS_FLX_SPD = [
  SHADER_FLX16_TUNGSTEN_BLINDER_WALL,
  SHADER_FLX16_BLINDER_CROSS_FLASH,
  SHADER_FLX16_SPARSE_HORIZON_LAMP,
  SHADER_FLX16_FLOOR_MOVING_HEADS,
  SHADER_FLX16_DUAL_BEAM_SWEEP,
  SHADER_FLX16_AUDIO_FOCUS_TOWERS,
  SHADER_FLX16_BEAT_SLICER_VU,
  SHADER_FLX16_GHOST_METERS_BACKLIT,
  SHADER_FLX16_IRIS_BEAT_BURST,
  SHADER_FLX16_MARCHING_BEAT_CUBES,
  SHADER_FLX16_OSCILLOPSIA_HORIZON,
  SHADER_FLX16_RISING_VOLUME_WALL,
  SHADER_FLX16_CITY_EQUALIZER_NEON,
  SHADER_FLX16_CITY_SKYLINE_PULSE,
  SHADER_FLX16_CUBIC_EQUALIZER_3D,
  SHADER_FLX16_CYLINDRICAL_EQ_DRUM,
  SHADER_SPD16_CHRYSALIDS_SHARD,
  SHADER_SPD16_CODE_TUNNEL_GREEN,
  SHADER_SPD16_DARK_CRYSTAL_TUNNEL,
  SHADER_SPD16_DATURA_MAGENTA,
  SHADER_SPD16_HEXONYX_GOLD_TUNNEL,
  SHADER_SPD16_ILIUM_TECH_RAIL,
  SHADER_SPD16_MOON_SEQUENCE_HEX,
  SHADER_SPD16_REVERSION_MAGENTA,
  SHADER_SPD16_SPEED_RACER_VORTEX,
  SHADER_SPD16_STRIPESANITY_OP,
  SHADER_SPD16_TANGLE_TUNNEL_BLUE,
  SHADER_SPD16_ELECTRO_DROP_DOME,
  SHADER_SPD16_FIBER_OPTIC_TUNNEL,
  SHADER_SPD16_MAGIC_SNOWFLAKE,
  SHADER_SPD16_REVOLUTION_CRIMSON,
  SHADER_SPD16_TESLA_TREE_SHARDS
];
