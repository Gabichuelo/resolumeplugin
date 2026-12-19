/**
 * AETHER-VJ: Extra Shaders Pack 17 — Mega-Banks WHT16 & SYN16 (Indices 632..663)
 *   - BANK WHT16 (632..647) [WHT16]: Prime Mapping — Relieves 3D Blanco Puro Arquitectónico (16)
 *   - BANK SYN16 (648..663) [SYN16]: Synthesize, Conductos & Ciudades Cyber 3D (16)
 */

import { COMMON_GLSL_HEADER } from './common.glsl.js';

// ============================================================================
// BANK WHT16 (632..647): PRIME MAPPING — RELIEVES 3D BLANCO ARQUITECTÓNICO
// ============================================================================

const WHT16_GALLERY_HELPER = `
vec3 wht16_galleryShade(float d, vec2 grad, float bevelW, float aoCrevice, vec3 bounceTint) {
  float mask = flatFill(d);
  float bw = max(bevelW, 0.008);
  float edgeT = clamp(-d / bw, 0.0, 1.0);
  float slope = (1.0 - smoothstep(0.0, 1.0, edgeT));
  vec2 gn = grad / max(length(grad), 0.0001);
  vec3 n = normalize(vec3(gn * (0.20 + slope * 1.15), max(0.35, 1.0 - slope * 0.52)));
  vec3 keyDir = normalize(vec3(-0.55, 0.72, 0.80));
  float diff = 0.42 + 0.58 * max(dot(n, keyDir), 0.0);
  float spec = pow(max(dot(n, normalize(keyDir + vec3(0.0, 0.0, 1.0))), 0.0001), 22.0) * 0.35;
  vec3 alabaster = mix(vec3(0.84, 0.86, 0.90), vec3(0.98), diff) * mix(0.62, 1.0, aoCrevice);
  vec3 bounce = bounceTint * max(-dot(n.xy, keyDir.xy), 0.0) * 0.22;
  vec3 creviceShadow = mix(vec3(0.08, 0.09, 0.12), bounceTint * 0.16, 0.35);
  return mix(creviceShadow, alabaster + bounce + vec3(spec), mask);
}
`;

