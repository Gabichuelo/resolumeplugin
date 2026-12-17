/**
 * AETHER-VJ: Extra Shaders Pack 5 — Mega-Banks HEX16 & WLP16 (Indices 248..279)
 *   - BANK HEX16 (248..263) [HEX16]: Relieve 3D Avanzado, Catedrales, Cristales & Monolitos (16)
 *   - BANK WLP16 (264..279) [WLP16]: Túneles Avanzados, Wormholes, Escudos & Bóvedas (16)
 */

import { COMMON_GLSL_HEADER } from './common.glsl.js';

// ============================================================================
// BANK HEX16 (248..263): RELIEVE 3D AVANZADO, CATEDRALES, CRISTALES & MONOLITOS
// ============================================================================

const SHADER_HEX16_PISTON_WALL_3D = `${COMMON_GLSL_HEADER}
float hex248_map(vec3 p, float t, out vec2 cellId, out float waveH) {
  float sz = mix(0.88, 0.56, uScale);
  vec2 r = vec2(1.0, 1.7320508) * sz;
  vec2 h = r * 0.5;
  vec2 a = mod(p.xz, r) - h;
  vec2 b = mod(p.xz - h, r) - h;
  vec2 gv = (dot(a, a) < dot(b, b)) ? a : b;
  cellId = floor((p.xz - gv) / max(sz, 0.01) + 0.5);

  float w = 0.5 + 0.5 * sin(cellId.x * 0.55 - t * 1.8) * cos(cellId.y * 0.55 + t * 1.4);
  waveH = w;
  float hgt = (0.35 + 0.75 * w + 0.2 * uBeatPulse) * mix(0.6, 1.35, uComplexity);
  float hexR = sz * mix(0.36, 0.45, uThickness);
  vec3 q = vec3(gv.x, gv.y, p.y - hgt * 0.5 + 0.5);
  return sdHexPrism3D(q, vec2(hexR, max(0.18, hgt * 0.65))) - 0.025;
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 ro = vec3(sin(t * 0.2) * 0.6, 2.85, -3.8 + t * 0.5);
  vec3 rd = normalize(vec3(p.x, p.y - 0.55, 1.45));

  float dist = 0.0;
  bool hit = false;
  vec2 cid = vec2(0.0);
  float wh = 0.5;
  for (int i = 0; i < 60; i++) {
    float d = hex248_map(ro + rd * dist, t, cid, wh);
    if (d < 0.004) { hit = true; break; }
    dist += d * 0.68;
    if (dist > 15.0) break;
  }

  vec3 col = proPalette(0.10) * 0.03;
  if (hit) {
    vec3 pos = ro + rd * dist;
    vec2 e = vec2(0.005, 0.0);
    vec2 c1; float w1;
    vec3 n = normalize(vec3(
      hex248_map(pos + e.xyy, t, c1, w1) - hex248_map(pos - e.xyy, t, c1, w1),
      hex248_map(pos + e.yxy, t, c1, w1) - hex248_map(pos - e.yxy, t, c1, w1),
      hex248_map(pos + e.yyx, t, c1, w1) - hex248_map(pos - e.yyx, t, c1, w1)
    ));
    vec3 baseCol = mix(proPalette(0.18 + wh * 0.35), vec3(0.42, 0.56, 0.85), 0.25);
    vec3 accCol = proPalette(0.65 + wh * 0.2);
    vec3 lit = studioShade3D(n, rd, baseCol, accCol, 0.45 + 0.55 * wh);
    col = mix(vec3(0.01, 0.015, 0.04), lit, exp(-dist * 0.11));
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HEX16_STEEL_X_WALL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.38;

  // Perspective folded X-shaped dark steel architectural tile wall
  float fold = abs(abs(p.x) - abs(p.y));
  float persp = 1.0 + 0.38 * (abs(p.x) + abs(p.y));
  float gridN = mix(6.0, 14.0, uScale);
  vec2 gp = p * persp * gridN;
  vec2 cid = floor(gp + 0.5);
  vec2 f = gp - cid;

  float bevel = mix(0.08, 0.22, uThickness);
  float dTile = sdBox2D(f, vec2(0.42));
  vec2 eps = vec2(0.01, 0.0);
  vec2 grad = vec2(
    sdBox2D(f + eps.xy, vec2(0.42)) - sdBox2D(f - eps.xy, vec2(0.42)),
    sdBox2D(f + eps.yx, vec2(0.42)) - sdBox2D(f - eps.yx, vec2(0.42))
  );

  float wave = 0.5 + 0.5 * sin(fold * (5.0 + uComplexity * 6.0) - t * 2.2);
  vec3 steel = mix(vec3(0.16, 0.22, 0.32), proPalette(0.22), 0.42);
  vec3 rim = proPalette(0.68);
  vec3 tileCol = shadeBevelShape(dTile, grad, bevel, steel * (0.55 + 0.55 * wave), rim, 0.88);
  float xSeam = exp(-fold * 16.0) * (0.45 + 0.35 * uBeatPulse);

  vec3 col = tileCol + rim * xSeam * 0.65;
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HEX16_CUBE_MANDALA_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;

  float r = length(p);
  float a = atan(p.y, p.x);
  // Radial curvature distortion like 3D cube dome
  vec2 q = p * (1.0 + 0.42 * r * r);
  float gridN = mix(5.0, 11.0, uScale);
  vec2 gp = q * rot2D(t * 0.12) * gridN;
  vec2 cid = floor(gp + 0.5);
  vec2 f = gp - cid;

  vec2 cellP = cid / gridN;
  float cellR = length(cellP);
  float cellA = atan(cellP.y, cellP.x);
  float star = 0.5 + 0.5 * cos(cellA * (6.0 + floor(uComplexity * 4.0) * 2.0));
  float mandala = smoothstep(0.65, 0.15, abs(cellR - 0.52 * (0.65 + 0.35 * star + 0.15 * sin(t * 1.5))));

  float boxSz = mix(0.32, 0.44, uThickness) * (0.72 + 0.28 * mandala);
  float dBox = sdBox2D(f, vec2(boxSz));
  vec2 eps = vec2(0.01, 0.0);
  vec2 grad = vec2(
    sdBox2D(f + eps.xy, vec2(boxSz)) - sdBox2D(f - eps.xy, vec2(boxSz)),
    sdBox2D(f + eps.yx, vec2(boxSz)) - sdBox2D(f - eps.yx, vec2(boxSz))
  );

  vec3 baseCol = mix(proPalette(0.14), proPalette(0.62), mandala);
  vec3 accCol = proPalette(0.84);
  vec3 col = shadeBevelShape(dBox, grad, 0.12, baseCol * (0.45 + 0.65 * mandala), accCol, 0.85);
  col += accCol * exp(-abs(r - 0.48) * 10.0) * 0.22 * (1.0 + uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HEX16_GOLD_TEMPLE_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 col = vec3(0.0);

  float ay = max(abs(p.y), 0.035);
  float depth = 1.1 / ay + t * 1.85;
  vec2 g = vec2(p.x / ay * mix(1.4, 2.8, uScale), depth * mix(1.2, 2.4, uScale));

  vec2 cid = floor(g);
  vec2 f = fract(g) - 0.5;
  float h = hash21(cid);

  float frameW = mix(0.04, 0.12, uThickness);
  float dOuter = abs(sdBox2D(f, vec2(0.38))) - frameW;
  float dInner = sdBox2D(f, vec2(0.18));
  float pat = (h > 0.45) ? max(flatFill(dOuter), flatFill(dInner)) : flatFill(dOuter);

  float pulse = 0.65 + 0.35 * sin(cid.y * 0.4 - t * 2.2 + h * 4.0);
  float fog = smoothstep(0.035, 0.28, ay);

  vec3 gold = mix(proPalette(0.16), vec3(0.95, 0.72, 0.22), 0.35);
  vec3 teal = proPalette(0.64);
  col = mix(teal * 0.22, gold * pulse, pat) * fog * (0.85 + 0.25 * uBeatPulse);
  col += gold * exp(-abs(p.y) * 18.0) * 0.38;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HEX16_GEO_CORRIDOR = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  vec3 col = vec3(0.0);

  float ax = max(abs(p.x), 0.035);
  float depth = 1.0 / ax + t * 2.2;
  float finCoord = depth * mix(1.8, 4.2, uScale);
  float yRib = p.y / ax * mix(2.4, 5.2, uComplexity);

  float finWall = smoothstep(0.45, 0.1, abs(fract(finCoord) - 0.5));
  float horizBeam = smoothstep(mix(0.04, 0.14, uThickness), 0.01, abs(fract(yRib) - 0.5));
  float centerGap = smoothstep(0.04, 0.26, abs(p.x));

  vec3 metal = mix(vec3(0.22, 0.26, 0.34), proPalette(0.22), 0.4);
  vec3 glow = proPalette(0.72);
  col = (metal * finWall * 0.65 + glow * horizBeam * finWall * 0.85) * centerGap;
  col += mix(glow, vec3(1.0), 0.45) * exp(-length(p) * 4.2) * (0.65 + 0.35 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HEX16_BRUTAL_MIRROR_HALL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.45;
  vec3 col = vec3(0.0);

  // Brutalist perspective walls with animated depth ribs & rim light
  float ax = abs(p.x);
  float wallMask = smoothstep(0.26, 0.34, ax);
  float depth = 1.0 / max(ax, 0.04) + t * 1.65;
  float ribs = 0.5 + 0.5 * cos(depth * mix(4.2, 9.0, uScale));
  float wallEdge = exp(-abs(ax - 0.30) * 32.0);

  vec3 cWallBase = mix(vec3(0.09, 0.11, 0.15), proPalette(0.18), 0.30) * (0.28 + 0.72 * ribs);
  vec3 cAccentA = proPalette(0.66);
  vec3 cAccentB = proPalette(0.14);
  col = cWallBase * wallMask + mix(cAccentA, cAccentB, 0.5) * wallEdge * 0.38;

  // Animated dark-mirror doorway with receding neon portal frames & vertical energy ripples
  vec2 doorHalf = vec2(0.23, 0.44);
  float dDoor = sdRoundedBox(p, doorHalf, 0.03);
  float insideDoor = 1.0 - smoothstep(-0.008, 0.008, dDoor);

  vec3 mirrorCol = vec3(0.0);
  if (insideDoor > 0.001) {
    float depthVanish = smoothstep(0.035, 0.24, length(p * vec2(1.35, 0.85)));
    float flowWave = 0.5 + 0.5 * sin(p.y * 14.0 - t * 3.2 + cos(p.x * 11.0 + t * 1.4) * 1.5);
    float curtain = smoothstep(0.35, 0.95, flowWave) * depthVanish;
    mirrorCol += mix(cAccentB, cAccentA, flowWave) * curtain * (0.24 + 0.14 * uBeatPulse);

    float wInner = mix(0.004, 0.011, uThickness);
    for (int k = 0; k < 6; k++) {
      float phase = fract(float(k) / 6.0 + t * 0.42);
      float sc = mix(0.10, 0.98, phase * phase);
      float dRecede = sdRoundedBox(p, doorHalf * sc, 0.026 * sc);
      vec3 frameTint = (mod(float(k), 2.0) < 0.5) ? cAccentA : cAccentB;
      float fadeDepth = smoothstep(0.06, 0.28, phase) * (1.0 - smoothstep(0.88, 1.0, phase));
      mirrorCol += renderNeonTube(abs(dRecede), wInner * (0.45 + 0.55 * phase), frameTint) * fadeDepth * 0.78;
    }
  }

  float wFrame = mix(0.006, 0.015, uThickness);
  vec3 doorRim = renderNeonTube(abs(dDoor), wFrame, mix(cAccentA, vec3(0.95), 0.22)) * (0.88 + 0.28 * uBeatPulse);

  // Reflective animated mirror floor (fixed smoothstep order, reflects animated doorway motion)
  float floorReflect = smoothstep(0.0, 0.72, -p.y) * (1.0 - wallMask);
  float floorRipple = 0.5 + 0.5 * cos(p.y * 22.0 + t * 4.2 + sin(p.x * 12.0));
  vec3 floorCol = mix(cAccentB, cAccentA, floorRipple) * floorReflect * (0.28 + 0.42 * ribs) * (1.0 - insideDoor * 0.55);

  col += mirrorCol * insideDoor + doorRim + floorCol;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HEX16_ICE_ORIGAMI_3D = `${COMMON_GLSL_HEADER}
