/**
 * AETHER-VJ: 161 5★-Caliber Replacement Shaders (for former 0–1★ slots)
 * 20 distinct full-screen 3D / volumetric / architectural shader factories modeled after the 52 5★ favorites.
 * Strictly GLSL ES 3.00 compliant: zero inverted smoothstep, guarded pow/div, zero hard pixel cuts.
 * All top-level identifiers are prefixed r01_/R01_ to avoid collisions inside the concatenated IIFE bundle.
 */

import { COMMON_GLSL_HEADER } from './common.glsl.js';
import { REPLACED_01_SPECS } from '../replaced_01_meta.js';

const r01_f = (n) => Number(n).toFixed(4);
const r01_wrap = (body) => `${COMMON_GLSL_HEADER}\n${body}\n`;
const r01_tail = `
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
`;

const r01_shapeExpr = (shape, varName, radExpr) => {
  if (shape === 0) return `sdHexagon(${varName}, ${radExpr})`;
  if (shape === 1) return `sdDiamond(${varName}, ${radExpr})`;
  if (shape === 2) return `sdSquare(${varName}, ${radExpr})`;
  if (shape === 3) return `sdEquilateralTriangle(${varName}, ${radExpr} * 1.12)`;
  if (shape === 4) return `sdRoundedBox(${varName}, vec2(${radExpr} * 0.92), ${radExpr} * 0.24)`;
  return `sdCircle(${varName}, ${radExpr})`;
};