const SHADER_WHT16_DISPLACE_MAP = `${COMMON_GLSL_HEADER}
${WHT16_GALLERY_HELPER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  float g = 3.5 + floor(uScale * 4.5);
  vec2 q = p * g;
  vec2 id = floor(q);
  vec2 f = fract(q) - 0.5;
  float h = sin(id.x * 0.55 - t * 1.3) * cos(id.y * 0.55 + t * 0.9);
  vec2 sp = f - vec2(0.0, h * 0.12);
  float d = sdRoundedBox(sp, vec2(0.41 + 0.03 * h), 0.035);
  vec2 grad = vec2(
    sdRoundedBox(sp + vec2(0.006, 0.0), vec2(0.41 + 0.03 * h), 0.035) - d,
    sdRoundedBox(sp + vec2(0.0, 0.006), vec2(0.41 + 0.03 * h), 0.035) - d
  ) / 0.006;

  vec3 col = wht16_galleryShade(d, grad, 0.10, 0.55 + 0.45 * h, proPalette(0.45));
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WHT16_PULSE_CONCENTRIC = `${COMMON_GLSL_HEADER}
${WHT16_GALLERY_HELPER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float g = 4.0 + floor(uScale * 4.0);
  vec2 q = p * g;
  vec2 id = floor(q);
  vec2 f = fract(q) - 0.5;
  float dMax = max(abs(id.x), abs(id.y));
  float pulse = 0.5 + 0.5 * sin(dMax * 0.9 - t * 2.1 + uBeatPulse * 0.5);
  float d = sdRoundedBox(f, vec2(0.37 + 0.06 * pulse), 0.03);
  vec2 grad = vec2(
    sdRoundedBox(f + vec2(0.006, 0.0), vec2(0.37 + 0.06 * pulse), 0.03) - d,
    sdRoundedBox(f + vec2(0.0, 0.006), vec2(0.37 + 0.06 * pulse), 0.03) - d
  ) / 0.006;

  vec3 col = wht16_galleryShade(d, grad, 0.09, 0.65 + 0.35 * pulse, proPalette(0.20 + pulse * 0.3));
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WHT16_PULSE_DIAGONAL = `${COMMON_GLSL_HEADER}
${WHT16_GALLERY_HELPER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float g = 3.6 + floor(uScale * 4.0);
  vec2 q = p * rot2D(0.7854) * g;
  vec2 id = floor(q);
  vec2 f = fract(q) - 0.5;
  float flip = 0.5 + 0.5 * sin((id.x + id.y) * 0.65 - t * 1.9);
  vec2 fp = vec2(f.x / max(0.35 + 0.65 * flip, 0.25), f.y);
  float d = sdRoundedBox(fp, vec2(0.42), 0.03);
  vec2 grad = vec2(dFdx(d), dFdy(d));

  vec3 col = wht16_galleryShade(d, grad, 0.09, flip, proPalette(0.55));
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WHT16_PULSE_HEX = `${COMMON_GLSL_HEADER}
${WHT16_GALLERY_HELPER}
float wht16_hexDist(vec2 uv, out vec2 hid) {
  vec2 r = vec2(1.0, 1.7320508);
  vec2 h = r * 0.5;
  vec2 a = mod(uv, r) - h;
  vec2 b = mod(uv - h, r) - h;
  vec2 gv = (dot(a, a) < dot(b, b)) ? a : b;
  hid = uv - gv;
  return sdHexagon(gv, 0.43);
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float sc = 3.5 + floor(uScale * 4.0);
  vec2 hid, hX, hY;
  float d = wht16_hexDist(p * sc, hid);
  float wave = 0.5 + 0.5 * sin(hid.x * 0.55 - t * 1.6 + hid.y * 0.45);
  float eps = 0.008;
  vec2 grad = vec2(wht16_hexDist((p + vec2(eps, 0.0)) * sc, hX) - d, wht16_hexDist((p + vec2(0.0, eps)) * sc, hY) - d) / eps;

  vec3 col = wht16_galleryShade(d + (1.0 - wave) * 0.05, grad, 0.09, wave, proPalette(0.60));
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WHT16_PULSE_TRIANGLES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float sc = 3.2 + floor(uScale * 4.0);
  vec2 q = p * sc;
  vec2 cid = floor(q);
  vec2 f = fract(q) - 0.5;
  bool topTri = (f.x + f.y) > 0.0;
  float fid = hash21(cid + (topTri ? vec2(0.3, 0.0) : vec2(0.0, 0.3)));
  float tilt = sin(fid * TAU + t * 1.5);
  vec3 n = normalize(vec3((topTri ? 0.55 : -0.55) * tilt, (topTri ? 0.45 : -0.45), 0.85));
  float crease = min(min(abs(f.x + f.y), 0.5 - abs(f.x)), 0.5 - abs(f.y));
  vec3 alabaster = mix(vec3(0.45, 0.48, 0.55), vec3(0.96), 0.45 + 0.55 * max(dot(n, normalize(vec3(-0.5, 0.7, 0.8))), 0.0));
  vec3 col = alabaster * smoothstep(0.0, 0.045, crease) + proPalette(0.48) * (1.0 - smoothstep(0.0, 0.045, crease)) * 0.14;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WHT16_PULSE_LOUVERS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float bands = 6.0 + floor(uScale * 8.0);
  float coord = p.y * bands;
  float bid = floor(coord);
  float fy = fract(coord) - 0.5;
  float openPhase = 0.5 + 0.5 * sin(bid * 0.45 - t * 1.55);
  float slatHalfH = mix(0.14, 0.45, openPhase);
  float d = abs(fy) - slatHalfH;
  float mask = flatFill(d);
  float shade = 0.42 + 0.58 * smoothstep(-slatHalfH, slatHalfH, fy);
  vec3 col = mix(vec3(0.07, 0.08, 0.10), vec3(0.92, 0.94, 0.97) * shade, mask);
  col += proPalette(0.52) * exp(-max(d, 0.0) * 28.0) * 0.18;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WHT16_MORPH_FACADE = `${COMMON_GLSL_HEADER}
${WHT16_GALLERY_HELPER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  float g = 3.0 + floor(uScale * 4.0);
  vec2 q = p * g;
  vec2 id = floor(q);
  vec2 f = fract(q) - 0.5;
  float phase = t * 0.8 + (id.x + id.y) * 0.35;
  float dSq = sdRoundedBox(f, vec2(0.40), 0.03);
  float dDia = sdDiamond(f, 0.36);
  float dCirc = sdCircle(f, 0.40);
  float m1 = 0.5 + 0.5 * sin(phase);
  float m2 = 0.5 + 0.5 * cos(phase * 0.65);
  float d = mix(mix(dSq, dDia, m1), dCirc, m2 * 0.5);
  vec2 grad = vec2(dFdx(d), dFdy(d));

  vec3 col = wht16_galleryShade(d, grad, 0.09, 0.65 + 0.35 * m1, proPalette(0.30));
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WHT16_MORPH_ARCHES = `${COMMON_GLSL_HEADER}
${WHT16_GALLERY_HELPER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  vec3 col = vec3(0.08, 0.09, 0.11);

  const int ARCHES = 6;
  for (int i = 0; i < ARCHES; i++) {
    float fi = float(i);
    float rad = 0.92 - fi * 0.13 + 0.03 * sin(t * 1.4 - fi * 0.8);
    vec2 qp = p - vec2(0.0, -0.15);
    float dOuter = max(abs(qp.x) - rad, qp.y - rad);
    dOuter = min(dOuter, length(qp - vec2(0.0, 0.15)) - rad);
    float dInner = max(abs(qp.x) - (rad - 0.09), qp.y - (rad - 0.09));
    dInner = min(dInner, length(qp - vec2(0.0, 0.15)) - (rad - 0.09));
    float dRing = max(dOuter, -dInner);
    vec2 grad = vec2(dFdx(dRing), dFdy(dRing));
    vec3 archCol = wht16_galleryShade(dRing, grad, 0.045, 0.65 + 0.35 * (fi / 6.0), proPalette(0.45));
    col = mix(col, archCol, flatFill(dRing));
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WHT16_MORPH_STEPPED = `${COMMON_GLSL_HEADER}
${WHT16_GALLERY_HELPER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 col = vec3(0.12, 0.13, 0.16);
  const int STEPS = 7;

  for (int i = 0; i < STEPS; i++) {
    float fi = float(i);
    float size = 0.88 - fi * 0.11 + 0.04 * sin(t * 1.6 - fi * 0.6);
    float d = sdRoundedBox(p * rot2D(sin(t * 0.4 + fi * 0.12) * 0.14), vec2(size), 0.02);
    vec2 grad = vec2(dFdx(d), dFdy(d));
    vec3 tierCol = wht16_galleryShade(d, grad, 0.055, 0.55 + 0.45 * (fi / float(STEPS)), proPalette(0.35));
    col = mix(col, tierCol, flatFill(d));
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WHT16_MORPH_RIBBONS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float bands = 5.0 + floor(uScale * 5.5);
  float yWarp = p.y + 0.22 * sin(p.x * 2.1 - t * 1.15) + 0.08 * cos(p.x * 4.2 + t * 0.72);
  float coord = yWarp * bands;
  float bid = floor(coord);
  float fy = fract(coord) - 0.5;
  // Cintas cromadas/satinadas iridiscentes con normal cilíndrica y brillo especular
  float mask = 1.0 - smoothstep(0.32, 0.48, abs(fy));
  float ny = clamp(fy / 0.42, -1.0, 1.0);
  float nz = sqrt(max(1.0 - ny * ny, 0.0001));
  vec3 n = normalize(vec3(0.18 * cos(p.x * 2.1 - t * 1.15), ny, nz));
  vec3 lDir = normalize(vec3(0.35, 0.58, 0.74));
  float diff = 0.26 + 0.74 * max(dot(n, lDir), 0.0);
  float spec = pow(max(dot(n, normalize(lDir + vec3(0.0, 0.0, 1.0))), 0.0001), 24.0) * 0.92;
  float fres = pow(max(1.0 - max(n.z, 0.0), 0.0001), 2.3);

  vec3 cBand = mix(vec3(0.76, 0.82, 0.92), proPalette(fract(bid * 0.14 + p.x * 0.12 + t * 0.06)), 0.52);
  vec3 cRim = proPalette(fract(bid * 0.14 + 0.48));
  vec3 cCrevice = mix(vec3(0.03, 0.06, 0.16), proPalette(0.66) * 0.28, 0.55);
  float wave = 0.82 + 0.18 * sin(bid * 0.7 + t * 1.2 + p.x * 1.5);
  vec3 ribbonCol = (cBand * diff + cRim * fres * 0.62 + vec3(0.98) * spec) * wave * (0.90 + 0.22 * uBeatPulse);
  vec3 col = mix(cCrevice, ribbonCol, mask);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WHT16_BLOCK_SPREADER = `${COMMON_GLSL_HEADER}
${WHT16_GALLERY_HELPER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float spread = 0.65 + 0.35 * sin(t * 0.9);
  float g = 2.6 + floor(uScale * 3.5);
  vec2 q = p * g;
  vec2 id = floor(q);
  vec2 f = fract(q) - 0.5;
  vec2 centerPull = -normalize(id + vec2(0.001)) * 0.12 * spread;
  float d = sdRoundedBox(f - centerPull, vec2(0.36), 0.03);
  vec2 grad = vec2(dFdx(d), dFdy(d));

  vec3 col = wht16_galleryShade(d, grad, 0.085, 0.65 + 0.35 * spread, proPalette(0.28));
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WHT16_BW_ATTRACTION = `${COMMON_GLSL_HEADER}
${WHT16_GALLERY_HELPER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec2 attr = vec2(cos(t * 0.85), sin(t * 1.1)) * 0.55;
  float g = 3.5 + floor(uScale * 4.5);
  vec2 q = p * g;
  vec2 id = floor(q);
  vec2 f = fract(q) - 0.5;
  vec2 cellW = (id + 0.5) / g;
  float distAttr = length(cellW - attr);
  float rCirc = mix(0.20, 0.44, exp(-distAttr * 1.45));
  float d = length(f) - rCirc;
  vec2 grad = normalize(f + vec2(0.0001));

  vec3 col = wht16_galleryShade(d, grad, 0.11, (1.0 - smoothstep(0.1, 1.4, distAttr)), proPalette(0.45));
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WHT16_CITY_SPHERE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.38;
  float r = length(p);
  float a = atan(p.y, p.x);
  float R = 0.40 + 0.08 * uScale;
  vec3 col = vec3(0.06, 0.07, 0.09);

  // Miniature white skyline spires projecting radially from globe
  float towers = 28.0 + floor(uComplexity * 16.0);
  float tid = floor((a + PI) / TAU * towers);
  float fa = abs(fract((a + PI) / TAU * towers) - 0.5);
  float towerH = 0.06 + 0.24 * hash11(tid + 3.0) * (0.65 + 0.35 * sin(t * 1.3 + tid));
  float inTower = step(fa, 0.36) * step(R * 0.92, r) * step(r, R + towerH);
  float towerShade = 0.58 + 0.42 * smoothstep(-0.36, 0.36, fract((a + PI) / TAU * towers) - 0.5);
  col = mix(col, vec3(0.90, 0.92, 0.96) * towerShade, inTower);

  if (r <= R) {
    float z = sqrt(max(R * R - r * r, 0.0001));
    vec3 n = normalize(vec3(p, z));
    float diff = 0.36 + 0.64 * max(dot(n, normalize(vec3(-0.5, 0.7, 0.8))), 0.0);
    col = vec3(0.84, 0.87, 0.92) * diff + proPalette(0.50) * pow(max(1.0 - n.z, 0.0001), 2.5) * 0.18;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WHT16_COMPLEX_GOLD = `${COMMON_GLSL_HEADER}
${WHT16_GALLERY_HELPER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  float g = 3.0 + floor(uScale * 3.5);
  vec2 q = p * g;
  vec2 id = floor(q);
  vec2 f = fract(q) - 0.5;
  float h = 0.5 + 0.5 * sin(id.x * 0.6 - t * 1.4 + id.y * 0.4);
  float d = sdRoundedBox(f, vec2(0.41), 0.03);
  float dInlay = abs(sdDiamond(f, 0.26));
  vec2 grad = vec2(dFdx(d), dFdy(d));

  vec3 cGold = mix(vec3(0.92, 0.74, 0.28), proPalette(0.14), 0.30);
  vec3 col = wht16_galleryShade(d, grad, 0.09, h, cGold);
  col = mix(col, cGold * 1.05, flatStroke(dInlay, 0.025) * flatFill(d));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WHT16_DOUBLE_PRIMITIVE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 ro = vec3(0.0, 0.0, -3.1);
  vec3 rd = normalize(vec3(p, 1.65));
  float dist = 0.0;
  bool hit = false;
  vec3 hitQ = vec3(0.0);

  for (int i = 0; i < 48; i++) {
    vec3 q1 = rot3Y(rot3X(ro + rd * dist, t * 0.45), t * 0.65);
    float dBox = sdRoundBox3D(q1, vec3(0.42), 0.04);
    vec3 q2 = rot3X(rot3Y(ro + rd * dist, -t * 0.55), 0.75);
    float dTorus = length(vec2(length(q2.xz) - 0.76, q2.y)) - 0.11;
    float d = min(dBox, dTorus);
    if (d < 0.004) { hit = true; hitQ = q1; break; }
    dist += d * 0.78;
    if (dist > 6.5) break;
  }

  vec3 col = vec3(0.09, 0.10, 0.12);
  if (hit) {
    vec3 n = normalize(hitQ);
    col = studioShade3D(n, rd, vec3(0.84, 0.87, 0.92), proPalette(0.45) * 0.45, 0.95);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WHT16_FAUX_TUNNEL = `${COMMON_GLSL_HEADER}
${WHT16_GALLERY_HELPER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 col = vec3(0.10, 0.11, 0.13);
  const int FRAMES = 9;

  for (int i = 0; i < FRAMES; i++) {
    float fi = float(i);
    float z = fract(fi / float(FRAMES) + t * 0.22);
    float rad = 0.08 * exp(z * 2.85) * (0.85 + 0.25 * uScale);
    vec2 qp = p * rot2D(sin(t * 0.35 + z * 1.5) * 0.15);
    float dOuter = sdRoundedBox(qp, vec2(rad), rad * 0.06);
    float dInner = sdRoundedBox(qp, vec2(rad * 0.72), rad * 0.05);
    float dRing = max(dOuter, -dInner);
    vec2 grad = vec2(dFdx(dRing), dFdy(dRing));
    float env = smoothstep(0.03, 0.20, z) * (1.0 - smoothstep(0.85, 1.0, z));
    vec3 wallCol = wht16_galleryShade(dRing, grad, max(rad * 0.10, 0.015), z, proPalette(0.48));
    col = mix(col, wallCol, flatFill(dRing) * env);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK SYN16 (648..663): SYNTHESIZE, CONDUCTOS & CIUDADES CYBER 3D
// ============================================================================

const SHADER_SYN16_SCHMETTERLING = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec2 sp = vec2(abs(p.x), p.y);
  float w = mix(0.004, 0.014, uThickness);
  vec3 col = vec3(0.0);

  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float flap = 0.22 * sin(t * 1.45 - fi * 0.45);
    vec2 qp = (sp - vec2(0.28 + fi * 0.09, 0.12 * sin(fi * 0.8) + flap * 0.35)) * rot2D(0.45 - fi * 0.14);
    float dWing = sdRoundedBox(qp, vec2(0.26 - fi * 0.02, 0.12), 0.03);
    vec3 wc = proPalette(fract(fi * 0.15 + 0.1));
    col = mix(col, vec3(0.04, 0.05, 0.08), flatFill(dWing) * 0.7);
    col += renderNeonTube(abs(dWing), w, wc) * 0.85;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SYN16_SEA_SICK_WAVE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec2 gp = p * rot2D(0.18 * sin(t * 0.55));
  float denom = max(abs(gp.y) + 0.14, 0.08);
  vec2 persp = vec2(gp.x / denom, 1.15 / denom + t * 1.4);
  vec2 cid = floor(persp * (2.5 + uScale * 2.0));
  vec2 f = fract(persp * (2.5 + uScale * 2.0)) - 0.5;
  float wave = 0.5 + 0.5 * sin(cid.x * 0.45 + cid.y * 0.35 - t * 2.1);
  float dTile = sdRoundedBox(f, vec2(0.41), 0.04);
  float fog = smoothstep(0.08, 0.45, abs(gp.y));
  vec3 tc = proPalette(fract(wave * 0.5 + cid.y * 0.04));
  vec3 col = tc * (0.20 + 0.55 * wave) * flatFill(dTile) * fog;
  col += renderNeonTube(abs(dTile), 0.022, tc) * fog * 0.82;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SYN16_SOUND_CRYSTAL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 ro = vec3(0.0, 0.0, -3.0);
  vec3 rd = normalize(vec3(p, 1.65));
  float dist = 0.0;
  bool hit = false;
  vec3 hitQ = vec3(0.0);
  float pulseR = 0.62 + 0.14 * uScale + 0.08 * uAudioFFT.x;

  for (int i = 0; i < 42; i++) {
    vec3 q = rot3Y(rot3X(ro + rd * dist, t * 0.5), t * 0.72);
    float dOct = sdCrystalOcta3D(q, pulseR);
    float spike = 0.05 * sin(q.x * 9.0 + t * 2.0) * sin(q.y * 9.0);
    float d = dOct + spike;
    if (d < 0.005) { hit = true; hitQ = q; break; }
    dist += d * 0.72;
    if (dist > 6.5) break;
  }

  vec3 col = proPalette(0.54) * exp(-length(p) * 3.2) * (0.40 + 0.30 * uBeatPulse);
  if (hit) {
    vec3 n = normalize(hitQ);
    vec3 fc = proPalette(0.25 + 0.35 * abs(hitQ.y));
    col = studioShade3D(n, rd, fc * 0.32, proPalette(0.75), 0.96);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SYN16_SPACE_DRUM = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.45;
  float r = length(p);
  float a = atan(p.y, p.x);
  float twistA = a + t * 0.35 + sin(r * 4.0) * 0.18;
  float dZ = 0.85 / max(r, 0.08) + t * 1.5;
  vec2 cylUv = vec2(twistA / TAU * (10.0 + floor(uComplexity * 6.0)), dZ);
  vec2 cid = floor(cylUv);
  vec2 f = fract(cylUv) - 0.5;

  float panelGlow = step(0.45, hash21(cid)) * (0.4 + 0.6 * sin(cid.y * 0.8 - t * 2.4));
  float dPanel = sdRoundedBox(f, vec2(0.40), 0.04);
  float depth = smoothstep(0.08, 0.48, r);
  vec3 cPan = proPalette(fract(cid.x * 0.12 + 0.25));
  vec3 col = cPan * (0.12 + 0.55 * panelGlow) * flatFill(dPanel) * depth;
  col += renderNeonTube(abs(dPanel), 0.025, cPan) * depth * 0.78;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SYN16_SPACEMANG_PORTAL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 col = vec3(0.0);
  float w = mix(0.005, 0.015, uThickness);

  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float rad = 0.24 + fi * 0.11;
    // Chamfered cyber helmet / cockpit visor polygon
    vec2 ap = vec2(abs(p.x), p.y);
    float dVisor = max(abs(ap.y) - rad * 0.72, max(ap.x - rad * 0.92, (ap.x + ap.y * 0.7) - rad * 1.25));
    vec3 vc = proPalette(fract(fi * 0.15 + t * 0.08));
    col += renderNeonTube(abs(dVisor), w, vc) * (0.85 - fi * 0.08);
  }
  col += proPalette(0.65) * exp(-length(p) * 5.0) * (0.55 + 0.35 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SYN16_TWISTED_DISK = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec2 dp = p * rot2D(0.35 * sin(t * 0.5));
  dp.y *= 1.65;
  float r = length(dp);
  float a = atan(dp.y, dp.x) + r * 3.5 * sin(t * 0.4) - t * 0.9;
  float grooves = 0.5 + 0.5 * sin(r * (26.0 + uComplexity * 18.0));
  float spec = pow(max(abs(cos(a * 2.0)), 0.0001), 4.0);
  float diskMask = (1.0 - smoothstep(0.72, 0.75, r)) * smoothstep(0.12, 0.15, r);
  vec3 cDisk = proPalette(0.18 + grooves * 0.35);
  vec3 col = cDisk * (0.28 + 0.52 * grooves + 0.65 * spec) * diskMask;
  col += proPalette(0.65) * flatStroke(r - 0.73, 0.015);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SYN16_ABSTRACT_CENTER = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec3 col = proPalette(0.18) * exp(-r * 5.5) * (0.85 + 0.4 * uBeatPulse);

  const int PANELS = 12;
  for (int i = 0; i < PANELS; i++) {
    float fi = float(i);
    float ang = fi * TAU / float(PANELS) + t * 0.38;
    float orbit = 0.34 + 0.24 * sin(t * 0.8 + fi * 1.1);
    vec2 center = vec2(cos(ang), sin(ang)) * orbit;
    vec2 qp = (p - center) * rot2D(-ang);
    float dBox = sdRoundedBox(qp, vec2(0.08, 0.045), 0.01);
    vec3 pc = proPalette(fract(fi / float(PANELS)));
    col = mix(col, studioShade3D(vec3(qp * 4.0, 1.0), vec3(0.0, 0.0, -1.0), pc * 0.45, pc, 0.95), flatFill(dBox));
    col += renderNeonTube(abs(dBox), 0.005, pc) * 0.75;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SYN16_CIRCUIT_FLY = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float horizon = 0.06;
  float py = p.y - horizon;
  vec3 col = proPalette(0.55) * exp(-abs(py) * 9.0) * 0.45;

  if (abs(py) > 0.025) {
    float z = 0.75 / abs(py);
    vec2 uvPlane = vec2(p.x * z, z + t * 2.2);
    float sc = 2.0 + floor(uScale * 2.5);
    vec2 gid = floor(uvPlane * sc);
    vec2 f = fract(uvPlane * sc) - 0.5;
    float traceMask = min(abs(f.x), abs(f.y));
    float node = length(f);
    float pulse = step(0.65, hash21(gid)) * (0.5 + 0.5 * sin(t * 2.8 + gid.y));
    float fog = exp(-abs(z) * 0.14) * smoothstep(0.025, 0.14, abs(py));
    vec3 cc = proPalette(fract(hash21(gid) * 0.45 + 0.15));
    col += (cc * exp(-traceMask * 18.0) * 0.72 + vec3(0.95) * exp(-node * 10.0) * pulse) * fog;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SYN16_CIRCUIT_HOVER = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float sc = 3.2 + floor(uScale * 3.5);
  vec2 q = p * sc + vec2(t * 0.65, t * 0.35);
  vec2 id = floor(q);
  vec2 f = fract(q) - 0.5;
  float rnd = hash21(id);
  float path = (rnd < 0.5) ? abs(f.x + f.y) * 0.7071 : min(abs(f.x), abs(f.y));
  float via = length(f);
  float w = mix(0.015, 0.045, uThickness);
  float dataPulse = exp(-pow(max(abs(fract(id.x * 0.18 + t * 0.55) - 0.5), 0.0001), 0.8) * 14.0);
  vec3 cTrace = proPalette(0.18 + rnd * 0.35);
  vec3 col = renderNeonTube(path, w, cTrace) * (0.55 + 0.65 * dataPulse);
  col += proPalette(0.75) * exp(-via * 12.0) * 0.85;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SYN16_CONDUIT_TUNNEL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float r = length(p);
  float a = atan(p.y, p.x);
  float pipes = 8.0 + floor(uComplexity * 6.0);
  float pipePhase = abs(fract(a / TAU * pipes) - 0.5) * 2.0;
  float zFlow = log(max(r, 0.06)) * 3.5 + t * 1.8;
  float pulse = 0.5 + 0.5 * sin(zFlow * 2.2 - floor(a / TAU * pipes) * 0.8);
  float dPipe = pipePhase - 0.42;
  float tubeRim = sqrt(max(1.0 - pipePhase * pipePhase, 0.0001));
  float depth = smoothstep(0.06, 0.42, r);
  vec3 cc = proPalette(fract(floor(a / TAU * pipes) / pipes));
  vec3 col = cc * (0.20 + 0.65 * pulse * tubeRim) * flatFill(dPipe) * depth;
  col += renderNeonTube(abs(dPipe), 0.035, cc) * pulse * depth * 0.85;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SYN16_CUBE_FLY = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  vec3 col = vec3(0.0);
  const int CUBES = 18;

  for (int i = 0; i < CUBES; i++) {
    float fi = float(i);
    float z = fract(fi / float(CUBES) + t * 0.25);
    float sc = 0.04 + z * 0.22;
    float ang = hash11(fi * 3.7) * TAU;
    float rad = 0.22 + 0.65 * hash11(fi * 7.1);
    vec2 pos = vec2(cos(ang), sin(ang)) * rad * (0.25 + z * 1.15);
    vec2 qp = (p - pos) * rot2D(t * 0.8 + fi);
    float dBox = sdRoundedBox(qp, vec2(sc), sc * 0.12);
    float env = smoothstep(0.05, 0.25, z) * (1.0 - smoothstep(0.85, 1.0, z));
    vec3 cc = proPalette(fract(fi * 0.11 + z * 0.3));
    col = mix(col, studioShade3D(vec3(qp / max(sc, 0.02), 1.0), vec3(0.0, 0.0, -1.0), cc * 0.42, cc, 0.95), flatFill(dBox) * env);
    col += renderNeonTube(abs(dBox), 0.004, cc) * env * 0.72;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SYN16_CUBE_WALL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float g = 4.0 + floor(uScale * 5.0);
  vec2 q = p * g;
  vec2 id = floor(q);
  vec2 f = fract(q) - 0.5;
  float activeServer = step(0.42, hash21(id + floor(t * 0.6)));
  float dataBlink = 0.45 + 0.55 * sin(t * 2.8 + hash21(id) * TAU);
  float dBox = sdRoundedBox(f, vec2(0.41), 0.04);
  float dSlot = sdRoundedBox(f - vec2(0.0, 0.12), vec2(0.26, 0.05), 0.015);
  vec2 grad = vec2(dFdx(dBox), dFdy(dBox));
  vec3 sc = proPalette(fract(hash21(id) * 0.65));
  vec3 col = shadeBevelShape(dBox, grad, 0.09, vec3(0.045, 0.05, 0.07), sc * 0.75, 0.82);
  col += sc * flatFill(dSlot) * activeServer * dataBlink * 1.15;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SYN16_KHUFU_HORIZON = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float horizon = -0.05;
  vec3 cGrid = proPalette(0.56);
  vec3 cPyr = proPalette(0.12);
  vec3 col = cGrid * exp(-abs(p.y - horizon) * 10.0) * 0.55;

  // Perspective cyber terrain grid below horizon
  if (p.y < horizon - 0.01) {
    float z = 0.65 / abs(p.y - horizon);
    vec2 guv = vec2(p.x * z, z + t * 2.2) * 1.4;
    vec2 gf = abs(fract(guv) - 0.5);
    float gridLine = exp(-min(gf.x, gf.y) * 16.0);
    col += cGrid * gridLine * exp(-z * 0.14) * 0.85;
  }

  // Towering futuristic pyramid silhouettes centered on horizon
  float dPyr = sdEquilateralTriangle(p - vec2(0.0, 0.22), 0.52 + 0.10 * uScale);
  float mask = flatFill(dPyr);
  col = mix(col, vec3(0.02, 0.025, 0.045), mask * 0.92);
  float contourLines = exp(-abs(fract(p.y * 12.0 - t * 0.4) - 0.5) * 18.0) * mask;
  col += renderNeonTube(abs(dPyr), mix(0.005, 0.014, uThickness), cPyr) + cPyr * contourLines * 0.55;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SYN16_BLU_GENETICS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float w = mix(0.005, 0.014, uThickness);
  vec3 cA = mix(vec3(0.18, 0.68, 1.0), proPalette(0.52), 0.35);
  vec3 cB = mix(vec3(0.32, 0.94, 0.98), proPalette(0.75), 0.35);

  float freq = 3.2 + 1.5 * uScale;
  float y1 = sin(p.x * freq + t * 1.4) * 0.36;
  float y2 = sin(p.x * freq + t * 1.4 + PI) * 0.36;
  vec3 col = renderNeonTube(abs(p.y - y1), w, cA) + renderNeonTube(abs(p.y - y2), w, cB);

  // Rung base pairs + glowing nodes
  float rungX = fract(p.x * freq / PI * 2.0) - 0.5;
  float rIdx = floor(p.x * freq / PI * 2.0);
  float rCenter = (rIdx + 0.5) * PI / (freq * 2.0);
  float sy1 = sin(rCenter * freq + t * 1.4) * 0.36;
  float sy2 = sin(rCenter * freq + t * 1.4 + PI) * 0.36;
  float inY = step(min(sy1, sy2), p.y) * step(p.y, max(sy1, sy2));
  col += mix(cA, cB, 0.5) * exp(-abs(rungX) * 26.0) * inY * 0.72;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SYN16_GLOBAL_CITY_SKY = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 col = proPalette(0.55) * exp(-abs(p.y + 0.25) * 4.5) * 0.38;

  for (int layer = 0; layer < 3; layer++) {
    float fl = float(layer);
    float cols = 9.0 + fl * 6.0;
    float xCoord = p.x * cols + t * (0.4 + fl * 0.28);
    float bid = floor(xCoord);
    float fx = abs(fract(xCoord) - 0.5);
    float topY = -0.35 + (0.28 + 0.58 * hash11(bid + fl * 23.0)) * (1.0 - fl * 0.16);
    float inside = step(fx, 0.42) * step(p.y, topY) * step(-0.95, p.y);
    float winX = abs(fract(fx * 5.0) - 0.5);
    float winY = abs(fract(p.y * 14.0) - 0.5);
    float winGlow = step(winX, 0.24) * step(winY, 0.24) * step(0.45, hash21(vec2(bid, floor(p.y * 14.0))));
    vec3 bc = proPalette(0.52 + fl * 0.14);
    col = mix(col, vec3(0.02, 0.03, 0.06) + bc * winGlow * (0.75 - fl * 0.18), inside);
    col += bc * flatStroke(max(fx - 0.42, p.y - topY), 0.015) * 0.45;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SYN16_GLOBAL_NETWORK_GRID = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float R = 0.48 + 0.10 * uScale;
  float r = length(p);
  vec3 cNet = proPalette(0.52);
  vec3 cArc = proPalette(0.14);
  vec3 col = cNet * exp(-abs(r - R) * 14.0) * 0.45;

  if (r <= R) {
    float z = sqrt(max(R * R - r * r, 0.0001));
    vec3 n = normalize(vec3(p, z));
    float lon = atan(n.x, n.z) + t * 0.45;
    float lat = asin(clamp(n.y, -0.999, 0.999));
    float gfX = abs(fract(lon / TAU * 12.0) - 0.5);
    float gfY = abs(fract(lat / PI * 8.0) - 0.5);
    float dGrid = min(gfX, gfY);
    col = studioShade3D(n, vec3(0.0, 0.0, -1.0), vec3(0.02, 0.04, 0.10), cNet, 0.95);
    col += renderNeonTube(dGrid, 0.028, cNet) * 0.85;
    float hub = exp(-length(vec2(gfX, gfY)) * 14.0);
    col += cArc * hub * 0.95;
  }

  // Orbiting transcontinental network arc
  vec2 op = p * rot2D(t * 0.45 + 0.55);
  op.y *= 2.4;
  col += renderNeonTube(abs(length(op) - R * 1.25), mix(0.004, 0.012, uThickness), cArc) * 0.82;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

export const EXTRA_SHADERS_WHT_SYN = [
  SHADER_WHT16_DISPLACE_MAP,
  SHADER_WHT16_PULSE_CONCENTRIC,
  SHADER_WHT16_PULSE_DIAGONAL,
  SHADER_WHT16_PULSE_HEX,
  SHADER_WHT16_PULSE_TRIANGLES,
  SHADER_WHT16_PULSE_LOUVERS,
  SHADER_WHT16_MORPH_FACADE,
  SHADER_WHT16_MORPH_ARCHES,
  SHADER_WHT16_MORPH_STEPPED,
  SHADER_WHT16_MORPH_RIBBONS,
  SHADER_WHT16_BLOCK_SPREADER,
  SHADER_WHT16_BW_ATTRACTION,
  SHADER_WHT16_CITY_SPHERE,
  SHADER_WHT16_COMPLEX_GOLD,
  SHADER_WHT16_DOUBLE_PRIMITIVE,
  SHADER_WHT16_FAUX_TUNNEL,
  SHADER_SYN16_SCHMETTERLING,
  SHADER_SYN16_SEA_SICK_WAVE,
  SHADER_SYN16_SOUND_CRYSTAL,
  SHADER_SYN16_SPACE_DRUM,
  SHADER_SYN16_SPACEMANG_PORTAL,
  SHADER_SYN16_TWISTED_DISK,
  SHADER_SYN16_ABSTRACT_CENTER,
  SHADER_SYN16_CIRCUIT_FLY,
  SHADER_SYN16_CIRCUIT_HOVER,
  SHADER_SYN16_CONDUIT_TUNNEL,
  SHADER_SYN16_CUBE_FLY,
  SHADER_SYN16_CUBE_WALL,
  SHADER_SYN16_KHUFU_HORIZON,
  SHADER_SYN16_BLU_GENETICS,
  SHADER_SYN16_GLOBAL_CITY_SKY,
  SHADER_SYN16_GLOBAL_NETWORK_GRID
];
