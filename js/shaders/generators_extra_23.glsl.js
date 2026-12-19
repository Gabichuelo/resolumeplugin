/**
 * AETHER-VJ: Extra Shaders Pack 23 — Mega-Banks DKM16 & TRC16 (Indices 824..855)
 *   - BANK DKM16 (824..839) [DKM16]: Dark Matters & Neo Glitch — Minimalismo Obsidiana & Brutalismo (16)
 *   - BANK TRC16 (840..855) [TRC16]: Tracers — Fibra Óptica 3D, Rayos Neuronales & Nudos Lissajous (16)
 */

import { COMMON_GLSL_HEADER } from './common.glsl.js';

// ============================================================================
// BANK DKM16 (824..839): DARK MATTERS & NEO GLITCH — OBSIDIANA & BRUTALISMO
// ============================================================================

const SHADER_DKM16_CARBON_RING_OH = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  // Carbon fiber woven diagonal micro-relief background
  vec2 cg = p * 22.0;
  vec2 cid = floor(cg);
  vec2 cf = fract(cg) - 0.5;
  float weave = mod(cid.x + cid.y, 2.0) < 0.5 ? abs(cf.x) : abs(cf.y);
  vec3 carbon = vec3(0.035, 0.038, 0.045) * (0.65 + 0.55 * (1.0 - smoothstep(0.1, 0.45, weave)));

  float rad = 0.48 + 0.08 * uScale + 0.03 * uBeatPulse;
  float dRing = abs(length(p) - rad);
  float w = mix(0.012, 0.028, uThickness);
  vec3 cRing = mix(vec3(0.95), proPalette(0.54), 0.18);
  vec3 col = carbon + renderNeonTube(dRing, w, cRing) + vec3(0.95) * flatStroke(dRing, w * 0.6);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DKM16_AURAL_SLICE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float slices = 7.0 + floor(uScale * 6.0);
  float sx = p.x * slices;
  float sid = floor(sx);
  float fx = abs(fract(sx) - 0.5);
  float elev = sin(sid * 0.65 - t * 1.45 + cos(p.y * 2.2) * 0.8);
  float dSlit = fx - (0.34 + 0.08 * elev);
  vec3 cEdge = proPalette(fract(sid * 0.10 + 0.45));
  vec3 col = mix(vec3(0.02, 0.022, 0.028), vec3(0.08, 0.09, 0.11) * (0.7 + 0.3 * elev), flatFill(dSlit));
  col += cEdge * exp(-max(abs(dSlit), 0.0) * 28.0) * (0.28 + 0.45 * max(elev, 0.0));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DKM16_OBSIDIAN_CASCADE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float bands = 6.0 + floor(uScale * 6.0);
  float warp = p.y * bands - t * 1.4 + 0.45 * sin(p.x * 2.5 - t * 0.9);
  float f = fract(warp) - 0.5;
  float shade = smoothstep(-0.48, 0.48, f);
  float rim = exp(-abs(f - 0.38) * 22.0);
  vec3 cRim = proPalette(0.55);
  vec3 col = vec3(0.03, 0.034, 0.042) * (0.45 + 0.95 * shade) + cRim * rim * 0.55;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DKM16_EASY_FLOW_SILK = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.38;
  float n1 = proFbm(p * 1.6 + vec2(t * 0.25, -t * 0.18));
  float n2 = proFbm(p * 2.2 + vec2(n1 * 1.4, t * 0.22));
  float ridge = pow(max(1.0 - abs(n2 - 0.5) * 2.6, 0.0001), 3.0);
  vec3 col = vec3(0.04, 0.045, 0.055) + mix(vec3(0.45, 0.48, 0.56), proPalette(0.52), 0.35) * ridge * 0.85;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DKM16_FLUID_DARK_GRID = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec2 warp = p + vec2(snoise2D(p * 1.8 + t * 0.35), snoise2D(p * 1.8 - t * 0.30)) * (0.14 + 0.10 * uChaos);
  float g = 4.0 + floor(uScale * 5.0);
  vec2 f = abs(fract(warp * g) - 0.5);
  float dGrid = min(f.x, f.y);
  vec3 col = vec3(0.025, 0.028, 0.036) + vec3(0.75, 0.82, 0.92) * flatStroke(dGrid, mix(0.015, 0.042, uThickness)) * 0.65;
  col += proPalette(0.54) * exp(-dGrid * 22.0) * 0.38;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DKM16_LIQUID_INVERSION = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  float wave = sin(p.x * 3.2 - t * 1.1) * 0.24 + cos(p.x * 1.5 + t * 0.7) * 0.16;
  float d = abs(p.y - wave);
  float mask = flatFill(p.y - wave);
  vec3 cLight = mix(vec3(0.84, 0.86, 0.92), proPalette(0.52), 0.16);
  vec3 col = mix(vec3(0.02, 0.022, 0.03), cLight, mask) + proPalette(0.84) * exp(-d * 30.0) * 0.55;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DKM16_MIRKURIE_ORB = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float R = 0.44 + 0.10 * uScale;
  float r = length(p);
  vec3 col = proPalette(0.55) * exp(-abs(r - R) * 14.0) * 0.35;

  if (r <= R) {
    float z = sqrt(max(R * R - r * r, 0.0001));
    vec3 n = normalize(vec3(p, z));
    float ripple = snoise2D(n.xy * 4.5 + vec2(t * 0.65, -t * 0.45));
    n = normalize(n + vec3(ripple * 0.28, ripple * 0.22, 0.0));
    col = studioShade3D(n, vec3(0.0, 0.0, -1.0), vec3(0.16, 0.18, 0.22), proPalette(0.55), 0.96);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DKM16_PETROL_SHEEN = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  float f = proFbm(p * 2.2 + vec2(t * 0.2, -t * 0.15));
  float iridescence = sin(f * 14.0 + length(p) * 3.5 - t * 1.1);
  vec3 sheen = mix(proPalette(0.54), proPalette(0.82), 0.5 + 0.5 * iridescence);
  vec3 col = vec3(0.025, 0.028, 0.035) + sheen * pow(max(0.5 + 0.5 * iridescence, 0.0001), 3.2) * 0.72;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DKM16_SKY_CUBISM_ROOM = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float wall = max(abs(p.x), abs(p.y));
  float z = 0.85 / max(wall, 0.05) + t * 1.4;
  float rib = abs(fract(z * 2.2) - 0.5);
  vec3 cAcid = mix(vec3(0.18, 0.98, 0.36), proPalette(0.38), 0.32);
  float slit = exp(-rib * 18.0);
  float blockShade = 0.04 + 0.06 * smoothstep(0.1, 0.8, wall);
  vec3 col = vec3(blockShade) + cAcid * slit * smoothstep(0.05, 0.38, wall) * 0.95;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DKM16_SOLAR_THORNS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  float a = atan(p.y, p.x);
  float thorns = 14.0 + floor(uComplexity * 10.0);
  float sector = abs(fract((a + t * 0.18) / TAU * thorns) - 0.5);
  float spikeR = 0.36 + 0.38 * (1.0 - smoothstep(0.0, 0.32, sector));
  float dThorn = r - spikeR;
  vec3 cRim = proPalette(0.14);
  vec3 col = vec3(0.03, 0.032, 0.04) * flatFill(dThorn) + renderNeonTube(abs(dThorn), mix(0.005, 0.015, uThickness), cRim) * 0.95;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DKM16_ROLLING_STRIPES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec2 qp = p * rot2D(0.24 * sin(t * 0.45));
  float bands = 8.0 + floor(uScale * 8.0);
  float coord = qp.y * bands - t * 1.6;
  float bid = floor(coord);
  float fy = abs(fract(coord) - 0.5);
  float widthRatio = 0.24 + 0.18 * sin(bid * 0.55 + t * 1.8);
  float stripe = flatFill(fy - widthRatio);
  vec3 cAccent = proPalette(fract(bid * 0.08 + 0.45));
  vec3 col = mix(vec3(0.02), mix(vec3(0.10, 0.11, 0.14), cAccent * 0.72, step(0.5, fract(bid * 0.25))), stripe);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DKM16_INTERWEB_DARK = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 col = vec3(0.0);
  float w = mix(0.003, 0.010, uThickness);
  const int THREADS = 14;

  for (int i = 0; i < THREADS; i++) {
    float fi = float(i);
    float a1 = fi * TAU / float(THREADS) + t * 0.25;
    float a2 = a1 + 2.2 + 0.6 * sin(t * 0.6 + fi);
    vec2 p1 = vec2(cos(a1), sin(a1)) * 0.85;
    vec2 p2 = vec2(cos(a2), sin(a2)) * 0.85;
    float d = sdSegment(p, p1, p2);
    col += renderNeonTube(d, w, mix(vec3(0.75, 0.82, 0.90), proPalette(0.54), 0.35)) * 0.42;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DKM16_NEO_GLITCH_FRAME = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float slice = floor(p.y * 12.0);
  float glitchAmt = step(0.72, hash11(slice + floor(t * 5.0))) * (hash11(slice * 3.1 + floor(t * 5.0)) - 0.5) * 0.18;
  vec2 gp = p + vec2(glitchAmt, 0.0);
  float dBox = abs(sdSquare(gp, 0.56));
  float dIn = abs(sdSquare(gp, 0.36));
  vec3 cGlitch = mix(vec3(0.92), proPalette(0.84), step(0.02, abs(glitchAmt)));
  vec3 col = renderNeonTube(min(dBox, dIn), mix(0.006, 0.016, uThickness), cGlitch);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DKM16_NEO_GLITCH_SLABS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float g = 4.0 + floor(uScale * 4.0);
  vec2 q = p * g;
  vec2 id = floor(q);
  vec2 f = fract(q) - 0.5;
  float shift = (hash11(id.y + floor(t * 4.0)) - 0.5) * 0.25;
  float d = sdRoundedBox(f - vec2(shift, 0.0), vec2(0.38, 0.34), 0.02);
  vec2 grad = vec2(dFdx(d), dFdy(d));
  vec3 acc = proPalette(fract(hash21(id) * 0.4 + 0.5));
  vec3 col = shadeBevelShape(d, grad, 0.07, vec3(0.04, 0.045, 0.055), acc, 0.82);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DKM16_NEO_GLITCH_SCAN = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float scanX = sin(t * 1.4) * 0.72;
  float beam = exp(-abs(p.x - scanX) * 16.0);
  float gridY = exp(-abs(fract(p.y * 8.0) - 0.5) * 24.0);
  vec3 cScan = mix(vec3(0.92), proPalette(0.54), 0.45);
  vec3 col = cScan * beam * (0.45 + 0.65 * gridY) + vec3(0.06, 0.07, 0.09) * gridY;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DKM16_BRUTALIST_MONOLITH = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.38;
  vec3 ro = vec3(0.0, 0.0, -3.2);
  vec3 rd = normalize(vec3(p, 1.65));
  float dist = 0.0;
  bool hit = false;
  vec3 hitQ = vec3(0.0);

  for (int i = 0; i < 42; i++) {
    vec3 q = rot3Y(rot3X(ro + rd * dist, 0.25 * sin(t * 0.5)), t * 0.32);
    float dSlab = sdRoundBox3D(q, vec3(0.42, 0.92, 0.28), 0.02);
    float groove = abs(fract(q.y * 5.0) - 0.5) - 0.14;
    float d = max(dSlab, -min(groove, 0.15));
    if (d < 0.005) { hit = true; hitQ = q; break; }
    dist += d * 0.78;
    if (dist > 6.5) break;
  }

  vec3 col = proPalette(0.54) * exp(-length(p) * 3.8) * 0.18;
  if (hit) {
    vec3 n = normalize(sign(hitQ));
    col = studioShade3D(n, rd, vec3(0.04, 0.045, 0.055), proPalette(0.54) * 0.65, 0.95);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK TRC16 (840..855): TRACERS — FIBRA ÓPTICA 3D & NUDOS LISSAJOUS
// ============================================================================

const SHADER_TRC16_AETHER_PLUME = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 col = vec3(0.0);
  const int RIBS = 18;
  vec3 cLav = mix(vec3(0.76, 0.48, 1.0), proPalette(0.76), 0.35);

  for (int i = 0; i < RIBS; i++) {
    float fi = float(i);
    float prog = fi / float(RIBS);
    vec2 c = vec2((prog - 0.5) * 1.15, 0.28 * sin(prog * 4.5 - t * 1.6));
    vec2 qp = (p - c) * rot2D(prog * 1.6 - t * 0.5);
    float arc = exp(-abs(length(qp) - (0.14 + 0.16 * prog)) * 18.0) * smoothstep(0.0, 0.4, sin(atan(qp.y, qp.x) + prog * 3.0));
    col += mix(cLav, vec3(0.95), prog * 0.4) * arc * 0.36;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TRC16_BRAIDED_CHROME = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 col = vec3(0.0);
  const int STRANDS = 7;

  for (int i = 0; i < STRANDS; i++) {
    float fi = float(i);
    float yCurve = 0.36 * sin(p.x * 2.4 + t * 1.2 + fi * 0.9) + 0.14 * cos(p.x * 4.0 - t * 0.8 + fi);
    float d = abs(p.y - yCurve);
    float spec = exp(-d * 38.0);
    vec3 sc = mix(vec3(0.75, 0.85, 0.96), proPalette(fract(fi * 0.14 + 0.5)), 0.45);
    col += sc * (exp(-d * 18.0) * 0.65 + vec3(0.98) * spec * 0.45);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TRC16_CHAKRA_LIGHTNING = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 cPink = mix(vec3(0.98, 0.36, 0.82), proPalette(0.84), 0.35);
  vec3 col = cPink * exp(-abs(p.x) * 14.0) * smoothstep(-0.8, 0.5, p.y) * 0.95;

  // Neuronal root branches radiating outward symmetrically
  vec2 ap = vec2(abs(p.x), p.y);
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float branchY = 0.38 * sin(ap.x * (3.5 + fi * 0.6) - t * 1.4 + fi) + (fi - 2.5) * 0.16 * ap.x;
    float d = abs(ap.y - branchY) * step(0.02, ap.x);
    col += cPink * exp(-d * 28.0) * exp(-ap.x * 0.9) * 0.62;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TRC16_CLUSTERED_STRIPS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  // Isometric staggered 3D circuit ribbon strips
  vec2 iso = vec2(p.x * 0.866 + p.y * 0.5, -p.x * 0.866 + p.y * 0.5);
  float lane = floor(iso.y * 6.0);
  float fy = abs(fract(iso.y * 6.0) - 0.5);
  float seg = smoothstep(0.15, 0.85, fract(iso.x * 1.2 - t * (0.45 + 0.35 * hash11(lane))));
  vec3 sc = mix(proPalette(0.54), proPalette(0.14), mod(abs(lane), 2.0));
  vec3 col = sc * flatFill(fy - 0.24) * (0.35 + 0.65 * seg) + vec3(0.95) * flatStroke(fy - 0.24, 0.025) * 0.45;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TRC16_CUBE_LASER_TRAILS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 col = vec3(0.0);
  const int COMETS = 8;

  for (int i = 0; i < COMETS; i++) {
    float fi = float(i);
    float prog = fract(fi / float(COMETS) + t * 0.28);
    vec2 head = vec2((prog - 0.5) * 2.1, sin(prog * 5.0 + fi * 1.2) * 0.55);
    vec2 tail = head - vec2(0.45, cos(prog * 5.0 + fi * 1.2) * 0.25);
    float dTrail = sdSegment(p, tail, head);
    vec3 tc = mix(proPalette(0.84), proPalette(0.54), mod(fi, 2.0));
    col += renderNeonTube(dTrail, 0.008, tc) * 0.78;
    float dCube = sdRoundedBox((p - head) * rot2D(t * 1.4 + fi), vec2(0.065), 0.01);
    col = mix(col, vec3(0.75, 0.82, 0.92), flatFill(dCube));
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TRC16_ELECTRIC_CHASE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 cIce = mix(vec3(0.45, 0.88, 1.0), proPalette(0.54), 0.35);
  vec3 cVio = mix(vec3(0.62, 0.32, 1.0), proPalette(0.78), 0.38);
  float r = length(p);
  vec3 col = mix(cIce, cVio, smoothstep(-1.0, 1.0, p.y)) * (0.05 + 0.16 * exp(-r * 2.2));

  // Haces láser aurora/glaciar volumétricos en doble capa con refracción
  float accum = 0.0;
  for (int i = 0; i < 8; i++) {
    float fi = float(i);
    float angle = fi * 0.16 - 0.56 + 0.12 * sin(t * 0.78 + fi * 0.9);
    vec2 dir = vec2(cos(angle), sin(angle));
    float dLine = abs(dot(p, vec2(-dir.y, dir.x)));
    float core = exp(-dLine * (26.0 - 7.0 * uThickness));
    float haze = exp(-dLine * (7.5 - 2.0 * uThickness)) * 0.38;
    float pulse = 0.42 + 0.58 * sin(r * 5.2 - t * 2.3 + fi * 1.1);
    vec3 bc = mix(cIce, cVio, fi / 7.0);
    col += bc * (core * 0.95 + haze) * pulse * (0.58 + 0.25 * uBeatPulse);
    accum += core * pulse;
  }

  // Destellos cáusticos donde se cruzan los haces + núcleo brillante suave
  float flare = pow(max(accum * 0.45, 0.0001), 2.2);
  col += mix(vec3(0.96, 0.98, 1.0), cIce, 0.35) * (flare * 0.55 + exp(-r * 7.5) * 0.28);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TRC16_ENTANGLED_GOLD = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 col = vec3(0.0);
  vec3 cGold = mix(vec3(0.98, 0.72, 0.16), proPalette(0.14), 0.30);

  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    vec2 c = vec2(cos(t * 0.5 + fi * 1.1), sin(t * 0.7 + fi * 1.6)) * 0.25;
    vec2 qp = p - c;
    float dOrb = abs(length(qp * vec2(1.0, 1.45) * rot2D(t * 0.4 + fi)) - (0.32 + fi * 0.06));
    col += renderNeonTube(dOrb, mix(0.004, 0.012, uThickness), cGold) * 0.65;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TRC16_EZEE_VIOLET_KNOT = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec3 col = vec3(0.0);

  for (int i = 0; i < 5; i++) {
    float fi = float(i);
    float ringR = 0.32 + 0.18 * sin(a * (2.0 + mod(fi, 2.0)) + t * (0.9 + fi * 0.15) + fi * 1.2);
    vec3 vc = mix(proPalette(0.78), proPalette(0.06), fi * 0.22);
    col += renderNeonTube(abs(r - ringR), mix(0.005, 0.014, uThickness), vc) * 0.72;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TRC16_FLAME_TRAILS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.50;
  vec3 cFire = mix(vec3(1.0, 0.28, 0.04), proPalette(0.08), 0.30);
  vec3 col = vec3(0.0);

  for (int i = 0; i < 5; i++) {
    float fi = float(i);
    float yCurve = 0.42 * sin(p.x * 2.8 - t * 2.2 + fi * 1.3) + 0.16 * cos(p.x * 4.5 + t * 1.5);
    col += renderNeonTube(abs(p.y - yCurve), mix(0.005, 0.016, uThickness), cFire) * 0.75;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TRC16_FLOURISH_RIBBONS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 col = vec3(0.0);

  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    float yW = 0.34 * sin(p.x * 2.1 + t * (1.1 + fi * 0.2) + fi * 1.5);
    vec3 rc = mix(proPalette(0.84), proPalette(0.54), fi / 3.0);
    col += rc * exp(-abs(p.y - yW) * mix(22.0, 10.0, uThickness)) * 0.85;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TRC16_FLOW_SPACE_ARC = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 cCyn = mix(vec3(0.14, 0.94, 1.0), proPalette(0.52), 0.32);
  vec2 center = vec2(0.32 * cos(t * 0.6), 0.22 * sin(t * 0.8));
  float dSweep = abs(length(p - center) - (0.35 + 0.22 * sin(atan(p.y - center.y, p.x - center.x) * 3.0 + t * 1.8)));
  vec3 col = renderNeonTube(dSweep, mix(0.008, 0.022, uThickness), cCyn);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TRC16_INFINITE_FLOW_TRACK = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 col = vec3(0.0);
  const int RAILS = 10;

  for (int i = 0; i < RAILS; i++) {
    float fi = float(i);
    float prog = fi / float(RAILS);
    float rRail = 0.24 + prog * 0.65;
    vec2 qp = (p + vec2(0.28, 0.0)) * rot2D(prog * 0.8 - t * 0.35);
    float dRail = abs(length(qp) - rRail);
    float pulse = 0.5 + 0.5 * sin(atan(qp.y, qp.x) * 4.0 - t * 2.4 + fi);
    col += mix(vec3(0.75, 0.82, 0.92), proPalette(0.84), pulse * 0.6) * exp(-dRail * 32.0) * 0.55;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TRC16_LIGHT_KNOT_CYAN = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 col = vec3(0.0);
  float w = mix(0.004, 0.011, uThickness);
  vec2 prevP = vec2(0.0);

  for (int i = 0; i <= 24; i++) {
    float s = float(i) / 24.0 * TAU + t * 0.35;
    vec2 curP = vec2(sin(s * 2.0 + t * 0.5), sin(s * 3.0)) * 0.68;
    if (i > 0) {
      vec3 kc = mix(proPalette(0.52), proPalette(0.82), float(i) / 24.0);
      col += renderNeonTube(sdSegment(p, prevP, curP), w, kc) * 0.55;
    }
    prevP = curP;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TRC16_ORGANIC_FIBER_VORTEX = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec3 col = vec3(0.0);
  vec3 cIce = mix(vec3(0.38, 0.84, 1.0), proPalette(0.54), 0.32);

  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float dFib = abs(sin((a + r * (1.8 + fi * 0.35) - t * 0.85) * 6.0 + fi));
    col += cIce * exp(-dFib * 14.0) * smoothstep(0.06, 0.35, r) * 0.35;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TRC16_HELIX_LASER_STREAMS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 col = vec3(0.0);
  float w = mix(0.004, 0.012, uThickness);

  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float yCurve = 0.45 * sin(p.x * 2.8 - t * 1.5 + fi * TAU / 6.0);
    vec3 sc = proPalette(fract(fi / 6.0 + 0.15));
    col += renderNeonTube(abs(p.y - yCurve), w, sc) * 0.68;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TRC16_ORBITAL_COMET_WEAVE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 col = vec3(0.0);
  const int ORBS = 10;

  for (int i = 0; i < ORBS; i++) {
    float fi = float(i);
    float a = t * (0.75 + 0.15 * mod(fi, 3.0)) + fi * 0.628;
    vec2 c = vec2(cos(a) * 0.68, sin(a * 2.0) * 0.38);
    vec3 oc = proPalette(fract(fi / float(ORBS)));
    col += oc * exp(-length(p - c) * 22.0) * 1.05;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

export const EXTRA_SHADERS_DKM_TRC = [
  SHADER_DKM16_CARBON_RING_OH,
  SHADER_DKM16_AURAL_SLICE,
  SHADER_DKM16_OBSIDIAN_CASCADE,
  SHADER_DKM16_EASY_FLOW_SILK,
  SHADER_DKM16_FLUID_DARK_GRID,
  SHADER_DKM16_LIQUID_INVERSION,
  SHADER_DKM16_MIRKURIE_ORB,
  SHADER_DKM16_PETROL_SHEEN,
  SHADER_DKM16_SKY_CUBISM_ROOM,
  SHADER_DKM16_SOLAR_THORNS,
  SHADER_DKM16_ROLLING_STRIPES,
  SHADER_DKM16_INTERWEB_DARK,
  SHADER_DKM16_NEO_GLITCH_FRAME,
  SHADER_DKM16_NEO_GLITCH_SLABS,
  SHADER_DKM16_NEO_GLITCH_SCAN,
  SHADER_DKM16_BRUTALIST_MONOLITH,
  SHADER_TRC16_AETHER_PLUME,
  SHADER_TRC16_BRAIDED_CHROME,
  SHADER_TRC16_CHAKRA_LIGHTNING,
  SHADER_TRC16_CLUSTERED_STRIPS,
  SHADER_TRC16_CUBE_LASER_TRAILS,
  SHADER_TRC16_ELECTRIC_CHASE,
  SHADER_TRC16_ENTANGLED_GOLD,
  SHADER_TRC16_EZEE_VIOLET_KNOT,
  SHADER_TRC16_FLAME_TRAILS,
  SHADER_TRC16_FLOURISH_RIBBONS,
  SHADER_TRC16_FLOW_SPACE_ARC,
  SHADER_TRC16_INFINITE_FLOW_TRACK,
  SHADER_TRC16_LIGHT_KNOT_CYAN,
  SHADER_TRC16_ORGANIC_FIBER_VORTEX,
  SHADER_TRC16_HELIX_LASER_STREAMS,
  SHADER_TRC16_ORBITAL_COMET_WEAVE
];
