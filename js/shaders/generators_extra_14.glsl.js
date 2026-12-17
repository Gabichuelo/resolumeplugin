/**
 * AETHER-VJ: Extra Shaders Pack 14 — Mega-Banks POL16 & ORG16 (Indices 536..567)
 *   - BANK POL16 (536..551) [POL16]: Poliedros, Fragmentos de Cristal & Cintas 3D (16)
 *   - BANK ORG16 (552..567) [ORG16]: Microcosmos Bioluminiscente, Sinapsis & Filamentos (16)
 */

import { COMMON_GLSL_HEADER } from './common.glsl.js';

// ============================================================================
// BANK POL16 (536..551): POLIEDROS, FRAGMENTOS DE CRISTAL & CINTAS 3D
// ============================================================================

const SHADER_POL16_CYBER_CUBE_PLASMA = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  // Plasma horizon background
  float horizon = exp(-abs(p.y + 0.15) * 8.0) * (0.5 + 0.5 * snoise2D(vec2(p.x * 4.0 + t, p.y)));
  vec3 col = proPalette(0.46) * horizon * 0.75;

  // Tumbling 3D dark cube with glowing cyan panel cells
  vec3 ro = vec3(0.0, 0.0, -3.1);
  vec3 rd = normalize(vec3(p, 1.65));
  float s = 0.52 + 0.18 * uScale;
  float dist = 0.0;
  bool hit = false;
  vec3 qHit = vec3(0.0);
  for (int i = 0; i < 48; i++) {
    vec3 q = rot3X(rot3Y(ro + rd * dist, t * 0.65), t * 0.45);
    float d = sdRoundBox3D(q, vec3(s), 0.04);
    if (d < 0.004) { hit = true; qHit = q; break; }
    dist += d * 0.78;
    if (dist > 6.5) break;
  }

  if (hit) {
    vec3 f = abs(fract((qHit / max(s, 0.1) + 1.0) * 1.5) - 0.5);
    float cellGlow = step(max(max(f.x, f.y), f.z), 0.32);
    vec3 n = normalize(sign(qHit));
    col = mix(col, studioShade3D(n, rd, mix(vec3(0.06, 0.08, 0.14), proPalette(0.46), cellGlow), vec3(0.95), 0.94), 0.96);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_POL16_GEODESIC_WIRE_SPHERE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float R = 0.46 + 0.14 * uScale;
  float r = length(p);
  vec3 col = vec3(0.0);

  if (r <= R) {
    float z = sqrt(max(R * R - r * r, 0.0001));
    vec3 n = normalize(vec3(p, z));
    float lon = atan(n.x, n.z) + t * 0.55;
    float lat = asin(clamp(n.y, -0.999, 0.999));
    vec2 sp = vec2(lon / TAU * 12.0, lat / PI * 6.0);
    vec2 f = abs(fract(sp) - 0.5);
    float dWire = min(min(f.x, f.y), abs(f.x - f.y) * 0.7071);
    float w = mix(0.025, 0.075, uThickness);
    vec3 cCyan = mix(vec3(0.32, 0.96, 0.94), proPalette(0.46), 0.35);
    col = renderNeonTube(dWire, w, cCyan) * (0.45 + 0.75 * max(n.z, 0.0));
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_POL16_SACRED_GOLD_STAR_WIRE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float s = 0.48 + 0.16 * uScale;
  float w = mix(0.0035, 0.011, uThickness);
  vec3 cGold = mix(vec3(0.98, 0.92, 0.24), proPalette(0.14), 0.28);
  vec3 col = vec3(0.0);

  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    vec2 qp = p * rot2D(t * 0.25 * (mod(fi, 2.0) < 0.5 ? 1.0 : -1.0) + fi * 0.52);
    float dTri = abs(sdEquilateralTriangle(qp, s * (1.0 - fi * 0.14)));
    float dHex = abs(sdHexagon(qp, s * 0.56));
    col += renderNeonTube(min(dTri, dHex), w * 0.85, cGold) * 0.72;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_POL16_TWIN_TRIANGLES_CRYSTAL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  // Dark faceted crystal shards backdrop
  float shards = snoise2D(p * 3.5 + vec2(t * 0.2, -t * 0.15));
  vec3 col = vec3(0.08, 0.10, 0.14) * smoothstep(-0.2, 0.6, shards);

  float w = mix(0.006, 0.018, uThickness);
  float s = 0.34 + 0.12 * uScale + 0.03 * uBeatPulse;
  float dTri1 = abs(sdEquilateralTriangle(p + vec2(0.0, 0.06), s));
  float dTri2 = abs(sdEquilateralTriangle((p - vec2(0.0, 0.10)) * rot2D(PI), s * 0.85));
  col += renderNeonTube(dTri1, w, proPalette(0.46));
  col += renderNeonTube(dTri2, w, proPalette(0.90));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_POL16_SPLASH_NEON_RING = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.52;
  float r = length(p);
  float a = atan(p.y, p.x);

  float turb = fbm2D(vec2(cos(a) * 2.5, sin(a) * 2.5) * 1.8 - t * 0.8) * 0.24;
  float ringR = 0.36 + 0.12 * uScale + 0.04 * uBeatPulse;
  float splash1 = exp(-abs(r - (ringR + turb * 0.4)) * 18.0);
  float splash2 = exp(-abs(r - (ringR + 0.18 + turb)) * 12.0);
  vec3 col = proPalette(0.46) * splash1 * 1.2 + proPalette(0.90) * splash2 * 1.1;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_POL16_BOX_BOOST_GOLD_VORTEX = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float dBox = max(abs(p.x), abs(p.y));
  float centerVoid = smoothstep(0.18, 0.28, dBox);

  float z = 0.65 / max(dBox, 0.05) + t * 1.5;
  float a = atan(p.y, p.x);
  vec2 g = vec2(z * 1.8, (a + PI) / TAU * 18.0);
  vec2 cid = floor(g);
  float rayGlow = (0.45 + 0.55 * hash21(cid)) * exp(-dBox * 1.2);
  vec3 cGold = mix(vec3(0.96, 0.68, 0.18), proPalette(0.14), 0.32);
  vec3 col = cGold * rayGlow * centerVoid * (0.95 + 0.35 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_POL16_HYPERCUBE_VOXEL_CYAN = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec2 qp = p * rot2D(0.32 + 0.15 * sin(t * 0.4));
  float s = 0.46 + 0.14 * uScale;
  float dBox = sdSquare(qp, s);
  float voxelGrid = 12.0 + floor(uComplexity * 8.0);
  vec2 f = abs(fract(qp * voxelGrid) - 0.5);
  float dWire = min(f.x, f.y);
  vec3 cAqua = mix(vec3(0.24, 0.90, 1.0), proPalette(0.46), 0.35);

  vec3 col = cAqua * flatFill(dBox) * (0.25 + 0.85 * flatStroke(dWire, mix(0.03, 0.09, uThickness)));
  col += renderNeonTube(abs(dBox), 0.005, cAqua);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_POL16_EMERALD_LASER_SHAFTS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.50;
  float cols = 8.0 + floor(uScale * 6.0);
  float gx = p.x * cols * 0.5;
  float cid = floor(gx + 0.5);
  float fx = gx - cid;

  float shaft = exp(-abs(fx) * 5.0) * (0.45 + 0.55 * sin(cid * 1.7 + t * 2.4));
  vec2 gf = abs(fract(vec2(p.x * 8.0, p.y * 12.0 + t * 1.2)) - 0.5);
  float gridFloor = flatStroke(min(gf.x, gf.y), 0.04) * (1.0 - smoothstep(-0.7, 0.0, p.y));
  vec3 cEmerald = mix(vec3(0.14, 1.0, 0.36), proPalette(0.32), 0.32);
  vec3 col = cEmerald * (shaft * 0.95 + gridFloor * 0.6) * (0.95 + 0.35 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_POL16_CRYSTAL_GYROSCOPE = `${COMMON_GLSL_HEADER}
float pol544_map(vec3 p, float t) {
  float d = 10.0;
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    vec3 q = rot3Y(p, t * (0.55 + fi * 0.16) + fi);
    q = rot3X(q, t * 0.42 - fi * 0.7);
    float torus = length(vec2(length(q.xy) - (0.46 + fi * 0.16), q.z)) - 0.095;
    d = min(d, torus);
  }
  return d;
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 ro = vec3(0.0, 0.0, -3.1);
  vec3 rd = normalize(vec3(p, 1.6));

  float dist = 0.0;
  bool hit = false;
  for (int i = 0; i < 56; i++) {
    float d = pol544_map(ro + rd * dist, t);
    if (d < 0.004) { hit = true; break; }
    dist += d * 0.72;
    if (dist > 7.0) break;
  }

  vec3 col = proPalette(0.46) * 0.03;
  if (hit) {
    vec3 pos = ro + rd * dist;
    vec2 e = vec2(0.005, 0.0);
    vec3 n = normalize(vec3(
      pol544_map(pos + e.xyy, t) - pol544_map(pos - e.xyy, t),
      pol544_map(pos + e.yxy, t) - pol544_map(pos - e.yxy, t),
      pol544_map(pos + e.yyx, t) - pol544_map(pos - e.yyx, t)
    ));
    col = studioShade3D(n, rd, mix(vec3(0.18, 0.84, 0.94), proPalette(0.46), 0.35), vec3(1.0), 0.96);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_POL16_NEON_BULLSEYE_TARGETS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 col = vec3(0.0);
  float w = mix(0.004, 0.012, uThickness);

  // 3x3 neighbor grid so bullseye targets never clip across tiles
  float sc = 2.2 + uScale * 1.4;
  vec2 g = p * sc + vec2(t * 0.2, -t * 0.15);
  vec2 n = floor(g);
  vec2 f = fract(g) - 0.5;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 o = vec2(float(i), float(j));
      vec2 seed = hash22(n + o);
      vec2 pos = o + (seed - 0.5) * 0.45 + 0.08 * sin(t + seed * TAU);
      float dC = length(pos - f);
      float ring = abs(fract(dC * 5.0 - t * 0.9) - 0.5);
      float mask = (1.0 - smoothstep(0.32, 0.46, dC));
      vec3 cBull = (mod(n.x + float(i) + n.y + float(j), 2.0) < 0.5) ? proPalette(0.46) : proPalette(0.84);
      col += cBull * flatStroke(ring, w * 4.0) * mask * 0.72;
    }
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_POL16_CYBER_GLITCH_X_BURST = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.52;
  vec2 sp = vec2(abs(p.x), abs(p.y));
  float w = mix(0.004, 0.014, uThickness);
  float jitter = 0.015 * step(0.82, sin(t * 7.0 + sp.y * 18.0));

  float dDia = abs(sdDiamond(p + vec2(jitter, 0.0), 0.24 + 0.08 * uScale));
  float dCross = abs(sp.x - sp.y * 1.15);
  vec3 col = renderNeonTube(dDia, w, proPalette(0.84));
  col += renderNeonTube(dCross, w * 0.9, proPalette(0.46)) * smoothstep(0.14, 0.32, length(sp));
  col *= (0.95 + 0.35 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_POL16_CHROME_PENTAGON_SHARDS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  // Warm amber horizon glow below chrome pentagon shards
  vec3 col = proPalette(0.14) * exp(-abs(p.y + 0.38) * 5.0) * 0.45;

  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    vec2 sp = (p - vec2((fi - 2.5) * 0.32, 0.22 * sin(t + fi * 1.4))) * rot2D(t * 0.5 + fi);
    float dPoly = sdHexagon(sp, 0.14 + 0.05 * hash11(fi * 7.3));
    vec3 shard = shadeBevelShape(dPoly, normalize(sp + 0.0001), 0.045, vec3(0.42, 0.46, 0.54), vec3(0.96), 0.95);
    col = mix(col, shard, flatFill(dPoly));
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_POL16_NEURO_BEAT_BAR_BURST = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.50;
  float r = length(p);
  float a = atan(p.y, p.x);

  float rays = 20.0 + floor(uComplexity * 12.0);
  float rid = floor((a + PI) / TAU * rays);
  float fA = abs(fract((a + PI) / TAU * rays) - 0.5);
  float fR = fract(r * (7.0 + uScale * 4.0) - t * 1.4) - 0.5;

  float dBar = sdRoundedBox(vec2(fR, fA), vec2(0.32, 0.24), 0.05);
  vec3 cBar = (mod(rid, 2.0) < 0.5) ? proPalette(0.84) : proPalette(0.46);
  vec3 col = cBar * flatFill(dBar) * smoothstep(0.12, 0.28, r) * (0.95 + 0.35 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_POL16_ENERGY_STREAM_SPHERE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.56;
  float r = length(p);
  float a = atan(p.y, p.x);

  float R = 0.25 + 0.08 * uScale + 0.03 * uBeatPulse;
  // Filamentos continuos unificados desde el nucleo 3D de la esfera hacia los rayos exteriores
  float rWarp = (r < R) ? (R * asin(clamp(r / R, 0.0, 0.999)) * 0.65) : r;
  float twist = a * 20.0 + rWarp * 7.5 - t * 4.2;
  float fineTwist = a * 40.0 - rWarp * 10.0 - t * 6.5;

  float rayMain = pow(0.5 + 0.5 * sin(twist), 4.0);
  float rayHarmonic = pow(0.5 + 0.5 * sin(fineTwist), 6.0);
  float outerFade = smoothstep(R * 0.72, R * 1.15, r) * (1.0 - smoothstep(0.95, 1.75, r));

  vec3 colCore = proPalette(fract(0.46 + 0.08 * sin(t * 0.6)));
  vec3 colRay = proPalette(fract(0.62 + 0.12 * sin(twist * 0.25)));
  vec3 col = colRay * (rayMain * 0.85 + rayHarmonic * 0.55) * outerFade * (1.0 + 0.45 * uBeatPulse);

  if (r <= R) {
    float z = sqrt(max(R * R - r * r, 0.0001));
    float nz = z / R;
    float fresnel = pow(1.0 - nz, 2.2);
    float coreStreams = 0.35 + 0.65 * (rayMain * 0.72 + rayHarmonic * 0.45);
    vec3 surfCol = mix(colCore, colRay, 0.45 + 0.45 * sin(twist * 0.5)) * coreStreams * (0.75 + 0.65 * nz);
    surfCol += colRay * fresnel * (1.1 + 0.6 * uBeatPulse);
    col = mix(col, surfCol, 1.0 - smoothstep(R * 0.92, R, r));
  }

  // Halo orbital y corona de energia conectada al mismo color de los rayos
  float orbitR = R * (1.32 + 0.08 * sin(t * 1.8));
  float orbitSeg = 0.35 + 0.65 * pow(0.5 + 0.5 * cos(a * 6.0 + t * 2.4), 3.0);
  col += renderNeonTube(abs(r - R), 0.008, mix(colRay, colCore, 0.5)) * (0.75 + 0.55 * uBeatPulse);
  col += renderNeonTube(abs(r - orbitR), 0.005, colRay) * orbitSeg * 0.55;

  vec3 color = proStageFinish(col, vUv);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_POL16_SACRED_SUBDIV_TRIANGLE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float w = mix(0.004, 0.011, uThickness);
  vec3 col = vec3(0.0);

  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    float s = (0.48 - fi * 0.11) * (0.8 + uScale * 0.32);
    float dTri = abs(sdEquilateralTriangle(p + vec2(0.0, -0.05), s));
    col += renderNeonTube(dTri, w, proPalette(0.46 + fi * 0.12)) * 0.85;
  }

  // Surrounding cyber chevron beacon markers
  for (int j = 0; j < 2; j++) {
    float fj = float(j);
    float sgn = (j == 0) ? -1.0 : 1.0;
    vec2 cp = vec2(p.x - sgn * 0.68, p.y + 0.08 * sin(t * 1.4 + fj));
    float dChev = abs(sdDiamond(cp, 0.085));
    col += renderNeonTube(dChev, w, proPalette(0.84 + fj * 0.1)) * 0.8;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_POL16_AMBER_CRYSTAL_SHARDS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 cAmber = mix(vec3(0.98, 0.56, 0.08), proPalette(0.14), 0.32);
  vec3 col = cAmber * 0.08;

  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    vec2 tp = (p - vec2((fi - 2.5) * 0.28, 0.22 * cos(t * 0.7 + fi))) * rot2D(t * 0.28 + fi * 0.9);
    float dTri = sdEquilateralTriangle(tp, 0.24 + 0.06 * uScale);
    vec3 shard = shadeBevelShape(dTri, normalize(tp + 0.0001), 0.065, cAmber, vec3(1.0, 0.92, 0.65), 1.0);
    col = mix(col, col * 0.4 + shard, flatFill(dTri));
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK ORG16 (552..567): MICROCOSMOS BIOLUMINISCENTE, SINAPSIS & FILAMENTOS
// ============================================================================

const SHADER_ORG16_AMORPHIC_SPIKES_CHROME = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float r = length(p);
  float a = atan(p.y, p.x);

  float spikes = 0.22 + 0.22 * pow(max(0.5 + 0.5 * sin(a * (14.0 + floor(uComplexity * 10.0)) + t * 2.0), 0.0001), 4.0);
  float coreMask = smoothstep(spikes + 0.04, spikes - 0.04, r);
  vec3 cChrome = vec3(0.75, 0.80, 0.88) * (0.4 + 0.6 * cos(a * 14.0 + t * 2.0));

  float ringD = abs(r - (0.36 + 0.08 * sin(a * 4.0 - t * 2.5)));
  vec3 ribbons = renderNeonTube(ringD, 0.006, proPalette(0.90)) + renderNeonTube(abs(ringD - 0.06), 0.005, proPalette(0.46));
  vec3 col = cChrome * coreMask + ribbons;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ORG16_DELICATE_BIOLUM_FLOWER = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float R = 0.34 + 0.1 * uScale;
  float r = length(p);
  float a = atan(p.y, p.x);

  float cilia = pow(max(0.5 + 0.5 * cos(a * 22.0 + sin(r * 12.0 - t * 2.2)), 0.0001), 5.0);
  float petalGlow = exp(-max(r - R, 0.0) * 6.5) * cilia;
  float orb = smoothstep(R + 0.03, R * 0.3, r) * (0.4 + 0.6 * fbm2D(p * 6.0 + t * 0.4));

  vec3 cBio = mix(proPalette(0.46), proPalette(0.80), smoothstep(R * 0.5, R + 0.2, r));
  vec3 col = cBio * (orb * 1.1 + petalGlow * 1.3) * (0.95 + 0.3 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ORG16_NEURAL_SYNAPSE_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  vec2 sp = vec2(abs(p.x), abs(p.y));
  vec3 col = proPalette(0.86) * 0.04;
  float w = mix(0.003, 0.009, uThickness);

  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float yCurve = 0.12 * fi + 0.14 * sin(sp.x * 5.0 - t * 2.2 + fi * 0.8);
    float dAxon = abs(sp.y - yCurve);
    float sparkPos = fract(sp.x * 1.4 - t * 0.8 + fi * 0.19);
    float spark = exp(-abs(sparkPos - 0.5) * 18.0);
    col += renderNeonTube(dAxon, w, proPalette(0.14 + fi * 0.12)) * (0.45 + 0.9 * spark);
  }
  col += proPalette(0.14) * exp(-length(p) * 8.0) * (0.85 + 0.4 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ORG16_GOLDEN_AXON_IMPULSES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.52;
  vec2 qp = p * rot2D(0.65);
  float dens = 4.0 + floor(uScale * 4.0);
  float lineIdx = floor(qp.y * dens);
  float fY = fract(qp.y * dens) - 0.5;
  float wave = 0.18 * sin(qp.x * 4.0 + lineIdx * 1.3);
  float dPath = abs(fY - wave);

  float pulse = exp(-abs(fract(qp.x * 0.65 - t * 0.9 + hash11(lineIdx) * 3.0) - 0.5) * 16.0);
  vec3 cGold = mix(vec3(1.0, 0.72, 0.16), proPalette(0.14), 0.3);
  vec3 col = renderNeonTube(dPath, mix(0.02, 0.055, uThickness), cGold) * (0.28 + 1.15 * pulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ORG16_CELLULAR_CORE_LOOPS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float R = 0.28 + 0.08 * uScale;
  float r = length(p);
  vec3 col = vec3(0.0);

  // Magnetic field ribbon loops flanking core
  for (int side = 0; side < 2; side++) {
    float sgn = (side == 0) ? -1.0 : 1.0;
    vec2 lp = vec2((p.x - sgn * 0.52) * 1.4, p.y);
    float dLoop = abs(length(lp) - 0.34);
    col += renderNeonTube(dLoop, 0.008, proPalette(0.46)) * 0.65;
  }

  if (r <= R) {
    float z = sqrt(max(R * R - r * r, 0.0001));
    vec3 n = normalize(vec3(p, z));
    float bumps = 0.5 + 0.5 * sin(n.x * 16.0 + t) * cos(n.y * 16.0 - t);
    col = studioShade3D(n, vec3(0.0, 0.0, -1.0), mix(proPalette(0.84), proPalette(0.14), bumps), vec3(0.95), 0.95);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ORG16_WHITE_RIBBON_CAGE = `${COMMON_GLSL_HEADER}
float org557_map(vec3 p, float t) {
  vec3 q = rot3Y(p, t * 0.45);
  float d = 10.0;
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    vec3 qp = rot3X(q, fi * 1.047 + sin(q.x * 2.2 + t));
    float hoop = abs(length(qp.xy) - (0.58 + fi * 0.08)) - 0.04;
    d = min(d, max(hoop, abs(qp.z) - 0.14));
  }
  return d;
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 ro = vec3(0.0, 0.0, -3.1);
  vec3 rd = normalize(vec3(p, 1.6));

  float dist = 0.0;
  bool hit = false;
  for (int i = 0; i < 56; i++) {
    float d = org557_map(ro + rd * dist, t);
    if (d < 0.004) { hit = true; break; }
    dist += d * 0.68;
    if (dist > 7.0) break;
  }

  vec3 col = vec3(0.04, 0.06, 0.10);
  if (hit) {
    vec3 pos = ro + rd * dist;
    vec2 e = vec2(0.005, 0.0);
    vec3 n = normalize(vec3(
      org557_map(pos + e.xyy, t) - org557_map(pos - e.xyy, t),
      org557_map(pos + e.yxy, t) - org557_map(pos - e.yxy, t),
      org557_map(pos + e.yyx, t) - org557_map(pos - e.yyx, t)
    ));
    col = studioShade3D(n, rd, vec3(0.86, 0.89, 0.94), proPalette(0.46) * 0.4, 0.95);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ORG16_FIERY_TURBINE_RIBBONS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.50;
  float r = length(p);
  float a = atan(p.y, p.x);

  float coil = a * 3.0 + r * (5.5 + uScale * 3.0) - t * 2.2;
  float rib = pow(max(0.5 + 0.5 * sin(coil), 0.0001), 2.4);
  float sparks = pow(max(hash21(floor(p * 32.0 + vec2(t * 2.0))), 0.0001), 16.0);
  vec3 cFire = mix(vec3(0.98, 0.32, 0.04), vec3(1.0, 0.86, 0.28), rib);
  vec3 col = mix(cFire, proPalette(0.12), 0.25) * rib * (1.0 - smoothstep(0.1, 1.2, r)) + vec3(1.0, 0.8, 0.4) * sparks;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ORG16_ALIEN_BIOLUM_CORAL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec2 uv = p * (3.2 + uScale * 2.2) + vec2(t * 0.25, -t * 0.18);
  float web = abs(snoise2D(uv) + 0.5 * snoise2D(uv * 2.1 + t * 0.3));
  float ridge = (1.0 - smoothstep(0.04, 0.32, web));
  float pores = smoothstep(0.08, 0.28, web);

  vec3 cTeal = mix(vec3(0.14, 0.92, 0.72), proPalette(0.84), 0.35 * sin(web * 8.0 + t));
  vec3 col = cTeal * ridge * (0.45 + 0.75 * pores) * (0.95 + 0.3 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ORG16_CHROME_TUBE_LABYRINTH = `${COMMON_GLSL_HEADER}
float org560_map(vec3 p, float t) {
  vec3 q = p + vec3(sin(p.z * 0.8 + t), cos(p.z * 0.7 - t), 0.0) * 0.35;
  float d1 = length(vec2(length(q.xy) - 0.52, sin(q.z * 2.0 + atan(q.y, q.x) * 3.0) * 0.25)) - 0.095;
  return d1 * 0.65;
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 ro = vec3(0.0, 0.0, t * 1.2);
  vec3 rd = normalize(vec3(p, 1.45));

  float dist = 0.0;
  bool hit = false;
  for (int i = 0; i < 56; i++) {
    float d = org560_map(ro + rd * dist, t);
    if (d < 0.004) { hit = true; break; }
    dist += d * 0.7;
    if (dist > 12.0) break;
  }

  vec3 col = proPalette(0.46) * 0.03;
  if (hit) {
    vec3 pos = ro + rd * dist;
    vec2 e = vec2(0.006, 0.0);
    vec3 n = normalize(vec3(
      org560_map(pos + e.xyy, t) - org560_map(pos - e.xyy, t),
      org560_map(pos + e.yxy, t) - org560_map(pos - e.yxy, t),
      org560_map(pos + e.yyx, t) - org560_map(pos - e.yyx, t)
    ));
    col = mix(col, studioShade3D(n, rd, vec3(0.76, 0.80, 0.88), proPalette(0.48), 0.95), exp(-dist * 0.14));
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ORG16_CRIMSON_THORN_FOREST = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float thorns = 10.0 + floor(uScale * 8.0);
  float tx = p.x * thorns * 0.5;
  float tid = floor(tx + 0.5);
  float fx = tx - tid;

  float hThorn = -0.15 + 0.55 * hash11(tid * 11.7) + 0.12 * sin(t * 1.4 + tid);
  float wThorn = max(0.01, (hThorn - p.y) * 0.45);
  float dThorn = abs(fx) - wThorn;
  float mask = flatFill(dThorn) * step(p.y, hThorn);
  float underGlow = exp(-max(p.y + 0.55, 0.0) * 3.5);

  vec3 cCrimson = mix(vec3(0.92, 0.10, 0.14), proPalette(0.90), 0.3);
  vec3 col = cCrimson * (underGlow * 0.55 + mask * (0.25 + 0.75 * abs(fx) / max(wThorn, 0.01) * underGlow));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ORG16_ZEBRA_RIBBON_FLARE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float curve = sin(p.x * 3.2 - t * 1.4) * 0.25;
  float stripe = smoothstep(-0.15, 0.15, sin((p.y - curve) * (14.0 + uScale * 10.0)));
  vec3 ribbon = mix(vec3(0.06, 0.07, 0.10), vec3(0.92, 0.94, 0.98), stripe) * (1.0 - smoothstep(0.12, 0.55, abs(p.y - curve)));

  vec2 flarePos = vec2(-0.22 * cos(t * 0.7), 0.18);
  vec3 flare = mix(vec3(1.0, 0.28, 0.68), proPalette(0.84), 0.35) * exp(-length(p - flarePos) * 4.5) * (0.85 + 0.4 * uBeatPulse);
  vec3 col = ribbon + flare;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ORG16_GOLD_BEAD_VORTEX = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = max(length(p), 0.05);
  float a = atan(p.y, p.x);

  float rings = 12.0 + floor(uScale * 8.0);
  vec2 g = vec2(r * rings - t * 1.6, (a + PI) / TAU * 32.0 + sin(r * 6.0) * 1.5);
  vec2 f = fract(g) - 0.5;
  float dBead = sdCircle(f, 0.36);
  vec3 gold = mix(vec3(0.92, 0.54, 0.14), proPalette(0.14), 0.32);
  vec3 col = shadeBevelShape(dBead, normalize(f + 0.0001), 0.24, gold, vec3(1.0, 0.88, 0.55), 0.95) * smoothstep(0.08, 0.3, r);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ORG16_ELECTRIC_FILIGREE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  vec2 sp = vec2(abs(p.x), abs(p.y));
  float w = mix(0.003, 0.009, uThickness);
  vec3 col = vec3(0.0);

  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float curve = 0.28 * sin(sp.x * (4.0 + fi) + t * (1.2 + fi * 0.2)) * cos(sp.y * 3.5 - t);
    float dFil = abs(sp.y - 0.12 * fi - curve);
    col += renderNeonTube(dFil, w, proPalette(0.76 + fi * 0.06)) * 0.48;
  }
  col += proPalette(0.84) * exp(-length(p) * 7.0) * 0.55;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ORG16_LASER_DIAMOND_MESH = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float dens = 4.0 + floor(uScale * 6.0);
  vec2 dp = vec2(p.x + p.y, p.x - p.y) * dens * 0.5;
  vec2 f = abs(fract(dp + vec2(t * 0.3, -t * 0.25)) - 0.5);
  float dWire = min(f.x, f.y);
  float w = mix(0.02, 0.06, uThickness);
  vec3 col = renderNeonTube(dWire, w, mix(proPalette(0.82), proPalette(0.68), 0.4)) * (0.9 + 0.3 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ORG16_HORIZ_PULSAR_BEAM = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.54;
  vec3 col = vec3(0.0);
  float w = mix(0.004, 0.012, uThickness);

  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float amp = (0.04 + 0.04 * fi) * (0.6 + uBeatPulse);
    float yCurve = amp * sin(p.x * (5.0 + fi * 2.0) - t * (3.5 + fi * 0.8));
    col += renderNeonTube(abs(p.y - yCurve), w * 0.7, proPalette(0.46 + fi * 0.08)) * 0.55;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ORG16_STRIPED_VORTEX_RIBS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float r = length(p);
  float a = atan(p.y, p.x);

  float ribs = r * (10.0 + uScale * 6.0) - 0.5 * cos(a * 4.0) - t * 1.4;
  float fRib = fract(ribs) - 0.5;
  float band = (1.0 - smoothstep(0.12, 0.42, abs(fRib)));
  float shade = 0.5 + 0.5 * sin(a * 12.0 + t * 1.2);
  vec3 cRib = mix(vec3(0.76, 0.80, 0.86), proPalette(0.46), 0.25);
  vec3 col = cRib * band * (0.45 + 0.65 * shade) * smoothstep(0.05, 0.26, r);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

export const EXTRA_SHADERS_POL_ORG = [
  // BANK POL16 (536..551)
  SHADER_POL16_CYBER_CUBE_PLASMA,
  SHADER_POL16_GEODESIC_WIRE_SPHERE,
  SHADER_POL16_SACRED_GOLD_STAR_WIRE,
  SHADER_POL16_TWIN_TRIANGLES_CRYSTAL,
  SHADER_POL16_SPLASH_NEON_RING,
  SHADER_POL16_BOX_BOOST_GOLD_VORTEX,
  SHADER_POL16_HYPERCUBE_VOXEL_CYAN,
  SHADER_POL16_EMERALD_LASER_SHAFTS,
  SHADER_POL16_CRYSTAL_GYROSCOPE,
  SHADER_POL16_NEON_BULLSEYE_TARGETS,
  SHADER_POL16_CYBER_GLITCH_X_BURST,
  SHADER_POL16_CHROME_PENTAGON_SHARDS,
  SHADER_POL16_NEURO_BEAT_BAR_BURST,
  SHADER_POL16_ENERGY_STREAM_SPHERE,
  SHADER_POL16_SACRED_SUBDIV_TRIANGLE,
  SHADER_POL16_AMBER_CRYSTAL_SHARDS,
  // BANK ORG16 (552..567)
  SHADER_ORG16_AMORPHIC_SPIKES_CHROME,
  SHADER_ORG16_DELICATE_BIOLUM_FLOWER,
  SHADER_ORG16_NEURAL_SYNAPSE_3D,
  SHADER_ORG16_GOLDEN_AXON_IMPULSES,
  SHADER_ORG16_CELLULAR_CORE_LOOPS,
  SHADER_ORG16_WHITE_RIBBON_CAGE,
  SHADER_ORG16_FIERY_TURBINE_RIBBONS,
  SHADER_ORG16_ALIEN_BIOLUM_CORAL,
  SHADER_ORG16_CHROME_TUBE_LABYRINTH,
  SHADER_ORG16_CRIMSON_THORN_FOREST,
  SHADER_ORG16_ZEBRA_RIBBON_FLARE,
  SHADER_ORG16_GOLD_BEAD_VORTEX,
  SHADER_ORG16_ELECTRIC_FILIGREE,
  SHADER_ORG16_LASER_DIAMOND_MESH,
  SHADER_ORG16_HORIZ_PULSAR_BEAM,
  SHADER_ORG16_STRIPED_VORTEX_RIBS
];
