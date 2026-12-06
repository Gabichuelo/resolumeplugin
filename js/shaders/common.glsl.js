/**
 * AETHER-VJ: Shared WebGL2 GLSL Mathematical Library (#version 300 es)
 * Includes:
 *   - Sub-pixel Anti-Aliased Flat Vector Primitives (fwidth SVG-grade crispness, Zero Glow)
 *   - Rigid Orthographic Non-Tunnel Coordinate Transform
 *   - Dynamic Line-Weight Engine (Morphing Thin 1px <-> Giant Monolith Bars)
 *   - Global Directional Sweep Engine (L->R, R->L, Ping-Pong, Center Split, Curtain Wipe)
 *   - Exact 2D Signed Distance Fields (Square, Triangle, Hexagon, Rhombus, Circle, Capsule)
 */

export const VERTEX_SHADER_SRC = `#version 300 es
precision highp float;

layout(location = 0) in vec2 aPosition;
out vec2 vUv;

void main() {
  vUv = aPosition * 0.5 + 0.5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;

export const COMMON_GLSL_HEADER = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

// Core Engine Uniforms
uniform vec2 uResolution;
uniform float uTime;            // Continuous phase-accumulated time
uniform float uRawTime;         // Wall-clock wrapped time (safe for 8+ hours)
uniform float uEntropy;         // Long-period drift seed for 8-hour non-repetition
uniform int uShapeMode;         // 0: AUTO, 1: SQUARES, 2: TRIANGLES, 3: HEXAGONS, 4: DIAMONDS, 5: LINES
uniform int uStyleMode;         // 0: NATIVE, 1: 100% FLAT (NO GLOW), 2: CRISP WIREFRAME, 3: HARD COLOR BLOCKS
uniform int uBgFillMode;        // 1: Colores Reales (Dentro/Fuera), 2: Líneas+Degradado Virtual, 3: Cuadros Sólidos, 4: Acuarela/Seda, 5: Negro Puro
uniform int uSweepMode;         // 0: OFF, 1: L->R, 2: R->L, 3: PING-PONG, 4: SPLIT, 5: CURTAIN WIPE
uniform int uWeightMode;        // 0: UNIFORM, 1: PULSE THIN<->THICK, 2: WAVE L->R, 3: ALT THIN/GIANT
uniform int uLineBeatMode;      // 0: OFF, 1: DARK BG + BICOLOR LINES/BEAT, 2: BICOLOR BG BANDS/BEAT, 3: HYBRID

// 8 Real-Time Macro Uniforms (Normalized 0.0 -> 1.0)
uniform float uSpeed;           // M1: Speed
uniform float uScale;           // M2: Scale / Grid Density
uniform float uComplexity;      // M3: Subdivisions / Layers / Sides
uniform float uThickness;       // M4: Line Weight (Thin <-> Giant)
uniform float uRotation;        // M5: Rigid Orientation / Angle
uniform float uChaos;           // M6: Sweep / Displacement Offset
uniform float uStrobe;          // M7: Strobe / Pulse (BPM synced)
uniform float uColorShift;      // M8: Color Shift
uniform float uColorPhase;      // Fase de color suavizada (anti-feria)

// BPM & Audio Uniforms
uniform float uBeatPhase;       // 0.0 -> 1.0 beat sawtooth
uniform float uBarPhase;        // 0.0 -> 1.0 4-beat bar phase
uniform float uBeatPulse;       // Exponential kick envelope
uniform vec3 uAudioFFT;         // x: Bass, y: Mid, z: High (0.0 -> 1.0)
uniform float uBeatsPerSec;     // Effective beats per second (BPM x multiplier / 60)
uniform int uSafeStrobe;        // 1 = Limit flashes to 3 per second (photosensitive safety)
uniform int uCalmColor;         // 1 = Anti-feria: rango armónico suave y cambios de color muy lentos

// Cosine Palette Coefficients (Interpolated in real time)
uniform vec3 uPalA;
uniform vec3 uPalB;
uniform vec3 uPalC;
uniform vec3 uPalD;

#define PI 3.14159265359
#define TAU 6.28318530718

mat2 rot2D(float a) {
  float s = sin(a);
  float c = cos(a);
  return mat2(c, -s, s, c);
}

float hash11(float p) {
  p = fract(p * 0.1031);
  p *= p + 33.33;
  p *= p + p;
  return fract(p);
}

float hash21(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec2 hash22(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy);
}

vec3 iqPalette(float t) {
  // Rango armónico rico con deriva ultra-lenta (uColorPhase), evitando tonos planos/monocromos o saltos de feria
  float localT = (uCalmColor == 1) ? (0.42 * sin(t * PI) + 0.50) : (t * 0.65);
  float shifted = fract(localT + uColorPhase * 0.65);
  vec3 col = clamp(uPalA + uPalB * cos(TAU * (uPalC * shifted + uPalD)), 0.0, 1.0);
  float luma = dot(col, vec3(0.299, 0.587, 0.114));
  return clamp(mix(vec3(luma), col, 1.15), 0.0, 1.0);
}

/**
 * Curated Designer Palette Evaluator for PRO bank:
 * Uses the full multi-tone palette richness without harsh strobing or narrow washout.
 */
vec3 proPalette(float t) {
  float shifted = fract(t * 0.65 + uColorPhase * 0.55);
  vec3 col = clamp(uPalA + uPalB * cos(TAU * (uPalC * shifted + uPalD)), 0.0, 1.0);
  float luma = dot(col, vec3(0.299, 0.587, 0.114));
  return clamp(mix(vec3(luma), col, 1.15), 0.0, 1.0);
}

/**
 * Studio Filmic Color Grading & Vibrance Boost for LED walls
 */
vec3 proGrade(vec3 col) {
  vec3 c = max(col, vec3(0.0));
  float luma = dot(c, vec3(0.299, 0.587, 0.114));
  c = max(mix(vec3(luma), c, 1.22), vec3(0.0));
  float peak = max(c.r, max(c.g, c.b));
  float targetPeak = (peak / (peak + 0.42)) * 0.94;
  c *= targetPeak / max(peak, 0.0001);
  // Soft rolloff on pure white / near-achromatic highlights to prevent club LED blinding glare
  float minC = min(c.r, min(c.g, c.b));
  float whiteness = smoothstep(0.50, 0.90, minC);
  c *= mix(1.0, 0.74, whiteness);
  float outLuma = dot(c, vec3(0.299, 0.587, 0.114));
  if (outLuma > 0.84) c *= 0.84 / max(outLuma, 0.0001);
  return clamp(c, 0.0, 0.92);
}

float proNoise2D(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float proFbm(vec2 p) {
  float val = 0.0;
  float amp = 0.5;
  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
  for (int i = 0; i < 4; i++) {
    val += amp * proNoise2D(p);
    p = rot * p * 2.02 + vec2(17.1, 31.7);
    amp *= 0.5;
  }
  return val;
}

// ============================================================================
// SUB-PIXEL ANTI-ALIASED FLAT VECTOR RENDERING (SVG / ILLUSTRATOR CRISPNESS)
// ============================================================================

/**
 * 100% Flat Matte Vector Fill (Zero Glow, 1px Hardware Derivative Anti-Aliasing)
 */
float flatFill(float sdfDist) {
  float aa = max(fwidth(sdfDist), 0.0015);
  return smoothstep(aa, -aa, sdfDist);
}

/**
 * 100% Flat Matte Vector Stroke of exact half-width w (Zero Glow, Crisp Edges)
 */
float flatStroke(float sdfDist, float halfWidth) {
  float d = abs(sdfDist) - halfWidth;
  float aa = max(fwidth(d), 0.0015);
  return smoothstep(aa, -aa, d);
}

/**
 * Hybrid Stroke helper that respects global uStyleMode:
 * - If uStyleMode == 1 (FLAT) or 2 (WIREFRAME): 100% flat crisp stroke with zero neon bloom!
 * - If uStyleMode == 3 (SOLID): fills the interior of the shape with solid flat color!
 * - If uStyleMode == 0 (NATIVE): crisp core + subtle neon aura
 */
float renderStrokeOrStyle(float signedDist, float width) {
  if (uStyleMode == 1 || uStyleMode == 2) {
    return flatStroke(signedDist, width);
  }
  if (uStyleMode == 3) {
    return flatFill(signedDist);
  }
  float core = flatStroke(signedDist, width * 0.85);
  float rim = exp(-max(abs(signedDist) - width * 0.85, 0.0) * 26.0) * 0.45;
  return clamp(core + rim, 0.0, 1.35);
}

/**
 * Vecteezy-style Architectural Line Triplet (Bold Solid + Pill-Dashed + Micro-Dotted)
 * When using angular alongCoord = atan(y, x) / TAU, pass integer dashFreq & dotFreq for seamless wrap.
 */
float renderTripletStroke(float signedDist, float alongCoord, float baseW, float gap, float dashFreq, float dotFreq) {
  if (uStyleMode == 3) {
    return flatFill(signedDist);
  }
  float solidCore = flatStroke(signedDist, baseW);
  float solidGlow = (uStyleMode == 0) ? exp(-max(abs(signedDist) - baseW, 0.0) * 34.0) * 0.28 : 0.0;

  // Middle pill-capped dashed echo (~48% thickness)
  float dDash = signedDist - gap;
  float dashW = max(baseW * 0.48, 0.0022);
  float dashPhase = fract(alongCoord * dashFreq);
  float dashSeg = smoothstep(0.06, 0.14, dashPhase) * (1.0 - smoothstep(0.56, 0.64, dashPhase));
  float dashed = flatStroke(dDash, dashW) * dashSeg;

  // Outer micro-dotted halo echo (~24% thickness)
  float dDot = signedDist - gap * 2.15;
  float dotW = max(baseW * 0.24, 0.0016);
  float dotPhase = fract(alongCoord * dotFreq);
  float dotSeg = smoothstep(0.18, 0.28, dotPhase) * (1.0 - smoothstep(0.36, 0.46, dotPhase));
  float dotted = flatStroke(dDot, dotW) * dotSeg;

  return clamp(solidCore + solidGlow + dashed * 0.85 + dotted * 0.68, 0.0, 1.25);
}

vec3 tripletHueColor(float depthLag) {
  float phase = fract(uTime * 0.038 + uColorPhase * 0.45 + depthLag);
  return proPalette(phase);
}

float beatSwapFactor() {
  float beatIdx = floor(uBarPhase * 4.0);
  float beatFrac = fract(uBarPhase * 4.0);
  float isOdd = mod(beatIdx, 2.0);
  float ramp = smoothstep(0.0, 0.14, beatFrac);
  return mix(1.0 - isOdd, isOdd, ramp);
}

int resolveLineBeatMode(bool isStudioRig) {
  if (uLineBeatMode == 0) return 0;
  if (uLineBeatMode == 1) return 1;
  if (uLineBeatMode == 2) return 2;
  if (isStudioRig) {
    return (mod(floor(uRawTime * 0.25), 2.0) < 0.5) ? 1 : 2;
  }
  return (uBgFillMode == 5) ? 1 : 2;
}

vec3 beatAltColor(float laneIndex) {
  vec3 colA = proPalette(0.12 + uColorShift);
  vec3 colB = proPalette(0.64 + uColorShift);
  float parity = mod(abs(floor(laneIndex)), 2.0);
  float swapT = beatSwapFactor();
  float mixT = mix(parity, 1.0 - parity, swapT);
  return mix(colA, colB, mixT);
}

// Exact 2D Signed Distance Fields (Inigo Quilez)
float sdCircle(vec2 p, float r) {
  return length(p) - r;
}

float sdBox2D(vec2 p, vec2 b) {
  vec2 d = abs(p) - b;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}

float sdRoundedBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
}

float sdSquare(vec2 p, float r) {
  vec2 d = abs(p) - vec2(r);
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}

float sdEquilateralTriangle(vec2 p, float r) {
  const float k = 1.73205080757;
  p.x = abs(p.x) - r;
  p.y = p.y + r / k;
  if (p.x + k * p.y > 0.0) {
    p = vec2(p.x - k * p.y, -k * p.x - p.y) / 2.0;
  }
  p.x -= clamp(p.x, -2.0 * r, 0.0);
  return -length(p) * sign(p.y);
}

float sdHexagon(vec2 p, float r) {
  const vec3 k = vec3(-0.866025404, 0.5, 0.577350269);
  p = abs(p);
  p -= 2.0 * min(dot(k.xy, p), 0.0) * k.xy;
  p -= vec2(clamp(p.x, -k.z * r, k.z * r), r);
  return length(p) * sign(p.y);
}

float sdDiamond(vec2 p, float r) {
  vec2 q = abs(p);
  return (q.x + q.y - r * 1.35) * 0.70710678;
}

float sdSegment(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a, ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 0.00001), 0.0, 1.0);
  return length(pa - ba * h);
}

float sdShape(vec2 p, float r, int defaultShape) {
  int mode = (uShapeMode > 0) ? uShapeMode : defaultShape;
  if (mode == 1) return sdSquare(p, r);
  if (mode == 2) return sdEquilateralTriangle(p, r * 1.12);
  if (mode == 3) return sdHexagon(p, r);
  if (mode == 4) return sdDiamond(p, r);
  if (mode == 5) return abs(p.y) - r * 0.35;
  return sdSquare(p, r);
}

float sdMorphSingle(vec2 p, float r, float idx) {
  int k = int(mod(floor(idx), 5.0));
  if (k == 0) return sdDiamond(p, r);
  if (k == 1) return sdEquilateralTriangle(p, r * 1.12);
  if (k == 2) return sdSquare(p, r);
  if (k == 3) return sdHexagon(p, r * 0.96);
  return sdCircle(p, r * 0.96);
}

/**
 * Progressive multi-shape morph: Diamond -> Triangle -> Square -> Hexagon -> Circle
 */
float sdMorphProg(vec2 p, float r, float phase) {
  if (uShapeMode > 0) return sdShape(p, r, uShapeMode);
  float idxA = floor(phase);
  float blend = smoothstep(0.58, 0.96, fract(phase));
  return mix(sdMorphSingle(p, r, idxA), sdMorphSingle(p, r, idxA + 1.0), blend);
}

/**
 * Glass Neon Tube renderer: chromatic tube glow without blinding white burnout
 */
vec3 renderNeonTube(float d, float w, vec3 col) {
  float stroke = flatStroke(d, w);
  float bloom = exp(-max(abs(d) - w, 0.0) * 18.0);
  float filament = flatStroke(d, max(w * 0.36, 0.0018));
  return col * (stroke * 0.88 + bloom * 0.42) + mix(col, vec3(0.95), 0.35) * filament * 0.45;
}

float bgMorphShapeSDF(vec2 p, vec2 aspectVec, float shapeIdx, float t) {
  int idx = int(mod(floor(shapeIdx), 6.0));
  float breath = 0.90 + 0.09 * sin(t * 0.42);
  if (idx == 0) {
    vec2 bp = p * rot2D(0.08 * sin(t * 0.40));
    return sdBox2D(bp, vec2(0.74 * aspectVec.x, 0.68) * breath);
  }
  if (idx == 1) {
    vec2 dp = p * rot2D(0.18 * sin(t * 0.35));
    return sdDiamond(dp, 0.72 * breath);
  }
  if (idx == 2) {
    vec2 hp = p * rot2D(t * 0.14);
    return sdHexagon(hp, 0.74 * breath);
  }
  if (idx == 3) {
    vec2 tp = p * rot2D(0.22 * sin(t * 0.32));
    return sdEquilateralTriangle(tp, 0.78 * breath);
  }
  if (idx == 4) {
    return sdCircle(p, 0.72 * breath);
  }
  vec2 sp = p * rot2D(0.35 * sin(t * 0.25));
  return abs(dot(sp, vec2(0.70710678, 0.70710678)) - 0.15 * sin(t * 0.45)) - 0.48 * breath;
}

/**
 * Studio Stage Finish for Classic Generators (0..47):
 * Soporta 5 fondos de diseño gráfico reales seleccionables (y rotables en Auto):
 *   1 = Colores Reales Sólidos (figura central que morphing automático: rectángulo, rombo, hexágono, triángulo, círculo y banda diagonal)
 *   2 = Líneas Paralelas + Degradado Virtual direccional desde cada línea
 *   3 = Cuadros y Figuras Alternas en malla gráfica con degradado limpio
 *   4 = Acuarela / Seda fluida luminosa
 *   5 = Negro Puro LED con primer plano realzado
 */
vec3 proStageFinish(vec3 fg, vec2 uv) {
  vec2 aspectVec = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
  vec2 pCentered = (uv - 0.5) * 2.0 * aspectVec;
  int bgMode = (uBgFillMode >= 1 && uBgFillMode <= 5) ? uBgFillMode : 1;

  vec3 studioBg = vec3(0.0);

  if (bgMode == 1) {
    // 1. COLORES REALES (Figura dentro/fuera morfeando automáticamente cada ~10s)
    vec3 outerCol = proPalette(0.10) * (0.42 + 0.08 * sin(uTime * 0.22));
    float morphClock = uTime * 0.10 + uEntropy * 0.19;
    float idxA = floor(morphClock);
    float blend = smoothstep(0.70, 0.98, fract(morphClock));
    float dInner = mix(
      bgMorphShapeSDF(pCentered, aspectVec, idxA, uTime),
      bgMorphShapeSDF(pCentered, aspectVec, idxA + 1.0, uTime),
      blend
    );
    float insidePanel = flatFill(dInner);
    float panelRim = flatStroke(dInner, 0.012);
    float innerRing = flatStroke(dInner + 0.18, 0.007);
    vec3 innerCol = proPalette(0.52) * (0.56 + 0.10 * uBeatPulse);
    vec3 rimCol = proPalette(0.84) * 0.92;
    studioBg = mix(outerCol, innerCol, insidePanel)
             + rimCol * (panelRim * 0.55 + innerRing * 0.35);
  } else if (bgMode == 2) {
    // 2. LÍNEAS ARQUITECTÓNICAS + DEGRADADO VIRTUAL + RIELES TRIPLET (SÓLIDO + GUIONES + PUNTOS)
    float tiltA = floor(mod(uEntropy * 0.37, 3.0)) * 0.52 + 0.22 * sin(uTime * 0.14);
    vec2 lp = pCentered * rot2D(tiltA);
    float freq = mix(2.5, 6.5, uScale);
    float coord = lp.x * freq - uTime * 0.18;
    float lineId = floor(coord);
    float distLine = abs(fract(coord) - 0.5) * 2.0; // 0 en línea .. 1 en el centro
    float gradFromLine = pow(max(1.0 - distLine, 0.0001), 2.3);
    float alongCoord = lp.y * 0.85 - uTime * 0.14 * ((mod(lineId, 2.0) < 0.5) ? 1.0 : -1.0);
    float tripletMask = renderTripletStroke(distLine - 0.06, alongCoord, 0.025, 0.14, 3.0, 9.0);
    vec3 colLine = proPalette(0.16 + mod(abs(lineId), 3.0) * 0.24);
    vec3 colDeep = proPalette(0.62) * 0.22;
    float breathGain = 0.90 + 0.12 * uBeatPulse + 0.08 * sin(uTime * 0.45);
    if (resolveLineBeatMode(false) == 2) {
      vec3 bandAlt = beatAltColor(lineId);
      vec3 oppAlt = mix(vec3(1.0), beatAltColor(lineId + 1.0), 0.30);
      studioBg = (mix(bandAlt * 0.58, bandAlt * 0.85, gradFromLine) + oppAlt * tripletMask * 0.34) * breathGain;
    } else {
      studioBg = (mix(colDeep, colLine * 0.72, gradFromLine) + colLine * tripletMask * 0.28) * breathGain;
    }
  } else if (bgMode == 3) {
    // 3. CUADROS Y FIGURAS SÓLIDAS ALTERNAS CON COLORES REALES
    float gridN = floor(2.0 + uScale * 3.0);
    vec2 gUv = (uv - 0.5) * gridN;
    vec2 cid = floor(gUv + 0.5);
    vec2 f = fract(gUv + 0.5);
    vec2 fc = f - 0.5;
    float ch = hash21(cid);
    float toneStep = floor(ch * 3.0) / 3.0;
    vec3 cellCol = proPalette(0.12 + toneStep * 0.78);
    float cellGrad = mix(0.38, 0.74, f.y * 0.7 + f.x * 0.3);
    float tileType = mod(abs(cid.x + cid.y) + floor(uTime * 0.12), 3.0);
    float dTile = (tileType < 0.5)
      ? sdBox2D(fc, vec2(0.42))
      : ((tileType < 1.5) ? sdDiamond(fc, 0.38) : sdCircle(fc, 0.39));
    float tileFill = flatFill(dTile);
    float border = flatStroke(dTile, 0.016);
    vec3 tileBack = proPalette(0.08 + toneStep * 0.4) * 0.22;
    studioBg = mix(tileBack, cellCol * cellGrad, tileFill) + proPalette(0.88) * border * 0.34;
  } else if (bgMode == 4) {
    // 4. ACUARELA / SEDA FLUIDA
    vec2 p = uv - 0.5;
    float radial = exp(-dot(p, p) * 2.1);
    float flow = proFbm(uv * 2.1 + vec2(uTime * 0.045, -uTime * 0.035));
    float sweep = 0.5 + 0.5 * sin(uv.x * 2.4 - uv.y * 1.7 + uTime * 0.20 + flow * 2.2);
    vec3 bgA = proPalette(0.08 + flow * 0.24);
    vec3 bgB = proPalette(0.56 + sweep * 0.28);
    studioBg = mix(bgA, bgB, sweep) * (0.14 + 0.15 * radial + 0.04 * uBeatPulse);
  } else {
    // 5. NEGRO PURO LED
    studioBg = vec3(0.0);
  }

  if (uStyleMode == 2) {
    studioBg *= 0.28;
  }

  float fgLuma = clamp(max(fg.r, max(fg.g, fg.b)), 0.0, 1.0);
  float fgMask = smoothstep(0.02, 0.20, fgLuma);
  float specPop = pow(max(fgLuma, 0.0001), 2.2) * (0.14 + 0.08 * uBeatPulse);
  vec3 fgAccent = proPalette(0.76);
  vec3 fgBoost = fg * (1.06 + 0.06 * uBeatPulse) + fgAccent * specPop * 0.28;

  // En modo Colores Reales, dar un contraste extra al primer plano respecto al fondo sólido
  if (bgMode == 1) {
    fgBoost = mix(fgBoost, fgAccent * fgLuma * 1.25, 0.16);
  }

  vec3 comp = mix(studioBg * 0.85, fgBoost, fgMask);
  return proGrade(comp);
}

/**
 * DYNAMIC LINE WEIGHT ENGINE ("Líneas que se hacen grandes o finas suavemente")
 */
float computeDynamicWeight(vec2 p, float indexId, float minW, float maxW) {
  float baseT = uThickness;

  if (uWeightMode == 1) {
    // Smooth, hypnotic breathing between thin and thick (no rapid beat spasm)
    float breathe = 0.5 + 0.5 * sin(uTime * 0.75 + indexId * 0.65);
    baseT = clamp(uThickness * (0.20 + 1.35 * breathe) + uAudioFFT.x * 0.25, 0.02, 1.0);
  } else if (uWeightMode == 2) {
    // Smooth Left-to-Right thickness wave
    float waveLR = 0.5 + 0.5 * sin(p.x * 1.5 - uTime * 0.95 + indexId * 0.35);
    baseT = clamp(uThickness * (0.15 + 1.45 * waveLR), 0.015, 1.0);
  } else if (uWeightMode == 3) {
    // Smooth alternating odd/even thickness exchange
    float parity = mod(floor(abs(indexId)), 2.0);
    float altWave = 0.5 + 0.5 * sin(uTime * 0.65 + parity * PI);
    baseT = clamp(mix(0.08, 0.95, altWave) * (0.4 + uThickness * 0.9), 0.015, 1.0);
  }

  return mix(minW, maxW, baseT) * (1.0 + uAudioFFT.x * 0.35);
}

/**
 * GLOBAL DIRECTIONAL SWEEP ENGINE ("Barridos elegantes de L a R, R a L, Ping-Pong, Split")
 */
vec3 applyGlobalSweep(vec3 color) {
  if (uSweepMode == 0) return color;

  float x = vUv.x;
  float cycle = fract(uTime * 0.16);
  // Ciclo natural quita y pon (aparece con suavidad y se desvanece para no saturar nunca)
  float sweepDuty = smoothstep(0.28, 0.56, sin(uTime * 0.24 + uEntropy * 0.17));
  if (sweepDuty <= 0.005) return color;

  float scanPos = cycle;
  float wakeDist = 0.0;

  if (uSweepMode == 1) {
    scanPos = cycle;
    wakeDist = fract(scanPos - x);
  } else if (uSweepMode == 2) {
    scanPos = 1.0 - cycle;
    wakeDist = fract(x - scanPos);
  } else if (uSweepMode == 3) {
    float ping = 0.5 + 0.5 * sin(uTime * 0.32);
    scanPos = ping;
    wakeDist = abs(x - scanPos) * 1.8;
  } else if (uSweepMode == 4) {
    float distCenter = abs(x - 0.5) * 2.0;
    scanPos = cycle;
    wakeDist = fract(scanPos - distCenter);
  } else if (uSweepMode == 5) {
    float wipeGate = smoothstep(cycle - 0.03, cycle + 0.03, x);
    float flatBar = flatStroke(x - cycle, 0.005 + uThickness * 0.015);
    vec3 edgeCol = iqPalette(0.35) * flatBar * (0.45 * sweepDuty);
    return color * mix(1.0, 1.0 - wipeGate * 0.65, sweepDuty) + edgeCol;
  }

  float distToBeam = (uSweepMode == 4) ? abs(abs(x - 0.5) * 2.0 - scanPos) : abs(x - scanPos);
  float beamBar = (uStyleMode == 1)
    ? flatStroke(distToBeam, 0.004 + uThickness * 0.014)
    : (0.004 + uThickness * 0.012) / (distToBeam + 0.008);
  float trailEnvelope = smoothstep(0.75, 0.0, wakeDist);

  vec3 beamCol = iqPalette(0.35);
  return color * mix(1.0, 0.62 + 0.42 * trailEnvelope, sweepDuty) + beamCol * beamBar * (0.24 * sweepDuty);
}

// Ashima 2D Simplex Noise
vec3 mod289_3(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 mod289_2(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 permute3(vec3 x) { return mod289_3(((x * 34.0) + 1.0) * x); }

float snoise2D(vec2 v) {
  const vec4 C = vec4(0.2113248654, 0.3660254037, -0.5773502691, 0.0243902439);
  vec2 i  = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod289_2(i);
  vec3 p = permute3(permute3(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.792842914 - 0.8537347209 * (a0 * a0 + h * h);
  vec3 g;
  g.x  = a0.x  * x0.x  + h.x  * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

float fbm2D(vec2 p) {
  float val = 0.0;
  float amp = 0.5;
  mat2 rot = mat2(0.8, -0.6, 0.6, 0.8);
  for (int i = 0; i < 3; i++) {
    val += amp * snoise2D(p);
    p = rot * p * 2.03 + vec2(13.7, 7.3);
    amp *= 0.5;
  }
  return val;
}

vec2 transformOrthoCoords(vec2 uv) {
  vec2 p = (uv - 0.5) * 2.0;
  p.x *= uResolution.x / max(uResolution.y, 1.0);
  float angle = uRotation * PI;
  p *= rot2D(angle);
  return p;
}

vec2 transformMacroCoords(vec2 uv, out float radialDist) {
  vec2 p = (uv - 0.5) * 2.0;
  p.x *= uResolution.x / max(uResolution.y, 1.0);
  radialDist = length(p);
  float baseAngle = uRotation * PI;
  p *= rot2D(baseAngle);

  if (uChaos > 0.02) {
    float tChaos = uTime * 0.22 + uEntropy * 0.1;
    vec2 warp = vec2(
      snoise2D(p * (1.0 + uScale * 1.5) + vec2(tChaos, -tChaos * 0.7)),
      snoise2D(p * (1.0 + uScale * 1.5) + vec2(-tChaos * 0.8, tChaos + 19.3))
    );
    p += warp * (uChaos * 0.25);
  }
  return p;
}

float computeStrobeGain() {
  if (uStrobe <= 0.01) return 1.0;
  float freq = (uStrobe > 0.65) ? 4.0 : ((uStrobe > 0.35) ? 2.0 : 1.0);
  float depth = clamp(uStrobe * 1.15, 0.0, 1.0);
  if (uSafeStrobe == 1) {
    // Photosensitive safety: never exceed 3 hard flashes per second.
    // First halve the flashes per beat; if even 1 per beat is too fast, turn the flash into a soft pulse.
    if (freq * uBeatsPerSec > 3.0) freq = 2.0;
    if (freq * uBeatsPerSec > 3.0) freq = 1.0;
    if (freq * uBeatsPerSec > 3.0) depth *= 0.12;
  }
  float phase = fract(uBeatPhase * freq);
  float gate = smoothstep(0.65, 0.10, phase);
  return mix(1.0, gate * (1.0 + uBeatPulse * 0.65), depth);
}
`;