const R01_FACTORIES = {
  // 1. 3D Polygon Portal Tunnels (like #208, #103, #748)
  polyPortalTunnel: (s) => r01_wrap(`
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * ${r01_f(0.46 + s.speed * 0.45)};
  float rLen = length(p);
  vec3 cA = proPalette(${r01_f(s.palA)});
  vec3 cB = proPalette(${r01_f(s.palB)});
  vec3 col = mix(cB, cA, exp(-rLen * 1.6)) * (0.06 + ${r01_f(s.coreGlow * 0.48)} * exp(-rLen * 3.1) * (0.85 + 0.35 * uBeatPulse));

  const int RINGS = ${s.rings};
  for (int i = 0; i < RINGS; i++) {
    float fi = float(i);
    float z = fract(fi / float(RINGS) + t * ${r01_f(s.speed)});
    float rad = 0.08 * exp(z * ${r01_f(s.zoom)}) * mix(0.80, 1.22, uScale);
    float rot = (1.0 - z) * ${r01_f(s.twist)} + sin(t * 0.32) * 0.14;
    vec2 qp = p * rot2D(rot);

    float dOuter = ${r01_shapeExpr(s.shape, 'qp', 'rad')};
    float dInner = ${r01_shapeExpr(s.shape, 'qp', 'rad * 0.87')};
    float panelBand = max(dOuter, -dInner);
    float panelMask = flatFill(panelBand);

    vec2 cellP = qp * (${r01_f(s.dotFreq)} / max(rad, 0.08));
    float ledDot = (1.0 - smoothstep(0.10, 0.28, length(fract(cellP) - 0.5))) * panelMask;

    float spokeMask = 0.0;
    if (mod(fi, 2.0) < 0.5) {
      float ang = atan(qp.y, qp.x);
      float sec = abs(mod(ang, TAU / ${r01_f(s.spokes)}) - PI / ${r01_f(s.spokes)});
      float rDist = length(qp);
      float dSpoke = rDist * sin(sec);
      spokeMask = flatStroke(dSpoke, 0.008 * mix(0.65, 1.45, uThickness) * z) * (1.0 - smoothstep(rad * 0.85, rad * 0.96, rDist));
    }

    float fade = smoothstep(0.04, 0.24, z) * (1.0 - smoothstep(0.84, 1.0, z));
    vec3 metal = mix(cA, vec3(0.08, 0.10, 0.16), 0.72) * panelMask;
    vec3 dots = mix(cB, cA, z * 0.5) * ledDot * (0.52 + 0.38 * uComplexity);
    vec3 frame = renderNeonTube(abs(dOuter), 0.004 * z + 0.0025, mix(cB, cA, fi / float(RINGS)));
    vec3 spokes = mix(cB, vec3(0.96), 0.28) * spokeMask * (0.72 + 0.35 * uBeatPulse);
    col += (metal + dots + frame * 0.65 + spokes) * fade;
  }

  col += mix(cA, vec3(0.98), 0.36) * exp(-rLen * 9.5) * ${r01_f(s.coreGlow)} * (0.78 + 0.38 * uBeatPulse);
${r01_tail}}`),

  // 2. Architectural LED Chevron & Truss Stage Vaults (like #104, #105, #108)
  chevronTrussVault: (s) => r01_wrap(`
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * ${r01_f(s.speed)};
  float bass = clamp(uAudioFFT.x * 0.45 + uBeatPulse * 0.55, 0.0, 1.0);
  vec3 cA = mix(vec3(0.92, 0.95, 1.0), proPalette(${r01_f(s.palA)}), 0.58);
  vec3 cB = proPalette(${r01_f(s.palB)});

  float ax = abs(p.x);
  float dir = ${r01_f(s.dir)};
  float vaultCoord = (${s.mode === 0 ? 'p.y + ax * ' + r01_f(s.slope) : s.mode === 1 ? 'abs(p.y) + ax * ' + r01_f(s.slope) : 'length(vec2(ax * ' + r01_f(s.slope) + ', p.y))'}) * (${r01_f(s.bayScale)} + uScale * 0.65) + t * 0.55 * dir;
  float bayId = floor(vaultCoord);
  float bayF = fract(vaultCoord);
  float trussDist = min(bayF, 1.0 - bayF);

  float ribFreq = ${r01_f(s.ribFreq)} + uComplexity * 8.0;
  float ribCoord = (ax - p.y * 0.62) * ribFreq * 0.5 - t * 1.45 * dir;
  float ribId = floor(ribCoord);
  float ribF = abs(fract(ribCoord) - 0.5);

  float tubeW = 0.05 + uThickness * 0.075;
  float slatSheen = 0.08 + 0.14 * sin(ribF * PI * 2.0);
  float ribLED = (1.0 - smoothstep(tubeW * 0.35, tubeW * 1.35, ribF)) + exp(-ribF * 18.0) * 0.38;
  float chase = 0.48 + 0.52 * sin(ribId * 0.45 - t * 2.6 + bayId * 0.9);

  float trussW = 0.052 + uThickness * 0.028;
  float onTruss = 1.0 - smoothstep(trussW, trussW + 0.018, trussDist);
  float trussRim = exp(-abs(trussDist - trussW) * 42.0) + (1.0 - smoothstep(0.008, 0.024, abs(trussDist - trussW))) * 0.72;

  vec3 gunmetal = vec3(0.045, 0.052, 0.075) * (0.75 + 0.65 * slatSheen);
  vec3 bayCol = gunmetal + mix(cA, cB, 0.5 + 0.5 * sin(bayId * 0.8)) * ribLED * (0.42 + 0.52 * chase + 0.25 * bass);
  vec3 col = mix(bayCol, vec3(0.025, 0.028, 0.042), onTruss * 0.82);
  col += cB * trussRim * (0.64 + 0.32 * bass);
  col += cA * exp(-ax * 8.0) * 0.18;
  col *= 0.72 + 0.28 * smoothstep(0.0, 0.06, ax);
${r01_tail}}`),

  // 3. 3D Beveled Stained-Glass & Crystal Facet Tunnels (like #490, #904, #262)
  stainedGlassTunnel: (s) => r01_wrap(`
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float r = length(p);
  float metric = ${s.metric === 0 ? 'abs(p.x) + abs(p.y)' : s.metric === 1 ? 'max(abs(p.x), abs(p.y))' : 'r'};
  float d = max(metric, 0.055);
  float z = 0.76 / d + t * ${r01_f(s.speed)};
  float a = atan(p.y, p.x) + sin(z * 0.35) * ${r01_f(s.twist * 0.45)} + z * ${r01_f(s.twist * 0.12)};

  vec2 g = vec2(z * ${r01_f(s.tilesV)}, (a + PI) / TAU * ${r01_f(s.tilesU)});
  vec2 cid = floor(g);
  vec2 f = fract(g) - 0.5;
  float dTile = ${s.shape === 0 ? 'sdDiamond(f * rot2D(0.18 * sin(t + hash21(cid) * 6.0)), 0.38)' : s.shape === 1 ? 'sdRoundedBox(f, vec2(0.41), 0.06)' : 'sdHexagon(f, 0.39)'};
  vec2 grad = vec2(dFdx(dTile), dFdy(dTile));
  float hue = fract(${r01_f(s.palA)} + hash21(cid) * 0.42 + z * 0.04);
  vec3 cGlass = mix(proPalette(hue), proPalette(${r01_f(s.palB)}), 0.35 * sin(cid.x * 0.5 + t));
  float depthFade = smoothstep(0.055, 0.28, d);
  float pulse = 0.78 + 0.22 * sin(cid.x * 0.6 - t * 2.4 + hash21(cid) * 6.0);
  vec3 col = shadeBevelShape(dTile, grad, ${r01_f(s.bevel)}, cGlass * pulse, vec3(0.96), 0.92) * depthFade;
  col += cGlass * flatStroke(dTile, 0.018) * 0.48 * depthFade;
  col += mix(proPalette(${r01_f(s.palA)}), vec3(0.98), 0.38) * exp(-d * 6.2) * (0.65 + 0.35 * uBeatPulse);
${r01_tail}}`),

  // 4. Fractured 3D Crystal Kaleidoscopes (like #177, #182, #183, #112)
  fracturedKaleido3D: (s) => r01_wrap(`
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.32;
  float r = length(p);
  float a = atan(p.y, p.x) + t * ${r01_f(s.spin)};
  float sec = TAU / ${r01_f(s.folds)};
  float fa = abs(mod(a, sec) - sec * 0.5);
  vec2 kp = vec2(cos(fa), sin(fa)) * r * mix(0.78, 1.25, uScale) * ${r01_f(s.scale)};
  vec2 gp = kp + vec2(t * ${r01_f(s.drift)}, sin(t * 0.45) * 0.35);
  vec2 cid = floor(gp);
  vec2 f = fract(gp) - 0.5;

  float dTile = ${s.shape === 0 ? 'sdRoundedBox(f, vec2(0.41), 0.06)' : s.shape === 1 ? 'sdDiamond(f, 0.41)' : 'sdHexagon(f, 0.40)'};
  float h = hash21(cid);
  vec3 cBase = proPalette(fract(${r01_f(s.palA)} + h * 0.46 + t * 0.07));
  vec3 cAcc = proPalette(fract(${r01_f(s.palB)} + h * 0.38 - t * 0.05));
  vec2 grad = sign(f) * smoothstep(0.0, 0.18, abs(f));
  vec3 col = shadeBevelShape(dTile, grad, ${r01_f(s.bevel)}, cBase, cAcc, 0.92);
  col += cAcc * (flatStroke(dTile, 0.012) * 0.58 + exp(-abs(dTile) * 20.0) * 0.25) * (0.85 + 0.32 * uBeatPulse);
  col += mix(cBase, cAcc, 0.5) * exp(-r * 3.8) * 0.26;
${r01_tail}}`),

  // 5. Brutalist 3D Voxel & Hyperbox Tunnels (like #211, #274, #277, #680, #815)
  voxelHyperboxCanyon: (s) => r01_wrap(`
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float r = length(p);
  float m = max(abs(p.x), abs(p.y));
  float z = 0.80 / max(m, 0.055);
  float ang = atan(p.y, p.x) + z * ${r01_f(s.twist * 0.08)};
  vec2 uv = ${s.mode === 0
    ? `vec2((ang + PI) / TAU * ${r01_f(s.cols)}, z * 0.55 + t * ${r01_f(s.depthSpd)})`
    : s.mode === 1
      ? `vec2((abs(p.x) > abs(p.y) ? p.y : p.x) * z * 1.15, z * 0.58 + t * ${r01_f(s.depthSpd)})`
      : `vec2(p.x * z * 0.85 + sin(t * 0.3), z * 0.62 + t * ${r01_f(s.depthSpd)})`};
  vec2 cid = floor(uv);
  vec2 f = fract(uv) - 0.5;
  float h = hash21(cid);
  float dBox = sdRoundedBox(f, vec2(0.32 + 0.11 * h), ${r01_f(s.round)});
  vec2 grad = vec2(dFdx(dBox), dFdy(dBox));
  float fog = exp(-z * 0.082) * smoothstep(0.055, 0.28, m);

  vec3 cA = proPalette(${r01_f(s.palA)});
  vec3 cB = proPalette(${r01_f(s.palB)});
  vec3 cEdge = mix(cA, cB, smoothstep(0.2, 0.8, h));
  vec3 block = shadeBevelShape(dBox, grad, 0.09, vec3(0.05, 0.06, 0.10) + cEdge * 0.24 * h, cEdge, 0.92);
  float pulse = 0.55 + 0.45 * sin(cid.y * 0.7 - t * 2.8 + h * 4.0);
  vec3 col = (block + cEdge * exp(-abs(dBox) * 20.0) * ${r01_f(s.glow * 0.65)} * pulse) * fog;
  col += mix(cA, cB, 0.5) * exp(-m * 5.2) * (0.62 + 0.38 * uBeatPulse);
  col += cB * 0.04 * (1.0 - fog);
${r01_tail}}`),

  // 6. Speed-Racer Hyperwarp Vortices (like #278, #812, #814, #912, #976)
  hyperwarpVortex: (s) => r01_wrap(`
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.56;
  float r = max(length(p), 0.032);
  float a = atan(p.y, p.x) + log(r) * ${r01_f(s.twist * 0.28)} + t * 0.18;
  vec3 cA = proPalette(${r01_f(s.palA)});
  vec3 cB = proPalette(${r01_f(s.palB)});

  float streaks = abs(fract(a * (${r01_f(s.streaks)} + floor(uComplexity * 10.0)) / TAU) - 0.5);
  float streakBeam = exp(-streaks * mix(22.0, 11.0, uThickness)) * smoothstep(0.04, 0.30, r);
  float speedWave = fract(1.25 / r + t * ${r01_f(s.speed * 7.5)});
  vec3 col = cA * streakBeam * (0.45 + 0.68 * speedWave) * (0.85 + 0.35 * uBeatPulse);
  col += cB * exp(-r * 3.6) * 0.42;

  const int GATES = ${s.gates};
  for (int i = 0; i < GATES; i++) {
    float fi = float(i);
    float z = fract(fi / float(GATES) + t * ${r01_f(s.speed)});
    float sz = 0.06 * exp(z * 2.95) * mix(0.82, 1.22, uScale);
    vec2 qp = p * rot2D(z * ${r01_f(s.twist * 0.45)});
    float dGate = abs(${r01_shapeExpr(s.gateShape === 0 ? 1 : s.gateShape === 1 ? 0 : s.gateShape === 2 ? 4 : 3, 'qp', 'sz')});
    float fade = smoothstep(0.05, 0.22, z) * (1.0 - smoothstep(0.84, 1.0, z));
    col += renderNeonTube(dGate, mix(0.004, 0.013, uThickness) * z + 0.0015, mix(cB, cA, fi / float(GATES))) * fade * 0.92;
  }

  col += mix(cB, vec3(0.98), 0.45) * exp(-r * 10.0) * (0.72 + 0.38 * uBeatPulse);
${r01_tail}}`),

  // 7. Reflective Slab & Turbine Iris Tunnels (like #210, #810, #811, #911)
  turbineIrisTunnel: (s) => r01_wrap(`
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float r = length(p);
  float a = atan(p.y, p.x) + t * ${r01_f(s.spin)} + ${s.blades === 1 ? 'sin(r * 4.0 - t) * 0.32' : '0.28 / max(r, 0.12)'};
  float slabs = ${r01_f(s.slabs)} + floor(uComplexity * 6.0);
  float u = (a + PI) / TAU * slabs;
  float sid = floor(u);
  float fa = abs(fract(u) - 0.5);
  float z = 0.85 / max(r, 0.075) + t * ${r01_f(s.speed)} + hash11(sid) * 4.0;
  float slabGlow = 0.42 + 0.58 * sin(z * ${r01_f(s.wave)});
  float inSlab = 1.0 - smoothstep(0.28, 0.38, fa);
  float rim = exp(-abs(fa - 0.32) * 28.0);
  float depthFade = smoothstep(0.14, 0.46, r);
  vec3 sc = mix(proPalette(fract(sid / slabs + ${r01_f(s.palA)})), proPalette(${r01_f(s.palB)}), 0.38 * sin(z * 0.5));
  vec3 col = sc * (slabGlow * inSlab * (0.45 + 0.65 * depthFade) + rim * 0.52) * depthFade;

  // Iris rings pulsing toward the camera
  for (int i = 0; i < 4; i++) {
    float iz = fract(float(i) * 0.25 + t * 0.32);
    float ir = 0.10 * exp(iz * 2.5);
    float iFade = smoothstep(0.06, 0.25, iz) * (1.0 - smoothstep(0.82, 1.0, iz));
    col += renderNeonTube(abs(r - ir), 0.006 * iz + 0.002, proPalette(${r01_f(s.palB)})) * iFade * 0.65;
  }
  col += mix(proPalette(${r01_f(s.palB)}), vec3(0.98), 0.38) * exp(-r * 7.5) * (0.58 + 0.35 * uBeatPulse);
${r01_tail}}`),

  // 8. Sacred Cymatic Crystals & Electric Filigree (like #422, #564, #689)
  cymaticMandala3D: (s) => r01_wrap(`
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.38;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec3 cA = proPalette(${r01_f(s.palA)});
  vec3 cB = proPalette(${r01_f(s.palB)});
  vec3 col = mix(cB, cA, exp(-r * 1.4)) * (0.06 + 0.22 * exp(-r * 2.8));

  const int LAYERS = ${s.layers};
  for (int i = 0; i < LAYERS; i++) {
    float fi = float(i);
    float rot = t * (0.28 + fi * 0.10) * (mod(fi, 2.0) < 0.5 ? 1.0 : -1.0);
    float ang = a + rot + r * ${r01_f(s.twist)};
    float wave = cos(ang * ${r01_f(s.petals)}) * sin(r * (${r01_f(s.ringFreq)} + fi * 2.2) - t * (1.4 + fi * 0.25));
    float dIso = abs(wave);
    float line = exp(-dIso * mix(18.0, 8.5, uThickness));
    float sheen = exp(-dIso * 4.5) * 0.22;
    vec3 lc = mix(cA, cB, fi / max(float(LAYERS - 1), 1.0));
    col += lc * (line * 0.78 + sheen) * (0.82 + 0.28 * uBeatPulse) / (1.0 + fi * 0.18);
  }

  col += mix(cA, vec3(0.98), 0.42) * exp(-r * 8.5) * (0.62 + 0.35 * uBeatPulse);
${r01_tail}}`),

  // 9. 3D Liquid Chrome & Iridescent Silk Relief (like #687)
  liquidChromeRelief: (s) => r01_wrap(`
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * ${r01_f(s.speed)};
  float sc = ${r01_f(s.scale)} * mix(0.85, 1.35, uScale);
  vec2 q = p * sc;
  vec2 w = vec2(proFbm(q + vec2(t * 0.25, -t * 0.18)), proFbm(q + vec2(-t * 0.20, t * 0.22) + 4.3));
  float eps = 0.022;
  float hC = sin((proFbm(q + w * ${r01_f(s.warp)}) * ${r01_f(s.folds)}) - t * 1.15);
  float hX = sin((proFbm(q + vec2(eps, 0.0) + w * ${r01_f(s.warp)}) * ${r01_f(s.folds)}) - t * 1.15);
  float hY = sin((proFbm(q + vec2(0.0, eps) + w * ${r01_f(s.warp)}) * ${r01_f(s.folds)}) - t * 1.15);

  vec3 n = normalize(vec3((hC - hX) * 14.0, (hC - hY) * 14.0, 1.0));
  vec3 lDir = normalize(vec3(0.45, 0.62, 0.68));
  float diff = 0.24 + 0.76 * max(dot(n, lDir), 0.0);
  float spec = pow(max(dot(n, normalize(lDir + vec3(0.0, 0.0, 1.0))), 0.0001), ${r01_f(s.spec)}) * 0.94;
  float fres = pow(max(1.0 - max(n.z, 0.0), 0.0001), 2.3);

  vec3 cA = proPalette(fract(${r01_f(s.palA)} + hC * 0.22 + t * 0.04));
  vec3 cB = proPalette(fract(${r01_f(s.palB)} - hC * 0.18));
  vec3 base = mix(cA, cB, 0.5 + 0.5 * hC);
  vec3 col = base * diff * (0.42 + 0.58 * (0.5 + 0.5 * hC)) + cB * fres * 0.68 + mix(cA, vec3(0.98), 0.58) * spec * (0.88 + 0.30 * uBeatPulse);
${r01_tail}}`),

  // 10. 3D Equalizer Mountains & Cyber Circuit Plains (like #205, #721)
  equalizerMountain3D: (s) => r01_wrap(`
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float py = abs(p.y) + 0.055;
  float z = 0.85 / py;
  vec2 uv = vec2(p.x * z, z + t * ${r01_f(s.speed)});
  float fog = exp(-z * 0.09) * smoothstep(0.055, 0.26, py);
  vec3 cA = proPalette(${r01_f(s.palA)});
  vec3 cB = proPalette(${r01_f(s.palB)});

  vec3 col = vec3(0.04, 0.05, 0.09) * fog;
  ${s.mode === 0 ? `
  vec2 g = uv * ${r01_f(s.freq)};
  vec2 f = abs(fract(g) - 0.5);
  float elev = proFbm(vec2(uv.x * 0.35, uv.y * 0.28)) * ${r01_f(s.amp)} * (0.8 + 0.35 * uAudioFFT.x);
  float gridLine = exp(-min(f.x, f.y) * 18.0);
  float ridge = exp(-abs(fract(elev * 5.0 - t * 0.8) - 0.5) * 16.0);
  col += (cA * gridLine * 0.92 + cB * ridge * 0.68) * fog;
  ` : `
  vec2 g = uv * ${r01_f(s.freq)};
  for (int i = 0; i < 3; i++) {
    g = abs(fract(g) - 0.5) * 2.0;
  }
  float trace = min(g.x, g.y);
  float packet = exp(-abs(fract(uv.y * 0.24 - t * 0.9) - 0.5) * 16.0);
  col += (cA * exp(-trace * 9.5) * 1.05 + mix(cA, vec3(0.98), 0.48) * packet * exp(-trace * 11.0)) * fog * (0.88 + 0.30 * uBeatPulse);
  `}

  float mist = exp(-abs(p.y) * 5.4);
  col += mix(cA, cB, 0.5 + 0.2 * sin(t * 0.7)) * mist * (0.48 + 0.24 * uBeatPulse);
${r01_tail}}`),

  // 11. Nested 3D Gimbal Frames & Gyroscope Cages (like #700, #760)
  nestedGimbal3D: (s) => r01_wrap(`
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float r = length(p);
  vec3 cA = proPalette(${r01_f(s.palA)});
  vec3 cB = proPalette(${r01_f(s.palB)});
  vec3 col = mix(cB, cA, exp(-r * 1.6)) * (0.05 + 0.28 * exp(-r * 3.0));
  col += mix(cA, vec3(0.98), 0.40) * exp(-r * 9.0) * (0.68 + 0.35 * uBeatPulse);

  const int COUNT = ${s.count};
  for (int i = 0; i < COUNT; i++) {
    float fi = float(i);
    float rad = (0.16 + fi * 0.13) * mix(0.84, 1.16, uScale) * ${r01_f(s.scale)};
    float spin = t * ${r01_f(s.spin)} * (1.0 + fi * 0.16) * (mod(fi, 2.0) < 0.5 ? 1.0 : -1.0);
    vec2 qp = p * rot2D(spin);
    float dShape = abs(${s.shape === 0 ? 'sdRoundedBox(qp, vec2(rad), rad * 0.14)' : s.shape === 1 ? 'sdDiamond(qp, rad)' : s.shape === 2 ? 'sdHexagon(qp, rad)' : 'sdCircle(qp, rad)'});
    vec3 fc = mix(cA, cB, fi / max(float(COUNT - 1), 1.0));
    float pulse = 0.72 + 0.28 * sin(t * 2.2 - fi * 0.65);
    col += (renderNeonTube(dShape, mix(0.006, 0.018, uThickness), fc) * 0.85 + fc * exp(-dShape * 16.0) * 0.22) * pulse;
    // Orbiting energy node on each frame
    float na = spin * 2.2 + fi * 1.5;
    vec2 nPos = vec2(cos(na), sin(na)) * rad;
    col += mix(fc, vec3(0.98), 0.58) * exp(-length(p - nPos) * 20.0) * 0.62;
  }
${r01_tail}}`),

  // 12. Cobalt PCB & Matrix Data Corridors (like #438, #905, #909)
  cyberMatrixCorridor: (s) => r01_wrap(`
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.50;
  float m = max(abs(p.x) * 0.85, abs(p.y));
  float z = 0.78 / max(m, 0.055);
  float isSide = smoothstep(-0.04, 0.04, abs(p.x) * 0.85 - abs(p.y));
  vec2 uvSide = vec2(z * 0.6 + t * ${r01_f(s.speed)}, p.y * z * 0.9);
  vec2 uvFloor = vec2(p.x * z * 0.9, z * 0.6 + t * ${r01_f(s.speed)});
  vec2 uv = mix(uvFloor, uvSide, isSide);
  vec2 g = uv * ${r01_f(s.cols * 0.24)};
  vec2 cid = floor(g);
  vec2 f = fract(g) - 0.5;
  float h = hash21(cid);
  float fog = exp(-z * 0.088) * smoothstep(0.055, 0.26, m);

  vec3 cA = proPalette(${r01_f(s.palA)});
  vec3 cB = proPalette(${r01_f(s.palB)});
  vec3 col = vec3(0.03, 0.045, 0.085) * fog;
  ${s.mode === 0 ? `
  float stream = fract(uv.y * 0.45 - t * (1.2 + h * 1.4) + h * 6.0);
  float head = exp(-abs(stream - 0.82) * 14.0);
  float glyph = (1.0 - smoothstep(0.28, 0.44, max(abs(f.x), abs(f.y)))) * smoothstep(0.22, 0.78, sin(f.y * 14.0 + h * 12.0));
  col += (cA * glyph * (0.35 + 0.85 * stream) + mix(cA, vec3(0.98), 0.55) * head * 0.75) * fog;
  ` : `
  float edge = min(0.5 - abs(f.x), 0.5 - abs(f.y));
  float pad = 1.0 - smoothstep(0.08, 0.16, length(f));
  float track = exp(-edge * 22.0);
  float pulse = exp(-abs(fract(z * 0.35 - t * 1.2 + h) - 0.5) * 14.0);
  col += (cA * (track * 0.85 + pad * 0.72 * smoothstep(0.5, 0.85, h)) + cB * pulse * track * 0.92) * fog;
  `}
  col += mix(cA, cB, 0.45) * exp(-m * 5.6) * (0.58 + 0.35 * uBeatPulse);
${r01_tail}}`),

  // 13. Galactic Gravity Wells & Bokeh Spirals (like #973, #821)
  galacticGravityWell: (s) => r01_wrap(`
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  float a = atan(p.y, p.x);
  float spiral = a + ${r01_f(s.tight)} * log(max(r, 0.045)) - t * ${r01_f(s.speed)};
  float arms = pow(max(0.5 + 0.5 * cos(spiral * ${r01_f(s.arms)}), 0.0001), 2.3);
  vec2 sp = vec2(spiral * 6.0, r * 22.0);
  float star = smoothstep(0.72, 0.96, hash21(floor(sp))) * exp(-length(fract(sp) - 0.5) * 7.5);
  vec3 cA = proPalette(${r01_f(s.palA)});
  vec3 cB = proPalette(${r01_f(s.palB)});
  vec3 col = mix(cB, cA, arms) * arms * exp(-r * 1.35) * (0.58 + 0.85 * star);
  col += cB * 0.05 + mix(cA, vec3(0.98), 0.48) * exp(-r * 5.2) * (0.85 + 0.35 * uBeatPulse);

  const int RINGS = ${s.rings};
  for (int i = 0; i < RINGS; i++) {
    float fi = float(i);
    float rad = 0.24 + fi * 0.22 + 0.03 * sin(t + fi * 1.5);
    col += renderNeonTube(abs(r - rad), 0.005, mix(cA, cB, fi / max(float(RINGS), 1.0))) * 0.42;
  }
${r01_tail}}`),

  // 14. Full-Screen 3D Beveled Kinetic Monolith & Op-Art Walls (like #424, #260, #337)
  kineticMonolithWall: (s) => r01_wrap(`
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec2 gp = p * (${r01_f(s.dens)} * mix(0.82, 1.25, uScale)) + vec2(t * 0.22, -t * 0.16);
  vec2 cid = floor(gp);
  vec2 f = fract(gp) - 0.5;
  float wave = 0.5 + 0.5 * sin(length(cid) * 0.65 - t * ${r01_f(s.waveSpd)} + 0.45 * uBeatPulse);
  float sz = mix(0.32, 0.44, wave * 0.7 + uThickness * 0.3);
  float dTile = ${s.shape === 0 ? 'sdHexagon(f, sz)' : s.shape === 1 ? 'sdRoundedBox(f, vec2(sz), 0.07)' : s.shape === 2 ? 'sdSquare(f, sz * 0.92)' : 'sdDiamond(f, sz * 1.02)'};
  vec2 grad = vec2(dFdx(dTile), dFdy(dTile));
  vec3 cA = proPalette(fract(${r01_f(s.palA)} + wave * 0.26 + hash21(cid) * 0.12));
  vec3 cB = proPalette(${r01_f(s.palB)});
  vec3 bg = cB * 0.08 + cA * exp(-abs(dTile) * 18.0) * 0.45 * wave;
  vec3 tile = shadeBevelShape(dTile, grad, ${r01_f(s.bevel)}, mix(vec3(0.06, 0.07, 0.12), cA, 0.35 + 0.65 * wave), cB, 0.94);
  vec3 col = mix(bg, tile, 1.0 - smoothstep(-0.008, 0.012, dTile));
${r01_tail}}`),

  // 15. Stadium Laser Fans & Volumetric Prism Beams (like #751, #103)
  stadiumLaserTruss: (s) => r01_wrap(`
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * ${r01_f(s.speed)};
  vec3 cA = proPalette(${r01_f(s.palA)});
  vec3 cB = proPalette(${r01_f(s.palB)});
  vec3 col = mix(cB, cA, smoothstep(-1.0, 1.0, -p.y)) * (0.06 + 0.18 * exp(-length(p) * 2.1));

  float acc = 0.0;
  const int BEAMS = ${s.beams};
  for (int i = 0; i < BEAMS; i++) {
    float fi = float(i);
    float frac = fi / max(float(BEAMS - 1), 1.0) - 0.5;
    vec2 orig = ${s.originMode === 0
      ? 'vec2(frac * 2.4, -1.15)'
      : s.originMode === 1
        ? 'vec2(mod(fi, 2.0) < 0.5 ? -1.45 : 1.45, 0.85)'
        : 'vec2(0.0, 1.15)'};
    float ang = ${s.originMode === 0
      ? '1.5708 + frac * 0.85 + 0.25 * sin(t * 0.9 + fi * 0.6)'
      : s.originMode === 1
        ? '(mod(fi, 2.0) < 0.5 ? -0.45 : -2.69) + frac * 0.72 + 0.22 * sin(t * 1.1 + fi)'
        : '-1.5708 + frac * 1.65 + 0.28 * cos(t * 0.85 + fi * 0.5)'};
    vec2 dir = vec2(cos(ang), sin(ang));
    float dLine = abs(dot(p - orig, vec2(-dir.y, dir.x)));
    float core = exp(-dLine * mix(34.0, 14.0, uThickness));
    float haze = exp(-dLine * 8.0) * 0.28;
    float pulse = 0.55 + 0.45 * sin(t * 2.2 + fi * 0.85);
    vec3 bc = mix(cA, cB, fi / max(float(BEAMS - 1), 1.0));
    col += bc * (core * 0.72 + haze) * pulse * (0.65 + 0.35 * uBeatPulse);
    acc += core * pulse;
  }

  col += mix(vec3(0.98), cA, 0.35) * pow(max(acc * 0.35, 0.0001), 2.1) * 0.48;
${r01_tail}}`),

  // 16. Bioluminescent Voronoi Crystal & Caustic Webs (like #405)
  voronoiCrystalCathedral: (s) => r01_wrap(`
float r01_voronoi(vec2 x, float t) {
  vec2 n = floor(x);
  vec2 f = fract(x);
  float m1 = 8.0, m2 = 8.0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = vec2(float(i), float(j));
      vec2 o = hash22(n + g);
      o = 0.5 + 0.42 * sin(t * 1.35 + TAU * o);
      vec2 r = g + o - f;
      float d = dot(r, r);
      if (d < m1) { m2 = m1; m1 = d; }
      else if (d < m2) { m2 = d; }
    }
  }
  return sqrt(max(m2, 0.0001)) - sqrt(max(m1, 0.0001));
}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * ${r01_f(s.speed)};
  float sc = ${r01_f(s.scale)} * mix(0.85, 1.32, uScale);
  float e1 = r01_voronoi(p * sc + vec2(t * 0.14, -t * 0.10), t);
  float e2 = r01_voronoi(p * sc * 0.62 - vec2(t * 0.11, t * 0.09) + 3.1, t * 0.72);
  vec3 cA = proPalette(${r01_f(s.palA)});
  vec3 cB = proPalette(${r01_f(s.palB)});
  float sss = exp(-e1 * 3.8);
  float ridge = pow(max(1.0 - clamp(e1 * 2.5, 0.0, 1.0), 0.0001), ${r01_f(s.ridge)});
  vec3 col = cB * (0.14 + 0.42 * exp(-e2 * 3.2)) + cA * (exp(-e2 * 8.5) * 0.28 + sss * 0.44);
  col += renderNeonTube(e1, mix(0.020, 0.058, uThickness), cA) * (0.85 + 0.30 * uBeatPulse);
  col += mix(cA, vec3(0.98), 0.56) * ridge * (0.68 + 0.32 * uBeatPulse);
${r01_tail}}`),

  // 17. Twisted Ribbed Abyss & Torus Wormholes (like #718, #212)
  spiralRibbedAbyss: (s) => r01_wrap(`
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float r = max(length(p), 0.04);
  float a = atan(p.y, p.x);
  float depth = 0.82 / r + t * ${r01_f(s.speed)};
  float twist = a + log(r) * ${r01_f(s.twist)} + sin(depth * 0.55) * 0.24;
  float ribs = sin(twist * ${r01_f(s.ribs)} + depth * 0.9);
  float seam = abs(ribs);
  float depthFade = smoothstep(0.05, 0.36, r);
  vec3 cA = proPalette(${r01_f(s.palA)});
  vec3 cB = proPalette(${r01_f(s.palB)});
  float bodyShade = 0.35 + 0.65 * (0.5 + 0.5 * ribs);
  float neon = exp(-seam * mix(16.0, 7.5, uThickness));
  vec3 col = mix(cB * 0.25, cA, bodyShade) * (0.42 * bodyShade + neon * 0.95) * depthFade;
  col += mix(cA, cB, 0.5) * exp(-abs(fract(depth * 0.65) - 0.5) * 14.0) * 0.42 * depthFade;
  col += mix(cA, vec3(0.98), 0.42) * exp(-r * 6.8) * (0.72 + 0.35 * uBeatPulse);
${r01_tail}}`),

  // 18. 360° Cylindrical LED Equalizer Tunnels (like #275, #651)
  cylinderEqualizerTunnel: (s) => r01_wrap(`
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float r = max(length(p), 0.045);
  float a = atan(p.y, p.x) + (0.28 / r) * ${r01_f(s.twist)};
  float cols = ${r01_f(s.cols)} + floor(uComplexity * 8.0);
  float u = (a + PI) / TAU * cols;
  float cid = floor(u);
  float fu = abs(fract(u) - 0.5);
  float z = 0.84 / r + t * ${r01_f(s.speed)};
  float barAmp = 0.28 + 0.56 * pow(max(0.5 + 0.5 * sin(cid * 0.85 - t * 2.8), 0.0001), 1.5) * (0.85 + 0.35 * uAudioFFT.x);
  float seg = abs(fract(z * 1.6) - 0.5);
  float barMask = (1.0 - smoothstep(0.24, 0.36, fu)) * (1.0 - smoothstep(barAmp * 0.36, barAmp * 0.48, seg));
  float depthFade = smoothstep(0.06, 0.34, r);
  vec3 cA = proPalette(fract(${r01_f(s.palA)} + cid / cols * 0.45));
  vec3 cB = proPalette(${r01_f(s.palB)});
  vec3 col = mix(cA, cB, 0.32 * sin(z * 0.8)) * (barMask * 0.95 + exp(-fu * 14.0) * 0.22) * depthFade;
  col += cB * exp(-abs(fract(z * 0.4) - 0.5) * 18.0) * 0.48 * depthFade;
  col += mix(cA, vec3(0.98), 0.38) * exp(-r * 6.6) * (0.68 + 0.35 * uBeatPulse);
${r01_tail}}`),

  // 19. Electro Disco Cube & Chrome Sphere Tubes (like #760, #932, #821)
  discoCubeBokehTube: (s) => r01_wrap(`
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float r = max(length(p), 0.05);
  float a = atan(p.y, p.x) + log(r) * ${r01_f(s.twist)};
  vec2 uv = vec2((a + PI) / TAU * ${r01_f(s.count)}, 0.86 / r + t * ${r01_f(s.speed)});
  vec2 cid = floor(uv);
  vec2 f = fract(uv) - 0.5;
  float h = hash21(cid);
  float depthFade = smoothstep(0.06, 0.32, r);
  vec3 cA = proPalette(fract(${r01_f(s.palA)} + h * 0.45 + t * 0.05));
  vec3 cB = proPalette(${r01_f(s.palB)});

  vec3 col = mix(cB, cA, 0.35) * 0.06;
  ${s.mode === 0 ? `
  float rad = mix(0.24, 0.42, 0.4 + 0.6 * h);
  float d = length(f);
  float m = 1.0 - smoothstep(rad - 0.04, rad + 0.04, d);
  float zN = sqrt(max(rad * rad - min(d, rad * 0.999) * min(d, rad * 0.999), 0.0001)) / max(rad, 0.01);
  vec3 n = normalize(vec3(f / max(rad, 0.01), zN));
  float diff = 0.25 + 0.75 * max(dot(n, normalize(vec3(0.45, 0.62, 0.64))), 0.0);
  float spec = pow(max(dot(n, normalize(vec3(0.35, 0.55, 0.90))), 0.0001), 20.0) * 0.92;
  float fres = pow(max(1.0 - max(n.z, 0.0), 0.0001), 2.3);
  col += (cA * diff + cB * fres * 0.62 + vec3(0.98) * spec) * m * depthFade + cA * exp(-d * 4.5) * 0.24 * depthFade;
  ` : `
  float dBox = sdRoundedBox(f * rot2D(h * 0.6 + sin(t + h * 6.0) * 0.25), vec2(0.36), 0.05);
  vec2 grad = vec2(dFdx(dBox), dFdy(dBox));
  col += (shadeBevelShape(dBox, grad, 0.10, cA, cB, 0.94) + cB * exp(-abs(dBox) * 20.0) * 0.38) * depthFade;
  `}
  col += mix(cA, vec3(0.98), 0.42) * exp(-r * 6.2) * (0.72 + 0.35 * uBeatPulse);
${r01_tail}}`),

  // 20. Prismatic Mirror Halls & Infinity Arches (like #432, #478, #215)
  prismaticMirrorHall: (s) => r01_wrap(`
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  float r = length(p);
  vec3 cA = proPalette(${r01_f(s.palA)});
  vec3 cB = proPalette(${r01_f(s.palB)});
  vec3 col = mix(cB, cA, exp(-r * 1.4)) * (0.06 + 0.22 * exp(-abs(p.y) * 3.8));

  // Reflective floor + ceiling subtle perspective lines
  float py = max(abs(p.y), 0.05);
  float rz = 0.72 / py;
  float refGrid = exp(-abs(fract(p.x * rz * 0.65) - 0.5) * 18.0) * exp(-rz * 0.11) * smoothstep(0.05, 0.26, py);
  col += cB * refGrid * 0.34;

  const int ARCHES = ${s.arches};
  for (int i = 0; i < ARCHES; i++) {
    float fi = float(i);
    float z = fract(fi / float(ARCHES) + t * ${r01_f(s.speed)});
    float sz = 0.09 * exp(z * 2.75) * mix(0.84, 1.18, uScale);
    float dArch = abs(${s.shape === 0 ? 'sdRoundedBox(p, vec2(sz * 1.18, sz * 0.78), sz * 0.12)' : s.shape === 1 ? 'sdSquare(p, sz * 0.92)' : 'sdHexagon(p, sz * 0.96)'});
    float fade = smoothstep(0.05, 0.24, z) * (1.0 - smoothstep(0.84, 1.0, z));
    vec3 ac = mix(cA, cB, fi / float(ARCHES));
    col += (renderNeonTube(dArch, mix(0.005, 0.015, uThickness) * z + 0.002, ac) * 0.88 + ac * exp(-dArch * 16.0) * 0.24) * fade;
  }

  col += mix(cA, vec3(0.98), 0.42) * exp(-r * 8.0) * (0.68 + 0.36 * uBeatPulse);
${r01_tail}}`)
};

export const REPLACED_01_SHADERS = Object.fromEntries(
  REPLACED_01_SPECS.map((spec) => [spec.id, R01_FACTORIES[spec.family](spec)])
);
