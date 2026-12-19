/**
 * AETHER-VJ: Extra Shaders Pack 22 — Mega-Banks EQX16 & TUN16 (Indices 792..823)
 *   - BANK EQX16 (792..807) [EQX16]: Equilized & Core Central — Esferas EQ & Estrellas (16)
 *   - BANK TUN16 (808..823) [TUN16]: Tunnel Vision — Túneles Voxel, Circuitos & Telaraña (16)
 */

import { COMMON_GLSL_HEADER } from './common.glsl.js';

// ============================================================================
// BANK EQX16 (792..807): EQUILIZED & CORE CENTRAL — ESFERAS EQ & ESTRELLAS
// ============================================================================

const SHADER_EQX16_BEATEN_CONTRAST = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float cols = 11.0 + floor(uScale * 9.0);
  float cid = floor(p.x * cols);
  float fx = abs(fract(p.x * cols) - 0.5);
  float peakPhase = 0.5 + 0.5 * sin(cid * 0.75 - t * 2.6);
  float amp = 0.14 + (0.44 + 0.24 * uAudioFFT.x + 0.10 * uBeatPulse) * pow(max(peakPhase, 0.0001), 1.5);
  float barW = mix(0.20, 0.38, uThickness);
  float dBar = max(fx - barW, abs(p.y) - amp);

  vec3 cEq = proPalette(fract(abs(cid) * 0.08 + 0.15 + t * 0.04));
  vec3 cCap = mix(vec3(0.98), proPalette(fract(abs(cid) * 0.08 + 0.55)), 0.35);
  // Fondo de escenario sutil
  vec3 col = proPalette(0.66) * (0.04 + 0.18 * exp(-abs(p.y) * 3.0));

  // Columnas LED de cristal 3D biseladas con segmentos horizontales y reflejo espejo
  float barMask = 1.0 - smoothstep(-0.010, 0.012, dBar);
  vec2 grad = vec2(dFdx(dBar), dFdy(dBar));
  float ledSeg = 0.65 + 0.35 * smoothstep(0.08, 0.32, abs(fract(p.y * 12.0) - 0.5));
  vec3 bar3D = shadeBevelShape(dBar, grad, 0.06, cEq * ledSeg, vec3(0.98), 0.90);
  col += cEq * exp(-max(dBar, 0.0) * 14.0) * 0.42;
  col = mix(col, bar3D, barMask);

  // Tapas flotantes de pico (peak-hold LED caps)
  float dCap = max(fx - barW, abs(abs(p.y) - (amp + 0.075)) - 0.018);
  col += cCap * (1.0 - smoothstep(-0.006, 0.008, dCap)) + cCap * exp(-max(dCap, 0.0) * 22.0) * 0.45;
  col += cEq * exp(-abs(p.y) * 18.0) * 0.35 * (0.8 + 0.4 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_EQX16_CUBE_SPLIT_EQ = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec2 q = p * (3.2 + floor(uScale * 3.0));
  vec2 cid = floor(q);
  vec2 f = fract(q) - 0.5;
  float level = 0.25 + 0.75 * sin(hash21(cid) * TAU + t * 2.4 + uAudioFFT.x * 2.5);
  float gap = 0.04 + 0.12 * (1.0 - clamp(level, 0.0, 1.0));
  vec2 splitF = vec2(abs(f.x) - gap, abs(f.y) - gap);
  float dSub = sdRoundedBox(splitF, vec2(0.16), 0.015);
  vec3 cEq = proPalette(fract(hash21(cid) * 0.55 + 0.2));
  vec3 col = cEq * flatFill(dSub) * (0.45 + 0.65 * clamp(level, 0.0, 1.0)) + renderNeonTube(abs(dSub), 0.014, cEq) * 0.75;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_EQX16_CUBIC_EQ_TOWER = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float g = 5.0 + floor(uScale * 6.0);
  vec2 q = p * g;
  vec2 id = floor(q);
  vec2 f = fract(q) - 0.5;
  float maxBar = (0.35 + 0.65 * hash11(id.x)) * (0.6 + 0.5 * sin(t * 2.2 + id.x * 0.9) + 0.4 * uAudioFFT.x);
  float lit = step(abs(id.y), floor(maxBar * 4.0));
  float dCell = sdRoundedBox(f, vec2(0.39), 0.03);
  vec2 grad = vec2(dFdx(dCell), dFdy(dCell));
  vec3 cc = proPalette(fract(abs(id.y) * 0.15 + id.x * 0.04));
  vec3 col = shadeBevelShape(dCell, grad, 0.08, cc * (0.12 + 0.85 * lit), cc, 0.84) * (0.20 + 0.80 * lit);
  col += cc * flatStroke(dCell, 0.015) * lit * 0.65;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_EQX16_DISCO_EQ_GLOBE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  float R = 0.46 + 0.10 * uScale;
  vec3 col = proPalette(0.54) * exp(-abs(r - R) * 14.0) * 0.45;

  if (r <= R) {
    float z = sqrt(max(R * R - r * r, 0.0001));
    vec3 n = normalize(vec3(p, z));
    float lon = atan(n.x, n.z) + t * 0.55;
    float lat = asin(clamp(n.y, -0.999, 0.999));
    vec2 sp = vec2(lon / TAU * 18.0, lat / PI * 10.0);
    vec2 cid = floor(sp);
    vec2 f = fract(sp) - 0.5;
    float eqVal = 0.5 + 0.5 * sin(cid.x * 0.7 - t * 2.8 + uAudioFFT.x * 3.0);
    float bandLit = step(abs(cid.y), eqVal * 4.2);
    vec3 tileCol = proPalette(fract(cid.x * 0.08 + 0.15));
    float cell = flatFill(sdRoundedBox(f, vec2(0.38), 0.04));
    col = studioShade3D(n, vec3(0.0, 0.0, -1.0), tileCol * (0.12 + 0.82 * bandLit), tileCol, 0.95) * cell;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_EQX16_DISCO_HEX_EQ = `${COMMON_GLSL_HEADER}
float eqx16_hex(vec2 uv, out vec2 id) {
  vec2 r = vec2(1.0, 1.7320508);
  vec2 h = r * 0.5;
  vec2 a = mod(uv, r) - h;
  vec2 b = mod(uv - h, r) - h;
  vec2 gv = (dot(a, a) < dot(b, b)) ? a : b;
  id = uv - gv;
  return sdHexagon(gv, 0.42);
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float sc = 4.5 + floor(uScale * 4.0);
  vec2 hid;
  float dHex = eqx16_hex(p * sc, hid);
  float distC = length(hid);
  float eqRing = 0.5 + 0.5 * sin(t * 2.5 - distC * 0.4 + uAudioFFT.x * 2.5);
  float lit = step(distC, (2.2 + 3.2 * eqRing));
  vec3 cHex = proPalette(fract(distC * 0.08 + 0.18));
  vec3 col = cHex * (0.15 + 0.85 * lit) * flatFill(dHex) + renderNeonTube(abs(dHex), 0.025, cHex) * lit * 0.85;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_EQX16_ELECTRIC_BEAT_ARCS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  vec3 col = vec3(0.0);
  float w = mix(0.005, 0.015, uThickness);

  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float freq = 2.0 + fi * 0.8;
    float yArc = sin(p.x * freq + t * (1.8 + fi * 0.3)) * (0.16 + 0.18 * uAudioFFT.y) * (1.0 - fi * 0.08);
    float jit = snoise2D(vec2(p.x * 8.0 + t * 3.0, fi)) * 0.03 * uBeatPulse;
    vec3 ac = proPalette(fract(fi * 0.16 + 0.25));
    col += renderNeonTube(abs(p.y - (yArc + jit)), w * 0.75, ac) * 0.75;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_EQX16_WIREFRAME_WAVE_EQ = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 col = vec3(0.0);
  float w = mix(0.004, 0.012, uThickness);

  for (int i = 0; i < 8; i++) {
    float fi = float(i);
    float depth = (fi - 3.5) * 0.16;
    float wave = sin(p.x * 3.5 - t * 2.0 + fi * 0.65) * cos(p.x * 1.4 + t * 1.1) * (0.20 + 0.16 * uAudioFFT.x);
    float dLine = abs(p.y - (depth + wave));
    col += renderNeonTube(dLine, w, proPalette(fract(fi * 0.12 + 0.15))) * 0.72;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_EQX16_ENDLESS_PEARL_EQ = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float cols = 9.0 + floor(uScale * 6.0);
  vec2 grid = vec2(p.x * cols, p.y * cols);
  vec2 cid = floor(grid);
  vec2 f = fract(grid) - 0.5;
  float maxRow = 2.0 + floor((2.0 + 3.0 * uAudioFFT.x) * (0.5 + 0.5 * sin(cid.x * 0.55 - t * 2.4)));
  float maskRow = step(abs(cid.y), maxRow);
  float dBead = length(f) - 0.34;
  vec2 gn = f / 0.34;
  float z = sqrt(max(1.0 - dot(gn, gn), 0.0001));
  vec3 n = normalize(vec3(gn, z));
  vec3 cPink = mix(vec3(0.98, 0.36, 0.78), proPalette(0.84), 0.35);
  vec3 col = studioShade3D(n, vec3(0.0, 0.0, -1.0), cPink, vec3(0.98), 0.96) * flatFill(dBead) * maskRow;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_EQX16_STADIUM_EQ_WALL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec2 curved = vec2(p.x, p.y / (1.0 - 0.25 * p.x * p.x));
  float cols = 14.0 + floor(uScale * 10.0);
  float xId = floor(curved.x * cols);
  float fx = abs(fract(curved.x * cols) - 0.5);
  float fy = abs(fract(curved.y * 12.0) - 0.5);
  float hEq = 0.25 + 0.65 * (0.5 + 0.5 * sin(xId * 0.65 - t * 2.5 + hash11(xId) * 3.0)) + 0.20 * uAudioFFT.x;
  float inBar = step(abs(curved.y), hEq) * flatFill(fx - 0.34) * flatFill(fy - 0.34);
  vec3 cWall = proPalette(fract(abs(curved.y) * 0.6 + xId * 0.03));
  vec3 col = cWall * inBar * 1.05 + cWall * exp(-abs(curved.y) * 5.0) * 0.16;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_EQX16_ECHOLINE_HORIZON = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 col = mix(proPalette(0.68), proPalette(0.52), smoothstep(-1.0, 1.0, p.y)) * 0.06;
  float w = mix(0.005, 0.013, uThickness);

  // Cortinas volumétricas 3D de osciloscopio estéreo con profundidad en perspectiva
  for (int i = 0; i < 8; i++) {
    float fi = float(i);
    float depth = fi / 7.0;
    float yLine = (fi - 3.5) * 0.17;
    float env = exp(-abs(p.x) * (0.65 + 0.18 * (1.0 - depth)));
    float echoWave = (sin(p.x * 4.0 - t * (1.7 + fi * 0.12)) * 0.11 + cos(p.x * 8.2 + t * 1.1 - fi * 0.5) * 0.035) * env * (1.0 + 0.35 * uBeatPulse + 0.25 * uAudioFFT.x);
    float dy = p.y - (yLine + echoWave);
    float d = abs(dy);
    vec3 cEcho = proPalette(fract(0.52 + depth * 0.34 + t * 0.03));
    // Cortina de energía translúcida debajo de cada onda
    float curtain = exp(-max(-dy, 0.0) * 14.0) * (1.0 - smoothstep(-0.01, 0.02, dy)) * 0.32;
    col += cEcho * curtain * (0.55 + 0.45 * depth);
    col += renderNeonTube(d, w * (0.58 + 0.42 * depth), mix(cEcho, vec3(0.95), 0.20)) * (0.50 + 0.52 * depth);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_EQX16_ECHOLINE_TUNNEL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  vec3 col = vec3(0.0);
  float w = mix(0.004, 0.013, uThickness);

  for (int i = 0; i < 9; i++) {
    float fi = float(i);
    float z = fract(fi / 9.0 + t * 0.25);
    float rad = 0.07 * exp(z * 2.9);
    float dRing = abs(sdDiamond(p * rot2D(z * 0.8 + t * 0.2), rad));
    float env = smoothstep(0.04, 0.20, z) * (1.0 - smoothstep(0.85, 1.0, z));
    col += renderNeonTube(dRing, w * (0.5 + 0.6 * z), proPalette(fract(z * 0.7 + 0.4))) * env * 0.88;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_EQX16_GLOWING_STARS_BURST = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 col = vec3(0.0);
  const int STARS = 14;

  for (int i = 0; i < STARS; i++) {
    float fi = float(i);
    float z = fract(fi / float(STARS) + t * 0.22);
    float a = hash11(fi * 4.7) * TAU + t * 0.15;
    float r = 0.10 + 0.85 * hash11(fi * 8.3);
    vec2 center = vec2(cos(a), sin(a)) * r * z * 1.25;
    vec2 qp = p - center;
    float dCore = length(qp);
    float flare = exp(-min(abs(qp.x), abs(qp.y)) * 38.0) * exp(-dCore * 7.0);
    float env = smoothstep(0.05, 0.25, z) * (1.0 - smoothstep(0.82, 1.0, z));
    vec3 sc = proPalette(hash11(fi * 2.1));
    col += (sc * exp(-dCore * 22.0) + vec3(0.95) * flare) * env * (0.85 + 0.4 * uBeatPulse);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_EQX16_STAR_RING_CONSTELLATION = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 col = vec3(0.0);
  const int RING_STARS = 12;

  for (int i = 0; i < RING_STARS; i++) {
    float fi = float(i);
    float a = fi * TAU / float(RING_STARS) + t * 0.35;
    float rad = 0.48 + 0.10 * sin(t * 1.4 + fi * 1.5);
    vec2 sp = p - vec2(cos(a), sin(a)) * rad;
    float d = length(sp);
    float flare = exp(-min(abs(sp.x), abs(sp.y)) * 32.0) * exp(-d * 6.0);
    vec3 sc = proPalette(fract(fi / float(RING_STARS) + 0.2));
    col += sc * exp(-d * 20.0) + vec3(0.95) * flare;
  }
  col += renderNeonTube(abs(length(p) - 0.48), 0.004, proPalette(0.54)) * 0.45;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_EQX16_CORE_REACTOR_EQ = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec3 col = proPalette(0.54) * exp(-r * 5.0) * (0.9 + 0.4 * uBeatPulse);
  float sectors = 16.0;
  float sid = floor((a + PI) / TAU * sectors);
  float fa = abs(fract((a + PI) / TAU * sectors) - 0.5);
  float reach = 0.24 + (0.28 + 0.22 * uAudioFFT.x) * (0.5 + 0.5 * sin(sid * 1.2 - t * 2.8));
  float bar = flatFill(fa - 0.34) * step(0.18, r) * step(r, reach);
  vec3 rc = proPalette(fract(sid / sectors));
  col += rc * bar * 0.95 + renderNeonTube(abs(r - 0.20), 0.006, rc);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_EQX16_PULSE_SPECTRUM_FAN = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec2 ap = vec2(p.x, p.y + 0.62);
  float r = length(ap);
  float a = atan(ap.y, ap.x);
  float bins = 18.0;
  float bid = floor(a / PI * bins);
  float fa = abs(fract(a / PI * bins) - 0.5);
  float amp = 0.32 + (0.55 + 0.35 * uAudioFFT.y) * (0.5 + 0.5 * sin(bid * 0.85 - t * 2.6));
  float fanBar = flatFill(fa - 0.34) * step(0.18, r) * step(r, amp) * step(0.0, ap.y);
  vec3 fc = proPalette(fract(bid / bins));
  vec3 col = fc * fanBar * 0.95;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_EQX16_AUDIO_GRID_MATRIX = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float g = 7.0 + floor(uScale * 7.0);
  vec2 q = p * g;
  vec2 cid = floor(q);
  vec2 f = fract(q) - 0.5;
  float energy = 0.5 + 0.5 * sin(cid.x * 0.65 + cos(cid.y * 0.75) - t * 2.8 + uAudioFFT.x * 2.5);
  float dSq = sdRoundedBox(f, vec2(0.38 * (0.55 + 0.45 * energy)), 0.03);
  vec3 mc = proPalette(fract(energy * 0.65 + cid.x * 0.04));
  vec3 col = mc * flatFill(dSq) * (0.35 + 0.75 * energy);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK TUN16 (808..823): TUNNEL VISION — TÚNELES VOXEL, CIRCUITOS & TELARAÑA
// ============================================================================

const SHADER_TUN16_PIXEL_TRIP_WARP = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.50;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec2 tunnelUv = vec2(a / TAU * 24.0, 1.1 / max(r, 0.05) + t * 2.4);
  vec2 cid = floor(tunnelUv);
  vec2 f = fract(tunnelUv) - 0.5;
  float lit = step(0.45, hash21(cid));
  float dPix = sdRoundedBox(f, vec2(0.34, 0.30), 0.04);
  vec3 cMag = mix(proPalette(0.84), proPalette(0.54), hash21(cid + 3.1));
  vec3 col = cMag * flatFill(dPix) * lit * smoothstep(0.06, 0.35, r) * 1.15;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TUN16_RAINBOW_FABRIC_HOLE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float r = length(p);
  float a = atan(p.y, p.x);
  float warp = sin(a * 6.0 + r * 8.0 - t * 2.2) * 0.08 + sin(a * 11.0 - r * 5.0 + t * 1.6) * 0.04;
  float folds = exp(-abs(sin((r + warp) * 18.0 - t * 2.4)) * 3.2);
  vec3 cFab = proPalette(fract(a / TAU + r * 0.35 + t * 0.06));
  vec3 col = cFab * folds * smoothstep(0.14, 0.32, r) * (1.0 - smoothstep(0.25, 1.35, r)) * 1.25;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TUN16_REFLECTION_DEPTH_SLABS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float r = length(p);
  float a = atan(p.y, p.x);
  float slabs = 14.0 + floor(uComplexity * 6.0);
  float sid = floor((a + PI) / TAU * slabs);
  float fa = abs(fract((a + PI) / TAU * slabs) - 0.5);
  float z = 0.85 / max(r, 0.08) + t * 1.9 + hash11(sid) * 4.0;
  float slabGlow = 0.4 + 0.6 * sin(z * 1.6);
  float inSlab = flatFill(fa - 0.32) * smoothstep(0.22, 0.48, r);
  vec3 sc = proPalette(fract(sid / slabs + 0.72));
  vec3 col = sc * slabGlow * inSlab * (0.4 + 0.6 * smoothstep(0.22, 0.9, r));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TUN16_SHAPE_CHAMBER_CHEVRON = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec2 ap = abs(p);
  float dDiag = abs(ap.x - ap.y);
  float z = 0.9 / max(max(ap.x, ap.y), 0.06) + t * 2.0;
  float chevrons = exp(-abs(fract(z * 1.2 - dDiag * 2.0) - 0.5) * 16.0);
  vec3 cChamber = proPalette(0.46);
  vec3 col = cChamber * chevrons * smoothstep(0.08, 0.35, max(ap.x, ap.y));
  col += renderNeonTube(abs(sdSquare(p, 0.35)), 0.006, cChamber) * 0.65;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TUN16_TOO_TWISTED_VORTEX = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float r = length(p);
  float a = atan(p.y, p.x);
  float swirl = a + 3.2 * log(max(r, 0.05)) - t * 1.4;
  float rib = pow(max(0.5 + 0.5 * cos(swirl * 5.0), 0.0001), 3.0);
  vec3 cSwirl = mix(proPalette(0.54), vec3(0.95), rib * 0.45);
  vec3 col = cSwirl * rib * smoothstep(0.06, 0.35, r) * 1.15;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TUN16_TRIAGON_BLUE_TUNNEL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  vec3 cBlue = mix(vec3(0.14, 0.56, 1.0), proPalette(0.54), 0.30);
  vec3 col = vec3(0.0);
  float w = mix(0.005, 0.015, uThickness);
  const int FRAMES = 10;

  for (int i = 0; i < FRAMES; i++) {
    float fi = float(i);
    float z = fract(fi / float(FRAMES) + t * 0.26);
    float rad = 0.07 * exp(z * 2.95) * (0.85 + 0.25 * uScale);
    vec2 qp = p * rot2D(z * 0.25 * sin(t * 0.4));
    float dTri = abs(sdEquilateralTriangle(qp, rad));
    float seg = step(0.28, fract(atan(qp.y, qp.x) / TAU * 9.0 + fi * 0.15));
    float env = smoothstep(0.04, 0.20, z) * (1.0 - smoothstep(0.85, 1.0, z));
    col += renderNeonTube(dTri, w * (0.5 + 0.6 * z), cBlue) * seg * env * 0.95;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TUN16_TUBE_STREAKING_WARP = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.52;
  float r = length(p);
  float a = atan(p.y, p.x);
  float rays = 24.0 + floor(uComplexity * 12.0);
  float sid = floor((a + PI) / TAU * rays);
  float fa = abs(fract((a + PI) / TAU * rays) - 0.5);
  float streak = fract(1.2 / max(r, 0.06) + t * 2.2 + hash11(sid));
  float mask = smoothstep(0.1, 0.3, streak) * (1.0 - smoothstep(0.5, 0.85, streak));
  vec3 cEm = proPalette(fract(0.46 + hash11(sid) * 0.14));
  vec3 col = cEm * exp(-fa * 18.0) * mask * smoothstep(0.08, 0.35, r) * 1.15;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TUN16_TUNNEL_BLOCKED_VOXEL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float wall = max(abs(p.x), abs(p.y));
  float z = 0.85 / max(wall, 0.05) + t * 2.1;
  float side = (abs(p.x) > abs(p.y)) ? p.y * 0.85 / max(abs(p.x), 0.05) : p.x * 0.85 / max(abs(p.y), 0.05);
  vec2 uv = vec2(side * 4.0, z * 2.2);
  vec2 cid = floor(uv);
  vec2 f = fract(uv) - 0.5;
  float lit = step(0.42, hash21(cid));
  float dVox = sdRoundedBox(f, vec2(0.38), 0.04);
  vec3 cCyn = mix(vec3(0.14, 0.88, 1.0), proPalette(0.54), 0.32);
  vec3 col = cCyn * flatFill(dVox) * lit * smoothstep(0.06, 0.36, wall) * 1.1;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TUN16_TUNNEL_CONNEX_PLEXUS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 col = vec3(0.0);
  float w = mix(0.003, 0.009, uThickness);
  vec3 cVio = proPalette(0.75);
  const int RINGS = 7;

  for (int i = 0; i < RINGS; i++) {
    float fi = float(i);
    float z = fract(fi / float(RINGS) + t * 0.24);
    float rad = 0.12 * exp(z * 2.6);
    float env = smoothstep(0.05, 0.22, z) * (1.0 - smoothstep(0.84, 1.0, z));
    for (int k = 0; k < 8; k++) {
      float a1 = float(k) * TAU / 8.0 + t * 0.2 + z * 1.1;
      float a2 = float(k + 1) * TAU / 8.0 + t * 0.2 + z * 1.1;
      vec2 v1 = vec2(cos(a1), sin(a1)) * rad;
      vec2 v2 = vec2(cos(a2), sin(a2)) * rad;
      col += renderNeonTube(sdSegment(p, v1, v2), w, cVio) * env * 0.65;
      col += cVio * exp(-length(p - v1) * 26.0) * env * 0.85;
    }
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TUN16_CIRCUIT_NEON_BEAMS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec2 ap = vec2(abs(p.x), p.y);
  vec3 col = vec3(0.0);
  float w = mix(0.005, 0.014, uThickness);
  vec3 cYel = mix(vec3(0.98, 0.86, 0.18), proPalette(0.16), 0.30);
  vec3 cCyn = proPalette(0.52);

  // Paired 3D inclined circuit-printed beams forming symmetric V-wings
  for (int i = 0; i < 2; i++) {
    float fi = float(i);
    vec2 qp = (ap - vec2(0.32 + fi * 0.28, 0.05 * sin(t + fi))) * rot2D(0.52 - fi * 0.18);
    float dBeam = sdRoundedBox(qp, vec2(0.11, 0.62), 0.02);
    float circuit = exp(-abs(fract(qp.y * 8.0 + abs(qp.x) * 6.0) - 0.5) * 18.0);
    vec3 bc = mix(cYel, cCyn, fi);
    col = mix(col, vec3(0.03, 0.05, 0.07) + bc * circuit * 0.85, flatFill(dBeam));
    col += renderNeonTube(abs(dBeam), w, bc) * 0.92;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TUN16_CHEVRON_EQ_COLUMNS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float cols = 5.0 + floor(uScale * 4.0);
  float cid = floor(p.x * cols);
  float fx = abs(fract(p.x * cols) - 0.5);
  float fy = fract(p.y * 5.0 - t * 1.4 * (mod(abs(cid), 2.0) < 0.5 ? 1.0 : -1.0)) - 0.5;
  float dChev = abs(fy + fx * 0.65);
  float chev = exp(-dChev * 18.0) * step(fx, 0.36);
  vec3 cc = mix(proPalette(0.54), proPalette(0.18), mod(abs(cid), 2.0));
  vec3 col = cc * chev * 1.1;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TUN16_FLAT_CIRCLE_BURST = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float r = length(p);
  float a = atan(p.y, p.x);
  float rays = 20.0;
  float sid = floor((a + PI) / TAU * rays);
  float fa = abs(fract((a + PI) / TAU * rays) - 0.5);
  float radiusOut = 0.25 + 0.55 * (0.5 + 0.5 * sin(t * 2.0 + sid * 1.4));
  vec2 rayEnd = vec2(cos((sid + 0.5) * TAU / rays - PI), sin((sid + 0.5) * TAU / rays - PI)) * radiusOut;
  float dBeam = exp(-fa * 30.0) * step(0.12, r) * step(r, radiusOut);
  float dCircle = abs(length(p - rayEnd) - 0.045);
  vec3 bc = mix(proPalette(0.16), proPalette(0.52), mod(sid, 2.0));
  vec3 col = bc * dBeam * 0.72 + renderNeonTube(dCircle, 0.008, bc);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TUN16_SNOWFLAKE_VORTEX_PORTAL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec3 cCyn = proPalette(0.52);
  float arms = 12.0;
  float swirl = a + log(max(r, 0.05)) * 1.5 - t * 0.85;
  float blades = pow(max(0.5 + 0.5 * cos(swirl * arms), 0.0001), 3.0);
  vec3 col = cCyn * blades * smoothstep(0.24, 0.52, r) * exp(-max(r - 0.5, 0.0) * 1.8);
  // Bright glowing central hexagonal snowflake core
  float dCore = sdHexagon(p * rot2D(t * 0.25), 0.24);
  col += vec3(0.95) * flatFill(dCore) * 0.85 + cCyn * exp(-max(dCore, 0.0) * 14.0);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TUN16_BOKEH_ORB_SPIRAL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec2 spiral = vec2(a / TAU * 18.0 + log(max(r, 0.04)) * 2.0, log(max(r, 0.04)) * 7.0 - t * 1.8);
  vec2 cid = floor(spiral);
  vec2 f = fract(spiral) - 0.5;
  float orb = flatFill(length(f) - 0.30);
  vec3 oc = mix(proPalette(0.16), proPalette(0.52), step(0.5, fract(cid.x * 0.35 + cid.y * 0.25)));
  vec3 col = oc * orb * smoothstep(0.05, 0.32, r) * 1.05;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TUN16_GEODESIC_COBWEB_TUNNEL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float r = length(p);
  float a = atan(p.y, p.x);
  float z = 0.85 / max(r, 0.05) + t * 1.4;
  float spokes = 16.0;
  float web1 = abs(fract(a / TAU * spokes + z * 0.25) - 0.5);
  float web2 = abs(fract(a / TAU * spokes - z * 0.25) - 0.5);
  float web3 = abs(fract(z * 1.4) - 0.5);
  float lineMask = min(min(web1, web2), web3);
  vec3 col = vec3(0.92, 0.95, 1.0) * exp(-lineMask * mix(22.0, 10.0, uThickness)) * smoothstep(0.04, 0.28, r);
  col += proPalette(0.54) * exp(-length(vec2(web1, web3)) * 18.0) * 0.75;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TUN16_NODE_WEB_HYPER_TUNNEL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float r = length(p);
  float a = atan(p.y, p.x);
  float z = 0.9 / max(r, 0.06) + t * 1.8;
  vec2 polar = vec2(a / TAU * 12.0, z * 1.8);
  vec2 f = abs(fract(polar) - 0.5);
  float web = min(f.x, f.y);
  float node = length(f);
  vec3 cWeb = mix(vec3(0.88, 0.94, 1.0), proPalette(0.54), 0.35);
  vec3 col = cWeb * exp(-web * 16.0) * 0.65 * smoothstep(0.05, 0.32, r);
  col += vec3(0.98) * exp(-node * 14.0) * smoothstep(0.05, 0.32, r) * (0.95 + 0.35 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

export const EXTRA_SHADERS_EQX_TUN = [
  SHADER_EQX16_BEATEN_CONTRAST,
  SHADER_EQX16_CUBE_SPLIT_EQ,
  SHADER_EQX16_CUBIC_EQ_TOWER,
  SHADER_EQX16_DISCO_EQ_GLOBE,
  SHADER_EQX16_DISCO_HEX_EQ,
  SHADER_EQX16_ELECTRIC_BEAT_ARCS,
  SHADER_EQX16_WIREFRAME_WAVE_EQ,
  SHADER_EQX16_ENDLESS_PEARL_EQ,
  SHADER_EQX16_STADIUM_EQ_WALL,
  SHADER_EQX16_ECHOLINE_HORIZON,
  SHADER_EQX16_ECHOLINE_TUNNEL,
  SHADER_EQX16_GLOWING_STARS_BURST,
  SHADER_EQX16_STAR_RING_CONSTELLATION,
  SHADER_EQX16_CORE_REACTOR_EQ,
  SHADER_EQX16_PULSE_SPECTRUM_FAN,
  SHADER_EQX16_AUDIO_GRID_MATRIX,
  SHADER_TUN16_PIXEL_TRIP_WARP,
  SHADER_TUN16_RAINBOW_FABRIC_HOLE,
  SHADER_TUN16_REFLECTION_DEPTH_SLABS,
  SHADER_TUN16_SHAPE_CHAMBER_CHEVRON,
  SHADER_TUN16_TOO_TWISTED_VORTEX,
  SHADER_TUN16_TRIAGON_BLUE_TUNNEL,
  SHADER_TUN16_TUBE_STREAKING_WARP,
  SHADER_TUN16_TUNNEL_BLOCKED_VOXEL,
  SHADER_TUN16_TUNNEL_CONNEX_PLEXUS,
  SHADER_TUN16_CIRCUIT_NEON_BEAMS,
  SHADER_TUN16_CHEVRON_EQ_COLUMNS,
  SHADER_TUN16_FLAT_CIRCLE_BURST,
  SHADER_TUN16_SNOWFLAKE_VORTEX_PORTAL,
  SHADER_TUN16_BOKEH_ORB_SPIRAL,
  SHADER_TUN16_GEODESIC_COBWEB_TUNNEL,
  SHADER_TUN16_NODE_WEB_HYPER_TUNNEL
];
