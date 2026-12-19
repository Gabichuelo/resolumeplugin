/**
 * AETHER-VJ: Extra Shaders Pack 6 — Mega-Banks TLK16 & HYP16 (Indices 280..311)
 *   - BANK TLK16 (280..295) [TLK16]: Club Toolkit, Láseres, Radares & Arquitectura LED (16)
 *   - BANK HYP16 (296..311) [HYP16]: Op-Art, Pétalos Cromo, Fractales & Energía Disco (16)
 */

import { COMMON_GLSL_HEADER } from './common.glsl.js';

// ============================================================================
// BANK TLK16 (280..295): CLUB TOOLKIT, LÁSERES, RADARES & ARQUITECTURA LED
// ============================================================================

const SHADER_TLK16_CROSS_LASER_BARS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 col = vec3(0.0);

  vec2 q1 = p * rot2D(0.785398 + sin(t * 0.2) * 0.15);
  vec2 q2 = p * rot2D(-0.785398 - cos(t * 0.2) * 0.15);
  float freq = mix(2.5, 6.0, uScale);
  float w = mix(0.04, 0.14, uThickness);

  float d1 = abs(fract(q1.x * freq + t * 0.45) - 0.5) - w;
  float d2 = abs(fract(q2.x * freq - t * 0.35) - 0.5) - w;
  float b1 = flatFill(d1) + exp(-max(d1, 0.0) * 18.0) * 0.45;
  float b2 = flatFill(d2) + exp(-max(d2, 0.0) * 18.0) * 0.45;

  vec3 c1 = proPalette(0.18 + 0.05 * sin(t));
  vec3 c2 = proPalette(0.68);
  col = c1 * b1 * 0.72 + c2 * b2 * 0.72 + vec3(0.95) * min(b1, b2) * 0.35;
  col *= (0.88 + 0.25 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TLK16_NEON_DIAMOND_CHEVRONS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 col = vec3(0.0);

  vec2 sp = vec2(abs(p.x), abs(p.y));
  float sc = mix(0.75, 1.25, uScale);
  float w = mix(0.008, 0.025, uThickness);

  // Symmetric double diamond + side chevron arms
  float dDia1 = abs(sdDiamond(p, 0.42 * sc));
  float dDia2 = abs(sdDiamond(sp - vec2(0.72 * sc, 0.0), 0.36 * sc));
  float dChev = abs(sdDiamond(sp - vec2(0.0, 0.72 * sc), 0.32 * sc));

  col += renderNeonTube(dDia1, w, mix(proPalette(0.62), vec3(1.0), 0.35));
  col += renderNeonTube(dDia2, w * 0.85, proPalette(0.22));
  if (uComplexity > 0.30) {
    col += renderNeonTube(dChev, w * 0.7, proPalette(0.78)) * 0.8;
  }
  col *= (0.85 + 0.3 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TLK16_CURVED_STADIUM_HORIZON = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  vec3 col = vec3(0.0);

  // Curved silver-neon panoramic beams sweeping left-to-right
  float bend = p.y - 0.14 * (p.x * p.x) * mix(0.7, 1.4, uScale);
  const int STREAMS = 8;
  int activeN = 4 + int(uComplexity * 4.0);
  for (int i = 0; i < STREAMS; i++) {
    if (i >= activeN) break;
    float fi = float(i);
    float yOff = (fi - float(activeN - 1) * 0.5) * 0.14 + sin(t * 0.9 + fi * 0.7) * 0.08;
    float d = abs(bend - yOff);
    float w = mix(0.003, 0.015, uThickness);
    float beam = flatStroke(d, w) + exp(-d * 32.0) * 0.55;
    vec3 c = mix(vec3(0.88, 0.94, 1.0), proPalette(fract(0.18 + fi * 0.12)), 0.48);
    col += c * beam * (0.65 + 0.35 * sin(p.x * 2.0 - t * 2.5 + fi));
  }

  col *= (0.85 + 0.25 * uBeatPulse);
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TLK16_TOPO_MERCURY_RIBBONS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  float sc = mix(1.5, 3.3, uScale);
  vec2 driftA = vec2(t * 0.35, -t * 0.25);
  vec2 driftB = vec2(t * 0.40, t * 0.30);

  // Relieve topográfico 3D con sombreado direccional y especular mercurio
  float fC = snoise2D(p * sc + driftA) + 0.45 * snoise2D(p * 3.1 - driftB);
  float eps = 0.018;
  float fX = snoise2D((p + vec2(eps, 0.0)) * sc + driftA) + 0.45 * snoise2D((p + vec2(eps, 0.0)) * 3.1 - driftB);
  float fY = snoise2D((p + vec2(0.0, eps)) * sc + driftA) + 0.45 * snoise2D((p + vec2(0.0, eps)) * 3.1 - driftB);
  vec3 n = normalize(vec3((fC - fX) * 16.0, (fC - fY) * 16.0, 1.0));
  vec3 lDir = normalize(vec3(0.42, 0.62, 0.66));
  float diff = 0.25 + 0.75 * max(dot(n, lDir), 0.0);
  float spec = pow(max(dot(n, normalize(lDir + vec3(0.0, 0.0, 1.0))), 0.0001), 18.0) * 0.72;

  float elev = smoothstep(-1.1, 1.1, fC);
  vec3 terrain = mix(proPalette(0.68), proPalette(0.18), elev) * (0.14 + 0.38 * diff) + vec3(0.92, 0.96, 1.0) * spec * 0.45;

  float bands = mix(6.0, 15.0, uComplexity);
  float dLine = abs(fract(fC * bands) - 0.5);
  float w = mix(0.035, 0.125, uThickness);
  float contour = 1.0 - smoothstep(w * 0.20, w, dLine);
  float glow = exp(-dLine * 16.0) * 0.48;

  vec3 cLine = mix(vec3(0.92, 0.96, 1.0), proPalette(fract(fC * 0.55 + 0.2)), 0.52);
  vec3 col = terrain + cLine * (contour + glow) * (0.85 + 0.28 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TLK16_WIRE_SQUARE_CLUSTER = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 col = vec3(0.0);

  const int FRAMES = 9;
  for (int i = 0; i < FRAMES; i++) {
    float fi = float(i);
    float z = fract(fi / float(FRAMES) + t * 0.18);
    vec2 center = vec2(cos(fi * 1.4 + t * 0.4), sin(fi * 1.1 - t * 0.35)) * 0.36 * (1.0 - z * 0.4);
    float sz = mix(0.12, 0.55, z) * mix(0.75, 1.25, uScale);
    vec2 qp = (p - center) * rot2D(t * 0.5 * (mod(fi, 2.0) < 0.5 ? 1.0 : -1.0) + fi);
    float dPoly = (mod(fi, 3.0) < 1.5) ? abs(sdSquare(qp, sz)) : abs(sdHexagon(qp, sz));
    float fade = smoothstep(0.05, 0.25, z) * smoothstep(1.0, 0.78, z);

    vec3 c = mix(vec3(0.92, 0.96, 1.0), proPalette(fract(fi * 0.14 + 0.5)), 0.45);
    col += renderNeonTube(dPoly, mix(0.003, 0.012, uThickness) * z + 0.0015, c) * fade * 0.65;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TLK16_HEX_REACTOR_CREST = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 col = vec3(0.0);

  float sc = mix(0.72, 1.22, uScale);
  float w = mix(0.006, 0.022, uThickness);
  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    float rad = (0.28 + fi * 0.16) * sc * (1.0 + 0.08 * uBeatPulse);
    vec2 qp = p * rot2D(t * 0.22 * (mod(fi, 2.0) < 0.5 ? 1.0 : -1.0));
    float dHex = abs(sdHexagon(qp, rad));
    col += renderNeonTube(dHex, w * (1.1 - fi * 0.15), proPalette(fract(0.55 + fi * 0.14))) * 0.8;
  }

  // Inner 6-spoke star emblem
  float a = atan(p.y, p.x);
  float spoke = abs(sin((a + t * 0.35) * 3.0));
  float starMask = smoothstep(0.18, 0.04, spoke) * smoothstep(0.24 * sc, 0.05 * sc, length(p));
  col += mix(proPalette(0.68), vec3(1.0), 0.5) * starMask * (0.85 + 0.35 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TLK16_CUBE_RING_GODRAYS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 col = vec3(0.0);

  float r = length(p);
  float a = atan(p.y, p.x);
  float rays = pow(max(0.5 + 0.5 * cos(a * 10.0 - t * 0.8), 0.0001), 4.0);
  col += proPalette(0.18) * rays * exp(-r * 1.4) * (0.45 + 0.35 * uBeatPulse);

  // Pentagonal / hexagonal ring of dark 3D cubes with neon rim slits
  float ringCount = 5.0 + floor(uComplexity * 3.0);
  float ringR = mix(0.36, 0.62, uScale);
  for (int i = 0; i < 8; i++) {
    float fi = float(i);
    if (fi >= ringCount) break;
    float ang = fi * (TAU / ringCount) + t * 0.38;
    vec2 cPos = vec2(cos(ang), sin(ang)) * ringR;
    vec2 qp = (p - cPos) * rot2D(ang + t * 0.6);
    float dBox = sdBox2D(qp, vec2(0.15 * mix(0.75, 1.25, uScale)));
    vec2 eps = vec2(0.004, 0.0);
    vec2 grad = vec2(
      sdBox2D(qp + eps.xy, vec2(0.15)) - sdBox2D(qp - eps.xy, vec2(0.15)),
      sdBox2D(qp + eps.yx, vec2(0.15)) - sdBox2D(qp - eps.yx, vec2(0.15))
    );
    vec3 blk = shadeBevelShape(dBox, grad, 0.05, vec3(0.10, 0.12, 0.16), proPalette(0.22), 0.9);
    vec3 slit = renderNeonTube(dBox, mix(0.003, 0.010, uThickness), proPalette(0.68));
    col = mix(col, blk, flatFill(dBox)) + slit * 0.75;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TLK16_CUBE_STAR_IRIS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 col = vec3(0.0);

  float count = 5.0 + floor(uComplexity * 3.0);
  float ringR = mix(0.38, 0.66, uScale);
  float w = mix(0.004, 0.015, uThickness);

  for (int i = 0; i < 8; i++) {
    float fi = float(i);
    if (fi >= count) break;
    float ang = fi * (TAU / count) + t * 0.25;
    vec2 cPos = vec2(cos(ang), sin(ang)) * ringR;
    vec2 qp = (p - cPos) * rot2D(ang + 0.45 + t * 0.3);
    float dCube = abs(sdSquare(qp, 0.22 * mix(0.8, 1.2, uScale)));
    float dDiag = abs(sdDiamond(qp, 0.22 * mix(0.8, 1.2, uScale)));
    col += renderNeonTube(min(dCube, dDiag * 0.99), w, proPalette(fract(0.32 + fi * 0.1))) * 0.65;
  }

  col *= (0.88 + 0.25 * uBeatPulse);
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TLK16_GEODESIC_ARCS_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec3 col = proPalette(0.66) * (0.04 + 0.16 * exp(-r * 2.2));

  // Outer rotating concentric neon arcs with seam-free fades
  const int ARCS = 6;
  for (int i = 0; i < ARCS; i++) {
    float fi = float(i);
    float rad = (0.42 + fi * 0.12) * mix(0.82, 1.18, uScale);
    float spin = t * (0.4 + fi * 0.12) * (mod(fi, 2.0) < 0.5 ? 1.0 : -1.0);
    float arcPhase = fract((a + spin) * 2.0 / TAU);
    float arcGate = smoothstep(0.06, 0.22, arcPhase) * (1.0 - smoothstep(0.78, 0.94, arcPhase));
    float dArc = abs(r - rad);
    vec3 ac = proPalette(fract(0.18 + fi * 0.14));
    col += (renderNeonTube(dArc, mix(0.005, 0.017, uThickness), ac) * 0.76 + ac * exp(-dArc * 18.0) * 0.16) * arcGate;
  }

  // Central 3D geodesic sphere wireframe with anti-aliased edge, Fresnel rim & outer halo
  float sphR = 0.36 * mix(0.82, 1.18, uScale);
  float sphMask = 1.0 - smoothstep(sphR - 0.018, sphR + 0.018, r);
  float rClamped = min(r, sphR * 0.999);
  float z = sqrt(max(sphR * sphR - rClamped * rClamped, 0.0001));
  vec3 n = normalize(vec3(p, z));
  vec3 nR = rot3Y(rot3X(n, 0.35 + 0.12 * sin(t * 0.4)), t * 0.75);
  float lon = abs(fract(atan(nR.z, nR.x) * 6.0 / TAU) - 0.5);
  float lat = abs(fract(asin(clamp(nR.y, -0.99, 0.99)) * 4.0 / PI) - 0.5);
  float wire = 1.0 - smoothstep(0.022, 0.082, min(lon, lat));
  float diff = 0.30 + 0.70 * max(dot(n, normalize(vec3(0.4, 0.5, 0.8))), 0.0);
  float fresnel = pow(max(1.0 - max(n.z, 0.0), 0.0001), 2.4);
  vec3 cSph = mix(proPalette(0.62), proPalette(0.18), fresnel * 0.45);
  vec3 sphCol = cSph * (0.14 * diff + 0.95 * wire * (0.45 + 0.55 * n.z)) + mix(cSph, vec3(0.96), 0.38) * fresnel * (0.75 + 0.35 * uBeatPulse);
  float outerHalo = exp(-max(r - sphR, 0.0) * 8.5) * 0.42;
  col = col + proPalette(0.58) * outerHalo * (1.0 - sphMask);
  col = mix(col, sphCol, sphMask);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TLK16_RADAR_RINGS_PULSE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec3 col = proPalette(0.64) * (0.04 + 0.24 * exp(-r * 3.8));

  // Núcleo central luminoso anti-aliased
  col += mix(proPalette(0.16), vec3(0.96), 0.30) * exp(-r * 10.5) * (0.55 + 0.45 * uBeatPulse);

  const int RINGS = 7;
  for (int i = 0; i < RINGS; i++) {
    float fi = float(i);
    float rad = (0.13 + fi * 0.125) * mix(0.82, 1.18, uScale);
    float spin = t * (0.45 + fi * 0.08) * (mod(fi, 2.0) < 0.5 ? 1.0 : -1.0);
    float segs = 4.0 + floor(uComplexity * 6.0);
    float segPhase = fract((a + spin) * segs / TAU);
    float segMask = smoothstep(0.06, 0.16, segPhase) * (1.0 - smoothstep(0.84, 0.94, segPhase));
    float thick = mix(0.014, 0.036, uThickness);
    float dRing = abs(r - rad) - thick;
    float edgeMask = 1.0 - smoothstep(-0.008, 0.010, dRing);
    // Perfil metálico biselado 3D a través de cada anillo
    float profile = clamp((r - rad) / max(thick, 0.001), -1.0, 1.0);
    float bevel = 0.52 + 0.48 * cos(profile * PI * 0.5);
    float specRim = exp(-abs(profile - 0.55) * 9.0) * 0.55;
    float glow = exp(-max(dRing, 0.0) * 20.0) * 0.36;
    float pulse = 0.58 + 0.42 * sin(t * 2.4 - fi * 0.7);
    vec3 rc = proPalette(fract(0.12 + fi * 0.12));
    col += (rc * (edgeMask * bevel * 0.92 + glow) + vec3(0.95) * edgeMask * specRim) * segMask * pulse * (0.88 + 0.28 * uBeatPulse);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TLK16_STAGE_HORIZON_ARCHES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.38;
  vec3 col = vec3(0.0);

  vec2 origin = vec2(0.0, -0.95);
  float r = length(p - origin);
  const int ARCHES = 6;
  for (int i = 0; i < ARCHES; i++) {
    float fi = float(i);
    float rad = (0.42 + fi * 0.24 + sin(t * 0.8 - fi * 0.6) * 0.06) * mix(0.78, 1.25, uScale);
    float dArch = abs(r - rad);
    float w = mix(0.008, 0.028, uThickness);
    vec3 cArch = proPalette(fract(0.15 + fi * 0.16));
    col += renderNeonTube(dArch, w, cArch) * (0.75 + 0.25 * uBeatPulse);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TLK16_DIAMOND_RADAR_ECHO = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 col = vec3(0.0);

  // Outer concentric pulsing circular arcs
  float r = length(p);
  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    float rad = (0.48 + fi * 0.14) * mix(0.8, 1.2, uScale);
    float dRing = abs(r - rad);
    float arc = smoothstep(0.18, 0.35, abs(p.y));
    col += renderNeonTube(dRing, mix(0.005, 0.015, uThickness), proPalette(0.28 + fi * 0.08)) * arc * 0.72;
  }

  // Central nested pulsing neon diamonds
  for (int j = 0; j < 3; j++) {
    float fj = float(j);
    float sc = (0.16 + fj * 0.14 + 0.04 * uBeatPulse) * mix(0.8, 1.2, uScale);
    float dDia = abs(sdDiamond(vec2(p.x * 1.35, p.y), sc));
    col += renderNeonTube(dDia, mix(0.006, 0.018, uThickness), proPalette(0.68 + fj * 0.1));
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TLK16_TURBINE_CYLINDER_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  vec3 col = vec3(0.0);

  // Central dark fluted turbine core
  vec2 qp = p * rot2D(0.45);
  float dCore = sdRoundedBox(qp, vec2(0.24, 0.65) * mix(0.8, 1.2, uScale), 0.08);
  float flutes = 0.5 + 0.5 * cos(qp.x * 38.0 - t * 2.5);
  col += proPalette(0.65) * flatFill(dCore) * (0.25 + 0.55 * flutes);

  // Tilted glowing orbital rings wrapping around cylinder
  const int RINGS = 5;
  for (int i = 0; i < RINGS; i++) {
    float fi = float(i);
    float yOff = (fi - 2.0) * 0.22;
    vec2 rp = (p - vec2(0.0, yOff)) * rot2D(-0.35 + sin(t * 0.4 + fi) * 0.12);
    float dEll = abs(length(vec2(rp.x * 0.58, rp.y * 2.4)) - 0.36 * mix(0.8, 1.2, uScale));
    col += renderNeonTube(dEll, mix(0.005, 0.016, uThickness), proPalette(fract(0.18 + fi * 0.15))) * (0.85 + 0.25 * uBeatPulse);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TLK16_BICUBIC_BEVEL_MOSAIC = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;

  vec2 sp = vec2(abs(p.x), abs(p.y));
  float gridN = mix(3.5, 7.5, uScale);
  vec2 gp = sp * gridN;
  vec2 cid = floor(gp);
  vec2 f = fract(gp) - 0.5;

  float zWave = 0.5 + 0.5 * sin(length(cid) * 0.9 - t * 2.2);
  float sz = mix(0.28, 0.42, uThickness) * (0.72 + 0.28 * zWave);
  float dBox = sdBox2D(f, vec2(sz));
  vec2 eps = vec2(0.01, 0.0);
  vec2 grad = vec2(
    sdBox2D(f + eps.xy, vec2(sz)) - sdBox2D(f - eps.xy, vec2(sz)),
    sdBox2D(f + eps.yx, vec2(sz)) - sdBox2D(f - eps.yx, vec2(sz))
  );

  vec3 baseCol = vec3(0.06, 0.07, 0.10);
  vec3 accCol = proPalette(fract(0.16 + zWave * 0.55));
  vec3 col = shadeBevelShape(dBox, grad, 0.10, baseCol, accCol, 0.85);
  col += renderNeonTube(abs(dBox), 0.016, accCol) * (0.45 + 0.45 * zWave + 0.25 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TLK16_CRACKED_LASER_TILES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;

  float gridN = mix(3.0, 6.5, uScale);
  vec2 gp = p * rot2D(0.42) * gridN;
  vec2 cid = floor(gp);
  vec2 f = fract(gp) - 0.5;
  float h = hash21(cid);

  float dTile = sdBox2D(f, vec2(0.45));
  vec3 tileDark = vec3(0.06, 0.06, 0.08) * flatFill(dTile);

  // Sharp glowing laser fracture line across each tile
  float a = h * TAU + t * 0.4;
  float dCrack = abs(dot(f, vec2(cos(a), sin(a))) + 0.12 * sin(f.x * 12.0 + h * 9.0));
  float crackPulse = 0.45 + 0.55 * sin(t * 2.5 + h * TAU);
  float w = mix(0.008, 0.028, uThickness);
  vec3 cCrack = proPalette(fract(0.12 + h * 0.4));

  vec3 col = tileDark + cCrack * (flatStroke(dCrack, w) + exp(-dCrack * 18.0) * 0.55) * crackPulse * (0.85 + 0.35 * uBeatPulse);
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TLK16_MINIMAL_STACK_DIAMOND = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  vec3 col = vec3(0.0);

  // Horizontal stack of clean neon square frames with striped diamonds inside
  float cols = 3.0;
  float cellW = mix(0.75, 0.52, uScale);
  float xWrap = mod(p.x + cellW * 1.5, cellW) - cellW * 0.5;
  float colId = floor((p.x + cellW * 1.5) / cellW);
  vec2 q = vec2(xWrap, p.y);

  float dBox = abs(sdSquare(q, cellW * 0.44));
  float dDia = sdDiamond(q, cellW * 0.30);
  float stripes = smoothstep(0.1, -0.1, sin(q.y * (26.0 + uComplexity * 24.0) - t * 2.2));
  float pulse = 0.65 + 0.35 * sin(t * 1.8 + colId * 1.1);

  col += renderNeonTube(dBox, mix(0.005, 0.015, uThickness), proPalette(0.68));
  col += proPalette(0.16) * flatFill(dDia) * stripes * pulse * (0.85 + 0.25 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK HYP16 (296..311): OP-ART, PÉTALES CROMO, FRACTALES & ENERGÍA DISCO
// ============================================================================

const SHADER_HYP16_CHROME_PETAL_VORTEX = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float r = length(p);
  float a = atan(p.y, p.x);

  float petals = 8.0 + floor(uComplexity * 6.0) * 2.0;
  float twist = a + log(max(r, 0.03)) * 0.45 - t * 0.35;
  float fold = abs(cos(twist * petals * 0.5));
  float dome = pow(max(fold, 0.0001), 1.8) * smoothstep(0.04, 0.38, r);
  float rim = pow(max(1.0 - fold, 0.0001), 4.0) * smoothstep(0.08, 0.65, r);

  vec3 cCore = proPalette(0.62) * 0.25;
  vec3 cPetal = mix(proPalette(0.68), vec3(0.95), 0.45);
  vec3 col = cCore * dome + cPetal * rim * (0.75 + 0.35 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HYP16_OPTICAL_NEON_EYE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 col = vec3(0.0);

  vec2 qp = p * rot2D(0.32 + sin(t * 0.25) * 0.14);
  float rEye = max(abs(qp.x) * 0.72 + abs(qp.y) * 1.15 + 0.18 * (qp.x * qp.x), 0.04);
  float rings = abs(fract(log(rEye) * mix(2.5, 5.5, uScale) - t * 0.85) - 0.5);
  float w = mix(0.04, 0.14, uThickness);

  float line = smoothstep(w, w * 0.15, rings);
  float glow = exp(-rings * 14.0) * 0.45;
  vec3 c1 = proPalette(fract(log(rEye) * 0.45 + 0.15));
  col = c1 * (line + glow) * (0.85 + 0.25 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HYP16_HYPNO_CHECKER_WARP = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;

  vec2 sp = vec2(abs(p.x), p.y);
  vec2 warp = sp + vec2(sin(sp.y * 3.5 + t), cos(sp.x * 3.2 - t * 0.8)) * (0.18 + uChaos * 0.18);
  float freq = mix(4.0, 10.0, uScale);
  float cx = sin(warp.x * PI * freq + t);
  float cy = sin(warp.y * PI * freq - t * 0.8);
  float check = smoothstep(-0.08, 0.08, cx * cy);

  vec3 cDark = proPalette(0.10) * 0.12;
  vec3 cBright = mix(vec3(0.90, 0.94, 0.98), proPalette(0.55), 0.25);
  vec3 col = mix(cDark, cBright, check) * smoothstep(1.35, 0.15, length(p * 0.72));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HYP16_ILLUSIVE_TWIST_SQ = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 col = vec3(0.0);

  const int LAYERS = 14;
  float twistStep = 0.18 + 0.14 * sin(t * 0.45);
  for (int i = 0; i < LAYERS; i++) {
    float fi = float(i);
    float z = fract(fi / float(LAYERS) + t * 0.14);
    float sz = 0.04 * exp(z * 3.15) * mix(0.85, 1.2, uScale);
    vec2 qp = p * rot2D((1.0 - z) * 3.2 * twistStep * 5.0 + t * 0.2);
    float dSq = sdSquare(qp, sz);
    float w = sz * mix(0.08, 0.22, uThickness);
    float ring = flatFill(abs(dSq) - w);
    float parity = mod(fi + floor(t * 0.14 * float(LAYERS)), 2.0);
    vec3 cLayer = (parity < 0.5) ? mix(vec3(0.95), proPalette(0.55), 0.25) : proPalette(0.15) * 0.12;
    col = mix(col, cLayer, ring * smoothstep(0.02, 0.16, z));
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HYP16_OPART_SQ_SPHERES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;

  float gridN = mix(1.5, 3.5, uScale);
  vec2 gp = p * gridN;
  vec2 f = fract(gp) - 0.5;
  float r = length(f);
  float bulge = r * (0.72 + 0.28 * smoothstep(0.5, 0.0, r));
  vec2 sphereP = f * (bulge / max(r, 0.001));

  float freq = 5.0 + floor(uComplexity * 6.0);
  float sq = max(abs(sphereP.x), abs(sphereP.y));
  float rings = smoothstep(-0.08, 0.08, sin(sq * PI * freq * 2.0 - t * 2.2));

  vec3 c1 = proPalette(0.12) * 0.14;
  vec3 c2 = mix(vec3(0.92, 0.96, 1.0), proPalette(0.62), 0.28);
  vec3 col = mix(c1, c2, rings);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HYP16_DASHED_BRUSH_TUNNEL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 col = vec3(0.0);

  const int FRAMES = 9;
  for (int i = 0; i < FRAMES; i++) {
    float fi = float(i);
    float z = fract(fi / float(FRAMES) + t * 0.20);
    float sz = 0.07 * exp(z * 2.85) * mix(0.8, 1.2, uScale);
    vec2 qp = p * rot2D(0.32 + sin(t * 0.3 + fi * 0.2) * 0.12);
    float dBox = abs(sdSquare(qp, sz));
    float perim = (abs(qp.x) > abs(qp.y)) ? qp.y : qp.x;
    float dashes = smoothstep(0.15, 0.35, fract(perim * (4.0 + uComplexity * 6.0) / max(sz, 0.05) - t * 0.8));
    float fade = smoothstep(0.04, 0.24, z) * smoothstep(1.0, 0.82, z);

    vec3 c = proPalette(fract(0.35 + fi * 0.11));
    col += renderNeonTube(dBox, mix(0.004, 0.014, uThickness) * z + 0.001, c) * dashes * fade;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HYP16_DIAMOND_TRI_CASCADE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 col = vec3(0.0);

  float cols = mix(5.0, 11.0, uScale);
  float rows = mix(4.0, 9.0, uComplexity);
  vec2 gp = vec2(p.x * cols, p.y * rows + t * (1.2 + mod(abs(floor(p.x * cols)), 2.0) * 0.6));
  vec2 cid = floor(gp);
  vec2 f = fract(gp) - 0.5;

  float parity = mod(abs(cid.x), 2.0);
  float dShape = (parity < 0.5) ? sdEquilateralTriangle(f, 0.34) : sdDiamond(f, 0.30);
  float pulse = 0.45 + 0.55 * sin(cid.y * 0.7 - t * 2.4 + cid.x * 0.5);

  vec3 cShape = proPalette(fract(parity * 0.45 + 0.14));
  col = cShape * flatFill(dShape) * pulse * (0.85 + 0.25 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HYP16_LASER_CUT_FRACTAL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  vec2 q = p * mix(1.0, 2.2, uScale);
  float dMin = 1e5;

  for (int i = 0; i < 4; i++) {
    q = abs(q) * rot2D(0.55 + t * 0.14) - vec2(0.45, 0.32);
    float dArc = abs(length(q) - 0.38);
    dMin = min(dMin, dArc);
  }

  float w = mix(0.004, 0.015, uThickness);
  vec3 c1 = proPalette(0.68);
  vec3 c2 = proPalette(0.18);
  vec3 col = renderNeonTube(dMin, w, mix(c1, c2, 0.5 + 0.5 * sin(length(p) * 3.0 - t)));
  col *= (0.85 + 0.3 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HYP16_SERRATED_SQUARES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 col = vec3(0.0);

  const int RINGS = 7;
  for (int i = 0; i < RINGS; i++) {
    float fi = float(i);
    float z = fract(fi / float(RINGS) + t * 0.18);
    float sz = 0.08 * exp(z * 2.75) * mix(0.8, 1.2, uScale);
    float dSq = abs(sdSquare(p, sz));
    float teeth = 0.5 + 0.5 * sin((p.x + p.y) * (32.0 + uComplexity * 24.0) - t * 2.5);
    float w = mix(0.006, 0.022, uThickness) * z;
    float fade = smoothstep(0.04, 0.22, z) * smoothstep(1.0, 0.85, z);
    vec3 c = proPalette(fract(0.15 + fi * 0.14));
    col += c * (flatStroke(dSq, w * (0.4 + 0.8 * teeth)) + exp(-dSq * 30.0) * 0.45) * fade;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HYP16_DIAG_LED_TILES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;

  vec2 qp = p * rot2D(0.45);
  float freq = mix(5.0, 12.0, uScale);
  vec2 gp = qp * freq;
  vec2 cid = floor(gp);
  vec2 f = fract(gp) - 0.5;

  float laneShift = t * (1.2 + 0.8 * mod(abs(cid.y), 3.0)) * (mod(abs(cid.y), 2.0) < 0.5 ? 1.0 : -1.0);
  vec2 gpAnim = vec2(qp.x * freq + laneShift, qp.y * freq);
  vec2 cidA = floor(gpAnim);
  vec2 fA = fract(gpAnim) - 0.5;

  float h = hash21(cidA);
  float litGate = step(0.42 - uComplexity * 0.22, h);
  float dTile = sdRoundedBox(fA, vec2(0.38, 0.36), 0.06);
  vec3 cTile = proPalette(fract(h * 0.7 + 0.15));
  vec3 col = cTile * flatFill(dTile) * litGate * (0.65 + 0.45 * sin(h * TAU + t * 2.0)) * (0.85 + 0.25 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HYP16_BOUNCING_GLOW_ORBS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 col = vec3(0.0);

  const int ORBS = 10;
  int activeN = 5 + int(uComplexity * 5.0);
  for (int i = 0; i < ORBS; i++) {
    if (i >= activeN) break;
    float fi = float(i);
    float h = hash11(fi * 4.13 + 0.7);
    vec2 pos = vec2(
      sin(t * (0.45 + h * 0.35) + fi * 1.7) * 0.95,
      cos(t * (0.52 + h * 0.28) + fi * 2.3) * 0.62
    );
    float rad = mix(0.10, 0.24, fract(h * 3.1)) * mix(0.75, 1.2, uScale);
    float d = length(p - pos);
    vec3 cOrb = proPalette(fract(fi / float(activeN) * 0.8 + 0.12));

    if (d < rad) {
      float z = sqrt(max(rad * rad - d * d, 0.0001));
      vec3 n = normalize(vec3(p - pos, z));
      float diff = 0.25 + 0.75 * max(dot(n, normalize(vec3(-0.5, 0.7, 0.8))), 0.0);
      float spec = pow(max(dot(n, normalize(vec3(-0.35, 0.55, 0.9))), 0.0001), 28.0);
      float rim = pow(max(1.0 - n.z, 0.0001), 2.2);
      col = mix(col, cOrb * diff + vec3(1.0) * spec * 0.85 + cOrb * rim * 0.65, 0.92);
    } else {
      col += cOrb * exp(-(d - rad) * 14.0) * 0.25;
    }
  }

  col *= (0.9 + 0.2 * uBeatPulse);
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HYP16_ORB_RING_PRISM = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 col = vec3(0.0);

  // Central rotating glowing triangular prism
  float sc = mix(0.28, 0.48, uScale);
  float dTri = sdEquilateralTriangle(p * rot2D(t * 0.45), sc);
  vec3 cPrism = proPalette(0.28);
  col += cPrism * flatFill(dTri) * 0.55 + renderNeonTube(dTri, mix(0.005, 0.015, uThickness), mix(cPrism, vec3(1.0), 0.35));

  // Orbiting glowing spheres around the prism
  float count = 8.0 + floor(uComplexity * 8.0);
  float ringR = sc * 1.85;
  for (int i = 0; i < 16; i++) {
    float fi = float(i);
    if (fi >= count) break;
    float a = fi * (TAU / count) + t * 0.55;
    vec2 pos = vec2(cos(a), sin(a)) * ringR;
    float dOrb = length(p - pos);
    float orbR = 0.075 * mix(0.75, 1.25, uThickness);
    vec3 cOrb = proPalette(fract(fi / count + 0.45));
    col += cOrb * (smoothstep(orbR, orbR * 0.25, dOrb) + exp(-dOrb * 16.0) * 0.55) * (0.85 + 0.25 * uBeatPulse);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HYP16_CRYSTAL_SPIRAL_CORE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float r = length(p);
  float a = atan(p.y, p.x);

  // Spiraling dotted neon vortex backdrop
  float spiral = 0.5 + 0.5 * cos(a * (6.0 + floor(uComplexity * 6.0)) + log(max(r, 0.04)) * 3.2 - t * 2.2);
  float dots = 0.5 + 0.5 * sin(r * 45.0 - t * 3.0);
  vec3 bg = proPalette(0.58) * pow(max(spiral, 0.0001), 2.5) * (0.4 + 0.6 * dots) * smoothstep(0.12, 0.55, r);

  // Central faceted crystal polygon
  float dGem = sdHexagon(p * rot2D(t * 0.35), mix(0.22, 0.38, uScale));
  vec2 eps = vec2(0.004, 0.0);
  vec2 grad = vec2(
    sdHexagon((p + eps.xy) * rot2D(t * 0.35), 0.3) - sdHexagon((p - eps.xy) * rot2D(t * 0.35), 0.3),
    sdHexagon((p + eps.yx) * rot2D(t * 0.35), 0.3) - sdHexagon((p - eps.yx) * rot2D(t * 0.35), 0.3)
  );
  vec3 gem = shadeBevelShape(dGem, grad, 0.14, proPalette(0.24), vec3(0.95), 1.0);
  vec3 col = mix(bg, gem, flatFill(dGem)) + renderNeonTube(dGem, mix(0.004, 0.012, uThickness), proPalette(0.28)) * 0.7;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HYP16_MINIMAL_SUNBURST = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;

  vec2 center = vec2(sin(t * 0.3) * 0.18, cos(t * 0.25) * 0.12);
  vec2 q = p - center;
  float r = length(q);
  float a = atan(q.y, q.x);

  float rays = 10.0 + floor(uComplexity * 14.0);
  float sector = abs(fract((a + t * 0.25) * rays / TAU) - 0.5);
  float w = mix(0.06, 0.24, uThickness);
  float rayMask = smoothstep(w, w * 0.35, sector) * smoothstep(0.05, 0.16, r);

  vec3 cRay = mix(vec3(0.92, 0.95, 1.0), proPalette(fract(a / TAU + 0.2)), 0.35);
  vec3 col = cRay * rayMask * (0.85 + 0.25 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HYP16_LIQUID_PLASMA_VORTEX = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  float r = length(p);
  float a = atan(p.y, p.x);

  vec2 swirl = vec2(cos(a + 2.2 / max(r + 0.2, 0.1) - t * 0.9), sin(a + 2.2 / max(r + 0.2, 0.1) - t * 0.9)) * r;
  float f = proFbm(swirl * mix(1.6, 3.6, uScale) + vec2(t * 0.3, -t * 0.25));
  float f2 = proFbm(swirl * 3.2 - vec2(t * 0.35, t * 0.2) + f * 1.4);

  vec3 c1 = proPalette(0.18 + f * 0.35);
  vec3 c2 = proPalette(0.68 + f2 * 0.25);
  vec3 col = mix(c1, c2, smoothstep(0.25, 0.78, f2)) * (0.45 + 0.85 * f) * (0.85 + 0.25 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HYP16_QUANTUM_STAR_MIRROR = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 col = vec3(0.0);

  // Central vertical glowing energy spine
  float spine = exp(-abs(p.x) * mix(22.0, 9.0, uThickness)) * (0.75 + 0.35 * uBeatPulse);
  col += mix(proPalette(0.68), vec3(1.0), 0.45) * spine;

  // Symmetric 3x3 neighbor starfield particles
  vec2 sp = vec2(abs(p.x), p.y);
  float density = mix(4.5, 9.5, uScale);
  vec2 gp = sp * density + vec2(t * 0.3, 0.0);
  vec2 ip = floor(gp);
  vec2 fp = fract(gp);

  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 nb = vec2(float(i), float(j));
      vec2 cid = ip + nb;
      float h = hash21(cid);
      if (h > (0.52 - uComplexity * 0.22)) {
        vec2 pos = nb + 0.15 + 0.70 * hash22(cid + 13.7) - fp;
        float d = length(pos);
        float star = exp(-d * 14.0) * (0.5 + 0.5 * sin(t * 2.6 + h * TAU));
        col += proPalette(fract(h * 1.7 + 0.15)) * star * 0.72;
      }
    }
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

export const EXTRA_SHADERS_TLK_HYP = [
  // BANK TLK16 (280..295)
  SHADER_TLK16_CROSS_LASER_BARS,
  SHADER_TLK16_NEON_DIAMOND_CHEVRONS,
  SHADER_TLK16_CURVED_STADIUM_HORIZON,
  SHADER_TLK16_TOPO_MERCURY_RIBBONS,
  SHADER_TLK16_WIRE_SQUARE_CLUSTER,
  SHADER_TLK16_HEX_REACTOR_CREST,
  SHADER_TLK16_CUBE_RING_GODRAYS,
  SHADER_TLK16_CUBE_STAR_IRIS,
  SHADER_TLK16_GEODESIC_ARCS_3D,
  SHADER_TLK16_RADAR_RINGS_PULSE,
  SHADER_TLK16_STAGE_HORIZON_ARCHES,
  SHADER_TLK16_DIAMOND_RADAR_ECHO,
  SHADER_TLK16_TURBINE_CYLINDER_3D,
  SHADER_TLK16_BICUBIC_BEVEL_MOSAIC,
  SHADER_TLK16_CRACKED_LASER_TILES,
  SHADER_TLK16_MINIMAL_STACK_DIAMOND,
  // BANK HYP16 (296..311)
  SHADER_HYP16_CHROME_PETAL_VORTEX,
  SHADER_HYP16_OPTICAL_NEON_EYE,
  SHADER_HYP16_HYPNO_CHECKER_WARP,
  SHADER_HYP16_ILLUSIVE_TWIST_SQ,
  SHADER_HYP16_OPART_SQ_SPHERES,
  SHADER_HYP16_DASHED_BRUSH_TUNNEL,
  SHADER_HYP16_DIAMOND_TRI_CASCADE,
  SHADER_HYP16_LASER_CUT_FRACTAL,
  SHADER_HYP16_SERRATED_SQUARES,
  SHADER_HYP16_DIAG_LED_TILES,
  SHADER_HYP16_BOUNCING_GLOW_ORBS,
  SHADER_HYP16_ORB_RING_PRISM,
  SHADER_HYP16_CRYSTAL_SPIRAL_CORE,
  SHADER_HYP16_MINIMAL_SUNBURST,
  SHADER_HYP16_LIQUID_PLASMA_VORTEX,
  SHADER_HYP16_QUANTUM_STAR_MIRROR
];
