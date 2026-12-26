/**
 * AETHER-VJ: 32 Complete Production-Grade GLSL Fragment Shaders
 *   - BANK A (0..7)  [GEO]: Orthographic 2D Geometry, Squares, Triangles & Polygons
 *   - BANK B (8..15) [KIN]: Dynamic Line Weights (Thin <-> Giant), L-to-R Sweeps & Kinetic Arrays
 *   - BANK C (16..23)[FLT]: Pure Flat Vector Graphics (Zero Glow / Zero FX, Color & Stroke Morphing)
 *   - BANK D (24..31)[SPC]: Architectural Portals, Horizon Grids, Vector Topography, 3D SDF & Audio Geometry
 */

import { COMMON_GLSL_HEADER } from './common.glsl.js';
import { EXTRA_SHADERS_P_TO_T } from './generators_extra_1.glsl.js';
import { EXTRA_SHADERS_U_TO_Y } from './generators_extra_2.glsl.js';
import { EXTRA_SHADERS_Z_TO_AB } from './generators_extra_3.glsl.js';
import { EXTRA_SHADERS_AC_TO_AE } from './generators_extra_4.glsl.js';
import { EXTRA_SHADERS_HEX_WLP } from './generators_extra_5.glsl.js';
import { EXTRA_SHADERS_TLK_HYP } from './generators_extra_6.glsl.js';
import { EXTRA_SHADERS_HUD_EQ } from './generators_extra_7.glsl.js';
import { EXTRA_SHADERS_SCU_STR } from './generators_extra_8.glsl.js';
import { EXTRA_SHADERS_MAP_FER } from './generators_extra_9.glsl.js';
import { EXTRA_SHADERS_SAC_GOB } from './generators_extra_10.glsl.js';
import { EXTRA_SHADERS_LAS_COS } from './generators_extra_11.glsl.js';
import { EXTRA_SHADERS_ARC_HYT } from './generators_extra_12.glsl.js';
import { EXTRA_SHADERS_AUD_SPH } from './generators_extra_13.glsl.js';
import { EXTRA_SHADERS_POL_ORG } from './generators_extra_14.glsl.js';
import { EXTRA_SHADERS_DSC_DSP } from './generators_extra_15.glsl.js';
import { EXTRA_SHADERS_EDG_PLX } from './generators_extra_16.glsl.js';
import { EXTRA_SHADERS_WHT_SYN } from './generators_extra_17.glsl.js';
import { EXTRA_SHADERS_DRK_WRM } from './generators_extra_18.glsl.js';
import { EXTRA_SHADERS_GMB_FRX } from './generators_extra_19.glsl.js';
import { EXTRA_SHADERS_MCH_SQR } from './generators_extra_20.glsl.js';
import { EXTRA_SHADERS_ORB_RBG } from './generators_extra_21.glsl.js';
import { EXTRA_SHADERS_EQX_TUN } from './generators_extra_22.glsl.js';
import { EXTRA_SHADERS_DKM_TRC } from './generators_extra_23.glsl.js';
import { EXTRA_SHADERS_INT_RAD } from './generators_extra_24.glsl.js';
import { EXTRA_SHADERS_FLX_SPD } from './generators_extra_25.glsl.js';
import { EXTRA_SHADERS_LNG_VJT } from './generators_extra_26.glsl.js';
import { EXTRA_SHADERS_LIQ_CSM } from './generators_extra_27.glsl.js';
import { EXTRA_SHADERS_RDN_CYB } from './generators_extra_28.glsl.js';
import { EXTRA_SHADERS_LSR_FRF } from './generators_extra_29.glsl.js';
import { EXTRA_SHADERS_SRF_SCR } from './generators_extra_30.glsl.js';
import { EXTRA_SHADERS_HTN_ELN } from './generators_extra_31.glsl.js';
import { EXTRA_SHADERS_CST_GBO } from './generators_extra_32.glsl.js';
import { EXTRA_SHADERS_W16_W19 } from './generators_extra_33.glsl.js';
import { EXTRA_SHADERS_W20_W23 } from './generators_extra_34.glsl.js';
import { EXTRA_SHADERS_W24_W27 } from './generators_extra_35.glsl.js';
import { EXTRA_SHADERS_W28_W29 } from './generators_extra_36.glsl.js';
import { REPLACED_01_SHADERS } from './generators_replacements_01.glsl.js';

// ============================================================================
// BANK A (0..7) [GEO]: ORTHOGRAPHIC 2D GEOMETRY, SQUARES & TRIANGLES
// ============================================================================

const SHADER_KINETIC_SQUARES = `${COMMON_GLSL_HEADER}
float geoFrameSdf0(vec2 qp, float radius, float shapeIdx) {
  int k = int(mod(floor(shapeIdx), 4.0));
  if (k == 0) return sdSquare(qp, radius);
  if (k == 1) return sdDiamond(qp, radius);
  if (k == 2) return sdHexagon(qp, radius * 0.96);
  return sdCircle(qp, radius);
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  vec3 color = vec3(0.0);

  // Marcos geometricos acompasados al beat (expansion ritmica limpia + destellos en esquinas)
  const int NUM_FRAMES = 8;
  float numActive = float(4 + int(uComplexity * 4.0));
  float morphT = uTime * 0.16 + uEntropy * 0.13;
  float baseShape = floor(morphT);
  float blend = smoothstep(0.68, 0.98, fract(morphT));
  float flowRate = 0.20 + uScale * 0.08;
  float beatZoom = 1.0 + 0.10 * uBeatPulse;

  for (int i = 0; i < NUM_FRAMES; i++) {
    float fi = float(i);
    if (fi >= numActive) break;
    float z = fract(fi / numActive + uTime * flowRate);
    float radius = 0.075 * exp(z * 2.95) * (0.82 + uScale * 0.36) * beatZoom;

    float baseW = mix(0.0024, 0.015 + uThickness * 0.018, z * z);
    float gap = baseW * 2.4 + 0.010 * z;
    float dirSign = (mod(fi, 2.0) < 0.5) ? 1.0 : -1.0;
    float rotStep = (0.08 + uChaos * 0.22) * sin(uTime * 0.65 + fi * 0.35) * dirSign;

    vec2 qp = p * rot2D(rotStep);
    float dFrame = (uShapeMode > 0)
      ? sdShape(qp, radius, 1)
      : mix(geoFrameSdf0(qp, radius, baseShape + fi), geoFrameSdf0(qp, radius, baseShape + fi + 1.0), blend);

    float angU = atan(qp.y, qp.x) / TAU;
    float tripletMask = renderTripletStroke(dFrame, angU, baseW, gap, 24.0, 64.0);
    float innerHalo = exp(-abs(dFrame) * 34.0) * (0.14 + 0.28 * uBeatPulse);
    float depthFade = smoothstep(0.04, 0.22, z) * (1.0 - smoothstep(0.84, 1.0, z));

    float palIdx = fract(0.14 + mod(fi, 2.0) * 0.44 + uTime * 0.03 + z * 0.12);
    vec3 frameCol = mix(proPalette(palIdx), tripletHueColor(palIdx), 0.25);
    color += frameCol * (tripletMask * 0.92 + innerHalo) * depthFade;
  }

  if (uStyleMode == 0) color = color / (1.0 + color * 0.24);
  color = proStageFinish(color, vUv);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TRIANGLE_DELTAS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  vec3 color = (uBgFillMode == 5) ? vec3(0.032, 0.034, 0.042) * exp(-dot(p, p) * 0.85) : vec3(0.0);

  // Flagship Vecteezy 63180990 3D Architectural Triplet Triangle Tunnel (Solid + Pill-Dashed + Micro-Dotted)
  const int SHELLS = 10;
  float flowSpeed = 0.20;
  float swayAmp = 0.24 + uChaos * 0.20;
  float twistRate = 0.75 + uComplexity * 0.95;

  for (int i = 0; i < SHELLS; i++) {
    float fi = float(i);
    float z = fract(fi / float(SHELLS) + uTime * flowSpeed);
    float size = 0.055 * exp(z * 3.15) * (0.82 + uScale * 0.42);

    vec2 sway = vec2(sin(uTime * 0.34), cos(uTime * 0.27)) * swayAmp * (1.0 - z);
    float twist = (1.0 - z) * twistRate + uTime * 0.14;
    vec2 qp = (p - sway) * rot2D(twist);

    float dTri = sdShape(qp, size, 2);
    float baseW = mix(0.0022, 0.022 + uThickness * 0.026, z * z);
    float gap = baseW * 2.8 + 0.008 * z;
    float angU = atan(qp.y, qp.x) / TAU;

    float triMask = renderTripletStroke(dTri, angU, baseW, gap, 24.0, 72.0);
    float depthFog = smoothstep(0.03, 0.20, z) * smoothstep(1.0, 0.86, z);

    vec3 triCol = tripletHueColor(z * 0.14);
    color += triCol * triMask * depthFog * (0.90 + 0.16 * uBeatPulse);
  }

  color = proStageFinish(color, vUv);
  color = applyGlobalSweep(color);
  if (uStyleMode == 0) color = color / (1.0 + color * 0.26);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_PARALLEL_LINES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float freq = floor(2.0 + uScale * 5.0); // 2 a 7 haces triplet limpios
  vec3 color = vec3(0.0);

  float xCoord = p.x * freq * 0.5;
  float barId1 = floor(xCoord);
  float barLocal1 = abs(fract(xCoord) - 0.5);

  float baseW1 = computeDynamicWeight(p, barId1, 0.005, 0.042);
  float gap1 = baseW1 * 2.4 + 0.028;
  float slideDir1 = (mod(barId1, 2.0) < 0.5) ? 1.0 : -1.0;
  float along1 = p.y * 0.85 - uTime * 0.38 * slideDir1;

  float line1 = renderTripletStroke(barLocal1, along1, baseW1, gap1, 4.0, 12.0);
  int lbm = resolveLineBeatMode(false);
  if (lbm == 1) {
    color += beatAltColor(barId1) * line1 * 1.05;
  } else if (lbm == 2) {
    vec3 bandCol = beatAltColor(barId1) * 0.56;
    vec3 sepCol = mix(vec3(1.0), beatAltColor(barId1 + 1.0), 0.25);
    color = mix(bandCol, sepCol, clamp(line1, 0.0, 1.0));
  } else {
    color += mix(tripletHueColor(barId1 * 0.04), iqPalette(barId1 * 0.12), 0.35) * line1 * 0.86;
  }

  if (uComplexity > 0.30) {
    vec2 p2 = p * rot2D(PI * 0.5);
    float yCoord = p2.x * floor(1.0 + uComplexity * 3.0) * 0.5 - uTime * 0.24;
    float barId2 = floor(yCoord);
    float barLocal2 = abs(fract(yCoord) - 0.5);
    float baseW2 = computeDynamicWeight(p2, barId2, 0.004, 0.032);
    float gap2 = baseW2 * 2.3 + 0.026;
    float along2 = p2.y * 0.85 + uTime * 0.26;

    float line2 = renderTripletStroke(barLocal2, along2, baseW2, gap2, 4.0, 12.0);
    vec3 col2 = (lbm > 0)
      ? beatAltColor(barId2 + 1.0)
      : mix(tripletHueColor(barId2 * 0.06 + 0.14), iqPalette(barId2 * 0.15 + 0.45), 0.35);
    color += col2 * line2 * ((lbm == 2) ? 0.42 : 0.58);
  }

  if (uStyleMode == 0) color = color / (1.0 + color * 0.24);
  color = proStageFinish(color, vUv);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_POLYGON_MATRIX = `${COMMON_GLSL_HEADER}
float polyMatSdf3(vec2 p, float r, float shapeIdx) {
  int k = int(mod(floor(shapeIdx), 5.0));
  if (k == 0) return sdSquare(p, r);
  if (k == 1) return sdEquilateralTriangle(p, r * 1.12);
  if (k == 2) return sdHexagon(p, r);
  if (k == 3) return sdDiamond(p, r);
  return sdCircle(p, r * 0.96);
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float cols = floor(1.0 + uScale * 3.0); // 1x1 a 4x4 polígonos grandes
  vec2 grid = p * cols * 0.5;

  vec2 cellId = floor(grid + 0.5 * mod(cols, 2.0));
  vec2 cellUv = fract(grid + 0.5 * mod(cols, 2.0)) - 0.5;
  float cellHash = hash21(cellId);

  float wave = sin(dot(cellId, vec2(0.55, 0.45)) - uTime * 0.65);
  float normWave = 0.5 + 0.5 * wave;

  vec2 localP = cellUv * rot2D(uTime * 0.14 + sin(uTime * 0.25) * uChaos * 0.35);

  float polyRadius = 0.24 + 0.10 * normWave;
  float morphWave = dot(cellId, vec2(0.35, 0.55)) + uTime * 0.20 + floor(uComplexity * 3.99);
  float idxA = floor(morphWave);
  float blend = smoothstep(0.68, 0.98, fract(morphWave));

  float dPoly = (uShapeMode > 0)
    ? sdShape(localP, polyRadius, 1)
    : mix(polyMatSdf3(localP, polyRadius, idxA), polyMatSdf3(localP, polyRadius, idxA + 1.0), blend);
  float glow = computeDynamicWeight(p, cellId.x + cellId.y, 0.006, 0.085);

  const float eps = 0.004;
  float dx = ((uShapeMode > 0)
    ? sdShape(localP + vec2(eps, 0.0), polyRadius, 1)
    : mix(polyMatSdf3(localP + vec2(eps, 0.0), polyRadius, idxA), polyMatSdf3(localP + vec2(eps, 0.0), polyRadius, idxA + 1.0), blend)) - dPoly;
  float dy = ((uShapeMode > 0)
    ? sdShape(localP + vec2(0.0, eps), polyRadius, 1)
    : mix(polyMatSdf3(localP + vec2(0.0, eps), polyRadius, idxA), polyMatSdf3(localP + vec2(0.0, eps), polyRadius, idxA + 1.0), blend)) - dPoly;

  float strokeOuter = renderStrokeOrStyle(dPoly, glow * 0.55);
  vec3 col1 = proPalette(cellHash * 0.45 + normWave * 0.25);
  vec3 col2 = proPalette(normWave * 0.35 + 0.48);

  vec3 solidBody = shadeBevelShape(dPoly + 0.06, vec2(dx, dy) / eps, 0.065, col2 * 0.85, col1, 0.72) * smoothstep(0.35, 0.88, normWave);
  vec3 color = mix(col1 * strokeOuter * 0.75, solidBody + col1 * strokeOuter * 0.65, flatFill(dPoly + 0.06));
  color = proStageFinish(color, vUv);
  color = applyGlobalSweep(color);
  if (uStyleMode == 0) color = color / (1.0 + color * 0.25);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_BAUHAUS_SHAPES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float glow = computeDynamicWeight(p, 0.0, 0.005, 0.042);

  vec2 q = p * mix(0.85, 1.45, uScale);

  float slideA = sin(uTime * 0.34) * 0.32;
  float slideB = cos(uTime * 0.28) * 0.28;
  float prog = uTime * 0.16 + uComplexity * 2.0;

  // Plano inferior A con biselado 3D estudio
  const float eps = 0.005;
  vec2 pShapeA = q - vec2(slideA, 0.0);
  float dA = sdMorphProg(pShapeA, 0.40, prog);
  vec2 gradA = vec2(
    sdMorphProg(pShapeA + vec2(eps, 0.0), 0.40, prog) - dA,
    sdMorphProg(pShapeA + vec2(0.0, eps), 0.40, prog) - dA
  ) / eps;

  // Plano superior B + sombra de contacto proyectada SOLO sobre A
  float angB = sin(uTime * 0.22) * (0.35 + uChaos * 0.45);
  vec2 pShapeB = (q - vec2(-slideA * 0.78, slideB)) * rot2D(angB);
  float dShB = sdMorphProg(pShapeB - vec2(0.055, -0.065), 0.40, prog + 1.5);
  float dB = sdMorphProg(pShapeB, 0.40, prog + 1.5);
  vec2 gradB = vec2(
    sdMorphProg(pShapeB + vec2(eps, 0.0), 0.40, prog + 1.5) - dB,
    sdMorphProg(pShapeB + vec2(0.0, eps), 0.40, prog + 1.5) - dB
  ) / eps;

  vec2 pDiag = q * rot2D(PI * 0.25);
  float dBar = abs(pDiag.y - slideB * 0.4) - (0.022 + uComplexity * 0.045);

  vec3 colA = proPalette(0.10);
  vec3 colB = proPalette(0.48);
  vec3 colBeam = proPalette(0.76);

  vec3 color = vec3(0.0);
  if (uComplexity > 0.20) {
    vec3 barBody = shadeBevelShape(dBar, vec2(0.0, sign(pDiag.y - slideB * 0.4)), 0.032, colBeam * 0.55, colA, 0.65);
    color = mix(color, barBody, flatFill(dBar));
    color += renderNeonTube(dBar, glow * 0.28, colBeam) * 0.42;
  }

  vec3 bodyA = shadeBevelShape(dA, gradA, 0.085, colA * 0.85, colBeam, 0.82);
  color = mix(color, bodyA, flatFill(dA));
  color += renderNeonTube(dA, glow * 0.36, colA) * 0.55;

  // Sombra proyectada de B solo oscurece el plano A/barra debajo (nunca a B ni su brillo)
  float castOnLower = smoothstep(0.08, -0.02, dShB) * 0.62 * (1.0 - flatFill(dB));
  color *= (1.0 - castOnLower);

  vec3 bodyB = shadeBevelShape(dB, gradB, 0.085, colB * 0.88, colBeam, 0.88);
  vec3 overlapCol = mix(bodyB, colBeam * 1.15, 0.35);
  vec3 finalB = mix(bodyB, overlapCol, flatFill(dA) * 0.45);
  color = mix(color, finalB, flatFill(dB) * 0.94);
  color += renderNeonTube(dB, glow * 0.38, colB) * 0.68;

  color = proStageFinish(color, vUv);
  color = applyGlobalSweep(color);
  if (uStyleMode == 0) color = color / (1.0 + color * 0.24);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ORTHO_ISOMETRIC = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float gridScale = mix(1.8, 4.2, uScale);
  p *= gridScale;

  // Matriz 3D de cubos isometricos animados con extrusion vertical real por ola + beat
  const mat2 toIso = mat2(1.0, 0.0, 0.577350269, 1.154700538);
  vec2 isoP = toIso * p;
  vec2 baseId = floor(isoP);
  vec2 f = fract(isoP) - 0.5;

  float radial = length(baseId + 0.5);
  float wave = 0.5 + 0.5 * sin(radial * 0.95 - uTime * 2.2 + dot(baseId, vec2(0.45, -0.35)));
  float lift = (wave * 0.26 + 0.10 * uBeatPulse) * (0.75 + 0.45 * uChaos);

  // Desplazamiento vertical aparente de la cara superior respecto a los laterales 3D
  vec2 fTop = f - vec2(lift * 0.36, lift * 0.62);
  float rFace = 0.36;
  float dTop = max(abs(fTop.x), abs(fTop.y)) - rFace;
  float dLeft = max(abs(f.x + rFace * 0.5 - lift * 0.18), abs(f.y - lift * 0.25 + 0.06)) - rFace * 0.86;
  float dRight = max(abs(f.x - rFace * 0.5 - lift * 0.18), abs(f.y - lift * 0.25 + 0.06)) - rFace * 0.86;

  float topMask = 1.0 - smoothstep(-0.02, 0.02, dTop);
  float sideMask = (1.0 - smoothstep(-0.02, 0.02, min(dLeft, dRight))) * (1.0 - topMask);
  float sideTone = (f.x < f.y) ? 0.58 : 0.36;

  float topEdge = abs(dTop);
  float sideWire = abs(f.x - f.y - lift * 0.26) * 0.7071;
  float glow = computeDynamicWeight(p, baseId.x + baseId.y, 0.005, 0.036);

  vec3 colTop = proPalette(fract(0.18 + wave * 0.36 + uTime * 0.04));
  vec3 colSide = proPalette(fract(0.56 + wave * 0.24 + uTime * 0.04));
  vec3 colEdge = mix(colTop, vec3(1.0), 0.38 + 0.32 * uBeatPulse);

  vec3 color = vec3(0.0);
  color += colTop * topMask * (0.45 + 0.65 * wave + 0.25 * uBeatPulse);
  color += colSide * sideMask * sideTone * (0.40 + 0.45 * wave);
  color += renderNeonTube(topEdge, glow * 0.38, colEdge) * (0.72 + 0.45 * wave);
  color += renderNeonTube(sideWire, glow * 0.28, colSide) * sideMask * 0.55;

  color = proStageFinish(color, vUv);
  color = applyGlobalSweep(color);
  if (uStyleMode == 0) color = color / (1.0 + color * 0.24);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TECH_VECTORS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float density = floor(1.4 + uScale * 3.0);
  vec2 grid = p * density * 0.55;
  vec2 cellId = floor(grid + 0.5 * mod(density, 2.0));
  vec2 f = fract(grid + 0.5 * mod(density, 2.0)) - 0.5;

  float cellHash = hash21(cellId);
  float glow = computeDynamicWeight(p, cellHash * 6.0, 0.005, 0.040);

  // Barrido radar radial + onda diagonal que enciende cada nodo de la matriz
  float scanWave = 0.5 + 0.5 * sin(length(cellId) * 0.9 - uTime * 2.4 + atan(p.y, p.x) * 2.0);
  float modeWave = smoothstep(0.15, 0.92, scanWave);
  float activeBoost = 0.45 + 0.75 * modeWave + 0.35 * uBeatPulse;

  float dotRadius = mix(0.032, 0.095, modeWave);
  float armLen = mix(0.12, 0.48, modeWave);

  float dDot = sdCircle(f, dotRadius);
  float dCross = min(
    sdBox2D(f, vec2(armLen, glow * 0.38)),
    sdBox2D(f, vec2(glow * 0.38, armLen))
  );

  // Anillo HUD segmentado giratorio por celda
  vec2 rotF = f * rot2D(uTime * (0.8 + cellHash * 0.6) * (mod(cellId.x + cellId.y, 2.0) < 0.5 ? 1.0 : -1.0));
  float ringRad = 0.24 + 0.06 * sin(uTime * 1.4 + cellHash * TAU);
  float segAng = abs(fract(atan(rotF.y, rotF.x) / TAU * 4.0) - 0.5);
  float dSegRing = max(abs(length(rotF) - ringRad), 0.16 - segAng);

  // Trazas de conexion horizontal/vertical entre celdas activas
  float busLines = min(abs(f.x), abs(f.y));
  float dUnion = min(min(dDot, dCross), dSegRing);

  float targetProg = uTime * 0.24 + cellHash * 3.0;
  float dTarget = sdMorphProg(f, 0.22, targetProg);
  const float eps = 0.005;
  vec2 tGrad = vec2(
    sdMorphProg(f + vec2(eps, 0.0), 0.22, targetProg) - dTarget,
    sdMorphProg(f + vec2(0.0, eps), 0.22, targetProg) - dTarget
  ) / eps;

  vec3 colMain = proPalette(fract(cellHash * 0.25 + 0.14 + uTime * 0.03));
  vec3 colAccent = proPalette(fract(0.58 + modeWave * 0.24 + uTime * 0.03));

  vec3 color = vec3(0.0);
  if (uComplexity > 0.25) {
    color += shadeBevelShape(dTarget, tGrad, 0.055, colAccent * 0.42, colMain, 0.72) * 0.48 * modeWave;
    color += renderNeonTube(dTarget, glow * 0.34, colAccent) * 0.72;
  }
  color += renderNeonTube(busLines, 0.0035, colMain * 0.28) * (0.25 + 0.45 * modeWave);
  color += shadeBevelShape(dDot, f, 0.035, colMain * 0.90, colAccent, 0.90) * activeBoost;
  color += renderNeonTube(dUnion, glow * 0.42, mix(colMain, colAccent, modeWave)) * activeBoost;

  color = proStageFinish(color, vUv);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_STROBE_BLOCKS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);

  float baseGrid = floor(1.0 + uScale * 3.0);
  vec2 uvGrid = p * baseGrid * 0.5;

  vec2 cellId = floor(uvGrid + 0.5 * mod(baseGrid, 2.0));
  vec2 f = fract(uvGrid + 0.5 * mod(baseGrid, 2.0)) - 0.5;

  float masterHash = hash21(cellId);
  float phase = uTime * 0.22 + masterHash * 4.0 + uComplexity * 2.5;
  float slowWave = 0.5 + 0.5 * sin(uTime * 0.52 + masterHash * TAU);
  float radius = computeDynamicWeight(p, masterHash * 6.0, 0.11, 0.30) * (0.65 + 0.35 * slowWave);

  const float eps = 0.005;
  float d = sdMorphProg(f, radius, phase);
  vec2 grad = vec2(
    sdMorphProg(f + vec2(eps, 0.0), radius, phase) - d,
    sdMorphProg(f + vec2(0.0, eps), radius, phase) - d
  ) / eps;

  // Canal/marco oscuro exterior en la base del pad 3D
  float dRecess = sdMorphProg(f, min(0.42, radius + 0.07), phase);
  float dEcho = sdMorphProg(f, radius * 0.52, phase + 0.5);

  vec3 blockCol = proPalette(masterHash * 0.45 + slowWave * 0.2);
  vec3 neonCol = proPalette(masterHash * 0.45 + 0.48);

  vec3 color = neonCol * flatStroke(dRecess, 0.007) * 0.22;
  vec3 padBody = shadeBevelShape(d, grad, 0.075, blockCol * (0.55 + 0.45 * slowWave), neonCol, 0.85);
  color = mix(color, padBody, flatFill(d));
  color += renderNeonTube(d, 0.014, neonCol) * 0.68;
  color += renderNeonTube(dEcho, 0.010, blockCol) * 0.48;

  color = proStageFinish(color, vUv);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK B (8..15) [KIN]: DYNAMIC LINE WEIGHTS & L-TO-R SWEEPS (CALM & STAGE READY)
// ============================================================================

const SHADER_BREATHING_WEIGHTS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float numCols = floor(2.0 + uScale * 6.0);      // 2 a 8 columnas limpias
  float numRows = floor(1.0 + uComplexity * 2.0); // 1 a 3 filas

  vec2 grid = vec2(p.x * numCols * 0.5, p.y * numRows * 0.5);
  vec2 id = floor(grid);
  vec2 f = fract(grid) - 0.5;

  float rowDir = (mod(id.y, 2.0) < 0.5) ? 1.0 : -1.0;
  float driftX = p.x * numCols * 0.5 - uTime * 0.34 * rowDir;
  float colId = floor(driftX);
  float localX = abs(fract(driftX) - 0.5);

  float colPhase = colId * 0.65 + id.y * 1.15 - uTime * 0.65;
  float breathe = 0.5 + 0.5 * sin(colPhase);
  float dynWidth = computeDynamicWeight(p, colId + id.y * 4.0, 0.005, 0.18) * (0.25 + 0.90 * breathe);
  dynWidth = clamp(dynWidth, 0.004, 0.20);

  float dEdge = localX - dynWidth;
  float solidBar = flatFill(dEdge);
  float alongY = p.y * 0.90 + uTime * 0.32 * rowDir;
  float dashRail = flatStroke(dEdge - 0.036, 0.008) * smoothstep(0.08, 0.16, fract(alongY * 4.0)) * (1.0 - smoothstep(0.54, 0.62, fract(alongY * 4.0)));
  float dotRail = flatStroke(dEdge - 0.072, 0.004) * smoothstep(0.18, 0.28, fract(alongY * 12.0)) * (1.0 - smoothstep(0.36, 0.46, fract(alongY * 12.0)));
  float barMask = clamp(solidBar + dashRail * 0.78 + dotRail * 0.62, 0.0, 1.0);
  float rowMargin = flatFill(abs(f.y) - 0.42);

  if (uShapeMode > 0 && uShapeMode < 5) {
    float dPoly = sdShape(vec2(fract(driftX) - 0.5, f.y), dynWidth * 0.95, uShapeMode);
    barMask = flatFill(dPoly);
  }

  int lbm = resolveLineBeatMode(false);
  vec3 color = vec3(0.0);
  if (lbm == 1) {
    color = beatAltColor(colId + id.y) * barMask * rowMargin * 1.05;
  } else if (lbm == 2) {
    vec3 bandCol = beatAltColor(colId + id.y) * 0.56;
    vec3 lineCol = mix(vec3(1.0), beatAltColor(colId + id.y + 1.0), 0.28);
    color = mix(bandCol, lineCol, clamp(barMask, 0.0, 1.0)) * rowMargin;
  } else {
    vec3 colBar = mix(tripletHueColor(colId * 0.04 + breathe * 0.10), iqPalette(colId * 0.12 + id.y * 0.25), 0.35);
    color = colBar * barMask * rowMargin;
  }

  color = proStageFinish(color, vUv);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LR_SCANNER = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  vec3 color = vec3(0.0);

  // Barrido cinetico unificado Izquierda <-> Derecha con estela laser limpia (sin formas ajenas)
  float lanes = floor(2.0 + uComplexity * 4.0); // 2 a 6 carriles limpios
  float laneY = vUv.y * lanes;
  float laneId = floor(laneY);
  float localY = fract(laneY) - 0.5;

  float dir = (mod(laneId, 2.0) < 0.5) ? 1.0 : -1.0;
  float laneSpeed = 0.28 + 0.16 * hash11(laneId * 13.7 + 1.0);
  float scanPhase = fract(uTime * laneSpeed + laneId * 0.21);

  float normX = (dir > 0.0) ? vUv.x : (1.0 - vUv.x);
  float trailDist = fract(scanPhase - normX);
  float headDist = abs(normX - scanPhase);

  float beamHalfH = 0.26 + 0.08 * uBeatPulse;
  float beamCoreY = 1.0 - smoothstep(0.04, beamHalfH, abs(localY));
  float headBar = exp(-headDist * 42.0) * (1.0 - smoothstep(0.0, beamHalfH * 1.15, abs(localY)));
  float plasmaTrail = exp(-trailDist * 4.8) * beamCoreY * (1.0 - smoothstep(0.75, 0.98, trailDist));
  float railLine = renderNeonTube(abs(localY) - 0.43, 0.004, vec3(1.0)) * 0.22;

  int lbm = resolveLineBeatMode(false);
  vec3 colHead = (lbm > 0)
    ? beatAltColor(laneId)
    : proPalette(fract(0.16 + mod(laneId, 2.0) * 0.42 + uTime * 0.04));
  vec3 colTrail = (lbm > 0)
    ? beatAltColor(laneId + 1.0)
    : proPalette(fract(0.42 + trailDist * 0.28 + laneId * 0.11));

  if (lbm == 2) {
    vec3 bandCol = beatAltColor(laneId) * 0.40;
    vec3 sepCol = mix(vec3(1.0), beatAltColor(laneId + 1.0), 0.30);
    float scanMask = clamp(headBar * 1.1 + plasmaTrail * 0.78, 0.0, 1.0);
    color = mix(bandCol, sepCol, scanMask) + colHead * railLine;
  } else {
    vec3 coreWhite = mix(colHead, vec3(1.0), 0.45);
    color = coreWhite * headBar * 1.15 + colTrail * plasmaTrail * 0.85 + colHead * railLine;
  }

  color = proStageFinish(color, vUv);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ACCORDION_SHUTTERS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;

  float baseFreq = mix(3.0, 8.0, uScale);
  float modWave = sin(p.x * 1.45 - t * 1.25) + 0.35 * sin(p.y * 1.15 + t * 0.85) * uComplexity;
  float warpedX = p.x * baseFreq + modWave * (1.1 + uComplexity * 1.3);
  float lineId = floor(warpedX);
  float fx = fract(warpedX) - 0.5;

  // Inclinación física 3D de cada lama tipo persiana veneciana metálica/neón
  float tilt = sin(p.x * 1.65 - t * 1.35 + lineId * 0.42) * (0.95 + 0.30 * uChaos);
  float projHalfW = clamp(mix(0.28, 0.46, uThickness) * (0.45 + 0.55 * abs(cos(tilt))), 0.08, 0.46);
  float slatMask = smoothstep(projHalfW + 0.025, projHalfW - 0.012, abs(fx));
  float gapShadow = smoothstep(0.0, 0.10, projHalfW - abs(fx));

  float curvature = clamp(fx / max(projHalfW, 0.01), -1.0, 1.0);
  vec3 slatN = normalize(vec3(sin(tilt) * 0.82 + curvature * 0.28, 0.14, max(cos(tilt), 0.25)));
  vec3 keyDir = normalize(vec3(-0.52, 0.68, 0.85));
  vec3 fillDir = normalize(vec3(0.65, -0.35, 0.45));
  vec3 halfVec = normalize(keyDir + vec3(0.0, 0.0, 1.0));

  float diff = 0.22 + 0.78 * max(dot(slatN, keyDir), 0.0);
  float fill = max(dot(slatN, fillDir), 0.0) * 0.28;
  float spec = pow(max(dot(slatN, halfVec), 0.0001), 28.0) * 0.72;
  float crestGlow = smoothstep(0.055, 0.0, abs(abs(fx) - projHalfW * 0.86));
  float sweepPulse = 0.72 + 0.28 * sin(p.y * 3.2 - t * 1.8 * ((mod(lineId, 2.0) < 0.5) ? 1.0 : -1.0) + lineId);

  float verticalMargin = flatFill(abs(p.y) - 0.90);
  int lbm = resolveLineBeatMode(false);
  vec3 color = vec3(0.0);
  if (lbm == 1) {
    vec3 cBeat = beatAltColor(lineId);
    color = cBeat * (diff * 0.65 + fill) * slatMask * mix(0.45, 1.0, gapShadow)
          + mix(cBeat, vec3(1.0), 0.40) * (spec * slatMask + crestGlow * 0.55) * sweepPulse;
    color *= verticalMargin;
  } else if (lbm == 2) {
    vec3 cMain = beatAltColor(lineId);
    vec3 cEdge = beatAltColor(lineId + 1.0);
    color = mix(cMain * 0.35, cMain * (diff * 0.9 + fill) + cEdge * spec * 0.65, slatMask);
    color += mix(vec3(1.0), cEdge, 0.35) * crestGlow * 0.65;
    color *= verticalMargin;
  } else {
    float palPhase = fract(lineId * 0.09 + 0.15 * sin(tilt) + t * 0.06);
    vec3 cMain = proPalette(palPhase);
    vec3 cAcc = proPalette(fract(palPhase + 0.46));
    color = cMain * (diff * 0.85 + fill) * slatMask * mix(0.32, 1.0, gapShadow) * sweepPulse
          + cAcc * (spec * 0.75 * slatMask + crestGlow * 0.52)
          + renderNeonTube(abs(fx) - projHalfW, mix(0.004, 0.013, uThickness), cAcc) * 0.58;
    color *= verticalMargin;
  }

  color = proStageFinish(color, vUv);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_PENDULUM_MATRIX = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);

  float numRows = floor(3.0 + uScale * 6.0);
  float rowHeight = 2.0 / numRows;
  float baseRow = floor(p.y / rowHeight + 0.5);

  vec3 rails = vec3(0.0);
  vec3 bodies = vec3(0.0);
  vec3 glows = vec3(0.0);
  const float eps = 0.005;

  // Evaluación 3x entre filas vecinas para eliminar recortes de sombras y halos en bordes
  for (int kr = -1; kr <= 1; kr++) {
    float rowId = baseRow + float(kr);
    float localY = p.y - rowId * rowHeight;

    float harmonicPhase = uTime * 0.36 + rowId * (0.28 + uComplexity * 0.42);
    float sweepX = sin(harmonicPhase) * 0.78;
    float sweepX2 = -sweepX * 0.85;

    float maxW = min(rowHeight * 0.34, 0.14);
    float barHalfW = computeDynamicWeight(p, rowId, 0.022, maxW);
    float prog = uTime * 0.16 + rowId * 0.45;

    vec2 q1 = vec2(p.x - sweepX, localY);
    vec2 q2 = vec2(p.x - sweepX2, localY);

    float d1 = sdMorphProg(q1, barHalfW, prog);
    float d2 = sdMorphProg(q2, barHalfW * 0.72, prog + 1.5);

    float railSlot = flatStroke(localY, 0.006) * 0.14;
    vec3 col1 = proPalette(rowId * 0.10 + 0.10);
    vec3 col2 = proPalette(rowId * 0.10 + 0.55);

    rails += col1 * railSlot;

    float mask1 = flatFill(d1);
    if (mask1 > 0.001) {
      vec2 g1 = vec2(
        sdMorphProg(q1 + vec2(eps, 0.0), barHalfW, prog) - d1,
        sdMorphProg(q1 + vec2(0.0, eps), barHalfW, prog) - d1
      ) / eps;
      vec3 pad1 = shadeBevelShape(d1, g1, min(barHalfW * 0.45, 0.045), col1 * 0.72, col2, 0.78);
      bodies = mix(bodies, pad1, mask1);
    }

    glows += renderNeonTube(d1, 0.010, col1) * 0.72;
    glows += renderNeonTube(d2, 0.009, col2) * 0.75;
  }

  vec3 color = max(rails, bodies) + glows;
  color = proStageFinish(color, vUv);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SLIDING_MONOLITHS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);

  float cellScale = 1.0 + floor(uScale * 2.0 + uComplexity * 0.5);
  vec2 grid = p * cellScale * 0.65;
  vec2 baseId = floor(grid);

  const float eps = 0.005;
  vec3 bodies = vec3(0.0);
  vec3 glows = vec3(0.0);

  // Evaluación 3x3 entre celdas vecinas para que ningún panel ni su halo queden cortados en bordes cuadrados
  for (int ky = -1; ky <= 1; ky++) {
    for (int kx = -1; kx <= 1; kx++) {
      vec2 cellId = baseId + vec2(float(kx), float(ky));
      vec2 localUv = grid - (cellId + 0.5);

      float h = hash21(cellId);
      float doorSlide = sin(uTime * 0.36 + h * TAU) * 0.16;
      vec2 doorP = localUv - vec2(doorSlide, 0.0);
      float borderW = computeDynamicWeight(p, cellId.x + cellId.y * 3.0, 0.008, 0.045);

      float prog = uTime * 0.12 + h * 2.0;
      float dDoor = sdMorphProg(doorP, 0.28, prog);
      float dMirror1 = sdMorphProg(doorP * 1.32, 0.28, prog);
      float dMirror2 = sdMorphProg(doorP * 1.75, 0.28, prog);

      float slitPos = cos(uTime * 0.48 + cellId.x) * 0.16;
      float dSlit = abs(doorP.x - slitPos) - 0.008;
      float innerSlit = flatFill(dSlit) * flatFill(dDoor);

      vec3 colFrame = proPalette(h * 0.5 + 0.1);
      vec3 colMirror = proPalette(h * 0.5 + 0.38);
      vec3 colSlit = proPalette(0.65);

      float doorMask = flatFill(dDoor);
      if (doorMask > 0.001) {
        vec2 dGrad = vec2(
          sdMorphProg(doorP + vec2(eps, 0.0), 0.28, prog) - dDoor,
          sdMorphProg(doorP + vec2(0.0, eps), 0.28, prog) - dDoor
        ) / eps;
        vec3 doorBody = shadeBevelShape(dDoor, dGrad, 0.065, colFrame * 0.35, colMirror, 0.75);
        bodies = mix(bodies, doorBody, doorMask);
      }

      glows += renderNeonTube(dDoor, borderW * 0.38, colFrame) * 0.75;
      glows += renderNeonTube(dMirror1, borderW * 0.26, colMirror) * 0.50;
      glows += renderNeonTube(dMirror2, borderW * 0.18, colSlit) * 0.32;
      glows += colSlit * innerSlit * 0.62;
    }
  }

  vec3 color = bodies + glows;
  color = proStageFinish(color, vUv);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CHEVRON_LANES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;

  float numLanes = floor(2.0 + uComplexity * 2.5); // 2 a 4 carriles esculturales
  float laneCoord = p.y * numLanes * 0.5;
  float laneId = floor(laneCoord);
  float localY = fract(laneCoord) - 0.5;

  float dir = (mod(laneId, 2.0) < 0.5) ? 1.0 : -1.0;
  float foldAngle = 0.68 + uChaos * 0.32;
  float chevFreq = floor(2.0 + uScale * 4.0);
  float chevPhase = (p.x * dir + abs(localY) * foldAngle) * chevFreq * 0.5 - t * 0.92;

  float chevId = floor(chevPhase);
  float fx = fract(chevPhase) - 0.5;
  float ridgeHalf = clamp(mix(0.14, 0.34, uThickness), 0.10, 0.38);
  float ridgeDist = abs(fx) - ridgeHalf;

  // Bisel 3D esculpido del chevrón: cara frontal iluminada, cara trasera sombreada + estela neón
  float slopeX = sign(fx) * smoothstep(0.0, 0.08, abs(fx));
  float slopeY = sign(localY) * foldAngle * 0.65;
  vec3 bevelN = normalize(vec3(slopeX * 0.85 * dir, slopeY * 0.35, 0.62));
  vec3 keyDir = normalize(vec3(-0.55, 0.65, 0.82));
  vec3 halfVec = normalize(keyDir + vec3(0.0, 0.0, 1.0));
  float diff = 0.26 + 0.74 * max(dot(bevelN, keyDir), 0.0);
  float spec = pow(max(dot(bevelN, halfVec), 0.0001), 24.0) * 0.68;

  float chevFill = smoothstep(0.03, -0.01, ridgeDist);
  float crestLine = smoothstep(0.06, 0.0, abs(fx));
  float echoTrail = exp(-max(-fx * dir, 0.0) * 7.5) * 0.32;
  float laneMask = smoothstep(0.47, 0.42, abs(localY));
  float railSlot = smoothstep(0.41, 0.46, abs(localY)) * 0.16;

  int lbm = resolveLineBeatMode(false);
  vec3 color = vec3(0.0);
  if (lbm == 1) {
    vec3 cBeat = beatAltColor(chevId + laneId);
    color = cBeat * (diff * chevFill + echoTrail * 0.65) + mix(cBeat, vec3(1.0), 0.45) * (spec * chevFill + crestLine * 0.55);
    color *= laneMask;
  } else if (lbm == 2) {
    vec3 cBand = beatAltColor(chevId + laneId);
    vec3 cAcc = beatAltColor(chevId + laneId + 1.0);
    color = mix(cBand * 0.42, cBand * diff + cAcc * spec * 0.7, chevFill);
    color += mix(vec3(1.0), cAcc, 0.30) * crestLine * 0.62;
    color *= laneMask;
  } else {
    float palT = fract(chevId * 0.13 + laneId * 0.24 + t * 0.06);
    vec3 cMain = proPalette(palT);
    vec3 cAcc = proPalette(fract(palT + 0.48));
    color = cMain * (diff * 0.88 * chevFill + echoTrail) * laneMask
          + cAcc * (spec * 0.72 * chevFill + crestLine * 0.48) * laneMask
          + renderNeonTube(ridgeDist, mix(0.005, 0.014, uThickness), cAcc) * laneMask * 0.55
          + cAcc * railSlot;
  }

  color = proStageFinish(color, vUv);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_METRIC_SCANNER = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 color = vec3(0.0);

  // Escáner táctico primario + armónico secundario con estelas de barrido
  float scanX1 = sin(t * 0.85) * 1.12;
  float scanY1 = cos(t * 0.68) * 0.74;
  float scanX2 = -sin(t * 0.54 + 1.2) * 0.92;
  float scanY2 = cos(t * 0.48 + 2.1) * 0.62;

  float beamW = mix(0.004, 0.018, uThickness);
  float beamX1 = exp(-abs(p.x - scanX1) / beamW);
  float beamY1 = exp(-abs(p.y - scanY1) / beamW);
  float beamX2 = exp(-abs(p.x - scanX2) / (beamW * 1.4)) * 0.42;
  float beamY2 = exp(-abs(p.y - scanY2) / (beamW * 1.4)) * 0.42;

  // Cuadrícula táctica iluminada al paso del escáner
  float gridScale = floor(3.0 + uScale * 4.0);
  vec2 grid = p * gridScale * 0.5;
  vec2 cellId = floor(grid);
  vec2 cellUv = fract(grid) - 0.5;
  float cellHash = hash21(cellId);

  vec2 cellCenter = (cellId + 0.5) / (gridScale * 0.5);
  float prox1 = exp(-min(abs(cellCenter.x - scanX1), abs(cellCenter.y - scanY1)) * 3.4);
  float proxPixel = exp(-min(abs(p.x - scanX1), abs(p.y - scanY1)) * 3.2);

  // Esquinas HUD tácticas y núcleo geométrico en cada celda barrida
  float dCellFrame = max(abs(cellUv.x), abs(cellUv.y)) - 0.42;
  float cornerCut = step(0.18, min(abs(cellUv.x), abs(cellUv.y)));
  float cornerTick = flatStroke(dCellFrame, 0.012) * cornerCut;
  float dSub = sdShape(cellUv, 0.22 + 0.06 * prox1, 1 + int(mod(abs(cellId.x + cellId.y), 4.0)));
  float subGlow = renderNeonTube(dSub, beamW * 0.85, vec3(1.0)).r;
  float cellFill = smoothstep(0.01, -0.01, dSub) * prox1 * 0.16;

  // Retícula radar concéntrica giratoria en la intersección (scanX1, scanY1)
  vec2 retP = p - vec2(scanX1, scanY1);
  float retR = length(retP);
  float retA = atan(retP.y, retP.x);
  float ring1 = flatStroke(retR - 0.16, 0.008) * (0.45 + 0.55 * step(0.0, sin(retA * 4.0 + t * 2.2)));
  float ring2 = flatStroke(retR - 0.28, 0.006) * (0.35 + 0.65 * step(0.2, cos(retA * 8.0 - t * 1.6)));
  float radarSweep = exp(-abs(fract((retA - t * 1.8) / TAU) - 0.5) * 6.0) * smoothstep(0.32, 0.04, retR) * 0.45;
  float lockFlare = exp(-retR * 12.0) * 0.85;

  int lbm = resolveLineBeatMode(false);
  vec3 cGrid = (lbm > 0) ? beatAltColor(cellId.x + cellId.y) : proPalette(fract(cellHash * 0.35 + prox1 * 0.25 + t * 0.04));
  vec3 cLaser = (lbm > 0) ? beatAltColor(cellId.x + cellId.y + 1.0) : proPalette(fract(0.58 + t * 0.05));

  if (lbm == 2) {
    vec3 bandCol = beatAltColor(cellId.x + cellId.y) * 0.42 * (0.35 + 0.65 * prox1);
    vec3 sepCol = mix(vec3(1.0), cLaser, 0.30);
    float sig = clamp((cornerTick * 0.65 + subGlow * 0.75) * (0.2 + 0.8 * proxPixel) + beamX1 + beamY1 + ring1 + ring2 + lockFlare, 0.0, 1.0);
    color = mix(bandCol, sepCol, sig);
  } else {
    color = cGrid * (cellFill + (cornerTick * 0.55 + subGlow * 0.78) * (0.16 + 0.84 * proxPixel))
          + cLaser * ((beamX1 + beamY1) * 0.72 + (beamX2 + beamY2) * 0.45 + ring1 + ring2 + radarSweep)
          + mix(cLaser, vec3(1.0), 0.45) * lockFlare;
  }

  color = proStageFinish(color, vUv);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DATAMATICS_STREAMS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);

  float tracks = floor(2.0 + uComplexity * 5.0); // 2 a 7 pistas amplias y legibles
  float trackCoord = p.y * tracks * 0.5;
  float trackId = floor(trackCoord);
  float localY = fract(trackCoord) - 0.5;

  float trackRand = hash11(trackId * 19.7);
  float dir = (mod(trackId, 2.0) < 0.5) ? 1.0 : -1.0;
  float speed = (0.35 + trackRand * 0.65) * dir;

  float density = floor(2.0 + uScale * 6.0);
  float streamX = p.x * density * 0.5 - uTime * speed;
  float cellId = floor(streamX);
  float localX = abs(fract(streamX) - 0.5);

  float dataHash = hash21(vec2(cellId, trackId));
  float packetWidth = computeDynamicWeight(p, cellId + trackId, 0.015, 0.26) * (0.3 + 0.7 * dataHash);
  float bitOn = step(0.42, dataHash);
  float bar = flatFill(localX - packetWidth) * bitOn;

  // Rieles de sincronía triplet (línea + guiones + puntos) en los bordes del carril de datos
  float railAlong = p.x * 1.4 - uTime * speed * 0.55;
  float carrierDash = flatStroke(abs(localY) - 0.24, 0.008) * smoothstep(0.08, 0.16, fract(railAlong * 6.0)) * (1.0 - smoothstep(0.54, 0.62, fract(railAlong * 6.0)));
  float carrierDot = flatStroke(abs(localY) - 0.34, 0.004) * smoothstep(0.18, 0.28, fract(railAlong * 18.0)) * (1.0 - smoothstep(0.36, 0.46, fract(railAlong * 18.0)));

  float rowMask = flatFill(abs(localY) - 0.40);
  int lbm = resolveLineBeatMode(false);
  float streamMask = clamp(bar + carrierDash * 0.65 + carrierDot * 0.50, 0.0, 1.0);
  vec3 color = vec3(0.0);
  if (lbm == 1) {
    color = beatAltColor(trackId + cellId) * streamMask * rowMask * 1.02;
  } else if (lbm == 2) {
    vec3 bandCol = beatAltColor(trackId) * 0.54;
    vec3 sepCol = mix(vec3(1.0), beatAltColor(trackId + 1.0), 0.25);
    color = mix(bandCol, sepCol, streamMask) * rowMask;
  } else {
    vec3 colData = mix(tripletHueColor(trackRand * 0.14), iqPalette(trackRand * 0.5 + step(0.85, dataHash) * 0.35), 0.35);
    color = colData * streamMask * rowMask * 0.88;
  }
  color = proStageFinish(color, vUv);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK C (16..23) [FLT]: PURE FLAT VECTOR GRAPHICS (ZERO GLOW / ZERO FX)
// Diseñados específicamente para pantallas LED de eventos: mucho espacio negro,
// pocas figuras grandes y elegantes, movimientos suaves y cero parpadeo.
// ============================================================================

/**
 * 17. FLT-17: MARCOS PLANOS CONCÉNTRICOS (Monumental Flat Frames)
 * De 2 a 5 grandes marcos geométricos planos sobre fondo negro puro que respiran
 * suavemente en grosor y evolucionan de color sin marear.
 */
const SHADER_FLAT_COLOR_BANDS = `${COMMON_GLSL_HEADER}
float fltRingSdf16(vec2 p, float r, float shapeIdx) {
  int k = int(mod(floor(shapeIdx), 4.0));
  if (k == 0) return sdSquare(p, r);
  if (k == 1) return sdDiamond(p, r);
  if (k == 2) return sdHexagon(p, r);
  return sdEquilateralTriangle(p, r * 1.12);
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  vec3 color = vec3(0.0);

  int numRings = 2 + int(uScale * 4.0); // 2 a 6 marcos grandes y espaciados
  float morphT = uTime * 0.14 + floor(uComplexity * 3.99);
  float idxBase = floor(morphT);
  float blend = smoothstep(0.70, 0.98, fract(morphT));

  for (int i = 0; i < 6; i++) {
    if (i >= numRings) break;
    float fi = float(i);
    float ratio = (fi + 1.0) / float(numRings);

    // Movimiento suave de respiración en escala, rotación alterna y grosor
    float breathe = 0.5 + 0.5 * sin(uTime * 0.55 - fi * 0.85);
    float radius = ratio * 0.82 * (0.92 + 0.12 * breathe);

    vec2 shift = vec2(sin(uTime * 0.35 + fi), cos(uTime * 0.28 + fi)) * (uChaos * 0.12);
    float rotA = 0.16 * sin(uTime * 0.30 + fi * 0.6) * ((mod(fi, 2.0) < 0.5) ? 1.0 : -1.0);
    vec2 qp = (p - shift) * rot2D(rotA);
    float d = (uShapeMode > 0)
      ? sdShape(qp, radius, 1)
      : mix(fltRingSdf16(qp, radius, idxBase + fi), fltRingSdf16(qp, radius, idxBase + fi + 1.0), blend);

    // Grosor varía suavemente entre línea fina (0.006) y banda ancha (0.065)
    float halfWidth = mix(0.005, 0.065, clamp(uThickness * (0.35 + 0.95 * breathe) + uAudioFFT.x * 0.20, 0.02, 1.0));
    float frameMask = flatStroke(d, halfWidth);

    vec3 ringCol = proPalette(fi * 0.22 + breathe * 0.12);
    float innerWash = flatFill(d) * 0.14 * (1.0 - fi * 0.12);
    float rimGlow = exp(-max(abs(d) - halfWidth, 0.0) * 32.0) * 0.35;
    color = max(color, ringCol * (innerWash + rimGlow * 0.45));
    color = mix(color, ringCol, frameMask);
  }

  color = proStageFinish(color, vUv);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 18. FLT-18: BLOQUES ARQUITECTÓNICOS MONDRIAN (Calm Architectural Grid)
 * Paneles rectangulares limpios que se deslizan con calma sobre fondo negro,
 * sin parpadeos bruscos.
 */
const SHADER_FLAT_MONDRIAN = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);

  float cols = floor(1.0 + uScale * 3.0);      // 1 a 4 columnas grandes
  float rows = floor(1.0 + uComplexity * 2.5); // 1 a 3 filas grandes
  vec2 grid = vec2(p.x * cols * 0.5, p.y * rows * 0.5);

  vec2 macroId = floor(grid);
  vec2 macroUv = fract(grid);

  float cellSeed = hash21(macroId);
  // Deslizamiento lento y sedoso de las divisiones interiores
  float splitX = 0.5 + 0.28 * sin(uTime * 0.35 + cellSeed * TAU);
  float splitY = 0.5 + 0.28 * cos(uTime * 0.28 + cellSeed * TAU * 1.3);

  float subX = step(splitX, macroUv.x);
  float subY = step(splitY, macroUv.y);
  vec2 subId = vec2(subX, subY);

  float distBorderX = min(min(macroUv.x, 1.0 - macroUv.x), abs(macroUv.x - splitX));
  float distBorderY = min(min(macroUv.y, 1.0 - macroUv.y), abs(macroUv.y - splitY));
  float borderDist = min(distBorderX, distBorderY);

  // Grosor de las líneas divisorias
  float lineW = computeDynamicWeight(p, cellSeed * 6.0, 0.006, 0.065);
  float isBorderLine = flatStroke(borderDist, lineW * 0.5);

  // Paneles 3D lacados con biselado de estudio y juntas cromadas limpias
  float subHash = hash21(macroId * 7.3 + subId * 19.1);
  float slowWave = 0.5 + 0.5 * sin(uTime * 0.36 + subHash * TAU);
  float panelDist = borderDist - lineW * 1.25;
  float isFilled = step(0.38, subHash) * flatFill(panelDist);

  vec2 panelCenterDist = vec2(macroUv.x - 0.5, macroUv.y - 0.5);
  vec3 colMain = proPalette(fract(subHash * 0.85));
  vec3 colAcc = proPalette(fract(subHash * 0.85 + 0.42));
  vec3 borderColor = proPalette(0.5 + cellSeed * 0.30);

  float bevelZ = smoothstep(0.0, 0.10, panelDist);
  float specSheen = pow(max(0.5 + 0.5 * (panelCenterDist.y * 0.8 - panelCenterDist.x * 0.5), 0.0001), 6.0) * 0.24;
  vec3 panelLit = (colMain * (0.36 + 0.52 * slowWave) * mix(0.65, 1.0, bevelZ) + mix(colAcc, vec3(1.0), 0.45) * specSheen * bevelZ);
  float rimChamfer = flatStroke(panelDist, 0.007) * step(0.38, subHash) * 0.45;

  vec3 color = panelLit * isFilled + colAcc * rimChamfer;
  color += renderNeonTube(abs(borderDist), lineW * 0.40, borderColor) * 0.72;

  color = proStageFinish(color, vUv);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 19. FLT-19: DE LÍNEA FINA A BLOQUE SÓLIDO (Stroke-to-Solid Morpher)
 * 1 a 3 grandes figuras geométricas limpias cuyo borde se ensancha lentamente
 * hasta rellenar la figura y vuelve a adelgazar con total suavidad.
 */
const SHADER_FLAT_STROKE_MORPHER = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);

  // 1 gran figura central por defecto, o hasta 3x3 si se sube el Zoom/Tamaño
  float count = floor(1.0 + uScale * 2.5);
  vec2 grid = p * count * 0.5;
  vec2 cellId = floor(grid + 0.5 * mod(count, 2.0));
  vec2 localP = fract(grid + 0.5 * mod(count, 2.0)) - 0.5;

  float cellIndex = cellId.x + cellId.y * count;
  float phase = uTime * 0.55 + cellIndex * 0.85;

  int cellShape = 1 + int(mod(abs(cellIndex) + floor(uComplexity * 3.99), 4.0));
  vec2 q = localP * rot2D(sin(uTime * 0.25 + cellIndex) * uChaos * 0.5);

  float shapeRadius = 0.34;
  float d = sdShape(q, shapeRadius, cellShape);
  const float eps = 0.004;
  vec2 grad = vec2(
    sdShape(q + vec2(eps, 0.0), shapeRadius, cellShape) - d,
    sdShape(q + vec2(0.0, eps), shapeRadius, cellShape) - d
  ) / eps;

  // Transición sedosa desde hilo fino hasta figura 3D biselada y vuelta
  float morphWave = 0.5 + 0.5 * sin(phase);
  float w = mix(0.005, shapeRadius, clamp(uThickness * 0.55 + morphWave * 0.65 * (0.35 + uThickness), 0.01, 1.0));

  float bandD = abs(d + w * 0.5) - w * 0.5;
  float innerRadius = max(0.0, shapeRadius - w - 0.06);
  float dInner = sdShape(q, innerRadius * 0.7, cellShape);
  float innerMask = flatStroke(dInner, 0.006) * step(0.05, innerRadius);

  vec3 colOuter = proPalette(cellIndex * 0.22 + morphWave * 0.15);
  vec3 colInner = proPalette(cellIndex * 0.22 + 0.50);
  vec3 bodyLit = shadeBevelShape(bandD, grad, min(w * 0.65, 0.075), colOuter * 0.90, colInner, 0.78);
  vec3 interiorGlass = colInner * flatFill(d) * 0.14 * (0.5 + 0.5 * morphWave);

  vec3 color = mix(interiorGlass, bodyLit, flatFill(bandD)) + colInner * innerMask;

  color = proStageFinish(color, vUv);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 20. FLT-20: BANDAS PLANAS MINIMALISTAS (Minimal Flat Stage Bars)
 * De 2 a 6 grandes barras paralelas sobre fondo negro con grosor respirante
 * y desplazamiento lento y elegante.
 */
const SHADER_FLAT_COLOR_STRIPES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);

  float numBands = floor(2.0 + uScale * 5.0); // 2 a 7 bandas limpias (nunca saturado)
  float splitZones = (uComplexity > 0.55) ? 2.0 : 1.0;
  float zoneId = floor((p.y + 1.0) * 0.5 * splitZones);
  float zoneDir = (mod(zoneId, 2.0) < 0.5) ? 1.0 : -1.0;

  float coord = p.x * numBands * 0.5 - uTime * 0.35 * zoneDir;
  float stripeId = floor(coord);
  float localX = abs(fract(coord) - 0.5);

  // El grosor de banda deja espacio limpio para los rieles guion y punto flanqueantes (100% plano)
  float wMod = 0.5 + 0.5 * sin(stripeId * 0.9 - uTime * 0.65);
  float barW = mix(0.008, 0.16, clamp(uThickness * (0.30 + 0.90 * wMod) + uAudioFFT.x * 0.18, 0.015, 1.0));

  float dBar = localX - barW;
  float barMask = flatFill(dBar);
  float alongY = p.y * 0.95 - uTime * 0.30 * zoneDir;
  float flatDash = flatStroke(dBar - 0.042, 0.009) * smoothstep(0.08, 0.16, fract(alongY * 4.0)) * (1.0 - smoothstep(0.54, 0.62, fract(alongY * 4.0)));
  float flatDot = flatStroke(dBar - 0.082, 0.004) * smoothstep(0.18, 0.28, fract(alongY * 12.0)) * (1.0 - smoothstep(0.36, 0.46, fract(alongY * 12.0)));
  float verticalMargin = flatFill(abs(p.y) - 0.84);

  int lbm = resolveLineBeatMode(false);
  float stripeMask = clamp(barMask + flatDash * 0.78 + flatDot * 0.62, 0.0, 1.0);
  vec3 color = vec3(0.0);
  if (lbm == 1) {
    color = beatAltColor(stripeId + zoneId) * stripeMask * verticalMargin * 1.02;
  } else if (lbm == 2) {
    vec3 bandCol = beatAltColor(stripeId + zoneId) * 0.56;
    vec3 sepCol = mix(vec3(1.0), beatAltColor(stripeId + zoneId + 1.0), 0.26);
    color = mix(bandCol, sepCol, stripeMask) * verticalMargin;
  } else {
    vec3 stripeCol = mix(tripletHueColor(stripeId * 0.04 + zoneId * 0.08), iqPalette(stripeId * 0.16 + zoneId * 0.35), 0.35);
    color = stripeCol * stripeMask * verticalMargin;
  }

  color = proStageFinish(color, vUv);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 21. FLT-21: CAPAS POLIGONALES SUPERPUESTAS (Minimal Layered Polygons)
 * 3 a 6 polígonos planos con triple contorno arquitectónico (sólido + guión + punto) y giro helicoidal.
 */
const SHADER_FLAT_POLY_STACK = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  vec3 color = vec3(0.0);

  int layers = 3 + int(uComplexity * 4.0); // 3 a 7 capas limpias
  int defaultPoly = 1 + int(mod(floor(uScale * 3.99), 4.0));

  for (int i = 0; i < 7; i++) {
    if (i >= layers) break;
    float fi = float(i);
    float ratio = 1.0 - (fi / float(layers + 1));

    float stepAngle = sin(uTime * 0.30 - fi * 0.45) * (0.20 + uChaos * 0.55) + fi * 0.12;
    vec2 qp = p * rot2D(stepAngle);

    float rad = ratio * (0.68 + uScale * 0.22);
    float d = sdShape(qp, rad, defaultPoly);

    float borderW = mix(0.0035, 0.022, uThickness) * (0.55 + 0.45 * ratio);
    float tripletMask = renderTripletStroke(d, atan(qp.y, qp.x) / TAU, borderW, borderW * 2.5 + 0.012, 20.0, 60.0);
    float fillMask = flatFill(d) * smoothstep(0.45, 0.90, uThickness) * 0.22;

    vec3 layerCol = mix(tripletHueColor(fi * 0.04), iqPalette(fi * 0.20 + 0.35), 0.35);
    float depthFade = 0.45 + 0.55 * ratio;
    color = max(color, layerCol * max(tripletMask, fillMask) * depthFade);
  }

  color = proStageFinish(color, vUv);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 22. FLT-22: CÁPSULAS Y ORBES SATINADOS (Isotropic Kinetic Pills & Orbs)
 * Carriles 1:1 sin deformación con cápsulas de extremos circulares exactos y orbes luminosos,
 * sin sombras oscuras ni recortes en los bordes de celda.
 */
const SHADER_FLAT_CAPSULES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);

  float rows = floor(3.0 + uScale * 3.0); // 3 a 6 carriles amplios y sedosos sin dientes de sierra
  float rowH = 1.72 / rows;
  float gy = p.y / rowH + rows * 0.5;
  float rowId = floor(gy);
  float ly = (fract(gy) - 0.5) * rowH;
  float inStage = step(0.0, rowId) * step(rowId, rows - 0.5);

  float cellW = rowH * mix(2.05, 1.45, uComplexity);
  float rowDir = (mod(abs(rowId), 2.0) < 0.5) ? 1.0 : -1.0;
  float laneSpeed = (0.36 + hash21(vec2(rowId, 3.7)) * 0.30) * rowH;
  float gx = (p.x - uTime * laneSpeed * rowDir) / cellW;
  float cellId = floor(gx);
  float lx = (fract(gx) - 0.5) * cellW;

  float cellHash = hash21(vec2(cellId, rowId));
  float phase = uTime * 0.55 + cellHash * TAU + rowId * 0.85;
  float morph = 0.5 + 0.5 * sin(phase);

  float rad = rowH * mix(0.20, 0.31, clamp(uThickness * 0.78 + 0.22 * uBeatPulse, 0.05, 1.0));
  float maxHalfLen = max(0.01, cellW * 0.30 - rad);
  float isOrbCell = step(0.5, mod(abs(cellId + rowId), 2.0));
  float halfLen = mix(mix(rad * 0.28, maxHalfLen, morph), 0.0, isOrbCell);

  float swayX = sin(uTime * 0.72 + cellHash * TAU) * (cellW * 0.04) * (0.2 + 0.8 * uChaos);
  vec2 qp = vec2(lx - swayX, ly);

  // SDF isotrópico exacto con anti-aliasing suave consciente de píxel (cero escalonado)
  float dCap = sdSegment(qp, vec2(-halfLen, 0.0), vec2(halfLen, 0.0)) - rad;
  float cellFade = smoothstep(rowH * 0.49, rowH * 0.32, abs(ly))
                 * smoothstep(cellW * 0.49, cellW * 0.32, abs(lx))
                 * inStage;
  float px = max(2.2 / max(min(uResolution.x, uResolution.y), 1.0), fwidth(dCap) * 1.45);
  float fillMask = smoothstep(px, -px, dCap) * cellFade;

  // Normal esférica/cilíndrica 3D real desde la espina de la cápsula -> sombreado satinado ultra-limpio
  vec2 spinePt = vec2(clamp(qp.x, -halfLen, halfLen), 0.0);
  vec2 norm2 = (qp - spinePt) / max(rad, 0.001);
  float nz = sqrt(max(1.0 - dot(norm2, norm2), 0.0001));
  vec3 pillN = normalize(vec3(norm2, nz));
  vec3 keyDir = normalize(vec3(-0.45, 0.68, 0.84));
  vec3 halfVec = normalize(keyDir + vec3(0.0, 0.0, 1.0));
  float diff = 0.28 + 0.72 * max(dot(pillN, keyDir), 0.0);
  float spec = pow(max(dot(pillN, halfVec), 0.0001), 28.0) * 0.56;
  float fresnel = pow(max(1.0 - pillN.z, 0.0001), 2.4) * 0.44;

  float horizT = clamp((qp.x / max(halfLen + rad, 0.01)) * 0.5 + 0.5, 0.0, 1.0);
  vec3 colA = proPalette(fract(rowId * 0.16 + cellHash * 0.22));
  vec3 colB = proPalette(fract(rowId * 0.16 + cellHash * 0.22 + 0.36));
  vec3 pillGrad = mix(colA, colB, horizT);
  vec3 solidCol = pillGrad * diff + mix(colB, vec3(1.0), 0.52) * spec + colB * fresnel;

  vec3 color = vec3(0.0);
  if (uStyleMode == 1 || uStyleMode == 2) {
    float rimSoft = smoothstep(px * 2.8, px * 0.3, abs(dCap)) * cellFade;
    color = mix(pillGrad * rimSoft * 0.92, solidCol * fillMask, (uStyleMode == 1) ? 0.92 : 0.0);
  } else {
    float aura = exp(-max(dCap, 0.0) / max(rowH * 0.18, 0.016)) * 0.28 * cellFade;
    float rimBloom = exp(-abs(dCap) / max(px * 1.6, 0.006)) * 0.36 * cellFade;
    color = solidCol * fillMask + pillGrad * (aura + rimBloom);
  }

  color = proGrade(color);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 23. FLT-23: INTERSECCIÓN DE DOS FORMAS (Boolean Cutout Choreography)
 * Dos grandes figuras geométricas que se cruzan lentamente en el centro del escenario,
 * cambiando de color de forma limpia donde se solapan.
 */
const SHADER_FLAT_BOOLEAN_XOR = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);

  float zoom = mix(0.85, 1.65, uScale);
  vec2 q = p * zoom;

  float t = uTime * 0.38;
  vec2 offsetA = vec2(sin(t) * 0.30, cos(t * 0.7) * 0.16);
  vec2 offsetB = vec2(-sin(t * 0.85) * 0.30, -cos(t * 0.7) * 0.16);

  float size = 0.46 + 0.06 * sin(t * 1.2);
  float rotA = sin(t * 0.45) * (0.3 + 0.5 * uChaos);
  float rotB = -sin(t * 0.52) * (0.3 + 0.5 * uChaos);
  vec2 qA = (q - offsetA) * rot2D(rotA);
  vec2 qB = (q - offsetB) * rot2D(rotB);
  float dA = sdShape(qA, size, 1);
  float dB = sdShape(qB, size * 1.02, 2);

  const float eps = 0.005;
  vec2 gradA = vec2(sdShape(qA + vec2(eps, 0.0), size, 1) - dA, sdShape(qA + vec2(0.0, eps), size, 1) - dA) / eps;
  vec2 gradB = vec2(sdShape(qB + vec2(eps, 0.0), size * 1.02, 2) - dB, sdShape(qB + vec2(0.0, eps), size * 1.02, 2) - dB) / eps;

  float inA = flatFill(dA);
  float inB = flatFill(dB);
  float both = inA * inB;

  float w = computeDynamicWeight(p, 1.0, 0.005, 0.040);
  vec3 colA = proPalette(0.10);
  vec3 colB = proPalette(0.48);
  vec3 colOverlap = proPalette(0.82);

  vec3 glassA = shadeBevelShape(dA, gradA, 0.085, colA * 0.85, colOverlap, 0.82);
  vec3 glassB = shadeBevelShape(dB, gradB, 0.085, colB * 0.85, colOverlap, 0.82);
  vec3 glassBoth = shadeBevelShape(max(dA, dB), mix(gradA, gradB, 0.5), 0.065, colOverlap * 0.95, colA, 0.95);

  vec3 color = glassA * (1.0 - inB * 0.65) + glassB * (1.0 - inA * 0.65);
  color = mix(color, glassBoth * 1.12, both);
  color += renderNeonTube(dA, w * 0.35, colA) * 0.62 + renderNeonTube(dB, w * 0.35, colB) * 0.62;

  color = proStageFinish(color, vUv);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 24. FLT-24: SÍMBOLOS GEOMÉTRICOS DE GROSOR VARIABLE (Minimal Stage Symbols)
 * Cuadrícula espaciada (2x2 a 4x4) de grandes símbolos (+, ×, □, △, ○) que cambian
 * suavemente de grosor sin parpadear.
 */
const SHADER_FLAT_SYMBOL_MATRIX = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);

  float gridN = floor(1.0 + uScale * 3.0); // 1x1 a 4x4 símbolos grandes y claros
  vec2 grid = p * gridN * 0.5;
  vec2 cellId = floor(grid + 0.5 * mod(gridN, 2.0));
  vec2 f = fract(grid + 0.5 * mod(gridN, 2.0)) - 0.5;

  float cellHash = hash21(cellId);
  float phase = uTime * 0.22 + dot(cellId, vec2(0.35, 0.45)) + uComplexity * 2.5;
  float weightWave = 0.5 + 0.5 * sin(dot(cellId, vec2(0.7, 0.5)) - uTime * 0.55);
  float w = mix(0.008, 0.065, clamp(uThickness * (0.25 + 1.0 * weightWave) + uAudioFFT.x * 0.18, 0.02, 1.0));

  // Progresión geométrica 3D con biselado metálico + neón en cantos (sin sombra rota)
  const float eps = 0.005;
  float dCore = sdMorphProg(f, 0.28, phase);
  float dSym = abs(dCore) - w * 0.45;
  vec2 grad = vec2(
    abs(sdMorphProg(f + vec2(eps, 0.0), 0.28, phase)) - abs(dCore),
    abs(sdMorphProg(f + vec2(0.0, eps), 0.28, phase)) - abs(dCore)
  ) / eps;

  vec3 symCol = proPalette(cellHash * 0.45 + weightWave * 0.25);
  vec3 accCol = proPalette(cellHash * 0.45 + 0.52);
  vec3 bevelBody = shadeBevelShape(dSym, grad, min(w * 0.45, 0.04), symCol * 0.85, accCol, 0.82);
  vec3 color = bevelBody + renderNeonTube(dSym, max(w * 0.26, 0.004), symCol) * 0.70;
  color = proStageFinish(color, vUv);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK D (24..31) [SPC]: OBJETOS VOLUMÉTRICOS 3D, HIPERCUBOS, ESFERAS Y MUNDOS 3D
// ============================================================================

/**
 * 25. SPC-25: CUBO E HIPERCUBO 3D GIRATORIO (3D Wireframe Cube & Tesseract)
 * Proyección y Raymarching 3D real de un Cubo / Hipercubo (Tesseract) flotando y
 * rotando suavemente en los 3 ejes (X, Y, Z) con aristas de grosor variable y caras iluminadas.
 */
const SHADER_POLYGON_PORTALS = `${COMMON_GLSL_HEADER}
float sdWireBox3D(vec3 p, vec3 b, float e) {
  p = abs(p) - b;
  vec3 q = abs(p + e) - e;
  return min(min(
    length(max(vec3(p.x, q.y, q.z), 0.0)) + min(max(p.x, max(q.y, q.z)), 0.0),
    length(max(vec3(q.x, p.y, q.z), 0.0)) + min(max(q.x, max(p.y, q.z)), 0.0)),
    length(max(vec3(q.x, q.y, p.z), 0.0)) + min(max(q.x, max(q.y, p.z)), 0.0)
  );
}

float sdSolidBox3D(vec3 p, vec3 b) {
  vec3 q = abs(p) - b;
  return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0);
}

vec3 rotate3D(vec3 p, float rx, float ry, float rz) {
  p.yz *= rot2D(rx);
  p.xz *= rot2D(ry);
  p.xy *= rot2D(rz);
  return p;
}

void main() {
  vec2 p = transformOrthoCoords(vUv);

  vec3 ro = vec3(0.0, 0.0, -3.1 + uScale * 0.85);
  vec3 rd = normalize(vec3(p, 1.65));

  float rx = uTime * 0.38 + 0.45;
  float ry = uTime * 0.52 + 0.65;
  float rz = sin(uTime * 0.28) * uChaos * 0.65;

  float edgeThickness = mix(0.012, 0.075, uThickness);
  float outerSize = 0.82;
  float innerSize = 0.42 + 0.12 * sin(uTime * 0.65);

  float t = 0.0;
  float minWireDist = 100.0;
  float minInnerDist = 100.0;
  float hitSolidT = -1.0;

  for (int i = 0; i < 44; i++) {
    vec3 pos = ro + rd * t;
    vec3 qOuter = rotate3D(pos, rx, ry, rz);
    vec3 qInner = rotate3D(pos, -rx * 0.8, -ry * 1.1, rz);

    float dWireOuter = sdWireBox3D(qOuter, vec3(outerSize), edgeThickness);
    float dWireInner = (uComplexity > 0.25)
      ? sdWireBox3D(qInner, vec3(innerSize), edgeThickness * 0.75)
      : 100.0;

    minWireDist = min(minWireDist, dWireOuter);
    minInnerDist = min(minInnerDist, dWireInner);

    float dSolid = sdSolidBox3D(qOuter, vec3(outerSize * 0.98));
    if (dSolid < 0.004 && hitSolidT < 0.0) {
      hitSolidT = t;
    }

    float stepD = min(dWireOuter, dWireInner);
    if (stepD < 0.002 || t > 6.0) break;
    t += max(stepD * 0.85, 0.02);
  }

  float outerMask = (uStyleMode == 1)
    ? smoothstep(0.018, 0.002, minWireDist)
    : clamp(0.012 / (minWireDist + 0.004), 0.0, 1.0);
  float innerMask = (uStyleMode == 1)
    ? smoothstep(0.016, 0.002, minInnerDist)
    : clamp(0.010 / (minInnerDist + 0.004), 0.0, 1.0);

  vec3 colOuter = iqPalette(0.12);
  vec3 colInner = iqPalette(0.55);

  vec3 color = colOuter * outerMask * 0.95 + colInner * innerMask * 0.85;

  // Sombreado metálico/translúcido de las caras 3D siempre visible + realce especular de estudio
  if (hitSolidT > 0.0) {
    vec3 hitPos = rotate3D(ro + rd * hitSolidT, rx, ry, rz);
    vec3 absP = abs(hitPos);
    float faceShade = (absP.x > absP.y && absP.x > absP.z) ? 0.92 : ((absP.y > absP.z) ? 0.62 : 0.34);
    float faceAlpha = (0.24 + 0.56 * smoothstep(0.15, 0.92, uThickness)) * (1.0 - outerMask * 0.8);
    vec3 faceCol = mix(colOuter * faceShade, colInner * 0.85, 0.25 * (1.0 - faceShade));
    color = mix(color, faceCol, clamp(faceAlpha, 0.0, 0.92));
  }

  color = proStageFinish(color, vUv);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 26. SPC-26: PIRÁMIDE Y OCTAEDRO HOLOGRÁFICO 3D (3D Faceted Octahedron & Orbit Rings)
 * Octaedro / Pirámide 3D flotando en el espacio con iluminación de caras 3D, aristas brillantes
 * y anillos orbitales 3D inclinados.
 */
const SHADER_HYPER_LINES = `${COMMON_GLSL_HEADER}
float sdOctahedron3D(vec3 p, float s) {
  p = abs(p);
  return (p.x + p.y + p.z - s) * 0.57735027;
}

float sdRing3D(vec3 p, float radius, float thickness) {
  vec2 d = vec2(length(p.xz) - radius, p.y);
  return length(d) - thickness;
}

vec3 rot3(vec3 p, float ax, float ay) {
  p.yz *= rot2D(ax);
  p.xz *= rot2D(ay);
  return p;
}

void main() {
  vec2 p = transformOrthoCoords(vUv);

  vec3 ro = vec3(0.0, 0.0, -3.0 + uScale * 0.8);
  vec3 rd = normalize(vec3(p, 1.6));

  float ax = uTime * 0.32 + 0.35;
  float ay = uTime * 0.48;
  float octSize = 0.88;
  float ringW = mix(0.008, 0.048, uThickness);

  float t = 0.0;
  float hitOctT = -1.0;
  float minRingDist = 100.0;
  float minEdgeDist = 100.0;

  for (int i = 0; i < 48; i++) {
    vec3 pos = ro + rd * t;
    vec3 q = rot3(pos, ax, ay);

    float dOct = sdOctahedron3D(q, octSize);

    // Distancia a las 12 aristas del octaedro 3D
    vec3 aq = abs(q);
    float edge1 = abs(aq.x + aq.y - octSize) * 0.7071 + aq.z;
    float edge2 = abs(aq.y + aq.z - octSize) * 0.7071 + aq.x;
    float edge3 = abs(aq.x + aq.z - octSize) * 0.7071 + aq.y;
    float dWire = min(edge1, min(edge2, edge3));
    minEdgeDist = min(minEdgeDist, dWire);

    // Anillos orbitales 3D alrededor de la pirámide
    vec3 rPos1 = rot3(pos, 0.45 + sin(uTime * 0.3) * 0.3, uTime * 0.4);
    float dRing1 = sdRing3D(rPos1, 1.18, ringW);
    vec3 rPos2 = rot3(pos, -0.55, -uTime * 0.35);
    float dRing2 = (uComplexity > 0.25) ? sdRing3D(rPos2, 1.42, ringW * 0.8) : 100.0;
    minRingDist = min(minRingDist, min(dRing1, dRing2));

    if (dOct < 0.003 && hitOctT < 0.0) {
      hitOctT = t;
    }

    float stepD = min(abs(dOct), min(dRing1, dRing2));
    if (t > 6.0) break;
    t += max(stepD * 0.75, 0.025);
  }

  vec3 color = vec3(0.0);

  // Caras 3D iluminadas del octaedro
  if (hitOctT > 0.0) {
    vec3 hitP = rot3(ro + rd * hitOctT, ax, ay);
    vec3 normal = normalize(sign(hitP));
    vec3 lightDir = normalize(vec3(0.6, 0.8, -0.7));
    float diff = 0.25 + 0.75 * max(dot(normal, lightDir), 0.0);
    vec3 faceCol = iqPalette(0.15 + diff * 0.25);
    color += faceCol * diff * (0.25 + 0.55 * uThickness);
  }

  float edgeStroke = smoothstep(ringW * 1.4, ringW * 0.2, minEdgeDist);
  float ringStroke = smoothstep(ringW * 1.2, 0.002, minRingDist);

  color += iqPalette(0.55) * edgeStroke * 0.95;
  color += iqPalette(0.80) * ringStroke * 0.90;

  color = proStageFinish(color, vUv);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 27. SPC-27: ESFERA GEODÉSICA / GLOBO 3D (3D Wireframe Globe & Lat/Lon Grid)
 * Esfera 3D real proyectada por intersección rayo-esfera mostrando meridianos y paralelos
 * tanto en el hemisferio frontal como en el hemisferio trasero en perspectiva.
 */
const SHADER_MOIRE_CIRCLES = `${COMMON_GLSL_HEADER}
vec3 rotSphere(vec3 p, float rx, float ry) {
  p.yz *= rot2D(rx);
  p.xz *= rot2D(ry);
  return p;
}

float evalSphereGrid(vec3 n, float latFreq, float lonFreq, float lineW) {
  float lat = asin(clamp(n.y, -1.0, 1.0));
  float lon = atan(n.z, n.x);

  float dLat = abs(fract(lat * latFreq / PI + 0.5) - 0.5) / latFreq * PI;
  float dLon = abs(fract(lon * lonFreq / TAU + 0.5) - 0.5) / lonFreq * TAU * cos(lat);

  float dGrid = min(dLat, dLon);
  return smoothstep(lineW, lineW * 0.15, dGrid);
}

void main() {
  vec2 p = transformOrthoCoords(vUv);

  vec3 ro = vec3(0.0, 0.0, -2.6);
  vec3 rd = normalize(vec3(p, 1.65));

  float radius = 0.78 + uScale * 0.35;
  float b = dot(ro, rd);
  float c = dot(ro, ro) - radius * radius;
  float h = b * b - c;

  vec3 color = vec3(0.0);
  float rx = 0.38 + sin(uTime * 0.25) * 0.25;
  float ry = uTime * 0.42;

  float latFreq = floor(4.0 + uComplexity * 6.0);
  float lonFreq = floor(6.0 + uComplexity * 10.0);
  float lineW = mix(0.008, 0.055, uThickness);

  if (h > 0.0) {
    float sqrtH = sqrt(h);
    float tFront = -b - sqrtH;
    float tBack = -b + sqrtH;

    // Hemisferio trasero (atenuado por profundidad 3D)
    vec3 nBack = rotSphere(normalize(ro + rd * tBack), rx, ry);
    float gridBack = evalSphereGrid(nBack, latFreq, lonFreq, lineW * 0.85);
    color += iqPalette(0.55 + nBack.y * 0.2) * gridBack * 0.28;

    // Hemisferio frontal (nítido y brillante con realce Fresnel en el borde 3D)
    vec3 worldFront = normalize(ro + rd * tFront);
    vec3 nFront = rotSphere(worldFront, rx, ry);
    float gridFront = evalSphereGrid(nFront, latFreq, lonFreq, lineW);
    float fresnel = pow(1.0 - abs(dot(worldFront, rd)), 2.5);

    vec3 colFront = iqPalette(0.12 + nFront.y * 0.25);
    color = mix(color, colFront, gridFront * 0.95);
    color += iqPalette(0.75) * fresnel * (0.25 + uThickness * 0.45);
  }

  color = proStageFinish(color, vUv);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 28. SPC-28: GIROSCOPIO DE ANILLOS 3D (3D Gimbal / Gyroscope Rings)
 * Anillos 3D concéntricos con volumen real que giran independientemente en los ejes X, Y, Z.
 */
const SHADER_CONTOUR_TOPOGRAPHY = `${COMMON_GLSL_HEADER}
float sdTorus3D(vec3 p, vec2 t) {
  vec2 q = vec2(length(p.xy) - t.x, p.z);
  return length(q) - t.y;
}

void main() {
  vec2 p = transformOrthoCoords(vUv);

  vec3 ro = vec3(0.0, 0.0, -2.85 + uScale * 0.65);
  vec3 rd = normalize(vec3(p, 1.65));

  int numRings = 3 + int(uComplexity * 3.0);
  float tubeR = mix(0.012, 0.055, uThickness);

  float t = 0.0;
  float hitRingId = -1.0;
  vec3 hitPos = vec3(0.0);

  for (int i = 0; i < 48; i++) {
    vec3 pos = ro + rd * t;
    float minD = 100.0;

    for (int r = 0; r < 6; r++) {
      if (r >= numRings) break;
      float fr = float(r);
      float ringRadius = 0.35 + fr * 0.20;

      vec3 q = pos;
      q.yz *= rot2D(uTime * (0.35 + fr * 0.08) + fr * 1.1);
      q.xz *= rot2D(uTime * (0.28 - fr * 0.06) + fr * 0.7);

      float d = sdTorus3D(q, vec2(ringRadius, tubeR));
      if (d < minD) {
        minD = d;
        if (d < 0.003) {
          hitRingId = fr;
          hitPos = pos;
        }
      }
    }

    if (minD < 0.003 || t > 5.5) break;
    t += minD * 0.85;
  }

  vec3 color = vec3(0.0);
  if (hitRingId >= 0.0) {
    float shade = 0.55 + 0.45 * clamp(1.0 - (t - 1.8) * 0.4, 0.0, 1.0);
    color = iqPalette(hitRingId * 0.18) * shade;
  }

  color = proStageFinish(color, vUv);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 29. SPC-29: ARQUITECTURA FRACTAL 3D (Raymarched 3D Monolith)
 */
const SHADER_RAYMARCH_MONOLITH = `${COMMON_GLSL_HEADER}
float sdBox3(vec3 p, vec3 b) {
  vec3 q = abs(p) - b;
  return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0);
}
float sdOct3(vec3 p, float s) {
  p = abs(p);
  return (p.x + p.y + p.z - s) * 0.57735027;
}
float sdCross3(vec3 p, float w) {
  float da = max(abs(p.x), abs(p.y));
  float db = max(abs(p.y), abs(p.z));
  float dc = max(abs(p.z), abs(p.x));
  return min(da, min(db, dc)) - w;
}

vec2 mapFractal(vec3 pos) {
  float cellPeriod = mix(4.2, 2.2, uScale);
  vec3 cellId = floor(pos / cellPeriod);
  vec3 q = mod(pos, cellPeriod) - 0.5 * cellPeriod;

  float rotA = uTime * 0.25;
  q.xz *= rot2D(rotA);
  q.xy *= rot2D(rotA * 0.5);

  float baseBox = sdBox3(q, vec3(cellPeriod * 0.34));
  float baseOct = sdOct3(q, cellPeriod * 0.45);
  float d = (uShapeMode == 2 || uShapeMode == 4) ? baseOct : mix(baseBox, baseOct, uComplexity * 0.6);

  float s = 1.0;
  int iterCount = 2 + int(uComplexity * 2.0);
  for (int i = 0; i < 4; i++) {
    if (i >= iterCount) break;
    vec3 a = mod(q * s, 2.0) - 1.0;
    s *= 3.0;
    vec3 r = abs(1.0 - 3.0 * abs(a));
    float c = sdCross3(r, 1.0) / s;
    d = max(d, -c);
  }

  float corridor = max(abs(pos.x), abs(pos.y)) - 0.55;
  d = max(d, -corridor);

  float matParam = length(q) + dot(cellId, vec3(0.17, 0.31, 0.23));
  return vec2(d, matParam);
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  vec3 ro = vec3(0.0, 0.0, uTime * 1.4);
  vec3 rd = normalize(vec3(p, 1.45 - uScale * 0.3));

  float t = 0.0;
  float glowAccum = 0.0;
  for (int i = 0; i < 36; i++) {
    vec3 pos = ro + rd * t;
    vec2 res = mapFractal(pos);
    float d = res.x;
    glowAccum += (0.012 + uThickness * 0.035) / (0.018 + d * d * 16.0);
    if (d < 0.003 || t > 20.0) break;
    t += d * 0.85;
  }

  float glowBoost = (0.35 + uThickness * 1.15);
  vec3 color = iqPalette(glowAccum * 0.1 + t * 0.04) * glowAccum * glowBoost * 0.20;
  color = color / (1.0 + color * 0.35);
  color = proStageFinish(color, vUv);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 30. SPC-30: PASILLO DE PÓRTICOS 3D CON VIGAS Z (3D Architectural Truss Tunnel)
 * Pórticos 3D avanzando en perspectiva unidos por vigas longitudinales en el eje Z.
 */
const SHADER_VORONOI_NETWORK = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  vec3 color = vec3(0.0);
  int portalCount = 5 + int(uComplexity * 7.0);
  int defaultPoly = 1 + int(mod(floor(uComplexity * 3.0), 3.0));

  float w = computeDynamicWeight(p, 1.0, 0.004, 0.035);

  // Vigas diagonales de esquina en perspectiva Z
  float diagBeam = min(abs(abs(p.x) - abs(p.y) * 1.35), abs(p.y));
  float strutMask = renderStrokeOrStyle(diagBeam, w * 0.55) * smoothstep(0.08, 0.45, length(p));
  color += iqPalette(0.55) * strutMask * 0.35;

  for (int i = 0; i < 12; i++) {
    if (i >= portalCount) break;
    float fi = float(i);
    float zFract = fract(fi / float(portalCount) - uTime * 0.22);
    float scaleZ = mix(0.06, 1.55, zFract * zFract);

    vec2 centerShift = vec2(sin(uTime * 0.45 + zFract * 3.0), cos(uTime * 0.35 + zFract * 3.0)) * (uChaos * 0.18 * (1.0 - zFract));
    vec2 qp = p - centerShift;
    float dPoly = sdShape(qp, scaleZ, defaultPoly);

    float fade = smoothstep(0.0, 0.18, zFract) * smoothstep(1.0, 0.78, zFract);
    float portalLine = renderStrokeOrStyle(dPoly, w * scaleZ) * fade;

    vec3 col = iqPalette(zFract * 0.7 + fi * 0.06);
    color += col * portalLine * 0.78;
  }

  if (uStyleMode == 0) color = color / (1.0 + color * 0.28);
  color = proStageFinish(color, vUv);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 31. SPC-31: HORIZONTE Y TERRENO 3D EN PERSPECTIVA (3D Perspective Terrain Grid)
 */
const SHADER_AUDIO_GEOMETRY = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);

  float zoom = mix(0.7, 2.2, uScale);
  p *= zoom;

  // Desplazamiento de elevación 3D suave sin quemaduras ni aliasing en el horizonte
  float waveElev = sin(p.x * 2.2 + uTime * 0.65) * (0.04 + uComplexity * 0.14);
  float horizonDist = abs(p.y - waveElev) + 0.055;
  float fovZ = 1.15 / horizonDist;
  vec2 gridUv = vec2(p.x * fovZ * 0.65, fovZ + uTime * 1.1);

  float density = mix(1.2, 3.4, uScale);
  vec2 cell = fract(gridUv * density) - 0.5;
  vec2 cellId = floor(gridUv * density);

  float glowWidth = computeDynamicWeight(p, cellId.x, 0.008, 0.075);
  float lineX = renderStrokeOrStyle(cell.x, glowWidth);
  float lineY = renderStrokeOrStyle(cell.y, glowWidth);

  float depthFade = exp(-horizonDist * 0.38) * smoothstep(0.08, 0.36, horizonDist);
  float gridEnergy = max(lineX, lineY) * depthFade;

  // Brillo atmosférico limpio en la línea de horizonte (reemplaza el destello quemado)
  float horizonBand = exp(-abs(p.y - waveElev) * 14.0) * (0.48 + 0.18 * uBeatPulse);
  float horizonCore = exp(-abs(p.y - waveElev) * 48.0) * 0.36;

  vec3 colGrid = proPalette(fract(cellId.y * 0.05 + uTime * 0.03));
  vec3 colHorizon = proPalette(0.62);

  vec3 color = colGrid * gridEnergy * 0.78 + colHorizon * (horizonBand * 0.55 + horizonCore);
  color = proGrade(color);
  color = proStageFinish(color, vUv);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
/**
 * 32. SPC-32: CAMPO DE PISTONES 3D MULTI-FIGURA (Rombos, Hexágonos, Cilindros, Triángulos y Cubos)
 * Matriz 3D de columnas prismáticas con 5 formas intercaladas y morfeadas automáticamente sobre onda tridimensional.
 */
const SHADER_VORTEX_SPIRAL = `${COMMON_GLSL_HEADER}
float pistonCapSDF31(vec2 shifted, float shapeIdx, float r) {
  vec2 iso = vec2(shifted.x * 0.85, shifted.y * 1.45);
  int k = int(mod(floor(shapeIdx), 5.0));
  if (k == 0) return abs(iso.x) + abs(iso.y) - r; // Rombo isométrico
  if (k == 1) return sdHexagon(iso, r * 0.84);     // Hexágono isométrico
  if (k == 2) return length(iso) - r * 0.88;       // Cilindro 3D circular
  if (k == 3) return sdEquilateralTriangle(iso, r * 0.95); // Prisma triangular
  return sdRoundedBox(iso, vec2(r * 0.72), 0.06);  // Cubo biselado
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float gridScale = mix(2.2, 5.5, uScale);
  vec2 q = p * gridScale;

  // Proyección isométrica 3D con desplazamiento vertical (eje Z de altura del pistón)
  vec2 colId = floor(vec2(q.x, q.y * 0.85));
  vec2 local = fract(vec2(q.x, q.y * 0.85)) - 0.5;

  float radialW = sin(length(colId) * (0.55 + uComplexity * 0.4) - uTime * 0.90);
  float diagW = cos((colId.x - colId.y) * 0.55 + uTime * 0.72);
  float waveMix = 0.5 + 0.5 * sin(uTime * 0.16);
  float waveH = 0.24 * mix(radialW, diagW, waveMix) + uBeatPulse * 0.05;
  vec2 shifted = local - vec2(0.0, waveH);

  // Intercala y morfea automáticamente entre rombo, hexágono, cilindro, triángulo y cubo biselado
  float morphT = uTime * 0.14 + uEntropy * 0.11;
  float colBase = mod(abs(colId.x + colId.y * 2.0) + floor(morphT), 5.0);
  float morphBlend = smoothstep(0.72, 0.98, fract(morphT));
  float radCap = 0.34;

  float dTop = 0.0;
  if (uShapeMode > 0) {
    float forcedIdx = (uShapeMode == 1) ? 4.0 : ((uShapeMode == 2) ? 3.0 : ((uShapeMode == 3) ? 1.0 : ((uShapeMode == 4) ? 0.0 : 2.0)));
    dTop = pistonCapSDF31(shifted, forcedIdx, radCap);
  } else {
    dTop = mix(
      pistonCapSDF31(shifted, colBase, radCap),
      pistonCapSDF31(shifted, colBase + 1.0, radCap),
      morphBlend
    );
  }

  float dPillar = max(abs(local.x) * 0.85 - 0.34, max(shifted.y, -local.y - 0.42));

  float topMask = flatFill(dTop);
  float sideMask = flatFill(dPillar) * (1.0 - topMask) * step(local.y, shifted.y);
  float sideShade = (local.x < 0.0) ? 0.64 : 0.30;

  float w = computeDynamicWeight(p, colId.x + colId.y, 0.008, 0.048);
  float edgeTop = flatStroke(dTop, w);
  float centerSplit = flatStroke(local.x, w * 0.7) * sideMask;

  vec3 baseCol = proPalette(length(colId) * 0.11 + colBase * 0.18 + waveH);
  vec3 edgeCol = proPalette(0.65 + colBase * 0.10);

  vec3 color = baseCol * (topMask * 0.96 + sideMask * sideShade)
             + edgeCol * max(edgeTop, centerSplit) * 0.92;

  color = proStageFinish(color, vUv);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK E (32..39) [MIN]: MINIMALISMO CINEMÁTICO, ARCOS, ECLIPSES Y RELOJES
// ============================================================================

/**
 * 33. MIN-33: ARCOS Y ANILLOS PARTIDOS (Segmented Astronomical Arcs)
 * Grandes arcos circulares cortados que giran lentamente en sentidos opuestos
 * cambiando su apertura angular y su grosor (de línea fina a arco ancho).
 */
const SHADER_MIN_SEGMENTED_ARCS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  vec3 color = vec3(0.0);

  float r = length(p);
  float a = atan(p.y, p.x);

  // Grandes arcos panorámicos ocupando todo el 16:9 con giro limpio y halo LED
  int numArcs = 4 + int(uScale * 4.0);
  for (int i = 0; i < 8; i++) {
    if (i >= numArcs) break;
    float fi = float(i);
    float ringR = 0.24 + fi * (1.28 / float(numArcs));

    float dir = (mod(fi, 2.0) < 0.5) ? 1.0 : -1.0;
    float speed = (0.34 + fi * 0.07) * dir;
    float segCount = 1.0 + floor(mod(fi + uComplexity * 3.0, 3.0));
    float anglePhase = fract((a + uTime * speed) / TAU * segCount);

    float arcLen = 0.36 + 0.38 * (0.5 + 0.5 * sin(uTime * 0.52 + fi * 1.1));
    float angularMask = (1.0 - smoothstep(arcLen - 0.02, arcLen + 0.02, anglePhase)) * smoothstep(0.0, 0.02, anglePhase);

    float w = computeDynamicWeight(p, fi, 0.012, 0.072);
    float ringStroke = renderStrokeOrStyle(r - ringR, w) * angularMask;
    float haloArc = exp(-abs(r - ringR) * 14.0) * 0.32 * angularMask;

    vec3 col = proPalette(fi * 0.16 + arcLen * 0.25);
    color = max(color, col * (ringStroke + haloArc) * (0.90 + 0.22 * uBeatPulse));
  }
  color += proPalette(0.85) * exp(-r * 2.8) * (0.28 + 0.18 * uBeatPulse);

  color = proStageFinish(color, vUv);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 34. MIN-34: ECLIPSE GEOMÉTRICO (Solar / Polygon Eclipse)
 * Una gran figura central eclipsada por un disco oscuro que se desplaza lentamente,
 * creando fases geométricas de altísima elegancia para pantallas LED.
 */
const SHADER_MIN_ECLIPSE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);

  float mainRadius = 0.52 + uScale * 0.25;
  int polyMode = (uShapeMode > 0) ? uShapeMode : 0;

  float dSun = (polyMode == 0) ? sdCircle(p, mainRadius) : sdShape(p, mainRadius, polyMode);

  // El cuerpo eclipsante se mueve suavemente de izquierda a derecha
  vec2 moonOffset = vec2(sin(uTime * 0.32) * (0.28 + uChaos * 0.25), cos(uTime * 0.21) * 0.08);
  float moonRadius = mainRadius * (0.82 + 0.14 * cos(uTime * 0.4));
  float dMoon = (polyMode == 0) ? sdCircle(p - moonOffset, moonRadius) : sdShape(p - moonOffset, moonRadius, polyMode);

  float sunFill = flatFill(dSun);
  float moonFill = flatFill(dMoon);
  float crescentMask = clamp(sunFill - moonFill, 0.0, 1.0);

  // Esfera 3D iluminada para el astro principal + limbo atmosferico
  float rNorm = clamp(length(p) / max(mainRadius, 0.01), 0.0, 1.0);
  float sphereZ = sqrt(max(1.0 - rNorm * rNorm, 0.0001));
  vec3 sphereN = normalize(vec3(p / max(mainRadius, 0.01), sphereZ));
  float limb = pow(max(1.0 - max(sphereN.z, 0.0), 0.0001), 1.8);
  float solarDiff = 0.45 + 0.55 * max(dot(sphereN, normalize(vec3(-0.35, 0.55, 0.75))), 0.0);

  // Corona / anillo exterior fino
  float w = computeDynamicWeight(p, 1.0, 0.004, 0.045);
  float outerRing = renderStrokeOrStyle(dSun - 0.08, w * 0.65);
  float moonRim = flatStroke(dMoon, w * 0.45) * sunFill;

  vec3 colCrescent = proPalette(0.15);
  vec3 colRim = proPalette(0.55);
  float corona = exp(-max(abs(dSun), 0.0) * 8.5) * (0.42 + 0.22 * uBeatPulse);
  float moonGlow = exp(-max(abs(dMoon), 0.0) * 11.0) * 0.35 * sunFill;

  vec3 sunLit = (colCrescent * solarDiff + colRim * limb * 0.55) * crescentMask;
  vec3 color = sunLit + colRim * (outerRing + moonRim + corona + moonGlow) * 0.88;

  color = proStageFinish(color, vUv);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 35. MIN-35: PÉNDULO Y METRÓNOMO ESCÉNICO (Stage Metronome)
 * Gran aguja geométrica minimalista que balancea con calma sobre un arco graduado.
 */
const SHADER_MIN_METRONOME = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  vec3 color = vec3(0.0);

  vec2 pivot = vec2(0.0, -0.72);
  vec2 rel = p - pivot;

  float swingAngle = sin(uTime * 0.65) * (0.55 + uChaos * 0.25);
  vec2 dir = vec2(sin(swingAngle), cos(swingAngle));

  float armLen = 1.35;
  float dArm = sdSegment(p, pivot, pivot + dir * armLen);
  float w = computeDynamicWeight(p, 1.0, 0.005, 0.045);
  float armStroke = renderStrokeOrStyle(dArm, w);

  // Cabezal geométrico en el extremo del péndulo
  vec2 bobPos = pivot + dir * (0.85 + 0.25 * uScale);
  float dBob = sdShape((p - bobPos) * rot2D(-swingAngle), 0.14 + w * 1.5, 1);
  float bobMask = flatFill(dBob);

  // Arco graduado de referencia
  float rPivot = length(rel);
  float aPivot = atan(rel.x, rel.y);
  float inArcRange = step(abs(aPivot), 0.75);
  float dArc = abs(rPivot - (0.85 + 0.25 * uScale));
  float tickMask = step(0.4, fract(aPivot * (8.0 + uComplexity * 12.0) / PI));
  float arcTicks = flatStroke(dArc, 0.006) * inArcRange * tickMask;

  vec3 colMain = iqPalette(0.12);
  vec3 colBob = iqPalette(0.55);

  color = colMain * (armStroke + arcTicks * 0.65) + colBob * bobMask;
  color = proStageFinish(color, vUv);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 36. MIN-36: ESCALERA ARQUITECTÓNICA BAUHAUS (Stepped Diagonal Stairs)
 * Peldaños geométricos escalonados que ascienden con suavidad cambiando de grosor.
 */
const SHADER_MIN_STAIRS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);

  float steps = floor(3.0 + uScale * 5.0);
  vec2 q = p * steps * 0.5;
  float t = uTime * 0.36;

  float stepX = floor(q.x + t);
  float localX = fract(q.x + t) - 0.5;
  float stairY = q.y - stepX * 0.5 + t * 0.5;
  float bandId = floor(stairY);
  float localY = fract(stairY) - 0.5;

  float halfH = computeDynamicWeight(p, bandId + stepX, 0.06, 0.24);
  float dStep = sdRoundedBox(vec2(localX, localY), vec2(0.45, halfH), 0.022);
  float dTopEdge = max(abs(localY - halfH * 0.88) - 0.012, abs(localX) - 0.44);

  vec3 col = proPalette(fract(bandId * 0.18 + stepX * 0.06));
  vec3 edgeCol = proPalette(fract(bandId * 0.18 + 0.42));

  vec3 stepBody = shadeBevelShape(dStep, vec2(localX, localY * 1.8), 0.055, col * 0.78, edgeCol, 0.75);
  vec3 color = stepBody + renderNeonTube(dTopEdge, 0.012, edgeCol) * 0.82;

  color = proStageFinish(color, vUv);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 37. MIN-37: MATRIZ DE CÍRCULOS Y PUNTOS (Dots <-> Lines <-> Rings Morph)
 * Cuadrícula que transiciona de puntos suaves a líneas conectadas y anillos morfeados.
 */
const SHADER_MIN_DOT_WAVE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.58;

  // Deriva angular suave y doble foco móvil de interferencia para darle dinamismo continuo
  vec2 pRot = p * rot2D(0.18 * sin(t * 0.35));
  float cols = floor(5.0 + uScale * 6.0);
  vec2 grid = pRot * cols * 0.5;
  vec2 cellId = floor(grid + 0.5);
  vec2 f = fract(grid + 0.5) - 0.5;

  vec2 c1 = vec2(sin(t * 0.65) * 2.4, cos(t * 0.52) * 1.6);
  vec2 c2 = vec2(-cos(t * 0.48) * 2.4, sin(t * 0.68) * 1.6);
  float radial1 = length(cellId - c1);
  float radial2 = length(cellId - c2);
  float diagWave = 0.5 + 0.5 * sin((cellId.x + cellId.y) * 0.45 - t * 2.2);
  float wave = 0.45 * (0.5 + 0.5 * sin(radial1 * (0.68 + uComplexity * 0.45) - t * 2.4))
             + 0.35 * (0.5 + 0.5 * sin(radial2 * (0.58 + uComplexity * 0.45) - t * 2.0))
             + 0.20 * diagWave;
  float ringMorph = 0.5 + 0.5 * sin(t * 0.95 + radial1 * 0.48 + dot(cellId, vec2(0.22, -0.18)));
  float rad = clamp(mix(0.14, 0.36, uThickness * (0.38 + 0.62 * wave) + uBeatPulse * 0.14 + uAudioFFT.x * 0.12), 0.10, 0.39);

  float dCenter = length(f);
  float pearlMask = 1.0 - smoothstep(rad - 0.015, rad + 0.015, dCenter);

  // Normal analítica esférica 1:1 para perlas 3D brillantes
  vec2 uvNorm = f / max(rad, 0.001);
  float r2 = dot(uvNorm, uvNorm);
  float sphereZ = sqrt(max(1.0 - r2, 0.0001));
  vec3 sphN = normalize(vec3(uvNorm.x, uvNorm.y, sphereZ));
  vec3 keyDir = normalize(vec3(-0.48, 0.66, 0.86));
  vec3 halfVec = normalize(keyDir + vec3(0.0, 0.0, 1.0));
  float diff = 0.26 + 0.74 * max(dot(sphN, keyDir), 0.0);
  float spec = pow(max(dot(sphN, halfVec), 0.0001), 36.0) * 0.92;
  float fresnel = pow(max(1.0 - sphN.z, 0.0001), 2.4) * 0.45;

  // Aro neón expansivo pulsando al ritmo de la onda
  float ringRad = rad * (1.04 + 0.22 * wave);
  float dRing = abs(dCenter - ringRad);
  float neonRing = exp(-dRing * mix(42.0, 24.0, uThickness)) * (0.48 + 0.52 * ringMorph);
  float pearlWeight = mix(0.32, 1.0, smoothstep(0.25, 0.85, 1.0 - ringMorph * 0.60));

  vec3 colPearl = proPalette(fract(wave * 0.42 + (radial1 - radial2) * 0.04 + t * 0.05));
  vec3 colRim = proPalette(fract(wave * 0.42 + 0.52 + t * 0.05));

  vec3 sphereCol = (colPearl * diff + mix(colPearl, vec3(1.0), 0.52) * spec + colRim * fresnel) * pearlMask * pearlWeight;
  vec3 ringCol = colRim * neonRing * (0.90 + 0.20 * uBeatPulse) + colPearl * exp(-dCenter * 5.0) * 0.22 * wave;
  vec3 color = sphereCol + ringCol;

  color = proStageFinish(color, vUv);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 38. MIN-38: PÓRTICOS Y ARCOS ARQUITECTÓNICOS (Monumental Stage Arches)
 * Arcos de medio punto limpios concéntricos estilo arquitectura monumental de festival.
 */
const SHADER_MIN_ARCHES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  vec3 color = vec3(0.0);

  int numArches = 2 + int(uScale * 4.0);
  for (int i = 0; i < 6; i++) {
    if (i >= numArches) break;
    float fi = float(i);
    float ratio = (fi + 1.0) / float(numArches);

    float breathe = 0.5 + 0.5 * sin(uTime * 0.50 - fi * 0.7);
    float wArch = ratio * 0.62 * (0.92 + 0.10 * breathe);
    float hArch = ratio * 0.78;

    // SDF de Arco de Medio Punto (rectángulo inferior + semicírculo superior)
    vec2 q = p - vec2(0.0, -0.12);
    float dArch;
    if (q.y > 0.15) {
      dArch = length(vec2(q.x, q.y - 0.15)) - wArch;
    } else {
      vec2 b = abs(vec2(q.x, q.y + hArch * 0.35)) - vec2(wArch, hArch * 0.5 + 0.15);
      dArch = max(b.x, b.y);
    }

    float strokeW = computeDynamicWeight(p, fi, 0.005, 0.042);
    float archLine = renderStrokeOrStyle(dArch, strokeW);
    float portalGlow = flatFill(dArch) * 0.14 * (1.0 - fi * 0.12);

    vec3 col = proPalette(fi * 0.20 + breathe * 0.10);
    color = max(color, col * (archLine + portalGlow));
  }

  color = proStageFinish(color, vUv);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 39. MIN-39: ONDA SENOIDAL DE COLUMNAS (Harmonic Column Wave)
 * Fila limpia de columnas verticales cuyas alturas dibujan una onda lenta y elegante.
 */
const SHADER_MIN_COLUMN_WAVE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);

  float numBars = floor(5.0 + uScale * 14.0); // 5 a 19 columnas limpias
  float xCoord = p.x * numBars * 0.5;
  float barId = floor(xCoord + 0.5);
  float localX = abs(fract(xCoord + 0.5) - 0.5);

  float waveH = 0.18 + (0.45 + uComplexity * 0.25) * (0.5 + 0.5 * sin(barId * 0.45 - uTime * 0.85));
  float barHalfW = clamp(0.10 + uThickness * 0.26, 0.06, 0.38);

  float dBar = max(localX - barHalfW, abs(p.y) - waveH);
  float isOutline = step(0.55, uChaos);
  float mask = mix(flatFill(dBar), flatStroke(dBar, 0.025), isOutline);

  // Pequeño punto/cápsula flotante sobre cada columna
  float capY = waveH + 0.08 + 0.04 * sin(uTime * 1.1 + barId);
  float dCap = max(localX - barHalfW, abs(abs(p.y) - capY) - 0.018);
  float capMask = flatFill(dCap);

  vec3 colBar = iqPalette(barId * 0.06);
  vec3 colCap = iqPalette(barId * 0.06 + 0.45);

  vec3 color = colBar * mask * 0.90 + colCap * capMask;
  color = proStageFinish(color, vUv);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 40. MIN-40: RUEDA DE SECTORES ALTERNOS (Minimal Gear Sectors)
 * Anillos concéntricos divididos en sectores amplios que giran lentamente como un mecanismo de precisión.
 */
const SHADER_MIN_SECTOR_WHEEL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);

  float r = length(p);
  float a = atan(p.y, p.x);

  float rings = floor(2.0 + uScale * 3.0);
  float ringCoord = r * rings;
  float ringId = floor(ringCoord);
  float localR = abs(fract(ringCoord) - 0.5);

  float inBounds = step(ringId, rings - 0.5) * step(0.25, ringCoord);
  float dir = (mod(ringId, 2.0) < 0.5) ? 1.0 : -1.0;
  float sectors = floor(3.0 + uComplexity * 5.0);

  float secPhase = fract((a + uTime * 0.25 * dir) / TAU * sectors);
  float secWidth = clamp(0.20 + uThickness * 0.45, 0.12, 0.68);
  float secMask = smoothstep(secWidth + 0.02, secWidth - 0.02, secPhase) * smoothstep(0.0, 0.02, secPhase);

  float ringW = clamp(0.12 + uThickness * 0.22, 0.08, 0.36);
  float radialMask = flatFill(localR - ringW);

  vec3 col = iqPalette(ringId * 0.22);
  vec3 color = col * secMask * radialMask * inBounds * 0.90;

  color = proStageFinish(color, vUv);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK F (40..47) [MOT]: COREOGRAFÍAS DE ESCENARIO LED, CORTINAS Y SIMETRÍA
// ============================================================================

/**
 * 41. MOT-41: APERTURA DE CORTINA CENTRAL (Center Stage Curtain Reveal)
 * Dos paneles laterales de líneas que se abren hacia los lados revelando un emblema geométrico central.
 */
const SHADER_MOT_CURTAIN_REVEAL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  vec3 color = vec3(0.0);

  // Apertura sinusoidal suave de la cortina (de 0.15 a 0.95)
  float openAmount = 0.20 + 0.72 * (0.5 + 0.5 * sin(uTime * 0.45));
  float distFromOpen = abs(p.x) - openAmount;

  // Cortinas laterales formadas por barras verticales limpias
  float barFreq = floor(4.0 + uScale * 8.0);
  float barLocal = abs(fract(p.x * barFreq * 0.5) - 0.5);
  float barW = computeDynamicWeight(p, floor(p.x * barFreq * 0.5), 0.04, 0.28);
  float curtainBars = flatFill(barLocal - barW) * flatFill(-distFromOpen);
  float edgeBorder = renderStrokeOrStyle(distFromOpen, 0.012 + uThickness * 0.02);

  // Figura geométrica central revelada cuando las cortinas se abren
  int centerShape = 1 + int(mod(floor(uComplexity * 3.99), 4.0));
  float dCenter = sdShape(p * rot2D(sin(uTime * 0.28) * uChaos * 0.45), 0.36, centerShape);
  float centerStroke = renderStrokeOrStyle(dCenter, 0.008 + uThickness * 0.035) * flatFill(distFromOpen);

  vec3 colCurtain = iqPalette(0.12);
  vec3 colEdge = iqPalette(0.50);
  vec3 colCenter = iqPalette(0.75);

  color = colCurtain * curtainBars * 0.75 + colEdge * edgeBorder * 0.90 + colCenter * centerStroke * 0.95;
  color = proStageFinish(color, vUv);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 42. MOT-42: MARCO DE 4 ESQUINAS PARA DJ / LOGO (Four-Corner Stage Frame)
 * Escuadras geométricas dinámicas en las 4 esquinas que dejan el centro despejado.
 */
const SHADER_MOT_CORNER_FRAME = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  vec2 ap = abs(p);
  vec3 color = vec3(0.0);

  int layers = 2 + int(uScale * 3.0);
  for (int i = 0; i < 5; i++) {
    if (i >= layers) break;
    float fi = float(i);
    float inset = 0.08 + fi * 0.14;

    float cornerX = 1.45 - inset;
    float cornerY = 0.85 - inset * 0.7;

    float armLen = 0.25 + (0.25 + uComplexity * 0.25) * (0.5 + 0.5 * sin(uTime * 0.55 - fi * 0.6));
    float dBox = max(ap.x - cornerX, ap.y - cornerY);
    float inCornerZone = step(cornerX - armLen, ap.x) + step(cornerY - armLen, ap.y);

    float w = computeDynamicWeight(p, fi, 0.005, 0.035);
    float bracket = renderStrokeOrStyle(dBox, w) * clamp(inCornerZone, 0.0, 1.0) * flatFill(dBox - 0.02);

    vec3 col = iqPalette(fi * 0.20);
    color = max(color, col * bracket);
  }

  color = proStageFinish(color, vUv);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 43. MOT-43: CASCADA VERTICAL DE BLOQUES (Vertical Stage Waterfall)
 * Grandes barras horizontales espaciadas que descienden con suavidad de arriba a abajo.
 */
const SHADER_MOT_WATERFALL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);

  float cols = floor(1.0 + uComplexity * 3.0);
  float rows = floor(2.0 + uScale * 5.0);

  float colId = floor((p.x + 1.5) * cols * 0.5);
  float colLocalX = fract((p.x + 1.5) * cols * 0.5) - 0.5;

  float speed = 0.32 + mod(abs(colId), 2.0) * 0.14;
  float yCoord = p.y * rows * 0.5 + uTime * speed + colId * 0.5;
  float rowId = floor(yCoord);
  float localY = fract(yCoord) - 0.5;

  float wY = computeDynamicWeight(p, rowId + colId * 3.0, 0.045, 0.22);
  float dSlab = sdRoundedBox(vec2(colLocalX, localY), vec2(0.38, wY), 0.04);

  vec3 col = proPalette(fract(rowId * 0.15 + colId * 0.25));
  vec3 rimCol = proPalette(fract(rowId * 0.15 + colId * 0.25 + 0.45));

  vec3 slabLit = shadeBevelShape(dSlab, vec2(colLocalX, localY * 1.4), 0.065, col * 0.80, rimCol, 0.80);
  vec3 color = slabLit + renderNeonTube(dSlab, 0.013, rimCol) * 0.72;

  color = proStageFinish(color, vUv);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 44. MOT-44: DIAMANTE EXPANSIVO DE GROSOR CAMBIANTE (Expanding Weight Diamond)
 * Rombos que nacen finos en el centro, engordan a mitad de pantalla y se afinan en los bordes.
 */
const SHADER_MOT_EXPANDING_DIAMOND = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  vec3 color = vec3(0.0);

  int count = 3 + int(uScale * 4.0);
  float globalProg = uTime * 0.18 + uComplexity * 2.0;

  for (int i = 0; i < 7; i++) {
    if (i >= count) break;
    float fi = float(i);
    float progress = fract(fi / float(count) - uTime * 0.18);

    float rad = progress * 1.40;
    float envelope = sin(progress * PI);
    float w = mix(0.004, 0.036, uThickness * envelope);

    // Progresión cristalina biselada 3D: rombo -> triángulo -> cuadrado -> hexágono -> círculo
    const float eps = 0.005;
    float ph = globalProg + fi * 0.35;
    float d = sdMorphProg(p, rad, ph);
    float dBand = abs(d) - w;
    vec2 grad = vec2(
      abs(sdMorphProg(p + vec2(eps, 0.0), rad, ph)) - abs(d),
      abs(sdMorphProg(p + vec2(0.0, eps), rad, ph)) - abs(d)
    ) / eps;

    vec3 col = proPalette(fract(progress * 0.65 + fi * 0.14));
    vec3 acc = proPalette(fract(progress * 0.65 + fi * 0.14 + 0.45));
    color *= (1.0 - smoothstep(0.06, -0.01, dBand) * 0.38 * envelope);
    color += shadeBevelShape(dBand, grad, min(w * 0.65, 0.02), col * 0.82, acc, 0.82) * envelope;
    color += renderNeonTube(d, w * 0.55, col) * (0.45 + 0.55 * envelope) * envelope * 0.72;
  }

  color = proStageFinish(color, vUv);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 45. MOT-45: HORIZONTE DE ESPEJO SIMÉTRICO (Symmetric Horizon Equalizer)
 * Barras geométricas que crecen simétricamente hacia arriba y hacia abajo desde el centro.
 */
const SHADER_MOT_SYMMETRIC_HORIZON = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);

  float numCols = floor(4.0 + uScale * 10.0);
  float xCoord = p.x * numCols * 0.5;
  float colId = floor(xCoord + 0.5);
  float localX = fract(xCoord + 0.5) - 0.5;

  float n1 = 0.5 + 0.5 * sin(colId * 0.6 - uTime * 0.65);
  float n2 = 0.5 + 0.5 * cos(colId * 0.35 + uTime * 0.48);
  float height = (0.10 + 0.58 * n1 * n2) * (0.65 + uComplexity * 0.45);
  float halfW = clamp(0.10 + uThickness * 0.24, 0.06, 0.36);

  // Suelo espejo brillante en p.y < 0.0 con ondulación húmeda
  bool isReflection = (p.y < 0.0);
  float mirrorRipple = isReflection ? sin(p.y * 28.0 - uTime * 2.2) * 0.018 * abs(p.y) : 0.0;
  float absY = abs(p.y);

  float dBar = sdRoundedBox(vec2(localX + mirrorRipple, absY - height * 0.5), vec2(halfW, height * 0.5), 0.028);

  vec3 colBar = proPalette(abs(colId) * 0.09);
  vec3 colCenter = proPalette(0.55);

  float floorFade = isReflection ? exp(-absY * 2.8) * 0.48 : 1.0;
  float cylX = clamp((localX + mirrorRipple) / max(halfW, 0.01), -1.0, 1.0);
  float cylZ = sqrt(max(1.0 - cylX * cylX, 0.0001));
  vec3 barN = normalize(vec3(cylX * 0.85, 0.15, cylZ));
  float barDiff = 0.32 + 0.68 * max(dot(barN, normalize(vec3(-0.45, 0.65, 0.78))), 0.0);
  float barSpec = pow(max(dot(barN, normalize(vec3(-0.25, 0.45, 0.90))), 0.0001), 20.0) * 0.55;

  vec3 barCol = (colBar * barDiff + mix(colBar, vec3(1.0), 0.5) * barSpec) * flatFill(dBar)
              + renderNeonTube(dBar, 0.014, colBar) * 0.75;
  vec3 color = barCol * floorFade;
  color += renderNeonTube(abs(p.y), 0.008 + uThickness * 0.008, colCenter) * 0.72;

  color = proStageFinish(color, vUv);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 46. MOT-46: CARRUSEL HORIZONTAL DE PÓRTICOS (Horizontal Stage Carousel)
 * Grandes marcos con figuras interiores que desfilan suavemente de izquierda a derecha.
 */
const SHADER_MOT_STAGE_CAROUSEL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);

  float spacing = mix(1.1, 0.55, uScale);
  float xScroll = p.x / spacing - uTime * 0.35;
  float cardId = floor(xScroll + 0.5);
  vec2 localP = vec2((fract(xScroll + 0.5) - 0.5) * spacing, p.y);

  float w = computeDynamicWeight(p, cardId, 0.005, 0.042);
  int outerType = int(mod(abs(cardId), 4.0));
  float dOuter = (outerType == 0)
    ? sdBox2D(localP, vec2(spacing * 0.38, 0.62))
    : ((outerType == 1)
      ? sdHexagon(localP, spacing * 0.40)
      : ((outerType == 2)
        ? sdDiamond(localP, spacing * 0.42)
        : sdRoundedBox(localP, vec2(spacing * 0.38, 0.60), 0.12)));
  float outerFrame = renderStrokeOrStyle(dOuter, w);

  int innerType = 1 + int(mod(abs(cardId + 2.0), 4.0));
  float innerSize = 0.24 * spacing * (0.85 + 0.15 * sin(uTime * 0.6 + cardId));
  float rotDir = (mod(abs(cardId), 2.0) < 0.5) ? 1.0 : -1.0;
  vec2 innerP = localP * rot2D(uTime * 0.32 * rotDir);
  float dInner = sdShape(innerP, innerSize, innerType);
  const float eps = 0.005;
  vec2 inGrad = vec2(
    sdShape(innerP + vec2(eps, 0.0), innerSize, innerType) - dInner,
    sdShape(innerP + vec2(0.0, eps), innerSize, innerType) - dInner
  ) / eps;

  vec3 colFrame = proPalette(cardId * 0.18);
  vec3 colInner = proPalette(cardId * 0.18 + 0.45);
  vec3 innerLit = shadeBevelShape(dInner, inGrad, 0.055, colInner * 0.85, colFrame, 0.82);

  vec3 color = colFrame * outerFrame * 0.82;
  color = mix(color, innerLit, flatFill(dInner) * (mod(abs(cardId), 2.0) < 0.5 ? 1.0 : 0.42));
  color += renderNeonTube(dInner, w * 0.45, colInner) * 0.75;
  color = proStageFinish(color, vUv);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 47. MOT-47: CINTAS KINETIC 3D (Kinetic 3D Neon Ribbon Waves)
 * Cintas luminosas tridimensionales a pantalla completa con paralaje de profundidad,
 * bordes neón y pulso reactivo al beat (reemplaza al antiguo abanico de líneas).
 */
const SHADER_MOT_LASER_FAN = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.55;
  vec3 color = vec3(0.0);

  int layers = 4 + int(floor(uComplexity * 3.0 + 0.5));
  float baseW = mix(0.005, 0.016, uThickness);

  for (int i = 0; i < 7; i++) {
    if (i >= layers) break;
    float fi = float(i);
    float depthT = fi / max(float(layers - 1), 1.0);
    float zScale = 0.72 + fi * 0.16;
    vec2 q = p * zScale;
    float tilt = 0.14 * sin(t * 0.35 + fi * 0.85);
    q = q * rot2D(tilt);

    float waveFreq = 1.8 + uScale * 1.4 + fi * 0.25;
    float phase = t * (0.9 + fi * 0.14) + fi * 1.15;
    float centerY = (fi - float(layers - 1) * 0.5) * 0.17
                  + sin(q.x * waveFreq + phase) * 0.20
                  + cos(q.x * (waveFreq * 0.55) - phase * 0.7) * 0.11;

    float dy = q.y - centerY;
    float slope = waveFreq * 0.20 * cos(q.x * waveFreq + phase)
                - (waveFreq * 0.55) * 0.11 * sin(q.x * (waveFreq * 0.55) - phase * 0.7);
    float perpDist = abs(dy) / sqrt(1.0 + slope * slope);

    float ribbonHalf = (0.045 + 0.030 * uThickness) * (1.0 - depthT * 0.32) * (0.88 + 0.20 * uBeatPulse);
    float bodyMask = 1.0 - smoothstep(ribbonHalf * 0.75, ribbonHalf + 0.015, perpDist);
    float edgeDist = abs(perpDist - ribbonHalf);

    vec3 cCore = iqPalette(0.12 + fi * 0.14);
    vec3 cEdge = iqPalette(0.58 + fi * 0.14);
    float sheens = 0.45 + 0.55 * smoothstep(-ribbonHalf, ribbonHalf, dy);
    vec3 ribbonBody = cCore * (0.16 + 0.34 * sheens) * bodyMask;
    vec3 ribbonRim = renderNeonTube(edgeDist, baseW * (1.1 - depthT * 0.25), mix(cCore, cEdge, 0.55));
    float energyPulse = 0.75 + 0.25 * sin(q.x * 3.5 - t * 2.2 + fi * 1.4);

    float depthFade = 1.0 - depthT * 0.35;
    color += (ribbonBody + ribbonRim * energyPulse) * depthFade * (0.72 + 0.22 * uBeatPulse);
  }

  color = proStageFinish(color, vUv);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 48. MOT-48: TÓTEM MONOLITO VERTICAL (Central Stage Totem)
 * Columna central imponente de bloques simétricos respirantes con laterales negros puros.
 */
const SHADER_MOT_CENTRAL_TOTEM = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);

  float segments = floor(3.0 + uScale * 7.0);
  float yCoord = p.y * segments * 0.5 - uTime * 0.24;
  float segId = floor(yCoord);
  float localY = fract(yCoord) - 0.5;

  float segWidth = 0.14 + (0.24 + uComplexity * 0.24) * (0.5 + 0.5 * sin(segId * 0.85 + uTime * 0.52));
  float segHeight = clamp(0.12 + uThickness * 0.24, 0.08, 0.38);
  float prog = uTime * 0.16 + segId * 0.4;

  vec3 color = vec3(0.0);
  // 3 planos de espejo lateral infinito pintados atras -> centro (oclusion 3D limpia)
  const float eps = 0.005;
  for (int m = 2; m >= 0; m--) {
    float fm = float(m);
    float echoOffset = fm * (0.34 + 0.12 * sin(uTime * 0.3 + segId));
    float echoScale = 1.0 - fm * 0.22;
    float echoAlpha = (m == 0) ? 1.0 : (0.62 - fm * 0.18);

    vec2 mp = vec2(abs(p.x) - echoOffset, localY) / echoScale;
    float morpMix = 0.35 * sin(uTime * 0.25 + segId) * 0.5 + 0.18;
    float dTotem = mix(
      sdRoundedBox(mp, vec2(segWidth, segHeight), 0.03),
      sdMorphProg(mp, min(segWidth, segHeight) * 1.15, prog),
      morpMix
    );
    vec2 grad = vec2(
      mix(sdRoundedBox(mp + vec2(eps, 0.0), vec2(segWidth, segHeight), 0.03), sdMorphProg(mp + vec2(eps, 0.0), min(segWidth, segHeight) * 1.15, prog), morpMix) - dTotem,
      mix(sdRoundedBox(mp + vec2(0.0, eps), vec2(segWidth, segHeight), 0.03), sdMorphProg(mp + vec2(0.0, eps), min(segWidth, segHeight) * 1.15, prog), morpMix) - dTotem
    ) / eps;

    vec3 col = proPalette(fract(segId * 0.14 + fm * 0.22));
    vec3 rimCol = proPalette(fract(segId * 0.14 + 0.45));
    vec3 totemBody = shadeBevelShape(dTotem, grad, 0.065, col * 0.82, rimCol, 0.82) * echoAlpha;
    color = mix(color, totemBody, flatFill(dTotem) * 0.92);
    color += renderNeonTube(dTotem, 0.014, rimCol) * 0.72 * echoAlpha;
  }

  color = proStageFinish(color, vUv);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK G (48..55) [PRO]: STUDIO MASTERPIECES (FULL COLOR, 3D & VISUAL LAB)
// Inspirados en packs VisualLab (GridFlow, CubeCity, Two.Point.Zero, BlendZ,
// AstroPulse, ParticleParty, SQR2, NightForce) y Pop Swirl grafico nitido.
// ============================================================================

/**
 * 48. PRO-49: LIQUID SILK / MARBLE FLOW (Estilo GridFlow)
 * Pliegues liquidos 3D marmolados a pantalla completa con relieve satinado y color rico.
 */
const SHADER_PRO_LIQUID_SILK = `${COMMON_GLSL_HEADER}
float silkField(vec2 q, float t, out float w1x, out float w2x) {
  vec2 w1 = vec2(
    proFbm(q + vec2(t * 0.14, -t * 0.10)),
    proFbm(q + vec2(5.2 - t * 0.09, 1.3 + t * 0.12))
  );
  vec2 w2 = vec2(
    proFbm(q + 1.85 * w1 + vec2(1.7 + t * 0.07, 9.2 - t * 0.06)),
    proFbm(q + 1.85 * w1 + vec2(8.3 - t * 0.08, 2.8 + t * 0.10))
  );
  w1x = w1.x;
  w2x = w2.x;
  return proFbm(q + 1.65 * w2 + vec2(t * 0.04, -t * 0.05));
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.71 + uEntropy * 0.02;
  float zoom = mix(1.15, 2.45, uScale);
  vec2 q = p * zoom;

  float w1x, w2x, d1, d2;
  float h = silkField(q, t, w1x, w2x);
  float eps = 0.018;
  float hx = silkField(q + vec2(eps, 0.0), t, d1, d2);
  float hy = silkField(q + vec2(0.0, eps), t, d1, d2);

  vec3 n = normalize(vec3((h - hx) / eps, (h - hy) / eps, 0.42));
  vec3 viewDir = vec3(0.0, 0.0, 1.0);
  vec3 keyLight = normalize(vec3(0.55, 0.70, 0.65));
  vec3 rimLight = normalize(vec3(-0.70, -0.45, 0.48));

  float diff = clamp(dot(n, keyLight), 0.0, 1.0);
  float rim = pow(clamp(dot(n, rimLight), 0.0, 1.0), 2.0);
  vec3 halfV = normalize(keyLight + viewDir);
  float spec = pow(clamp(dot(n, halfV), 0.0, 1.0), 22.0);

  vec3 darkTone = proPalette(0.05 + w1x * 0.35) * 0.32;
  vec3 midTone = proPalette(h * 0.90 + w2x * 0.45);
  vec3 hiTone = mix(proPalette(0.75 + w1x * 0.3), vec3(1.0, 0.96, 0.90), 0.45);

  float foldTone = smoothstep(0.18, 0.82, h);
  vec3 color = mix(darkTone, midTone, smoothstep(0.08, 0.92, diff * 0.85 + foldTone * 0.45));
  color += midTone * rim * 0.42;
  color += hiTone * spec * (0.55 + uBeatPulse * 0.25);
  color = proGrade(color);

  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 49. PRO-50: CUBE CITY 3D (Estilo CubeCity Isometric)
 * Ciudad 3D isometrica a pantalla completa de cubos y cilindros llenos de color con luces y sombras.
 */
const SHADER_PRO_CUBE_CITY = `${COMMON_GLSL_HEADER}
float cityHeight50(vec2 cid, float t) {
  float r = hash21(cid);
  float w1 = sin(cid.x * 0.44 + t * 0.88) * cos(cid.y * 0.38 - t * 0.74);
  float w2 = sin((cid.x - cid.y) * 0.32 - t * 1.05);
  float baseH = mix(0.32, 1.55, r);
  float dyn = (0.5 + 0.5 * (w1 * 0.65 + w2 * 0.35)) * (0.45 + 0.55 * uComplexity);
  return clamp(baseH * (0.52 + 0.68 * dyn) + uBeatPulse * 0.18 * r, 0.18, 1.92);
}

float cubeCityDist50(vec3 q, float t, out vec2 bestCid, out float bestH, out float bestRnd) {
  vec2 c0 = floor(q.xz);
  vec2 f0 = fract(q.xz) - 0.5;
  float sx = (f0.x >= 0.0) ? 1.0 : -1.0;
  float sz = (f0.y >= 0.0) ? 1.0 : -1.0;

  float dMin = max(q.y, 0.0); // Plano suelo arquitectónico y = 0
  bestCid = c0;
  bestH = 0.0;
  bestRnd = 0.0;
  if (q.y <= 0.0025) return q.y;

  dMin = q.y;
  for (int ix = 0; ix < 2; ix++) {
    for (int iz = 0; iz < 2; iz++) {
      vec2 cid = c0 + vec2(float(ix) * sx, float(iz) * sz);
      vec2 lc = q.xz - (cid + 0.5);
      float h = cityHeight50(cid, t);
      float r = hash21(cid + vec2(3.1, 7.7));
      float halfW = mix(0.28, 0.39, fract(r * 5.7));
      float dTower = sdRoundBox3D(vec3(lc.x, q.y - h * 0.5, lc.y), vec3(halfW, h * 0.5, halfW), 0.045);
      if (dTower < dMin) {
        dMin = dTower;
        bestCid = cid;
        bestH = h;
        bestRnd = r;
      }
    }
  }
  return dMin;
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float gridScale = mix(2.2, 4.2, uScale);

  // Cámara perspectiva elegante sobrevolando metrópoli monolito de obsidiana y neón
  vec2 camTrack = vec2(t * 0.55, t * 0.38);
  vec3 ro = vec3(camTrack.x - 3.2, 3.65, camTrack.y - 3.4);
  vec3 ta = vec3(camTrack.x + 1.4, 0.45, camTrack.y + 1.4);
  vec3 ww = normalize(ta - ro);
  vec3 uu = normalize(cross(ww, vec3(0.0, 1.0, 0.0)));
  vec3 vv = cross(uu, ww);
  vec3 rd = normalize(uu * p.x * (0.45 * gridScale) + vv * p.y * (0.45 * gridScale) + ww * 1.45);

  float marchT = max(0.0, (2.05 - ro.y) / min(rd.y, -0.08));
  bool hit = false;
  vec2 cid = vec2(0.0);
  float h = 0.0;
  float rnd = 0.0;

  for (int i = 0; i < 38; i++) {
    vec3 q = ro + rd * marchT;
    if (q.y < -0.02 || marchT > 18.0) break;
    float d = cubeCityDist50(q, t, cid, h, rnd);
    if (d < 0.003) {
      hit = true;
      break;
    }
    marchT += clamp(d * 0.90, 0.015, 0.32);
  }

  vec3 fogCol = proPalette(0.64) * 0.055;
  vec3 col = fogCol;

  if (hit) {
    vec3 pos = ro + rd * marchT;
    vec2 dCid;
    float dH, dR;
    if (pos.y <= 0.015 && h <= 0.015) {
      // Suelo reflectante con rejilla neón entre manzanas
      vec2 gf = abs(fract(pos.xz) - 0.5);
      float laneGlow = exp(-min(0.5 - gf.x, 0.5 - gf.y) * 28.0);
      vec3 cLane = proPalette(fract(0.22 + floor(pos.x) * 0.06 + t * 0.05));
      col = fogCol * 0.8 + cLane * laneGlow * 0.52;
    } else {
      float eps = 0.004;
      vec3 n = normalize(vec3(
        cubeCityDist50(pos + vec3(eps, 0.0, 0.0), t, dCid, dH, dR) - cubeCityDist50(pos - vec3(eps, 0.0, 0.0), t, dCid, dH, dR),
        cubeCityDist50(pos + vec3(0.0, eps, 0.0), t, dCid, dH, dR) - cubeCityDist50(pos - vec3(0.0, eps, 0.0), t, dCid, dH, dR),
        cubeCityDist50(pos + vec3(0.0, 0.0, eps), t, dCid, dH, dR) - cubeCityDist50(pos - vec3(0.0, 0.0, eps), t, dCid, dH, dR)
      ));

      vec2 lf = pos.xz - (cid + 0.5);
      vec3 cTower = proPalette(fract(rnd * 0.8 + h * 0.18 + t * 0.04));
      vec3 cTrim = proPalette(fract(rnd * 0.8 + 0.48 + t * 0.04));
      float ao = clamp(0.45 + 0.55 * smoothstep(0.0, 0.75, pos.y), 0.38, 1.0);

      // Cuerpo oscuro metalizado de monolito + ribete neón en azotea + rendijas de ventana
      vec3 darkBase = mix(vec3(0.04, 0.05, 0.08), cTower * 0.42, 0.55);
      col = studioShade3D(n, rd, darkBase, cTrim, ao);

      float roofRim = smoothstep(0.055, 0.0, abs(pos.y - h)) * smoothstep(0.06, 0.0, min(abs(abs(lf.x) - 0.32), abs(abs(lf.y) - 0.32)));
      float topCapRim = exp(-abs(pos.y - h) * 34.0) * (1.0 - smoothstep(0.35, 0.85, n.y));
      float sideAxis = (abs(n.x) > abs(n.z)) ? lf.y : lf.x;
      float windowSlits = exp(-abs(fract(sideAxis * 4.0) - 0.5) * 16.0) * smoothstep(0.25, 0.0, abs(n.y)) * step(0.18, pos.y) * step(pos.y, h - 0.08);
      float slitLevel = 0.35 + 0.65 * sin(pos.y * 10.0 - t * 2.4 + rnd * TAU);

      col += cTrim * (topCapRim * 0.85 + roofRim * 0.45);
      col += mix(cTower, cTrim, 0.5) * windowSlits * max(slitLevel, 0.1) * 0.42;
    }

    float fogAmt = smoothstep(4.5, 15.5, marchT);
    col = mix(col, fogCol, fogAmt);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 50. PRO-51: CHROME VORTEX 2.0 (Estilo Two.Point.Zero)
 * Tunel 3D de marcos metalicos cromados retorcidos con aristas laser nitidas.
 */
const SHADER_PRO_CHROME_VORTEX = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.65;

  float r = length(p);
  float a = atan(p.y, p.x);

  // Fondo metálico oscuro teñido con la paleta (sin exceso de blanco)
  float envSpec = 0.5 + 0.5 * cos(a * 4.0 + t * 0.5);
  vec3 color = mix(vec3(0.03, 0.04, 0.06), proPalette(0.10) * 0.20, envSpec * 0.65);
  color *= smoothstep(0.02, 0.55, r);

  float twistAmp = 0.8 + uComplexity * 1.4;
  float frameThick = mix(0.055, 0.095, uThickness);

  for (int i = 0; i < 14; i++) {
    float fi = float(i);
    float z = fract(fi / 14.0 - t * 0.22);
    float depthScale = 0.14 + z * 1.95;
    float spin = z * twistAmp + t * 0.24 * (mod(fi, 2.0) < 0.5 ? 1.0 : -1.0);

    vec2 q = (p / depthScale) * rot2D(spin);
    float dPoly = (uShapeMode == 3)
      ? sdHexagon(q, 0.62)
      : (uShapeMode == 2 ? sdEquilateralTriangle(q, 0.65) : sdSquare(q, 0.62));

    float bodyBand = flatStroke(dPoly, frameThick);
    float rimLaser = flatStroke(abs(dPoly) - frameThick * 0.88, 0.0085);

    if (bodyBand > 0.001 || rimLaser > 0.001) {
      float qAng = atan(q.y, q.x);
      float chromeSheen = 0.35 + 0.65 * pow(0.5 + 0.5 * cos(qAng * 2.0 + z * 6.0 - t * 0.9), 2.5);
      float bevel = 1.0 - smoothstep(0.0, frameThick, abs(dPoly));
      vec3 cSteel = mix(proPalette(0.12 + fi * 0.06), vec3(0.68, 0.74, 0.82), 0.34);
      vec3 chromeCol = mix(vec3(0.10, 0.13, 0.18), cSteel, chromeSheen * bevel);
      vec3 laserCol = proPalette(0.08 + fi * 0.06) * (1.08 + uBeatPulse * 0.25);

      float depthFade = smoothstep(0.02, 0.26, z) * (1.0 - smoothstep(0.82, 1.0, z));
      vec3 ringCol = chromeCol * (0.45 + 0.55 * depthFade);
      color = mix(color, ringCol, bodyBand * depthFade);
      color += laserCol * rimLaser * depthFade;
    }
  }

  color += proPalette(0.25) * exp(-r * 6.0) * 0.42;
  color = proGrade(color);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 51. PRO-52: CRYSTAL SHARDS 3D (Estilo BlendZ)
 * Explosion radial de cristales facetados 3D con brillos metalicos y colores complementarios.
 */
const SHADER_PRO_CRYSTAL_SHARDS = `${COMMON_GLSL_HEADER}
void evalCrystalVoronoi(vec2 uv, float t, float wrapX, out float outEdge, out float outCellId, out vec2 outGrad) {
  vec2 iSt = floor(uv);
  vec2 fSt = fract(uv);
  float minD1 = 8.0;
  float minD2 = 8.0;
  vec2 bestOffset = vec2(0.0);
  vec2 bestSeed = vec2(0.0);

  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 nb = vec2(float(x), float(y));
      vec2 cellCoord = iSt + nb;
      if (wrapX > 0.5) {
        cellCoord.x = mod(cellCoord.x, wrapX);
      }
      vec2 baseHash = hash22(cellCoord);
      vec2 pt = 0.5 + 0.36 * sin(t * 0.42 + TAU * baseHash);
      vec2 diff = nb + pt - fSt;
      float d = dot(diff, diff);
      if (d < minD1) {
        minD2 = minD1;
        minD1 = d;
        bestOffset = diff;
        bestSeed = baseHash;
      } else if (d < minD2) {
        minD2 = d;
      }
    }
  }
  outEdge = sqrt(minD2) - sqrt(minD1);
  outCellId = hash21(bestSeed * 19.3 + 3.7);
  outGrad = normalize(bestOffset + vec2(0.0001));
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.11;

  float r = length(p);
  float ang = atan(p.y, p.x);

  // Coordenadas comprimidas radialmente con flujo lento e hipnótico
  float scaleN = mix(2.2, 4.4, uScale);
  vec2 radialShardUv = vec2(ang * 2.54647909, log(max(r, 0.045)) * scaleN - t * 0.18);

  float edge1, id1, edge2, id2;
  vec2 grad1, grad2;
  evalCrystalVoronoi(radialShardUv, t * 0.75, 16.0, edge1, id1, grad1);
  evalCrystalVoronoi(p * (scaleN * 0.72) + vec2(t * 0.06, -t * 0.04), t * 0.40, 0.0, edge2, id2, grad2);

  // Normal 3D facetada por cada astilla de cristal
  vec3 normal = normalize(vec3(grad1.x * 0.85 + grad2.x * 0.35, grad1.y * 0.85 + grad2.y * 0.35, 0.55));
  vec3 l1 = normalize(vec3(0.65, 0.55, 0.60));
  vec3 l2 = normalize(vec3(-0.75, -0.35, 0.50));
  float spec1 = pow(max(dot(normal, normalize(l1 + vec3(0.0, 0.0, 1.0))), 0.0), 16.0);
  float spec2 = pow(max(dot(normal, normalize(l2 + vec3(0.0, 0.0, 1.0))), 0.0), 12.0);
  float diff = clamp(dot(normal, l1), 0.15, 1.0);

  vec3 colA = proPalette(id1 * 0.85 + (ang / TAU) * 0.25);
  vec3 colB = proPalette(id2 * 0.85 + 0.52);
  vec3 crystal = mix(colA, colB, 0.32 + 0.25 * uComplexity);

  float ridge = 1.0 - smoothstep(0.008, 0.08, min(edge1, edge2 * 1.2));
  vec3 color = crystal * (0.45 + 0.75 * diff);
  color += mix(colB, vec3(0.95), 0.55) * spec1 * 0.65;
  color += colA * spec2 * 0.40;
  color += mix(crystal, vec3(0.95), 0.62) * ridge * 0.60;

  color *= mix(0.68, 1.08, smoothstep(0.05, 0.95, r));
  color = proGrade(color);

  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 52. PRO-53: PARTICLE VORTEX / EMBERS (Estilo AstroPulse & ParticleParty)
 * Vortice 3D multicapa de particulas luminosas orbitando un nucleo vivo.
 */
const SHADER_PRO_PARTICLE_VORTEX = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.71;
  float r = length(p);
  float a = atan(p.y, p.x);

  // Nebulosa envolvente sutil para evitar negro plano
  float swirlFog = proFbm(p * 2.1 + vec2(cos(t * 0.25), sin(t * 0.20)) * 1.4);
  vec3 color = proPalette(0.12 + swirlFog * 0.35) * (0.14 + 0.20 * swirlFog) * exp(-r * 0.85);
  color += mix(proPalette(0.65), vec3(1.0, 0.95, 0.85), 0.5) * exp(-r * 3.8) * (0.55 + uBeatPulse * 0.25);

  float density = mix(10.0, 20.0, uScale);
  for (int layer = 0; layer < 5; layer++) {
    float fl = float(layer);
    float spiralSpin = t * (0.28 + fl * 0.07) * (mod(fl, 2.0) < 0.5 ? 1.0 : -0.85);
    float swirlAngle = a + (1.35 + uComplexity * 0.8) / (r + 0.32) - spiralSpin;
    float radialFlow = r * (density + fl * 3.2) - t * (1.2 + fl * 0.35);

    vec2 polarGrid = vec2(swirlAngle * (6.0 + fl * 2.0) / TAU * 6.0, radialFlow);
    vec2 cell = floor(polarGrid);
    vec2 f = fract(polarGrid) - 0.5;

    vec2 rnd = hash22(cell + vec2(fl * 17.3, fl * 9.1));
    if (rnd.x > 0.24) {
      vec2 jitter = (rnd - 0.5) * 0.62;
      float d = length(f - jitter);
      float pSize = mix(0.06, 0.22, rnd.y) * (0.75 + uThickness * 0.65);

      float coreDot = smoothstep(pSize, pSize * 0.12, d);
      float bokehHalo = exp(-d / max(pSize * 0.85, 0.02)) * 0.55;
      float energy = (coreDot + bokehHalo) * smoothstep(0.05, 0.30, r);

      vec3 pCol = mix(vec3(1.0, 0.96, 0.90), proPalette(rnd.y * 0.95 + fl * 0.18), smoothstep(0.05, 0.70, r));
      color += pCol * energy * (0.65 + 0.35 * (fl / 4.0));
    }
  }

  color = proGrade(color);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 53. PRO-54: NEON LED MATRIX (Estilo SQR2 & Intric8)
 * Rejilla arquitectonica subdivide 2D/LED de bordes nitidos, paneles sombreados y pulsos.
 */
const SHADER_PRO_NEON_LED_MATRIX = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.69;
  float gridSize = floor(mix(2.5, 5.5, uScale));

  vec2 uv = p * gridSize * 0.5;
  vec2 id1 = floor(uv);
  vec2 f1 = fract(uv) - 0.5;
  float r1 = hash21(id1);

  // Subdivision inteligente en 2x2 para bloques activos (estilo SQR2)
  float doSub = step(0.42 - uComplexity * 0.25, fract(r1 * 5.7));
  vec2 f = f1;
  vec2 cellId = id1;
  if (doSub > 0.5) {
    vec2 sub = step(vec2(0.0), f1);
    cellId = id1 * 2.0 + sub;
    f = fract(uv * 2.0) - 0.5;
  }

  float cellRnd = hash21(cellId + vec2(2.3, 8.9));
  float wave = 0.5 + 0.5 * sin(t * 1.45 + cellRnd * TAU + (cellId.x - cellId.y) * 0.45);
  float pulseStep = smoothstep(0.20, 0.85, wave);

  // Marco nitido + panel interior con degradado diagonal
  float dPanel = sdBox2D(f, vec2(0.41));
  float panelFill = flatFill(dPanel);
  float borderGlow = flatStroke(dPanel + 0.025, mix(0.014, 0.042, uThickness));
  float innerStrip = flatFill(sdBox2D(f, vec2(0.22 * (0.4 + 0.6 * wave))));

  // Barra cristalina diagonal estilo Intric8 en paneles alternos
  float diagBand = flatStroke(f.x + f.y, 0.085) * step(0.55, cellRnd);

  vec3 colMain = proPalette(cellRnd * 0.90);
  vec3 colAccent = proPalette(cellRnd * 0.90 + 0.42);

  vec3 color = vec3(0.025, 0.03, 0.045);
  color += colMain * panelFill * (0.24 + 0.55 * pulseStep);
  color += mix(colAccent, vec3(1.0), 0.35) * borderGlow * (0.65 + 0.55 * pulseStep);
  color += colAccent * innerStrip * (0.35 + uBeatPulse * 0.25);
  color += mix(colAccent, vec3(1.0), 0.45) * diagBand * panelFill * 0.50;

  color = proGrade(color);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 54. PRO-55: PSYCHEDELIC POP SWIRL (Estilo remolino de manchas de color nitido)
 * Remolino organico a pantalla completa en bandas solidas con contornos vectoriales limpios.
 */
const SHADER_PRO_POP_SWIRL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.61;

  float r = length(p);
  float a = atan(p.y, p.x);

  // Deformacion liquida suave + giro en remolino continuo
  float twist = 1.65 / (r + 0.45) - t * 0.55;
  vec2 q = p * rot2D(twist);
  q += 0.28 * sin(q.yx * (1.8 + uScale * 1.4) + vec2(t * 0.85, -t * 0.65));
  q += 0.14 * cos(q.yx * 3.1 - t * 0.55);

  float field = atan(q.y, q.x) / TAU + length(q) * (0.42 + uScale * 0.45) + 0.22 * sin(q.x * 2.2 + q.y * 1.7 + t * 0.5);
  float bands = floor(4.0 + uComplexity * 4.0);
  float bandScaled = field * bands;
  float bandIdx = floor(bandScaled);
  float seamDist = abs(fract(bandScaled) - 0.5);

  // Contorno vectorial nitido sin difuminado (fwidth anti-aliased)
  float outlineW = mix(0.035, 0.095, uThickness);
  float aa = max(fwidth(bandScaled), 0.004);
  float outlineMask = smoothstep(outlineW + aa, max(outlineW - aa, 0.0), seamDist);

  vec3 bandCol = proPalette(bandIdx / bands + 0.12);
  vec3 contourCol = (mod(abs(bandIdx), 2.0) < 0.5) ? vec3(0.04, 0.04, 0.06) : mix(bandCol, vec3(1.0), 0.75);

  vec3 color = mix(bandCol, contourCol, outlineMask);
  color = proGrade(color);

  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 55. PRO-56: CYBER CORRIDOR 3D (Estilo NightForce & Brutalism)
 * Pasillo arquitectonico 3D con relieves metalicos, haces laser y nucleo luminoso al fondo.
 */
const SHADER_PRO_CYBER_CORRIDOR = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.99;

  vec3 ro = vec3(sin(t * 0.35) * 0.10, cos(t * 0.28) * 0.07, t * 2.4);
  vec3 rd = normalize(vec3(p, 1.18));

  float dist = 0.0;
  float minD = 999.0;
  bool hit = false;
  vec3 hp = ro;
  float ribVal = 0.0;

  for (int i = 0; i < 28; i++) {
    hp = ro + rd * dist;
    vec2 q = abs(hp.xy);
    // Tunel octogonal/rectangular brutalista con costillas periodicas en Z
    float zPeriod = fract(hp.z * (0.45 + uScale * 0.35)) - 0.5;
    float rib = 0.14 * smoothstep(0.28, 0.08, abs(zPeriod));
    float chamfer = (q.x + q.y) * 0.7071;
    float box = max(q.x, q.y);
    float wall = mix(box, max(box, chamfer * 0.92), 0.65) - (1.05 - rib);
    float d = -wall;
    minD = min(minD, abs(d));
    if (d < 0.015) {
      hit = true;
      ribVal = rib;
      break;
    }
    dist += max(d * 0.75, 0.04);
    if (dist > 16.0) break;
  }

  vec3 cPrimary = proPalette(0.15);
  vec3 cSecondary = proPalette(0.68);
  vec3 color = vec3(0.02, 0.025, 0.04);

  if (hit) {
    float fog = exp(-dist * 0.16);
    float angleWall = atan(hp.y, hp.x);
    float metalShade = 0.25 + 0.55 * (0.5 + 0.5 * cos(angleWall * 4.0 + hp.z * 0.4));
    float ribHighlight = smoothstep(0.01, 0.13, ribVal);

    // Franjas laser corriendo por paredes y suelo del pasillo
    float streakPhase = fract(hp.z * 0.22 - t * 0.9);
    float laserLine = smoothstep(0.07, 0.01, abs(fract(angleWall * 2.546479) - 0.5));
    float streakPulse = smoothstep(0.32, 0.02, abs(streakPhase - 0.5));

    vec3 wallCol = mix(vec3(0.07, 0.08, 0.11), cSecondary * 0.38, metalShade) * (0.55 + 0.45 * ribHighlight);
    vec3 neonStreak = mix(cPrimary, cSecondary, step(0.0, hp.y)) * laserLine * (0.45 + 0.95 * streakPulse);
    color = (wallCol + neonStreak) * fog;
  }

  // Orbe luminoso al fondo del corredor + haz central
  float coreR = length(p - vec2(-sin(t * 0.35) * 0.08, -cos(t * 0.28) * 0.06));
  color += mix(cPrimary, vec3(1.0), 0.55) * exp(-coreR * 4.8) * (0.85 + uBeatPulse * 0.35);
  color += cSecondary * exp(-coreR * 2.1) * 0.28;

  color = proGrade(color);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK H (56..63) [HOLO]: AFTERLIFE & ERIC PRYDZ 3D HOLOGRAMS
// ============================================================================

/**
 * 56. HOLO-57: PRYDZ HOLOGRAMA ADN & PARTÍCULAS 3D
 * Doble hélice 3D + nube orbital de partículas holográficas con brillo láser en profundidad real.
 */
const SHADER_HOLO_PRYDZ_DNA = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.60 + uEntropy * 0.02;

  vec3 cCyan = proPalette(0.15);
  vec3 cWhite = mix(proPalette(0.55), vec3(0.92, 0.98, 1.0), 0.55);
  vec3 cDeep = proPalette(0.82);

  // Fondo abisal holográfico con luz cenital suave
  float radial = exp(-length(p) * 1.45);
  vec3 color = cDeep * (0.08 + 0.16 * radial);

  // Tilt orbital suave de cámara
  float tilt = 0.25 * sin(t * 0.35);
  vec2 rp = p * rot2D(tilt);
  float zoom = mix(0.82, 1.38, uScale);
  rp *= zoom;

  int steps = 22;
  float strandW = mix(0.010, 0.032, uThickness);
  float radius = 0.42 + 0.12 * uComplexity;

  for (int i = 0; i < 22; i++) {
    float fi = float(i) / float(steps);
    float yPos = (fi - 0.5) * 2.15;
    float angle = fi * 6.8 - t * 1.35 + uChaos * 2.0 * sin(fi * 3.1 + t * 0.4);

    float xA = cos(angle) * radius;
    float zA = sin(angle) * radius;
    float xB = -xA;
    float zB = -zA;

    float perspA = 1.6 / (2.2 - zA * 0.65);
    float perspB = 1.6 / (2.2 - zB * 0.65);

    vec2 pA = vec2(xA * perspA, yPos * perspA * 0.85);
    vec2 pB = vec2(xB * perspB, yPos * perspB * 0.85);

    // Enlace horizontal entre las dos hebras
    float dRung = sdSegment(rp, pA, pB);
    float rungMask = exp(-dRung / (strandW * 0.8)) * 0.28;
    color += mix(cDeep, cCyan, 0.6) * rungMask;

    // Nodos brillantes 3D con efecto bokeh según Z
    float dNodeA = length(rp - pA);
    float dNodeB = length(rp - pB);
    float blurA = strandW * (0.8 + 0.8 * (0.5 - zA * 0.5));
    float blurB = strandW * (0.8 + 0.8 * (0.5 - zB * 0.5));
    float depthGainA = clamp(0.45 + 0.75 * perspA, 0.3, 1.4);
    float depthGainB = clamp(0.45 + 0.75 * perspB, 0.3, 1.4);

    float glowA = (blurA * blurA) / (dNodeA * dNodeA + blurA * blurA * 0.35);
    float glowB = (blurB * blurB) / (dNodeB * dNodeB + blurB * blurB * 0.35);

    color += mix(cCyan, cWhite, clamp(zA * 0.5 + 0.5, 0.0, 1.0)) * glowA * depthGainA * 0.22;
    color += mix(cDeep, cWhite, clamp(zB * 0.5 + 0.5, 0.0, 1.0)) * glowB * depthGainB * 0.20;
  }

  // Halo orbital de partículas holográficas alrededor
  for (int j = 0; j < 14; j++) {
    float fj = float(j);
    float orbA = fj * 0.87 + t * (0.45 + mod(fj, 3.0) * 0.18);
    float orbR = 0.55 + 0.45 * fract(fj * 0.318);
    vec2 starPos = vec2(cos(orbA) * orbR, sin(orbA * 0.7) * 0.55);
    float dS = length(rp - starPos);
    float pGlow = exp(-dS * 28.0) * (0.55 + 0.45 * sin(t * 2.1 + fj));
    color += cWhite * pGlow * 0.55;
  }

  color = proGrade(color);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 57. HOLO-58: AFTERLIFE PORTAL & GOD RAYS
 * Portal monolítico suspendido sobre abismo oscuro con rayos volumétricos y reflejo en el suelo.
 */
const SHADER_HOLO_AFTERLIFE_PORTAL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.54 + uEntropy * 0.015;

  vec3 cVoid = proPalette(0.06);
  vec3 cSilver = mix(proPalette(0.48), vec3(0.95, 0.96, 1.0), 0.50);
  vec3 cAmber = proPalette(0.84);

  // Niebla atmosférica profunda de estadio
  float fog = proFbm(p * 1.4 + vec2(0.0, -t * 0.08));
  vec3 color = cVoid * (0.08 + 0.14 * fog);

  float floorY = -0.52;
  float isFloor = step(p.y, floorY);
  vec2 evalP = p;
  float mirrorFade = 1.0;
  if (isFloor > 0.5) {
    float depthF = floorY - p.y;
    evalP.y = floorY + depthF * 1.05;
    evalP.x += sin(evalP.y * 18.0 + t * 1.6) * 0.012 * depthF;
    mirrorFade = exp(-depthF * 2.6) * 0.55;
  }

  // Marco monolítico principal en perspectiva flotante
  float portalW = 0.42 + uScale * 0.16;
  float portalH = 0.68;
  float breathe = 1.0 + 0.04 * sin(t * 1.1) + 0.03 * uBeatPulse;
  vec2 portalCenter = vec2(sin(t * 0.25) * 0.05 * uChaos, 0.06);
  vec2 q = evalP - portalCenter;

  float dOuter = sdBox2D(q, vec2(portalW, portalH) * breathe);
  float dInner = sdBox2D(q, vec2(portalW * 0.78, portalH * 0.84) * breathe);
  float rimW = mix(0.010, 0.042, uThickness);
  float portalRim = flatStroke(dOuter, rimW) + flatStroke(dInner, rimW * 0.65) * 0.75;

  // Anillos de portales interiores alejándose en Z
  float tunnelGlow = 0.0;
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float z = fract(fi / 6.0 - t * 0.18);
    float s = mix(0.08, 0.78, z * z);
    float dSub = sdBox2D(q, vec2(portalW, portalH) * s);
    float subLine = exp(-abs(dSub) * 42.0) * smoothstep(0.0, 0.2, z) * smoothstep(1.0, 0.75, z);
    tunnelGlow += subLine * 0.45;
  }

  // God rays volumétricos emanando del portal hacia afuera
  float ang = atan(q.y, q.x);
  float rays = 0.5 + 0.5 * sin(ang * (12.0 + floor(uComplexity * 10.0)) + t * 0.45);
  rays *= 0.5 + 0.5 * cos(ang * 7.0 - t * 0.30);
  float distPortal = max(dOuter, 0.0);
  float godRayEnergy = exp(-distPortal * 3.8) * (0.28 + 0.72 * rays) * (0.45 + 0.25 * fog);
  float insideGlow = flatFill(dOuter) * exp(-length(q) * 1.65) * 0.55;

  // Figura abstracta monolito/silueta en el umbral
  float figH = 0.26;
  float figCore = exp(-sdBox2D(q - vec2(0.0, -0.32), vec2(0.045, figH)) * 28.0);
  float figHead = exp(-length(q - vec2(0.0, -0.02)) * 24.0);
  float silhouette = clamp(figCore + figHead, 0.0, 1.0);

  vec3 portalCol = cSilver * (portalRim + tunnelGlow * 0.8) + cAmber * (godRayEnergy + insideGlow) * (0.75 + uBeatPulse * 0.35);
  portalCol *= (1.0 - silhouette * 0.78);
  portalCol += cAmber * exp(-abs(sdBox2D(q - vec2(0.0, -0.18), vec2(0.06, 0.30))) * 45.0) * 0.35;

  color += portalCol * mirrorFade;

  // Línea brillante de horizonte en el suelo reflectante
  float horizonLine = exp(-abs(p.y - floorY) * 85.0);
  color += cSilver * horizonLine * 0.50;

  color = proGrade(color);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 58. HOLO-59: CATEDRAL DE COLUMNAS MONUMENTALES 3D
 * Columnas infinitas en perspectiva con luz cenital, tiras LED verticales y reflejo en el suelo.
 */
const SHADER_HOLO_CATHEDRAL_COLUMNS = `${COMMON_GLSL_HEADER}
float mapCathedral(vec3 pos, float colR, float cellZ) {
  vec3 q = pos;
  q.z = mod(pos.z, cellZ) - cellZ * 0.5;
  q.x = abs(pos.x) - (1.05 + 0.25 * sin(floor(pos.z / cellZ) * 0.5));
  float flutes = sin(atan(q.z, q.x) * 12.0) * 0.015 * uComplexity;
  float dCol = length(q.xz) - (colR + flutes);
  float dArch = max(abs(pos.x) - 1.65, abs(pos.y - 1.45) - 0.14);
  return min(dCol, dArch);
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.71;

  vec3 ro = vec3(sin(t * 0.28) * 0.14, 0.08 + 0.08 * sin(t * 0.4), t * 2.2);
  vec3 rd = normalize(vec3(p.x, p.y - 0.05, 1.45 - uScale * 0.25));

  float colR = mix(0.20, 0.38, uThickness);
  float cellZ = 2.4;

  float dist = 0.0;
  float hitD = 100.0;
  vec3 hitPos = vec3(0.0);
  float shaftAccum = 0.0;

  for (int i = 0; i < 40; i++) {
    vec3 pos = ro + rd * dist;
    float d = mapCathedral(pos, colR, cellZ);
    // Haces de luz cenital pasando entre las columnas
    float zGap = abs(fract(pos.z / cellZ) - 0.5);
    float lightBeam = exp(-zGap * 14.0) * exp(-abs(pos.x) * 1.15) * smoothstep(-0.9, 1.2, pos.y);
    shaftAccum += lightBeam * 0.032;

    if (d < 0.004 || dist > 16.0) {
      hitD = d;
      hitPos = pos;
      break;
    }
    dist += max(d * 0.78, 0.04);
  }

  vec3 cStone = proPalette(0.10);
  vec3 cBeam = mix(proPalette(0.48), vec3(0.95, 0.97, 1.0), 0.45);
  vec3 cLed = proPalette(0.84);

  vec3 color = cBeam * shaftAccum * (0.75 + uBeatPulse * 0.30);

  if (hitD < 0.02) {
    float fog = exp(-dist * 0.14);
    float strip = exp(-abs(mod(hitPos.z, cellZ) - cellZ * 0.5) * 18.0);
    float shade = 0.35 + 0.65 * exp(-abs(hitPos.x) * 0.35);
    float vertGrad = 0.45 + 0.55 * smoothstep(-1.0, 1.2, hitPos.y);
    vec3 colSurf = cStone * shade * vertGrad + cLed * strip * (0.55 + 0.35 * sin(hitPos.y * 3.0 - t * 2.0));
    color = mix(color, colSurf * fog + cBeam * shaftAccum * 0.35, fog);
  }

  // Suelo reflectante simétrico en la parte inferior
  if (p.y < -0.22) {
    float floorRefl = exp(-(-0.22 - p.y) * 4.5) * 0.42;
    float centerGuide = exp(-abs(p.x) * 6.5) * floorRefl;
    color += mix(cBeam, cLed, 0.4) * centerGuide;
  }

  color = proGrade(color);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 59. HOLO-60: ANYMA CYBER BUSTO 3D (Escultura Gráfica Estilizada)
 * Escultura 3D cromada (cabeza, visor luminoso, cuello, hombros y aureola) flotando en luz cenital.
 */
const SHADER_HOLO_ANYMA_CYBER_HEAD = `${COMMON_GLSL_HEADER}
float sminH(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

vec2 mapCyberBust(vec3 p, float t) {
  float yaw = sin(t * 0.42) * 0.44 + uRotation * 0.35;
  float pitch = 0.06 * cos(t * 0.35);
  p.xz *= rot2D(yaw);
  p.yz *= rot2D(pitch);

  // Cráneo esculpido + arco ciliar + pómulos angulados + mandíbula y barbilla robótica
  vec3 qHead = p - vec3(0.0, 0.25, 0.0);
  float skull = length(qHead * vec3(1.16, 0.92, 1.02)) - 0.40;
  vec3 qCheek = vec3(abs(qHead.x) - 0.15, qHead.y + 0.07, qHead.z + 0.12);
  qCheek.xz *= rot2D(0.32);
  float cheeks = sdRoundBox3D(qCheek, vec3(0.11, 0.12, 0.14), 0.045);
  float jaw = sdRoundBox3D(qHead - vec3(0.0, -0.22, -0.06), vec3(0.165, 0.13, 0.20), 0.055);
  float chin = sdRoundBox3D(qHead - vec3(0.0, -0.32, -0.17), vec3(0.085, 0.065, 0.10), 0.032);
  float brow = sdRoundBox3D(qHead - vec3(0.0, 0.10, -0.28), vec3(0.22, 0.035, 0.08), 0.02);
  float nose = sdRoundBox3D(qHead - vec3(0.0, -0.04, -0.36), vec3(0.025, 0.09, 0.06), 0.015);
  float head = sminH(sminH(skull, cheeks, 0.06), sminH(jaw, chin, 0.05), 0.06);
  head = sminH(head, min(brow, nose), 0.035);

  // Cuello acanalado + hombreras blindadas simétricas + placa pectoral
  float neckRib = 0.009 * sin(p.y * 56.0);
  float neck = max(length(p.xz - vec2(0.0, 0.05)) - (0.138 + neckRib), abs(p.y + 0.22) - 0.25);
  vec3 qShL = vec3(abs(p.x) - 0.38, p.y + 0.50, p.z - 0.03);
  qShL.xy *= rot2D(-0.24);
  float pauldrons = sdRoundBox3D(qShL, vec3(0.28, 0.13, 0.22), 0.065);
  float collar = sdRoundBox3D(p - vec3(0.0, -0.54, -0.03), vec3(0.30, 0.15, 0.21), 0.055);
  float torso = sminH(collar, pauldrons, 0.05);
  float bust = sminH(head, sminH(neck, torso, 0.05), 0.06);

  // Visor cibernético envolvente de doble rendija luminosa
  vec3 qV = qHead - vec3(0.0, 0.015, 0.0);
  float vAng = atan(qV.x, -qV.z);
  float vRad = length(qV.xz) - 0.355;
  float vArc = max(abs(vRad) - 0.045, abs(vAng) - 0.62);
  float dSlitTop = length(vec2(vArc, qV.y - 0.036)) - 0.014;
  float dSlitBot = length(vec2(vArc, qV.y + 0.018)) - 0.011;
  float visor = min(dSlitTop, dSlitBot);

  // Doble aureola holográfica contrarrotatoria detrás de la cabeza
  vec3 qHalo1 = p - vec3(0.0, 0.30, 0.24);
  qHalo1.xy *= rot2D(t * 0.32);
  float h1Ang = atan(qHalo1.y, qHalo1.x);
  float h1Seg = smoothstep(-0.35, 0.15, sin(h1Ang * 6.0));
  float halo1 = length(vec2(length(qHalo1.xy) - (0.68 + 0.02 * h1Seg), qHalo1.z)) - mix(0.012, 0.026, uThickness);

  vec3 qHalo2 = p - vec3(0.0, 0.30, 0.20);
  qHalo2.xz *= rot2D(0.45);
  qHalo2.xy *= rot2D(-t * 0.46);
  float halo2 = length(vec2(length(qHalo2.xy) - 0.54, qHalo2.z)) - mix(0.008, 0.018, uThickness);
  float halos = min(halo1, halo2);

  float d = min(bust, min(visor, halos));
  float mat = 0.0;
  if (visor <= bust && visor <= halos) mat = 1.0;
  else if (halos < bust) mat = 2.0;
  return vec2(d, mat);
}

vec3 calcBustNormal(vec3 p, float t) {
  vec2 e = vec2(0.0035, 0.0);
  return normalize(vec3(
    mapCyberBust(p + e.xyy, t).x - mapCyberBust(p - e.xyy, t).x,
    mapCyberBust(p + e.yxy, t).x - mapCyberBust(p - e.yxy, t).x,
    mapCyberBust(p + e.yyx, t).x - mapCyberBust(p - e.yyx, t).x
  ));
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.52;

  float camZ = -2.25 + uScale * 0.45;
  vec3 ro = vec3(0.0, -0.02, camZ);
  vec3 rd = normalize(vec3(p, 1.55));

  vec3 cChrome = mix(proPalette(0.45), vec3(0.88, 0.93, 1.0), 0.48);
  vec3 cNeon = proPalette(0.84);
  vec3 cAccent = proPalette(0.22);
  vec3 cVoid = proPalette(0.08);

  // Escenario catedral completo en pantalla ancha: rayos cenitales + columnas laterales + suelo cibernético
  float shaft = exp(-abs(p.x) * 2.8) * (0.22 + 0.16 * uBeatPulse);
  float diagRays = (0.5 + 0.5 * cos(atan(p.y - 0.35, p.x) * 8.0 + t * 0.25)) * smoothstep(0.18, 0.95, length(p)) * 0.14;
  vec3 color = cVoid * 0.12 + cNeon * shaft + cAccent * diagRays;

  // Torres monolito laterales para llenar laterales en 16:9
  float ax = abs(p.x);
  float towerZone = smoothstep(0.74, 0.80, ax);
  float towerRibs = 0.5 + 0.5 * sin(p.y * 28.0 - t * 1.4);
  float towerEdge = exp(-abs(ax - 0.78) * 32.0);
  float outerEdge = exp(-abs(ax - 1.24) * 24.0);
  color += mix(cVoid * 0.25, cAccent * 0.28, towerRibs) * towerZone * 0.75;
  color += cNeon * (towerEdge * 0.55 + outerEdge * 0.40) * (0.75 + 0.35 * uBeatPulse);

  // Suelo cibernético en perspectiva bajo el busto
  if (p.y < -0.44) {
    float fy = max(-0.44 - p.y, 0.04);
    float gz = 0.6 / fy + t * 0.65;
    float gx = p.x / fy * 0.85;
    float floorGrid = max(exp(-abs(fract(gx) - 0.5) * 22.0), exp(-abs(fract(gz) - 0.5) * 22.0));
    float floorFade = smoothstep(0.04, 0.24, fy);
    color += mix(cAccent, cNeon, 0.45) * floorGrid * floorFade * 0.32;
  }

  float dist = 0.0;
  float minD = 100.0;
  vec2 res = vec2(100.0);
  for (int i = 0; i < 48; i++) {
    vec3 pos = ro + rd * dist;
    res = mapCyberBust(pos, t);
    minD = min(minD, res.x);
    if (res.x < 0.0028 || dist > 5.0) break;
    dist += max(res.x * 0.80, 0.012);
  }

  // Aura holográfica alrededor de la silueta del androide
  color += cNeon * exp(-minD * 20.0) * (0.34 + 0.16 * uBeatPulse);

  if (res.x < 0.014) {
    vec3 hitP = ro + rd * dist;
    vec3 n = calcBustNormal(hitP, t);
    float scanBands = 0.72 + 0.28 * sin(hitP.y * 44.0 - t * 2.6);

    if (res.y > 0.5 && res.y < 1.5) {
      float hudSweep = 0.72 + 0.28 * sin(hitP.x * 26.0 - t * 6.0);
      color = mix(cNeon, vec3(1.0), 0.50) * hudSweep * (0.90 + uBeatPulse * 0.35);
    } else if (res.y >= 1.5) {
      color = mix(cAccent, cNeon, 0.5 + 0.5 * sin(hitP.x * 4.0 + t)) * (0.85 + uBeatPulse * 0.30);
    } else {
      vec3 surf = studioShade3D(n, rd, cChrome, cNeon, 1.0) * mix(1.0, scanBands, 0.28 + 0.35 * uComplexity);
      color = surf;
    }
  }

  color = proGrade(color);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 60. HOLO-61: LÁSERES VOLUMÉTRICOS DE ESTADIO + NEBLINA 3D (Eric Prydz Style)
 */
const SHADER_HOLO_STADIUM_LASERS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.55;

  vec3 cPrimary = proPalette(0.18);
  vec3 cAccent = mix(proPalette(0.64), vec3(0.95, 0.98, 1.0), 0.38);
  vec3 cDeep = proPalette(0.88);

  // Reflejo en suelo húmedo de estadio por debajo de y = -0.34
  bool isFloor = (p.y < -0.34);
  vec2 sp = p;
  if (isFloor) {
    float ripple = sin(p.x * 16.0 + t * 2.2) * 0.012 + cos(p.y * 28.0 - t * 3.0) * 0.008;
    sp = vec2(p.x * (1.0 + (-0.34 - p.y) * 0.45) + ripple, -0.34 + (-0.34 - p.y) * 1.15);
  }

  // Niebla atmosférica realista de recinto + polvo flotante iluminado
  float smoke = proFbm(vec2(sp.x * 1.7 - t * 0.16, sp.y * 2.1 + t * 0.12));
  float haze = smoothstep(0.18, 0.88, smoke);
  vec3 color = cDeep * 0.10 * (0.45 + 0.65 * haze);

  // Escenario central: monolito rombo/portal holográfico flotante sobre la cabina
  vec2 monP = vec2(sp.x, sp.y + 0.04);
  float dPortal = sdDiamond(monP, 0.30 + 0.04 * uBeatPulse);
  float dInner = sdHexagon(monP * rot2D(t * 0.25), 0.16);
  float scanLines = 0.55 + 0.45 * sin(monP.y * 55.0 - t * 6.0);
  float monFill = smoothstep(0.01, -0.01, dPortal);
  vec3 portalCol = mix(cDeep * 0.45, cAccent * 0.55, haze) * monFill * scanLines;
  portalCol += renderNeonTube(dPortal, 0.010, cPrimary) * 0.90;
  portalCol += renderNeonTube(dInner, 0.007, cAccent) * 0.72;
  color = mix(color, color + portalCol, 0.92);

  // Láseres volumétricos desde truss superior + puente de truss oscuro
  int origins = 2 + int(uComplexity * 2.5);
  float raysPerFan = floor(5.0 + uScale * 6.0);
  float beamW = mix(0.0035, 0.018, uThickness);
  float beamEnergy = 0.0;

  for (int i = 0; i < 4; i++) {
    if (i >= origins) break;
    float fi = float(i);
    float xOrg = mix(-0.92, 0.92, (fi + 0.5) / float(origins));
    vec2 org = vec2(xOrg, 0.86 + 0.03 * sin(t + fi));
    vec2 rel = sp - org;
    float rDist = length(rel);
    float ang = atan(rel.x, -rel.y) + sin(t * (0.58 + fi * 0.16) + fi * 1.4) * (0.45 + uChaos * 0.35);

    float sector = ang * raysPerFan / PI;
    float rayId = floor(sector + 0.5);
    float rayDist = abs(fract(sector + 0.5) - 0.5) * rDist * (PI / raysPerFan);

    float inFan = smoothstep(0.82, 0.48, abs(ang)) * step(sp.y, org.y + 0.03);
    float core = exp(-rayDist / beamW);
    float volHaze = exp(-rayDist / (beamW * 6.5)) * (0.28 + 0.72 * haze);
    beamEnergy += (core * 0.65 + volHaze * 0.45) * inFan;

    vec3 beamCol = mix(cPrimary, cAccent, fract(fi * 0.37 + rayId * 0.13));
    color += beamCol * (core * 0.62 + volHaze * 0.46) * inFan * exp(-rDist * 0.32);
    // Cabezal LED emisor colgado del truss
    color += cAccent * exp(-rDist * 22.0) * 0.75;
  }

  // Cercha/Truss arquitectónico superior en perspectiva
  if (!isFloor) {
    float trussMask = smoothstep(0.82, 0.85, sp.y) * smoothstep(0.96, 0.93, sp.y);
    float trussBars = abs(fract((sp.x * 12.0 + sign(sin(sp.y * 38.0)) * 0.25)) - 0.5);
    float trussWeb = smoothstep(0.14, 0.06, trussBars);
    color = mix(color, vec3(0.03, 0.04, 0.06) + cPrimary * 0.16, trussMask * (0.55 + 0.45 * trussWeb));
  }

  // Motas de polvo flotante iluminadas dentro de los conos de luz
  vec2 dustUv = sp * 14.0 + vec2(t * 0.25, -t * 0.18);
  vec2 dCid = floor(dustUv);
  float dh = hash21(dCid);
  if (dh > 0.72) {
    float dPt = length(fract(dustUv) - 0.5 - (vec2(dh, fract(dh * 11.7)) - 0.5) * 0.5);
    color += cAccent * exp(-dPt * 24.0) * clamp(beamEnergy, 0.1, 1.0) * 0.45;
  }

  // Perspectiva del suelo de arena + atenuación natural de reflejo
  if (isFloor) {
    float floorZ = 1.0 / max(-0.33 - p.y, 0.04);
    float gridRib = exp(-abs(fract(p.x * floorZ * 0.35) - 0.5) * 28.0) + exp(-abs(fract(floorZ * 0.5 - t) - 0.5) * 24.0);
    color = color * exp(-(-0.34 - p.y) * 2.6) * 0.58 + cPrimary * gridRib * 0.14 * exp(-(-0.34 - p.y) * 2.0);
  }
  color += mix(cPrimary, cAccent, 0.4) * exp(-abs(p.y + 0.34) * 32.0) * (0.42 + 0.25 * uBeatPulse);

  color = proGrade(color);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 61. HOLO-62: AGUJERO NEGRO / SINGULARIDAD (Afterlife / Interstellar 3D)
 */
const SHADER_HOLO_BLACK_HOLE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.56;

  vec2 center = vec2(sin(t * 0.22) * 0.06 * uChaos, cos(t * 0.18) * 0.04 * uChaos);
  vec2 q = (p - center) * mix(0.85, 1.35, uScale);
  float r = length(q);
  float a = atan(q.y, q.x);

  float horizonR = 0.28;
  // Lente gravitacional que curva el disco alrededor del núcleo negro
  float warpR = r + 0.06 / max(r, 0.08);
  vec2 tiltDisk = vec2(q.x, q.y * 3.2 - 0.06 * q.x);
  float diskR = length(tiltDisk);
  float spiral = proFbm(vec2(diskR * 6.5 - t * 0.85, a * 2.0 + t * 0.65));

  vec3 cHot = mix(proPalette(0.82), vec3(1.0, 0.94, 0.82), 0.45);
  vec3 cOuter = proPalette(0.22);
  vec3 cDeep = proPalette(0.05);

  float diskBand = exp(-abs(diskR - 0.46) * (5.5 - uComplexity * 2.5)) * (0.45 + 0.85 * spiral);
  float lensingArc = exp(-abs(r - (horizonR + 0.045)) * (14.0 - uThickness * 6.0)) * (0.65 + 0.35 * sin(a * 2.0 - t));
  float photonRing = exp(-abs(r - horizonR) * 42.0) * (1.1 + uBeatPulse * 0.45);

  vec3 color = cDeep * (0.06 + 0.12 * exp(-r * 1.4));
  color += mix(cOuter, cHot, clamp(diskBand * 0.9, 0.0, 1.0)) * diskBand * 0.95;
  color += mix(cOuter, cHot, 0.55) * lensingArc * 0.80;
  color += cHot * photonRing;

  // Polvo estelar girando en órbita
  for (int i = 0; i < 12; i++) {
    float fi = float(i);
    float oa = fi * 1.05 + t * (0.35 + fract(fi * 0.37) * 0.35);
    float orad = 0.36 + 0.52 * fract(fi * 0.618);
    vec2 sp = vec2(cos(oa) * orad, sin(oa) * orad * 0.42);
    color += cHot * exp(-length(q - sp) * 26.0) * 0.45;
  }

  // Horizonte de sucesos negro puro en el centro
  float eventHorizon = smoothstep(horizonR + 0.012, horizonR - 0.015, r);
  color *= (1.0 - eventHorizon * 0.96);

  color = proGrade(color);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 62. HOLO-63: CÚPULA SPHERE LAS VEGAS 3D (Bóveda Envolvente)
 */
const SHADER_HOLO_SPHERE_DOME = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.62;

  // Coordenadas polares de cúpula geodésica interior 3D
  vec2 q = (p - vec2(0.0, -0.08 * uScale)) * rot2D(t * 0.08 * uRotation);
  float r = length(q);
  float a = atan(q.y, q.x);

  float persp = 1.15 / max(r, 0.06);
  float zFlow = persp - t * 0.85;

  float ribs = floor(12.0 + uComplexity * 16.0);
  float ribDist = abs(fract((a + 0.15 * sin(zFlow * 0.35)) * ribs / TAU) - 0.5) * r * (TAU / ribs);
  float ringDist = abs(fract(zFlow * (0.45 + uScale * 0.45)) - 0.5);

  float lineW = mix(0.006, 0.032, uThickness);
  float ribGlow = exp(-ribDist / (lineW * 1.4));
  float ringGlow = exp(-ringDist / (0.04 + lineW * 1.5)) * smoothstep(0.08, 0.35, r);

  float pulseWave = 0.5 + 0.5 * sin(zFlow * 1.6 - t * 1.2);
  vec3 cDome = proPalette(0.14 + pulseWave * 0.22);
  vec3 cEnergy = mix(proPalette(0.62), vec3(0.95, 0.98, 1.0), 0.35);

  vec3 color = cDome * (ribGlow * 0.55 + ringGlow * 0.75 * (0.45 + 0.55 * pulseWave));
  color += cEnergy * ribGlow * ringGlow * (0.95 + uBeatPulse * 0.40);

  // Ojo luminoso / cúpula cenital al centro
  color += mix(cDome, vec3(1.0), 0.65) * exp(-r * 6.5) * (0.85 + uBeatPulse * 0.35);
  color *= smoothstep(0.0, 0.18, r + 0.06);

  color = proGrade(color);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 63. HOLO-64: CIUDAD HOLOGRÁFICA PRYDZ 3D & GRAN LUNA
 * Vuelo cinematográfico sobre rascacielos monolíticos 3D y gran esfera luminosa en el horizonte.
 */
const SHADER_HOLO_CYBER_HORIZON = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.69;

  vec3 cSky = proPalette(0.08);
  vec3 cCyan = proPalette(0.45);
  vec3 cNeon = mix(proPalette(0.82), vec3(1.0, 0.96, 0.92), 0.35);

  float horizonY = -0.05;
  vec3 color = cSky * (0.10 + 0.22 * exp(-abs(p.y - horizonY) * 2.8));

  // Gran luna / sol holográfico segmentado detrás de la ciudad
  vec2 sunPos = vec2(0.0, 0.26);
  float dSun = length(p - sunPos) - (0.34 + 0.06 * uScale);
  float sunFill = flatFill(dSun);
  float sunBands = smoothstep(0.08, 0.18, fract(p.y * 16.0 - t * 0.25));
  float sunRim = exp(-abs(dSun) * 26.0);
  color += mix(cCyan, cNeon, clamp((p.y + 0.1) * 1.4, 0.0, 1.0)) * (sunFill * sunBands * 0.85 + sunRim * 0.90);

  // Suelo cuadriculado en perspectiva 3D
  if (p.y < horizonY) {
    float dy = horizonY - p.y + 0.025;
    float zG = 1.0 / dy;
    vec2 gUv = vec2(p.x * zG * 0.85, zG + t * 1.8);
    float gw = mix(0.025, 0.085, uThickness);
    float gx = smoothstep(gw, gw * 0.15, abs(fract(gUv.x * 1.4) - 0.5));
    float gz = smoothstep(gw, gw * 0.15, abs(fract(gUv.y * 0.8) - 0.5));
    float fogG = exp(-dy * 1.6) * smoothstep(0.025, 0.09, dy);
    color += cCyan * max(gx, gz) * fogG * 0.80;
  }

  // Skyline de torres monolíticas 3D emergiendo del horizonte
  float cols = 9.0 + floor(uComplexity * 8.0);
  float xId = floor(p.x * cols * 0.5);
  float localX = abs(fract(p.x * cols * 0.5) - 0.5);
  float hSeed = hash11(xId * 13.7);
  // Dejar un corredor central despejado para ver la luna y el horizonte
  float alleyMask = smoothstep(0.35, 1.25, abs(xId));
  float bHeight = (0.14 + hSeed * 0.52) * alleyMask * (0.85 + 0.15 * sin(t * 0.8 + xId));
  float inTower = step(horizonY - 0.06, p.y) * step(p.y, horizonY + bHeight) * step(localX, 0.36);

  if (inTower > 0.5) {
    float edgeGlow = smoothstep(0.28, 0.36, localX) + smoothstep(horizonY + bHeight - 0.02, horizonY + bHeight, p.y);
    float winDot = step(0.65, fract(p.y * 22.0)) * step(0.35, sin(xId * 5.0 + floor(p.y * 22.0) * 3.1));
    color = mix(cSky * 0.12, cNeon * 0.90, clamp(edgeGlow, 0.0, 1.0)) + cCyan * winDot * 0.38;
  }

  color = proGrade(color);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK I (64..71) [ART]: PEXELS VJ LOOPS (ORGÁNICO, ÓPTICO, NEBULOSAS Y HIGH-KEY)
// ============================================================================

/**
 * 64. ART-65: FILAMENTOS CÁUSTICOS / SEDA NEURAL (Pexels Bioluminescent Web)
 * Hilos luminosos finos tipo tela de seda orgánica y cáusticas con simetría bilateral suave.
 */
const SHADER_ART_CAUSTIC_FILAMENTS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.51 + uEntropy * 0.02;

  // Simetría orgánica bilateral Rorschach suave
  vec2 q = vec2(abs(p.x), p.y) * mix(1.05, 1.85, uScale);
  q += vec2(sin(p.y * 1.4 + t * 0.4), cos(p.x * 1.2 - t * 0.35)) * (0.14 + uChaos * 0.25);

  float n1 = proFbm(q * 1.6 + vec2(t * 0.16, -t * 0.12));
  float n2 = proFbm(q * 2.4 + vec2(n1 * 1.9 - t * 0.10, n1 * 1.3 + t * 0.14));
  float ridgeA = abs(sin((n1 * 3.2 + q.x * 0.8 + t * 0.18) * PI * (1.4 + uComplexity)));
  float ridgeB = abs(sin((n2 * 3.6 - q.y * 0.9 - t * 0.14) * PI * (1.2 + uComplexity)));

  float sharpW = mix(0.025, 0.095, uThickness);
  float filA = exp(-ridgeA / sharpW);
  float filB = exp(-ridgeB / (sharpW * 1.15));
  float crossGlow = pow(max(1.0 - min(ridgeA, ridgeB), 0.0001), 5.0);

  vec3 cBg = proPalette(0.06);
  vec3 cThreadA = proPalette(0.24 + n1 * 0.25);
  vec3 cThreadB = mix(proPalette(0.68 + n2 * 0.25), vec3(0.95, 0.99, 1.0), 0.30);

  vec3 color = cBg * (0.06 + 0.10 * n1);
  color += cThreadA * filA * (0.85 + 0.25 * uBeatPulse);
  color += cThreadB * filB * 0.82;
  color += mix(cThreadA, vec3(1.0), 0.55) * crossGlow * 0.45;

  color = proGrade(color);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 65. ART-66: NEBULOSA CÓSMICA & ESTRELLAS (Pexels Nebula Plasma)
 * Nubes interestelares profundas en capas multicolores con núcleo luminoso y polvo estelar.
 */
const SHADER_ART_COSMIC_NEBULA = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.45 + uEntropy * 0.015;
  vec2 q = p * mix(0.95, 1.75, uScale);

  // Flujo orbital suave del gas nebular
  float r = length(q);
  float swirlA = atan(q.y, q.x) + exp(-r * 1.4) * (0.85 + uChaos * 0.8);
  vec2 wq = vec2(cos(swirlA), sin(swirlA)) * r;

  float f1 = proFbm(wq * 1.5 + vec2(t * 0.10, -t * 0.08));
  float f2 = proFbm(wq * 2.6 + vec2(f1 * 1.8 - t * 0.12, f1 * 1.4 + t * 0.09));
  float cloud = smoothstep(0.22, 0.86, f1 * 0.55 + f2 * 0.60);
  float wisp = exp(-abs(f2 - 0.52) * (12.0 - uThickness * 5.0));

  vec3 cDeep = proPalette(0.05);
  vec3 cGas1 = proPalette(0.28 + f1 * 0.30);
  vec3 cGas2 = proPalette(0.70 + f2 * 0.28);
  vec3 cCore = mix(proPalette(0.88), vec3(1.0, 0.94, 0.82), 0.55);

  vec3 color = cDeep * 0.06 + mix(cGas1, cGas2, f2) * cloud * (0.78 + 0.30 * uComplexity);
  color += cCore * (wisp * 0.48 + exp(-r * 3.4) * (0.85 + uBeatPulse * 0.35));

  // Campo de 16 estrellas y cúmulos en profundidad
  for (int i = 0; i < 16; i++) {
    float fi = float(i);
    vec2 sp = vec2(
      sin(fi * 2.31 + t * (0.12 + mod(fi, 3.0) * 0.05)),
      cos(fi * 1.73 - t * (0.10 + mod(fi, 4.0) * 0.04))
    ) * (0.28 + 0.82 * fract(fi * 0.417));
    float dS = length(q - sp);
    float twinkle = 0.55 + 0.45 * sin(t * 2.4 + fi * 1.9);
    color += cCore * exp(-dS * (24.0 + 18.0 * fract(fi * 0.31))) * twinkle * 0.65;
  }

  color = proGrade(color);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 66. ART-67: BURBUJAS IRIDISCENTES / PELÍCULA DE JABÓN (Pexels Glass & Soap Bubbles)
 * Esferas translúcidas con brillos iridiscentes Fresnel y luces bokeh suaves de fondo.
 */
const SHADER_ART_IRIDESCENT_BUBBLES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.53 + uEntropy * 0.02;

  vec3 cBack = proPalette(0.08);
  vec3 cBokeh = proPalette(0.38);
  vec3 color = cBack * 0.08;

  // Fondo bokeh difuminado suave en profundidad
  for (int b = 0; b < 6; b++) {
    float fb = float(b);
    vec2 bp = vec2(sin(fb * 1.9 + t * 0.22) * 1.05, cos(fb * 2.4 - t * 0.18) * 0.62);
    float br = 0.24 + 0.12 * fract(fb * 0.37);
    float dB = length(p - bp);
    color += mix(cBokeh, proPalette(0.72), fract(fb * 0.43)) * smoothstep(br + 0.14, br - 0.10, dB) * 0.14;
  }

  // 9 burbujas 3D translúcidas flotantes
  float scaleZoom = mix(0.85, 1.30, uScale);
  vec2 qp = p * scaleZoom;
  for (int i = 0; i < 9; i++) {
    float fi = float(i);
    float phaseX = fi * 2.13 + t * (0.26 + fract(fi * 0.19) * 0.22);
    float phaseY = fi * 1.47 + t * (0.32 + fract(fi * 0.29) * 0.20);
    vec2 center = vec2(sin(phaseX) * 0.95, cos(phaseY) * 0.56);
    float rad = (0.16 + 0.18 * fract(fi * 0.382)) * (0.85 + 0.20 * uThickness) + 0.02 * uBeatPulse;

    vec2 rel = qp - center;
    float d = length(rel);
    if (d < rad * 1.25) {
      float normR = clamp(d / max(rad, 0.001), 0.0, 1.0);
      float inside = smoothstep(rad + 0.008, rad - 0.008, d);
      float fresnel = pow(max(normR, 0.0001), 2.8);
      float filmShift = sin(dot(rel, vec2(4.2, -3.6)) + t * 1.3 + fi) * 0.5 + 0.5;
      vec3 irid = proPalette(0.15 + filmShift * 0.72 + normR * 0.25);

      // Reflejo especular curvado en cuadrante superior izquierdo
      float spec = exp(-length(rel - vec2(-rad * 0.36, rad * 0.36)) * (14.0 / max(rad, 0.05)));
      float rimHalo = exp(-abs(d - rad) * 28.0) * 0.45;

      vec3 bubbleCol = irid * (0.14 + 0.86 * fresnel) * inside + vec3(1.0) * spec * inside * 0.85 + irid * rimHalo;
      color = mix(color, max(color, bubbleCol), 0.82);
    }
  }

  color = proGrade(color);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 67. ART-68: MANDALA VIDRIERA CALEIDOSCOPIO (Pexels Stained Glass Mandala)
 * Rueda simétrica estilo vidriera con facetas color joya y filigranas oscuras nítidas.
 */
const SHADER_ART_STAINED_MANDALA = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.45;

  float r = length(p);
  float a = atan(p.y, p.x) + t * 0.14;

  // Plegado polar caleidoscópico limpio (10 a 16 ejes)
  float folds = floor(5.0 + uComplexity * 4.0) * 2.0;
  float sec = TAU / max(folds, 1.0);
  float ma = mod(a, sec);
  ma = abs(ma - sec * 0.5);
  vec2 qp = vec2(cos(ma), sin(ma)) * r * mix(0.95, 1.85, uScale);

  // Facetas tipo vidriera desplazándose hacia afuera
  float zShift = t * 0.45;
  float cellA = sin(qp.x * 5.2 - zShift) * cos(qp.y * 5.2 + zShift * 0.8);
  float cellB = cos((qp.x + qp.y) * 4.0 - zShift * 1.2);
  float pattern = cellA * 0.6 + cellB * 0.4;

  float tile = abs(fract(r * 3.2 - zShift * 0.5) - 0.5);
  float leadDist = min(abs(pattern), tile);
  float leadW = mix(0.025, 0.095, 1.0 - uThickness * 0.7);
  float leadMask = smoothstep(leadW, leadW * 0.35, leadDist);

  float jewelId = floor((pattern + 1.0) * 3.5) / 7.0 + floor(r * 3.0) * 0.14;
  vec3 glassCol = proPalette(jewelId) * (0.70 + 0.45 * exp(-r * 0.8) + 0.18 * uBeatPulse);
  vec3 leadRim = mix(proPalette(0.85), vec3(1.0, 0.92, 0.75), 0.55);

  vec3 color = mix(glassCol, leadRim * 0.28, leadMask);
  color += leadRim * exp(-abs(r - (0.35 + 0.06 * sin(t))) * 26.0) * 0.45;
  color += leadRim * exp(-r * 5.5) * 0.65;

  color = proGrade(color);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 68. ART-69: REACTOR TRI-HAZ / PLASMA (Pexels Energy Core)
 * Anillos concéntricos con 3 haces de energía simétricos rotando y destello central.
 */
const SHADER_ART_REACTOR_CORE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.65;
  vec2 q = p * mix(0.90, 1.45, uScale);

  float r = length(q);
  float a = atan(q.y, q.x) - t * 0.75;

  vec3 cCore = proPalette(0.22);
  vec3 cBeam = mix(proPalette(0.70), vec3(0.96, 1.0, 0.92), 0.40);
  vec3 cBg = proPalette(0.05);

  // Simetría de 3 palas de energía
  float triSector = mod(a, TAU / 3.0) - (TAU / 6.0);
  float beamAng = abs(triSector) * max(r, 0.05);
  float beamW = mix(0.020, 0.075, uThickness);
  float beamGlow = exp(-beamAng / beamW) * smoothstep(0.12, 0.35, r);
  float beamCore = exp(-beamAng / (beamW * 0.32)) * smoothstep(0.12, 0.30, r);

  // Anillos reactores pulsando desde el núcleo
  float rings = 0.0;
  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    float ringR = 0.24 + fi * 0.16 + 0.025 * sin(t * 1.4 - fi);
    float rw = mix(0.008, 0.032, uThickness);
    rings += exp(-abs(r - ringR) / rw) * (0.55 + 0.45 * sin(t * 1.8 + fi * 1.3));
  }

  float vortexNoise = proFbm(vec2(r * 3.5 - t * 0.7, a * 2.0));
  vec3 color = cBg * (0.06 + 0.10 * vortexNoise);
  color += cCore * rings * (0.75 + 0.25 * vortexNoise);
  color += cBeam * (beamGlow * 0.72 + beamCore * 0.85) * (0.85 + 0.25 * uBeatPulse);
  color += mix(cCore, vec3(1.0), 0.6) * exp(-abs(r - 0.16) * 26.0);

  // Centro oscuro en contraste dentro del primer anillo
  color *= smoothstep(0.04, 0.15, r);

  color = proGrade(color);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 69. ART-70: CORREDOR BLANCO BRUTALISTA (Pexels High-Key White Architecture)
 * Pasillo arquitectónico 3D en blanco luminoso puro con vigas estructurales oscuras.
 */
const SHADER_ART_WHITE_BRUTALIST = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.67;

  // Coordenadas de corredor 3D ortogonal-perspectivo
  vec2 sway = vec2(sin(t * 0.35) * 0.06 * uChaos, cos(t * 0.28) * 0.04 * uChaos);
  vec2 q = p - sway;
  float maxAxis = max(abs(q.x), abs(q.y) * 1.25);
  float depth = 1.15 / max(maxAxis, 0.06);
  float zMove = depth - t * 1.35;

  // Base High-Key blanca/platino luminosa con leve degradado de profundidad
  float depthShade = exp(-maxAxis * 0.55);
  vec3 tintHint = proPalette(0.45);
  vec3 cWhite = mix(vec3(0.48, 0.52, 0.58), tintHint, 0.22);
  vec3 cShadow = mix(vec3(0.24, 0.27, 0.33), tintHint * 0.45, 0.28);
  vec3 cBeam = mix(vec3(0.03, 0.04, 0.06), proPalette(0.08) * 0.22, 0.35);

  vec3 color = mix(cWhite, cShadow, 1.0 - depthShade);

  // Marcos / vigas arquitectónicas avanzando en el eje Z
  float ribFreq = mix(0.65, 1.35, uScale);
  float zCell = abs(fract(zMove * ribFreq) - 0.5);
  float beamW = mix(0.04, 0.12, uThickness);
  float isRib = smoothstep(beamW + 0.015, beamW - 0.015, zCell);

  // Cerchas y cables diagonales de estructura industrial
  float diag = min(abs(abs(q.x) - abs(q.y) * 1.25), abs(q.x));
  float cable = smoothstep(0.012 + beamW * 0.12, 0.004, diag) * smoothstep(0.10, 0.30, maxAxis);

  // Reflejo luminoso en el suelo y apertura oscura abisal al fondo del túnel
  color = mix(color, cBeam, clamp(max(isRib * 0.88, cable * 0.72), 0.0, 1.0));
  float centerVoid = smoothstep(0.14, 0.05, maxAxis);
  color = mix(color, cBeam * 0.65, centerVoid);

  // Borde sutil brillante de la paleta activa
  color += tintHint * exp(-abs(maxAxis - 0.14) * 32.0) * (0.28 + 0.18 * uBeatPulse);

  color = proGrade(color);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 70. ART-71: REJILLA CRISTAL & LÁSER RUBÍ (Pexels Crisscross Crystal Lattice)
 * Cintas prismáticas diagonales cruzándose con nodos brillantes incandescentes.
 */
const SHADER_ART_REFRACTIVE_LATTICE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.58;

  vec2 rp = p * rot2D(0.785398 + uRotation * 0.8) * mix(1.4, 3.2, uScale);
  vec2 uvA = vec2(rp.x - t * 0.35, rp.y + t * 0.25);

  float fX = abs(fract(uvA.x) - 0.5);
  float fY = abs(fract(uvA.y) - 0.5);
  float wBand = mix(0.03, 0.12, uThickness);

  float ribbonX = exp(-fX / wBand);
  float ribbonY = exp(-fY / wBand);
  float coreX = smoothstep(wBand * 0.45, wBand * 0.10, fX);
  float coreY = smoothstep(wBand * 0.45, wBand * 0.10, fY);

  // Nodos romboidales en cada intersección
  float nodeDist = max(fX, fY);
  float nodeGlow = exp(-nodeDist / (wBand * 1.4));
  float pulseIdx = sin((floor(uvA.x) + floor(uvA.y)) * 1.7 - t * 1.6) * 0.5 + 0.5;

  vec3 cBg = proPalette(0.05);
  vec3 cBeamA = proPalette(0.22);
  vec3 cBeamB = proPalette(0.68);
  vec3 cNode = mix(proPalette(0.88), vec3(1.0, 0.94, 0.85), 0.55);

  vec3 color = cBg * 0.07;
  color += cBeamA * (ribbonX * 0.65 + coreX * 0.45);
  color += cBeamB * (ribbonY * 0.65 + coreY * 0.45);
  color += cNode * (ribbonX * ribbonY * 0.95 + nodeGlow * (0.35 + 0.45 * pulseIdx + 0.20 * uBeatPulse));

  color = proGrade(color);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 71. ART-72: OP-ART ESTRELLA & IRIS RETRO (Pexels Op-Art Star & Mechanical Iris)
 * Ilusión óptica de estrellas de 5 puntas en zoom infinito combinada con anillos de contraste.
 */
const SHADER_ART_OPART_STAR_ZOOM = `${COMMON_GLSL_HEADER}
float sdStar5(vec2 p, float r, float rf) {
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
  float t = uTime * 0.60;

  float starD = sdStar5(p * rot2D(t * 0.14 * uChaos), 0.55, 0.44);
  float rings = fract(starD * mix(4.5, 9.5, uScale) - t * 1.15);
  float bandW = clamp(0.32 + uThickness * 0.36, 0.22, 0.72);
  float starStripes = smoothstep(bandW - 0.03, bandW + 0.03, rings) * smoothstep(0.0, 0.04, rings);

  // Aros de iris retro-modernista superpuestos sutilmente en el borde exterior
  float r = length(p);
  float irisWave = abs(fract(r * 3.0 + t * 0.30) - 0.5);
  float irisRim = smoothstep(0.04, 0.01, irisWave) * smoothstep(0.45, 0.75, r);

  vec3 cDark = proPalette(0.08) * 0.14;
  vec3 cBright = mix(proPalette(0.48), vec3(0.95, 0.98, 1.0), 0.30);
  vec3 cAccent = proPalette(0.82);

  vec3 color = mix(cDark, cBright, starStripes);
  color = mix(color, cAccent, irisRim * (0.55 + 0.30 * uComplexity));
  color += cAccent * exp(-abs(starD) * 28.0) * (0.35 + 0.20 * uBeatPulse);

  color = proGrade(color);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK J (72..79) [TUN]: 3D LOOPING TUNNELS & INFINITY PORTALS
// ============================================================================

/**
 * 72. TUN-73: TÚNEL PSICODÉLICO NEÓN 3D (Curved Raymarched Helical Ribbon Wormhole)
 */
const SHADER_TUN_PSYCHEDELIC_NEON = `${COMMON_GLSL_HEADER}
vec2 tunPath72(float z, float bendAmt) {
  return vec2(sin(z * 0.24) * 0.85, cos(z * 0.19) * 0.65) * bendAmt;
}

float mapPsyTunnel72(vec3 pos, float t, float bendAmt, float ribFreq) {
  vec2 c = tunPath72(pos.z, bendAmt);
  vec2 q = pos.xy - c;
  float ang = atan(q.y, q.x);
  float r = length(q);
  float twist = pos.z * (0.45 + 0.35 * uComplexity) + t * 0.35;
  float wave = sin(ang * ribFreq + twist) * 0.10 + cos(pos.z * 1.4 - t * 1.2) * 0.06;
  float rad = 1.05 - 0.15 * uScale + wave;
  return rad - r;
}

vec3 calcPsyNormal72(vec3 pos, float t, float bendAmt, float ribFreq) {
  vec2 e = vec2(0.012, 0.0);
  return normalize(vec3(
    mapPsyTunnel72(pos + e.xyy, t, bendAmt, ribFreq) - mapPsyTunnel72(pos - e.xyy, t, bendAmt, ribFreq),
    mapPsyTunnel72(pos + e.yxy, t, bendAmt, ribFreq) - mapPsyTunnel72(pos - e.yxy, t, bendAmt, ribFreq),
    mapPsyTunnel72(pos + e.yyx, t, bendAmt, ribFreq) - mapPsyTunnel72(pos - e.yyx, t, bendAmt, ribFreq)
  ));
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 1.06;
  float bendAmt = 0.55 + uChaos * 0.65;
  float ribFreq = floor(4.0 + uComplexity * 6.0);

  float camZ = t * 2.8;
  vec2 roXY = tunPath72(camZ, bendAmt);
  vec2 lookXY = tunPath72(camZ + 2.4, bendAmt);
  vec3 ro = vec3(roXY, camZ);
  vec3 fw = normalize(vec3(lookXY - roXY, 2.4));
  vec3 rt = normalize(cross(vec3(0.0, 1.0, 0.0), fw));
  vec3 up = cross(fw, rt);
  vec3 rd = normalize(fw * (1.35 - uScale * 0.25) + rt * p.x + up * p.y);

  float dist = 0.0;
  float d = 1.0;
  vec3 hitPos = ro;
  for (int i = 0; i < 36; i++) {
    hitPos = ro + rd * dist;
    d = mapPsyTunnel72(hitPos, t, bendAmt, ribFreq);
    if (d < 0.008 || dist > 18.0) break;
    dist += clamp(d * 0.68, 0.03, 0.75);
  }

  vec3 cGlow = mix(proPalette(0.85), vec3(1.0), 0.28);
  vec3 color = cGlow * exp(-length(p) * 3.2) * (0.55 + uBeatPulse * 0.30);

  if (d < 0.05) {
    vec2 rel = hitPos.xy - tunPath72(hitPos.z, bendAmt);
    float ang = atan(rel.y, rel.x);
    vec3 n = calcPsyNormal72(hitPos, t, bendAmt, ribFreq);
    float fres = pow(max(1.0 - abs(dot(n, -rd)), 0.0001), 2.2);

    float helix = ang / TAU * ribFreq + hitPos.z * 0.28 + sin(hitPos.z * 0.45 - t * 0.8) * 0.4;
    float ringZ = fract(hitPos.z * (0.45 + 0.35 * uComplexity) - t * 0.35);
    float tubeLine = exp(-abs(fract(helix) - 0.5) * mix(16.0, 7.0, uThickness));
    float crossRing = exp(-abs(ringZ - 0.5) * mix(14.0, 6.0, uThickness));

    vec3 cBandA = proPalette(fract(helix * 0.35 + hitPos.z * 0.04));
    vec3 cBandB = proPalette(fract(helix * 0.35 + 0.48 + sin(hitPos.z * 0.15) * 0.2));
    vec3 surf = mix(cBandA * 0.35, cBandB * 1.15, clamp(tubeLine + crossRing * 0.75, 0.0, 1.0));
    surf += cGlow * fres * (0.65 + uBeatPulse * 0.25);

    float fog = exp(-dist * 0.085);
    color = mix(cGlow * 0.90, surf, fog);
  }

  color = proGrade(color);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 73. TUN-74: PORTAL INFINITO FUTURISTA 3D (Receding Beveled Infinity Mirror Portals & Rails)
 */
const SHADER_TUN_FUTURISTIC_INFINITY = `${COMMON_GLSL_HEADER}
float sdOctaBox73(vec2 p, float s, float bevel) {
  vec2 q = abs(p);
  float dBox = max(q.x, q.y) - s;
  float dDia = (q.x + q.y) * 0.70710678 - (s * (1.41421356 - bevel));
  return max(dBox, dDia);
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.93;

  float r = length(p);
  float ang = atan(p.y, p.x);

  vec3 cBg = proPalette(0.06) * 0.12;
  vec3 cNeonA = proPalette(0.22);
  vec3 cNeonB = proPalette(0.68);
  vec3 cCore = mix(proPalette(0.88), vec3(1.0), 0.40);

  vec3 color = cBg;

  // Longitudinal corner laser guide rails receding into infinity
  float sectorAng = mod(ang + PI * 0.125, PI * 0.25) - PI * 0.125;
  float railDist = abs(sectorAng) * max(r, 0.02);
  float rails = exp(-railDist * mix(55.0, 28.0, uThickness)) * smoothstep(0.05, 0.35, r);
  color += mix(cNeonA, cNeonB, 0.5) * rails * 0.55;

  // 20 depth-sorted futuristic octagonal infinity frames
  float thick = mix(0.012, 0.036, uThickness);
  float bevel = 0.26 + 0.18 * uComplexity;
  float depthBase = fract(t * 0.65);

  for (int i = 0; i < 20; i++) {
    float fi = float(i);
    float z = (fi + (1.0 - depthBase)) * 0.42;
    float persp = 1.65 / max(z, 0.16);
    float depthFade = exp(-z * 0.26);

    vec2 drift = vec2(sin(z * 0.45 + t * 0.5), cos(z * 0.38 - t * 0.4)) * (0.04 + 0.10 * uChaos) * z;
    vec2 qp = (p - drift) * rot2D(z * 0.08 * uRotation + sin(t * 0.3 + z * 0.2) * 0.12);
    float dFrame = sdOctaBox73(qp, 0.46 * persp * (1.05 - 0.15 * uScale), bevel);

    float coreEdge = exp(-abs(dFrame) / max(thick * persp * 0.35, 0.0035));
    float haloEdge = exp(-abs(dFrame) * mix(16.0, 7.0, uThickness));
    float innerWall = smoothstep(0.03, -0.02, abs(dFrame) - 0.03 * persp) * 0.10;

    vec3 frameCol = mix(cNeonA, cNeonB, fract(fi * 0.14 + t * 0.12));
    color += frameCol * (coreEdge * 0.72 + haloEdge * 0.28 + innerWall) * depthFade * (0.85 + 0.22 * uBeatPulse);
  }

  // Radiant infinity core flare
  float corePortal = sdOctaBox73(p, 0.11, bevel);
  color += cCore * exp(-max(corePortal, 0.0) * 14.0) * (0.75 + uBeatPulse * 0.35);

  color = proGrade(color);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 74. TUN-75: TÚNEL HEXAGONAL CYBER 3D (Glowing 3D Honeycomb Shaft)
 */
const SHADER_TUN_HEX_CYBER_HONEYCOMB = `${COMMON_GLSL_HEADER}
vec4 tunHexGrid74(vec2 uv) {
  vec2 s = vec2(1.0, 1.7320508);
  vec2 a = mod(uv, s) - s * 0.5;
  vec2 b = mod(uv - s * 0.5, s) - s * 0.5;
  vec2 gv = dot(a, a) < dot(b, b) ? a : b;
  vec2 id = uv - gv;
  vec2 av = abs(gv);
  float edgeDist = 0.5 - max(dot(av, normalize(s)), av.x);
  return vec4(edgeDist, gv.x, id.x, id.y);
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.90;

  vec2 bend = vec2(sin(t * 0.55), cos(t * 0.42)) * (0.08 + 0.14 * uChaos);
  vec2 q = p - bend * (1.0 - smoothstep(0.0, 0.9, length(p)));
  float r = length(q);
  float ang = atan(q.y, q.x) + t * 0.14 * (uRotation * 2.0 - 0.5);

  float depth = (0.75 + 0.35 * (1.0 - uScale)) / max(r, 0.055);
  float zFlow = depth * 1.35 + t * 2.4;

  // Map cylinder circumference seamlessly into honeycomb coordinates
  float hexRows = 6.0 + floor(uComplexity * 6.0);
  vec2 cylUv = vec2(ang / TAU * hexRows, zFlow * 0.85);
  vec4 hx = tunHexGrid74(cylUv);

  float cellEdge = hx.x;
  float cellRand = hash21(floor(hx.zw * 2.0 + 0.5));
  float rimW = mix(0.035, 0.11, uThickness);
  float rimMask = smoothstep(rimW + 0.025, rimW * 0.25, cellEdge);
  float rimGlow = exp(-max(cellEdge - rimW * 0.3, 0.0) * 18.0);

  // Energy pulse sweeping down the honeycomb cells
  float wavePulse = exp(-abs(fract(zFlow * 0.12 - t * 0.35) - 0.5) * 10.0);
  float cellActive = smoothstep(0.45, 0.95, sin(cellRand * TAU + t * 1.5) * 0.5 + 0.5);

  vec3 cMetal = proPalette(0.10) * 0.18;
  vec3 cRimA = proPalette(0.26 + cellRand * 0.25);
  vec3 cRimB = mix(proPalette(0.76), vec3(1.0), 0.25);

  vec3 wall = cMetal * (0.55 + 0.45 * cellEdge);
  wall += cRimA * (rimMask * 0.85 + rimGlow * 0.42);
  wall += cRimB * rimMask * (wavePulse * 0.75 + cellActive * 0.35 * (0.5 + uBeatPulse * 0.5));

  float fog = smoothstep(0.04, 0.48, r);
  vec3 coreGlow = cRimB * exp(-r * 6.5) * (0.85 + uBeatPulse * 0.30);
  vec3 color = wall * fog + coreGlow;

  color = proGrade(color);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 75. TUN-76: AGUJERO GUSANO CROMO LÍQUIDO (Undulating Glossy Iridescent Wormhole)
 */
const SHADER_TUN_LIQUID_CHROME_WORMHOLE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.79;

  float r = length(p);
  float ang = atan(p.y, p.x);

  float z = 1.05 / max(r, 0.055);
  vec2 offset = vec2(sin(z * 0.42 - t * 0.85), cos(z * 0.36 - t * 0.72)) * (0.12 + 0.16 * uChaos);
  vec2 qp = p - offset * smoothstep(0.85, 0.05, r);
  float qr = length(qp);
  float qa = atan(qp.y, qp.x);
  float qz = 1.05 / max(qr, 0.055) + t * 1.85;

  // Fluid liquid surface distortion along cylinder coordinates
  vec2 nCoord = vec2(cos(qa) * 1.6, sin(qa) * 1.6) + vec2(qz * 0.32, qz * 0.18 - t * 0.4);
  float n1 = proFbm(nCoord * (1.2 + uScale * 0.8));
  float n2 = proFbm(nCoord * 2.1 - vec2(t * 0.3, n1 * 1.4));

  // Finite-difference pseudo-normal for glossy chrome & iridescent reflections
  float eps = 0.06;
  float nx = proFbm((nCoord + vec2(eps, 0.0)) * 1.5) - n1;
  float ny = proFbm((nCoord + vec2(0.0, eps)) * 1.5) - n1;
  vec3 surfN = normalize(vec3(-cos(qa) + nx * 3.8, -sin(qa) + ny * 3.8, 0.65));
  vec3 viewDir = normalize(vec3(-qp, 1.0));
  vec3 refl = reflect(-viewDir, surfN);

  float spec = pow(max(dot(refl, normalize(vec3(0.4, 0.7, 0.6))), 0.0001), mix(18.0, 6.0, uThickness));
  float fres = pow(max(1.0 - abs(dot(surfN, viewDir)), 0.0001), 2.2);

  float colorCoord = fract(n1 * 0.65 + n2 * 0.45 + qz * 0.05 + qa / TAU);
  vec3 cLiquid = proPalette(colorCoord);
  vec3 cHighlight = mix(proPalette(fract(colorCoord + 0.35)), vec3(1.0), 0.55);

  vec3 surf = cLiquid * (0.35 + 0.85 * abs(sin(n2 * PI * (1.5 + uComplexity))));
  surf += cHighlight * (spec * 0.85 + fres * 0.45) * (0.85 + uBeatPulse * 0.25);

  float fog = smoothstep(0.03, 0.44, qr);
  vec3 core = cHighlight * exp(-qr * 6.0) * 0.85;
  vec3 color = surf * fog + core;

  color = proGrade(color);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 76. TUN-77: TÚNEL PRISMA TRIANGULAR LÁSER (Twisting 3D Equilateral Triangle Portals)
 */
const SHADER_TUN_PRISM_TRIANGLE_LASER = `${COMMON_GLSL_HEADER}
float sdTriPrism2D(vec2 p, float r) {
  const float k = 1.73205080757;
  p.x = abs(p.x) - r;
  p.y = p.y + r / k;
  if (p.x + k * p.y > 0.0) {
    p = vec2(p.x - k * p.y, -k * p.x - p.y) / 2.0;
  }
  p.x -= clamp(p.x, -2.0 * r, 0.0);
  return -length(p) * sign(p.y);
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.90;

  vec3 cBg = proPalette(0.05) * 0.10;
  vec3 cLaserA = proPalette(0.20);
  vec3 cLaserB = proPalette(0.75);
  vec3 cCore = mix(cLaserB, vec3(1.0), 0.45);

  vec3 color = cBg;
  float depthBase = fract(t * 0.62);
  float lineW = mix(0.010, 0.032, uThickness);
  float twistScale = 0.18 + uComplexity * 0.30 + uRotation * 0.25;

  for (int i = 0; i < 20; i++) {
    float fi = float(i);
    float z = (fi + (1.0 - depthBase)) * 0.40;
    float persp = 1.60 / max(z, 0.15);
    float depthFade = exp(-z * 0.25);

    vec2 center = vec2(sin(z * 0.5 - t * 0.4), cos(z * 0.4 - t * 0.35)) * (0.04 + 0.10 * uChaos) * z;
    float rotA = z * twistScale + sin(t * 0.4) * 0.5 + mod(fi, 2.0) * 0.04;
    vec2 qp = (p - center) * rot2D(rotA);

    float dTri = sdTriPrism2D(qp, 0.48 * persp * (1.05 - 0.15 * uScale));
    float crisp = exp(-abs(dTri) / max(lineW * persp * 0.35, 0.0032));
    float aura = exp(-abs(dTri) * mix(16.0, 7.0, uThickness));

    vec3 triCol = mix(cLaserA, cLaserB, fract(fi * 0.16 + t * 0.10));
    color += triCol * (crisp * 0.78 + aura * 0.26) * depthFade * (0.85 + 0.22 * uBeatPulse);
  }

  float centerTri = sdTriPrism2D(p * rot2D(t * 0.35), 0.10);
  color += cCore * exp(-max(centerTri, 0.0) * 14.0) * (0.70 + uBeatPulse * 0.30);

  color = proGrade(color);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 77. TUN-78: TÚNEL HIPERESPACIO & ANILLOS (Hyper-Warp Starlight Streaks + Energy Rings)
 */
const SHADER_TUN_HYPERWARP_STREAKS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 1.19;

  vec2 drift = vec2(sin(t * 0.45), cos(t * 0.38)) * (0.04 + 0.10 * uChaos);
  vec2 q = p - drift;
  float r = length(q);
  float ang = atan(q.y, q.x);

  float depth = 1.0 / max(r, 0.04);
  vec3 cDeep = proPalette(0.05) * 0.12;
  vec3 cWarpA = proPalette(0.28);
  vec3 cWarpB = proPalette(0.78);
  vec3 cWhite = mix(cWarpB, vec3(1.0), 0.55);

  vec3 color = cDeep;

  // 3 concentric warp starlight streak layers flying past camera
  float sectors = floor(28.0 + uComplexity * 36.0);
  for (int layer = 0; layer < 3; layer++) {
    float fl = float(layer);
    float sCount = sectors * (0.6 + fl * 0.35);
    float aCoord = (ang + fl * 0.37 + t * 0.06 * (fl - 1.0)) * sCount / TAU;
    float rayId = floor(aCoord);
    float aDist = abs(fract(aCoord) - 0.5);

    float hSeed = hash11(rayId * 1.37 + fl * 17.3);
    float zCoord = depth * (0.85 + fl * 0.45) + t * (2.6 + fl * 1.1) + hSeed * 9.0;
    float streakCell = fract(zCoord * 0.38);
    float streakMask = smoothstep(0.0, 0.18, streakCell) * (1.0 - smoothstep(0.28, 0.92, streakCell));

    float rayWidth = mix(0.22, 0.44, uThickness);
    float beam = exp(-aDist / max(rayWidth * 0.35, 0.04)) * streakMask;
    vec3 sCol = mix(cWarpA, cWarpB, fract(hSeed + fl * 0.31));
    color += sCol * beam * smoothstep(0.04, 0.32, r) * (0.55 + 0.35 * uBeatPulse);
  }

  // Pulsing circular warp shockwave rings rushing outward
  float ringPhase = fract(depth * (0.45 + 0.25 * uScale) + t * 0.75);
  float warpRing = exp(-abs(ringPhase - 0.5) * mix(22.0, 10.0, uThickness)) * smoothstep(0.06, 0.38, r);
  color += mix(cWarpB, cWhite, 0.4) * warpRing * 0.55;

  // Hyperspace singularity core
  color += cWhite * exp(-r * 6.8) * (0.95 + uBeatPulse * 0.35);

  color = proGrade(color);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 78. TUN-79: TÚNEL OP-ART ESPIRAL 3D (Hypnotic Curved Optical Checkered Vortex)
 */
const SHADER_TUN_OPART_TWIST_VORTEX = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.83;

  vec2 bend = vec2(sin(t * 0.62), cos(t * 0.48)) * (0.10 + 0.16 * uChaos);
  vec2 q = p - bend * smoothstep(0.95, 0.08, length(p));
  float r = length(q);
  float ang = atan(q.y, q.x);

  float depth = (0.90 + 0.35 * (1.0 - uScale)) / max(r, 0.05);
  float twist = depth * (0.45 + uComplexity * 0.55) * (uRotation > 0.5 ? -1.0 : 1.0);

  float angularCells = 8.0 + floor(uComplexity * 8.0);
  float uCoord = (ang + twist * 0.35 + t * 0.25) * angularCells / TAU;
  float vCoord = depth * 1.65 + t * 2.2;

  float su = sin(uCoord * PI);
  float sv = sin(vCoord * PI);
  float checker = smoothstep(-0.08, 0.08, su * sv);

  // Subtle ribbon border accent between tiles
  float borderMask = exp(-abs(su * sv) * mix(16.0, 6.0, uThickness));

  vec3 cA = proPalette(fract(depth * 0.08 - t * 0.08));
  vec3 cB = proPalette(fract(depth * 0.08 - t * 0.08 + 0.48)) * 0.16;
  vec3 cRim = mix(proPalette(0.86), vec3(1.0), 0.35);

  // Cylindrical depth shading for crisp 3D depth perception
  float shade = 0.65 + 0.35 * cos(ang * 2.0 - t * 0.5);
  vec3 surf = mix(cB, cA, checker) * shade + cRim * borderMask * 0.42;

  float fog = smoothstep(0.03, 0.38, r);
  vec3 core = cRim * exp(-r * 7.5) * (0.85 + uBeatPulse * 0.25);
  vec3 color = surf * fog + core;

  color = proGrade(color);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 79. TUN-80: VÓRTICE DE ANILLOS NEÓN 3D (Floating Stadium Neon Rings Flowing Into Infinity)
 */
const SHADER_TUN_NEON_RINGS_STADIUM = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.90;

  vec3 cVoid = proPalette(0.04) * 0.08;
  vec3 cRingA = proPalette(0.24);
  vec3 cRingB = proPalette(0.72);
  vec3 cCore = mix(proPalette(0.90), vec3(1.0), 0.45);

  vec3 color = cVoid;
  float depthBase = fract(t * 0.68);
  float ringThick = mix(0.008, 0.030, uThickness);

  for (int i = 0; i < 22; i++) {
    float fi = float(i);
    float z = (fi + (1.0 - depthBase)) * 0.38;
    float persp = 1.68 / max(z, 0.16);
    float depthFade = exp(-z * 0.23);

    vec2 center = vec2(sin(z * 0.52 - t * 0.65), cos(z * 0.44 - t * 0.52)) * (0.05 + 0.12 * uChaos) * z;
    float radius = 0.46 * persp * (1.05 - 0.14 * uScale) * (1.0 + 0.06 * sin(fi * 0.9 - t * 2.0) * uBeatPulse);
    float dRing = length(p - center) - radius;

    float core = exp(-abs(dRing) / max(ringThick * persp * 0.35, 0.003));
    float halo = exp(-abs(dRing) * mix(18.0, 7.5, uThickness));

    // Arc segments modulation on alternating rings
    float ang = atan(p.y - center.y, p.x - center.x);
    float seg = (mod(fi, 3.0) < 0.5)
      ? (0.45 + 0.55 * smoothstep(-0.2, 0.2, sin(ang * (3.0 + floor(uComplexity * 4.0)) + t * 0.8 + fi)))
      : 1.0;

    vec3 rCol = mix(cRingA, cRingB, fract(fi * 0.13 + t * 0.09));
    color += rCol * (core * 0.78 + halo * 0.26) * seg * depthFade * (0.85 + 0.24 * uBeatPulse);
  }

  // Luminous vanishing tunnel aura
  color += cCore * exp(-length(p) * 5.2) * (0.68 + uBeatPulse * 0.32);

  color = proGrade(color);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK K (80..87) [OPT]: HYPNOTIC OPTICAL TUNNELS (PEXELS 17320176 & SIMILAR)
// ============================================================================

/**
 * 80. OPT-81: TÚNEL ESTRELLA 5 PUNTAS HIPNÓTICO (Pexels 17320176 Exact Archetype)
 */
const SHADER_OPT_STAR_TUNNEL = `${COMMON_GLSL_HEADER}
float sdStar5Opt80(vec2 p, float r, float rf) {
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
  float t = uTime * 0.78;
  float r = length(p);

  vec3 cGlow = mix(proPalette(0.28), vec3(0.22, 0.55, 1.0), 0.35);
  vec3 cCore = mix(proPalette(0.82), vec3(0.96, 0.98, 1.0), 0.72);
  vec3 color = proPalette(0.06) * 0.06;

  float depthBase = fract(t * 0.60);
  float ribbonW = mix(0.009, 0.032, uThickness);
  float twistAmt = 0.14 + uComplexity * 0.24 + uRotation * 0.22;

  for (int i = 0; i < 20; i++) {
    float fi = float(i);
    float z = (fi + (1.0 - depthBase)) * 0.38;
    float persp = 1.65 / max(z, 0.15);
    float depthFade = exp(-z * 0.22) * (1.0 - smoothstep(5.2, 7.6, z));

    vec2 axisShift = vec2(sin(z * 0.35 - t * 0.35), cos(z * 0.3 - t * 0.3)) * (0.04 + 0.06 * uChaos) * z * 0.14;
    vec2 qp = (p - axisShift) * rot2D(z * twistAmt - t * 0.38);
    float dStar = sdStar5Opt80(qp, 0.46 * persp * (1.06 - 0.14 * uScale), 0.46);

    float crisp = exp(-abs(dStar) / max(ribbonW * persp * 0.32, 0.0032));
    float bloom = exp(-abs(dStar) * mix(16.0, 7.0, uThickness));

    color += (cCore * crisp * 0.90 + cGlow * bloom * 0.50) * depthFade * (0.86 + 0.22 * uBeatPulse);
  }

  // Centro de fuga luminoso en profundidad sin círculo negro pegado
  color += mix(cCore, cGlow, 0.5) * exp(-r * 6.0) * (0.42 + 0.22 * uBeatPulse);

  color = proGrade(color);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 81. OPT-82: REJILLA HIPERBÓLICA NEÓN 4-EJES (Pexels 36029107 Style)
 */
const SHADER_OPT_HYPERBOLIC_GRID = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.90;

  vec2 q = p - vec2(sin(t * 0.35), cos(t * 0.28)) * (0.04 + 0.08 * uChaos);
  float r = length(q);
  float rSafe = max(r, 0.05);
  float invR = 1.0 / rSafe;

  // Coordenadas hiperbólicas de corredor 4-ejes
  float gridDens = 3.5 + floor(uComplexity * 4.5);
  float gx = abs(fract((q.x * invR) * gridDens * 0.5) - 0.5);
  float gy = abs(fract((q.y * invR) * gridDens * 0.5) - 0.5);
  float gz = abs(fract(invR * (0.85 + 0.35 * uScale) - t * 0.85) - 0.5);

  float lineW = mix(0.025, 0.095, uThickness);
  float wireX = exp(-gx / max(lineW * 0.42, 0.008));
  float wireY = exp(-gy / max(lineW * 0.42, 0.008));
  float wireZ = exp(-gz / max(lineW * 0.48, 0.010));
  float gridVal = clamp(wireX + wireY + wireZ * 0.95, 0.0, 1.5);

  vec3 cGrid = proPalette(0.68);
  vec3 cHot = mix(proPalette(0.22), vec3(1.0), 0.55);

  float depthMask = smoothstep(0.06, 0.42, r);
  vec3 color = (cGrid * gridVal * 0.65 + cHot * pow(max(gridVal * 0.5, 0.0001), 2.0) * 0.55) * depthMask;

  // Portal cuadrado focal central + cruz luminosa
  float dBox = max(abs(q.x), abs(q.y)) - (0.08 + 0.04 * uScale);
  float boxRim = exp(-abs(dBox) * 28.0);
  float crossBeam = exp(-min(abs(q.x), abs(q.y)) * 18.0) * exp(-r * 2.2);
  color += mix(cGrid, cHot, 0.65) * (boxRim + crossBeam * 0.65) * (0.85 + uBeatPulse * 0.35);

  color = proGrade(color);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 82. OPT-83: VÓRTICE POLIGONAL ENMALLADO (Pexels 34506997 Style)
 */
const SHADER_OPT_POLYGON_MESH_VORTEX = `${COMMON_GLSL_HEADER}
float sdOctaOpt82(vec2 p, float r) {
  vec2 q = abs(p);
  return max(max(q.x, q.y) - r, (q.x + q.y) * 0.70710678 - r * 1.15);
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.83;

  vec3 cDeep = proPalette(0.06) * 0.08;
  vec3 cLineA = proPalette(0.22);
  vec3 cLineB = proPalette(0.76);
  vec3 color = cDeep;

  float depthBase = fract(t * 0.58);
  float lineW = mix(0.008, 0.026, uThickness);
  float rotTwist = 0.22 + uComplexity * 0.26;

  for (int i = 0; i < 20; i++) {
    float fi = float(i);
    float z = (fi + (1.0 - depthBase)) * 0.36;
    float persp = 1.72 / max(z, 0.16);
    float fade = exp(-z * 0.21);

    vec2 qp = p * rot2D(z * rotTwist + t * 0.28 * (1.0 + uRotation * 0.5));
    float dPoly = (mod(fi, 2.0) < 0.5)
      ? sdHexagon(qp, 0.44 * persp * (1.06 - 0.14 * uScale))
      : sdOctaOpt82(qp, 0.44 * persp * (1.06 - 0.14 * uScale));

    float edge = exp(-abs(dPoly) / max(lineW * persp * 0.32, 0.003));
    float glow = exp(-abs(dPoly) * 16.0) * 0.28;
    vec3 lCol = mix(cLineA, cLineB, fract(fi * 0.12 + t * 0.08));
    color += lCol * (edge * 0.78 + glow) * fade * (0.88 + 0.20 * uBeatPulse);
  }

  // Pupila negra central nítida rodeada de halo
  float pupil = smoothstep(0.11, 0.06, length(p));
  color *= (1.0 - pupil * 0.92);

  color = proGrade(color);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 83. OPT-84: ESPIRAL MOIRÉ TOPOGRÁFICA (Pexels 35667586 / 35667479 Style)
 */
const SHADER_OPT_MOIRE_CONTOUR = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.73;

  vec2 p1 = p - vec2(sin(t * 0.42), cos(t * 0.36)) * (0.04 + 0.12 * uChaos);
  vec2 p2 = p + vec2(sin(t * 0.42), cos(t * 0.36)) * (0.04 + 0.12 * uChaos);

  float r1 = length(p1);
  float r2 = length(p2);
  float a1 = atan(p1.y, p1.x);

  float ringFreq = 24.0 + floor(uComplexity * 26.0);
  float depthWarp = log(max(r1, 0.04)) * ringFreq * (0.45 + 0.25 * uScale);
  float phaseA = depthWarp - t * 4.5 + a1 * (2.0 + floor(uRotation * 4.0));
  float phaseB = r2 * ringFreq * 0.85 - t * 3.8 + sin(a1 * 3.0 + t) * 1.2;

  float lineW = mix(1.4, 0.45, uThickness);
  float cA = smoothstep(0.0, 0.88, pow(max(abs(sin(phaseA)), 0.0001), lineW));
  float cB = smoothstep(0.0, 0.88, pow(max(abs(sin(phaseB)), 0.0001), lineW));
  float moire = 1.0 - min(cA, cB);

  vec3 cBg = proPalette(0.06) * 0.10;
  vec3 cHair = mix(proPalette(0.55), vec3(0.94, 0.96, 1.0), 0.55);
  float coreFade = smoothstep(0.04, 0.22, r1);
  vec3 color = mix(cBg, cHair * (0.85 + 0.18 * uBeatPulse), moire) * coreFade;

  color = proGrade(color);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 84. OPT-85: ESPIRAL LOGARÍTMICA 3D NEÓN (Pexels 38921097 Style)
 */
const SHADER_OPT_LOG_SPIRAL_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.90;

  vec2 cShift = vec2(sin(t * 0.35), cos(t * 0.28)) * (0.04 + 0.10 * uChaos);
  vec2 q = p - cShift;
  float r = length(q);
  float a = atan(q.y, q.x);

  float arms = 1.0 + floor(uComplexity * 2.5);
  float logR = log(max(r, 0.02)) * (2.4 + uScale * 1.2);
  float spiralCoord = fract((a / TAU) * arms + logR - t * 0.55);
  float distToRibbon = abs(spiralCoord - 0.5) * 2.0;

  float wallTex = proFbm(vec2(a * 2.0, logR * 1.5 - t * 0.3));
  vec3 cWall = proPalette(0.12) * (0.12 + 0.22 * wallTex);
  vec3 cEdge = proPalette(0.35);
  vec3 cWhite = mix(proPalette(0.84), vec3(1.0), 0.58);

  float edgeBand = exp(-abs(distToRibbon - mix(0.22, 0.45, uThickness)) * 22.0);
  float centerPip = exp(-distToRibbon * 18.0);
  float shade3D = 0.55 + 0.45 * cos(spiralCoord * TAU);

  vec3 color = cWall * shade3D + cEdge * edgeBand * 0.95 + cWhite * centerPip * 0.85 * (0.85 + uBeatPulse * 0.30);
  color *= smoothstep(0.02, 0.24, r);
  color += cWhite * exp(-r * 8.0) * 0.42;

  color = proGrade(color);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 85. OPT-86: TÚNEL PLACAS ENGRANAJE 3D (Pexels 34188077 / 38920931 Style)
 */
const SHADER_OPT_ARMOR_GEAR_TUNNEL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.90;

  float r = length(p);
  float a = atan(p.y, p.x);

  vec3 cMetal = proPalette(0.08) * 0.20;
  vec3 cBevel = proPalette(0.32);
  vec3 cWhite = mix(proPalette(0.84), vec3(1.0), 0.55);
  vec3 color = vec3(0.0);

  float blades = 8.0 + floor(uComplexity * 6.0);
  float depthBase = fract(t * 0.62);

  for (int i = 0; i < 18; i++) {
    float fi = float(i);
    float z = (fi + (1.0 - depthBase)) * 0.42;
    float persp = 1.55 / max(z, 0.16);
    float fade = exp(-z * 0.24);

    float rotAngle = a + z * (0.28 + uRotation * 0.25) - t * 0.45;
    float sector = fract(rotAngle * blades / TAU);
    float toothStep = smoothstep(0.0, 0.15, sector) * (1.0 - smoothstep(0.65, 0.85, sector));

    float innerR = (0.34 + toothStep * 0.09) * persp * (1.06 - 0.14 * uScale);
    float dPlate = r - innerR;
    float plateFace = smoothstep(-0.02, 0.02, dPlate);
    float plateEdge = exp(-abs(dPlate) * mix(30.0, 14.0, uThickness));
    float seamEdge = exp(-abs(sector - 0.72) * 26.0) * smoothstep(0.0, 0.06, dPlate);

    vec3 ringCol = cMetal * (0.4 + 0.6 * toothStep) * plateFace
                 + mix(cBevel, cWhite, 0.45) * (plateEdge + seamEdge * 0.75) * (0.85 + 0.25 * uBeatPulse);
    color = mix(color, ringCol, clamp(plateFace * 0.78 + plateEdge, 0.0, 1.0) * fade);
  }

  color += cWhite * exp(-r * 6.2) * (0.85 + uBeatPulse * 0.35);

  color = proGrade(color);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 86. OPT-87: SUNBURST POP-ART & TÚNEL CUADRADO (Pexels 34185541 Style)
 */
const SHADER_OPT_SUNBURST_SQUARE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.72;
  float r = length(p);
  float ang = atan(p.y, p.x);

  vec3 cSunA = proPalette(0.24);
  vec3 cSunB = proPalette(0.68);
  vec3 color = proPalette(0.06) * 0.06;

  // Haz de luz volumétrico tipo catedral sunburst + rieles diagonales en perspectiva 3D
  float numRays = 12.0 + floor(uComplexity * 12.0);
  float dirSpin = (uRotation > 0.5) ? -1.0 : 1.0;
  float rays = pow(0.5 + 0.5 * cos(ang * numRays + t * 0.65 * dirSpin), 2.2);
  float rayFalloff = smoothstep(0.10, 0.55, r) * (0.28 + 0.72 * exp(-r * 0.65));
  float cornerRails = exp(-abs(abs(p.x) - abs(p.y)) * 28.0) * smoothstep(0.10, 0.26, r);
  color += mix(cSunB, cSunA, 0.65) * rays * rayFalloff * (0.42 + 0.20 * uBeatPulse);
  color += mix(cSunA, cSunB, 0.5) * cornerRails * 0.38;

  // Corredor infinito de 22 portales cuadrados en perspectiva 3D terminando en pupila limpia
  float depthBase = fract(t * 0.58);
  float lineW = mix(0.008, 0.026, uThickness);
  for (int i = 0; i < 22; i++) {
    float fi = float(i);
    float z = (fi + (1.0 - depthBase)) * 0.34;
    float persp = 1.65 / max(z, 0.16);
    float fade = exp(-z * 0.21) * (1.0 - smoothstep(5.0, 7.5, z));

    vec2 qp = p * rot2D(z * 0.08 * sin(t * 0.35) + uChaos * 0.12 * sin(z - t));
    float boxSz = 0.44 * persp * (1.08 - 0.16 * uScale);
    float dSq = sdSquare(qp, boxSz);
    float edge = exp(-abs(dSq) / max(lineW * persp * 0.34, 0.003));
    float glow = exp(-abs(dSq) * 16.0) * 0.26;
    vec3 sqCol = mix(cSunA, cSunB, mod(fi, 2.0) * 0.85 + 0.10 * sin(t * 0.4 + fi * 0.3));
    color += sqCol * (edge * 0.84 + glow) * fade * (0.86 + 0.22 * uBeatPulse);
  }

  // Pupila central oscura nítida + borde de fuga estilo OPT-83
  float pupil = 1.0 - smoothstep(0.055, 0.11, r);
  color *= (1.0 - pupil * 0.94);
  color += mix(cSunA, vec3(1.0), 0.35) * exp(-abs(r - 0.105) * 26.0) * (1.0 - pupil * 0.70) * (0.35 + 0.18 * uBeatPulse);

  color = proGrade(color);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 87. OPT-88: TÚNEL OCTOGONAL CIRCUITO HUD (Pexels 39086836 / 36113187 Style)
 */
const SHADER_OPT_CIRCUIT_OCTAGON = `${COMMON_GLSL_HEADER}
float sdOctaHud87(vec2 p, float r) {
  vec2 q = abs(p);
  return max(max(q.x, q.y) - r, (q.x + q.y) * 0.70710678 - r * 1.24);
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.90;

  float r = length(p);
  float a = atan(p.y, p.x);

  vec3 cBg = proPalette(0.05) * 0.08;
  vec3 cHudA = proPalette(0.28);
  vec3 cHudB = mix(proPalette(0.80), vec3(1.0), 0.52);
  vec3 color = cBg;

  // Guías radiales octogonales con muescas técnicas
  float radialSec = abs(mod(a + PI * 0.125, PI * 0.25) - PI * 0.125) * max(r, 0.02);
  float guideBeams = exp(-radialSec * mix(55.0, 26.0, uThickness)) * smoothstep(0.05, 0.35, r);
  color += cHudA * guideBeams * 0.45;

  float depthBase = fract(t * 0.60);
  float lineW = mix(0.008, 0.028, uThickness);

  for (int i = 0; i < 18; i++) {
    float fi = float(i);
    float z = (fi + (1.0 - depthBase)) * 0.44;
    float persp = 1.60 / max(z, 0.16);
    float fade = exp(-z * 0.24);

    float rotA = (mod(fi, 2.0) < 0.5 ? 1.0 : -1.0) * 0.08 * sin(t * 0.4 + z * 0.3) + z * 0.05 * uRotation;
    vec2 qp = p * rot2D(rotA);
    float dOct = sdOctaHud87(qp, 0.48 * persp * (1.06 - 0.14 * uScale));

    // Segmentos HUD cortados por ángulo
    float seg = 0.35 + 0.65 * smoothstep(-0.1, 0.1, sin(a * (4.0 + floor(uComplexity * 4.0)) + fi * 1.1 + t * 0.6));
    float frameEdge = exp(-abs(dOct) / max(lineW * persp * 0.32, 0.003));
    float notch = exp(-abs(dOct - 0.04 * persp) * 32.0) * step(0.3, sin(a * 8.0 + fi));

    vec3 hCol = mix(cHudA, cHudB, fract(fi * 0.15 + t * 0.1));
    color += hCol * (frameEdge * 0.85 * seg + notch * 0.42) * fade * (0.85 + 0.22 * uBeatPulse);
  }

  color += cHudB * exp(-abs(sdOctaHud87(p, 0.09)) * 18.0) * (0.75 + uBeatPulse * 0.30);

  color = proGrade(color);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK L (88..95) [FLX]: FESTIVAL, LIMINAL, BOKEH & CHROMATIC REFLECTIONS (4K)
// ============================================================================

/**
 * 88. FLX-89: CORCHETES NEÓN & RAYOS CROMÁTICOS (iStock gm2165996929 Style)
 */
const SHADER_FLX_BRACKET_GODRAYS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.86;

  vec3 cCyan = mix(proPalette(0.68), vec3(0.05, 0.90, 1.0), 0.38);
  vec3 cOrange = mix(proPalette(0.22), vec3(1.0, 0.36, 0.05), 0.38);
  vec3 color = vec3(0.0);

  float depthBase = fract(t * 0.55);
  float lineW = mix(0.006, 0.022, uThickness);
  float chromaSpread = 0.007 + 0.009 * uChaos;

  for (int i = 0; i < 18; i++) {
    float fi = float(i);
    float z = (fi + (1.0 - depthBase)) * 0.42;
    float persp = 1.60 / max(z, 0.16);
    float fade = exp(-z * 0.22);

    float s = 0.44 * persp * (1.06 - 0.14 * uScale);
    vec2 qp = p;

    // Corchetes de esquina y segmentos horizontales/verticales alternos
    float segGateX = smoothstep(0.12, 0.25, abs(abs(qp.x) - s * 0.52) / max(s, 0.05));
    float segGateY = smoothstep(0.12, 0.25, abs(abs(qp.y) - s * 0.52) / max(s, 0.05));
    float cornerMask = max(segGateX, segGateY);
    float sideFlick = 0.42 + 0.58 * step(0.32, hash11(fi * 3.7 + floor(t * 1.4) * 1.3));

    float dSqL = sdSquare(qp - vec2(chromaSpread, 0.0), s);
    float dSqC = sdSquare(qp, s);
    float dSqR = sdSquare(qp + vec2(chromaSpread, 0.0), s);

    float wSq = max(lineW * persp * 0.32, 0.003);
    float cL = exp(-abs(dSqL) / wSq) * cornerMask;
    float cC = exp(-abs(dSqC) / wSq) * cornerMask;
    float cR = exp(-abs(dSqR) / wSq) * cornerMask;

    // Rayos volumétricos radiales desde las esquinas
    vec2 relCorner = abs(qp) - vec2(s);
    float cornerFlare = exp(-length(relCorner) * 7.5) * 0.42;

    vec3 ringCol = cCyan * cL + vec3(1.0) * cC * 0.72 + cOrange * cR + mix(cCyan, cOrange, fract(fi * 0.25)) * cornerFlare;
    color += ringCol * fade * sideFlick * (0.85 + 0.28 * uBeatPulse);
  }

  // Rayos radiales suaves desde el centro hacia las esquinas
  float a = atan(p.y, p.x);
  float radialRays = pow(max(abs(cos(a * 4.0)), 0.0001), 6.0) * exp(-length(p) * 1.35);
  color += mix(cCyan, cOrange, 0.5 + 0.5 * sin(t * 0.6)) * radialRays * (0.32 + 0.25 * uBeatPulse);

  color = proGrade(color);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 89. FLX-90: CORREDOR ACANALADO 3D & LEDS (iStock gm2254036330 Style)
 */
const SHADER_FLX_RIBBED_INDUSTRIAL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.99;

  float roll = sin(t * 0.32) * 0.38 + uRotation * 0.65;
  vec2 q = (p - vec2(sin(t * 0.38) * 0.06 * uChaos, cos(t * 0.29) * 0.05 * uChaos)) * rot2D(roll);

  float boxDist = max(abs(q.x), abs(q.y));
  float depth = 1.05 / max(boxDist, 0.05);
  float zFlow = depth * 1.65 + t * 2.8;

  // Láminas paralelas metálicas densas iluminadas por núcleo ámbar
  float ribFreq = 5.5 + floor(uComplexity * 6.0);
  float ribPhase = fract(zFlow * ribFreq * 0.16);
  float ribSlats = smoothstep(0.18, 0.50, ribPhase) * (1.0 - smoothstep(0.65, 0.92, ribPhase));
  float ribEdge = exp(-abs(ribPhase - 0.5) * mix(16.0, 7.0, uThickness));

  // Rieles láser en las 4 esquinas y nodos LED azul/cyan
  float diagDist = abs(abs(q.x) - abs(q.y));
  float cornerRail = exp(-diagDist / max(boxDist * 0.06, 0.006)) * smoothstep(0.05, 0.32, boxDist);
  float ledSpacing = fract(zFlow * 0.55);
  float ledNode = exp(-length(vec2(diagDist * 14.0, (ledSpacing - 0.5) * 4.5)) * 2.8) * smoothstep(0.06, 0.38, boxDist);

  vec3 cAmber = mix(proPalette(0.22), vec3(1.0, 0.48, 0.05), 0.35);
  vec3 cCyan = mix(proPalette(0.74), vec3(0.05, 0.85, 1.0), 0.38);
  vec3 cDark = proPalette(0.05) * 0.10;

  float radialMask = smoothstep(0.04, 0.35, boxDist);
  vec3 walls = cDark + cAmber * (ribSlats * 0.28 + ribEdge * 0.88) * exp(-boxDist * 0.55);
  walls += cCyan * (cornerRail * 0.72 + ledNode * 1.25) * (0.85 + 0.25 * uBeatPulse);

  vec3 coreGlow = mix(cAmber, vec3(1.0, 0.92, 0.78), 0.45) * exp(-boxDist * 6.5) * (0.92 + uBeatPulse * 0.35);
  vec3 color = walls * radialMask + coreGlow;

  color = proGrade(color);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 90. FLX-91: CÁPSULAS NEÓN HIPERESPACIO (Pexels 17486488 Style)
 */
const SHADER_FLX_NEON_WARP_CAPSULES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 1.13;

  float r = length(p);
  float a = atan(p.y, p.x);
  float depth = 1.0 / max(r, 0.045);

  vec3 color = vec3(0.0);
  float lanes = 24.0 + floor(uComplexity * 24.0);

  for (int l = 0; l < 3; l++) {
    float fl = float(l);
    float laneCount = lanes * (0.7 + fl * 0.3);
    float aCoord = (a + fl * 0.41) * laneCount / TAU;
    float laneId = floor(aCoord);
    float aOff = abs(fract(aCoord) - 0.5);

    float hSeed = hash11(laneId * 2.17 + fl * 19.7);
    float zCoord = depth * (0.8 + fl * 0.45) + t * (2.4 + fl * 1.1) + hSeed * 12.0;
    float seg = fract(zCoord * 0.35);

    // Cápsula / tubo luminoso redondeado
    float rodEnv = smoothstep(0.08, 0.24, seg) * smoothstep(0.86, 0.56, seg);
    float tubeW = mix(0.16, 0.36, uThickness);
    float capsule = exp(-aOff / max(tubeW * 0.35, 0.04)) * rodEnv;

    vec3 capCol = mix(proPalette(fract(hSeed * 1.73 + fl * 0.29)), vec3(1.0), 0.25);
    color += capCol * capsule * smoothstep(0.06, 0.30, r) * (0.82 + 0.30 * uBeatPulse);
  }

  // Vacío central oscuro rodeado de ligero halo radial
  float voidCore = smoothstep(0.10, 0.04, r);
  color *= (1.0 - voidCore * 0.92);

  color = proGrade(color);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 91. FLX-92: TÚNEL DE ESFERAS LED BOKEH (Pexels 18196311 Style)
 */
const SHADER_FLX_LED_BEADS_TUNNEL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.85;

  vec2 curveShift = vec2(sin(t * 0.45), cos(t * 0.38)) * (0.06 + 0.12 * uChaos);
  vec2 q = p - curveShift * (1.0 - smoothstep(0.10, 0.95, length(p)));
  float r = length(q);
  float a = atan(q.y, q.x);

  float depth = (0.95 + 0.30 * (1.0 - uScale)) / max(r, 0.055);
  float zFlow = depth * 1.45 + t * 2.2;

  float beadsPerRing = 18.0 + floor(uComplexity * 18.0);
  vec2 grid = vec2((a + depth * 0.12) * beadsPerRing / TAU, zFlow * 1.1);
  vec2 f = fract(grid) - 0.5;
  vec2 id = floor(grid);

  // Esferas más suaves (DoF bokeh) en el perímetro exterior y más nítidas en el fondo
  float dofSoftness = mix(0.05, 0.28, smoothstep(0.25, 0.95, r));
  float rad = mix(0.18, 0.36, uThickness);
  float dBead = length(f) - rad;
  float beadMask = 1.0 - smoothstep(-dofSoftness, dofSoftness + 0.04, dBead);

  vec3 cOuter = proPalette(0.24);
  vec3 cCore = mix(proPalette(0.80), vec3(0.94, 0.98, 1.0), 0.65);

  float ringGrad = exp(-r * 1.45);
  vec3 beadCol = mix(cOuter, cCore, clamp(ringGrad + 0.15 * sin(id.y * 0.4 - t), 0.0, 1.0));
  vec3 color = beadCol * beadMask * (0.75 + 0.35 * uBeatPulse) * smoothstep(0.03, 0.22, r);
  color += cCore * exp(-r * 6.5) * (0.90 + uBeatPulse * 0.28);

  color = proGrade(color);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 92. FLX-93: NUBE BOKEH 3D & VACÍO CENTRAL (Pexels 40116745 Style)
 */
const SHADER_FLX_BOKEH_CLOUD_VOID = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.61;

  float r = length(p);
  // Fondo atmosférico sutil para evitar cortes secos con el negro puro
  vec3 color = mix(proPalette(0.62), proPalette(0.84), smoothstep(0.0, 1.35, r)) * (0.045 + 0.025 * uBeatPulse);

  // 3 capas de discos bokeh desplazándose en túnel cilíndrico sin bordes de celda
  for (int layer = 0; layer < 3; layer++) {
    float fl = float(layer);
    float scaleG = (5.2 - fl * 1.25) * (0.85 + 0.30 * uScale);
    float phase = fract(t * (0.16 + fl * 0.06));
    vec2 radialMove = p * (1.0 - phase * 0.42) * scaleG;
    vec2 g = radialMove + vec2(fl * 4.7, -t * (0.32 + fl * 0.18));
    vec2 cid = floor(g);
    vec2 cf = fract(g) - 0.5;

    float hSeed = hash21(cid + fl * 19.3);
    vec2 off = (vec2(hash21(cid * 1.7 + fl), hash21(cid * 2.3 - fl)) - 0.5) * 0.42;
    float d = length(cf - off);

    float edgeDist = smoothstep(0.10, 0.88, r);
    float discRad = mix(0.11, 0.28, fract(hSeed * 3.7)) * (0.68 + 0.52 * edgeDist) * (0.78 + 0.40 * uThickness);
    float softEdge = mix(0.05, 0.18, edgeDist);
    float cellFade = 1.0 - smoothstep(0.30, 0.49, max(abs(cf.x), abs(cf.y)));
    float spawnFade = smoothstep(0.34 - 0.14 * uComplexity, 0.62 - 0.14 * uComplexity, hSeed);
    float disc = (1.0 - smoothstep(max(discRad - softEdge, 0.001), discRad + softEdge, d)) * spawnFade * cellFade;
    float halo = exp(-d * 4.2) * spawnFade * cellFade * 0.28;

    vec3 pCol = mix(proPalette(fract(hSeed * 1.9 + fl * 0.24)), vec3(0.95, 0.96, 1.0), 0.20);
    color += pCol * (disc * (0.42 + 0.24 * fl) + halo) * (0.20 + 0.80 * edgeDist) * (0.88 + 0.22 * uBeatPulse);
  }

  // Centro luminoso suave con polvo de estrellas anti-aliased (sin smoothstep invertido ni step duro)
  vec2 sp = p * 28.0 + vec2(sin(t * 0.2) * 1.5, t * 0.45);
  vec2 sid = floor(sp);
  vec2 sf = fract(sp) - 0.5;
  float sh = hash21(sid + 7.13);
  float starGlow = exp(-length(sf) * 9.5) * smoothstep(0.86, 0.98, sh);
  float coreFade = 1.0 - smoothstep(0.05, 0.48, r);
  color += proPalette(0.84) * (starGlow * coreFade * 0.85 + exp(-r * 3.2) * 0.14);

  color = proGrade(color);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 93. FLX-94: CELOSÍA SEDA CÁUSTICA ROMBO (Pexels 33995341 Style)
 */
const SHADER_FLX_SILK_DIAMOND_CAUSTIC = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.66;

  float rotAngle = 0.24 * sin(t * 0.35) + uRotation * 0.6;
  vec2 qp = p * rot2D(rotAngle);

  // Malla diagonal rotada en 45 grados para celosía de rombos entrelazados
  vec2 diag = vec2(qp.x + qp.y, qp.x - qp.y) * (1.4 + uScale * 1.2);
  float waveA = sin(diag.x * 3.0 + sin(diag.y * 2.2 - t * 0.9) * 1.4 + t * 0.6);
  float waveB = sin(diag.y * 3.0 - cos(diag.x * 2.2 + t * 0.8) * 1.4 - t * 0.6);

  float ribbonW = mix(0.28, 0.72, uThickness);
  float strandA = exp(-abs(waveA) / max(ribbonW * 0.42, 0.08));
  float strandB = exp(-abs(waveB) / max(ribbonW * 0.42, 0.08));

  // Estriaciones finas tipo hilo de seda luminosa
  float silkTex = 0.55 + 0.45 * sin((diag.x - diag.y) * (16.0 + uComplexity * 18.0) - t * 2.2);
  float overlapHot = strandA * strandB;

  vec3 cDeep = proPalette(0.16);
  vec3 cCoral = proPalette(0.54);
  vec3 cGold = mix(proPalette(0.88), vec3(1.0, 0.92, 0.76), 0.50);

  vec3 color = (cDeep * strandA + cCoral * strandB) * (0.65 + 0.55 * silkTex);
  color += cGold * overlapHot * (0.95 + 0.35 * uBeatPulse);

  // Apertura romboidal hueca en el centro
  float dCenterDiamond = sdDiamond(qp, 0.20 + 0.08 * sin(t * 0.5));
  color *= smoothstep(-0.04, 0.14, dCenterDiamond);
  color += cGold * exp(-abs(dCenterDiamond) * 18.0) * 0.38;

  color = proGrade(color);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 94. FLX-95: CUBO LIMINAL & ANILLOS ESPEJO (Pexels 17552070 Colin Jones Style)
 */
const SHADER_FLX_LIMINAL_CUBE_TORUS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.79;

  float cheb = max(abs(p.x), abs(p.y));
  float zMax = 1.0 / max(cheb, 0.035);
  float zFlow = zMax * 0.65 + t * 1.65;

  vec3 cSage = mix(proPalette(0.76), vec3(0.86, 0.94, 0.90), 0.55);
  vec3 cHaze = mix(proPalette(0.32), vec3(0.68, 0.78, 0.74), 0.45);
  vec3 color = vec3(0.0);

  // 16 marcos cúbicos concéntricos en perspectiva estricta de 1 punto de fuga
  float depthBase = fract(t * 0.58);
  float beamW = mix(0.008, 0.022, uThickness);
  float subDiv = (uComplexity > 0.45) ? 2.0 : 1.0;

  for (int i = 0; i < 16; i++) {
    float fi = float(i);
    float z = (fi + (1.0 - depthBase)) * 0.46;
    float persp = 1.68 / max(z, 0.18);
    float fog = exp(-z * 0.24);
    float s = 0.44 * persp * (1.04 - 0.12 * uScale);

    // Vigas exteriores de cada tramo cúbico
    float dBox = sdSquare(p, s);
    float frame = exp(-abs(dBox) / max(beamW * persp * 0.35, 0.003));

    // Plafones circulares (toro con agujero negro central) en techo y suelo
    float puckR = 0.14 * persp;
    float dTopPuck = length((p - vec2(0.0, s * 0.88)) * vec2(1.0, 2.4)) - puckR;
    float dBotPuck = length((p - vec2(0.0, -s * 0.88)) * vec2(1.0, 2.4)) - puckR;
    float pucks = (smoothstep(0.02, -0.01, dTopPuck) * smoothstep(-puckR * 0.75, -puckR * 0.45, dTopPuck))
                + (smoothstep(0.02, -0.01, dBotPuck) * smoothstep(-puckR * 0.75, -puckR * 0.45, dBotPuck));

    // Sub-rejilla lateral reflejada cuando hay complejidad
    float innerWire = (subDiv > 1.5) ? exp(-abs(sdSquare(p, s * 0.58)) / max(beamW * persp * 0.25, 0.003)) * 0.35 : 0.0;

    color += (cSage * (frame * 0.85 + innerWire) + vec3(0.95, 0.99, 0.97) * pucks * 0.75) * fog;
  }

  // Vigas longitudinales y reflejo en esquinas + niebla liminal
  float diag = exp(-abs(abs(p.x) - abs(p.y)) * 38.0) * smoothstep(0.05, 0.28, cheb);
  color += cSage * diag * 0.38;
  color += cHaze * exp(-cheb * 3.8) * (0.48 + 0.12 * uBeatPulse);

  // Pequeño cuadrado negro exacto en el punto de fuga central
  float vanishSquare = flatFill(sdSquare(p, 0.032));
  color *= (1.0 - vanishSquare * 0.96);

  color = proGrade(color);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 95. FLX-96: SALA ESPEJO & PORTALES PRISMA (Synthesis 17552070 + gm2165996929)
 */
const SHADER_FLX_MIRROR_PRISM_MATRIX = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.83;

  // Simetría de sala espejo arriba/abajo + izquierda/derecha
  vec2 mp = vec2(abs(p.x), abs(p.y));
  vec3 cA = proPalette(0.24);
  vec3 cB = proPalette(0.76);
  vec3 cWhite = mix(cB, vec3(1.0), 0.52);

  vec3 color = proPalette(0.06) * 0.08;
  float depthBase = fract(t * 0.62);
  float lineW = mix(0.008, 0.026, uThickness);

  for (int i = 0; i < 16; i++) {
    float fi = float(i);
    float z = (fi + (1.0 - depthBase)) * 0.44;
    float persp = 1.58 / max(z, 0.16);
    float fade = exp(-z * 0.24);

    float s = 0.44 * persp * (1.05 - 0.14 * uScale);
    vec2 qp = p * rot2D(0.08 * sin(t * 0.4 + fi * 0.3) * (0.4 + uChaos));

    float dOct = sdHexagon(qp, s * 0.92);
    float dRing = length(qp) - s * 0.62;
    float rimA = exp(-abs(dOct) / max(lineW * persp * 0.34, 0.003));
    float rimB = exp(-abs(dRing) / max(lineW * persp * 0.28, 0.003));

    // Reflejos especulares en el suelo y techo espejados
    float floorRefl = exp(-abs(mp.y - 0.68) * 6.5) * exp(-abs(mp.x - s * 0.45) * 8.0) * 0.35;

    vec3 lCol = mix(cA, cB, fract(fi * 0.16 + t * 0.09));
    color += (lCol * (rimA * 0.78 + rimB * 0.55) + cWhite * floorRefl) * fade * (0.85 + 0.25 * uBeatPulse);
  }

  color += cWhite * exp(-length(p) * 5.2) * (0.72 + uBeatPulse * 0.32);

  color = proGrade(color);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK M (96..103) [PIX]: TOP PIXABAY VJ LOOPS
// ============================================================================

/**
 * 96. PIX-97: CAÑÓN SYNTHWAVE & SOL RETRO (Pixabay 21368 Style)
 * Low-poly wireframe mountain canyon flanking a fast-scrolling cyan horizon grid toward a striped sunset solar disc.
 */
const SHADER_PIX_SYNTHWAVE_CANYON = `${COMMON_GLSL_HEADER}

float mtnHeight96(vec2 gz, float valleyW, float comp) {
  float ridgeDist = max(abs(gz.x) - valleyW, 0.0);
  float mask = smoothstep(0.0, 0.9, ridgeDist);
  float base = proNoise2D(gz * (0.55 + comp * 0.45) + vec2(3.1, 0.0));
  float jagged = abs(proNoise2D(gz * 1.45 + vec2(11.3, 5.7)) - 0.5) * 1.35;
  return mask * (0.14 + 0.52 * base + 0.36 * jagged) * (0.55 + 0.45 * min(ridgeDist, 2.2));
}

void main() {
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 p = (vUv - 0.5) * 2.0 * vec2(aspect, 1.0);
  p *= rot2D((uRotation - 0.5) * 0.25);

  float t = uTime * 0.89 + uEntropy * 0.31;
  float bass = clamp(uAudioFFT.x * 0.45 + uBeatPulse * 0.55, 0.0, 1.0);
  float horizonY = -0.05 + 0.06 * sin(t * 0.22);
  float fovScale = 0.72 + uScale * 0.45;
  float wireThick = 0.025 + uThickness * 0.045;

  vec3 palSky = proPalette(0.12 + uColorShift);
  vec3 palGrid = proPalette(0.58 + uColorShift);
  vec3 palSun = proPalette(0.84 + uColorShift);

  vec3 skyTop = mix(vec3(0.04, 0.02, 0.14), palSky * 0.28, 0.48);
  vec3 skyHor = mix(vec3(0.28, 0.08, 0.38), palSun * 0.55, 0.48);
  float skyT = smoothstep(horizonY, 1.05, p.y);
  vec3 col = mix(skyHor, skyTop, pow(max(skyT, 0.0001), 0.75));

  // Twinkling twilight stars
  vec2 starUv = p * 22.0;
  vec2 sId = floor(starUv);
  vec2 sF = fract(starUv) - 0.5;
  float sr = hash21(sId);
  if (sr > 0.90 && p.y > horizonY + 0.06) {
    float tw = 0.5 + 0.5 * sin(t * 2.4 + sr * 40.0);
    float sd = length(sF - (hash22(sId) - 0.5) * 0.5);
    col += smoothstep(0.08, 0.01, sd) * tw * 0.75 * smoothstep(horizonY + 0.06, 0.55, p.y);
  }

  // Retro Horizon Solar Disc with horizontal scan slits
  vec2 sunPos = vec2(0.0, horizonY + 0.28);
  float sunRad = 0.34 + 0.025 * bass;
  float dSun = length(p - sunPos);
  float sunDisc = smoothstep(sunRad + 0.008, sunRad - 0.008, dSun);
  float sunT = clamp((p.y - (sunPos.y - sunRad)) / max(2.0 * sunRad, 0.001), 0.0, 1.0);
  vec3 sunGrad = mix(
    mix(vec3(1.0, 0.22, 0.48), palSun, 0.42),
    mix(vec3(1.0, 0.86, 0.36), palSun * 1.25, 0.38),
    sunT
  );
  float scanSlit = 1.0;
  if (p.y < sunPos.y + 0.04) {
    float slitY = fract((p.y - horizonY) * (15.0 + 4.0 * uComplexity));
    float slitWidth = mix(0.48, 0.08, smoothstep(horizonY, sunPos.y + 0.04, p.y));
    scanSlit = smoothstep(slitWidth - 0.05, slitWidth + 0.05, slitY);
  }
  float sunHalo = exp(-dSun * 3.8) * (0.45 + 0.20 * bass);
  col += mix(vec3(1.0, 0.45, 0.25), palSun, 0.45) * sunHalo;
  if (p.y >= horizonY) {
    col = mix(col, sunGrad * (1.05 + 0.15 * bass), sunDisc * scanSlit);
  }

  // Ground Plane Grid + Low-Poly Flanking Mountain Canyon
  if (p.y < horizonY) {
    float dy = max(horizonY - p.y, 0.008);
    float z = (0.58 * fovScale) / dy;
    float x = p.x * z * 1.05;
    float fog = exp(-z * 0.068);
    float scrollZ = z + t * 2.8;

    // Flat perspective cyan neon grid + sun path reflection
    vec2 gUv = vec2(x * 1.15, scrollZ * 0.85);
    vec2 gF = abs(fract(gUv - 0.5) - 0.5);
    float fw = max(fwidth(gUv.x), 0.015);
    float gridLine = 1.0 - smoothstep(wireThick, wireThick + fw * 1.2, min(gF.x, gF.y));
    float valleyClear = 1.0 - smoothstep(1.15, 1.85, abs(x));
    vec3 wireCol = mix(vec3(0.02, 0.88, 1.0), palGrid, 0.48);
    vec3 groundCol = mix(vec3(0.03, 0.02, 0.10), palSky * 0.22, 0.5);
    float sunSpec = exp(-abs(p.x) * 4.5) * exp(-dy * 4.5) * 0.45;
    groundCol += mix(vec3(1.0, 0.42, 0.30), palSun, 0.45) * sunSpec;
    groundCol += wireCol * gridLine * valleyClear * (0.85 + 0.35 * bass) * fog;

    // Low-poly triangulated canyon ridges on left & right flanks
    float valleyW = 0.85;
    if (abs(x) > valleyW * 0.85 && z < 28.0) {
      vec2 triScale = vec2(1.05, 0.88);
      vec2 mp = vec2(x, scrollZ) * triScale;
      vec2 ci = floor(mp);
      vec2 cf = fract(mp);
      // Diagonal split per quad into 2 crisp triangles
      bool upperTri = (cf.x + cf.y) > 1.0;
      float diagDist = abs(cf.x + cf.y - 1.0) * 0.7071;
      float edgeDist = min(min(cf.x, 1.0 - cf.x), min(cf.y, 1.0 - cf.y));
      float triWire = 1.0 - smoothstep(wireThick * 1.15, wireThick * 1.15 + 0.035, min(edgeDist, diagDist));

      float h00 = mtnHeight96(ci, valleyW, uComplexity);
      float h10 = mtnHeight96(ci + vec2(1.0, 0.0), valleyW, uComplexity);
      float h01 = mtnHeight96(ci + vec2(0.0, 1.0), valleyW, uComplexity);
      float h11 = mtnHeight96(ci + vec2(1.0, 1.0), valleyW, uComplexity);
      float h = upperTri
        ? mix(h10, h11, cf.y) * 0.5 + mix(h01, h11, cf.x) * 0.5
        : mix(h00, h10, cf.x) * 0.5 + mix(h00, h01, cf.y) * 0.5;

      float mountainVis = smoothstep(0.02, 0.14, h);
      float facetShade = 0.25 + 0.75 * hash21(ci + (upperTri ? vec2(7.0, 3.0) : vec2(1.0, 5.0)));
      vec3 mtnFill = mix(vec3(0.04, 0.03, 0.16), palSky * 0.35, 0.45) * (0.45 + 0.55 * facetShade);
      vec3 ridgeCol = mix(wireCol, palSun, clamp(h * 0.85, 0.0, 0.65));
      mtnFill += ridgeCol * triWire * (0.95 + 0.35 * bass);
      groundCol = mix(groundCol, mtnFill, mountainVis * fog);
    }

    float horizonBlend = smoothstep(0.0, 0.04, dy);
    col = mix(col, groundCol, horizonBlend);
  }

  // Horizon bright seam
  float horLine = exp(-abs(p.y - horizonY) * 55.0);
  col += mix(vec3(1.0, 0.75, 0.45), palSun, 0.45) * horLine * (0.65 + 0.3 * bass);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 97. PIX-98: TÚNEL VORONOI BIO-CROMO (Pixabay 149175 Style)
 * Multi-layered organic Voronoi lattice tunnel: glossy dark bio-chrome struts backlit by warm golden core & cyan rim light.
 */
const SHADER_PIX_BIO_VORONOI_TUNNEL = `${COMMON_GLSL_HEADER}

vec2 voronoiBio97(vec2 x, float phase) {
  vec2 n = floor(x);
  vec2 f = fract(x);
  float d1 = 8.0;
  float d2 = 8.0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = vec2(float(i), float(j));
      vec2 o = hash22(n + g);
      o = 0.5 + 0.38 * sin(phase + TAU * o);
      vec2 r = g + o - f;
      float d = dot(r, r);
      if (d < d1) {
        d2 = d1;
        d1 = d;
      } else if (d < d2) {
        d2 = d;
      }
    }
  }
  return vec2(sqrt(max(d1, 0.0001)), sqrt(max(d2, 0.0001)));
}

void main() {
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 p = (vUv - 0.5) * 2.0 * vec2(aspect, 1.0);
  p *= rot2D((uRotation - 0.5) * 0.4);

  float t = uTime * 0.79 + uEntropy * 0.27;
  float bass = clamp(uAudioFFT.x * 0.5 + uBeatPulse * 0.5, 0.0, 1.0);

  vec3 palWarm = proPalette(0.14 + uColorShift);
  vec3 palCool = proPalette(0.62 + uColorShift);
  vec3 coreGold = mix(vec3(1.0, 0.68, 0.14), palWarm, 0.45);
  vec3 rimCyan = mix(vec3(0.06, 0.72, 1.0), palCool, 0.48);

  // Winding organic camera drift
  vec2 centerShift = 0.12 * vec2(sin(t * 0.55), cos(t * 0.41));
  vec2 q = p + centerShift;
  float r = max(length(q), 0.035);
  float ang = atan(q.y, q.x);

  // Deep molten golden core glow
  float coreGlow = exp(-r * (2.6 - 0.5 * bass));
  vec3 col = coreGold * coreGlow * (0.95 + 0.35 * bass);
  col += rimCyan * exp(-abs(r - 0.85) * 2.2) * 0.18;

  // 14 curved Voronoi lattice rings approaching camera seamlessly
  const int LAYERS = 14;
  float strutW = 0.075 + uThickness * 0.075;
  float cellFreq = 2.4 + uComplexity * 2.2;
  float radialScale = 1.0 + uScale * 0.45;

  for (int i = 0; i < LAYERS; i++) {
    float fi = float(i);
    float z = fract(fi / float(LAYERS) - t * 0.16);
    float scaleZ = mix(3.4, 0.42, z) * radialScale;
    float tubeR = r * scaleZ;

    // Cylindrical tunnel coordinates wrapped seamlessly around 2*PI
    vec2 vorUv = vec2(ang / TAU * 6.0 + sin(fi * 0.7 + t * 0.25) * 0.25, tubeR * 1.35 + z * 3.0);
    vorUv *= cellFreq * 0.42;

    vec2 vd = voronoiBio97(vorUv, t * 0.4 + fi * 0.55);
    float edgeGap = vd.y - vd.x;
    float webMask = 1.0 - smoothstep(strutW, strutW + 0.045, edgeGap);

    // Beveled bio-chrome specular ridge along strut center
    float bevel = smoothstep(strutW + 0.015, 0.0, edgeGap);
    float rimHighlight = pow(max(bevel, 0.0001), 2.4);
    float fadeDepth = smoothstep(0.02, 0.22, z) * smoothstep(1.0, 0.55, z);

    vec3 darkStrut = vec3(0.03, 0.04, 0.06);
    vec3 rimCol = mix(coreGold, rimCyan, smoothstep(0.18, 0.82, r + z * 0.35));
    vec3 layerCol = darkStrut + rimCol * rimHighlight * (1.15 + 0.35 * bass);
    // Warm core light spilling onto deep strata
    layerCol += coreGold * exp(-z * 3.0) * 0.38 * webMask;

    col = mix(col, layerCol, webMask * fadeDepth * 0.88);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 98. PIX-99: CÁMARA DE TRIÁNGULOS NEÓN 3D (Pixabay 137406 Style)
 * Interlocking tilted dark mirror triangular plates framed by fiery amber & electric cobalt neon tubes in a 3D chamber.
 */
const SHADER_PIX_NEON_TRI_CHAMBER = `${COMMON_GLSL_HEADER}

void main() {
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 p = (vUv - 0.5) * 2.0 * vec2(aspect, 1.0);
  p *= rot2D((uRotation - 0.5) * 0.5);

  float t = uTime * 0.84 + uEntropy * 0.19;
  float bass = clamp(uAudioFFT.x * 0.5 + uBeatPulse * 0.5, 0.0, 1.0);

  vec3 palCold = proPalette(0.16 + uColorShift);
  vec3 palWarm = proPalette(0.72 + uColorShift);
  vec3 neonBlue = mix(vec3(0.06, 0.42, 1.0), palCold, 0.48);
  vec3 neonAmber = mix(vec3(1.0, 0.34, 0.04), palWarm, 0.48);

  float r = max(length(p), 0.04);
  float ang = atan(p.y, p.x);

  // Deep dark obsidian-mirror void + radial light falloff
  vec3 col = vec3(0.015, 0.02, 0.035);
  col += mix(neonBlue, neonAmber, 0.5 + 0.5 * sin(t * 0.5)) * exp(-r * 3.4) * (0.28 + 0.18 * bass);

  // Cylindrical chamber walls mapped to tilted isometric triangle lattice
  float depthZ = (1.35 + uScale * 0.55) / (r + 0.08) - t * 2.4;
  float tileScale = 2.6 + uComplexity * 2.2;
  vec2 uvT = vec2(ang / TAU * 8.0, depthZ * 0.55) * tileScale;

  // Isometric equilateral triangle grid transform
  vec2 iso = vec2(uvT.x - uvT.y * 0.57735027, uvT.y * 1.15470054);
  vec2 cell = floor(iso);
  vec2 f = fract(iso);
  bool upper = (f.x + f.y) > 1.0;

  // Distance to the 3 edges of the triangle cell
  float d0 = upper ? (1.0 - f.x) : f.x;
  float d1 = upper ? (1.0 - f.y) : f.y;
  float d2 = abs(f.x + f.y - 1.0) * 0.70710678;
  float edgeDist = min(min(d0, d1), d2);

  float idHash = hash21(cell + (upper ? vec2(13.0, 5.0) : vec2(2.0, 19.0)));
  float tiltPhase = sin(t * 1.1 + idHash * TAU) * 0.5 + 0.5;
  bool isWarm = fract(idHash * 7.13 + floor(t * 0.25) * 0.17) > 0.5;
  vec3 edgeColor = isWarm ? neonAmber : neonBlue;
  vec3 bounceColor = isWarm ? neonBlue : neonAmber;

  // Dark obsidian mirror facet specular highlight modulated by tile tilt
  float spec = pow(max(tiltPhase, 0.0001), 4.0) * smoothstep(0.06, 0.35, edgeDist);
  vec3 panelFill = vec3(0.02, 0.024, 0.04) + bounceColor * spec * 0.32;

  // Crisp cylindrical neon tube outline + additive bloom along triangle struts
  float tubeW = 0.026 + uThickness * 0.036;
  float tubeCore = 1.0 - smoothstep(tubeW, tubeW + 0.022, edgeDist);
  float tubeGlow = exp(-edgeDist * (11.0 - uThickness * 3.0)) * (0.75 + 0.45 * bass);

  float vignette = smoothstep(0.04, 0.28, r);
  float fogDepth = exp(-max(0.25 / (r + 0.05) - 0.4, 0.0) * 0.22);

  vec3 surface = panelFill + edgeColor * (tubeGlow * 0.85) + mix(edgeColor, vec3(1.0), 0.55) * tubeCore * (1.2 + 0.3 * bass);
  col = mix(col, surface, vignette * fogDepth);

  // Subtle geometric second pass of broken large strut chevrons in foreground
  float fgEdge = abs(fract(depthZ * 0.42) - 0.5);
  float fgBar = exp(-fgEdge * 22.0) * smoothstep(0.35, 1.1, r);
  col += mix(neonBlue, neonAmber, step(0.5, sin(ang * 3.0 + t))) * fgBar * (0.45 + 0.25 * bass);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 99. PIX-100: MANDALA FRACTAL 3D (MANDELBULB) (Pixabay 161561 Style)
 * Raymarched 4-fold symmetrical 3D Mandelbulb/KIFS fractal sculpture floating on pure obsidian black.
 */
const SHADER_PIX_MANDELBULB_CREST = `${COMMON_GLSL_HEADER}

vec2 mandelCrestDE99(vec3 p, float morph, float comp) {
  vec4 z = vec4(p, 1.0);
  float kFold = 1.82 + 0.14 * sin(morph) + comp * 0.12;
  float minOrbit = 10.0;
  for (int i = 0; i < 5; i++) {
    // 4-fold octahedral kaleidoscope + spherical inversion (KIFS fractal crest)
    z.xyz = abs(z.xyz);
    if (z.x < z.y) z.xy = z.yx;
    if (z.x < z.z) z.xz = z.zx;
    if (z.y < z.z) z.yz = z.zy;
    z.xy = rot2D(0.26 * sin(morph * 0.65) + 0.18) * z.xy;
    float r2 = max(dot(z.xyz, z.xyz), 0.14);
    if (r2 < 0.72) {
      float temp = 0.72 / r2;
      z *= temp;
    }
    z = z * kFold - vec4(1.05, 0.62 + 0.08 * cos(morph), 0.48, 0.0);
    minOrbit = min(minOrbit, length(z.xyz));
  }
  float d = (length(z.xyz) - 0.42) / max(z.w, 0.0001);
  // Crisp outer diamond-rounded frame cut for symmetrical emblem silhouette
  float bound = length(max(abs(p) - vec3(1.18), 0.0)) - 0.12;
  return vec2(max(d, bound), clamp(minOrbit, 0.0, 2.0));
}

vec3 calcNormal99(vec3 p, float morph, float comp) {
  vec2 e = vec2(0.0035, -0.0035);
  return normalize(
    e.xyy * mandelCrestDE99(p + e.xyy, morph, comp).x +
    e.yyx * mandelCrestDE99(p + e.yyx, morph, comp).x +
    e.yxy * mandelCrestDE99(p + e.yxy, morph, comp).x +
    e.xxx * mandelCrestDE99(p + e.xxx, morph, comp).x
  );
}

void main() {
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 p = (vUv - 0.5) * 2.0 * vec2(aspect, 1.0);
  p *= rot2D((uRotation - 0.5) * 0.75);

  float t = uTime * 0.54 + uEntropy * 0.23;
  float bass = clamp(uAudioFFT.x * 0.45 + uBeatPulse * 0.55, 0.0, 1.0);
  float morph = t * 0.55;
  float comp = uComplexity;

  vec3 palBase = proPalette(0.24 + uColorShift);
  vec3 palRim = proPalette(0.76 + uColorShift);

  vec3 ro = vec3(0.0, 0.0, 3.05 - uScale * 0.65);
  vec3 rd = normalize(vec3(p, -1.45));

  // Slow studio orbit
  float yaw = 0.22 * sin(t * 0.31);
  float pitch = 0.18 * cos(t * 0.27);
  ro.xz *= rot2D(yaw);
  rd.xz *= rot2D(yaw);
  ro.yz *= rot2D(pitch);
  rd.yz *= rot2D(pitch);

  // Bounding sphere early-out so pure black areas stay fast
  float b = dot(ro, rd);
  float c = dot(ro, ro) - 2.95;
  float h = b * b - c;

  vec3 col = vec3(0.0);
  if (h >= 0.0) {
    float tRay = max(0.0, -b - sqrt(max(h, 0.0001)));
    float tMax = -b + sqrt(max(h, 0.0001));
    float trap = 0.0;
    bool hit = false;

    for (int i = 0; i < 34; i++) {
      vec3 pos = ro + rd * tRay;
      vec2 res = mandelCrestDE99(pos, morph, comp);
      trap = res.y;
      if (res.x < 0.0022) {
        hit = true;
        break;
      }
      tRay += res.x * 0.62;
      if (tRay > tMax) break;
    }

    if (hit) {
      vec3 pos = ro + rd * tRay;
      vec3 n = calcNormal99(pos, morph, comp);
      vec3 lDir1 = normalize(vec3(0.65, 0.82, 0.72));
      vec3 lDir2 = normalize(vec3(-0.75, -0.45, 0.55));
      float diff1 = max(dot(n, lDir1), 0.0);
      float diff2 = max(dot(n, lDir2), 0.0);
      float fresnel = pow(max(1.0 - max(dot(n, -rd), 0.0), 0.0001), 3.2);
      float spec = pow(max(dot(reflect(-lDir1, n), -rd), 0.0001), 24.0);
      float ao = smoothstep(0.06, 0.82, trap);

      vec3 silverIvory = mix(vec3(0.78, 0.82, 0.88), palBase, 0.36);
      vec3 creviceCol = mix(vec3(0.02, 0.03, 0.05), palRim * 0.16, 0.35);

      col = mix(creviceCol, silverIvory * (0.22 + 0.68 * diff1 + 0.22 * diff2), ao);
      col += mix(vec3(1.0), palRim, 0.48) * (spec * 0.36 + fresnel * (0.28 + 0.22 * bass));
    }
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 100. PIX-101: NUDO TOROIDE LÍQUIDO MARMOLADO (Pixabay 137408 + 133974 Style)
 * Thick glossy trefoil (2,3) torus knot floating centered on pitch black with swirled molten-enamel marbling & Fresnel rim.
 */
const SHADER_PIX_MARBLED_TORUS_KNOT = `${COMMON_GLSL_HEADER}

float torusKnotDE100(vec3 p, float thick, float twistShift) {
  float r = length(p.xy);
  float a = atan(p.y, p.x);
  // Fold polar coordinates to create clean (2,3) trefoil tube SDF
  vec2 cp = vec2(r - 0.86, p.z);
  cp = rot2D(a * 1.5 + twistShift) * cp;
  cp.x = abs(cp.x) - 0.28;
  // Secondary twist along knot spine
  cp = rot2D(a * 2.0) * cp;
  float lobe = length(cp) - thick;
  return lobe * 0.56;
}

vec3 calcNormal100(vec3 p, float thick, float twistShift) {
  vec2 e = vec2(0.004, -0.004);
  return normalize(
    e.xyy * torusKnotDE100(p + e.xyy, thick, twistShift) +
    e.yyx * torusKnotDE100(p + e.yyx, thick, twistShift) +
    e.yxy * torusKnotDE100(p + e.yxy, thick, twistShift) +
    e.xxx * torusKnotDE100(p + e.xxx, thick, twistShift)
  );
}

void main() {
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 p = (vUv - 0.5) * 2.0 * vec2(aspect, 1.0);
  p *= rot2D((uRotation - 0.5) * 0.8);

  float t = uTime * 0.67 + uEntropy * 0.37;
  float bass = clamp(uAudioFFT.x * 0.45 + uBeatPulse * 0.55, 0.0, 1.0);
  float thick = 0.19 + uThickness * 0.08 + 0.018 * bass;
  float twistShift = t * 0.85;

  vec3 ro = vec3(0.0, 0.0, 2.75 - uScale * 0.65);
  vec3 rd = normalize(vec3(p, -1.45));

  // Tumbling studio rotation
  float ry = t * 0.48;
  float rx = 0.55 * sin(t * 0.33) + 0.32;
  ro.xz *= rot2D(ry);
  rd.xz *= rot2D(ry);
  ro.yz *= rot2D(rx);
  rd.yz *= rot2D(rx);

  // Bounding sphere skip
  float b = dot(ro, rd);
  float c = dot(ro, ro) - 2.35;
  float h = b * b - c;

  vec3 col = vec3(0.0);
  if (h >= 0.0) {
    float tRay = max(0.0, -b - sqrt(max(h, 0.0001)));
    float tMax = -b + sqrt(max(h, 0.0001));
    bool hit = false;

    for (int i = 0; i < 34; i++) {
      vec3 pos = ro + rd * tRay;
      float d = torusKnotDE100(pos, thick, twistShift);
      if (d < 0.002) {
        hit = true;
        break;
      }
      tRay += d;
      if (tRay > tMax) break;
    }

    if (hit) {
      vec3 pos = ro + rd * tRay;
      vec3 n = calcNormal100(pos, thick, twistShift);

      // Liquid-enamel marbled oil-slick pattern wrapped onto surface coordinates
      vec2 mUv = pos.xy * (1.8 + uComplexity * 1.6) + vec2(pos.z * 1.4, -t * 0.45);
      float warp = proFbm(mUv + vec2(proFbm(mUv + 1.7), proFbm(mUv - 2.3)));
      float bands = sin(warp * (10.0 + uComplexity * 6.0) + atan(pos.y, pos.x) * 3.0) * 0.5 + 0.5;

      vec3 swirlCyan = mix(vec3(0.04, 0.82, 0.92), proPalette(0.15 + uColorShift), 0.48);
      vec3 swirlGold = mix(vec3(1.0, 0.68, 0.08), proPalette(0.55 + uColorShift), 0.48);
      vec3 swirlDeep = mix(vec3(0.05, 0.14, 0.42), proPalette(0.88 + uColorShift) * 0.45, 0.45);
      vec3 creamStripe = vec3(0.96, 0.98, 1.0);

      vec3 enamel = mix(swirlDeep, swirlCyan, smoothstep(0.15, 0.52, bands));
      enamel = mix(enamel, swirlGold, smoothstep(0.48, 0.80, bands));
      enamel = mix(enamel, creamStripe, smoothstep(0.84, 0.96, bands));

      // Lacquered studio lighting + high-gloss specular
      vec3 lKey = normalize(vec3(0.65, 0.85, 0.72));
      vec3 lFill = normalize(vec3(-0.75, -0.50, 0.45));
      float diff = 0.30 + 0.70 * max(dot(n, lKey), 0.0) + 0.22 * max(dot(n, lFill), 0.0);
      float spec = pow(max(dot(reflect(-lKey, n), -rd), 0.0001), 42.0);
      float fresnel = pow(max(1.0 - max(dot(n, -rd), 0.0), 0.0001), 3.0);

      col = enamel * diff + vec3(1.0) * spec * 0.88 + mix(swirlCyan, vec3(1.0), 0.5) * fresnel * (0.45 + 0.25 * bass);
    }
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 101. PIX-102: GALAXIA ESPIRAL DE PARTÍCULAS ORO (Pixabay Golden Spiral + 189639 Ribbons)
 * Multi-depth sparkling bokeh embers & flowing particle ribbons spiraling toward a radiant golden-amber core.
 */
const SHADER_PIX_GOLD_SPIRAL_GALAXY = `${COMMON_GLSL_HEADER}

void main() {
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 p = (vUv - 0.5) * 2.0 * vec2(aspect, 1.0);
  p *= rot2D((uRotation - 0.5) * 0.65);

  float t = uTime * 0.69 + uEntropy * 0.29;
  float bass = clamp(uAudioFFT.x * 0.5 + uBeatPulse * 0.5, 0.0, 1.0);

  vec3 palGold = proPalette(0.14 + uColorShift);
  vec3 palAccent = proPalette(0.66 + uColorShift);
  vec3 goldWarm = mix(vec3(1.0, 0.76, 0.16), palGold, 0.46);
  vec3 amberEmber = mix(vec3(1.0, 0.36, 0.08), palAccent, 0.46);

  float r = max(length(p), 0.008);
  float a = atan(p.y, p.x);

  // Flowing spiral particle ribbon background glow
  float arms = 3.0 + floor(uComplexity * 2.5);
  float spiralPhase = a * arms - log(r + 0.04) * (4.2 + uComplexity * 2.0) - t * 2.1;
  float ribbon = pow(max(0.5 + 0.5 * cos(spiralPhase), 0.0001), 3.0);
  float ribbonNoise = proFbm(vec2(cos(spiralPhase), sin(spiralPhase)) * 1.5 + vec2(r * 3.0 - t * 0.8, t * 0.3));

  vec3 col = vec3(0.02, 0.012, 0.006);
  col += goldWarm * exp(-r * 3.4) * (0.85 + 0.40 * bass);
  col += mix(amberEmber, goldWarm, ribbonNoise) * ribbon * smoothstep(1.6, 0.06, r) * 0.42;

  // 10 depth planes of discrete golden bokeh sparks flowing along spiral curves
  float starGlow = 0.0;
  vec3 particleAccum = vec3(0.0);
  float density = 7.0 + uScale * 5.0;
  float sparkSize = 0.06 + uThickness * 0.08;

  for (int l = 0; l < 8; l++) {
    float fl = float(l);
    float z = fract(fl / 8.0 - t * 0.14);
    float sc = mix(4.2, 0.45, z);
    float twist = (1.0 - z) * 2.6 + t * 0.45;
    vec2 sp = p * rot2D(twist) * sc * density;
    vec2 id = floor(sp);
    vec2 gv = fract(sp) - 0.5;

    float rnd = hash21(id + fl * 37.0);
    if (rnd > 0.52) {
      vec2 jit = (hash22(id + fl * 19.0) - 0.5) * 0.65;
      float d = length(gv - jit);
      float bokehR = sparkSize * (0.55 + fract(rnd * 13.7) * 1.35) * (1.0 + 0.35 * z);
      // Soft bokeh disc with crisp hot center
      float disc = smoothstep(bokehR * 1.4, bokehR * 0.35, d) * 0.65 + exp(-d / max(bokehR * 0.35, 0.01)) * 0.55;
      float fadeZ = smoothstep(0.04, 0.25, z) * smoothstep(1.0, 0.55, z);
      vec3 pCol = mix(goldWarm, amberEmber, fract(rnd * 5.3));
      pCol = mix(pCol, vec3(1.0, 0.97, 0.85), smoothstep(0.86, 0.99, rnd));
      particleAccum += pCol * disc * fadeZ * (0.85 + 0.35 * bass);
      starGlow += disc * fadeZ;
    }
  }

  col += particleAccum * 0.62;
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 102. PIX-103: CALEIDOSCOPIO CRISTAL CATEDRAL (Pixabay 186371 Style)
 * Full-frame 8-way mirrored stained-glass diamond & cathedral crystal prism lattice with additive magenta/cobalt bloom.
 */
const SHADER_PIX_CRYSTAL_KALEIDO = `${COMMON_GLSL_HEADER}

void main() {
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 p = (vUv - 0.5) * 2.0 * vec2(aspect, 1.0);
  p *= rot2D((uRotation - 0.5) * 0.8);

  float t = uTime * 0.69 + uEntropy * 0.33;
  float bass = clamp(uAudioFFT.x * 0.45 + uBeatPulse * 0.55, 0.0, 1.0);

  vec3 palMag = proPalette(0.18 + uColorShift);
  vec3 palCob = proPalette(0.68 + uColorShift);
  vec3 crystalMag = mix(vec3(1.0, 0.08, 0.72), palMag, 0.45);
  vec3 crystalBlue = mix(vec3(0.08, 0.32, 1.0), palCob, 0.48);

  // Polar 8-way kaleidoscopic angular fold
  float r = length(p);
  float a = atan(p.y, p.x) + sin(t * 0.25) * 0.18;
  float segs = 8.0 + floor(uComplexity * 4.0) * 2.0;
  float sec = TAU / segs;
  a = mod(a, sec);
  a = abs(a - sec * 0.5);
  vec2 kp = vec2(cos(a), sin(a)) * r * (0.88 + uScale * 0.45);

  vec3 col = vec3(0.015, 0.004, 0.04);
  float lineW = 0.009 + uThickness * 0.014;

  // Iterative crystal prism folding (4 layers of cathedral diamond arches)
  vec2 z = kp;
  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    z = abs(z) - vec2(0.32 + 0.06 * sin(t * 0.6 + fi), 0.24 + 0.05 * cos(t * 0.5 - fi));
    z *= rot2D(0.45 + 0.18 * sin(t * 0.35 + fi * 0.7));

    float dDiamond = (abs(z.x) + abs(z.y) - 0.28) * 0.70710678;
    float dChevron = abs(abs(z.x * 1.4 - z.y) - 0.14);

    float minE = min(abs(dDiamond), dChevron);
    float wire = 1.0 - smoothstep(lineW, lineW + 0.012, minE);
    float bloom = exp(-minE * 22.0);
    float facet = smoothstep(0.06, -0.05, dDiamond);

    vec3 layerCol = mix(crystalMag, crystalBlue, fract(fi * 0.37 + 0.25 * sin(t * 0.4)));
    col += layerCol * (facet * 0.055 + bloom * 0.16);
    col += mix(layerCol, vec3(1.0), 0.40) * wire * (0.36 + 0.14 * bass);
  }

  // Focal white-hot diamond core & radial cathedral beams
  float coreDiamond = (abs(kp.x) + abs(kp.y)) * 0.7071;
  col += mix(crystalMag, vec3(1.0), 0.65) * exp(-coreDiamond * 10.5) * (0.42 + 0.22 * bass);
  col += crystalBlue * exp(-abs(kp.y) * 24.0) * 0.16;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 103. PIX-104: TÚNEL PENTÁGONO & RAYOS LÁSER (Pixabay Neon Pentagon Corridor)
 * Endless 3D tunnel of glowing pentagon/triangle wireframe gates flanked by high-speed radial neon light-dash rays.
 */
const SHADER_PIX_PENTAGON_LASER_TUNNEL = `${COMMON_GLSL_HEADER}

float sdNgon103(vec2 p, float r, float n) {
  float a = atan(p.y, p.x) + PI / max(n, 3.0);
  float seg = TAU / max(n, 3.0);
  return cos(floor(0.5 + a / seg) * seg - a) * length(p) - r;
}

void main() {
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 p = (vUv - 0.5) * 2.0 * vec2(aspect, 1.0);
  p *= rot2D((uRotation - 0.5) * 0.5);

  float t = uTime * 0.92 + uEntropy * 0.21;
  float bass = clamp(uAudioFFT.x * 0.5 + uBeatPulse * 0.5, 0.0, 1.0);

  vec3 palGate = proPalette(0.22 + uColorShift);
  vec3 palRay = proPalette(0.74 + uColorShift);
  vec3 gateNeon = mix(vec3(0.10, 1.0, 0.35), palGate, 0.45);
  vec3 rayMag = mix(vec3(1.0, 0.12, 0.85), palRay, 0.48);

  float r = max(length(p), 0.03);
  float a = atan(p.y, p.x);

  vec3 col = vec3(0.01, 0.008, 0.025);
  col += mix(gateNeon, rayMag, 0.5) * exp(-r * 4.5) * (0.55 + 0.35 * bass);

  // High-speed radial neon light-dash rays flanking the wireframe tunnel
  float radialBins = 18.0 + floor(uComplexity * 10.0);
  float rayId = floor(a / TAU * radialBins + radialBins);
  float rayCenterDist = abs(fract(a / TAU * radialBins) - 0.5);
  float raySpeed = 1.8 + hash11(rayId) * 1.6;
  float zFlow = 1.6 / (r + 0.04) - t * raySpeed - hash11(rayId * 3.7) * 8.0;
  float dash = smoothstep(0.18, 0.24, fract(zFlow * 0.45)) * (1.0 - smoothstep(0.62, 0.72, fract(zFlow * 0.45)));
  float rayMask = (1.0 - smoothstep(0.12, 0.28, rayCenterDist)) * smoothstep(0.14, 0.52, r);
  vec3 dashCol = (hash11(rayId * 11.3) > 0.38) ? rayMag : gateNeon;
  col += dashCol * dash * rayMask * (0.75 + 0.45 * bass);

  // 16 rotating 3D Pentagon (or Triangle on macro complexity) neon wireframe gates
  const int GATES = 16;
  float sides = mix(5.0, 3.0, step(0.72, uComplexity));
  float lineW = 0.012 + uThickness * 0.020;
  float scaleF = 0.88 + uScale * 0.42;

  for (int i = 0; i < GATES; i++) {
    float fi = float(i);
    float z = fract(fi / float(GATES) - t * 0.24);
    float gateR = (0.045 + z * z * 1.55) * scaleF;
    vec2 gp = p * rot2D(z * 0.75 * sin(t * 0.35) + t * 0.25);

    float d = abs(sdNgon103(gp, gateR, sides));
    float fade = smoothstep(0.03, 0.18, z) * smoothstep(1.0, 0.75, z);
    float wire = 1.0 - smoothstep(lineW * (0.4 + 0.6 * z), lineW * (0.4 + 0.6 * z) + 0.012, d);
    float halo = exp(-d * (28.0 - z * 12.0)) * 0.45;

    vec3 gCol = mix(gateNeon, rayMag, 0.18 * sin(fi * 0.6 + t));
    col += gCol * halo * fade;
    col += mix(gCol, vec3(1.0), 0.45) * wire * fade * (0.95 + 0.35 * bass);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK N (104..111) [RIG]: STAGE ARCHITECTURAL LED RIG PACK (MOTION ARRAY 281180)
// ============================================================================

/**
 * Helper-pattern DNA for RIG bank:
 * Brushed dark gunmetal louvers/ribs + razor-sharp linear white LED bars (~75% white + ~25% proPalette).
 */

/**
 * 104. RIG-105: BÓVEDA CHEVRON A-FRAME (Motion Array 281180 Scene 1)
 * Symmetrical stacked inverted-V dark architectural trusses filled with scrolling diagonal white LED battens.
 */
const SHADER_RIG_CHEVRON_VAULT = `${COMMON_GLSL_HEADER}

float ledTube104(float dist, float coreW) {
  float core = 1.0 - smoothstep(coreW, coreW + 0.015, dist);
  float bloom = exp(-dist * 18.0) * 0.42;
  return core + bloom;
}

void main() {
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 p = (vUv - 0.5) * 2.0 * vec2(aspect, 1.0);
  p *= rot2D((uRotation - 0.5) * 0.25);

  float t = uTime * 0.69 + uEntropy * 0.21;
  float bass = clamp(uAudioFFT.x * 0.45 + uBeatPulse * 0.55, 0.0, 1.0);

  vec3 tint = mix(vec3(0.95, 0.97, 1.0), proPalette(0.22 + uColorShift), 0.24);
  vec3 tintWarm = mix(vec3(1.0), proPalette(0.72 + uColorShift), 0.26);

  float ax = abs(p.x);
  // Inverted-V architectural bays scrolling down smoothly
  float slope = 1.15;
  float vaultCoord = (p.y + ax * slope) * (1.35 + uScale * 0.65) + t * 0.45;
  float bayId = floor(vaultCoord);
  float bayF = fract(vaultCoord);
  float trussDist = min(bayF, 1.0 - bayF);

  // Diagonal parallel LED battens inside each A-frame bay
  float ribFreq = 14.0 + uComplexity * 10.0;
  float ribCoord = (ax - p.y * 0.65) * ribFreq * 0.5 - t * 1.6;
  float ribId = floor(ribCoord);
  float ribF = abs(fract(ribCoord) - 0.5);

  float tubeW = 0.055 + uThickness * 0.075;
  float slatSheen = 0.08 + 0.10 * sin(ribF * PI * 2.0);
  float ribLED = ledTube104(ribF, tubeW);

  // Traveling chase wave up/down along bay sequence
  float chase = 0.55 + 0.45 * sin(ribId * 0.45 - t * 2.4 + bayId * 0.9);
  float trussW = 0.055 + uThickness * 0.030;
  float onTruss = 1.0 - smoothstep(trussW, trussW + 0.015, trussDist);
  float trussRim = ledTube104(abs(trussDist - trussW), 0.012);

  int lbm = resolveLineBeatMode(true);
  vec3 tintRib = (lbm == 1) ? beatAltColor(ribId) : tint;
  vec3 gunmetal = (lbm == 2)
    ? beatAltColor(ribId) * (0.48 + 0.16 * slatSheen)
    : vec3(0.05, 0.055, 0.065) * (0.7 + 0.5 * slatSheen);
  vec3 bayCol = gunmetal + tintRib * ribLED * (0.42 + 0.48 * chase + 0.22 * bass);
  // Darken inside truss structural beams with bright metallic rim LEDs on both edges
  vec3 col = mix(bayCol, vec3(0.03, 0.032, 0.04), onTruss * 0.85);
  col += ((lbm == 1) ? beatAltColor(bayId + 1.0) : tintWarm) * trussRim * (0.58 + 0.28 * bass);

  // Subtle central vertical architectural spine shadow
  col *= smoothstep(0.0, 0.035, ax) * 0.35 + 0.65;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 105. RIG-106: ROMBO 4-EJES & TUBOS LED (Motion Array 281180 Scene 2)
 * 4-way mirrored central diamond frame enclosing nested chevron bars, surrounded by dense diagonal LED light tubes.
 */
const SHADER_RIG_DIAMOND_FANS = `${COMMON_GLSL_HEADER}

float tubeBar105(float d, float w) {
  float core = 1.0 - smoothstep(w, w + 0.016, d);
  float spill = exp(-d * 16.0) * 0.38;
  return core + spill;
}

void main() {
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 p = (vUv - 0.5) * 2.0 * vec2(aspect, 1.0);
  p *= rot2D((uRotation - 0.5) * 0.35);

  float t = uTime * 0.72 + uEntropy * 0.17;
  float bass = clamp(uAudioFFT.x * 0.45 + uBeatPulse * 0.55, 0.0, 1.0);
  vec2 q = abs(p);

  vec3 tint = mix(vec3(0.95, 0.97, 1.0), proPalette(0.26 + uColorShift), 0.25);

  float diaSize = 0.68 + uScale * 0.18 + 0.025 * sin(t * 0.8);
  float diaDist = (q.x + q.y) - diaSize;
  float frameW = 0.028 + uThickness * 0.022;
  float onFrame = 1.0 - smoothstep(frameW, frameW + 0.014, abs(diaDist));
  float frameRim = tubeBar105(abs(abs(diaDist) - frameW * 0.8), 0.010);

  // Outer 4-quadrant dense parallel diagonal LED bars
  float outerFreq = 12.0 + uComplexity * 10.0;
  float outerCoord = (q.x + q.y) * outerFreq * 0.5 - t * 1.4;
  float outerF = abs(fract(outerCoord) - 0.5);
  float barW = 0.05 + uThickness * 0.07;
  float outerChase = 0.48 + 0.52 * sin(floor(outerCoord) * 0.45 - t * 2.2);
  float outerLED = tubeBar105(outerF, barW) * outerChase;

  // Inner diamond nested inward chevron bars
  float innerCoord = (q.x - q.y * 0.85) * (outerFreq * 0.58) + t * 1.2;
  float innerF = abs(fract(innerCoord) - 0.5);
  float innerChase = 0.55 + 0.45 * cos(floor(innerCoord) * 0.55 - t * 2.6);
  float innerLED = tubeBar105(innerF, barW * 0.95) * innerChase;

  int lbm = resolveLineBeatMode(true);
  float outerId = floor(outerCoord);
  float innerId = floor(innerCoord);
  vec3 outerTint = (lbm == 1) ? beatAltColor(outerId) : tint;
  vec3 innerTint = (lbm == 1) ? beatAltColor(innerId) : tint;
  vec3 metalBase = (lbm == 2) ? beatAltColor(outerId) * 0.48 : vec3(0.055, 0.06, 0.07);
  vec3 innerBase = (lbm == 2) ? beatAltColor(innerId) * 0.45 : vec3(0.035, 0.038, 0.045);
  vec3 outerCol = metalBase * (0.7 + 0.4 * outerF) + outerTint * outerLED * (0.72 + 0.25 * bass);
  vec3 innerCol = innerBase + innerTint * innerLED * (0.80 + 0.28 * bass);

  float inDia = 1.0 - smoothstep(-0.01, 0.01, diaDist);
  vec3 col = mix(outerCol, innerCol, inDia);
  // Quadrant dark structural seam grooves
  float seam = smoothstep(0.0, 0.025, min(q.x, q.y));
  col *= (0.45 + 0.55 * seam);
  // Crisp beveled diamond perimeter truss + white rim LED
  col = mix(col, vec3(0.04, 0.042, 0.05), onFrame * 0.80);
  col += tint * frameRim * (0.78 + 0.30 * bass);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 106. RIG-107: BANDA CORREDOR & PERSIANAS (Motion Array 281180 Scene 3)
 * Horizontal rectangular light corridor framed above & below by vertical brushed-metal louvers.
 */
const SHADER_RIG_SHUTTER_CORRIDOR = `${COMMON_GLSL_HEADER}

void main() {
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 p = (vUv - 0.5) * 2.0 * vec2(aspect, 1.0);
  p *= rot2D((uRotation - 0.5) * 0.20);

  float t = uTime * 0.78 + uEntropy * 0.29;
  float bass = clamp(uAudioFFT.x * 0.45 + uBeatPulse * 0.55, 0.0, 1.0);

  vec3 tint = mix(vec3(0.94, 0.96, 1.0), proPalette(0.32 + uColorShift), 0.25);

  float bandH = 0.42 + uScale * 0.16;
  float ay = abs(p.y);
  float ax = abs(p.x);
  float inBand = 1.0 - smoothstep(bandH - 0.01, bandH + 0.01, ay);

  // Outer top/bottom brushed vertical silver/gunmetal louvers
  float louverFreq = 18.0 + uComplexity * 14.0;
  float louverF = abs(fract(p.x * louverFreq * 0.5) - 0.5);
  float louverHighlight = smoothstep(0.32, 0.02, louverF) * exp(-abs(ay - bandH) * 1.4);
  int lbm = resolveLineBeatMode(true);
  vec3 shutAlt = (lbm == 1) ? beatAltColor(floor(p.x * louverFreq * 0.5)) : tint;
  vec3 shutBg = (lbm == 2) ? beatAltColor(floor(p.x * louverFreq * 0.5)) * 0.40 : vec3(0.04, 0.044, 0.052);
  vec3 shutterCol = shutBg + shutAlt * louverHighlight * (0.28 + 0.12 * bass);

  // Inner horizontal perspective corridor with converging V-chevrons
  float chevFreq = 7.0 + uComplexity * 5.0;
  float chevCoord = (ax * 0.95 + ay * 0.65) * chevFreq - t * 1.8;
  float chevId = floor(chevCoord);
  float chevF = abs(fract(chevCoord) - 0.5);

  float barW = 0.055 + uThickness * 0.075;
  float chase = exp(-abs(fract(chevId * 0.12 - t * 0.55) - 0.5) * 4.5);
  float ribCore = 1.0 - smoothstep(barW, barW + 0.018, chevF);
  float ribBloom = exp(-chevF * 15.0) * 0.42;

  vec3 corrTint = (lbm == 1) ? beatAltColor(chevId) : tint;
  vec3 corrBg = (lbm == 2) ? beatAltColor(chevId) * 0.48 : vec3(0.025, 0.028, 0.036);
  vec3 corridorCol = corrBg + corrTint * (ribCore + ribBloom) * (0.35 + 0.85 * chase + 0.22 * bass);
  // Central glowing horizontal bridge spine inside corridor
  float centerSpine = exp(-ay * 28.0) * (0.45 + 0.25 * bass);
  corridorCol += tint * centerSpine * 0.42;

  vec3 col = mix(shutterCol, corridorCol, inBand);
  // Crisp bright horizontal frame rails separating corridor & louvers
  float rail = exp(-abs(ay - bandH) * 52.0);
  col += tint * rail * (0.92 + 0.28 * bass);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 107. RIG-108: ALAS ANGULARES & PUENTE LED (Motion Array 281180 Scene 4)
 * 3-zone vertical shaft framed by angled LED wing walls, outer horizontal shutters, and a bright center flare bridge.
 */
const SHADER_RIG_WING_BRIDGE = `${COMMON_GLSL_HEADER}

void main() {
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 p = (vUv - 0.5) * 2.0 * vec2(aspect, 1.0);
  p *= rot2D((uRotation - 0.5) * 0.20);

  float t = uTime * 0.72 + uEntropy * 0.23;
  float bass = clamp(uAudioFFT.x * 0.45 + uBeatPulse * 0.55, 0.0, 1.0);

  vec3 tint = mix(vec3(0.95, 0.97, 1.0), proPalette(0.42 + uColorShift), 0.24);
  float ax = abs(p.x);
  float ay = abs(p.y);

  float shaftW = 0.26 + uScale * 0.12;
  float wingW = 0.68 + uScale * 0.18;

  int lbm = resolveLineBeatMode(true);
  // Zone 1 (outer): horizontal metallic shutters
  float shutId = floor(p.y * (10.0 + uComplexity * 6.0));
  float shutF = abs(fract(p.y * (10.0 + uComplexity * 6.0)) - 0.5);
  vec3 outerBase = (lbm == 2) ? beatAltColor(shutId) * 0.36 : vec3(0.05, 0.055, 0.065);
  vec3 outerTint = (lbm == 1) ? beatAltColor(shutId) : tint;
  vec3 outerCol = outerBase + outerTint * smoothstep(0.28, 0.02, shutF) * 0.28;

  // Zone 2 (angled wing panels): diagonal parallel LED slats chasing inward
  float wingCoord = (p.y * 1.15 + ax * 0.85) * (8.0 + uComplexity * 5.0) - t * 1.5;
  float wingId = floor(wingCoord);
  float wingF = abs(fract(wingCoord) - 0.5);
  float wingWBar = 0.055 + uThickness * 0.075;
  float wingChase = 0.50 + 0.50 * sin(wingId * 0.5 - t * 2.4);
  float wingLED = (1.0 - smoothstep(wingWBar, wingWBar + 0.018, wingF)) + exp(-wingF * 15.0) * 0.36;
  vec3 wingBase = (lbm == 2) ? beatAltColor(wingId) * 0.48 : vec3(0.035, 0.04, 0.05);
  vec3 wingTint = (lbm == 1) ? beatAltColor(wingId) : tint;
  vec3 wingCol = wingBase + wingTint * wingLED * (0.45 + 0.55 * wingChase + 0.20 * bass);

  // Zone 3 (deep pitch-black central vertical shaft): receding nested octagon wireframe + bridge bar
  vec3 shaftCol = vec3(0.008, 0.01, 0.015);
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float z = fract(fi / 6.0 + t * 0.25);
    float rGate = mix(0.04, 0.36, z * z);
    float dOct = max(ax, ay * 0.55) - rGate;
    float gateLine = exp(-abs(dOct) * 48.0) * smoothstep(0.04, 0.25, z) * smoothstep(1.0, 0.72, z);
    shaftCol += tint * gateLine * 0.68;
  }

  // Combine 3 zones cleanly
  vec3 col = mix(wingCol, outerCol, smoothstep(wingW - 0.015, wingW + 0.015, ax));
  col = mix(shaftCol, col, smoothstep(shaftW - 0.015, shaftW + 0.015, ax));

  // Tall vertical chrome truss rails between zones
  float railInner = exp(-abs(ax - shaftW) * 52.0);
  float railOuter = exp(-abs(ax - wingW) * 48.0);
  col += tint * (railInner * 0.92 + railOuter * 0.68);

  // Iconic horizontal center LED bridge + anamorphic flare streaks spanning the shaft
  float bridgeMask = 1.0 - smoothstep(wingW - 0.02, wingW + 0.05, ax);
  float bridgePulse = 0.65 + 0.35 * sin(t * 1.8) + 0.45 * bass;
  float bridgeCore = exp(-ay * 58.0);
  float bridgeHalo = exp(-ay * 10.0) * 0.35;
  col += tint * bridgeMask * (bridgeCore * 1.15 + bridgeHalo) * bridgePulse;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 108. RIG-109: CELOSÍA MULTI-ROMBO LED (Motion Array 281180 Scene 5)
 * Complex 4-way mirrored diamond mandala housing twin flanking diamonds, twin inner eyes & 4 diagonal LED fan grids.
 */
const SHADER_RIG_MULTI_DIAMOND = `${COMMON_GLSL_HEADER}

float diaGlow108(vec2 q, float r, float w) {
  float d = abs((q.x + q.y) - r);
  return (1.0 - smoothstep(w, w + 0.014, d)) + exp(-d * 24.0) * 0.38;
}

void main() {
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 p = (vUv - 0.5) * 2.0 * vec2(aspect, 1.0);
  p *= rot2D((uRotation - 0.5) * 0.35);

  float t = uTime * 0.67 + uEntropy * 0.31;
  float bass = clamp(uAudioFFT.x * 0.45 + uBeatPulse * 0.55, 0.0, 1.0);
  vec2 q = abs(p);

  vec3 tint = mix(vec3(0.95, 0.97, 1.0), proPalette(0.54 + uColorShift), 0.25);

  int lbm = resolveLineBeatMode(true);
  // Outer diagonal LED fan matrix
  float outerScale = 12.0 + uComplexity * 10.0;
  float fanCoord = (q.x + q.y) * outerScale * 0.5 - t * 1.25;
  float fanId = floor(fanCoord);
  float fanF = abs(fract(fanCoord) - 0.5);
  float wTube = 0.045 + uThickness * 0.065;
  float fanGlow = (1.0 - smoothstep(wTube, wTube + 0.016, fanF)) + exp(-fanF * 16.0) * 0.32;

  float mainR = 0.88 + uScale * 0.16;
  float insideMain = 1.0 - smoothstep(mainR - 0.01, mainR + 0.01, q.x + q.y);

  vec3 fanBase = (lbm == 2) ? beatAltColor(fanId) * 0.45 : vec3(0.035, 0.04, 0.048);
  vec3 fanTint = (lbm == 1) ? beatAltColor(fanId) : tint;
  vec3 col = fanBase + fanTint * fanGlow * (0.68 - 0.36 * insideMain) * (0.75 + 0.25 * bass);

  // Nested diamond architecture: large outer diamond, twin flanking diamonds, twin inner eyes
  float lineW = 0.010 + uThickness * 0.016;
  float dMain = diaGlow108(q, mainR, lineW * 1.3);
  float dSub = diaGlow108(abs(q - vec2(mainR * 0.52, 0.0)), mainR * 0.36, lineW);
  float dEye = diaGlow108(abs(q - vec2(mainR * 0.16, 0.0)), mainR * 0.14 + 0.02 * sin(t * 2.0), lineW * 0.85);
  float dTopPocket = diaGlow108(abs(q - vec2(0.0, mainR * 0.52)), mainR * 0.28, lineW * 0.9);

  float pulse = 0.82 + 0.28 * bass;
  col += tint * clamp(dMain + dSub * 0.9 + dEye * 0.95 + dTopPocket * 0.80, 0.0, 1.45) * pulse;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 109. RIG-110: PARRILLA TECHO & LOUVERS 3D (Companion Architectural Ceiling LED Array)
 * 3D perspective stage ceiling & reflective floor louvers crossed by traveling white LED batten chases.
 */
const SHADER_RIG_CEILING_TRUSS = `${COMMON_GLSL_HEADER}

void main() {
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 p = (vUv - 0.5) * 2.0 * vec2(aspect, 1.0);
  p *= rot2D((uRotation - 0.5) * 0.25);

  float t = uTime * 0.85 + uEntropy * 0.19;
  float bass = clamp(uAudioFFT.x * 0.45 + uBeatPulse * 0.55, 0.0, 1.0);

  vec3 tint = mix(vec3(0.94, 0.97, 1.0), proPalette(0.64 + uColorShift), 0.26);

  float ay = max(abs(p.y), 0.015);
  float z = (0.72 + uScale * 0.35) / ay;
  float xPlane = p.x * z;
  float fog = exp(-z * 0.12) * smoothstep(0.015, 0.12, abs(p.y));

  // Transverse white LED batten rows rushing toward camera
  float zScroll = z * 0.85 + t * 2.6;
  float rowId = floor(zScroll);
  float rowF = abs(fract(zScroll) - 0.5);
  float barW = 0.06 + uThickness * 0.08;
  float chase = exp(-abs(fract(rowId * 0.14 - t * 0.6) - 0.5) * 4.0);
  float batten = (1.0 - smoothstep(barW, barW + 0.02, rowF)) + exp(-rowF * 16.0) * 0.38;

  // Longitudinal brushed steel ceiling truss beams
  float trussCoord = xPlane * (1.2 + uComplexity * 1.4);
  float trussF = abs(fract(trussCoord) - 0.5);
  float beam = 1.0 - smoothstep(0.08, 0.12, trussF);

  int lbm = resolveLineBeatMode(true);
  vec3 rowBase = (lbm == 2) ? beatAltColor(rowId) * 0.46 : vec3(0.04, 0.044, 0.052);
  vec3 rowTint = (lbm == 1) ? beatAltColor(rowId) : tint;
  vec3 steel = rowBase + rowTint * batten * (0.40 + 0.80 * chase + 0.22 * bass);
  steel = mix(steel, vec3(0.02, 0.022, 0.028) + tint * 0.18, beam * 0.65);

  vec3 col = steel * fog + tint * exp(-abs(p.y) * 14.0) * (0.28 + 0.20 * bass);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 110. RIG-111: MURO HEXAGONAL & TUBOS LED (Companion Hexagonal Architectural LED Wall)
 * Beveled dark gunmetal hexagonal frames filled with alternating angled parallel white LED battens & wave chases.
 */
const SHADER_RIG_HEX_SHUTTER_WALL = `${COMMON_GLSL_HEADER}

void main() {
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 p = (vUv - 0.5) * 2.0 * vec2(aspect, 1.0);
  p *= rot2D((uRotation - 0.5) * 0.35);

  float t = uTime * 0.70 + uEntropy * 0.27;
  float bass = clamp(uAudioFFT.x * 0.45 + uBeatPulse * 0.55, 0.0, 1.0);

  vec3 tint = mix(vec3(0.95, 0.97, 1.0), proPalette(0.76 + uColorShift), 0.25);

  vec3 col = vec3(0.03, 0.034, 0.042);
  float wTube = 0.055 + uThickness * 0.075;
  float freq = 10.0 + uComplexity * 8.0;

  int lbm = resolveLineBeatMode(true);
  // 4 nested beveled architectural hexagon bays with alternating LED slat directions
  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    float rOuter = (1.15 - fi * 0.25) * (0.85 + uScale * 0.30);
    float rInner = rOuter - 0.22;
    float dOut = sdHexagon(p, rOuter);
    float dIn = sdHexagon(p, rInner);
    float bayMask = smoothstep(0.015, -0.01, dOut) * smoothstep(-0.01, 0.015, dIn);

    float angle = (mod(fi, 2.0) < 0.5) ? 0.5236 : -0.5236;
    vec2 rp = p * rot2D(angle);
    float ribId = floor(rp.x * freq * 0.5 - t * 0.9 * (1.0 - 2.0 * mod(fi, 2.0)));
    float ribF = abs(fract(rp.x * freq * 0.5 - t * 0.9 * (1.0 - 2.0 * mod(fi, 2.0))) - 0.5);
    float chase = 0.55 + 0.45 * sin(t * 2.2 - fi * 1.1 + ribId * 0.4);
    float ribLED = (1.0 - smoothstep(wTube, wTube + 0.018, ribF)) + exp(-ribF * 15.0) * 0.35;

    float rim = exp(-abs(dOut) * 42.0) * 0.85;
    vec3 bayBg = (lbm == 2) ? beatAltColor(fi + ribId) * 0.44 : vec3(0.038, 0.042, 0.052);
    vec3 bayTint = (lbm == 1) ? beatAltColor(fi + ribId) : tint;
    col = mix(col, bayBg + bayTint * ribLED * chase * (0.82 + 0.25 * bass), bayMask);
    col += ((lbm == 1) ? beatAltColor(fi) : tint) * rim;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 111. RIG-112: CRUZ MONOLITO & BASTIDOR LED (Companion Monumental X-Cross Architectural LED Truss)
 * 4-way symmetrical monumental X-cross steel truss filled with converging V-cascade white LED bars.
 */
const SHADER_RIG_CROSS_MONOLITH = `${COMMON_GLSL_HEADER}

void main() {
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 p = (vUv - 0.5) * 2.0 * vec2(aspect, 1.0);
  p *= rot2D((uRotation - 0.5) * 0.35);

  float t = uTime * 0.74 + uEntropy * 0.13;
  float bass = clamp(uAudioFFT.x * 0.45 + uBeatPulse * 0.55, 0.0, 1.0);

  vec3 tint = mix(vec3(0.96, 0.98, 1.0), proPalette(0.86 + uColorShift), 0.24);
  vec2 q = abs(p);

  // Monumental diagonal X-beam + axial + cross steel truss frame
  float diagDist = abs(q.x - q.y) * 0.70710678;
  float axisDist = min(q.x, q.y);
  float beamW = 0.055 + uScale * 0.035;

  int lbm = resolveLineBeatMode(true);
  // Converging V-cascade linear LED bars filling the 4 quadrants
  float ribFreq = 11.0 + uComplexity * 9.0;
  float chevCoord = max(q.x, q.y) * ribFreq * 0.5 - t * 1.5;
  float chevId = floor(chevCoord);
  float chevF = abs(fract(chevCoord) - 0.5);
  float barW = 0.05 + uThickness * 0.07;
  float wave = 0.50 + 0.50 * sin(chevId * 0.55 - t * 2.6);
  float ribLED = (1.0 - smoothstep(barW, barW + 0.018, chevF)) + exp(-chevF * 15.0) * 0.36;

  vec3 colBase = (lbm == 2) ? beatAltColor(chevId) * 0.44 : vec3(0.028, 0.032, 0.040);
  vec3 colTint = (lbm == 1) ? beatAltColor(chevId) : tint;
  vec3 col = colBase + colTint * ribLED * (0.32 + 0.36 * wave + 0.14 * bass);

  // Dark steel X-truss + white glowing edge rails
  float onX = 1.0 - smoothstep(beamW, beamW + 0.015, diagDist);
  float xEdge = exp(-abs(diagDist - beamW) * 48.0);
  float axisEdge = exp(-abs(axisDist - beamW * 0.55) * 44.0) * 0.55;

  col = mix(col, vec3(0.022, 0.025, 0.032), onX * 0.85);
  col += tint * (xEdge + axisEdge) * (0.55 + 0.20 * bass);
  col += tint * exp(-length(p) * 5.0) * (0.20 + 0.15 * bass);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK O (112..119) [SPK]: FIGURAS 3D COLOR, LÍNEAS 3D, PUNTOS DISCO Y SPARKS
// Inspirados en packs Pixabay: 369087, 1376, 31149, 6436, 220232 y 199583
// ============================================================================

/**
 * 112. SPK-113: FIGURAS 3D MULTICOLOR CALEIDOSCOPIO (Pixabay 369087)
 * Bloques 3D biselados, chevrones y prismas con bordes nítidos y colores vivos en simetría x4.
 */
const SHADER_SPK_COLOR_FACETS_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.24;
  float zoom = mix(1.0, 2.1, uScale);
  vec2 kp = abs(p) * zoom;

  float bass = uAudioFFT.x * 0.35 + uBeatPulse * 0.25;
  float twist = 0.25 * sin(t * 0.7) * uChaos;
  kp = kp * rot2D(twist);

  // Nueve anillos/facetas simétricas radiando desde un núcleo diamante negro
  vec3 col = vec3(0.0);
  float coreDiam = (kp.x + kp.y) * 0.7071;
  float insideCore = 1.0 - smoothstep(0.11, 0.16, coreDiam);

  vec2 gridUv = vec2(coreDiam * (3.2 + uComplexity * 2.2) - t * 1.15, atan(kp.y, kp.x) / (PI * 0.5) * 3.0);
  vec2 cellId = floor(gridUv);
  vec2 f = fract(gridUv) - 0.5;

  // Biselado 3D real por normales de estudio con aristas iluminadas
  float bevelX = 0.44 - abs(f.x);
  float bevelY = 0.44 - abs(f.y);
  float dFacet = max(-bevelX, -bevelY);
  vec2 fGrad = sign(f) * smoothstep(0.0, 0.16, abs(f));
  float facetSeed = hash21(cellId + vec2(3.1, 7.7));
  vec3 faceCol = proPalette(fract(facetSeed * 0.75 + cellId.x * 0.14 + t * 0.08));
  vec3 faceAcc = proPalette(fract(facetSeed * 0.75 + 0.45 + t * 0.08));
  col = shadeBevelShape(dFacet, fGrad, 0.11, faceCol, faceAcc, 0.85) * (1.0 - insideCore);

  // Capa frontal de chevrones 3D biselados con sombra de contacto sobre el fondo de facetas
  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    float z = fract(fi * 0.25 + t * 0.32);
    float rad = 0.14 + z * (1.35 + 0.12 * bass);
    vec2 bp = kp - vec2(rad * 0.55);
    vec2 bSize = vec2(0.12 * (0.6 + z), 0.22 * (0.6 + z));
    float dBlk = sdRoundedBox(bp, bSize, 0.025);
    float dBlkSh = sdRoundedBox(bp - vec2(0.035, -0.045), bSize, 0.025);
    float fade = smoothstep(0.04, 0.18, z) * smoothstep(1.0, 0.80, z);
    float fillB = flatFill(dBlk);

    col *= (1.0 - smoothstep(0.06, -0.01, dBlkSh) * 0.58 * fade * (1.0 - fillB));
    vec3 bCol = proPalette(fract(fi * 0.27 + 0.52 + t * 0.10));
    vec3 bAcc = proPalette(fract(fi * 0.27 + 0.15 + t * 0.10));
    vec3 chevLit = shadeBevelShape(dBlk, vec2(bp.x, bp.y), 0.06, bCol, bAcc, 0.90);
    col = mix(col, chevLit, fillB * fade * 0.95);
    col += bAcc * flatStroke(dBlk, 0.008) * fade * 0.32;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 113. SPK-114: ARCOS Y LÍNEAS 3D ENTRELAZADAS (Pixabay 1376)
 * Arcos concéntricos 3D partidos con sombras suaves sobre plano oscuro mate girando a contratiempo.
 */
const SHADER_SPK_INTERLOCK_ARCS_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.34;
  float zoom = mix(0.72, 1.15, uScale);
  vec2 q = p * zoom;

  // Fondo estudio profundo con aura radial de paleta que llena todo el 16:9
  float r = length(q);
  float vign = exp(-dot(q, q) * 0.45);
  vec3 auraCol = mix(proPalette(0.18), proPalette(0.72), 0.5 + 0.5 * sin(t * 0.4 + r * 2.0));
  vec3 col = vec3(0.036, 0.042, 0.054) * (0.7 + 0.4 * vign) + auraCol * exp(-r * 1.4) * (0.14 + 0.10 * uBeatPulse);

  // 9 arcos toroidales 3D panorámicos con sombras limpias, filo neón y núcleo prismático
  const int RINGS = 9;
  vec2 sp = q - vec2(0.024, -0.032);
  float sR = length(sp);

  for (int s = 0; s < RINGS; s++) {
    float fs = float(s);
    float sRad = 0.14 + fs * 0.132;
    float sHalf = mix(0.024, 0.044, uThickness) * (1.0 + 0.10 * sin(t + fs));
    float sDir = (mod(fs, 2.0) < 0.5) ? 1.0 : -1.0;
    float sRot = t * (0.55 + fs * 0.13) * sDir + fs * 0.85;
    float sSeg = (mod(fs, 2.0) < 0.5) ? 2.0 : 3.0;
    float sSpan = 0.34 - uComplexity * 0.06;
    float sAng = fract((atan(sp.y, sp.x) + sRot) * sSeg / TAU);
    float sArc = 1.0 - smoothstep(0.0, 0.055, abs(sAng - 0.5) - sSpan);
    float sSh = (1.0 - smoothstep(-0.01, 0.035, abs(sR - sRad) - sHalf)) * sArc * 0.52;
    col *= (1.0 - sSh);
  }

  for (int i = 0; i < RINGS; i++) {
    float fi = float(i);
    float radius = 0.14 + fi * 0.132;
    float halfThick = mix(0.024, 0.044, uThickness) * (1.0 + 0.10 * sin(t + fi));

    float dir = (mod(fi, 2.0) < 0.5) ? 1.0 : -1.0;
    float rotA = t * (0.55 + fi * 0.13) * dir + fi * 0.85;
    float segCount = (mod(fi, 2.0) < 0.5) ? 2.0 : 3.0;
    float arcSpan = 0.34 - uComplexity * 0.06;

    float ang = fract((atan(q.y, q.x) + rotA) * segCount / TAU);
    float dRad = abs(r - radius) - halfThick;
    float radMask = flatFill(dRad);
    float angMask = 1.0 - smoothstep(0.0, 0.015, abs(ang - 0.5) - arcSpan);
    float segMask = radMask * angMask;

    float tubeSigned = clamp((r - radius) / max(halfThick, 0.005), -1.0, 1.0);
    float tubeZ = sqrt(max(1.0 - tubeSigned * tubeSigned, 0.0001));
    vec2 rDir = q / max(r, 0.0001);
    vec3 arcN = normalize(vec3(rDir * tubeSigned, tubeZ));
    float arcDiff = 0.30 + 0.70 * max(dot(arcN, normalize(vec3(-0.52, 0.72, 0.82))), 0.0);
    float arcSpec = pow(max(dot(arcN, normalize(vec3(-0.32, 0.52, 0.88))), 0.0001), 26.0) * 0.68;
    float arcFres = pow(max(1.0 - arcN.z, 0.0001), 2.2) * 0.38;

    vec3 arcCol = (i == 1)
      ? mix(proPalette(0.45), vec3(0.76, 0.82, 0.88), 0.55)
      : proPalette(fract(fi * 0.14 + 0.05));
    vec3 arcLit = arcCol * arcDiff + mix(arcCol, vec3(1.0), 0.52) * arcSpec + arcCol * arcFres;
    vec3 neonRim = renderNeonTube(dRad, 0.0045, arcCol) * angMask * (0.45 + 0.25 * uBeatPulse);

    col = mix(col, arcLit, segMask * 0.96) + neonRim;
  }

  // Núcleo central luminoso sutil integrando el anillo interior
  col += proPalette(0.68) * exp(-r * 8.5) * (0.48 + 0.24 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 114. SPK-115: TÚNEL DE PUNTOS DISCO 3D (Pixabay 31149)
 * Anillos profundos de puntos LED brillantes volando hacia cámara con ciclo continuo de color.
 */
const SHADER_SPK_DISCO_DOT_TUNNEL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.34;
  float r = length(p);
  float a = atan(p.y, p.x);

  // Haces de luz disco suaves irradiando desde el fondo
  float shafts = pow(max(0.5 + 0.5 * cos(a * 6.0 - t * 0.7), 0.0001), 4.0) * exp(-r * 1.2) * 0.26;
  vec3 col = proPalette(fract(t * 0.08 + 0.35)) * shafts;

  const int RINGS = 18;
  float dotsPerRing = floor(20.0 + uComplexity * 20.0);
  float dotBaseSize = mix(0.006, 0.017, uThickness) * mix(0.85, 1.32, uScale);
  float bass = uAudioFFT.x * 0.28 + uBeatPulse * 0.22;

  for (int i = 0; i < RINGS; i++) {
    float fi = float(i);
    float z = fract(fi / float(RINGS) + t * 0.26);
    float ringR = 0.040 * exp(z * 3.45) * mix(0.85, 1.25, uScale);

    float twist = sin(t * 0.45 + z * 3.2) * (0.12 + uChaos * 0.20) + mod(fi, 2.0) * (PI / dotsPerRing);
    float aOff = a + twist;
    float sector = TAU / dotsPerRing;
    float dotIdx = floor((aOff + PI) / sector + 0.5);
    float centerA = dotIdx * sector - PI - twist;
    vec2 dotPos = vec2(cos(centerA), sin(centerA)) * ringR;

    vec2 dp = p - dotPos;
    float dDot = length(dp);
    float sz = dotBaseSize * (0.32 + 1.95 * z) * (1.0 + 0.18 * bass);
    float pearl = smoothstep(sz * 1.10, sz * 0.25, dDot);
    float specSpot = smoothstep(sz * 0.45, 0.0, length(dp - vec2(-sz * 0.24, sz * 0.24))) * 0.55;
    float halo = exp(-dDot / max(sz * 2.4, 0.003)) * 0.48;
    float fade = smoothstep(0.03, 0.22, z) * smoothstep(1.0, 0.85, z);

    vec3 dotCol = proPalette(fract(z * 0.42 + t * 0.10 + dotIdx * 0.03));
    col += (dotCol * (pearl + halo) + mix(dotCol, vec3(1.0), 0.6) * specSpot) * fade;
  }

  float outerWash = smoothstep(0.32, 1.12, r) * 0.14;
  col += proPalette(fract(t * 0.10)) * outerWash;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SPK_CONFETTI_BOKEH_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.30;

  // Fondo cálido de luz escénica diagonal sin cortes de celda
  float stageGlow = 0.5 + 0.5 * sin(p.x * 1.6 - p.y * 1.2 - t * 0.85);
  vec3 col = mix(proPalette(0.62), proPalette(0.18), stageGlow) * 0.09 * exp(-dot(p, p) * 0.38);

  const int LAYERS = 4;
  float density = mix(2.2, 4.6, uScale);

  for (int l = 0; l < LAYERS; l++) {
    float fl = float(l);
    float depth = fl / float(LAYERS - 1);
    float planeScale = mix(1.5, 3.6, depth) * (density / 3.2);
    float angle = 0.24 * sin(t * 0.32 + fl * 0.9) + fl * 0.48;
    vec2 drift = vec2(t * (0.38 - depth * 0.14), sin(t * 0.28 + fl * 1.4) * 0.32 - t * 0.12);
    vec2 lp = (p * rot2D(angle) + drift) * planeScale;

    vec2 baseCid = floor(lp);
    vec2 f = fract(lp) - 0.5;
    float dofBlur = abs(depth - 0.40);
    float rad = mix(0.14, 0.42, dofBlur * 1.35) * mix(0.75, 1.25, uThickness);

    // Bucle 3x3 completo de vecinos: elimina al 100% las líneas rectas negras entre celdas
    for (int dy = -1; dy <= 1; dy++) {
      for (int dx = -1; dx <= 1; dx++) {
        vec2 cellOffset = vec2(float(dx), float(dy));
        vec2 cid = baseCid + cellOffset;
        float h1 = hash21(cid + vec2(fl * 13.7, 5.3));
        if (h1 > (0.42 - uComplexity * 0.20)) {
          float h2 = hash21(cid * 1.7 + vec2(9.1, fl * 21.3));
          vec2 jitter = (vec2(h1, h2) - 0.5) * 0.72;
          vec2 dp = (f - cellOffset) - jitter;
          float dist = length(dp);
          if (dist < rad + 0.22) {
            float softOrb = smoothstep(rad + 0.10 * dofBlur, max(rad * 0.25, 0.01), dist);
            float bokehRim = exp(-abs(dist - rad * 0.72) * (24.0 - 10.0 * dofBlur)) * 0.28;
            float twinkle = 0.50 + 0.50 * sin(t * 2.8 + h2 * TAU);
            float pinGlint = exp(-dist * dist * (55.0 - 25.0 * dofBlur)) * twinkle * 0.75;

            float waveGate = 0.48 + 0.52 * sin(p.x * 1.8 - p.y * 1.3 - t + fl);
            vec3 pCol = proPalette(fract(h2 * 1.15 + fl * 0.16 + t * 0.04));
            col += pCol * (softOrb * 0.42 + bokehRim + pinGlint) * waveGate * mix(0.88, 0.48, depth);
          }
        }
      }
    }
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SPK_SPIRAL_EMBER_RING = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.38;
  float r = length(p) / mix(0.85, 1.32, uScale);
  float a = atan(p.y, p.x);

  float coreR = 0.18;
  float outsideCore = smoothstep(coreR * 0.85, coreR * 1.18, r);
  float outerFade = smoothstep(1.38, 0.34, r);

  // Corona luminosa central con crecientes incandescentes
  float crescent = pow(max(0.5 + 0.5 * cos(a * 2.0 - t * 1.9), 0.0001), 3.0);
  float ringBand = exp(-pow(max(abs(r - coreR), 0.0) * 16.0, 1.4));
  vec3 cHot = proPalette(0.14);
  vec3 cEmber = proPalette(0.70);
  vec3 col = mix(cEmber, cHot, 0.65) * ringBand * (0.48 + 0.75 * crescent);

  // Brazos espirales de plasma modulados con FBM
  float spiralTwist = 2.5 + uComplexity * 2.6;
  float logR = log(max(r, 0.05));
  float spiralAng = a - logR * spiralTwist - t * 1.45;
  float arms = 3.0 + floor(uComplexity * 4.0);
  float armEnv = pow(max(0.5 + 0.5 * cos(spiralAng * arms), 0.0001), 1.8);
  float plasmaStream = proFbm(vec2(logR * 5.2 - t * 1.8, spiralAng * 3.0)) * armEnv;
  col += mix(cEmber, cHot, 0.45) * plasmaStream * outsideCore * outerFade * 0.75;

  // Micro-chispas acotadas dentro de cada celda sin recortes en bordes
  vec3 sparks = vec3(0.0);
  for (int k = 0; k < 2; k++) {
    float fk = float(k);
    vec2 spCoord = vec2(logR * (14.0 + fk * 10.0) - t * (2.1 + fk * 0.7), (spiralAng / TAU) * (48.0 + fk * 32.0));
    vec2 spId = floor(spCoord);
    vec2 spF = fract(spCoord) - 0.5;
    float h = hash21(spId + vec2(fk * 19.3, 4.7));
    if (h > (0.42 - 0.20 * armEnv)) {
      vec2 off = (vec2(h, hash21(spId + 3.1)) - 0.5) * 0.36;
      float d = length(spF - off);
      float ptSz = mix(0.05, 0.14, uThickness) * (1.0 - fk * 0.25);
      float pt = smoothstep(ptSz, 0.01, d);
      float glow = exp(-d * 14.0) * smoothstep(0.45, 0.18, d) * 0.45;
      float radialHeat = smoothstep(1.05, coreR, r);
      vec3 cPt = mix(cEmber, cHot, radialHeat * 0.75 + h * 0.25);
      sparks += cPt * (pt + glow) * (0.28 + 0.72 * armEnv);
    }
  }

  col += sparks * outsideCore * outerFade;
  col *= (1.0 + 0.22 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SPK_METEOR_V_WAVE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.38;
  float bass = uAudioFFT.x * 0.28 + uBeatPulse * 0.24;

  // Cielo profundo estelar con gradiente cósmico
  vec3 cSky = mix(vec3(0.008, 0.015, 0.042), proPalette(0.64) * 0.16, smoothstep(1.25, 0.0, length(p)));
  vec3 col = cSky;

  vec2 starCell = floor(p * 20.0);
  vec2 starF = fract(p * 20.0) - 0.5;
  float sh = hash21(starCell);
  if (sh > 0.72) {
    float sd = length(starF - (vec2(sh, fract(sh * 13.7)) - 0.5) * 0.48);
    float tw = 0.45 + 0.55 * sin(t * 2.8 + sh * TAU);
    col += vec3(0.75, 0.86, 1.0) * exp(-sd * 22.0) * tw * 0.48;
  }

  // Ríos de cometas curvos simétricos convergiendo al centro
  vec2 symP = vec2(abs(p.x), p.y + 0.03);
  float curveA = symP.x * mix(0.42, 0.65, uScale * 0.5 + 0.25) + 0.06 * sin(symP.x * 4.5 - t * 2.4);
  float curveB = -symP.x * mix(0.36, 0.56, uScale * 0.5 + 0.25) - 0.05 * cos(symP.x * 4.0 - t * 2.0);
  float dTop = abs(symP.y - curveA);
  float dBot = abs(symP.y - curveB);

  float bandW = mix(0.05, 0.11, uThickness) * (1.0 + symP.x * 0.3);
  float inTop = exp(-dTop / max(bandW * 0.55, 0.005));
  float inBot = exp(-dBot / max(bandW * 0.72, 0.005)) * 0.62;
  float wakeNoise = proFbm(vec2(symP.x * 6.0 + t * 2.6, symP.y * 8.0));

  // Micro-estelas de partículas rápidas sobre las corrientes
  vec2 dustUv = vec2(symP.x * 28.0 + t * 5.2, (symP.y - curveA) * 34.0);
  vec2 dId = floor(dustUv);
  vec2 dF = fract(dustUv) - 0.5;
  float dh = hash21(dId);
  float streak = smoothstep(0.18, 0.02, abs(dF.y)) * smoothstep(0.42, 0.05, abs(dF.x)) * step(0.45, dh);

  vec3 cStreamA = proPalette(fract(0.28 + symP.x * 0.22 + t * 0.05));
  vec3 cStreamB = proPalette(0.64);
  col += mix(cStreamB, cStreamA, 0.68) * (inTop * (0.35 + 0.65 * wakeNoise + streak * 0.85) + inBot * (0.28 + 0.55 * wakeNoise));

  // Destello anamórfico + estrella en el punto de colisión
  vec2 apexP = p + vec2(0.0, 0.03);
  float apexR = length(apexP);
  float flareH = exp(-abs(apexP.y) * 52.0) * exp(-abs(apexP.x) * 2.2) * 0.65;
  float coreGlow = exp(-apexR * (6.8 - 1.8 * bass)) * 0.85;
  col += mix(cStreamA, vec3(0.90, 0.94, 1.0), 0.45) * (coreGlow + flareH);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SPK_INTERWEAVE_LINES_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  float zoom = mix(0.85, 1.42, uScale);
  vec2 q = p * zoom;

  vec3 col = proPalette(0.65) * 0.035 * exp(-dot(q, q) * 0.7);
  float bestZ = -99.0;
  float lineW = mix(0.010, 0.032, uThickness);
  float numRibbons = 5.0 + floor(uComplexity * 3.99);

  for (int i = 0; i < 8; i++) {
    float fi = float(i);
    if (fi >= numRibbons) break;

    float phase = fi * 0.785 + t * (0.62 + mod(fi, 2.0) * 0.26);
    float tilt = fi * (PI / 8.0) + sin(t * 0.36 + fi) * (0.26 + uChaos * 0.34);
    vec2 rp = q * rot2D(tilt);

    float ampY = 0.24 + 0.26 * cos(t * 0.44 + fi * 1.1);
    float freq = 2.2 + mod(fi, 3.0) * 0.6;
    float curveY = ampY * sin(rp.x * freq + phase);
    float curveZ = cos(rp.x * freq + phase);

    float d = abs(rp.y - curveY);
    float tubeFill = smoothstep(lineW * 1.15, lineW * 0.15, d);
    float specSheen = smoothstep(lineW * 0.42, 0.0, abs(rp.y - curveY - lineW * 0.24)) * 0.55;
    float glow = exp(-d / max(lineW * 2.5, 0.004)) * 0.46;
    float envX = smoothstep(1.38, 0.42, abs(rp.x));
    float pulse = 0.65 + 0.35 * sin(rp.x * 6.0 - t * 3.6 + fi * 1.7);

    float depthShade = mix(0.36, 1.05, curveZ * 0.5 + 0.5);
    vec3 baseRib = proPalette(fract(fi * 0.14 + 0.08 + t * 0.04));
    vec3 ribCol = (baseRib * (tubeFill + glow) + mix(baseRib, vec3(1.0), 0.55) * specSheen) * depthShade * pulse * envX;

    float occShadow = smoothstep(lineW * 3.8, lineW * 1.1, d) * envX;
    if (curveZ >= bestZ && tubeFill > 0.05) {
      col *= (1.0 - occShadow * 0.68);
      col = max(col, ribCol);
      bestZ = mix(bestZ, curveZ, tubeFill);
    } else {
      col += ribCol * (1.0 - occShadow * 0.25) * 0.78;
    }
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SPK_SPARK_FOUNTAIN_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.52;
  float bass = uAudioFFT.x * 0.30 + uBeatPulse * 0.25;
  vec3 col = vec3(0.0);

  // Suelo oscuro de escenario reflejando las 3 fuentes de fuego frío
  float floorMask = smoothstep(-0.80, -0.96, p.y);
  float spread = mix(0.62, 1.02, uScale);

  for (int n = 0; n < 3; n++) {
    float fn = float(n) - 1.0;
    vec2 origin = vec2(fn * spread * 0.72, -0.88);
    vec2 rel = p - origin;

    // 1) Penacho parabólico continuo en coordenadas locales del chorro (sin gotas gruesas)
    float localY = max(rel.y, 0.001);
    float jetSpread = 0.03 + 0.22 * pow(localY, 0.85) * mix(0.8, 1.3, uChaos * 0.6 + 0.3);
    float corePlume = exp(-abs(rel.x) / jetSpread) * exp(-localY * (1.15 - 0.25 * bass)) * step(0.0, rel.y);
    float sparksNoise = proFbm(vec2(rel.x * 26.0 / max(jetSpread * 4.5, 0.12), rel.y * 14.0 - t * 6.5 + fn * 5.0));
    vec3 cCore = mix(proPalette(0.14), vec3(1.0, 0.92, 0.72), 0.45);
    vec3 cTail = proPalette(0.72 + fn * 0.08);
    col += mix(cCore, cTail, clamp(localY * 0.85, 0.0, 1.0)) * corePlume * (0.45 + 0.85 * sparksNoise);

    // 2) Chispas balísticas ultrafinas tipo aguja (sin cabezas redondas tipo renacuajo)
    const int STREAKS = 18;
    float streakW = mix(0.0018, 0.0042, uThickness);
    for (int j = 0; j < STREAKS; j++) {
      float fj = float(j);
      float seed = hash21(vec2(fn * 23.0 + 5.0, fj * 13.7));
      float cycle = fract(t * (0.58 + seed * 0.32) + fj / float(STREAKS) + float(n) * 0.31);
      float vx = (seed - 0.5) * (0.72 + uChaos * 0.55) - fn * 0.08;
      float vy = (1.68 + 0.58 * fract(seed * 9.3) + 0.40 * bass) * mix(0.85, 1.15, uScale);
      float grav = 1.25;

      vec2 tip = origin + vec2(vx * cycle * 1.35, vy * cycle - 0.5 * grav * cycle * cycle * 1.70);
      float tailT = max(cycle - 0.095, 0.0);
      vec2 tail = origin + vec2(vx * tailT * 1.35, vy * tailT - 0.5 * grav * tailT * tailT * 1.70);

      float dSeg = sdSegment(p, tail, tip);
      float life = smoothstep(0.0, 0.06, cycle) * smoothstep(1.0, 0.42, cycle);
      float needle = exp(-dSeg / streakW) * life;

      vec3 spCol = mix(cCore, cTail, cycle * 0.72);
      col += spCol * needle * 0.65;
    }

    // Foco cálido de la boquilla + reflejo en el suelo del escenario
    col += cCore * exp(-length(rel) * 6.5) * (0.35 + 0.35 * bass);
    col += mix(cCore, cTail, 0.4) * exp(-abs(rel.x) * 4.5) * floorMask * 0.28;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

export const GENERATOR_SHADERS = [
  // BANK A (0..7) [GEO]: Orthographic 2D Geometry, Squares, Triangles & Polygons
  SHADER_KINETIC_SQUARES,
  SHADER_TRIANGLE_DELTAS,
  SHADER_PARALLEL_LINES,
  SHADER_POLYGON_MATRIX,
  SHADER_BAUHAUS_SHAPES,
  SHADER_ORTHO_ISOMETRIC,
  SHADER_TECH_VECTORS,
  SHADER_STROBE_BLOCKS,

  // BANK B (8..15) [KIN]: Dynamic Line Weights (Thin <-> Giant), L-to-R Sweeps & Kinetic Arrays
  SHADER_BREATHING_WEIGHTS,
  SHADER_LR_SCANNER,
  SHADER_ACCORDION_SHUTTERS,
  SHADER_PENDULUM_MATRIX,
  SHADER_SLIDING_MONOLITHS,
  SHADER_CHEVRON_LANES,
  SHADER_METRIC_SCANNER,
  SHADER_DATAMATICS_STREAMS,

  // BANK C (16..23) [FLT]: Pure Flat Vector Graphics (Zero Glow / Zero FX, Color & Stroke Morphing)
  SHADER_FLAT_COLOR_BANDS,
  SHADER_FLAT_MONDRIAN,
  SHADER_FLAT_STROKE_MORPHER,
  SHADER_FLAT_COLOR_STRIPES,
  SHADER_FLAT_POLY_STACK,
  SHADER_FLAT_CAPSULES,
  SHADER_FLAT_BOOLEAN_XOR,
  SHADER_FLAT_SYMBOL_MATRIX,

  // BANK D (24..31) [SPC]: Architectural Portals, Horizon Grids, Topography & Audio Geometry
  SHADER_POLYGON_PORTALS,
  SHADER_HYPER_LINES,
  SHADER_MOIRE_CIRCLES,
  SHADER_CONTOUR_TOPOGRAPHY,
  SHADER_RAYMARCH_MONOLITH,
  SHADER_VORONOI_NETWORK,
  SHADER_AUDIO_GEOMETRY,
  SHADER_VORTEX_SPIRAL,

  // BANK E (32..39) [MIN]: Minimalismo Cinemático, Arcos, Eclipses y Relojes
  SHADER_MIN_SEGMENTED_ARCS,
  SHADER_MIN_ECLIPSE,
  SHADER_MIN_METRONOME,
  SHADER_MIN_STAIRS,
  SHADER_MIN_DOT_WAVE,
  SHADER_MIN_ARCHES,
  SHADER_MIN_COLUMN_WAVE,
  SHADER_MIN_SECTOR_WHEEL,

  // BANK F (40..47) [MOT]: Coreografías de Escenario LED, Cortinas y Simetría
  SHADER_MOT_CURTAIN_REVEAL,
  SHADER_MOT_CORNER_FRAME,
  SHADER_MOT_WATERFALL,
  SHADER_MOT_EXPANDING_DIAMOND,
  SHADER_MOT_SYMMETRIC_HORIZON,
  SHADER_MOT_STAGE_CAROUSEL,
  SHADER_MOT_LASER_FAN,
  SHADER_MOT_CENTRAL_TOTEM,

  // BANK G (48..55) [PRO]: Studio Masterpieces (Full Color, 3D & Visual Lab)
  SHADER_PRO_LIQUID_SILK,
  SHADER_PRO_CUBE_CITY,
  SHADER_PRO_CHROME_VORTEX,
  SHADER_PRO_CRYSTAL_SHARDS,
  SHADER_PRO_PARTICLE_VORTEX,
  SHADER_PRO_NEON_LED_MATRIX,
  SHADER_PRO_POP_SWIRL,
  SHADER_PRO_CYBER_CORRIDOR,

  // BANK H (56..63) [HOLO]: Afterlife & Eric Prydz 3D Holograms
  SHADER_HOLO_PRYDZ_DNA,
  SHADER_HOLO_AFTERLIFE_PORTAL,
  SHADER_HOLO_CATHEDRAL_COLUMNS,
  SHADER_HOLO_ANYMA_CYBER_HEAD,
  SHADER_HOLO_STADIUM_LASERS,
  SHADER_HOLO_BLACK_HOLE,
  SHADER_HOLO_SPHERE_DOME,
  SHADER_HOLO_CYBER_HORIZON,

  // BANK I (64..71) [ART]: Pexels VJ Loops (Orgánico, Óptico, Nebulosas y High-Key)
  SHADER_ART_CAUSTIC_FILAMENTS,
  SHADER_ART_COSMIC_NEBULA,
  SHADER_ART_IRIDESCENT_BUBBLES,
  SHADER_ART_STAINED_MANDALA,
  SHADER_ART_REACTOR_CORE,
  SHADER_ART_WHITE_BRUTALIST,
  SHADER_ART_REFRACTIVE_LATTICE,
  SHADER_ART_OPART_STAR_ZOOM,

  // BANK J (72..79) [TUN]: 3D Looping Tunnels & Infinity Portals
  SHADER_TUN_PSYCHEDELIC_NEON,
  SHADER_TUN_FUTURISTIC_INFINITY,
  SHADER_TUN_HEX_CYBER_HONEYCOMB,
  SHADER_TUN_LIQUID_CHROME_WORMHOLE,
  SHADER_TUN_PRISM_TRIANGLE_LASER,
  SHADER_TUN_HYPERWARP_STREAKS,
  SHADER_TUN_OPART_TWIST_VORTEX,
  SHADER_TUN_NEON_RINGS_STADIUM,

  // BANK K (80..87) [OPT]: Hypnotic Optical Tunnels (Pexels 17320176 & Similar)
  SHADER_OPT_STAR_TUNNEL,
  SHADER_OPT_HYPERBOLIC_GRID,
  SHADER_OPT_POLYGON_MESH_VORTEX,
  SHADER_OPT_MOIRE_CONTOUR,
  SHADER_OPT_LOG_SPIRAL_3D,
  SHADER_OPT_ARMOR_GEAR_TUNNEL,
  SHADER_OPT_SUNBURST_SQUARE,
  SHADER_OPT_CIRCUIT_OCTAGON,

  // BANK L (88..95) [FLX]: Festival, Liminal, Bokeh & Chromatic Reflections (4K)
  SHADER_FLX_BRACKET_GODRAYS,
  SHADER_FLX_RIBBED_INDUSTRIAL,
  SHADER_FLX_NEON_WARP_CAPSULES,
  SHADER_FLX_LED_BEADS_TUNNEL,
  SHADER_FLX_BOKEH_CLOUD_VOID,
  SHADER_FLX_SILK_DIAMOND_CAUSTIC,
  SHADER_FLX_LIMINAL_CUBE_TORUS,
  SHADER_FLX_MIRROR_PRISM_MATRIX,

  // BANK M (96..103) [PIX]: Top Pixabay VJ Loops
  SHADER_PIX_SYNTHWAVE_CANYON,
  SHADER_PIX_BIO_VORONOI_TUNNEL,
  SHADER_PIX_NEON_TRI_CHAMBER,
  SHADER_PIX_MANDELBULB_CREST,
  SHADER_PIX_MARBLED_TORUS_KNOT,
  SHADER_PIX_GOLD_SPIRAL_GALAXY,
  SHADER_PIX_CRYSTAL_KALEIDO,
  SHADER_PIX_PENTAGON_LASER_TUNNEL,

  // BANK N (104..111) [RIG]: Stage Architectural LED Rig Pack (Motion Array 281180)
  SHADER_RIG_CHEVRON_VAULT,
  SHADER_RIG_DIAMOND_FANS,
  SHADER_RIG_SHUTTER_CORRIDOR,
  SHADER_RIG_WING_BRIDGE,
  SHADER_RIG_MULTI_DIAMOND,
  SHADER_RIG_CEILING_TRUSS,
  SHADER_RIG_HEX_SHUTTER_WALL,
  SHADER_RIG_CROSS_MONOLITH,

  // BANK O (112..119) [SPK]: 3D Color Shapes, Interlocking Lines, Disco Dots & Sparks (Pixabay)
  SHADER_SPK_COLOR_FACETS_3D,
  SHADER_SPK_INTERLOCK_ARCS_3D,
  SHADER_SPK_DISCO_DOT_TUNNEL,
  SHADER_SPK_CONFETTI_BOKEH_3D,
  SHADER_SPK_SPIRAL_EMBER_RING,
  SHADER_SPK_METEOR_V_WAVE,
  SHADER_SPK_INTERWEAVE_LINES_3D,
  SHADER_SPK_SPARK_FOUNTAIN_3D,

  // BANKS P..Y (120..199) [NEO, LAS, CYB, PRZ, DOT, STR, WAV, KLD, ARC, OPT2]: +80 Loops
  ...EXTRA_SHADERS_P_TO_T,
  ...EXTRA_SHADERS_U_TO_Y,
  // BANKS Z..AE (200..247) [REL, TNL, FLW, STG, DSC, VTX]: +48 Loops (Total 248)
  ...EXTRA_SHADERS_Z_TO_AB,
  ...EXTRA_SHADERS_AC_TO_AE,
  // MEGA-BANKS x16 (248..311) [HEX16, WLP16, TLK16, HYP16]: +64 Loops (Total 312)
  ...EXTRA_SHADERS_HEX_WLP,
  ...EXTRA_SHADERS_TLK_HYP,
  // MEGA-BANKS OLEADA 3 (312..375) [HUD16, EQ16, SCU16, STR16]: +64 Loops (Total 376)
  ...EXTRA_SHADERS_HUD_EQ,
  ...EXTRA_SHADERS_SCU_STR,
  // MEGA-BANKS OLEADA 4 (376..439) [MAP16, FER16, SAC16, GOB16]: +64 Loops (Total 440)
  ...EXTRA_SHADERS_MAP_FER,
  ...EXTRA_SHADERS_SAC_GOB,
  // MEGA-BANKS OLEADA 5 (440..503) [LAS16, COS16, ARC16, HYT16]: +64 Loops (Total 504)
  ...EXTRA_SHADERS_LAS_COS,
  ...EXTRA_SHADERS_ARC_HYT,
  // MEGA-BANKS OLEADA 6 (504..567) [AUD16, SPH16, POL16, ORG16]: +64 Loops (Total 568)
  ...EXTRA_SHADERS_AUD_SPH,
  ...EXTRA_SHADERS_POL_ORG,
  // MEGA-BANKS OLEADA 7 (568..631) [DSC16, DSP16, EDG16, PLX16]: +64 Loops (Total 632)
  ...EXTRA_SHADERS_DSC_DSP,
  ...EXTRA_SHADERS_EDG_PLX,
  // MEGA-BANKS OLEADA 8 (632..695) [WHT16, SYN16, DRK16, WRM16]: +64 Loops (Total 696)
  ...EXTRA_SHADERS_WHT_SYN,
  ...EXTRA_SHADERS_DRK_WRM,
  // MEGA-BANKS OLEADA 9 (696..759) [GMB16, FRX16, MCH16, SQR16]: +64 Loops (Total 760)
  ...EXTRA_SHADERS_GMB_FRX,
  ...EXTRA_SHADERS_MCH_SQR,
  // MEGA-BANKS OLEADA 10 (760..823) [ORB16, RBG16, EQX16, TUN16]: +64 Loops (Total 824)
  ...EXTRA_SHADERS_ORB_RBG,
  ...EXTRA_SHADERS_EQX_TUN,
  // MEGA-BANKS OLEADA 11 (824..887) [DKM16, TRC16, INT16, RAD16]: +64 Loops (Total 888)
  ...EXTRA_SHADERS_DKM_TRC,
  ...EXTRA_SHADERS_INT_RAD,
  // MEGA-BANKS OLEADA 12 (888..951) [FLX16, SPD16, LNG16, VJT16]: +64 Loops (Total 952)
  ...EXTRA_SHADERS_FLX_SPD,
  ...EXTRA_SHADERS_LNG_VJT,
  // MEGA-BANKS OLEADA 13 FINAL (952..1015) [LIQ16, CSM16, RDN16, CYB16]: +64 Loops (Total 1016)
  ...EXTRA_SHADERS_LIQ_CSM,
  ...EXTRA_SHADERS_RDN_CYB,
  // MEGA-BANKS OLEADA 14 (1016..1079) [LSR16, FRF16, SRF16, SCR16]: +64 Loops (Total 1080)
  ...EXTRA_SHADERS_LSR_FRF,
  ...EXTRA_SHADERS_SRF_SCR,
  // MEGA-BANKS OLEADA 15 (1080..1143) [HTN16, ELN16, CST16, GBO16]: +64 Loops (Total 1144)
  ...EXTRA_SHADERS_HTN_ELN,
  ...EXTRA_SHADERS_CST_GBO,
  // MEGA-BANKS OLEADAS 16..29 2000+ EDITION (1144..2039): +896 5-Star Loops (Total 2040)
  ...EXTRA_SHADERS_W16_W19,
  ...EXTRA_SHADERS_W20_W23,
  ...EXTRA_SHADERS_W24_W27,
  ...EXTRA_SHADERS_W28_W29
];

// Replace the 161 former 0–1★ slots in-place without shifting indices 0..1015
for (const [idStr, shaderSrc] of Object.entries(REPLACED_01_SHADERS)) {
  const idx = Number(idStr);
  if (idx >= 0 && idx < GENERATOR_SHADERS.length) {
    GENERATOR_SHADERS[idx] = shaderSrc;
  }
}