float hex254_fold(vec2 p, float t) {
  vec2 q = p * mix(2.2, 5.2, uScale);
  for (int i = 0; i < 4; i++) {
    q = abs(q) * rot2D(0.45 + 0.12 * sin(t * 0.5 + float(i))) - vec2(0.65, 0.52);
  }
  return length(q);
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.36;

  float f0 = hex254_fold(p, t);
  float eps = 0.008;
  float fx = hex254_fold(p + vec2(eps, 0.0), t) - hex254_fold(p - vec2(eps, 0.0), t);
  float fy = hex254_fold(p + vec2(0.0, eps), t) - hex254_fold(p - vec2(0.0, eps), t);
  vec3 n = normalize(vec3(-fx * 18.0, -fy * 18.0, 1.0));

  float diff = 0.25 + 0.75 * max(dot(n, normalize(vec3(-0.5, 0.7, 0.8))), 0.0);
  float spec = pow(max(dot(n, normalize(vec3(-0.2, 0.4, 0.9))), 0.0001), 24.0);
  float crease = exp(-abs(fract(f0 * 2.0) - 0.5) * 14.0);

  vec3 ice = mix(vec3(0.75, 0.85, 0.96), proPalette(fract(f0 * 0.4 + 0.15)), 0.42);
  vec3 col = ice * diff + vec3(0.98) * spec * 0.75 + proPalette(0.72) * crease * 0.45 * (1.0 + 0.25 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HEX16_BRONZE_MACRO_CUBES = `${COMMON_GLSL_HEADER}
float hex255_map(vec3 p, float t, out float matTone) {
  float d = 1e5;
  matTone = 0.0;
  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    vec3 off = vec3(sin(fi * 2.1 + t * 0.6), cos(fi * 1.7 - t * 0.5), sin(fi * 3.1 + t * 0.4)) * 0.65;
    vec3 q = rot3Y(rot3X(p - off, t * (0.45 + fi * 0.1)), t * 0.55 - fi);
    float b = sdRoundBox3D(q, vec3(0.55 * mix(0.75, 1.2, uScale)), 0.045);
    if (b < d) { d = b; matTone = fi * 0.22; }
  }
  return d;
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 ro = vec3(0.0, 0.0, -3.1);
  vec3 rd = normalize(vec3(p, 1.45));

  float dist = 0.0;
  bool hit = false;
  float tone = 0.0;
  for (int i = 0; i < 56; i++) {
    float d = hex255_map(ro + rd * dist, t, tone);
    if (d < 0.003) { hit = true; break; }
    dist += d * 0.8;
    if (dist > 8.0) break;
  }

  vec3 col = proPalette(0.12) * 0.06 * exp(-length(p) * 1.2);
  if (hit) {
    vec3 pos = ro + rd * dist;
    vec2 e = vec2(0.004, 0.0);
    float mt;
    vec3 n = normalize(vec3(
      hex255_map(pos + e.xyy, t, mt) - hex255_map(pos - e.xyy, t, mt),
      hex255_map(pos + e.yxy, t, mt) - hex255_map(pos - e.yxy, t, mt),
      hex255_map(pos + e.yyx, t, mt) - hex255_map(pos - e.yyx, t, mt)
    ));
    vec3 bronze = mix(vec3(0.78, 0.48, 0.24), proPalette(tone), 0.42);
    vec3 acc = mix(vec3(1.0, 0.82, 0.55), proPalette(fract(tone + 0.5)), 0.4);
    col = studioShade3D(n, rd, bronze, acc, 0.95) * (0.9 + 0.2 * uBeatPulse);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HEX16_LOWPOLY_CRYSTALS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;

  // Symmetric kaleidoscopic low-poly faceted crystal peaks
  vec2 sp = vec2(abs(p.x), p.y);
  float zoom = mix(2.4, 5.2, uScale);
  vec2 gp = sp * zoom + vec2(0.0, t * 0.45);
  vec2 cid = floor(gp);
  vec2 f = fract(gp);

  // Split square into two triangles
  float triId = (f.x + f.y > 1.0) ? 1.0 : 0.0;
  vec2 facetId = cid * 2.0 + vec2(triId, 0.0);
  float h = hash21(facetId);
  float pulse = 0.5 + 0.5 * sin(h * TAU + t * 1.8);

  float dEdge = abs(f.x + f.y - 1.0) * 0.7071;
  dEdge = min(dEdge, min(abs(f.x), abs(f.y)));
  float wire = smoothstep(mix(0.03, 0.08, uThickness), 0.005, dEdge);

  vec3 cFacet = proPalette(fract(h * 0.75 + pulse * 0.25));
  vec3 cEdge = mix(cFacet, vec3(1.0), 0.55);
  vec3 col = cFacet * (0.35 + 0.75 * pulse) * smoothstep(1.3, 0.1, length(p * 0.7))
           + cEdge * wire * (0.35 + 0.35 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HEX16_POLYFLOW_MESH = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;

  float zoom = mix(3.0, 6.5, uScale);
  vec2 gp = p * zoom + vec2(t * 0.3, -t * 0.2);
  vec2 cid = floor(gp);
  vec2 f = fract(gp);

  float h00 = sin(cid.x * 0.9 + t) * cos(cid.y * 0.8 - t);
  float h11 = sin((cid.x + 1.0) * 0.9 + t) * cos((cid.y + 1.0) * 0.8 - t);
  float slope = mix(h00, h11, (f.x + f.y) * 0.5);

  float dDiag = abs(f.x - f.y) * 0.7071;
  float dGrid = min(min(f.x, 1.0 - f.x), min(f.y, 1.0 - f.y));
  float wire = smoothstep(mix(0.025, 0.07, uThickness), 0.005, min(dDiag, dGrid));

  vec3 fillCol = proPalette(fract(0.15 + slope * 0.35)) * (0.28 + 0.55 * (0.5 + 0.5 * slope));
  vec3 lineCol = mix(proPalette(0.75), vec3(1.0), 0.4);
  vec3 col = fillCol + lineCol * wire * (0.75 + 0.3 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HEX16_STRIPED_OCTAS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 col = vec3(0.0);

  // Diagonal neon laser streaks in background
  vec2 lp = p * rot2D(-0.42);
  float streaks = abs(fract(lp.y * 8.0 + t * 0.6) - 0.5);
  col += proPalette(0.62) * exp(-streaks * 24.0) * 0.42;

  // 4 floating horizontally-striped 3D diamonds/octahedra
  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    vec2 cPos = vec2(mix(-0.78, 0.78, fi / 3.0), sin(t * 0.8 + fi * 1.4) * 0.28);
    float sc = mix(0.16, 0.28, uScale) * (0.85 + 0.15 * sin(t + fi));
    vec2 dp = (p - cPos) * rot2D(sin(t * 0.5 + fi) * 0.18);
    float dDia = sdDiamond(dp, sc);
    float stripes = smoothstep(0.1, -0.1, sin((dp.y / max(sc, 0.05)) * (14.0 + uComplexity * 10.0) - t * 2.5));
    float mask = flatFill(dDia);
    vec3 c1 = proPalette(fract(fi * 0.22 + 0.12));
    vec3 c2 = proPalette(fract(fi * 0.22 + 0.58));
    col = mix(col, mix(c1, c2, stripes) * (0.85 + 0.25 * uBeatPulse), mask);
    col += renderNeonTube(dDia, mix(0.003, 0.008, uThickness), c2) * 0.6;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HEX16_WIRE_CUBE_LATTICE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 col = vec3(0.0);

  const int LAYERS = 5;
  for (int i = 0; i < LAYERS; i++) {
    float fi = float(i);
    float z = fract(fi / float(LAYERS) + t * 0.18);
    float sc = mix(1.4, 3.8, uScale) * (0.45 + z * 0.9);
    vec2 qp = p * rot2D(t * 0.22 * (mod(fi, 2.0) < 0.5 ? 1.0 : -1.0) + fi * 0.4) * sc;
    vec2 f = fract(qp) - 0.5;
    float dBox = abs(sdBox2D(f, vec2(0.36)));
    float dDia = abs(sdDiamond(f, 0.28));
    float w = mix(0.014, 0.042, uThickness);
    float fade = smoothstep(0.04, 0.26, z) * smoothstep(1.0, 0.78, z);

    vec3 c = proPalette(fract(fi * 0.2 + 0.15));
    col += (renderNeonTube(dBox, w, c) + renderNeonTube(dDia, w * 0.7, proPalette(fract(fi * 0.2 + 0.55))) * 0.55) * fade * 0.65;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HEX16_SPIRAL_BLOCKS_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  vec3 col = proPalette(0.75) * 0.12;

  const int RINGS = 9;
  for (int i = 0; i < RINGS; i++) {
    float fi = float(i);
    float z = fract(fi / float(RINGS) + t * 0.24);
    float rRing = 0.08 * exp(z * 2.85) * mix(0.8, 1.2, uScale);
    float blocks = 6.0 + floor(uComplexity * 6.0);
    float a = atan(p.y, p.x) + (1.0 - z) * 1.8 + t * 0.45;
    float sector = mod(a + TAU, TAU / blocks) - (PI / blocks);
    vec2 cellP = vec2(length(p) - rRing, sector * rRing);

    float bSz = rRing * 0.24 * mix(0.7, 1.3, uThickness);
    float dBlk = sdBox2D(cellP, vec2(bSz));
    vec2 eps = vec2(0.004, 0.0);
    vec2 grad = vec2(
      sdBox2D(cellP + eps.xy, vec2(bSz)) - sdBox2D(cellP - eps.xy, vec2(bSz)),
      sdBox2D(cellP + eps.yx, vec2(bSz)) - sdBox2D(cellP - eps.yx, vec2(bSz))
    );
    float fade = smoothstep(0.04, 0.25, z) * smoothstep(1.0, 0.85, z);
    vec3 c1 = proPalette(fract(fi * 0.14 + 0.1));
    vec3 c2 = proPalette(fract(fi * 0.14 + 0.55));
    col += shadeBevelShape(dBlk, grad, bSz * 0.35, c1, c2, 0.9) * fade * (0.9 + 0.25 * uBeatPulse);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HEX16_FLUTED_MONOLITH = `${COMMON_GLSL_HEADER}
vec3 evalFlutedTower(vec2 p, float cx, float halfWBot, float halfWTop, float topY, float botY, float t, float fluteCount, vec3 colBase, vec3 colTrim, float depthGain, out float hitMask) {
  float yNorm = clamp((p.y - botY) / max(topY - botY, 0.01), 0.0, 1.0);
  float widthAtY = mix(halfWBot, halfWTop, yNorm);
  float dx = p.x - cx;
  float dSide = abs(dx) - widthAtY;
  float dVert = max(botY - p.y, p.y - topY);
  float dTower = max(dSide, dVert);
  hitMask = flatFill(dTower);

  float cylU = clamp(dx / max(widthAtY, 0.02), -1.0, 1.0);
  float cylNz = sqrt(max(0.08, 1.0 - cylU * cylU * 0.82));
  float flutes = 0.5 + 0.5 * cos(cylU * PI * fluteCount);
  float ridgeSpec = pow(max(flutes, 0.0001), 2.4);
  float lightTerm = clamp(0.28 + 0.55 * cylNz - 0.26 * cylU, 0.12, 1.0);
  float climbPulse = 0.65 + 0.35 * sin(p.y * 8.0 - t * 2.4 + abs(cx) * 2.0);

  vec3 surf = colBase * lightTerm * (0.35 + 0.72 * ridgeSpec) * climbPulse;
  float edgeGlow = exp(-max(abs(dSide), 0.0) * 32.0) * (1.0 - smoothstep(topY, topY + 0.05, p.y)) * smoothstep(botY - 0.04, botY, p.y);
  float capGlow = exp(-abs(p.y - topY) * 36.0) * step(abs(dx), widthAtY + 0.02);
  surf += colTrim * (edgeGlow * 0.65 + capGlow * 0.85) * (0.75 + 0.35 * uBeatPulse);
  return (surf * hitMask + colTrim * edgeGlow * 0.42 * (1.0 - hitMask)) * depthGain;
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;

  vec3 cSky = proPalette(0.08) * 0.10;
  vec3 cBeam = proPalette(0.62);
  vec3 cMainA = proPalette(0.18);
  vec3 cMainB = proPalette(0.32);
  vec3 cTrim = proPalette(0.82);

  // Haces láser diagonales arquitectónicos detrás de la columnata 3D
  vec2 bp = p * rot2D(0.52);
  float techLines = exp(-abs(fract(bp.x * 5.0 - t * 0.35) - 0.5) * 26.0);
  vec2 bp2 = p * rot2D(-0.52);
  float techLines2 = exp(-abs(fract(bp2.x * 5.0 + t * 0.30) - 0.5) * 28.0);
  vec3 col = cSky + cBeam * (techLines * 0.34 + techLines2 * 0.24) * (0.75 + 0.25 * uBeatPulse);

  float floorY = -0.58;
  vec2 pf = vec2(p.x, (p.y < floorY) ? (2.0 * floorY - p.y) : p.y);
  float isFloor = step(p.y, floorY);

  float scaleW = mix(0.85, 1.20, uScale);
  float flutesN = 7.0 + floor(uComplexity * 7.0);
  vec3 towerCol = vec3(0.0);
  float maskSum = 0.0;

  // 2 torres exteriores + 2 intermedias + 1 monolito central hero
  float mOutL, mOutR, mMidL, mMidR, mHero;
  vec3 tOutL = evalFlutedTower(pf, -1.22, 0.24 * scaleW, 0.14 * scaleW, 0.54, floorY, t, max(flutesN - 2.0, 4.0), mix(cMainB, cBeam, 0.45), cTrim, 0.56, mOutL);
  vec3 tOutR = evalFlutedTower(pf,  1.22, 0.24 * scaleW, 0.14 * scaleW, 0.54, floorY, t, max(flutesN - 2.0, 4.0), mix(cMainB, cBeam, 0.45), cTrim, 0.56, mOutR);
  vec3 tMidL = evalFlutedTower(pf, -0.64, 0.28 * scaleW, 0.15 * scaleW, 0.68, floorY, t, max(flutesN - 1.0, 5.0), mix(cMainA, cMainB, 0.5), cTrim, 0.78, mMidL);
  vec3 tMidR = evalFlutedTower(pf,  0.64, 0.28 * scaleW, 0.15 * scaleW, 0.68, floorY, t, max(flutesN - 1.0, 5.0), mix(cMainA, cMainB, 0.5), cTrim, 0.78, mMidR);
  vec3 tHero = evalFlutedTower(pf,  0.00, 0.36 * scaleW, 0.18 * scaleW, 0.86, floorY, t, flutesN, mix(cMainA, cMainB, 0.35), cTrim, 1.00, mHero);

  towerCol = max(max(tOutL, tOutR), max(tMidL, tMidR));
  towerCol = mix(towerCol, tHero, mHero) + tHero * (1.0 - mHero);
  maskSum = clamp(mOutL + mOutR + mMidL + mMidR + mHero, 0.0, 1.0);

  if (isFloor > 0.5) {
    float fy = max(floorY - p.y, 0.03);
    float gz = 0.75 / fy + t * 0.75;
    float gx = p.x / fy * 0.9;
    float grid = max(exp(-abs(fract(gx) - 0.5) * 20.0), exp(-abs(fract(gz) - 0.5) * 20.0));
    float reflAtten = (1.0 - smoothstep(0.02, 0.45, fy)) * 0.48;
    col = mix(col * 0.4, towerCol * reflAtten, maskSum * 0.8) + cTrim * grid * smoothstep(0.02, 0.22, fy) * 0.28;
  } else {
    col = mix(col, towerCol, maskSum) + towerCol * (1.0 - maskSum);
  }
  col += cTrim * exp(-abs(p.y - floorY) * 32.0) * 0.55;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HEX16_DARK_CRYSTAL_TUNNEL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 col = vec3(0.0);

  float r = length(p);
  float a = atan(p.y, p.x);
  const int RINGS = 9;
  for (int i = 0; i < RINGS; i++) {
    float fi = float(i);
    float z = fract(fi / float(RINGS) + t * 0.22);
    float rad = 0.07 * exp(z * 2.85) * mix(0.8, 1.22, uScale);
    vec2 qp = p * rot2D((1.0 - z) * 1.4 + t * 0.25);

    float dShape = sdHexagon(qp, rad);
    float facets = abs(sin(a * 6.0 + z * 8.0 - t * 1.2));
    float spec = pow(max(facets, 0.0001), 4.0);
    float fade = smoothstep(0.04, 0.25, z) * smoothstep(1.0, 0.82, z);

    vec3 cGlass = mix(vec3(0.08, 0.06, 0.14), proPalette(0.24 + fi * 0.08), 0.55);
    vec3 rim = renderNeonTube(dShape, mix(0.003, 0.012, uThickness) * z + 0.001, proPalette(0.72));
    col += (cGlass * spec * flatFill(abs(dShape) - rad * 0.22) + rim * (0.75 + 0.4 * spec)) * fade;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_HEX16_VECTOR_SHARD_BURST = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.52;
  vec3 col = vec3(0.0);

  const int SHARDS = 16;
  int activeN = 8 + int(uComplexity * 8.0);
  for (int i = 0; i < SHARDS; i++) {
    if (i >= activeN) break;
    float fi = float(i);
    float h = hash11(fi * 5.17 + 2.1);
    float z = fract(t * (0.28 + h * 0.22) + fi / float(activeN));
    float ang = h * TAU + sin(t * 0.3 + fi) * 0.15;
    vec2 dir = vec2(cos(ang), sin(ang));
    vec2 pos = dir * z * 1.35 * mix(0.8, 1.25, uScale);

    vec2 qp = (p - pos) * rot2D(ang + 0.785);
    float dShard = sdBox2D(qp, vec2(0.14 * z, 0.05 * z));
    float fade = smoothstep(0.05, 0.24, z) * smoothstep(1.0, 0.75, z);
    vec3 c = proPalette(fract(h * 1.4 + 0.15));
    col += renderNeonTube(dShard, mix(0.003, 0.010, uThickness) * z + 0.001, c) * fade;
  }

  col += proPalette(0.75) * exp(-length(p) * 5.2) * (0.45 + 0.3 * uBeatPulse);
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK WLP16 (264..279): TÚNELES AVANZADOS, WORMHOLES, ESCUDOS & BÓVEDAS
// ============================================================================

const SHADER_WLP16_HAZARD_BULKHEAD = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec3 col = vec3(0.0);

  // Outer ribbed sci-fi tunnel wall
  float wall = smoothstep(0.32, 0.44, r);
  float ribs = abs(fract(a * 12.0 / TAU + sin(r * 10.0 - t) * 0.15) - 0.5);
  float ringDepth = 0.5 + 0.5 * cos(1.4 / max(r, 0.08) - t * 3.0);
  vec3 wallCol = mix(vec3(0.12, 0.16, 0.22), proPalette(0.22), 0.35) * (0.35 + 0.65 * ringDepth);
  wallCol += proPalette(0.62) * exp(-ribs * 22.0) * 0.55;
  col += wallCol * wall;

  // Iris mecánico 3D de 8 palas metálicas respirando al beat sobre núcleo energético
  float gateR = mix(0.28, 0.42, uScale);
  float dGate = sdCircle(p, gateR);
  float gateMask = flatFill(dGate);

  vec3 irisCol = vec3(0.0);
  float openR = gateR * (0.28 + 0.26 * (0.5 + 0.5 * sin(t * 1.4)) + 0.10 * uBeatPulse);
  float coreRing = renderNeonTube(abs(r - openR), 0.008, proPalette(0.76)) * (0.85 + 0.3 * uBeatPulse);
  float coreGlow = exp(-r * 6.5) * 0.65;
  irisCol += mix(proPalette(0.16), proPalette(0.76), 0.5) * coreGlow + coreRing;

  float bladeAng = fract((a + t * 0.45) * 8.0 / TAU) - 0.5;
  float bladeEdge = abs(bladeAng) * max(r, 0.05);
  float inBlades = smoothstep(openR - 0.02, openR + 0.04, r);
  float bladeRib = 1.0 - smoothstep(0.0, 0.032, bladeEdge);
  vec3 metalBlade = mix(vec3(0.07, 0.09, 0.13), proPalette(0.22), 0.28 + 0.45 * bladeRib);
  irisCol = mix(irisCol, metalBlade, inBlades * 0.78);
  irisCol += proPalette(0.65) * exp(-bladeEdge * 38.0) * inBlades * 0.65;

  col = mix(col, irisCol, gateMask);
  col += renderNeonTube(dGate, mix(0.006, 0.018, uThickness), proPalette(0.65)) * (0.85 + 0.3 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WLP16_MOLTEN_VORONOI = `${COMMON_GLSL_HEADER}
float wlp265_voronoi(vec2 x, float t) {
  vec2 n = floor(x);
  vec2 f = fract(x);
  float md = 8.0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = vec2(float(i), float(j));
      vec2 o = hash22(n + g);
      o = 0.5 + 0.45 * sin(t * 1.4 + TAU * o);
      vec2 r = g + o - f;
      float d = dot(r, r);
      if (d < md) md = d;
    }
  }
  return sqrt(max(md, 0.0001));
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float r = max(length(p), 0.04);
  float a = atan(p.y, p.x);

  vec2 uvCyl = vec2(a * (4.0 + floor(uComplexity * 4.0)) / TAU, 1.1 / r + t * 1.2) * mix(1.0, 2.2, uScale);
  float v = wlp265_voronoi(uvCyl, t);
  float veins = pow(max(v, 0.0001), mix(2.2, 4.2, uThickness));
  float depthFade = smoothstep(0.04, 0.30, r);

  vec3 cCore = proPalette(0.14);
  vec3 cVein = proPalette(0.68);
  vec3 col = mix(cCore * 0.15, cVein, veins) * depthFade * (0.85 + 0.35 * uBeatPulse);
  col += proPalette(0.78) * exp(-r * 5.2) * 0.35;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WLP16_ORGANIC_CHROME_TUBE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec2 c = vec2(sin(t * 0.45), cos(t * 0.38)) * (0.02 + 0.03 * uChaos) * smoothstep(0.14, 0.85, length(p));
  vec2 q = p - c;
  float r = max(length(q), 0.045);
  float a = atan(q.y, q.x);

  float ridges = 0.5 + 0.5 * cos(a * (14.0 + floor(uComplexity * 14.0)) + 2.2 / r - t * 2.4);
  float spec = pow(max(ridges, 0.0001), 3.0);
  float depthRing = 0.5 + 0.5 * sin(1.5 / r * mix(1.0, 2.2, uScale) - t * 2.2);

  vec3 bronze = mix(vec3(0.24, 0.16, 0.10), proPalette(0.18 + depthRing * 0.35), 0.55);
  vec3 highlight = mix(vec3(0.95, 0.88, 0.76), proPalette(0.72), 0.45);
  vec3 col = (bronze * (0.35 + 0.65 * ridges) + highlight * spec * 0.65) * smoothstep(0.02, 0.18, r);
  col += mix(bronze, highlight, 0.5) * exp(-r * 5.2) * (0.38 + 0.18 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WLP16_CURVED_STRIPE_WORM = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;

  vec2 c = vec2(sin(t * 0.42) * 0.24, cos(t * 0.35) * 0.18);
  vec2 q = p - c;
  float r = max(length(q), 0.04);
  float a = atan(q.y, q.x);

  float depth = 1.2 / r + t * 1.6;
  float twist = a + sin(depth * 0.6) * (0.65 + uChaos * 0.5);
  float stripes = 0.5 + 0.5 * sin(twist * (6.0 + floor(uComplexity * 8.0)) + depth * mix(1.2, 2.8, uScale));

  float edge = smoothstep(0.0, 0.15, stripes) * smoothstep(1.0, 0.85, stripes);
  vec3 cStripe = proPalette(fract(twist / TAU + depth * 0.08));
  vec3 col = cStripe * (0.35 + 0.75 * stripes + 0.25 * edge) * smoothstep(0.04, 0.26, r);
  col *= (0.85 + 0.25 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WLP16_SPLINE_TWIN_VAULT = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 col = vec3(0.0);

  // Twin curved hyperbolic wireframe vaults
  float r = max(length(p), 0.03);
  float a = atan(p.y, p.x);
  float depth = 1.1 / r + t * 1.4;

  float gA = abs(fract(a * (10.0 + floor(uComplexity * 10.0)) / TAU) - 0.5);
  float gZ = abs(fract(depth * mix(1.2, 2.6, uScale)) - 0.5);
  float w = mix(0.025, 0.08, uThickness);
  float grid = max(smoothstep(w, 0.005, gA), smoothstep(w, 0.005, gZ));

  float portal = flatFill(sdRoundedBox(p, vec2(0.18, 0.28), 0.06));
  vec3 cGrid = proPalette(0.62);
  vec3 cPortal = proPalette(0.22);
  col = cGrid * grid * smoothstep(0.05, 0.35, r) + cPortal * exp(-abs(sdRoundedBox(p, vec2(0.18, 0.28), 0.06)) * 24.0) * 0.85;
  col += cPortal * portal * (0.35 + 0.3 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WLP16_FLOATING_TORUS_HOOPS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 col = vec3(0.0);

  const int HOOPS = 12;
  for (int i = 0; i < HOOPS; i++) {
    float fi = float(i);
    float z = fract(fi / float(HOOPS) + t * 0.20);
    float rad = 0.06 * exp(z * 2.85) * mix(0.8, 1.22, uScale);
    vec2 center = vec2(sin(t * 0.65 + (1.0 - z) * 3.5), cos(t * 0.52 + (1.0 - z) * 3.0)) * 0.26 * (1.0 - z);

    float w = mix(0.006, 0.028, uThickness) * z + 0.002;
    float dRing = abs(length(p - center) - rad) - w;
    float mask = flatFill(dRing);
    float fade = smoothstep(0.04, 0.24, z) * smoothstep(1.0, 0.86, z);

    vec3 cHoop = proPalette(fract(fi / float(HOOPS) + 0.12));
    col += cHoop * mask * fade * (0.85 + 0.25 * uBeatPulse);
    col += cHoop * exp(-max(dRing, 0.0) * 30.0) * 0.35 * fade;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WLP16_HIGHKEY_FLUXTUBE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;

  float r = max(length(p), 0.03);
  float a = atan(p.y, p.x);
  float depth = 1.0 / r + t * 1.5;

  float spokes = abs(fract(a * (18.0 + floor(uComplexity * 18.0)) / TAU) - 0.5);
  float rings = abs(fract(depth * mix(1.8, 4.0, uScale)) - 0.5);
  float w = mix(0.04, 0.14, uThickness);
  float wire = max(smoothstep(w, w * 0.2, spokes), smoothstep(w, w * 0.2, rings));

  // Crisp high-key bright outer halo & deep dark turbine core
  float brightWall = smoothstep(0.18, 0.95, r);
  vec3 cTint = mix(vec3(0.88, 0.96, 1.0), proPalette(0.55), 0.35);
  vec3 col = mix(vec3(0.02, 0.04, 0.08), cTint, brightWall) * (1.0 - wire * 0.85);
  col += proPalette(0.68) * wire * smoothstep(0.05, 0.45, r) * (0.75 + 0.25 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WLP16_RIBBED_ARCH_VAULT = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = max(length(p), 0.03);
  float a = atan(p.y, p.x);

  float ribs = 10.0 + floor(uComplexity * 12.0);
  float ribVal = cos(a * ribs + sin(1.0 / r - t * 2.0) * (0.6 + uChaos * 0.5));
  float ridge = pow(max(0.5 + 0.5 * ribVal, 0.0001), mix(2.5, 5.5, uThickness));
  float rings = 0.5 + 0.5 * cos(1.6 / r * mix(0.8, 1.8, uScale) - t * 2.5);

  vec3 cDark = proPalette(0.14) * 0.18;
  vec3 cRim = proPalette(0.68);
  vec3 col = mix(cDark, cRim, ridge * (0.45 + 0.55 * rings)) * smoothstep(0.03, 0.25, r);
  col += cRim * exp(-r * 5.2) * (0.4 + 0.3 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WLP16_HELIX_SPRING_TUBE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 col = vec3(0.0);

  // Spiral spring coil descending into dark radial rays
  float r = length(p);
  float a = atan(p.y, p.x);
  float rays = pow(max(0.5 + 0.5 * cos(a * 16.0 - t * 0.6), 0.0001), 4.0);
  col += proPalette(0.18) * rays * smoothstep(0.15, 0.85, r) * 0.35;

  const int COILS = 28;
  for (int i = 0; i < COILS; i++) {
    float fi = float(i);
    float z = fract(fi / float(COILS) + t * 0.16);
    float rad = 0.04 * exp(z * 2.95) * mix(0.8, 1.2, uScale);
    float ang = fi * 0.55 - t * 2.4;
    vec2 segPos = vec2(cos(ang), sin(ang)) * rad * 0.22;
    float dCoil = abs(length(p - segPos) - rad * 0.65);
    float w = mix(0.004, 0.018, uThickness) * z + 0.002;
    float fade = smoothstep(0.04, 0.22, z) * smoothstep(1.0, 0.84, z);
    col += renderNeonTube(dCoil, w, proPalette(fract(0.32 + z * 0.45))) * fade * 0.42;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WLP16_CURVED_SQUARE_HALL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 col = vec3(0.0);

  // Curved glowing golden/palette square tunnel walls
  vec2 c = vec2(sin(t * 0.4) * 0.22, cos(t * 0.3) * 0.12);
  vec2 q = p - c;
  float dBox = max(abs(q.x), abs(q.y));
  float depth = 1.0 / max(dBox, 0.03) + t * 1.8;

  float panel = 0.5 + 0.5 * sin(depth * mix(2.2, 5.2, uScale));
  float cornerEdge = exp(-abs(abs(q.x) - abs(q.y)) * 18.0);
  float glowWall = smoothstep(0.04, 0.45, dBox);

  vec3 cWall = proPalette(0.18 + panel * 0.22);
  col = cWall * (0.25 + 0.75 * panel) * glowWall * (0.75 + 0.35 * cornerEdge);
  col += mix(cWall, vec3(1.0), 0.55) * exp(-dBox * 6.5) * (0.55 + 0.3 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WLP16_HYPERBOX_DATA_HALL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  vec3 col = vec3(0.0);

  float ax = abs(p.x);
  float ay = abs(p.y);
  bool isTB = (ay > ax * 0.75);
  float u = isTB ? p.x / max(ay, 0.03) : p.y / max(ax, 0.03);
  float z = (isTB ? 1.0 / max(ay, 0.03) : 1.0 / max(ax, 0.03)) + t * 2.2;

  vec2 g = vec2(u * mix(3.0, 6.0, uScale), z * mix(2.0, 4.0, uComplexity));
  vec2 cid = floor(g);
  vec2 f = fract(g) - 0.5;
  float h = hash21(cid);

  float win = flatFill(sdRoundedBox(f, vec2(0.32, 0.24), 0.04)) * step(0.45, h);
  float frame = flatStroke(sdBox2D(f, vec2(0.42)), mix(0.02, 0.06, uThickness));
  float fog = smoothstep(0.03, 0.28, max(ax * 0.75, ay));

  vec3 cData = proPalette(fract(h * 0.8 + 0.15));
  col = (cData * win * (0.5 + 0.5 * sin(t * 2.5 + h * TAU)) + proPalette(0.68) * frame * 0.65) * fog;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WLP16_EQ_CYLINDER_TUNNEL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float r = max(length(p), 0.035);
  float a = atan(p.y, p.x);

  float cols = 18.0 + floor(uComplexity * 18.0);
  float colId = floor(a * cols / TAU);
  float depth = 1.1 / r + t * 2.0;
  float rowId = floor(depth * mix(2.5, 5.5, uScale));

  float eqBar = 0.5 + 0.5 * sin(colId * 0.9 - t * 3.0 + rowId * 0.4);
  float activeBar = step(0.38 - 0.18 * uBeatPulse, eqBar);
  float cellU = abs(fract(a * cols / TAU) - 0.5);
  float cellV = abs(fract(depth * mix(2.5, 5.5, uScale)) - 0.5);

  float mask = smoothstep(0.38, 0.22, cellU) * smoothstep(0.38, 0.22, cellV) * activeBar;
  vec3 cBar = proPalette(fract(colId / cols + eqBar * 0.35));
  vec3 col = cBar * mask * smoothstep(0.04, 0.28, r) * (0.85 + 0.35 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WLP16_ENERGY_SPIRAL_WELL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float r = length(p);
  float a = atan(p.y, p.x);

  vec3 col = vec3(0.0);
  const int RINGS = 7;
  for (int i = 0; i < RINGS; i++) {
    float fi = float(i);
    float baseR = (0.14 + fi * 0.11) * mix(0.75, 1.25, uScale);
    float wobble = sin(a * (2.0 + mod(fi, 3.0)) + t * (1.2 + fi * 0.2)) * 0.045 * (1.0 + uChaos);
    float dRing = abs(r - (baseR + wobble));
    float arc = 0.45 + 0.55 * sin(a * 2.0 - t * 1.8 + fi * 1.1);
    float w = mix(0.004, 0.018, uThickness);
    vec3 c = proPalette(fract(0.14 + fi * 0.13));
    col += renderNeonTube(dRing, w, c) * arc * (0.8 + 0.3 * uBeatPulse);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WLP16_KNOCKOUT_CUBE_TUBE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;

  float ax = abs(p.x);
  float ay = abs(p.y);
  bool isTB = (ay > ax * 0.72);
  float u = isTB ? p.x / max(ay, 0.03) : p.y / max(ax, 0.03);
  float z = (isTB ? 1.0 / max(ay, 0.03) : 1.0 / max(ax, 0.03)) + t * 1.9;

  vec2 g = vec2(u * mix(2.5, 5.5, uScale), z * mix(1.6, 3.5, uComplexity));
  vec2 cid = floor(g);
  vec2 f = fract(g) - 0.5;
  float h = hash21(cid);

  float knock = step(0.32, h);
  float dTile = sdBox2D(f, vec2(0.42));
  vec2 eps = vec2(0.01, 0.0);
  vec2 grad = vec2(
    sdBox2D(f + eps.xy, vec2(0.42)) - sdBox2D(f - eps.xy, vec2(0.42)),
    sdBox2D(f + eps.yx, vec2(0.42)) - sdBox2D(f - eps.yx, vec2(0.42))
  );
  float fog = smoothstep(0.03, 0.28, max(ax * 0.72, ay));
  vec3 cTile = shadeBevelShape(dTile, grad, 0.14, proPalette(fract(h * 0.7)), proPalette(0.75), 0.85);
  vec3 col = cTile * knock * fog * (0.85 + 0.25 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WLP16_CHEVRON_TIME_WARP = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.58;
  vec3 col = vec3(0.0);

  float r = max(length(p), 0.03);
  float a = atan(p.y, p.x);

  // High-speed radial warp streaks + octagonal chevron rings
  float streaks = abs(fract(a * (16.0 + floor(uComplexity * 16.0)) / TAU) - 0.5);
  float streakBeam = exp(-streaks * 24.0) * smoothstep(0.04, 0.3, r);
  float speedWave = fract(1.2 / r + t * 2.4);

  const int GATES = 6;
  for (int i = 0; i < GATES; i++) {
    float fi = float(i);
    float z = fract(fi / float(GATES) + t * 0.30);
    float sz = 0.06 * exp(z * 2.9) * mix(0.8, 1.2, uScale);
    float dBox = abs(sdDiamond(p, sz));
    float fade = smoothstep(0.05, 0.22, z) * smoothstep(1.0, 0.85, z);
    col += renderNeonTube(dBox, mix(0.004, 0.014, uThickness) * z + 0.001, proPalette(0.72)) * fade;
  }

  col += proPalette(0.24) * streakBeam * (0.45 + 0.65 * speedWave) * (0.85 + 0.35 * uBeatPulse);
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WLP16_GLASS_LATTICE_FLIGHT = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 col = vec3(0.0);

  // Immersive flight through 3D metallic glass truss lattice
  const int PLANES = 8;
  for (int i = 0; i < PLANES; i++) {
    float fi = float(i);
    float z = fract(fi / float(PLANES) + t * 0.20);
    float sc = mix(1.2, 3.2, uScale) / max(1.0 - z * 0.78, 0.12);
    vec2 qp = p * rot2D(0.35 + z * 0.15) * sc + vec2(sin(t * 0.3) * 0.4, t * 0.5);
    vec2 f = fract(qp) - 0.5;
    float dTruss = min(abs(f.x), abs(f.y)) - mix(0.02, 0.06, uThickness);
    float dDiag = abs(abs(f.x) - abs(f.y)) * 0.7071 - mix(0.01, 0.035, uThickness);
    float beam = max(flatFill(dTruss), flatFill(dDiag) * 0.65);
    float fade = smoothstep(0.05, 0.25, z) * smoothstep(1.0, 0.75, z);

    vec3 cGlass = mix(vec3(0.75, 0.82, 0.94), proPalette(0.45 + fi * 0.08), 0.38);
    col += cGlass * beam * fade * 0.48;
  }

  col *= (0.88 + 0.25 * uBeatPulse);
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

export const EXTRA_SHADERS_HEX_WLP = [
  // BANK HEX16 (248..263)
  SHADER_HEX16_PISTON_WALL_3D,
  SHADER_HEX16_STEEL_X_WALL,
  SHADER_HEX16_CUBE_MANDALA_3D,
  SHADER_HEX16_GOLD_TEMPLE_3D,
  SHADER_HEX16_GEO_CORRIDOR,
  SHADER_HEX16_BRUTAL_MIRROR_HALL,
  SHADER_HEX16_ICE_ORIGAMI_3D,
  SHADER_HEX16_BRONZE_MACRO_CUBES,
  SHADER_HEX16_LOWPOLY_CRYSTALS,
  SHADER_HEX16_POLYFLOW_MESH,
  SHADER_HEX16_STRIPED_OCTAS,
  SHADER_HEX16_WIRE_CUBE_LATTICE,
  SHADER_HEX16_SPIRAL_BLOCKS_3D,
  SHADER_HEX16_FLUTED_MONOLITH,
  SHADER_HEX16_DARK_CRYSTAL_TUNNEL,
  SHADER_HEX16_VECTOR_SHARD_BURST,
  // BANK WLP16 (264..279)
  SHADER_WLP16_HAZARD_BULKHEAD,
  SHADER_WLP16_MOLTEN_VORONOI,
  SHADER_WLP16_ORGANIC_CHROME_TUBE,
  SHADER_WLP16_CURVED_STRIPE_WORM,
  SHADER_WLP16_SPLINE_TWIN_VAULT,
  SHADER_WLP16_FLOATING_TORUS_HOOPS,
  SHADER_WLP16_HIGHKEY_FLUXTUBE,
  SHADER_WLP16_RIBBED_ARCH_VAULT,
  SHADER_WLP16_HELIX_SPRING_TUBE,
  SHADER_WLP16_CURVED_SQUARE_HALL,
  SHADER_WLP16_HYPERBOX_DATA_HALL,
  SHADER_WLP16_EQ_CYLINDER_TUNNEL,
  SHADER_WLP16_ENERGY_SPIRAL_WELL,
  SHADER_WLP16_KNOCKOUT_CUBE_TUBE,
  SHADER_WLP16_CHEVRON_TIME_WARP,
  SHADER_WLP16_GLASS_LATTICE_FLIGHT
];
