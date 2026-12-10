/**
 * AETHER-VJ: Extra Shaders Pack 4 — Banks AC..AE (Indices 224..247)
 *   - BANK AC (224..231) [STG]: Láseres Club, Moving Heads, PCB & Skyline 3D
 *   - BANK AD (232..239) [DSC]: Bola Disco LED 3D, Puntos & Nube Bokeh/Sparks
 *   - BANK AE (240..247) [VTX]: Plasma, Fuego Pyro, Geometría Sagrada & Gobos
 */

import { COMMON_GLSL_HEADER } from './common.glsl.js';

// ============================================================================
// BANK AC (224..231) [STG]: LÁSERES CLUB, MOVING HEADS, PCB & SKYLINE 3D
// ============================================================================

const SHADER_STG_SKYWARD_LASERS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  vec3 col = vec3(0.0);

  // Atmospheric stage haze near emitter floor
  float hazeNoise = 0.5 + 0.5 * proFbm(vec2(p.x * 1.8 - t * 0.15, p.y * 2.2 - t * 0.25));
  float haze = smoothstep(0.9, -0.95, p.y) * hazeNoise * 0.22;

  const int EMITTERS = 4;
  float beamCount = 5.0 + floor(uComplexity * 6.0);
  float beamSharp = mix(75.0, 28.0, uThickness);

  for (int e = 0; e < EMITTERS; e++) {
    float fe = float(e);
    float ex = mix(-0.95, 0.95, fe / float(EMITTERS - 1));
    vec2 src = vec2(ex, -0.92);
    vec2 d = p - src;
    float dist = length(d);
    float ang = atan(d.y, d.x);
    float sweep = sin(t * (0.75 + fe * 0.17) + fe * 1.4) * (0.35 + 0.25 * uChaos);
    float fan = abs(fract((ang + sweep) * beamCount / PI) - 0.5);

    float ray = exp(-fan * beamSharp * (0.4 + dist * 0.5)) * smoothstep(0.02, 0.18, d.y + 0.1);
    float srcHot = exp(-dist * 12.0) * 0.85;
    float fanVol = exp(-fan * 6.5) * haze * 1.6;

    vec3 cLaser = proPalette(fract(fe * 0.24 + 0.14));
    col += cLaser * (ray * (0.85 + 0.35 * uBeatPulse) + srcHot + fanVol) * exp(-dist * 0.38);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_STG_MOVING_HEADS_RIG = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.50;
  vec3 col = vec3(0.0);

  float cols = 5.0 + floor(uScale * 3.0);
  float rows = 3.0;
  float beamLen = mix(0.65, 1.45, uComplexity);
  float beamW = mix(0.018, 0.055, uThickness);

  for (int r = 0; r < 3; r++) {
    float fr = float(r);
    float py = mix(0.58, -0.58, fr / max(rows - 1.0, 1.0));
    for (int c = 0; c < 8; c++) {
      float fc = float(c);
      if (fc >= cols) break;
      float px = mix(-1.15, 1.15, fc / max(cols - 1.0, 1.0));
      vec2 headPos = vec2(px, py);

      // Moving-head fixture housing + lens
      float dHead = length(p - headPos);
      float housing = smoothstep(0.085, 0.068, dHead);
      float lens = smoothstep(0.048, 0.018, dHead);

      // Volumetric beam angle synced to beat & phase
      float aim = -PI * 0.5 + sin(t * 1.25 + fc * 0.65 + fr * 1.1) * (0.55 + uChaos * 0.35);
      vec2 dir = vec2(cos(aim), sin(aim));
      vec2 rel = p - headPos;
      float proj = dot(rel, dir);
      float perp = abs(rel.x * (-dir.y) + rel.y * dir.x);
      float coneW = beamW + max(proj, 0.0) * 0.085;
      float beam = step(0.0, proj) * exp(-perp / max(coneW, 0.005)) * smoothstep(beamLen, 0.04, proj);

      float activeGate = 0.55 + 0.45 * sin(t * 2.2 + fc * 1.3 - fr * 0.8);
      vec3 cBeam = proPalette(fract(fr * 0.28 + fc * 0.08 + 0.12));

      col += vec3(0.14, 0.16, 0.22) * housing * (1.0 - lens);
      col += mix(cBeam, vec3(1.0), 0.45) * lens * (0.75 + 0.45 * uBeatPulse) * activeGate;
      col += cBeam * beam * 0.48 * activeGate * (0.8 + 0.35 * uBeatPulse);
    }
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_STG_DUAL_LASER_X = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 col = vec3(0.0);

  vec2 ap = abs(p * rot2D(sin(t * 0.22) * 0.14));
  float slope = mix(0.48, 0.85, uScale);
  float dMain = abs(ap.y - ap.x * slope) / sqrt(1.0 + slope * slope);

  float w = mix(0.004, 0.022, uThickness);
  float mainBeam = flatStroke(dMain, w) + exp(-dMain * 26.0) * 0.65;

  // Crisp parallel echo laser blades
  int echoes = 2 + int(uComplexity * 3.0);
  float echoSum = 0.0;
  for (int i = 1; i <= 5; i++) {
    if (i > echoes) break;
    float fi = float(i);
    float off = fi * 0.12 + 0.04 * sin(t * 1.1 + fi);
    float dEcho = abs(dMain - off);
    echoSum += (flatStroke(dEcho, w * 0.42) + exp(-dEcho * 45.0) * 0.35) / (0.6 + fi * 0.45);
  }

  vec3 c1 = proPalette(0.18 + 0.06 * sin(t * 0.4));
  vec3 c2 = proPalette(0.68);
  col = mix(c1, vec3(1.0), 0.35) * mainBeam * (0.95 + 0.30 * uBeatPulse) + c2 * echoSum * 0.78;
  col += c1 * exp(-length(p) * 4.5) * 0.42;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_STG_EQ_CROSS_GODRAYS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  vec3 col = vec3(0.0);

  // Volumetric radial god rays behind the EQ cross
  float r = length(p);
  float a = atan(p.y, p.x);
  float rayFreq = 18.0 + floor(uComplexity * 18.0);
  float rays = pow(max(0.5 + 0.5 * cos(a * rayFreq + sin(t * 0.5) * 1.4), 0.0001), 3.0);
  float rayEnv = exp(-r * 1.15) * (0.45 + 0.35 * uBeatPulse);
  col += proPalette(0.58) * rays * rayEnv * 0.85;

  // Central cross-shaped 3D equalizer grid
  vec2 qp = p * rot2D(0.785398 + sin(t * 0.25) * 0.12);
  float gridSz = mix(7.0, 13.0, uScale);
  vec2 gp = qp * gridSz;
  vec2 cid = floor(gp + 0.5);
  vec2 f = gp - cid;

  float crossBound = min(
    sdBox2D(cid / gridSz, vec2(0.72, 0.20)),
    sdBox2D(cid / gridSz, vec2(0.20, 0.72))
  );
  if (crossBound < 0.05) {
    float eqWave = 0.5 + 0.5 * sin(length(cid) * 0.8 - t * 3.2 + hash21(cid) * 1.5);
    float dCell = sdBox2D(f, vec2(0.38 * (0.55 + 0.45 * eqWave)));
    vec2 eps = vec2(0.01, 0.0);
    vec2 grad = vec2(
      sdBox2D(f + eps.xy, vec2(0.38)) - sdBox2D(f - eps.xy, vec2(0.38)),
      sdBox2D(f + eps.yx, vec2(0.38)) - sdBox2D(f - eps.yx, vec2(0.38))
    );
    vec3 cCell = proPalette(fract(0.14 + eqWave * 0.55));
    vec3 cRim = proPalette(0.82);
    vec3 blk = shadeBevelShape(dCell, grad, 0.12, cCell, cRim, 0.85);
    vec3 neon = renderNeonTube(dCell, mix(0.015, 0.045, uThickness), cRim);
    col = mix(col, blk + neon * 0.55, flatFill(dCell));
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_STG_MEGAPIXEL_X_WALL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;

  float density = mix(14.0, 34.0, uScale);
  vec2 gp = p * density;
  vec2 cid = floor(gp + 0.5);
  vec2 f = gp - cid;
  vec2 cellUV = cid / density;

  // X-shaped symmetric stage flash + diagonal sweep waves
  float diag1 = abs(cellUV.x - cellUV.y);
  float diag2 = abs(cellUV.x + cellUV.y);
  float xGlow = exp(-min(diag1, diag2) * (3.2 + 2.5 * uComplexity));
  float sweep = 0.5 + 0.5 * sin((abs(cellUV.x) + abs(cellUV.y)) * 5.0 - t * 2.8);
  float ledEnergy = clamp(xGlow * 0.78 + sweep * 0.45 + uBeatPulse * 0.25, 0.04, 1.15);

  float pxSize = mix(0.24, 0.42, uThickness);
  float dPix = sdRoundedBox(f, vec2(pxSize), 0.08);
  float pixMask = flatFill(dPix);
  float pixGlow = exp(-max(dPix, 0.0) * 6.0) * 0.32;

  vec3 cLed = mix(proPalette(0.18 + sweep * 0.35), proPalette(0.75), xGlow);
  vec3 col = cLed * (pixMask + pixGlow) * ledEnergy;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_STG_CYBER_PCB_CIRCUIT = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  vec3 col = vec3(0.0);

  float gridN = mix(4.0, 9.0, uScale);
  vec2 gp = p * gridN + vec2(t * 0.35, 0.0);
  vec2 cid = floor(gp);
  vec2 f = fract(gp) - 0.5;
  float h = hash21(cid);

  // Orthogonal & 45-degree PCB traces
  float traceW = mix(0.025, 0.075, uThickness);
  float dTrace = (h < 0.35)
    ? abs(f.x) - traceW
    : ((h < 0.70) ? abs(f.y) - traceW : min(abs(f.x - f.y) * 0.7071, abs(f.x)) - traceW);
  float traceMask = flatFill(dTrace);

  // SMD pads / metallic blocks on selected cells
  float padMask = 0.0;
  vec3 padLit = vec3(0.0);
  if (h > 0.76) {
    float dPad = sdRoundedBox(f, vec2(0.28, 0.18), 0.04);
    vec2 eps = vec2(0.01, 0.0);
    vec2 grad = vec2(
      sdRoundedBox(f + eps.xy, vec2(0.28, 0.18), 0.04) - sdRoundedBox(f - eps.xy, vec2(0.28, 0.18), 0.04),
      sdRoundedBox(f + eps.yx, vec2(0.28, 0.18), 0.04) - sdRoundedBox(f - eps.yx, vec2(0.28, 0.18), 0.04)
    );
    padMask = flatFill(dPad);
    padLit = shadeBevelShape(dPad, grad, 0.08, proPalette(0.18), proPalette(0.68), 0.9);
  }

  // Data packet pulse traveling along tracks
  float packet = smoothstep(0.18, 0.0, abs(fract(cid.x * 0.17 + cid.y * 0.23 - t * 1.15) - 0.5));
  float viaDot = smoothstep(0.12, 0.06, length(f));

  vec3 cTrace = proPalette(0.16 + h * 0.35);
  vec3 cData = proPalette(0.74);
  col = cTrace * traceMask * (0.45 + 0.55 * packet)
      + cData * viaDot * (0.45 + 0.45 * uBeatPulse)
      + padLit;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_STG_MINIMAL_CURVED_RIBS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.38;
  vec3 col = vec3(0.0);

  // Subtle cylindrical perspective curvature on vertical neon ribs
  float numRibs = 5.0 + floor(uComplexity * 7.0);
  float curveX = p.x * (1.0 - 0.24 * p.y * p.y * mix(0.6, 1.4, uScale));
  float coord = curveX * numRibs * 0.5 + sin(t * 0.45) * 0.35;
  float ribId = floor(coord + 0.5);
  float dRib = abs(coord - ribId);

  float w = mix(0.025, 0.11, uThickness);
  float bar = smoothstep(w, w * 0.18, dRib);
  float aura = exp(-dRib * 12.0) * 0.48;
  float pulse = 0.55 + 0.45 * sin(ribId * 0.75 - t * 1.6);

  vec3 c1 = proPalette(fract(abs(ribId) * 0.14 + 0.15));
  vec3 c2 = mix(c1, vec3(1.0), 0.35);
  col = (c1 * aura + c2 * bar) * pulse * (0.85 + 0.25 * uBeatPulse);
  // Subtle dark floor/ceiling edge fade for stage look
  col *= smoothstep(1.05, 0.25, abs(p.y));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_STG_WIREFRAME_SKYLINE_3D = `${COMMON_GLSL_HEADER}
float stg231_map(vec3 p, float t, out vec2 bId, out float bH) {
  float sz = mix(1.45, 0.95, uScale);
  vec2 g = p.xz / sz;
  bId = floor(g + 0.5);
  vec2 loc = (g - bId) * sz;
  float street = step(0.18, abs(bId.x)); // clear central avenue for camera flight
  float rnd = hash21(bId);
  bH = (0.4 + rnd * 2.2) * street * mix(0.65, 1.25, uComplexity);
  float dTower = sdRoundBox3D(vec3(loc.x, p.y - bH * 0.5 + 0.6, loc.y), vec3(sz * 0.32, max(0.05, bH * 0.5), sz * 0.32), 0.02);
  float dFloor = p.y + 0.6;
  return min(dTower, dFloor);
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 ro = vec3(sin(t * 0.22) * 0.25, 1.15 + sin(t * 0.35) * 0.15, t * 2.4);
  vec3 rd = normalize(vec3(p.x, p.y - 0.18, 1.45));

  float dist = 0.0;
  bool hit = false;
  vec2 bid = vec2(0.0);
  float bh = 0.0;
  for (int i = 0; i < 64; i++) {
    float d = stg231_map(ro + rd * dist, t, bid, bh);
    if (d < 0.004) { hit = true; break; }
    dist += d * 0.72;
    if (dist > 20.0) break;
  }

  vec3 col = proPalette(0.65) * exp(-abs(p.y - 0.12) * 5.0) * 0.38;
  if (hit) {
    vec3 pos = ro + rd * dist;
    float sz = mix(1.45, 0.95, uScale);
    vec2 gPos = fract(pos.xz / sz + 0.5) - 0.5;
    float gridXZ = max(smoothstep(0.04, 0.01, abs(abs(gPos.x) - 0.32)), smoothstep(0.04, 0.01, abs(abs(gPos.y) - 0.32)));
    float gridY = smoothstep(0.05, 0.01, abs(fract(pos.y * 3.0) - 0.5));
    float wire = max(gridXZ, gridY * step(-0.55, pos.y));
    vec3 cWire = mix(proPalette(0.22), proPalette(0.75), clamp(bh * 0.45, 0.0, 1.0));
    float fog = exp(-dist * 0.095);
    col = mix(col, cWire * (0.18 + 1.05 * wire) * (0.85 + 0.3 * uBeatPulse), fog);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK AD (232..239) [DSC]: BOLA DISCO LED 3D, PUNTOS & NUBE BOKEH/SPARKS
// ============================================================================

const SHADER_DSC_DISCOBALL_LED_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 col = vec3(0.0);

  float rad = mix(0.45, 0.78, uScale);
  float r = length(p);

  // Radial disco laser rays shooting outward from the sphere
  float a = atan(p.y, p.x);
  float rays = pow(max(0.5 + 0.5 * cos(a * (14.0 + floor(uComplexity * 10.0)) - t * 1.4), 0.0001), 6.0);
  float rayOut = rays * smoothstep(rad * 0.85, rad * 1.1, r) * exp(-(r - rad) * 2.2);
  col += proPalette(fract(a / TAU + t * 0.1)) * rayOut * (0.65 + 0.35 * uBeatPulse);

  // 3D sphere dot-matrix surface
  if (r < rad) {
    float z = sqrt(max(rad * rad - r * r, 0.0001));
    vec3 n = normalize(vec3(p, z));
    vec3 nRot = rot3Y(rot3X(n, 0.32), t * 0.85);
    float lon = atan(nRot.z, nRot.x);
    float lat = asin(clamp(nRot.y, -0.999, 0.999));

    float segLon = 24.0 + floor(uComplexity * 16.0);
    float segLat = 14.0 + floor(uComplexity * 10.0);
    vec2 cell = vec2(lon * segLon / TAU, lat * segLat / PI);
    vec2 f = fract(cell) - 0.5;
    float dDot = length(f);
    float dotMask = smoothstep(mix(0.32, 0.46, uThickness), 0.12, dDot);

    // Diagonal rainbow/palette color stripes wrapping around sphere
    float stripe = fract((lon / TAU) * 2.0 + (lat / PI) * 2.5 - t * 0.45);
    float stripeWave = smoothstep(0.15, 0.85, 0.5 + 0.5 * sin(stripe * TAU * 2.0));
    float spec = pow(max(dot(n, normalize(vec3(-0.45, 0.65, 0.75))), 0.0001), 18.0);

    vec3 cDot = proPalette(stripe);
    col = cDot * dotMask * (0.45 + 0.75 * stripeWave) * (0.45 + 0.65 * n.z);
    col += mix(cDot, vec3(1.0), 0.65) * spec * dotMask * 0.85;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DSC_SINE_DOT_RIBBONS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 col = vec3(0.0);

  // Two overlapping 3D sinusoidal dot-matrix ribbons
  float rows = 9.0 + floor(uComplexity * 7.0);
  float dotFreq = mix(14.0, 28.0, uScale);
  float dotSize = mix(0.008, 0.024, uThickness);

  for (int w = 0; w < 2; w++) {
    float fw = float(w);
    float dir = (w == 0) ? 1.0 : -1.0;
    for (int i = 0; i < 16; i++) {
      float fi = float(i);
      if (fi >= rows) break;
      float normI = fi / max(rows - 1.0, 1.0);
      float phase = p.x * (2.1 + fw * 0.6) - t * 1.15 * dir + normI * 1.4;
      float yCurve = sin(phase) * (0.38 + 0.16 * sin(t * 0.5 + normI * 2.0)) + (normI - 0.5) * 0.35 * cos(p.x * 1.2 + t * 0.6);

      float xStep = 1.0 / dotFreq;
      float xSnap = floor(p.x / xStep + 0.5) * xStep;
      float ySnap = sin(xSnap * (2.1 + fw * 0.6) - t * 1.15 * dir + normI * 1.4) * (0.38 + 0.16 * sin(t * 0.5 + normI * 2.0))
                  + (normI - 0.5) * 0.35 * cos(xSnap * 1.2 + t * 0.6);

      float d = length(p - vec2(xSnap, ySnap));
      float dotGlow = smoothstep(dotSize, dotSize * 0.25, d) + exp(-d * 65.0) * 0.25;
      vec3 c = proPalette(fract(normI * 0.65 + fw * 0.45 + 0.1));
      col += c * dotGlow * (0.55 + 0.25 * uBeatPulse);
    }
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DSC_EQ_DOTS_HORIZON = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 col = vec3(0.0);

  // Perspective wave field of glowing LED pearls
  const int DEPTH_ROWS = 14;
  float cols = mix(14.0, 26.0, uScale);
  for (int zIdx = 0; zIdx < DEPTH_ROWS; zIdx++) {
    float fz = float(zIdx);
    float zNorm = fz / float(DEPTH_ROWS - 1);
    float persp = mix(0.32, 1.15, zNorm);
    float baseY = mix(0.55, -0.68, zNorm);

    float rowX = p.x / persp;
    float colId = floor(rowX * cols * 0.5 + 0.5);
    float snapX = (colId / (cols * 0.5)) * persp;

    float wave = sin(colId * 0.35 - t * 2.1 + fz * 0.45) * 0.22 + cos(colId * 0.22 + fz * 0.6 - t * 1.4) * 0.14;
    float yDot = baseY + wave * persp * (0.75 + 0.45 * uComplexity);

    float d = length(p - vec2(snapX, yDot));
    float sz = mix(0.008, 0.026, uThickness) * persp;
    float pearl = smoothstep(sz, sz * 0.2, d) + exp(-d / max(sz * 1.6, 0.004)) * 0.42;

    vec3 cPearl = proPalette(fract(zNorm * 0.55 + wave * 0.8 + 0.15));
    col += cPearl * pearl * (0.45 + 0.65 * zNorm) * (0.85 + 0.3 * uBeatPulse);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DSC_CYBER_RING_PLANES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  vec3 col = vec3(0.0);

  float ay = max(abs(p.y), 0.028);
  float depth = 1.0 / ay + t * 2.2;
  vec2 g = vec2(p.x / ay * mix(1.8, 3.8, uScale), depth * mix(1.4, 2.8, uScale));

  vec2 cid = floor(g);
  vec2 f = fract(g) - 0.5;
  float h = hash21(cid);

  float activeCell = step(0.45 - uComplexity * 0.28, h);
  float dRing = abs(length(f) - 0.30) - mix(0.04, 0.11, uThickness);
  float ring = flatFill(dRing) * activeCell;
  float blink = 0.5 + 0.5 * sin(h * TAU + t * 3.2);
  float fog = smoothstep(0.02, 0.28, ay);

  vec3 cRing = proPalette(fract(h * 0.75 + 0.15));
  col = cRing * ring * (0.45 + 0.65 * blink) * fog * (0.85 + 0.25 * uBeatPulse);
  col += proPalette(0.65) * exp(-abs(p.y) * 24.0) * 0.35;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DSC_CURVED_LED_BARS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.45;
  vec3 col = vec3(0.0);

  // Curved cylindrical 3D LED strip wall
  float cylR = max(0.35, 1.1 - p.x * p.x * 0.32);
  vec2 q = vec2(p.x, p.y / cylR);
  float cols = mix(6.0, 14.0, uScale);
  float rows = mix(10.0, 22.0, uComplexity);

  vec2 gp = vec2(q.x * cols, q.y * rows);
  vec2 cid = floor(gp + 0.5);
  vec2 f = gp - cid;

  float barW = mix(0.24, 0.42, uThickness);
  float dBar = sdRoundedBox(f, vec2(0.42, barW), 0.08);
  float barMask = flatFill(dBar);

  float wave = 0.5 + 0.5 * sin(cid.y * 0.45 - t * 2.4 + abs(cid.x) * 0.55);
  float chaser = smoothstep(0.35, 0.98, wave);
  float edgeCyl = smoothstep(1.35, 0.15, abs(p.x));

  vec3 cLed = proPalette(fract(abs(cid.x) * 0.12 + wave * 0.35 + 0.1));
  col = cLed * barMask * (0.25 + 0.95 * chaser) * edgeCyl * (0.85 + 0.25 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DSC_NUCLEAR_RING_SPHERE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 col = vec3(0.0);

  // Outer concentric neon hexagons
  float hexScale = mix(0.55, 0.88, uScale);
  for (int h = 0; h < 2; h++) {
    float fh = float(h);
    float dHex = sdHexagon(p * rot2D(t * 0.15 * (h == 0 ? 1.0 : -1.0)), hexScale * (1.0 + fh * 0.28));
    col += renderNeonTube(dHex, mix(0.008, 0.022, uThickness), proPalette(0.15 + fh * 0.55));
  }

  // Central sphere of 3D orbiting micro-rings
  const int RINGS = 14;
  float sphereR = mix(0.26, 0.44, uScale);
  for (int i = 0; i < RINGS; i++) {
    float fi = float(i);
    float a1 = fi * 2.39996 + t * 0.75;
    float a2 = fi * 1.15 - t * 0.55;
    vec2 center = vec2(cos(a1) * cos(a2), sin(a1) * 0.75) * sphereR * 0.65;
    float ringR = (0.045 + 0.03 * sin(fi + t)) * (0.7 + 0.45 * uComplexity);
    float dRing = abs(length(p - center) - ringR);
    float ringMask = flatStroke(dRing, 0.005) + exp(-dRing * 75.0) * 0.45;
    col += proPalette(fract(0.35 + fi * 0.07)) * ringMask * (0.75 + 0.3 * uBeatPulse);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DSC_DEEP_BOKEH_CLOUD = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.34;
  vec3 col = vec3(0.0);

  // 3 depth planes evaluated with full 3x3 neighbor loop so bokeh halos NEVER clip across fract() cells!
  for (int layer = 0; layer < 3; layer++) {
    float fl = float(layer);
    float scaleL = (2.4 + fl * 1.6) * mix(0.75, 1.35, uScale);
    vec2 gp = p * scaleL + vec2(t * (0.28 + fl * 0.14), -t * (0.16 + fl * 0.08));
    vec2 ip = floor(gp);
    vec2 fp = fract(gp);

    for (int j = -1; j <= 1; j++) {
      for (int i = -1; i <= 1; i++) {
        vec2 neighbor = vec2(float(i), float(j));
        vec2 cid = ip + neighbor;
        float h = hash21(cid + fl * 31.7);
        if (h > (0.42 - uComplexity * 0.22)) {
          vec2 rndOff = hash22(cid + fl * 17.3);
          vec2 pos = neighbor + 0.15 + 0.70 * rndOff - fp;
          float d = length(pos);
          float rad = mix(0.18, 0.48, fract(h * 7.13)) * mix(0.7, 1.25, uThickness);
          float softBlur = mix(0.04, 0.22, fl / 2.0);
          float disc = smoothstep(rad + softBlur, max(rad - softBlur, 0.001), d);
          float rim = smoothstep(rad + 0.02, rad - 0.02, d) - smoothstep(rad - 0.02, rad - 0.09, d);
          float twinkle = 0.65 + 0.35 * sin(t * 2.4 + h * TAU);

          vec3 cBokeh = proPalette(fract(h * 1.9 + fl * 0.22));
          col += cBokeh * (disc * 0.48 + rim * 0.28) * twinkle * (1.0 - fl * 0.18);
        }
      }
    }
  }

  col *= (0.9 + 0.22 * uBeatPulse);
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DSC_HYPERSPACE_RODS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.56;
  vec3 col = vec3(0.0);

  const int RODS = 22;
  int activeN = 10 + int(uComplexity * 12.0);
  float sc = mix(0.85, 1.35, uScale);

  for (int i = 0; i < RODS; i++) {
    if (i >= activeN) break;
    float fi = float(i);
    float h = hash11(fi * 3.71 + 1.3);
    float cyc = fract(t * (0.42 + h * 0.42) + fi / float(activeN));
    float a = h * TAU + sin(fi * 1.7 + t * 0.2) * (0.05 + uChaos * 0.12);
    vec2 dir = vec2(cos(a), sin(a));

    float rHead = (0.05 + cyc * 1.45) * sc;
    float rodLen = (0.14 + cyc * 0.48) * mix(0.7, 1.4, uThickness);
    vec2 head = dir * rHead;
    vec2 tail = dir * max(0.02, rHead - rodLen);

    float dSeg = sdSegment(p, tail, head);
    float w = mix(0.0025, 0.014, uThickness) * (0.35 + 0.85 * cyc);
    float fade = smoothstep(0.02, 0.14, cyc) * smoothstep(1.0, 0.72, cyc);

    vec3 cRod = proPalette(fract(h * 1.3 + cyc * 0.25));
    col += (cRod * exp(-dSeg / max(w, 0.002)) + mix(cRod, vec3(1.0), 0.5) * exp(-length(p - head) * 28.0) * 0.6) * fade;
  }

  col += proPalette(0.78) * exp(-length(p) * 6.5) * (0.45 + 0.3 * uBeatPulse);
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK AE (240..247) [VTX]: PLASMA, FUEGO PYRO, SAGRADO & GOBOS
// ============================================================================

const SHADER_VTX_PLASMA_LIGHTNING = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.54;
  vec2 sp = vec2(abs(p.x), abs(p.y));
  vec3 col = vec3(0.0);

  const int ARCS = 6;
  int activeN = 3 + int(uComplexity * 3.0);
  for (int i = 0; i < ARCS; i++) {
    if (i >= activeN) break;
    float fi = float(i);
    float sc = mix(0.65, 1.25, uScale);
    float yCurve = sin(sp.x * (3.5 + fi * 1.1) - t * (1.8 + fi * 0.35)) * 0.28 * sc;
    float jitter = snoise2D(vec2(sp.x * 5.0 - t * 2.4, fi * 7.3 + t)) * (0.14 + uChaos * 0.16);
    float dArc = abs(sp.y - abs(yCurve + jitter));

    float w = mix(0.003, 0.015, uThickness);
    float bolt = exp(-dArc / max(w, 0.002));
    float core = smoothstep(w * 0.8, 0.0005, dArc);
    vec3 cArc = proPalette(fract(fi * 0.21 + 0.15));
    col += cArc * bolt * 0.72 + mix(cArc, vec3(1.0), 0.65) * core * 0.45;
  }

  col += proPalette(0.82) * exp(-length(p) * 3.6) * (0.48 + 0.32 * uBeatPulse);
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_VTX_SOLAR_PYRO_JETS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.50;
  vec3 col = vec3(0.0);

  // Symmetric inward-shooting stage flame jets
  vec2 sp = vec2(abs(p.x), abs(p.y));
  float jetSpread = mix(0.28, 0.56, uThickness);
  float jetY = abs(sp.y - 0.36 * mix(0.7, 1.2, uScale));

  float n1 = proFbm(vec2(sp.x * 3.2 + t * 1.9, sp.y * 4.5 + sin(t + sp.x)));
  float n2 = proFbm(vec2(sp.x * 6.5 + t * 2.8, sp.y * 7.2 - t * 0.8));
  float turb = n1 * 0.65 + n2 * 0.35;

  float reach = mix(0.55, 1.15, uComplexity) + 0.18 * uBeatPulse;
  float envelope = smoothstep(1.35, 1.35 - reach, sp.x) * exp(-jetY / max(jetSpread * (0.35 + 0.75 * turb), 0.03));
  float flameVal = clamp(envelope * (0.55 + 1.25 * turb), 0.0, 1.4);

  vec3 cOuter = proPalette(0.10);
  vec3 cMid = proPalette(0.38);
  vec3 cCore = mix(proPalette(0.82), vec3(1.0, 0.92, 0.72), 0.45);
  col = mix(cOuter, cMid, smoothstep(0.15, 0.65, flameVal)) * flameVal;
  col += cCore * pow(max(flameVal, 0.0001), 2.4) * 0.65;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_VTX_ANAMORPHIC_STARS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.36;
  vec3 col = vec3(0.0);

  // Subtle nebula backdrop
  float neb = proFbm(p * 1.4 + vec2(t * 0.08, -t * 0.05));
  col += proPalette(0.25 + neb * 0.25) * smoothstep(0.3, 0.9, neb) * 0.22;

  // Starfield layers with 3x3 neighbor check
  for (int l = 0; l < 3; l++) {
    float fl = float(l);
    float density = (3.5 + fl * 3.0) * mix(0.8, 1.35, uScale);
    vec2 gp = p * density + vec2(t * (0.18 + fl * 0.12), -t * 0.06);
    vec2 ip = floor(gp);
    vec2 fp = fract(gp);

    for (int j = -1; j <= 1; j++) {
      for (int i = -1; i <= 1; i++) {
        vec2 nb = vec2(float(i), float(j));
        vec2 cid = ip + nb;
        float h = hash21(cid + fl * 41.0);
        if (h > (0.68 - uComplexity * 0.18)) {
          vec2 pos = nb + 0.15 + 0.70 * hash22(cid + fl * 19.0) - fp;
          float d = length(pos);
          float star = exp(-d * 18.0) * (0.55 + 0.45 * sin(t * 2.5 + h * 15.0));
          // Anamorphic horizontal lens flare on bright stars
          float anam = exp(-abs(pos.y) * 32.0) * exp(-abs(pos.x) * 3.8) * step(0.84, h);
          vec3 cStar = proPalette(fract(h * 2.3 + 0.15));
          col += cStar * (star * 0.7 + anam * mix(0.5, 1.2, uThickness)) + vec3(0.95) * exp(-d * 42.0) * 0.45;
        }
      }
    }
  }

  col *= (0.9 + 0.25 * uBeatPulse);
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_VTX_SACRED_FLOWER_LIFE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.36;
  vec3 col = vec3(0.0);

  vec2 qp = p * rot2D(t * 0.18);
  float rad = mix(0.26, 0.42, uScale);
  float strokeW = mix(0.003, 0.011, uThickness);

  // Center + 6-petal Flower of Life rings
  float dCenter = abs(sdCircle(qp, rad));
  col += renderNeonTube(dCenter, strokeW, proPalette(0.18)) * 0.75;

  for (int i = 0; i < 6; i++) {
    float a = float(i) * (TAU / 6.0) + sin(t * 0.4) * 0.08;
    vec2 cPos = vec2(cos(a), sin(a)) * rad * (0.92 + 0.08 * sin(t * 0.8));
    float dRing = abs(sdCircle(qp - cPos, rad));
    float dOuter = abs(sdCircle(qp - cPos * 1.72, rad * 0.68));
    vec3 cPetal = proPalette(fract(float(i) / 6.0 * 0.65 + 0.15));
    col += renderNeonTube(dRing, strokeW, cPetal) * 0.55;
    if (uComplexity > 0.35) {
      col += renderNeonTube(dOuter, strokeW * 0.75, proPalette(0.72)) * 0.38;
    }
    // Translucent sacred overlap glow
    col += cPetal * smoothstep(rad, 0.0, length(qp - cPos)) * 0.14;
  }

  // Counter-rotating Star of David / Merkaba triangles
  float dT1 = abs(sdEquilateralTriangle(qp * rot2D(t * 0.25), rad * 1.95));
  float dT2 = abs(sdEquilateralTriangle(qp * rot2D(-t * 0.25 + PI), rad * 1.95));
  col += renderNeonTube(min(dT1, dT2), strokeW * 1.15, proPalette(0.62)) * (0.75 + 0.25 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_VTX_ISLAMIC_HEX_TILES = `${COMMON_GLSL_HEADER}
vec4 vtx244_hex(vec2 uv) {
  vec2 r = vec2(1.0, 1.7320508);
  vec2 h = r * 0.5;
  vec2 a = mod(uv, r) - h;
  vec2 b = mod(uv - h, r) - h;
  vec2 gv = (dot(a, a) < dot(b, b)) ? a : b;
  vec2 id = uv - gv;
  return vec4(gv.x, gv.y, id.x, id.y);
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  float zoom = mix(2.4, 5.4, uScale);
  vec4 hg = vtx244_hex(p * rot2D(sin(t * 0.2) * 0.12) * zoom);
  vec2 local = hg.xy;
  vec2 id = hg.zw;

  float h = hash21(id);
  float pulse = 0.5 + 0.5 * sin(t * 1.9 + h * TAU);
  float rot = t * 0.4 * (mod(floor(id.x + id.y), 2.0) < 0.5 ? 1.0 : -1.0);

  float dHex = abs(sdHexagon(local, 0.45));
  float dStar1 = abs(sdEquilateralTriangle(local * rot2D(rot), 0.34));
  float dStar2 = abs(sdEquilateralTriangle(local * rot2D(rot + PI), 0.34));
  float dGeo = min(dHex, min(dStar1, dStar2));

  float w = mix(0.012, 0.036, uThickness);
  vec3 c1 = proPalette(fract(h * 0.75 + 0.12));
  vec3 c2 = proPalette(fract(h * 0.75 + 0.55));
  vec3 col = renderNeonTube(dGeo, w, mix(c1, c2, pulse)) * (0.55 + 0.55 * pulse);

  // Inner jewel node
  float dJewel = sdHexagon(local * rot2D(-rot), 0.14 * (0.6 + 0.4 * pulse));
  col += c2 * flatFill(dJewel) * (0.45 + 0.35 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_VTX_STAGE_GOBO_LACE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.38;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec3 col = vec3(0.0);

  float petals = 8.0 + floor(uComplexity * 8.0) * 2.0;
  float sc = mix(0.65, 1.15, uScale);

  // Multi-ring crisp gobo projection stencil
  float w = mix(0.018, 0.055, uThickness);
  float ring1 = abs(r - (0.34 + 0.07 * cos(a * petals + t * 1.4)) * sc) - w;
  float ring2 = abs(r - (0.58 + 0.09 * cos(a * (petals * 0.5) - t * 1.1)) * sc) - w * 0.9;
  float ring3 = abs(r - (0.80 + 0.06 * sin(a * petals + t * 0.8)) * sc) - w * 0.75;
  float centerDot = sdCircle(p, 0.10 * sc);

  float laceMask = clamp(
    flatFill(ring1) + flatFill(ring2) + flatFill(ring3) + flatFill(centerDot),
    0.0, 1.0
  );
  float goboRim = exp(-min(abs(ring1), min(abs(ring2), abs(ring3))) * 28.0) * 0.35;

  vec3 cGobo = mix(vec3(0.92, 0.95, 1.0), proPalette(0.28 + 0.2 * sin(t * 0.5)), 0.45);
  col = cGobo * (laceMask + goboRim) * (0.85 + 0.25 * uBeatPulse);
  col *= smoothstep(1.15, 0.82, r);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_VTX_SPECTRUM_PENTAGONS = `${COMMON_GLSL_HEADER}
float vtx246_pentagon(vec2 p, float r) {
  const vec3 k = vec3(0.809016994, 0.587785252, 0.726542528);
  p.x = abs(p.x);
  p -= 2.0 * min(dot(vec2(-k.x, k.y), p), 0.0) * vec2(-k.x, k.y);
  p -= 2.0 * min(dot(vec2( k.x, k.y), p), 0.0) * vec2( k.x, k.y);
  p -= vec2(clamp(p.x, -r * k.z, r * k.z), r);
  return length(p) * sign(p.y);
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  vec3 col = vec3(0.0);

  const int RINGS = 5;
  float a = atan(p.y, p.x);
  float teeth = 28.0 + floor(uComplexity * 24.0);

  for (int i = 0; i < RINGS; i++) {
    float fi = float(i);
    float z = fract(fi / float(RINGS) + t * 0.20);
    float rad = 0.08 * exp(z * 2.55) * mix(0.8, 1.2, uScale);
    vec2 qp = p * rot2D(sin(t * 0.3 + fi) * 0.25);

    float dPent = vtx246_pentagon(qp, rad);
    float eqSpike = (0.5 + 0.5 * sin(a * teeth + t * 3.0 + fi * 1.4)) * (0.04 + 0.08 * uBeatPulse + 0.05 * uAudioFFT.x) * z;
    float dTeeth = abs(dPent - eqSpike * 0.5) - mix(0.008, 0.025, uThickness) * z;

    float fade = smoothstep(0.04, 0.22, z) * smoothstep(1.0, 0.85, z);
    vec3 cPent = mix(vec3(0.95), proPalette(0.18 + fi * 0.16), 0.45);
    vec3 cSpike = proPalette(0.68 + fi * 0.12);

    col += (renderNeonTube(dPent, 0.006 * z + 0.002, cPent) + cSpike * flatFill(dTeeth) * 0.72) * fade;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_VTX_TURBINE_HYPNO_VORTEX = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.52;
  float r = length(p);
  float a = atan(p.y, p.x);

  float blades = 12.0 + floor(uComplexity * 16.0);
  float twist = log(max(r, 0.02)) * (3.2 + 2.2 * uScale) - t * 1.85;
  float spiral = cos(a * blades + twist);

  float edgeSharp = mix(0.08, 0.35, uThickness);
  float mask = smoothstep(-edgeSharp, edgeSharp, spiral);
  float depthShade = smoothstep(0.02, 0.24, r) * (0.55 + 0.55 * (1.0 - exp(-r * 2.2)));

  vec3 cA = proPalette(0.15 + 0.15 * sin(t * 0.3));
  vec3 cB = proPalette(0.65);
  vec3 cCenter = mix(proPalette(0.82), vec3(1.0), 0.45);

  vec3 col = mix(cA * 0.18, cB, mask) * depthShade;
  col += cCenter * exp(-r * 5.2) * (0.55 + 0.3 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

export const EXTRA_SHADERS_AC_TO_AE = [
  // BANK AC (224..231) [STG]
  SHADER_STG_SKYWARD_LASERS,
  SHADER_STG_MOVING_HEADS_RIG,
  SHADER_STG_DUAL_LASER_X,
  SHADER_STG_EQ_CROSS_GODRAYS,
  SHADER_STG_MEGAPIXEL_X_WALL,
  SHADER_STG_CYBER_PCB_CIRCUIT,
  SHADER_STG_MINIMAL_CURVED_RIBS,
  SHADER_STG_WIREFRAME_SKYLINE_3D,
  // BANK AD (232..239) [DSC]
  SHADER_DSC_DISCOBALL_LED_3D,
  SHADER_DSC_SINE_DOT_RIBBONS,
  SHADER_DSC_EQ_DOTS_HORIZON,
  SHADER_DSC_CYBER_RING_PLANES,
  SHADER_DSC_CURVED_LED_BARS,
  SHADER_DSC_NUCLEAR_RING_SPHERE,
  SHADER_DSC_DEEP_BOKEH_CLOUD,
  SHADER_DSC_HYPERSPACE_RODS,
  // BANK AE (240..247) [VTX]
  SHADER_VTX_PLASMA_LIGHTNING,
  SHADER_VTX_SOLAR_PYRO_JETS,
  SHADER_VTX_ANAMORPHIC_STARS,
  SHADER_VTX_SACRED_FLOWER_LIFE,
  SHADER_VTX_ISLAMIC_HEX_TILES,
  SHADER_VTX_STAGE_GOBO_LACE,
  SHADER_VTX_SPECTRUM_PENTAGONS,
  SHADER_VTX_TURBINE_HYPNO_VORTEX
];
