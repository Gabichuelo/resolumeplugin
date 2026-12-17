/**
 * AETHER-VJ: Extra Shaders Pack 2 — Banks U..Y (Indices 160..199)
 *   - BANK U (160..167) [STR]: Partículas, Cometas & Lluvia de Sparks
 *   - BANK V (168..175) [WAV]: Ondas 3D, Líneas Entrelazadas & Fluidos
 *   - BANK W (176..183) [KLD]: Caleidoscopios & Mandalas 3D
 *   - BANK X (184..191) [ARC]: Arquitectura de Escenario & Paneles LED
 *   - BANK Y (192..199) [OPT2]: Ilusiones Ópticas, Moiré & Finale 200
 */

import { COMMON_GLSL_HEADER } from './common.glsl.js';

// ============================================================================
// BANK U (160..167) [STR]: PARTÍCULAS, COMETAS & LLUVIA DE SPARKS
// ============================================================================

const SHADER_STR_DIAGONAL_METEORS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 col = vec3(0.0);
  const int METEORS = 10;
  for (int i = 0; i < METEORS; i++) {
    float fi = float(i);
    float h = hash21(vec2(fi * 3.1, 9.7));
    float cyc = fract(t * (0.45 + h * 0.35) + fi / float(METEORS));
    vec2 start = vec2(-1.45 + h * 1.9, 1.15);
    vec2 dir = normalize(vec2(0.82, -0.78));
    vec2 head = start + dir * cyc * 2.95;
    vec2 tail = head - dir * mix(0.28, 0.62, uThickness);
    float dSeg = sdSegment(p, tail, head);
    float along = clamp(dot(p - tail, dir) / max(length(head - tail), 0.01), 0.0, 1.0);
    float w = mix(0.004, 0.018, uThickness) * along;
    float fade = smoothstep(0.0, 0.12, cyc) * smoothstep(1.0, 0.72, cyc);
    vec3 c = proPalette(fract(h + fi * 0.12));
    col += c * (exp(-dSeg / max(w * 1.8, 0.003)) * along + exp(-length(p - head) * 18.0) * 0.65) * fade;
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_STR_RADIAL_SPARK_BURST = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  vec3 col = vec3(0.0);
  float bass = 1.0 + 0.25 * (uAudioFFT.x + uBeatPulse);
  const int SPARKS = 14;
  for (int i = 0; i < SPARKS; i++) {
    float fi = float(i);
    float cyc = fract(t * 0.45 + fi / float(SPARKS));
    float a = hash21(vec2(fi, 4.2)) * TAU + sin(t * 0.2 + fi) * 0.2;
    vec2 dir = vec2(cos(a), sin(a));
    float rad = cyc * 1.35 * bass * mix(0.8, 1.25, uScale);
    vec2 head = dir * rad;
    vec2 tail = dir * max(0.0, rad - 0.18 * (0.4 + cyc));
    float dSeg = sdSegment(p, tail, head);
    float fade = smoothstep(0.02, 0.15, cyc) * smoothstep(1.0, 0.65, cyc);
    vec3 c = proPalette(fract(fi * 0.14 + cyc * 0.35));
    col += c * (exp(-dSeg * mix(55.0, 22.0, uThickness)) + exp(-length(p - head) * 16.0) * 0.5) * fade;
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_STR_RISING_EMBERS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.38;
  vec3 col = vec3(0.0);
  for (int l = 0; l < 4; l++) {
    float fl = float(l);
    vec2 gp = p * (3.5 + fl * 2.2) * mix(0.8, 1.3, uScale);
    gp.y -= t * (1.5 + fl * 0.45);
    gp.x += sin(gp.y * 0.6 + t + fl) * (0.25 + uChaos * 0.35);
    vec2 cid = floor(gp);
    vec2 f = fract(gp) - 0.5;
    float h = hash21(cid + fl * 17.0);
    if (h > (0.42 - uComplexity * 0.22)) {
      vec2 off = (vec2(h, fract(h * 11.7)) - 0.5) * 0.52;
      float d = length(f - off);
      float sz = mix(0.06, 0.18, uThickness) * (1.0 - fl * 0.15);
      float glow = smoothstep(sz * 1.4, sz * 0.2, d) + exp(-d * 10.0) * 0.45;
      float riseFade = smoothstep(-0.95, -0.35, p.y) * smoothstep(1.05, 0.15, p.y);
      vec3 c = mix(proPalette(0.14), proPalette(0.72), fract(h * 1.3));
      col += c * glow * riseFade * (0.85 - fl * 0.14);
    }
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_STR_TWIN_COMET_ORBIT = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 col = vec3(0.0);
  float rad = mix(0.42, 0.72, uScale);
  for (int c = 0; c < 2; c++) {
    float baseA = t * 1.65 + float(c) * PI;
    vec3 cCom = (c == 0) ? proPalette(0.16) : proPalette(0.62);
    for (int j = 0; j < 10; j++) {
      float fj = float(j);
      float ang = baseA - fj * 0.16;
      vec2 pos = vec2(cos(ang) * rad * 1.25, sin(ang) * rad * 0.72);
      float jitter = (hash21(vec2(fj, float(c) + floor(t * 8.0))) - 0.5) * 0.04;
      float d = length(p - pos - vec2(jitter));
      float fade = exp(-fj * 0.28);
      col += cCom * exp(-d * mix(28.0, 12.0, uThickness)) * fade * 0.55;
    }
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_STR_SPIRAL_GALAXY_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.28;
  vec2 tp = vec2(p.x, p.y * 1.75) * rot2D(t * 0.22);
  float r = length(tp) / mix(0.85, 1.35, uScale);
  float a = atan(tp.y, tp.x);
  float arms = 2.0 + floor(uComplexity * 3.0);
  float armWave = 0.5 + 0.5 * cos(a * arms - log(max(r, 0.04)) * 3.6 - t * 1.1);
  vec2 starGrid = vec2(log(max(r, 0.04)) * 12.0 - t * 0.8, (a / TAU) * 32.0);
  vec2 cid = floor(starGrid);
  float h = hash21(cid);
  float star = smoothstep(0.28, 0.04, length(fract(starGrid) - 0.5)) * step(0.45 - 0.25 * armWave, h);
  float coreGlow = exp(-r * 3.8) * 0.45;
  vec3 cGal = mix(proPalette(0.62), proPalette(0.16), smoothstep(0.8, 0.1, r));
  vec3 col = cGal * (coreGlow + star * (0.4 + 0.6 * armWave) * smoothstep(1.3, 0.12, r));
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_STR_SPARK_COLLISION = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  vec3 col = vec3(0.0);
  vec2 sp = vec2(abs(p.x), p.y);
  float waveY = sin(sp.x * 3.5 - t * 2.2) * 0.18 * smoothstep(0.0, 0.6, sp.x);
  float bandD = abs(sp.y - waveY);
  vec2 stGrid = vec2(sp.x * 22.0 + t * 4.2, (sp.y - waveY) * 26.0);
  vec2 cid = floor(stGrid);
  float h = hash21(cid);
  float dotM = smoothstep(0.30, 0.05, length(fract(stGrid) - 0.5)) * step(0.35, h);
  float streamEnv = smoothstep(0.14, 0.0, bandD);
  vec3 cStream = mix(proPalette(0.16), proPalette(0.60), step(0.0, p.x));
  col += cStream * streamEnv * (0.28 + dotM * 0.90);
  col += proPalette(0.38) * exp(-length(p) * 5.2) * (0.52 + 0.32 * uBeatPulse);
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_STR_GLITTER_NEBULA = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.24;
  float neb = 0.5 + 0.5 * sin(p.x * 2.2 + cos(p.y * 2.8 - t) + t * 0.6) * cos(p.y * 2.4 - sin(p.x * 1.9 + t * 0.5));
  vec3 col = proPalette(fract(neb * 0.45 + 0.2)) * pow(max(neb, 0.0001), 2.2) * 0.42;
  for (int k = 0; k < 3; k++) {
    float fk = float(k);
    vec2 gp = p * (10.0 + fk * 7.0) * mix(0.8, 1.3, uScale) + vec2(t * (0.4 + fk * 0.2), -t * 0.2);
    vec2 cid = floor(gp);
    float h = hash21(cid + fk * 23.0);
    if (h > 0.68) {
      float tw = 0.45 + 0.55 * sin(t * 4.5 + h * TAU);
      float d = length(fract(gp) - 0.5);
      col += proPalette(fract(h * 1.2 + fk * 0.18)) * exp(-d * 14.0) * tw * 0.72;
    }
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_STR_FIRE_SPARK_RING = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.36;
  float ringR = mix(0.32, 0.56, uScale);
  float r = length(p);
  float a = atan(p.y, p.x);
  vec3 col = proPalette(0.14) * exp(-abs(r - ringR) * 18.0) * (0.55 + 0.35 * cos(a * 3.0 - t * 2.4));
  const int EMITS = 12;
  for (int i = 0; i < EMITS; i++) {
    float fi = float(i);
    float cyc = fract(t * 0.55 + fi / float(EMITS));
    float launchA = (fi / float(EMITS)) * TAU + floor(t * 0.55 + fi / float(EMITS)) * 1.3;
    vec2 tang = vec2(-sin(launchA), cos(launchA));
    vec2 norm = vec2(cos(launchA), sin(launchA));
    vec2 orig = norm * ringR;
    vec2 pos = orig + (tang * 0.75 + norm * 0.45) * cyc;
    vec2 tail = orig + (tang * 0.75 + norm * 0.45) * max(0.0, cyc - 0.14);
    float d = sdSegment(p, tail, pos);
    float fade = smoothstep(0.02, 0.15, cyc) * smoothstep(1.0, 0.55, cyc);
    col += mix(proPalette(0.14), proPalette(0.75), cyc) * exp(-d * 38.0) * fade * 0.85;
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK V (168..175) [WAV]: ONDAS 3D, LÍNEAS ENTRELAZADAS & FLUIDOS
// ============================================================================

const SHADER_WAV_SILK_MESH_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.32;
  vec3 col = vec3(0.0);
  float lines = 10.0;
  for (int i = 0; i < 10; i++) {
    float fi = float(i);
    float ratio = fi / (lines - 1.0);
    float yBase = mix(-0.62, 0.62, ratio);
    float wave = 0.18 * sin(p.x * (2.0 + ratio * 2.5) - t * 1.4 + fi * 0.55) * cos(p.x * 1.2 + t * 0.7);
    float d = abs(p.y - (yBase + wave));
    vec3 c = proPalette(fract(ratio * 0.65 + t * 0.05));
    col += renderNeonTube(d, mix(0.004, 0.015, uThickness), c) * 0.62;
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WAV_DOUBLE_HELIX_LINES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.36;
  vec3 col = vec3(0.0);
  float w = mix(0.007, 0.025, uThickness);
  for (int s = 0; s < 2; s++) {
    float ph = float(s) * PI;
    float y = 0.42 * sin(p.x * mix(2.2, 4.5, uScale) - t * 1.5 + ph);
    float z = cos(p.x * mix(2.2, 4.5, uScale) - t * 1.5 + ph);
    float d = abs(p.y - y);
    vec3 c = (s == 0) ? proPalette(0.16) : proPalette(0.62);
    float depthShade = mix(0.40, 1.0, z * 0.5 + 0.5);
    col += renderNeonTube(d, w, c) * depthShade;
  }
  // Peldaños conectores entre las dos hélices
  float rungs = floor(8.0 + uComplexity * 10.0);
  float rxCoord = p.x * rungs * 0.5 - t * 1.5 / TAU * rungs * 0.5;
  float rx = fract(rxCoord + 0.5) - 0.5;
  float xCenter = (floor(rxCoord + 0.5) + t * 1.5 / TAU * rungs * 0.5) / (rungs * 0.5);
  float yA = 0.42 * sin(xCenter * mix(2.2, 4.5, uScale) - t * 1.5);
  float dRung = max(abs(rx) / (rungs * 0.5), abs(p.y) - abs(yA));
  col += renderNeonTube(dRung, w * 0.55, proPalette(0.40)) * 0.52;
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WAV_LIQUID_CHROME_BANDS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.28;
  vec3 col = vec3(0.0);
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float yC = 0.35 * sin(p.x * (1.8 + fi * 0.35) + t * 1.2 + fi * 1.1) + (fi - 2.5) * 0.16;
    float halfH = 0.065 + 0.02 * cos(p.x * 2.5 - t);
    float d = abs(p.y - yC) - halfH;
    float sheen = smoothstep(-halfH, halfH, p.y - yC);
    vec3 c = proPalette(fract(fi * 0.16 + p.x * 0.18 + t * 0.05));
    col = mix(col, c * mix(0.28, 0.92, sheen), flatFill(d) * 0.85);
    col += renderNeonTube(abs(d), mix(0.004, 0.014, uThickness), c) * 0.65;
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WAV_BLACK_WATER_RIPPLES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.34;
  vec2 gp = vec2(p.x, p.y * 1.65);
  float d1 = length(gp - vec2(-0.45, 0.1));
  float d2 = length(gp - vec2(0.45, -0.1));
  float r1 = sin(d1 * mix(16.0, 32.0, uScale) - t * 2.6) * exp(-d1 * 1.2);
  float r2 = sin(d2 * mix(16.0, 32.0, uScale) - t * 2.2) * exp(-d2 * 1.2);
  float h = r1 + r2;
  float crest = smoothstep(0.35, 0.95, h);
  vec3 col = mix(proPalette(0.62), proPalette(0.18), 0.5 + 0.5 * r1) * crest * (0.75 + 0.25 * uBeatPulse);
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WAV_PARALLEL_3D_BEAT = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.34;
  float num = floor(8.0 + uScale * 14.0);
  float warpY = p.y + 0.18 * sin(p.x * 2.8 - t * 1.6) + 0.08 * cos(p.x * 5.2 + t);
  float coord = warpY * num * 0.5;
  float id = floor(coord + 0.5);
  float dist = abs(fract(coord + 0.5) - 0.5);
  float w = mix(0.03, 0.22, uThickness);
  float zShade = 0.55 + 0.45 * cos(p.x * 2.8 - t * 1.6 + id * 0.4);
  vec3 c = beatAltColor(id) * zShade;
  vec3 col = renderNeonTube(dist, w * 0.35, c);
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WAV_STACKED_SPECTRUM = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.45;
  float sc = mix(0.85, 1.45, uScale);

  // Cielo aurora sutil + estrellas lejanas llenando la parte superior sin dejar vacío muerto
  float skyAurora = proFbm(vec2(p.x * 1.4 + t * 0.16, p.y * 2.2 - t * 0.12));
  vec3 col = mix(proPalette(0.66), proPalette(0.18), skyAurora) * smoothstep(-0.15, 0.95, p.y) * 0.24;
  vec2 stCell = floor(p * 18.0);
  float stH = hash21(stCell);
  if (stH > 0.82 && p.y > 0.15) {
    float dSt = length(fract(p * 18.0) - 0.5);
    col += vec3(0.75, 0.88, 1.0) * exp(-dSt * 18.0) * 0.42;
  }

  // 16 crestas de espectro 3D viajando hacia cámara cubriendo de +0.86 hasta -0.96
  const int RIDGES = 16;
  float lineW = mix(0.005, 0.015, uThickness);
  float travel = fract(t * 0.34);

  for (int i = 0; i < RIDGES; i++) {
    float fi = float(i);
    float zLin = (fi + travel) / float(RIDGES); // 0 = horizonte lejos, 1 = primer plano abajo
    float depthCurve = pow(max(zLin, 0.001), 1.38);
    float baseY = mix(0.72, -0.96, depthCurve);

    float rowPhase = floor(t * 0.34) * 1.0 - fi;
    float amp = (0.14 + 0.14 * uBeatPulse + 0.08 * uAudioFFT.x) * (0.45 + 0.75 * zLin);
    float wave1 = sin(p.x * (2.6 + 1.8 * sc) - rowPhase * 0.85 + t * 0.5);
    float wave2 = cos(p.x * (5.8 + 2.4 * uComplexity) + rowPhase * 1.35 - t * 0.9);
    float ridgeNoise = proFbm(vec2(p.x * 2.2 * sc, rowPhase * 0.52));
    float h = baseY + amp * (0.42 + 0.34 * wave1 + 0.24 * wave2 + 0.55 * ridgeNoise);

    float below = smoothstep(0.018, -0.018, p.y - h);
    float dLine = abs(p.y - h);
    float depthFade = smoothstep(0.0, 0.18, zLin);

    vec3 cRidge = proPalette(fract(rowPhase * 0.07 + zLin * 0.45 + t * 0.04));
    vec3 curtainCol = cRidge * exp(-max(h - p.y, 0.0) * 5.2) * (0.28 + 0.22 * uBeatPulse);

    // Oculta limpiamente crestas traseras con relleno profundo oscuro + cortina luminosa
    col = mix(col, vec3(0.015, 0.02, 0.035) + curtainCol, below * 0.94 * depthFade);
    col += renderNeonTube(dLine, lineW * (0.65 + 0.55 * zLin), cRidge) * depthFade * 0.88;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WAV_TORUS_LINES_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.32;
  float r = length(p);
  float a = atan(p.y, p.x);
  float majorR = mix(0.45, 0.65, uScale);
  float minorR = 0.28;
  float ringDist = abs(r - majorR);
  vec3 col = vec3(0.0);
  if (ringDist < minorR) {
    float z = sqrt(max(minorR * minorR - ringDist * ringDist, 0.0001)) / minorR;
    float tubeAng = asin(clamp((r - majorR) / minorR, -0.99, 0.99));
    float braid = abs(fract((a / TAU) * 8.0 + (tubeAng / TAU) * 4.0 - t * 0.8) - 0.5);
    float braid2 = abs(fract((a / TAU) * 8.0 - (tubeAng / TAU) * 4.0 + t * 0.8) - 0.5);
    float d = min(braid, braid2);
    vec3 c = proPalette(fract(a / TAU + t * 0.08));
    col = renderNeonTube(d, mix(0.02, 0.09, uThickness), c) * (0.4 + 0.6 * z);
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WAV_SYNTH_HORIZON_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.34;
  vec3 col = vec3(0.0);
  float hor = -0.05;
  if (p.y > hor) {
    float dSun = length(p - vec2(0.0, 0.32));
    float sunSlices = step(0.18, fract(p.y * 16.0 - t * 0.5));
    float sun = smoothstep(0.38, 0.35, dSun) * (p.y > 0.25 ? 1.0 : sunSlices);
    col += mix(proPalette(0.14), proPalette(0.85), smoothstep(0.0, 0.65, p.y)) * sun;
  } else {
    float z = 1.0 / max(hor - p.y, 0.02);
    vec2 g = vec2(p.x * z * 1.4, z * 1.2 - t * 2.2);
    float lines = min(abs(fract(g.x) - 0.5), abs(fract(g.y) - 0.5));
    float fade = smoothstep(22.0, 1.2, z);
    col += renderNeonTube(lines, mix(0.015, 0.055, uThickness), proPalette(0.62)) * fade;
  }
  col += proPalette(0.18) * exp(-abs(p.y - hor) * 38.0) * 0.55;
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK W (176..183) [KLD]: CALEIDOSCOPIOS & MANDALAS 3D
// ============================================================================

const SHADER_KLD_NEON_MANDALA = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.28;
  float r = length(p);
  float a = atan(p.y, p.x) + t * 0.25;
  float sec = TAU / 8.0;
  float fa = abs(mod(a, sec) - sec * 0.5);
  vec2 kp = vec2(cos(fa), sin(fa)) * r;
  vec3 col = vec3(0.0);
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float rad = (0.16 + fi * 0.13) * mix(0.85, 1.25, uScale);
    float d = sdMorphProg(kp - vec2(rad, 0.0), 0.14 + 0.04 * sin(t + fi), t * 0.5 + fi);
    col += renderNeonTube(d, mix(0.005, 0.018, uThickness), proPalette(fract(fi * 0.17 + t * 0.06))) * 0.72;
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_KLD_PRISM_GLASS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.26;
  float r = length(p);
  float a = atan(p.y, p.x) + t * 0.18;
  float sec = TAU / 6.0;
  float fa = abs(mod(a, sec) - sec * 0.5);
  vec2 kp = vec2(cos(fa), sin(fa)) * r * mix(1.8, 3.8, uScale);
  vec2 gp = kp + vec2(t * 0.55, 0.0);
  vec2 cid = floor(gp);
  vec2 f = fract(gp) - 0.5;
  float dTile = sdRoundedBox(f, vec2(0.41, 0.41), 0.05);
  vec3 cBase = proPalette(fract(hash21(cid) + t * 0.08));
  vec3 cAcc = proPalette(fract(hash21(cid) + 0.45 + t * 0.08));
  vec3 col = shadeBevelShape(dTile, sign(f) * smoothstep(0.0, 0.18, abs(f)), 0.11, cBase, cAcc, 0.90);
  col += cAcc * flatStroke(dTile, 0.008) * 0.35;
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_KLD_LIGHT_LOTUS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.28;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec3 col = vec3(0.0);
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float petals = 6.0 + mod(fi, 2.0) * 6.0;
    float rotA = a + t * 0.2 * (mod(fi, 2.0) < 0.5 ? 1.0 : -1.0);
    float petalR = (0.18 + fi * 0.11 + 0.06 * cos(rotA * petals)) * mix(0.85, 1.25, uScale);
    float d = abs(r - petalR);
    col += renderNeonTube(d, mix(0.005, 0.018, uThickness), proPalette(fract(fi * 0.16 + t * 0.05))) * 0.78;
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_KLD_STAR_DEPTH_3D = `${COMMON_GLSL_HEADER}
float sdStar5Kld179(vec2 p, float r, float rf) {
  const vec2 k1 = vec2(0.809016994375, -0.587785252292);
  const vec2 k2 = vec2(-k1.x, k1.y);
  p.x = abs(p.x);
  p -= 2.0 * max(dot(k1, p), 0.0) * k1;
  p -= 2.0 * max(dot(k2, p), 0.0) * k2;
  p.x = abs(p.x);
  p.y -= r;
  vec2 ba = rf * vec2(-k1.y, k1.x) - vec2(0.0, 1.0);
  float h = clamp(dot(p, ba) / max(dot(ba, ba), 0.0001), 0.0, r);
  return length(p - ba * h) * sign(p.y * ba.x - p.x * ba.y);
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.72;
  float r = length(p);
  float a = atan(p.y, p.x);

  vec3 cDeep = proPalette(0.06) * 0.07;
  vec3 cLineA = proPalette(0.22);
  vec3 cLineB = proPalette(0.76);
  vec3 color = cDeep;

  // Rieles radiales convergentes conectando las puntas de la estrella en profundidad
  float railAng = fract((a + t * 0.24) * 5.0 / TAU) - 0.5;
  float rails = exp(-abs(railAng) * 26.0 * max(r, 0.22)) * smoothstep(0.08, 0.30, r) * 0.26;
  color += mix(cLineA, cLineB, 0.5) * rails;

  float depthBase = fract(t * 0.56);
  float lineW = mix(0.008, 0.024, uThickness);
  float rotTwist = 0.20 + uComplexity * 0.26;

  for (int i = 0; i < 20; i++) {
    float fi = float(i);
    float z = (fi + (1.0 - depthBase)) * 0.36;
    float persp = 1.72 / max(z, 0.16);
    float fade = exp(-z * 0.21) * (1.0 - smoothstep(4.8, 7.2, z));

    vec2 qp = p * rot2D(z * rotTwist - t * 0.30 * (1.0 + uRotation * 0.4));
    float starSz = 0.44 * persp * (1.06 - 0.14 * uScale);
    float innerRatio = (mod(fi, 2.0) < 0.5) ? 0.44 : 0.68;
    float dStar = sdStar5Kld179(qp, starSz, innerRatio);

    float edge = exp(-abs(dStar) / max(lineW * persp * 0.32, 0.003));
    float glow = exp(-abs(dStar) * 16.0) * 0.28;
    vec3 lCol = mix(cLineA, cLineB, fract(fi * 0.14 + t * 0.07));
    color += lCol * (edge * 0.80 + glow) * fade * (0.88 + 0.22 * uBeatPulse);
  }

  // Pupila negra central nítida rodeada de halo estilo OPT-83
  float pupil = 1.0 - smoothstep(0.055, 0.11, r);
  color *= (1.0 - pupil * 0.94);
  color += mix(cLineA, cLineB, 0.5) * exp(-abs(r - 0.105) * 28.0) * (1.0 - pupil * 0.70) * (0.38 + 0.18 * uBeatPulse);

  vec3 colorOut = proGrade(color);
  colorOut = applyGlobalSweep(colorOut);
  colorOut *= computeStrobeGain();
  fragColor = vec4(clamp(colorOut, 0.0, 1.0), 1.0);
}
`;

const SHADER_KLD_GOTHIC_ROSETTE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.26;
  float r = length(p) / mix(0.85, 1.25, uScale);
  float a = atan(p.y, p.x) + t * 0.16;
  float petals = 12.0;
  float sec = floor((a / TAU + 0.5) * petals);
  float fA = abs(fract((a / TAU + 0.5) * petals) - 0.5);
  float ring = fract(r * 3.5);
  float lead = min(fA * r * 2.5, abs(ring - 0.5) * 0.4);
  float glassMask = smoothstep(0.015, 0.04, lead) * smoothstep(0.95, 0.88, r);
  float lit = 0.55 + 0.45 * sin(sec * 0.8 + floor(r * 3.5) * 1.3 - t * 2.0);
  vec3 col = proPalette(fract(sec / petals + floor(r * 3.5) * 0.22)) * glassMask * lit;
  col += proPalette(0.16) * smoothstep(0.03, 0.005, lead) * smoothstep(0.95, 0.85, r) * 0.45;
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_KLD_DIAMOND_MOSAIC = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.30;
  vec2 q = abs(p) * rot2D(PI * 0.25) * mix(2.0, 4.8, uScale);
  q += vec2(sin(t * 0.4), cos(t * 0.35)) * 0.8;
  vec2 cid = floor(q);
  vec2 f = fract(q) - 0.5;
  float d = sdDiamond(f, 0.35);
  vec3 c = proPalette(fract(hash21(cid) * 0.75 + t * 0.06));
  vec3 cAcc = proPalette(fract(hash21(cid) * 0.75 + 0.45 + t * 0.06));
  vec3 col = shadeBevelShape(d, sign(f), 0.10, c * 0.85, cAcc, 0.88);
  col += renderNeonTube(d, mix(0.008, 0.022, uThickness), cAcc) * 0.65;
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_KLD_SPIRAL_MANDALA = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.28;
  float r = length(p);
  float a = atan(p.y, p.x);
  float tw = a + log(max(r, 0.05)) * 2.2 - t * 0.9;
  float sec = TAU / 8.0;
  float fa = abs(mod(tw, sec) - sec * 0.5);
  float rings = abs(fract(log(max(r, 0.05)) * 2.8 + t * 0.7) - 0.5);
  float d = min(fa * r * 1.4, rings * 0.35);
  vec3 col = renderNeonTube(d, mix(0.008, 0.025, uThickness), proPalette(fract(r * 0.4 + t * 0.08))) * smoothstep(0.04, 0.16, r);
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_KLD_HEX_CRYSTAL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.28;
  vec2 q = p * rot2D(t * 0.12) * mix(2.0, 5.0, uScale);
  float r = length(q);
  float dHex = abs(sdHexagon(q, 0.45));
  vec2 rep = mod(q + vec2(0.5), vec2(1.0)) - 0.5;
  float dCell = sdHexagon(rep, 0.36 + 0.08 * sin(t * 1.5 + length(floor(q + 0.5))));
  vec3 c = proPalette(fract(r * 0.22 + t * 0.06));
  vec3 col = renderNeonTube(dCell, mix(0.01, 0.032, uThickness), c) + renderNeonTube(dHex, 0.02, proPalette(0.58)) * 0.45;
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK X (184..191) [ARC]: ARQUITECTURA DE ESCENARIO & PANELES LED
// ============================================================================

const SHADER_ARC_METAL_RIB_VAULT = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.28;
  vec3 col = vec3(0.0);
  const int RIBS = 10;
  for (int i = 0; i < RIBS; i++) {
    float fi = float(i);
    float z = fract(fi / float(RIBS) + t * 0.26);
    float r = 0.06 * exp(z * 2.95) * mix(0.85, 1.3, uScale);
    vec2 ap = vec2(abs(p.x), p.y + 0.15);
    float dVault = max(ap.x - r, ap.y - r * 0.85);
    float rib = smoothstep(0.04, 0.0, abs(dVault));
    float travel = 0.35 + 0.65 * smoothstep(0.6, 0.95, sin(p.y * 4.0 - t * 3.2 + fi));
    float fade = smoothstep(0.04, 0.22, z) * smoothstep(1.0, 0.85, z);
    col += (vec3(0.06, 0.07, 0.09) * rib + renderNeonTube(dVault, mix(0.004, 0.015, uThickness), proPalette(fract(fi * 0.12 + 0.1))) * travel) * fade;
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ARC_STADIUM_COLUMNS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.36;
  bool isFloor = (p.y < -0.35);
  float py = isFloor ? (-0.35 + (-0.35 - p.y) * 1.4) : p.y;
  float cols = floor(5.0 + uScale * 9.0);
  float cx = p.x * cols * 0.5;
  float id = floor(cx + 0.5);
  float fx = fract(cx + 0.5) - 0.5;
  float halfW = mix(0.09, 0.28, uThickness);
  float beamGlow = exp(-abs(id - sin(t * 0.8) * cols * 0.45) * 0.55);
  float dCol = sdRoundedBox(vec2(fx, py - 0.15), vec2(halfW, 0.58), 0.03);
  float cylX = clamp(fx / max(halfW, 0.01), -1.0, 1.0);
  float cylZ = sqrt(max(1.0 - cylX * cylX, 0.0001));
  vec3 cylN = normalize(vec3(cylX, 0.15, cylZ));
  float cylDiff = 0.25 + 0.75 * max(dot(cylN, normalize(vec3(-0.45, 0.65, 0.78))), 0.0);
  float cylSpec = pow(max(dot(cylN, normalize(vec3(-0.22, 0.50, 0.90))), 0.0001), 22.0) * 0.55;
  vec3 c = proPalette(fract(abs(id) * 0.14 + 0.1));
  vec3 col = (c * cylDiff * (0.45 + 0.55 * beamGlow) + mix(c, vec3(1.0), 0.5) * cylSpec) * flatFill(dCol)
           + renderNeonTube(dCol, 0.012, c) * (0.35 + 0.65 * beamGlow);
  if (isFloor) col *= exp(-(-0.35 - p.y) * 3.8) * 0.45;
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ARC_BLINDER_GRID = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec2 gp = p * vec2(mix(3.0, 6.0, uScale), mix(2.0, 4.0, uScale));
  vec2 cid = floor(gp);
  vec2 f = fract(gp) - 0.5;
  float h = hash21(cid);

  // Carcasa metálica de cada módulo blinder + marco truss arquitectónico
  float dHousing = sdRoundedBox(f, vec2(0.42, 0.42), 0.04);
  float housingEdge = smoothstep(0.025, 0.004, abs(dHousing));
  float innerCavity = smoothstep(0.02, -0.02, dHousing);

  // Múltiples patrones de persecución: ondas diagonales, cruces y pulso al beat
  float pat = floor(mod(t * 0.35, 3.0));
  float waveA = 0.5 + 0.5 * sin(cid.x * 0.85 - t * 3.2 + cid.y * 0.65);
  float waveB = 0.5 + 0.5 * cos((abs(cid.x) + abs(cid.y)) * 1.15 - t * 3.6);
  float waveC = step(0.45, fract(h + floor(t * 2.4) * 0.37));
  float chase = mix(waveA, waveB, step(0.5, pat)) * (1.0 - step(1.5, pat)) + waveC * step(1.5, pat);
  chase = clamp(0.14 + 0.86 * smoothstep(0.28, 0.92, chase) + uBeatPulse * 0.28 * step(0.4, h), 0.08, 1.2);

  // Clúster Molefay 2x2 de focos parabólicos dentro de cada módulo
  vec2 subF = fract((f + 0.36) * (2.0 / 0.72)) - 0.5;
  float subMask = step(abs(f.x), 0.36) * step(abs(f.y), 0.36);
  float dPod = length(subF);
  float dishRim = smoothstep(0.045, 0.008, abs(dPod - 0.36)) * subMask;
  float reflectorBowl = smoothstep(0.38, 0.14, dPod) * subMask * 0.32;
  float bulbCore = exp(-dPod * mix(7.5, 4.2, uThickness)) * subMask;

  // Destello anamórfico horizontal + cruz de difracción en picos de intensidad
  float peakGain = smoothstep(0.55, 1.10, chase);
  float anamorphicStreak = exp(-abs(f.y) * 26.0) * exp(-abs(f.x) * 3.4) * peakGain;
  float starCross = exp(-min(abs(f.x), abs(f.y)) * 22.0) * exp(-length(f) * 3.8) * peakGain * 0.55;

  vec3 cLamp = proPalette(fract(h * 0.28 + 0.12 + t * 0.04));
  vec3 cWarmCore = mix(cLamp, vec3(1.0, 0.90, 0.72), 0.55 * peakGain);
  vec3 cTruss = vec3(0.05, 0.06, 0.08) + cLamp * 0.08 * chase;

  vec3 col = cTruss * (0.4 + 0.6 * innerCavity) + cLamp * (housingEdge * 0.22 + dishRim * 0.25 * (0.3 + 0.7 * chase));
  col += cLamp * reflectorBowl * chase;
  col += cWarmCore * (bulbCore * chase * 0.95 + anamorphicStreak * 0.62 + starCross);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ARC_CATHEDRAL_WINDOWS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.28;
  float cols = 3.0 + floor(uScale * 3.0);
  float cx = p.x * cols * 0.5;
  float id = floor(cx + 0.5);
  float fx = fract(cx + 0.5) - 0.5;
  float dArch = max(abs(fx) - 0.36, abs(p.y) - 0.72);
  float topArc = length(vec2(fx, p.y - 0.36)) - 0.36;
  float frame = (p.y > 0.36) ? topArc : dArch;
  float shaft = 0.3 + 0.7 * smoothstep(-0.3, 0.6, sin(fx * 6.0 + p.y * 2.0 - t * 1.4 + id));
  vec3 c = proPalette(fract(abs(id) * 0.22 + 0.15));
  vec3 col = c * flatFill(frame) * shaft * 0.38 + renderNeonTube(abs(frame), mix(0.008, 0.022, uThickness), c) * 0.82;
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ARC_KINETIC_LOUVERS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.34;
  float slats = floor(6.0 + uScale * 10.0);
  float sy = p.y * slats * 0.5;
  float id = floor(sy + 0.5);
  float fy = fract(sy + 0.5) - 0.5;
  float open = 0.5 + 0.5 * sin(id * 0.55 - t * 2.2 + p.x * 1.4);
  float slatH = mix(0.42, 0.12, open);
  float dSlat = abs(fy) - slatH;
  float gapGlow = smoothstep(slatH, slatH + 0.08, abs(fy));
  vec3 cMetal = vec3(0.07, 0.08, 0.10) * mix(0.6, 1.2, fy + 0.5);
  vec3 cNeon = proPalette(fract(id * 0.09 + t * 0.05));
  vec3 col = mix(cNeon * (0.45 + 0.55 * open), cMetal, flatFill(dSlat)) + renderNeonTube(abs(dSlat), 0.015, cNeon) * 0.45;
  col += cNeon * gapGlow * 0.25;
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ARC_TRUSS_BRIDGE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.30;
  vec2 ap = abs(p);
  float w = mix(0.005, 0.020, uThickness);
  float bridgeY = 0.22 + 0.08 * sin(t * 0.7);
  float dChord = min(abs(ap.y - bridgeY), abs(ap.y - (bridgeY + 0.22)));
  float braceF = abs(fract(ap.x * (4.0 + uScale * 6.0)) - 0.5);
  float dBraces = max(braceF * 0.22, ap.y - (bridgeY + 0.22));
  dBraces = max(dBraces, bridgeY - ap.y);
  float dSide = min(abs(ap.x - 0.65), abs(ap.x - 0.85));
  vec3 col = renderNeonTube(dChord, w, proPalette(0.18))
           + renderNeonTube(dBraces, w * 0.7, proPalette(0.52)) * 0.72
           + renderNeonTube(dSide, w * 0.9, proPalette(0.78)) * (0.5 + 0.5 * uBeatPulse);
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ARC_TILTING_TILES_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.32;
  vec2 gp = p * mix(2.5, 5.8, uScale);
  vec2 cid = floor(gp);
  vec2 f = fract(gp) - 0.5;
  float ang = cid.x * 0.68 + cid.y * 0.48 - t * 2.0;
  float tilt = cos(ang);
  vec2 tp = vec2(f.x / max(0.28, abs(tilt)), f.y);
  float d = sdRoundedBox(tp, vec2(0.39, 0.39), 0.055);
  vec3 n = normalize(vec3(sin(ang) * 0.72, f.y * 0.28, max(0.32, abs(tilt))));
  vec3 kDir = normalize(vec3(-0.48, 0.68, 0.76));
  float diff = 0.28 + 0.72 * max(dot(n, kDir), 0.0);
  float spec = pow(max(dot(n, normalize(kDir + vec3(0.0, 0.0, 1.0))), 0.0001), 24.0) * 0.68;
  vec3 c = proPalette(fract(hash21(cid) * 0.5 + (tilt * 0.5 + 0.5) * 0.35));
  vec3 cAcc = proPalette(fract(hash21(cid) * 0.5 + 0.45));
  vec3 col = (c * diff + mix(cAcc, vec3(1.0), 0.5) * spec) * flatFill(d) + renderNeonTube(d, 0.012, cAcc) * 0.62;
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ARC_RUNWAY_GATES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.32;
  vec3 col = vec3(0.0);
  const int GATES = 9;
  for (int i = 0; i < GATES; i++) {
    float fi = float(i);
    float z = fract(fi / float(GATES) + t * 0.32);
    float sc = 0.06 * exp(z * 2.95) * mix(0.85, 1.25, uScale);
    vec2 qp = p - vec2(0.0, -0.15 * (1.0 - z));
    float dGate = max(abs(qp.x) - sc * 0.9, abs(qp.y) - sc * 1.15);
    float fade = smoothstep(0.04, 0.22, z) * smoothstep(1.0, 0.84, z);
    vec3 c = proPalette(fract(fi * 0.14 + t * 0.06));
    col += renderNeonTube(dGate, mix(0.005, 0.018, uThickness), c) * fade;
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK Y (192..199) [OPT2]: ILUSIONES ÓPTICAS, MOIRÉ & FINALE 200
// ============================================================================

const SHADER_OPT2_MORPH_PROGRESSION = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.26;
  vec3 col = vec3(0.0);
  float prog = t * 0.75 + uComplexity * 2.5;
  const float eps = 0.005;
  const int FRAMES = 9;
  for (int i = 0; i < FRAMES; i++) {
    float fi = float(i);
    float z = fract(fi / float(FRAMES) + t * 0.26);
    float r = 0.055 * exp(z * 2.95) * mix(0.85, 1.3, uScale);
    float ph = prog + fi * 0.25;
    vec2 qp = p * rot2D(sin(t * 0.4 + fi * 0.2) * 0.22);
    float d = sdMorphProg(qp, r, ph);
    float w = mix(0.012, 0.036, uThickness) * (0.45 + 0.65 * z);
    float dBand = abs(d) - w;
    vec2 grad = vec2(
      abs(sdMorphProg(qp + vec2(eps, 0.0), r, ph)) - abs(d),
      abs(sdMorphProg(qp + vec2(0.0, eps), r, ph)) - abs(d)
    ) / eps;
    float fade = smoothstep(0.04, 0.22, z) * smoothstep(1.0, 0.85, z);
    vec3 c = proPalette(fract(z * 0.65 + fi * 0.11));
    vec3 cAcc = proPalette(fract(z * 0.65 + fi * 0.11 + 0.45));
    col *= (1.0 - smoothstep(0.06, -0.01, dBand) * 0.42 * fade);
    col += shadeBevelShape(dBand, grad, min(w * 0.7, 0.02), c * 0.80, cAcc, 0.82) * fade;
    col += renderNeonTube(d, mix(0.004, 0.014, uThickness), c) * fade * 0.72;
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_OPT2_MOIRE_RINGS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.30;
  float freq = mix(10.0, 24.0, uScale);
  vec2 c1 = vec2(sin(t * 0.6) * 0.28, cos(t * 0.45) * 0.18);
  vec2 c2 = -c1;
  float r1 = sin(length(p - c1) * freq - t * 2.0);
  float r2 = sin(length(p - c2) * freq - t * 2.0);
  float moire = smoothstep(0.2, 0.95, abs(r1 * r2));
  vec3 col = mix(proPalette(0.18), proPalette(0.68), 0.5 + 0.5 * r1) * moire * 0.82;
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_OPT2_LOG_SPIRAL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.30;
  float r = length(p);
  float a = atan(p.y, p.x);
  float arms = 4.0 + floor(uComplexity * 6.0);
  float v = sin(a * arms + log(max(r, 0.03)) * mix(4.0, 10.0, uScale) - t * 2.2);
  float mask = smoothstep(-0.2, 0.6, v);
  float depthShade = smoothstep(0.04, 0.32, r);
  vec3 col = mix(proPalette(0.14), proPalette(0.62), mask) * (0.2 + 0.8 * mask) * depthShade;
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_OPT2_HYPER_CHECKER = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.30;
  float r = max(length(p), 0.05);
  float a = atan(p.y, p.x);
  float u = (a / TAU) * 12.0 + sin(r * 2.0 - t) * 0.4;
  float v = (1.0 / r) * mix(0.6, 1.4, uScale) - t * 1.8;
  float chk = mod(floor(u) + floor(v), 2.0);
  vec3 col = mix(proPalette(0.14) * 0.25, proPalette(0.58) * 0.85, chk) * smoothstep(0.06, 0.25, r);
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_OPT2_PULSE_LABYRINTH = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.28;
  vec3 col = vec3(0.0);
  for (int i = 0; i < 8; i++) {
    float fi = float(i);
    float rad = (0.14 + fi * 0.11) * mix(0.85, 1.25, uScale);
    vec2 qp = p * rot2D(t * 0.25 * (mod(fi, 2.0) < 0.5 ? 1.0 : -1.0) + fi * 0.35);
    float a = atan(qp.y, qp.x);
    float gGap = fract(a * 2.0 / TAU + 0.5);
    float gapMask = smoothstep(0.12, 0.22, gGap) * (1.0 - smoothstep(0.90, 0.99, gGap));
    float d = abs(sdSquare(qp, rad));
    col += renderNeonTube(d, mix(0.005, 0.018, uThickness), proPalette(fract(fi * 0.14 + t * 0.05))) * gapMask;
  }
  vec3 color = proStageFinish(col, vUv);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_OPT2_WARP_SPEED_LINES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  float a = atan(p.y, p.x);
  float rays = 36.0;
  float sec = floor((a / TAU + 0.5) * rays);
  float fA = abs(fract((a / TAU + 0.5) * rays) - 0.5);
  float h = hash21(vec2(sec, 3.7));
  float streak = fract(1.0 / max(r, 0.08) * 0.45 - t * (1.2 + h * 1.2));
  float dash = smoothstep(0.15, 0.4, streak) * (1.0 - smoothstep(0.7, 0.95, streak));
  float d = fA * r * (TAU / rays);
  vec3 col = renderNeonTube(d, mix(0.003, 0.012, uThickness), proPalette(fract(h + t * 0.06))) * dash * smoothstep(0.08, 0.25, r);
  vec3 color = proStageFinish(col, vUv);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_OPT2_ESCHER_CUBES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.28;
  const mat2 iso = mat2(1.0, 0.0, 0.57735, 1.1547);
  vec2 q = (iso * p) * mix(1.6, 3.8, uScale) + vec2(t * 0.4, -t * 0.3);
  vec2 cid = floor(q);
  vec2 f = fract(q) - 0.5;
  float side = (f.x + f.y > 0.0) ? ((f.x > f.y) ? 0.0 : 1.0) : 2.0;
  vec3 n = (side < 0.5)
    ? normalize(vec3(0.0, 0.26, 0.96))
    : ((side < 1.5) ? normalize(vec3(-0.78, -0.34, 0.52)) : normalize(vec3(0.72, -0.46, 0.50)));
  vec3 kDir = normalize(vec3(-0.48 + 0.22 * sin(t * 0.5), 0.74, 0.78));
  float diff = 0.24 + 0.76 * max(dot(n, kDir), 0.0);
  float spec = pow(max(dot(n, normalize(kDir + vec3(0.0, 0.0, 1.0))), 0.0001), 24.0) * 0.52;
  float dEdge = min(min(0.5 - abs(f.x), 0.5 - abs(f.y)), abs(f.x + f.y) * 0.7071);
  float ao = smoothstep(0.0, 0.065, dEdge);
  vec3 c = proPalette(fract(hash21(cid) * 0.45 + side * 0.22 + t * 0.04));
  vec3 cAcc = proPalette(fract(hash21(cid) * 0.45 + 0.48 + t * 0.04));
  vec3 col = (c * diff * mix(0.45, 1.0, ao) + mix(c, vec3(1.0), 0.5) * spec * ao)
           + renderNeonTube(dEdge, 0.008, cAcc) * 0.36 * ao;
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_OPT2_FINALE_200 = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.30;
  bool isFloor = (p.y < -0.32);
  vec2 rp = isFloor ? vec2(p.x + sin((-0.32 - p.y) * 34.0 - t * 3.5) * 0.015, -0.32 + (-0.32 - p.y) * 1.2) : p;
  vec3 col = vec3(0.0);
  float prog = t * 0.75 + uComplexity * 2.0;
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float z = fract(fi / 6.0 + t * 0.28);
    float r = 0.06 * exp(z * 2.8) * mix(0.85, 1.25, uScale);
    float d = sdMorphProg(rp - vec2(0.0, 0.08), r, prog + fi * 0.25);
    float fade = smoothstep(0.05, 0.22, z) * smoothstep(1.0, 0.82, z);
    col += renderNeonTube(d, mix(0.005, 0.018, uThickness), proPalette(fract(z * 0.5 + fi * 0.14))) * fade;
  }
  for (int s = 0; s < 6; s++) {
    float fs = float(s);
    float a = t * 1.4 + fs * (TAU / 6.0);
    vec2 sp = vec2(cos(a) * 0.65, sin(a * 2.0) * 0.35 + 0.08);
    col += proPalette(0.16) * exp(-length(rp - sp) * 22.0) * 0.65;
  }
  if (isFloor) {
    col *= exp(-(-0.32 - p.y) * 3.2) * 0.48;
    col += proPalette(0.55) * exp(-abs(p.y + 0.32) * 40.0) * 0.45;
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

export const EXTRA_SHADERS_U_TO_Y = [
  // BANK U (160..167) [STR]
  SHADER_STR_DIAGONAL_METEORS,
  SHADER_STR_RADIAL_SPARK_BURST,
  SHADER_STR_RISING_EMBERS,
  SHADER_STR_TWIN_COMET_ORBIT,
  SHADER_STR_SPIRAL_GALAXY_3D,
  SHADER_STR_SPARK_COLLISION,
  SHADER_STR_GLITTER_NEBULA,
  SHADER_STR_FIRE_SPARK_RING,
  // BANK V (168..175) [WAV]
  SHADER_WAV_SILK_MESH_3D,
  SHADER_WAV_DOUBLE_HELIX_LINES,
  SHADER_WAV_LIQUID_CHROME_BANDS,
  SHADER_WAV_BLACK_WATER_RIPPLES,
  SHADER_WAV_PARALLEL_3D_BEAT,
  SHADER_WAV_STACKED_SPECTRUM,
  SHADER_WAV_TORUS_LINES_3D,
  SHADER_WAV_SYNTH_HORIZON_3D,
  // BANK W (176..183) [KLD]
  SHADER_KLD_NEON_MANDALA,
  SHADER_KLD_PRISM_GLASS,
  SHADER_KLD_LIGHT_LOTUS,
  SHADER_KLD_STAR_DEPTH_3D,
  SHADER_KLD_GOTHIC_ROSETTE,
  SHADER_KLD_DIAMOND_MOSAIC,
  SHADER_KLD_SPIRAL_MANDALA,
  SHADER_KLD_HEX_CRYSTAL,
  // BANK X (184..191) [ARC]
  SHADER_ARC_METAL_RIB_VAULT,
  SHADER_ARC_STADIUM_COLUMNS,
  SHADER_ARC_BLINDER_GRID,
  SHADER_ARC_CATHEDRAL_WINDOWS,
  SHADER_ARC_KINETIC_LOUVERS,
  SHADER_ARC_TRUSS_BRIDGE,
  SHADER_ARC_TILTING_TILES_3D,
  SHADER_ARC_RUNWAY_GATES,
  // BANK Y (192..199) [OPT2]
  SHADER_OPT2_MORPH_PROGRESSION,
  SHADER_OPT2_MOIRE_RINGS,
  SHADER_OPT2_LOG_SPIRAL,
  SHADER_OPT2_HYPER_CHECKER,
  SHADER_OPT2_PULSE_LABYRINTH,
  SHADER_OPT2_WARP_SPEED_LINES,
  SHADER_OPT2_ESCHER_CUBES,
  SHADER_OPT2_FINALE_200
];
