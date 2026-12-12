/**
 * AETHER-VJ: Master A/B Crossfade, Ping-Pong Feedback & 6-Stage Post-FX Rack Shader
 * Engineered for Resolume Arena Luma/Alpha keying and 60 FPS GPU execution.
 */

export const FEEDBACK_COMPOSITE_SHADER_SRC = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uTexDeckA;
uniform sampler2D uTexDeckB;
uniform sampler2D uTexPrevFeedback;

uniform float uCrossfade;        // 0.0 = Deck A, 1.0 = Deck B
uniform float uFeedbackWet;      // 0.0 = Off, >0.0 = Trail intensity
uniform float uTime;
uniform float uBeatPulse;

// Capa de Vídeo / GIF / Cámara en directo (se mezcla ANTES del rack de efectos: le afectan trails, kaleido, glitch, 3D...)
uniform sampler2D uTexMedia;
uniform float uMediaMix;         // 0.0 = oculto .. 1.0 = opacidad total (incluye fundido de entrada/salida)
uniform int uMediaBlend;         // 0 Encima, 1 Pantalla, 2 Máscara, 3 Diferencia, 4 Mitad y mitad
uniform int uMediaFx;            // 0 Normal, 1 Bordes Neón, 2 Duotono Paleta, 3 Térmica, 4 Pop-Art, 5 Fantasma, 6 Pixel LED
uniform vec2 uMediaUvScale;      // Encaje Llenar / Encajar según proporción del vídeo
uniform int uMediaMirror;        // 1 = espejo horizontal
uniform float uMediaZoom;        // >1.0 = golpe de zoom con el bombo
uniform vec2 uMediaTexel;        // 1 / tamaño del vídeo en píxeles
uniform float uMediaAspect;      // ancho / alto del vídeo
uniform int uSignageTransMode;   // 0 Off, 1 Fade, 2 Zoom, 3 Slide, 4 Wipe L->R, 5 Iris
uniform vec2 uSignageTrans;      // x = progreso (0=visible .. 1=oculto), y = dir (-1=sale, +1=entra)
uniform vec3 uAudioFFT;
uniform vec3 uPalA;
uniform vec3 uPalB;
uniform vec3 uPalC;
uniform vec3 uPalD;

// Motor global de relleno panorámico anti-huecos negros (5 modos aleatorios por loop) + pupila de fuga en túneles
uniform vec2 uResolution;
uniform int uStageFillEnabled;
uniform int uStageFillAllowBg;
uniform int uStageFillModeA;
uniform int uStageFillModeB;
uniform float uTunnelPupilA;
uniform float uTunnelPupilB;
uniform float uStageFillForceA;
uniform float uStageFillForceB;

mat2 rot2D(float a) {
  float s = sin(a), c = cos(a);
  return mat2(c, -s, s, c);
}

vec3 cosPalette(float t) {
  return clamp(uPalA + uPalB * cos(6.28318530718 * (uPalC * t + uPalD)), 0.0, 1.0);
}

float lumaOf(vec3 c) {
  return dot(c, vec3(0.299, 0.587, 0.114));
}

vec4 sampleMediaRaw(vec2 muv) {
  // Vídeo/HTML subido sin voltear y con alfa premultiplicado (sin halos ni fondo blanco en PNG transparentes)
  vec4 p = texture(uTexMedia, vec2(muv.x, 1.0 - muv.y));
  vec3 straight = (p.a > 0.002) ? clamp(p.rgb / p.a, 0.0, 1.0) : vec3(0.0);
  return vec4(straight, p.a);
}

float sampleMediaLuma(vec2 muv) {
  vec4 s = sampleMediaRaw(muv);
  return lumaOf(s.rgb) * s.a;
}

vec3 heatRamp(float t) {
  t = clamp(t, 0.0, 1.0);
  vec3 c = mix(vec3(0.02, 0.0, 0.18), vec3(0.45, 0.0, 0.65), smoothstep(0.0, 0.25, t));
  c = mix(c, vec3(0.95, 0.10, 0.12), smoothstep(0.22, 0.5, t));
  c = mix(c, vec3(1.0, 0.75, 0.05), smoothstep(0.48, 0.78, t));
  c = mix(c, vec3(1.0, 1.0, 0.92), smoothstep(0.78, 1.0, t));
  return c;
}

// Devuelve rgb del vídeo/imagen con su efecto + alfa real (0 en transparencia PNG, fuera de encuadre o zonas oscuras en Fantasma)
vec4 sampleMediaFx(vec2 uv) {
  vec2 muv = (uv - 0.5) * uMediaUvScale / max(uMediaZoom, 0.5) + 0.5;
  if (uMediaMirror == 1) muv.x = 1.0 - muv.x;

  float transAlpha = 1.0;
  float tp = clamp(uSignageTrans.x, 0.0, 1.0);
  float tdir = uSignageTrans.y;
  float te = smoothstep(0.0, 1.0, tp);
  if (uSignageTransMode > 0 && tp > 0.001) {
    if (uSignageTransMode == 1) {
      // Fundido clásico S-curve
      transAlpha = 1.0 - te;
    } else if (uSignageTransMode == 2) {
      // Zoom suave (sale ampliando, entra acercándose desde lejos)
      float z = (tdir < 0.0) ? (1.0 + 0.14 * te) : (1.0 - 0.14 * te);
      muv = (muv - 0.5) / max(z, 0.2) + 0.5;
      transAlpha = 1.0 - te;
    } else if (uSignageTransMode == 3) {
      // Deslizar horizontal (sale hacia la izquierda, entra desde la derecha)
      muv.x += (tdir < 0.0) ? (te * 0.55) : (-te * 0.55);
      transAlpha = 1.0 - te * 0.85;
    } else if (uSignageTransMode == 4) {
      // Cortina / barrido lateral suave de izquierda a derecha
      float fe = 0.09;
      if (tdir < 0.0) {
        float edge = te * (1.0 + fe);
        transAlpha = smoothstep(edge - fe, edge, uv.x);
      } else {
        float rev = 1.0 - te;
        float edge = rev * (1.0 + fe);
        transAlpha = 1.0 - smoothstep(edge - fe, edge, uv.x);
      }
    } else if (uSignageTransMode == 5) {
      // Iris / apertura circular desde el centro
      float distC = length((uv - 0.5) * vec2(1.0, 0.72));
      float rad = (1.0 - te) * 0.72;
      transAlpha = 1.0 - smoothstep(rad - 0.09, rad + 0.02, distC);
    }
  }

  if (muv.x < 0.0 || muv.x > 1.0 || muv.y < 0.0 || muv.y > 1.0 || transAlpha <= 0.001) return vec4(0.0);

  if (uMediaFx == 6) {
    // PIXEL LED: rejilla de diodos redondos
    float cells = 64.0;
    vec2 grid = vec2(cells * uMediaAspect, cells);
    vec2 q = (floor(muv * grid) + 0.5) / grid;
    vec2 f = fract(muv * grid) - 0.5;
    float diode = smoothstep(0.5, 0.32, length(f));
    vec4 raw = sampleMediaRaw(q);
    return vec4(raw.rgb * 1.25 * diode, raw.a * transAlpha);
  }

  vec4 raw = sampleMediaRaw(muv);
  vec3 c = raw.rgb;
  float srcA = raw.a * transAlpha;
  float l = lumaOf(c);

  if (uMediaFx == 1) {
    // BORDES NEÓN (Sobel) con el color de la paleta
    vec2 t = uMediaTexel * 1.5;
    float tl = sampleMediaLuma(muv + vec2(-t.x, t.y));
    float tc = sampleMediaLuma(muv + vec2(0.0, t.y));
    float tr = sampleMediaLuma(muv + vec2(t.x, t.y));
    float ml = sampleMediaLuma(muv + vec2(-t.x, 0.0));
    float mr = sampleMediaLuma(muv + vec2(t.x, 0.0));
    float bl = sampleMediaLuma(muv + vec2(-t.x, -t.y));
    float bc = sampleMediaLuma(muv + vec2(0.0, -t.y));
    float br = sampleMediaLuma(muv + vec2(t.x, -t.y));
    float gx = -tl - 2.0 * ml - bl + tr + 2.0 * mr + br;
    float gy = -bl - 2.0 * bc - br + tl + 2.0 * tc + tr;
    float edge = smoothstep(0.08, 0.45, length(vec2(gx, gy)));
    vec3 neon = cosPalette(muv.y * 0.6 + uTime * 0.08) * (1.2 + uBeatPulse * 0.8);
    return vec4(neon * edge, edge * transAlpha);
  } else if (uMediaFx == 2) {
    // DUOTONO con la paleta activa
    vec3 dark = cosPalette(0.05 + uTime * 0.02) * 0.18;
    vec3 bright = cosPalette(0.55 + uTime * 0.02);
    return vec4(mix(dark, bright, smoothstep(0.06, 0.9, l)), srcA);
  } else if (uMediaFx == 3) {
    // CÁMARA TÉRMICA
    return vec4(heatRamp(l * (1.05 + uAudioFFT.x * 0.25)), srcA);
  } else if (uMediaFx == 4) {
    // POP-ART: posterizado + trama de puntos
    vec3 sat = mix(vec3(l), c, 1.8);
    vec3 post = floor(clamp(sat, 0.0, 1.0) * 4.0 + 0.5) / 4.0;
    vec2 dotGrid = fract(uv * vec2(90.0 * uMediaAspect, 90.0)) - 0.5;
    float dotMask = smoothstep(0.48, 0.30, length(dotGrid) / max(0.25, 1.15 - l));
    return vec4(mix(post * 0.55, post * 1.1, dotMask), srcA);
  } else if (uMediaFx == 5) {
    // FANTASMA: solo lo iluminado, teñido con la paleta y semitransparente
    float key = smoothstep(0.18, 0.75, l);
    vec3 ghost = cosPalette(0.35 + l * 0.4 + uTime * 0.05) * (0.6 + l);
    return vec4(ghost * key, key * 0.85 * srcA);
  }
  return vec4(c, srcA);
}

float detectLonelyCenter(sampler2D tex) {
  float xs[4] = float[4](0.06, 0.14, 0.86, 0.94);
  float ys[3] = float[3](0.24, 0.50, 0.76);
  float wingSum = 0.0;
  float wingMax = 0.0;
  float wingMin = 10.0;
  for (int ix = 0; ix < 4; ix++) {
    for (int iy = 0; iy < 3; iy++) {
      float lv = lumaOf(texture(tex, vec2(xs[ix], ys[iy])).rgb);
      wingSum += lv;
      wingMax = max(wingMax, lv);
      wingMin = min(wingMin, lv);
    }
  }
  float wingAvg = wingSum / 12.0;
  float wingContrast = wingMax - wingMin;

  float cxs[5] = float[5](0.32, 0.41, 0.50, 0.59, 0.68);
  float cys[3] = float[3](0.28, 0.50, 0.72);
  float centerMax = 0.0;
  for (int ix = 0; ix < 5; ix++) {
    for (int iy = 0; iy < 3; iy++) {
      float lv = lumaOf(texture(tex, vec2(cxs[ix], cys[iy])).rgb);
      centerMax = max(centerMax, lv);
    }
  }
  float flatWings = (1.0 - smoothstep(0.015, 0.045, wingContrast))
                  * (1.0 - smoothstep(0.030, 0.075, wingMax))
                  * (1.0 - smoothstep(0.020, 0.055, wingAvg));
  return smoothstep(0.03, 0.14, centerMax) * flatWings;
}

vec3 applyGlobalTunnelPupil(vec3 col, vec2 uv, float amount) {
  if (amount <= 0.01) return col;
  vec2 p = (uv - 0.5) * vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
  float r = length(p);
  float pupil = 1.0 - smoothstep(0.055, 0.108, r);
  vec3 outCol = col * mix(1.0, 1.0 - pupil * 0.93, amount);
  float rim = exp(-abs(r - 0.102) * 26.0) * (0.24 + 0.16 * uBeatPulse) * (1.0 - pupil * 0.72) * amount;
  outCol += cosPalette(0.45 + uTime * 0.03) * rim;
  return outCol;
}

vec3 buildStageColorBackdrop(vec2 uv, float aspect) {
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
  float dx = abs(uv.x - 0.5);
  float dy = abs(uv.y - 0.5);
  float rad = length(p);
  float ang = atan(p.y, p.x);

  vec3 colA = cosPalette(0.15 + uTime * 0.02);
  vec3 colB = cosPalette(0.64 + uTime * 0.02);

  // Haces de luz escénicos diagonales y horizontales en las bandas laterales
  float beam1 = 0.5 + 0.5 * cos(ang * 4.0 + uTime * 0.25);
  float beam2 = 0.5 + 0.5 * sin((p.x * 2.1 - abs(p.y) * 1.4) * 3.0 - uTime * 0.45);
  float wingFocus = smoothstep(0.14, 0.46, dx);
  float vignette = 1.0 - smoothstep(0.28, 1.35, rad);

  // Marco y anillos geométricos sutiles para dar profundidad sin competir con el centro
  float sideLine = 1.0 - smoothstep(0.002, 0.010, abs(dx - 0.39));
  float outerRing = 1.0 - smoothstep(0.002, 0.012, abs(rad - (0.64 + 0.03 * uBeatPulse)));
  float scanChev = smoothstep(0.55, 0.95, sin((dx * 16.0 - dy * 8.0) - uTime * 1.6)) * wingFocus;

  vec3 wash = mix(colA * 0.36, colB * 0.42, beam1 * 0.65 + beam2 * 0.35);
  wash *= (0.45 + 0.55 * wingFocus) * (0.42 + 0.58 * vignette);
  wash *= (0.85 + 0.25 * uBeatPulse + 0.18 * uAudioFFT.x);
  wash += mix(colB, colA, 0.5) * (sideLine * 0.22 + outerRing * 0.18 + scanChev * 0.14);

  // Mantener contraste oscuro para que la figura central destaque nítida
  float peak = max(wash.r, max(wash.g, wash.b));
  if (peak > 0.48) wash *= 0.48 / peak;
  return clamp(wash, 0.0, 0.48);
}

vec3 sampleMirrorCopy(sampler2D tex, vec2 uv, vec2 targetCenter, vec2 sampleScale, float signX, float signY) {
  vec2 rel = (uv - targetCenter) * sampleScale;
  rel.x *= signX;
  rel.y *= signY;
  vec2 suv = rel + 0.5;
  float edgeMask = smoothstep(0.02, 0.14, suv.x) * (1.0 - smoothstep(0.86, 0.98, suv.x))
                 * smoothstep(0.02, 0.14, suv.y) * (1.0 - smoothstep(0.86, 0.98, suv.y));
  if (edgeMask <= 0.001) return vec3(0.0);
  return texture(tex, clamp(suv, 0.002, 0.998)).rgb * edgeMask;
}

vec3 sampleDeckFramed(sampler2D tex, vec2 uv, int rawMode, float tunnelPupil, float forceFill) {
  vec3 base = applyGlobalTunnelPupil(texture(tex, uv).rgb, uv, tunnelPupil);
  if (uStageFillEnabled == 0) return base;
  if (forceFill < -0.5) return base;

  float lonely = (forceFill > 0.5) ? 1.0 : detectLonelyCenter(tex);
  if (lonely <= 0.005) return base;

  float aspect = uResolution.x / max(uResolution.y, 1.0);
  int mode = (uStageFillAllowBg == 0 && rawMode >= 3) ? (rawMode - 3) : rawMode;
  float dx = abs(uv.x - 0.5);
  float dy = abs(uv.y - 0.5);
  float signX = (uv.x < 0.5) ? -1.0 : 1.0;
  float signY = (uv.y < 0.5) ? -1.0 : 1.0;
  float centerSafe = 1.0 - smoothstep(0.04, 0.16, lumaOf(base));
  vec3 framed = base;

  if (mode == 0) {
    // Modo 0: Espejo 2 Lados anclado en los bordes exteriores (asoma la mitad sin solapar el centro)
    vec2 sideCenter = vec2((uv.x < 0.5) ? 0.0 : 1.0, 0.5);
    vec3 wingRaw = sampleMirrorCopy(tex, uv, sideCenter, vec2(1.05, 1.05), signX, 1.0);
    float sideFade = smoothstep(0.24, 0.36, dx) * centerSafe;
    vec3 palTint = mix(vec3(0.65), cosPalette(0.25 + uTime * 0.03), 0.75);
    vec3 wingCol = mix(wingRaw, wingRaw * palTint, 0.25) * sideFade * 0.88;
    framed = max(base, wingCol);
  } else if (mode == 1) {
    // Modo 1: Espejo 4 Esquinas anclado en las 4 esquinas exteriores (sin solapar el centro ni entre sí)
    vec2 quadCenter = vec2((uv.x < 0.5) ? 0.0 : 1.0, (uv.y < 0.5) ? 0.0 : 1.0);
    vec3 quadRaw = sampleMirrorCopy(tex, uv, quadCenter, vec2(1.18, 1.18), signX, signY);
    float quadFade = smoothstep(0.22, 0.35, dx) * smoothstep(0.10, 0.28, dy) * centerSafe;
    vec3 palTint = mix(vec3(0.60), cosPalette(0.52 + uTime * 0.03), 0.80);
    vec3 quadCol = mix(quadRaw, quadRaw * palTint, 0.28) * quadFade * 0.88;
    framed = max(base, quadCol);
  } else if (mode == 2) {
    // Modo 2: Espejo 2 Lados desde el borde exterior + Columnas LED laterales
    float breathe = 1.06 - 0.04 * uBeatPulse;
    vec2 sideCenter = vec2((uv.x < 0.5) ? 0.0 : 1.0, 0.5);
    vec3 wingRaw = sampleMirrorCopy(tex, uv, sideCenter, vec2(breathe, breathe), signX, 1.0);
    float sideFade = smoothstep(0.24, 0.36, dx) * centerSafe;
    vec3 wingCol = mix(wingRaw, wingRaw * cosPalette(0.38 + uTime * 0.025), 0.20) * sideFade * 0.85;

    float pillarMask = smoothstep(0.452, 0.478, dx);
    float innerBar = 1.0 - smoothstep(0.0015, 0.008, abs(dx - 0.445));
    float chev = 0.45 + 0.55 * smoothstep(0.15, 0.85, sin((uv.y * 18.0 - dx * 24.0) - uTime * 2.2));
    vec3 pillarCol = mix(cosPalette(0.14 + uTime * 0.03), cosPalette(0.72 + uTime * 0.03), chev);
    pillarCol *= (pillarMask * (0.45 + 0.55 * chev) + innerBar * 0.55) * (0.75 + 0.35 * uBeatPulse) * centerSafe;
    framed = max(base, max(wingCol, pillarCol));
  } else if (mode == 3) {
    // Modo 3: Relleno de Color Escénico detrás de la figura
    vec3 bg = buildStageColorBackdrop(uv, aspect);
    float fgPresence = smoothstep(0.08, 0.45, lumaOf(base));
    framed = max(base, bg * (1.0 - fgPresence * 0.65));
  } else {
    // Modo 4: Híbrido Espejo 4 Esquinas (asomando desde esquina) + Color Escénico + Escuadras LED
    vec2 quadCenter = vec2((uv.x < 0.5) ? 0.0 : 1.0, (uv.y < 0.5) ? 0.0 : 1.0);
    vec3 quadRaw = sampleMirrorCopy(tex, uv, quadCenter, vec2(1.24, 1.24), signX, signY);
    float quadFade = smoothstep(0.22, 0.35, dx) * smoothstep(0.10, 0.28, dy) * centerSafe;
    vec3 quadCol = mix(quadRaw, quadRaw * cosPalette(0.28 + uTime * 0.03), 0.26) * quadFade * 0.72;
    vec3 bg = buildStageColorBackdrop(uv, aspect) * 0.62;

    float cornerBox = (1.0 - smoothstep(0.002, 0.008, max(abs(dx - 0.46), max(0.0, 0.36 - dy))))
                    + (1.0 - smoothstep(0.002, 0.008, max(abs(dy - 0.45), max(0.0, 0.38 - dx))));
    vec3 bracketCol = cosPalette(0.82 + uTime * 0.03) * clamp(cornerBox, 0.0, 1.0) * (0.35 + 0.30 * uBeatPulse) * centerSafe;
    vec3 hybridFill = max(quadCol, bg) + bracketCol * 0.5;
    float fgPresence = smoothstep(0.08, 0.45, lumaOf(base));
    framed = max(base, hybridFill * (1.0 - fgPresence * 0.45));
  }

  return mix(base, framed, lonely);
}

void main() {
  // Smooth S-curve power-preserving crossfade between Deck A and Deck B
  float mixVal = smoothstep(0.0, 1.0, uCrossfade);

  vec3 colA = vec3(0.0);
  vec3 colB = vec3(0.0);

  if (mixVal < 0.999) {
    colA = sampleDeckFramed(uTexDeckA, vUv, uStageFillModeA, uTunnelPupilA, uStageFillForceA);
  }
  if (mixVal > 0.001) {
    colB = sampleDeckFramed(uTexDeckB, vUv, uStageFillModeB, uTunnelPupilB, uStageFillForceB);
  }

  // Constant-power crossfade boost at midpoint so brightness never dips during morphs
  float midBoost = 1.0 + 0.18 * sin(mixVal * 3.14159265);
  vec3 liveColor = mix(colA, colB, mixVal) * midBoost;

  // Capa de vídeo / GIF / cámara
  if (uMediaMix > 0.003) {
    vec4 m = sampleMediaFx(vUv);
    float a = clamp(uMediaMix * m.a, 0.0, 1.0);
    if (uMediaBlend == 1) {
      liveColor = mix(liveColor, 1.0 - (1.0 - clamp(liveColor, 0.0, 1.0)) * (1.0 - m.rgb), a);
    } else if (uMediaBlend == 2) {
      float maskL = smoothstep(0.08, 0.85, lumaOf(m.rgb));
      liveColor = mix(liveColor, liveColor * maskL * 1.7 + m.rgb * 0.08, a);
    } else if (uMediaBlend == 3) {
      liveColor = mix(liveColor, abs(liveColor - m.rgb), a);
    } else if (uMediaBlend == 4) {
      liveColor = mix(liveColor, max(liveColor, m.rgb) * 0.65 + min(liveColor, m.rgb) * 0.35, a);
    } else {
      liveColor = mix(liveColor, m.rgb, a);
    }
  }

  // Ping-Pong Feedback Delay / Trails with subtle zoom & vortex drift
  if (uFeedbackWet > 0.005) {
    vec2 centerUv = vUv - 0.5;
    float zoom = 0.988 - 0.006 * uBeatPulse;
    float spin = 0.004 * sin(uTime * 0.4);
    vec2 fbUv = (rot2D(spin) * centerUv) * zoom + 0.5;

    vec3 prevColor = texture(uTexPrevFeedback, clamp(fbUv, 0.001, 0.999)).rgb;
    // Slight chromatic decay on feedback trails
    prevColor *= vec3(0.96, 0.95, 0.98);

    float retention = clamp(uFeedbackWet * 0.92, 0.0, 0.93);
    liveColor = max(liveColor, prevColor * retention);
  }

  fragColor = vec4(clamp(liveColor, 0.0, 1.0), 1.0);
}
`;

export const POSTFX_RACK_SHADER_SRC = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uTexComposite;
uniform vec2 uResolution;
uniform float uTime;
uniform float uBeatPhase;
uniform float uBeatPulse;
uniform vec3 uAudioFFT;

// FX Rack Uniforms
uniform float uKaleidoWet;       // 0.0 -> 1.0
uniform float uKaleidoAxes;      // 2.0, 4.0, or 8.0
uniform float uRgbShiftWet;      // 0.0 -> 1.0
uniform float uGlitchWet;        // 0.0 -> 1.0
uniform float uPixelateWet;      // 0.0 -> 1.0

// Global 3D Live Effect Uniforms (applies to ANY of the 48 generators)
uniform int uEffect3DMode;       // 0 = 2D Normal, 1 = 3D Floating Tilt Plane, 2 = 3D Solid Extrusion, 3 = 3D Curved Cylinder
uniform float uEffect3DAmount;   // 0.0 -> 1.0 (3D tilt / depth / extrusion thickness)

// Dynamic DJ / Brand PNG Logo Overlay Uniforms
uniform sampler2D uTexLogo;
uniform float uLogoEnabled;      // 0.0 -> 1.0 (Smooth fade in/out)
uniform int uLogoFxMode;         // 0..11 (Clean, Pulse, 3D, Glitch, Stencil, ChromeSweep, GodRays, Fire, Laser, Glass, Holo, Sparks)
uniform int uLogoReveal;         // 0..5 (Always On, LightSweep, Zoom3D, Iris, GlitchIn, SparkFade)
uniform float uLogoScale;        // 0.15 -> 1.0
uniform float uLogoOpacity;      // 0.0 -> 1.0
uniform float uLogoBackdrop;     // 0.0 -> 1.0 (Dark readability shadow behind logo)
uniform float uLogoAspect;       // Logo width / height ratio
uniform int uLogoPos;            // 0 = Center, 1 = Top Booth, 2 = Bottom-Right Corner
uniform int uLogoTint;           // 0 = Original PNG Colors, 1 = Tint with Active Palette
uniform vec3 uLogoAccentCol;     // Active palette accent color for neon halo / tint

// Stage Screen Mapping (X/Y, Size, Keystone) & Multi-Slice LED Processor Uniforms
uniform vec2 uMapOffset;         // (-0.80 .. +0.80) X/Y Screen Position Offset
uniform vec2 uMapScale;          // (0.15 .. 1.50) X/Y Screen Width/Height Scale
uniform vec2 uMapKeystone;       // (-0.60 .. +0.60) X/Y Keystone Perspective Correction
uniform int uSliceMode;          // 0 = Full, 1 = Vertical Totems, 2 = DJ Booth + 2 Totems, 3 = Horiz Bands, 4 = LED Matrix
uniform int uSliceCount;         // 2 .. 6 slices
uniform float uSliceGap;         // 0.0 .. 0.18 black gap between slices
uniform int uSliceClone;         // 1 = Re-center visual inside each slice, 0 = Cut mask over full screen
uniform int uMapTestGrid;        // 1 = Show Calibration Test Card / Slice Borders
uniform int uCustomSliceCount;   // Active custom slice count (1..8)
uniform vec4 uCustomSliceRect[8];// (x, y_topLeft, w, h) in 0..1 UI coordinates
uniform int uSliceOutlineMode;   // 0..11 (Off, Neon, Chaser, Dual, BeatSeq, PingPong, Bass, Corners, Dashes, Wave, Spark, Mirror)
uniform float uSliceOutlineWidth;     // 0.05..1.0
uniform float uSliceOutlineIntensity; // 0.10..1.0
uniform float uOutlinePhase;          // JS-accumulated phase (no uTime whiplash)
uniform int uSliceOutlineColor;       // 0..4 (Palette, WhiteLED, DualBeat, Rainbow, PerSlice)
uniform int uSliceOutlineOnly;        // 1 = black background + only slice outlines
uniform float uBeatIndex;             // floor(totalBeats) for beat-stepped outlines

// Output Master (LED walls / projectors) & Photosensitive Safety
uniform float uMasterBright;     // 0.10 .. 1.00 master output brightness
uniform float uColorTemp;        // -1.0 cold .. 0 neutral .. +1.0 warm
uniform int uSafeStrobe;         // 1 = Strobe button limited to 3 flashes per second

// Live Performance Kill / Momentary Uniforms
uniform float uFlash;            // 0.0 or 1.0
uniform float uInvert;           // 0.0 or 1.0
uniform float uMonochrome;       // 0.0 or 1.0
uniform float uBlackout;         // 0.0 or 1.0
uniform float uStrobeBurst;      // 0.0 or 1.0

// Output Background Mode: 0 = Solid Black, 1 = Alpha / Luma Key Ready
uniform int uBgMode;

// Corner-pin (homografía pantalla → imagen) para proyector 1 (izq.) y proyector 2 (der.)
uniform int uCornerOn;
uniform mat3 uCornerH0;
uniform mat3 uCornerH1;

// Edge blending de 2 proyectores
uniform int uEdgeMode;           // 0 Apagado, 1 Dos proyectores en una ventana, 2 Izquierdo, 3 Derecho
uniform float uEdgeOverlap;      // Fracción del ancho de cada proyector que se solapa
uniform float uEdgeGamma;        // Gamma del proyector
uniform float uEdgeCurve;        // Suavidad de la rampa

// 4 máscaras negras rectangulares en coordenadas de pantalla (x, y desde arriba-izquierda, ancho, alto)
uniform vec4 uMaskRect[4];
uniform float uMaskFeather[4];

// Texto en pantalla con efectos
uniform sampler2D uTexText;
uniform float uTextEnabled;      // 0..1 fundido
uniform int uTextFx;             // 0..13
uniform int uTextReveal;         // 0..5 (Always On, LightSweep, Zoom3D, Iris, GlitchIn, SparkFade)
uniform float uTextScale;
uniform float uTextOpacity;
uniform float uTextBackdrop;
uniform float uTextAspect;       // ancho / alto de la textura de texto
uniform int uTextPos;            // 0 Centro, 1 Arriba, 2 Abajo
uniform int uTextColorMode;      // 0 Blanco, 1 Paleta, 2 Arcoíris
uniform float uTextScroll;       // desplazamiento acumulado del ticker

#define PI 3.14159265359
#define TAU 6.28318530718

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

mat3 rotX3D(float a) {
  float s = sin(a), c = cos(a);
  return mat3(1.0, 0.0, 0.0, 0.0, c, -s, 0.0, s, c);
}

mat3 rotY3D(float a) {
  float s = sin(a), c = cos(a);
  return mat3(c, 0.0, s, 0.0, 1.0, 0.0, -s, 0.0, c);
}

vec3 sampleCompositeLayer(vec2 sampleUv, float totalChroma, float glitchColorTear) {
  if (sampleUv.x < 0.002 || sampleUv.x > 0.998 || sampleUv.y < 0.002 || sampleUv.y > 0.998) {
    return vec3(0.0);
  }
  if (totalChroma > 0.002) {
    vec2 dir = sampleUv - 0.5;
    float radialFactor = 0.4 + length(dir) * 1.4;
    vec2 offset = dir * totalChroma * 0.065 * radialFactor + vec2(glitchColorTear, 0.0);
    float r = texture(uTexComposite, clamp(sampleUv + offset, 0.002, 0.998)).r;
    float g = texture(uTexComposite, clamp(sampleUv, 0.002, 0.998)).g;
    float b = texture(uTexComposite, clamp(sampleUv - offset, 0.002, 0.998)).b;
    return vec3(r, g, b);
  }
  return texture(uTexComposite, sampleUv).rgb;
}

vec4 sampleLogoRGBA(vec2 luv) {
  if (luv.x < 0.002 || luv.x > 0.998 || luv.y < 0.002 || luv.y > 0.998) {
    return vec4(0.0);
  }
  // Flip Y so HTML Image top-left matches screen top-left (unpremultiply for clean halo-free mipmaps)
  vec4 raw = texture(uTexLogo, vec2(luv.x, 1.0 - luv.y));
  raw.rgb = (raw.a > 0.002) ? clamp(raw.rgb / raw.a, 0.0, 1.0) : vec3(0.0);
  if (uLogoTint == 1) {
    float luma = dot(raw.rgb, vec3(0.299, 0.587, 0.114));
    raw.rgb = mix(uLogoAccentCol * 0.85, vec3(1.0), smoothstep(0.3, 0.95, luma));
  }
  return raw;
}

vec3 hueRainbow(float h) {
  return clamp(abs(mod(h * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0);
}

float pfxNoise2D(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float pfxFbm(vec2 p) {
  float val = 0.0;
  float amp = 0.5;
  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
  for (int i = 0; i < 3; i++) {
    val += amp * pfxNoise2D(p);
    p = rot * p * 2.03 + vec2(11.3, 19.7);
    amp *= 0.5;
  }
  return val;
}

vec3 chromeRamp(float t, vec3 accent) {
  float k = clamp(t, 0.0, 1.0);
  vec3 dark = accent * 0.16 + vec3(0.04, 0.05, 0.08);
  vec3 mid = mix(vec3(0.70, 0.76, 0.86), accent, 0.42);
  vec3 hot = vec3(1.0, 0.99, 0.96);
  vec3 c = mix(dark, mid, smoothstep(0.0, 0.52, k));
  return mix(c, hot, smoothstep(0.50, 0.96, k));
}

vec3 fireRamp(float t, vec3 accent) {
  float k = clamp(t, 0.0, 1.0);
  vec3 c = mix(vec3(0.18, 0.02, 0.0), mix(vec3(0.95, 0.22, 0.03), accent, 0.28), smoothstep(0.0, 0.42, k));
  c = mix(c, vec3(1.0, 0.68, 0.08), smoothstep(0.38, 0.78, k));
  return mix(c, vec3(1.0, 0.97, 0.86), smoothstep(0.76, 1.0, k));
}

float sparkField(vec2 uv, float time, float aspectScale) {
  float acc = 0.0;
  for (int l = 0; l < 2; l++) {
    float fl = float(l);
    vec2 sc = vec2(9.0 * aspectScale, 7.0) * (1.0 + fl * 0.55);
    vec2 g = uv * sc + vec2(sin(time * 0.6 + fl) * 0.5, -time * (1.4 + fl * 0.9));
    vec2 cid = floor(g);
    vec2 cf = fract(g) - 0.5;
    float rSeed = hash21(cid + fl * 31.7);
    vec2 jitter = (vec2(hash21(cid * 1.7 + 3.1), hash21(cid * 2.3 + 9.4)) - 0.5) * 0.62;
    float d = length((cf - jitter) * vec2(aspectScale * 0.35 + 0.65, 1.0));
    float twinkle = 0.45 + 0.55 * sin(time * 5.0 + rSeed * TAU);
    acc += exp(-d * 13.0) * step(0.58, rSeed) * twinkle;
  }
  return clamp(acc, 0.0, 1.5);
}

void applyOverlayReveal(int revMode, float time, inout vec2 uv, out float mask, out float edgeFlash) {
  mask = 1.0;
  edgeFlash = 0.0;
  if (revMode <= 0) return;

  // Ciclo cinematográfico (~11s): entrada 0..0.18, pausa visible 0.18..0.82, salida 0.82..0.95
  float cyc = fract(time * 0.09);
  float prog = 1.0;
  if (cyc < 0.18) {
    prog = smoothstep(0.0, 0.18, cyc);
  } else if (cyc > 0.82) {
    prog = 1.0 - smoothstep(0.82, 0.95, cyc);
  }

  if (prog >= 0.998) {
    mask = 1.0;
    edgeFlash = 0.0;
    return;
  }
  if (prog <= 0.002) {
    mask = 0.0;
    edgeFlash = 0.0;
    return;
  }

  if (revMode == 1) {
    // 1. BARRIDO LUZ DIAGONAL
    float coord = (uv.x + uv.y * 0.22) / 1.22;
    float thr = prog * 1.18 - 0.09;
    mask = smoothstep(thr + 0.08, thr - 0.08, coord);
    edgeFlash = exp(-abs(coord - thr) * 24.0) * sin(prog * PI);
  } else if (revMode == 2) {
    // 2. ZOOM 3D CINEMATOGRÁFICO
    float sc = mix(0.32, 1.0, prog);
    uv = (uv - 0.5) / max(sc, 0.15) + 0.5;
    mask = smoothstep(0.05, 0.55, prog);
    edgeFlash = (1.0 - prog) * 0.45;
  } else if (revMode == 3) {
    // 3. IRIS LÁSER CIRCULAR
    float dC = length(uv - 0.5);
    float rad = prog * 0.78;
    mask = smoothstep(rad + 0.06, rad - 0.04, dC);
    edgeFlash = exp(-abs(dC - rad) * 28.0) * sin(prog * PI);
  } else if (revMode == 4) {
    // 4. GLITCH ENTRADA DIGITAL
    float slot = floor(time * 22.0);
    float band = floor(uv.y * 14.0);
    float rnd = hash21(vec2(band, slot)) - 0.5;
    float glitchAmt = 1.0 - prog;
    uv.x += rnd * 0.24 * glitchAmt;
    mask = smoothstep(0.05, 0.85, prog + step(0.35, hash21(vec2(band * 1.7, slot))) * 0.25 * prog);
    edgeFlash = glitchAmt * 0.65;
  } else {
    // 5. POLVO / CHISPAS DISOLUCIÓN
    float n = pfxFbm(uv * 6.5 + vec2(0.0, -time * 0.35));
    float thr = mix(-0.12, 1.12, prog);
    mask = smoothstep(n - 0.08, n + 0.08, thr);
    edgeFlash = exp(-abs(n - thr) * 18.0) * sin(prog * PI) * 1.2;
  }
}

vec4 sampleTextRGBA(vec2 tuv) {
  if (tuv.x < 0.0 || tuv.x > 1.0 || tuv.y < 0.0 || tuv.y > 1.0) {
    return vec4(0.0);
  }
  vec4 raw = texture(uTexText, vec2(tuv.x, 1.0 - tuv.y));
  vec3 col = vec3(1.0);
  if (uTextColorMode == 1) {
    col = mix(uLogoAccentCol, vec3(1.0), 0.15);
  } else if (uTextColorMode == 2) {
    col = mix(hueRainbow(tuv.x * 0.8 - uTime * 0.05), vec3(1.0), 0.12);
  }
  return vec4(col * raw.a, raw.a);
}

// Ticker: la textura se repite con un hueco del 35% para que el texto entre por la derecha sin saltos
vec4 sampleTickerRGBA(vec2 tuv) {
  const float GAP = 0.35;
  float x = fract(tuv.x / (1.0 + GAP)) * (1.0 + GAP);
  if (x > 1.0) return vec4(0.0);
  return sampleTextRGBA(vec2(x, tuv.y));
}

float edgeRamp(float t) {
  t = clamp(t, 0.0, 1.0);
  float p = max(uEdgeCurve, 1.0);
  float f = (t < 0.5) ? 0.5 * pow(2.0 * t, p) : 1.0 - 0.5 * pow(2.0 * (1.0 - t), p);
  return pow(f, 1.0 / max(uEdgeGamma, 0.5));
}

vec2 cornerPinLocal(vec2 localUv, int projIdx, out bool valid) {
  // Coordenadas UI (y hacia abajo) para casar con el editor de esquinas
  vec3 q = (projIdx == 1 ? uCornerH1 : uCornerH0) * vec3(localUv.x, 1.0 - localUv.y, 1.0);
  valid = q.z > 0.0001;
  vec2 r = q.xy / max(q.z, 0.0001);
  return vec2(r.x, 1.0 - r.y);
}

void main() {
  if (uBlackout > 0.5) {
    fragColor = vec4(0.0, 0.0, 0.0, (uBgMode == 1) ? 0.0 : 1.0);
    return;
  }

  float aspect = uResolution.x / max(uResolution.y, 1.0);

  // -1. EDGE BLENDING (2 proyectores) + CORNER-PIN POR PROYECTOR
  vec2 localUv = vUv;
  int projIdx = 0;
  float projHalf = 0.0;
  if (uEdgeMode == 1) {
    projHalf = (vUv.x < 0.5) ? 0.0 : 1.0;
    projIdx = int(projHalf);
    localUv = vec2(fract(vUv.x * 2.0), vUv.y);
    if (vUv.x >= 0.999) localUv.x = 1.0;
    aspect *= 0.5;
  } else if (uEdgeMode == 3) {
    projIdx = 1;
  }

  bool pinValid = true;
  if (uCornerOn == 1) {
    localUv = cornerPinLocal(localUv, projIdx, pinValid);
    if (!pinValid || localUv.x < 0.0 || localUv.x > 1.0 || localUv.y < 0.0 || localUv.y > 1.0) {
      fragColor = vec4(0.0, 0.0, 0.0, (uBgMode == 1) ? 0.0 : 1.0);
      return;
    }
  }

  vec2 baseUv = localUv;
  float edgeGain = 1.0;
  if (uEdgeMode > 0) {
    float ov = clamp(uEdgeOverlap, 0.02, 0.45);
    float contentW = 1.0 / (2.0 - ov);   // ancho de cada proyector en coordenadas de la imagen total
    bool isRight = (uEdgeMode == 1) ? (projHalf > 0.5) : (uEdgeMode == 3);
    float startX = isRight ? (1.0 - ov) : 0.0;
    baseUv.x = (localUv.x + startX) * contentW;
    if (isRight) {
      if (localUv.x < ov) edgeGain = edgeRamp(localUv.x / ov);
    } else {
      if (localUv.x > 1.0 - ov) edgeGain = edgeRamp((1.0 - localUv.x) / ov);
    }
    // La imagen total es (2 - solape) veces más ancha que un proyector
    aspect = aspect * (2.0 - ov);
  }

  // 0. STAGE SCREEN MAPPING (POSITION X/Y, WIDTH/HEIGHT SCALE & KEYSTONE WARPING)
  vec2 mapP = (baseUv - 0.5) - uMapOffset;
  vec2 safeScale = max(uMapScale, vec2(0.10));
  mapP /= safeScale;

  // Keystone / Trapezoid projector correction
  float kx = 1.0 - mapP.y * uMapKeystone.x * 1.15;
  float ky = 1.0 - mapP.x * uMapKeystone.y * 1.15;
  mapP.x /= max(0.18, kx);
  mapP.y /= max(0.18, ky);

  vec2 canvasUv = mapP + 0.5;
  if (canvasUv.x < 0.0 || canvasUv.x > 1.0 || canvasUv.y < 0.0 || canvasUv.y > 1.0) {
    fragColor = vec4(0.0, 0.0, 0.0, (uBgMode == 1) ? 0.0 : 1.0);
    return;
  }

  // 0.5 MULTI-SLICE STAGE ENGINE (TOTEMS, DJ BOOTH + TOTEMS, BANDS, LED MATRIX, CUSTOM RECTS)
  vec2 sliceBoxUv = canvasUv;
  vec2 sliceAspectScale = vec2(1.0, 1.0);
  bool insideSlice = true;
  bool sliceHasLogo = true;
  float sliceIndex = 0.0;
  float sliceTotal = 1.0;
  vec2 sliceSizeNorm = vec2(1.0, 1.0);
  float sliceCountF = clamp(float(uSliceCount), 2.0, 6.0);
  float gap = clamp(uSliceGap, 0.0, 0.22);

  if (uSliceMode == 1) {
    // MODE 1: VERTICAL TOTEMS (N Vertical Columns with adjustable black gap)
    float cellX = canvasUv.x * sliceCountF;
    float colIdx = floor(cellX);
    float fX = fract(cellX);
    float halfGap = gap * sliceCountF * 0.35;
    if (fX < halfGap || fX > (1.0 - halfGap)) {
      insideSlice = false;
    } else {
      float localX = (fX - halfGap) / max(0.05, 1.0 - 2.0 * halfGap);
      sliceBoxUv = vec2(localX, canvasUv.y);
      sliceAspectScale = vec2(1.0 / sliceCountF, 1.0);
      sliceIndex = colIdx;
      sliceTotal = sliceCountF;
      sliceSizeNorm = vec2(max(0.05, 1.0 - 2.0 * halfGap) / sliceCountF, 1.0);
    }
  } else if (uSliceMode == 2) {
    // MODE 2: CLASSIC STAGE SETUP — 2 SIDE TOTEMS (LEFT/RIGHT) + 1 CENTER DJ BOOTH FRONT
    float totemW = 0.21;
    float boothLeft = totemW + max(0.02, gap * 0.8);
    float boothRight = 1.0 - boothLeft;
    sliceTotal = 3.0;
    if (canvasUv.x >= 0.02 && canvasUv.x <= totemW && canvasUv.y >= 0.05 && canvasUv.y <= 0.95) {
      // Left Vertical Totem
      sliceBoxUv = vec2((canvasUv.x - 0.02) / (totemW - 0.02), (canvasUv.y - 0.05) / 0.90);
      sliceAspectScale = vec2(0.28, 1.0);
      sliceHasLogo = false;
      sliceIndex = 0.0;
      sliceSizeNorm = vec2(totemW - 0.02, 0.90);
    } else if (canvasUv.x >= (1.0 - totemW) && canvasUv.x <= 0.98 && canvasUv.y >= 0.05 && canvasUv.y <= 0.95) {
      // Right Vertical Totem
      sliceBoxUv = vec2((canvasUv.x - (1.0 - totemW)) / (totemW - 0.02), (canvasUv.y - 0.05) / 0.90);
      sliceAspectScale = vec2(0.28, 1.0);
      sliceHasLogo = false;
      sliceIndex = 2.0;
      sliceSizeNorm = vec2(totemW - 0.02, 0.90);
    } else if (canvasUv.x >= boothLeft && canvasUv.x <= boothRight && canvasUv.y >= 0.05 && canvasUv.y <= 0.56) {
      // Center DJ Booth Front Screen
      sliceBoxUv = vec2((canvasUv.x - boothLeft) / max(0.05, boothRight - boothLeft), (canvasUv.y - 0.05) / 0.51);
      sliceAspectScale = vec2(1.0, 0.65);
      sliceHasLogo = true;
      sliceIndex = 1.0;
      sliceSizeNorm = vec2(max(0.05, boothRight - boothLeft), 0.51);
    } else {
      insideSlice = false;
    }
  } else if (uSliceMode == 3) {
    // MODE 3: HORIZONTAL STAGE BANDS / STRIPS
    float cellY = canvasUv.y * sliceCountF;
    float rowIdx = floor(cellY);
    float fY = fract(cellY);
    float halfGap = gap * sliceCountF * 0.35;
    if (fY < halfGap || fY > (1.0 - halfGap)) {
      insideSlice = false;
    } else {
      float localY = (fY - halfGap) / max(0.05, 1.0 - 2.0 * halfGap);
      sliceBoxUv = vec2(canvasUv.x, localY);
      sliceAspectScale = vec2(1.0, 1.0 / sliceCountF);
      sliceIndex = rowIdx;
      sliceTotal = sliceCountF;
      sliceSizeNorm = vec2(1.0, max(0.05, 1.0 - 2.0 * halfGap) / sliceCountF);
    }
  } else if (uSliceMode == 4) {
    // MODE 4: LED PANEL MATRIX (N x N Independent Panels)
    vec2 cell = canvasUv * sliceCountF;
    vec2 cellId = floor(cell);
    vec2 f = fract(cell);
    float halfGap = gap * sliceCountF * 0.35;
    if (f.x < halfGap || f.x > (1.0 - halfGap) || f.y < halfGap || f.y > (1.0 - halfGap)) {
      insideSlice = false;
    } else {
      sliceBoxUv = (f - halfGap) / max(0.05, 1.0 - 2.0 * halfGap);
      sliceIndex = cellId.y * sliceCountF + cellId.x;
      sliceTotal = sliceCountF * sliceCountF;
      float pW = max(0.05, 1.0 - 2.0 * halfGap) / sliceCountF;
      sliceSizeNorm = vec2(pW, pW);
    }
  } else if (uSliceMode == 5) {
    // MODE 5: CUSTOM RECTANGULAR MODULES (up to 8 user-defined squares/rectangles)
    vec2 canvasUi = vec2(canvasUv.x, 1.0 - canvasUv.y);
    insideSlice = false;
    sliceTotal = max(float(uCustomSliceCount), 1.0);
    for (int si = 0; si < 8; si++) {
      vec4 sr = uCustomSliceRect[si];
      if (sr.z > 0.002 && sr.w > 0.002 &&
          canvasUi.x >= sr.x && canvasUi.x <= (sr.x + sr.z) &&
          canvasUi.y >= sr.y && canvasUi.y <= (sr.y + sr.w)) {
        insideSlice = true;
        float lx = (canvasUi.x - sr.x) / max(sr.z, 0.001);
        float ly = 1.0 - (canvasUi.y - sr.y) / max(sr.w, 0.001);
        sliceBoxUv = vec2(lx, ly);
        sliceSizeNorm = vec2(sr.z, sr.w);
        vec2 physRect = vec2(sr.z * aspect, sr.w);
        sliceAspectScale = physRect / max(max(physRect.x, physRect.y), 0.001);
        sliceIndex = float(si);
        sliceHasLogo = (si == 0 || sr.z >= 0.32);
        break;
      }
    }
  }

  if (!insideSlice) {
    fragColor = vec4(0.0, 0.0, 0.0, (uBgMode == 1) ? 0.0 : 1.0);
    return;
  }

  vec2 uv = (uSliceClone == 1 && uSliceMode > 0)
    ? clamp((sliceBoxUv - 0.5) * sliceAspectScale + 0.5, 0.002, 0.998)
    : canvasUv;
  vec2 logoStageUv = (uSliceClone == 1 && uSliceMode > 0) ? sliceBoxUv : canvasUv;

  // 1. PIXELATE / LED WALL MATRIX COORD QUANTIZATION
  float ledMask = 1.0;
  if (uPixelateWet > 0.005) {
    float gridCountY = mix(240.0, 28.0, pow(uPixelateWet, 0.75));
    vec2 gridDim = vec2(gridCountY * aspect, gridCountY);
    vec2 cellUv = fract(uv * gridDim) - 0.5;
    vec2 quantUv = (floor(uv * gridDim) + 0.5) / gridDim;

    uv = mix(uv, quantUv, smoothstep(0.0, 0.25, uPixelateWet));

    // Physical SMD LED diode bezel mask
    float diodeDist = length(cellUv * 1.45);
    float diodeShape = smoothstep(0.68, 0.42, diodeDist);
    ledMask = mix(1.0, diodeShape, uPixelateWet * 0.88);
  }

  // 2. MIRROR / KALEIDOSCOPE MASTER (2, 4, or 8 Axes)
  if (uKaleidoWet > 0.005) {
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
    vec2 kP = p;

    if (uKaleidoAxes < 2.5) {
      // 2-Axis Horizontal + Vertical Quad Mirror
      kP = abs(p);
      kP = mix(p, vec2(abs(p.x), abs(p.y)) * sign(vec2(0.5) - step(0.0, p)), 0.0);
      kP = abs(p) * vec2((p.x < 0.0) ? 1.0 : 1.0, 1.0);
      vec2 mirroredUv = abs(uv - 0.5) + 0.0;
      uv = mix(uv, 0.5 - abs(uv - 0.5), uKaleidoWet);
    } else {
      // 4 or 8 Polar Mirror Axes
      float folds = uKaleidoAxes * 2.0;
      float sector = TAU / folds;
      float r = length(p);
      float a = atan(p.y, p.x) + PI;
      a = mod(a, sector);
      a = abs(a - sector * 0.5);
      vec2 folded = vec2(cos(a), sin(a)) * r;
      vec2 foldedUv = folded / vec2(aspect, 1.0) + 0.5;
      uv = mix(uv, clamp(foldedUv, 0.001, 0.999), uKaleidoWet);
    }
  }

  // 3. GLITCH / DIGITAL SLICE DISPLACEMENT
  float glitchColorTear = 0.0;
  if (uGlitchWet > 0.005) {
    float timeSlot = floor(uTime * 18.0);
    float bandY = floor(uv.y * (12.0 + uGlitchWet * 28.0));
    float sliceRand = hash21(vec2(bandY, timeSlot));
    float trigger = step(1.0 - uGlitchWet * 0.55 - uBeatPulse * 0.25, sliceRand);

    float shiftX = (hash11(bandY + timeSlot * 3.7) - 0.5) * 0.16 * uGlitchWet * trigger;
    uv.x = fract(uv.x + shiftX);
    glitchColorTear = shiftX * 0.65;
  }

  // 4. GLOBAL 3D LIVE EFFECT + RGB SHIFT / CHROMATIC ABERRATION
  vec3 color = vec3(0.0);
  float totalChroma = uRgbShiftWet * (1.0 + uBeatPulse * 0.65 + uAudioFFT.x * 0.5) + abs(glitchColorTear);
  float amt3D = clamp(uEffect3DAmount, 0.0, 1.0);

  if (uEffect3DMode == 1 && amt3D > 0.01) {
    // MODE 1: 3D HOLOGRAPHIC FLOATING PLANES (5 Z-parallax planes, soft feather, zero grey borders)
    vec2 pScreen = (uv - 0.5) * vec2(aspect, 1.0);
    float tiltX = (0.34 * sin(uTime * 0.42) + 0.20 + 0.06 * uBeatPulse) * amt3D;
    float tiltY = (0.42 * cos(uTime * 0.34)) * amt3D;
    mat3 R = rotY3D(tiltY) * rotX3D(tiltX);

    vec3 ro = vec3(0.0, 0.0, -2.18);
    vec3 rd = normalize(vec3(pScreen, 1.58));

    vec3 roLocal = R * ro;
    vec3 rdLocal = R * rd;

    // Soft palette-tinted atmospheric depth aura behind the 3D planes (no flat grey edges)
    float radialGlow = exp(-dot(pScreen, pScreen) * 1.45) * (0.20 + 0.14 * uBeatPulse) * amt3D;
    color = uLogoAccentCol * radialGlow;

    // 5 Z-parallax planes (back -> front)
    for (int layer = 4; layer >= 0; layer--) {
      float fl = float(layer);
      float planeZ = (fl - 2.0) * 0.24 * amt3D;
      if (abs(rdLocal.z) > 0.001) {
        float tHit = (planeZ - roLocal.z) / rdLocal.z;
        if (tHit > 0.1) {
          vec3 hitPos = roLocal + rdLocal * tHit;
          vec2 planeUv = hitPos.xy / vec2(aspect * 0.88, 0.88) + 0.5;
          if (planeUv.x >= 0.0 && planeUv.x <= 1.0 && planeUv.y >= 0.0 && planeUv.y <= 1.0) {
            vec3 layerSample = sampleCompositeLayer(planeUv, totalChroma, glitchColorTear);
            vec2 bd = min(planeUv, 1.0 - planeUv);
            float edgeSoft = smoothstep(0.0, 0.045, bd.x) * smoothstep(0.0, 0.045, bd.y);

            if (layer == 2) {
              // Main focal 3D plane + directional depth shade + subtle Fresnel glass sheen
              float depthShade = clamp(1.28 - tHit * 0.12, 0.62, 1.18);
              float edgeRim = (1.0 - edgeSoft) * 0.25 * amt3D;
              vec3 fresnelTint = uLogoAccentCol * (0.14 + 0.22 * (1.0 - bd.y)) * amt3D;
              float specBand = exp(-abs(planeUv.x - 0.5 + 0.35 * sin(uTime * 0.55)) * 6.0) * 0.10 * amt3D;
              vec3 mainCol = (layerSample * depthShade + fresnelTint * edgeRim + uLogoAccentCol * specBand) * edgeSoft;
              color = max(color, mainCol);
            } else {
              // Holographic back & front echo layers tinted harmoniously with active palette
              float distFromCenter = abs(fl - 2.0);
              float echoWeight = (layer < 2 ? 0.42 : 0.30) / (1.0 + distFromCenter * 0.55) * amt3D;
              vec3 tintedEcho = mix(layerSample, layerSample * (uLogoAccentCol * 1.35 + vec3(0.25)), 0.45);
              color = max(color, tintedEcho * echoWeight * edgeSoft);
            }
          }
        }
      }
    }
  } else if (uEffect3DMode == 2 && amt3D > 0.01) {
    // MODE 2: 3D SOLID VOLUMETRIC EXTRUSION (18 slices, clean interior mask, metallic palette bevel)
    vec2 centerVec = uv - 0.5;
    vec2 tiltDir = vec2(cos(uTime * 0.45), sin(uTime * 0.38)) * (0.055 + 0.015 * uBeatPulse) * amt3D;
    vec2 perspectiveUv = (uv - 0.5) * (1.0 + 0.16 * amt3D + dot(centerVec, tiltDir) * 2.1) + 0.5;
    vec2 extrudeSpan = (centerVec * 0.14 + tiltDir * 1.35) * amt3D;

    // Soft volumetric depth halo behind the extruded geometry
    float auraDist = length((uv - 0.5) * vec2(aspect, 1.0));
    vec3 accum3D = uLogoAccentCol * exp(-auraDist * auraDist * 2.2) * (0.16 + 0.10 * uBeatPulse) * amt3D;

    const int SLICES = 18;
    for (int i = SLICES; i >= 0; i--) {
      float s = float(i) / float(SLICES);
      vec2 sliceUv = perspectiveUv - extrudeSpan * s;
      float interiorMask = smoothstep(0.012, 0.045, sliceUv.x)
                         * smoothstep(0.012, 0.045, 1.0 - sliceUv.x)
                         * smoothstep(0.012, 0.045, sliceUv.y)
                         * smoothstep(0.012, 0.045, 1.0 - sliceUv.y);
      vec3 sliceCol = sampleCompositeLayer(sliceUv, totalChroma, glitchColorTear);
      float lumaMask = smoothstep(0.03, 0.18, max(sliceCol.r, max(sliceCol.g, sliceCol.b)));
      float sliceMask = lumaMask * interiorMask;

      if (i == 0) {
        // Front 3D Cap Face + luminous metallic/palette bevel (zero flat grey edge)
        vec2 bevelUv = sliceUv + extrudeSpan * 0.075;
        float bevelInt = smoothstep(0.012, 0.045, bevelUv.x)
                       * smoothstep(0.012, 0.045, 1.0 - bevelUv.x)
                       * smoothstep(0.012, 0.045, bevelUv.y)
                       * smoothstep(0.012, 0.045, 1.0 - bevelUv.y);
        vec3 bevelSample = sampleCompositeLayer(bevelUv, 0.0, 0.0);
        float bevelMask = smoothstep(0.03, 0.18, max(bevelSample.r, max(bevelSample.g, bevelSample.b))) * bevelInt;
        float bevelEdge = clamp(sliceMask - bevelMask, 0.0, 1.0) * interiorMask;
        vec3 bevelGlow = mix(sliceCol * 1.38, uLogoAccentCol * 1.25 + vec3(0.14), 0.38);
        vec3 topColor = sliceCol * 1.12 + bevelGlow * bevelEdge * amt3D;
        accum3D = mix(accum3D, topColor, sliceMask);
      } else {
        // 3D Extruded Side Walls with palette-tinted metallic depth shading
        float sideShade = mix(0.76, 0.24, s);
        vec3 sideTint = mix(vec3(1.0), uLogoAccentCol * 1.25 + vec3(0.28), s * 0.55);
        vec3 sideWallCol = sliceCol * sideShade * sideTint;
        accum3D = mix(accum3D, sideWallCol, sliceMask);
      }
    }
    color = accum3D;
  } else if (uEffect3DMode == 3 && amt3D > 0.01) {
    // MODE 3: 3D CURVED ARENA DOME + SEAMLESS MIRROR WRAP + GLOSSY STAGE FLOOR REFLECTION
    vec2 p = (uv - 0.5) * 2.0; // -1.0 .. 1.0
    float maxAngle = mix(0.18, 1.32, amt3D);
    float theta = p.x * maxAngle;

    float cylZ = cos(theta);
    float perspectiveScale = 1.0 + (1.0 - cylZ) * 0.85 * amt3D;
    float curvedY = p.y * perspectiveScale + 0.12 * amt3D * sin(uTime * 0.4) * (1.0 - cylZ);

    float rawX = (theta / maxAngle) * 0.5 + 0.5 + 0.06 * amt3D * sin(uTime * 0.32);
    float wrappedX = abs(fract(rawX * 0.5) * 2.0 - 1.0); // Seamless mirror wrap (zero vertical seam)

    vec2 cylUv = vec2(clamp(wrappedX, 0.002, 0.998), curvedY * 0.5 + 0.5);

    // Subtle horizon glow in active palette accent
    float horizonGlow = exp(-abs(p.y) * 2.6) * 0.16 * amt3D;
    color = uLogoAccentCol * horizonGlow;

    if (cylUv.y >= 0.002 && cylUv.y <= 0.998) {
      float vEdge = smoothstep(0.002, 0.055, cylUv.y) * smoothstep(0.998, 0.945, cylUv.y);
      vec3 frontWall = sampleCompositeLayer(cylUv, totalChroma, glitchColorTear);
      float normalLight = 0.58 + 0.52 * cylZ;
      vec3 specHighlight = uLogoAccentCol * pow(max(cylZ, 0.0001), 4.0) * 0.18 * amt3D;
      color = max(color, (frontWall * normalLight + specHighlight) * vEdge);

      float backRawX = rawX + 0.5;
      float backWrappedX = abs(fract(backRawX * 0.5) * 2.0 - 1.0);
      vec2 backUv = vec2(clamp(backWrappedX, 0.002, 0.998), (p.y * (0.78 / perspectiveScale)) * 0.5 + 0.5);
      if (backUv.y >= 0.002 && backUv.y <= 0.998) {
        float backVEdge = smoothstep(0.002, 0.06, backUv.y) * smoothstep(0.998, 0.94, backUv.y);
        vec3 backWall = sampleCompositeLayer(backUv, 0.0, 0.0);
        color = max(color, backWall * 0.30 * amt3D * cylZ * backVEdge);
      }
    } else if (cylUv.y < 0.002) {
      // Glossy arena stage floor reflection below the curved dome
      float reflY = clamp(-cylUv.y * 0.85, 0.005, 0.65);
      vec3 reflCol = sampleCompositeLayer(vec2(cylUv.x, reflY), totalChroma * 0.5, 0.0);
      float floorFade = exp(cylUv.y * 3.8) * 0.48 * amt3D;
      color = max(color, (reflCol * 0.85 + uLogoAccentCol * 0.08) * floorFade);
    }
  } else {
    // MODE 0: Standard 2D Planar Output
    color = sampleCompositeLayer( clamp(uv, 0.001, 0.999), totalChroma, glitchColorTear );
  }

  // Apply LED Wall Matrix mask
  color *= ledMask;

  // Optional "SOLO OUTLINES" mode: black background under logo/text + animated slice outlines
  if (uSliceOutlineMode > 0 && uSliceOutlineOnly == 1) {
    color = vec3(0.0);
  }

  // 4.5 DYNAMIC DJ / BRAND PNG LOGO OVERLAY ENGINE (WITH REAL-TIME GPU EFFECTS)
  if (uLogoEnabled > 0.005 && uLogoOpacity > 0.005 && sliceHasLogo) {
    float logoFade = clamp(uLogoEnabled * uLogoOpacity, 0.0, 1.0);
    vec2 anchor = vec2(0.5, 0.5);
    float posScaleMult = 1.0;
    if (uLogoPos == 1) {
      anchor = vec2(0.5, 0.76); // Arriba Cabina
    } else if (uLogoPos == 2) {
      anchor = vec2(0.80, 0.18); // Esquina Inferior Derecha (TV / Watermark)
      posScaleMult = 0.55;
    }

    float baseSize = clamp(uLogoScale, 0.12, 1.15) * posScaleMult;
    float kickZoom = (uLogoFxMode == 1)
      ? (1.0 + 0.11 * uBeatPulse + 0.14 * uAudioFFT.x + 0.03 * sin(uTime * 2.5))
      : 1.0;
    float effSize = baseSize * kickZoom;

    // Aspect-corrected local coordinate (-0.5 .. +0.5 inside the logo box)
    float safeLogoAspect = clamp(uLogoAspect, 0.25, 4.5);
    vec2 rel = (logoStageUv - anchor) * vec2(aspect * sliceAspectScale.x, sliceAspectScale.y);
    vec2 boxHalf = vec2(effSize * 0.5 * safeLogoAspect, effSize * 0.5);

    // Soft dark readability halo behind the logo so bright stage lines never wash out the DJ name
    float radialDist = length(rel / max(boxHalf * 1.25, vec2(0.001)));
    float backdropMask = smoothstep(1.25, 0.35, radialDist) * uLogoBackdrop * logoFade;

    vec2 logoUv = (rel / max(boxHalf * 2.0, vec2(0.001))) + 0.5;
    float logoRevMask = 1.0;
    float logoRevFlash = 0.0;
    applyOverlayReveal(uLogoReveal, uTime, logoUv, logoRevMask, logoRevFlash);
    logoFade *= logoRevMask;
    backdropMask *= logoRevMask;

    if (uLogoFxMode == 2) {
      // MODE 2: 3D FLOATING & EXTRUDED DJ LOGO (12 slices + specular bevel glint)
      float tiltX = 0.28 * sin(uTime * 0.65);
      float tiltY = 0.36 * cos(uTime * 0.52);
      vec2 perspShift = vec2(tiltY, tiltX) * 0.12;
      float perspScale = 1.0 + dot(logoUv - 0.5, perspShift) * 1.65;
      vec2 baseUv3D = (logoUv - 0.5) * perspScale + 0.5;

      vec3 logo3DCol = vec3(0.0);
      float logo3DAlpha = 0.0;
      const int L_SLICES = 11;
      for (int i = L_SLICES; i >= 0; i--) {
        float s = float(i) / float(L_SLICES);
        vec2 sliceUv = baseUv3D - perspShift * s * 0.42;
        vec4 samp = sampleLogoRGBA(sliceUv);
        if (i == 0) {
          float glint = exp(-abs((sliceUv.x * 0.8 + sliceUv.y * 0.4) - fract(uTime * 0.22) * 1.8 + 0.3) * 12.0) * 0.28;
          logo3DCol = mix(logo3DCol, samp.rgb * 1.08 + uLogoAccentCol * (0.18 + glint), samp.a);
          logo3DAlpha = max(logo3DAlpha, samp.a);
        } else {
          float sideShade = mix(0.72, 0.20, s);
          vec3 sideCol = mix(samp.rgb, uLogoAccentCol, 0.48) * sideShade;
          logo3DCol = mix(logo3DCol, sideCol, samp.a);
          logo3DAlpha = max(logo3DAlpha, samp.a * 0.94);
        }
      }
      color *= (1.0 - backdropMask * 0.82);
      logo3DCol += uLogoAccentCol * logoRevFlash * logo3DAlpha;
      color = mix(color, logo3DCol, clamp(logo3DAlpha * logoFade, 0.0, 1.0));
    } else if (uLogoFxMode == 3) {
      // MODE 3: NEON HALO + RHYTHMIC RGB GLITCH ON LOGO
      float slot = floor(uTime * 16.0);
      float band = floor(logoUv.y * 18.0);
      float tear = (hash11(band + slot * 2.3) - 0.5) * 0.055 * step(0.68 - 0.25 * uBeatPulse, hash21(vec2(band, slot)));
      vec2 gUv = vec2(logoUv.x + tear, logoUv.y);
      vec2 rgbShift = vec2(0.012 * (0.5 + uBeatPulse + uAudioFFT.x) + abs(tear) * 0.5, 0.0);

      vec4 sampC = sampleLogoRGBA(gUv);
      vec4 sampR = sampleLogoRGBA(gUv + rgbShift);
      vec4 sampB = sampleLogoRGBA(gUv - rgbShift);

      vec2 texel = vec2(0.009 / safeLogoAspect, 0.009);
      float neighborAlpha = 0.0;
      neighborAlpha = max(neighborAlpha, sampleLogoRGBA(gUv + vec2(texel.x, 0.0)).a);
      neighborAlpha = max(neighborAlpha, sampleLogoRGBA(gUv - vec2(texel.x, 0.0)).a);
      neighborAlpha = max(neighborAlpha, sampleLogoRGBA(gUv + vec2(0.0, texel.y)).a);
      neighborAlpha = max(neighborAlpha, sampleLogoRGBA(gUv - vec2(0.0, texel.y)).a);
      float neonOutline = clamp(neighborAlpha - sampC.a, 0.0, 1.0);

      vec3 glitchLogoCol = vec3(sampR.r, sampC.g, sampB.b) + uLogoAccentCol * (neonOutline * 1.5 + logoRevFlash);
      float combinedAlpha = clamp(max(sampC.a, max(sampR.a, sampB.a) * 0.75) + neonOutline * 0.9, 0.0, 1.0);

      color *= (1.0 - backdropMask * 0.82);
      color = mix(color, glitchLogoCol, combinedAlpha * logoFade);
    } else if (uLogoFxMode == 4) {
      // MODE 4: STENCIL / SILHOUETTE WINDOW (Visuals shine inside the DJ logo + neon contour)
      vec4 samp = sampleLogoRGBA(logoUv);
      vec2 texel = vec2(0.008 / safeLogoAspect, 0.008);
      float dilateA = max(
        max(sampleLogoRGBA(logoUv + vec2(texel.x, 0.0)).a, sampleLogoRGBA(logoUv - vec2(texel.x, 0.0)).a),
        max(sampleLogoRGBA(logoUv + vec2(0.0, texel.y)).a, sampleLogoRGBA(logoUv - vec2(0.0, texel.y)).a)
      );
      float rim = clamp(dilateA - samp.a, 0.0, 1.0);
      color = mix(color * (1.0 - 0.68 * logoFade * uLogoBackdrop), color * 1.35 + samp.rgb * 0.25, samp.a * logoFade);
      color += uLogoAccentCol * (rim * 1.25 + logoRevFlash * samp.a) * logoFade;
    } else if (uLogoFxMode == 5) {
      // MODE 5: CHROME 3D METALLIC + DIAGONAL LIGHT SWEEP (Envato / After Effects Signature)
      float tiltX = 0.22 * sin(uTime * 0.55);
      float tiltY = 0.30 * cos(uTime * 0.45);
      vec2 perspShift = vec2(tiltY, tiltX) * 0.11;
      vec2 baseUv3D = (logoUv - 0.5) * (1.0 + dot(logoUv - 0.5, perspShift) * 1.55) + 0.5;

      vec3 chCol = vec3(0.0);
      float chAlpha = 0.0;
      const int CH_SLICES = 12;
      float sweepPos = fract(uTime * 0.26) * 2.2 - 0.6;
      for (int i = CH_SLICES; i >= 0; i--) {
        float s = float(i) / float(CH_SLICES);
        vec2 sUv = baseUv3D - perspShift * s * 0.45;
        vec4 smp = sampleLogoRGBA(sUv);
        if (i == 0) {
          float diag = sUv.x * 0.85 + sUv.y * 0.55 - 0.2;
          float sheen = exp(-abs(diag - sweepPos) * 11.0);
          float fres = clamp(0.35 + 0.65 * (1.0 - abs(sUv.y - 0.5) * 1.8), 0.0, 1.0);
          vec3 chromeFace = chromeRamp(fres * 0.72 + sheen * 0.65, uLogoAccentCol);
          vec3 faceMix = mix(smp.rgb * chromeFace, chromeFace, 0.55) + vec3(1.0, 0.98, 0.94) * sheen * (0.95 + 0.3 * uBeatPulse);
          chCol = mix(chCol, faceMix, smp.a);
          chAlpha = max(chAlpha, smp.a);
        } else {
          float bevelTone = sin(s * PI * 1.5) * 0.5 + 0.5;
          vec3 sideMetal = chromeRamp(0.20 + bevelTone * 0.55, uLogoAccentCol) * mix(0.82, 0.22, s);
          chCol = mix(chCol, sideMetal, smp.a);
          chAlpha = max(chAlpha, smp.a * 0.95);
        }
      }
      color *= (1.0 - backdropMask * 0.82);
      chCol += uLogoAccentCol * logoRevFlash * chAlpha;
      color = mix(color, chCol, clamp(chAlpha * logoFade, 0.0, 1.0));
    } else if (uLogoFxMode == 6) {
      // MODE 6: GOD RAYS / RAYOS VOLUMÉTRICOS DE ESTADIO DETRÁS DEL LOGO
      vec4 centerSmp = sampleLogoRGBA(logoUv);
      vec2 rayOrigin = vec2(0.5 + 0.14 * sin(uTime * 0.5), 0.5 + 0.08 * cos(uTime * 0.4));
      vec2 delta = (logoUv - rayOrigin) * 0.036;
      vec2 rayUv = logoUv;
      float rays = 0.0;
      float weight = 0.24;
      for (int i = 0; i < 12; i++) {
        rayUv -= delta;
        float sA = sampleLogoRGBA(rayUv).a;
        rays += sA * weight;
        weight *= 0.86;
      }
      vec3 rayCol = mix(uLogoAccentCol, vec3(1.0, 0.97, 0.90), clamp(rays * 0.55, 0.0, 0.75));
      color *= (1.0 - backdropMask * 0.80);
      color += rayCol * rays * (0.78 + 0.42 * uBeatPulse) * logoFade;
      vec3 fgLogo = centerSmp.rgb * 1.10 + uLogoAccentCol * (0.18 * uBeatPulse + logoRevFlash);
      color = mix(color, fgLogo, centerSmp.a * logoFade);
    } else if (uLogoFxMode == 7) {
      // MODE 7: FUEGO / PLASMA NEÓN VIVO ALREDEDOR DE LA SILUETA
      float fNoise = pfxFbm(vec2(logoUv.x * 6.5, logoUv.y * 4.2 - uTime * 2.3));
      float fNoise2 = pfxFbm(vec2(logoUv.x * 11.0 + 3.1, logoUv.y * 6.5 - uTime * 3.4));
      float flameAccum = 0.0;
      for (int i = 1; i <= 6; i++) {
        float fi = float(i) / 6.0;
        vec2 fUv = logoUv + vec2((fNoise - 0.5) * 0.065 * fi, -fi * (0.045 + 0.035 * fNoise2));
        flameAccum += sampleLogoRGBA(fUv).a * (1.0 - fi * 0.72) * 0.34;
      }
      vec2 wUv = logoUv + vec2(fNoise - 0.5, fNoise2 - 0.5) * 0.014;
      vec4 samp = sampleLogoRGBA(logoUv);
      vec2 texel = vec2(0.011 / safeLogoAspect, 0.011);
      float rimA = max(
        max(sampleLogoRGBA(wUv + vec2(texel.x, 0.0)).a, sampleLogoRGBA(wUv - vec2(texel.x, 0.0)).a),
        max(sampleLogoRGBA(wUv + vec2(0.0, texel.y)).a, sampleLogoRGBA(wUv - vec2(0.0, texel.y)).a)
      );
      float fireIntensity = clamp(flameAccum * (0.7 + 0.5 * fNoise) + max(rimA - samp.a, 0.0) * 1.1, 0.0, 1.3);
      vec3 flameCol = fireRamp(fireIntensity * 0.85, uLogoAccentCol);
      color *= (1.0 - backdropMask * 0.84);
      color += flameCol * fireIntensity * (0.85 + 0.30 * uBeatPulse) * logoFade;
      vec3 coreLogo = mix(samp.rgb, fireRamp(0.92, uLogoAccentCol), 0.25) + uLogoAccentCol * logoRevFlash;
      color = mix(color, coreLogo, samp.a * logoFade);
    } else if (uLogoFxMode == 8) {
      // MODE 8: CONTORNO LÁSER VIVO / DRAW-ON ENERGY
      vec4 samp = sampleLogoRGBA(logoUv);
      vec2 texel1 = vec2(0.010 / safeLogoAspect, 0.010);
      vec2 texel2 = texel1 * 2.2;
      float d1 = max(
        max(sampleLogoRGBA(logoUv + vec2(texel1.x, 0.0)).a, sampleLogoRGBA(logoUv - vec2(texel1.x, 0.0)).a),
        max(sampleLogoRGBA(logoUv + vec2(0.0, texel1.y)).a, sampleLogoRGBA(logoUv - vec2(0.0, texel1.y)).a)
      );
      float d2 = max(
        max(sampleLogoRGBA(logoUv + vec2(texel2.x, 0.0)).a, sampleLogoRGBA(logoUv - vec2(texel2.x, 0.0)).a),
        max(sampleLogoRGBA(logoUv + vec2(0.0, texel2.y)).a, sampleLogoRGBA(logoUv - vec2(0.0, texel2.y)).a)
      );
      float rimTight = clamp(abs(d1 - samp.a), 0.0, 1.0);
      float rimWide = clamp(abs(d2 - samp.a), 0.0, 1.0);
      float ang = atan(logoUv.y - 0.5, (logoUv.x - 0.5) * safeLogoAspect);
      float sparkPhase = fract(ang / TAU - uTime * 0.55);
      float tracer = 0.42 + 0.95 * exp(-min(sparkPhase, 1.0 - sparkPhase) * 9.0);
      vec3 laserCol = mix(uLogoAccentCol, vec3(1.0), 0.52) * (rimTight * 1.45 + rimWide * 0.55) * tracer;
      float fillBreath = 0.22 + 0.22 * sin(uTime * 1.6) + 0.20 * uBeatPulse;
      color *= (1.0 - backdropMask * 0.80);
      color = mix(color, color * 0.45 + samp.rgb * fillBreath + uLogoAccentCol * 0.14, samp.a * logoFade);
      color += (laserCol + uLogoAccentCol * logoRevFlash * samp.a) * (1.0 + 0.35 * uBeatPulse) * logoFade;
    } else if (uLogoFxMode == 9) {
      // MODE 9: CRISTAL / VIDRIO 3D REFRACTIVO
      vec4 samp = sampleLogoRGBA(logoUv);
      vec2 texel = vec2(0.012 / safeLogoAspect, 0.012);
      float ax1 = sampleLogoRGBA(logoUv + vec2(texel.x, 0.0)).a;
      float ax0 = sampleLogoRGBA(logoUv - vec2(texel.x, 0.0)).a;
      float ay1 = sampleLogoRGBA(logoUv + vec2(0.0, texel.y)).a;
      float ay0 = sampleLogoRGBA(logoUv - vec2(0.0, texel.y)).a;
      vec2 grad = vec2(ax1 - ax0, ay1 - ay0);
      float gx = grad.x * 0.065;
      float gy = grad.y * 0.065;
      vec2 refrUv = clamp(uv + vec2(gx, gy), 0.002, 0.998);
      float rBg = texture(uTexComposite, clamp(refrUv + vec2(0.007, 0.0), 0.002, 0.998)).r;
      float gBg = texture(uTexComposite, refrUv).g;
      float bBg = texture(uTexComposite, clamp(refrUv - vec2(0.007, 0.0), 0.002, 0.998)).b;
      vec3 refrBg = vec3(rBg, gBg, bBg);
      vec3 nGlass = normalize(vec3(-grad * 4.5, 0.65));
      float spec = pow(max(dot(nGlass, normalize(vec3(0.45, 0.65, 0.60))), 0.0001), 7.0);
      float rimEdge = clamp(length(grad) * 1.35, 0.0, 1.0);
      vec3 glassCol = mix(refrBg * 1.45, samp.rgb, 0.25) + uLogoAccentCol * (rimEdge * 0.85 + 0.18 + logoRevFlash) + vec3(1.0) * spec * 0.85;
      color = mix(color, glassCol, samp.a * logoFade);
    } else if (uLogoFxMode == 10) {
      // MODE 10: HOLOGRAMA 3D + LÍNEAS DE ESCANEO + ECO DE PROFUNDIDAD
      float tiltX = 0.26 * sin(uTime * 0.62);
      float tiltY = 0.34 * cos(uTime * 0.48);
      vec2 pShift = vec2(tiltY, tiltX) * 0.10;
      vec2 hUv = (logoUv - 0.5) * (1.0 + dot(logoUv - 0.5, pShift) * 1.4) + 0.5;
      vec3 holoCol = vec3(0.0);
      float holoAlpha = 0.0;
      vec3 cCyan = mix(uLogoAccentCol, vec3(0.15, 0.92, 1.0), 0.45);
      for (int i = 0; i < 3; i++) {
        float fi = float(i);
        vec2 eUv = hUv + pShift * (fi - 1.0) * 0.34;
        vec4 es = sampleLogoRGBA(eUv);
        float w = (i == 1) ? 1.0 : 0.42;
        vec3 layerTint = (i == 1) ? mix(es.rgb, cCyan, 0.38) : cCyan * 0.85;
        holoCol = max(holoCol, layerTint * w * es.a);
        holoAlpha = max(holoAlpha, es.a * w);
      }
      float scan = 0.68 + 0.32 * sin(hUv.y * 85.0 - uTime * 7.5);
      float sweepBand = exp(-abs(fract(hUv.y - uTime * 0.32) - 0.5) * 16.0);
      holoCol = holoCol * scan + cCyan * sweepBand * 0.42 * holoAlpha + uLogoAccentCol * logoRevFlash * holoAlpha;
      color *= (1.0 - backdropMask * 0.78);
      color = mix(color, color * 0.25 + holoCol * (1.05 + 0.25 * uBeatPulse), clamp(holoAlpha * logoFade, 0.0, 1.0));
    } else if (uLogoFxMode == 11) {
      // MODE 11: CHISPAS / ENERGÍA & ONDA EXPANSIVA BPM
      vec4 samp = sampleLogoRGBA(logoUv);
      vec2 texel = vec2(0.010 / safeLogoAspect, 0.010);
      float nearA = max(
        max(sampleLogoRGBA(logoUv + vec2(texel.x, 0.0)).a, sampleLogoRGBA(logoUv - vec2(texel.x, 0.0)).a),
        max(sampleLogoRGBA(logoUv + vec2(0.0, texel.y)).a, sampleLogoRGBA(logoUv - vec2(0.0, texel.y)).a)
      );
      float haloZone = clamp(nearA - samp.a, 0.0, 1.0);
      float sparks = sparkField(logoUv, uTime, safeLogoAspect) * smoothstep(1.30, 0.35, radialDist);
      float shock = exp(-abs(radialDist - fract(uTime * 0.65) * 1.25) * 18.0) * smoothstep(1.25, 0.4, radialDist) * (0.45 + 0.55 * uBeatPulse);
      vec3 energyCol = mix(uLogoAccentCol, vec3(1.0, 0.96, 0.82), 0.42);
      color *= (1.0 - backdropMask * 0.84);
      color += energyCol * (sparks * 0.75 + shock * 0.55 + haloZone * (0.7 + 0.5 * uBeatPulse)) * logoFade;
      color = mix(color, samp.rgb * 1.08 + energyCol * (sparks * 0.25 + logoRevFlash), samp.a * logoFade);
    } else {
      // MODE 0 (CLEAN) & MODE 1 (BEAT PULSE + SUBTLE NEON HALO)
      vec4 samp = sampleLogoRGBA(logoUv);
      float halo = 0.0;
      if (uLogoFxMode == 1) {
        vec2 texel = vec2(0.009 / safeLogoAspect, 0.009) * (1.0 + 0.5 * uBeatPulse);
        float dA = max(
          max(sampleLogoRGBA(logoUv + vec2(texel.x, 0.0)).a, sampleLogoRGBA(logoUv - vec2(texel.x, 0.0)).a),
          max(sampleLogoRGBA(logoUv + vec2(0.0, texel.y)).a, sampleLogoRGBA(logoUv - vec2(0.0, texel.y)).a)
        );
        halo = clamp(dA - samp.a, 0.0, 1.0) * (0.65 + 0.55 * uBeatPulse);
      }
      color *= (1.0 - backdropMask * 0.85);
      vec3 finalLogoCol = samp.rgb + uLogoAccentCol * (halo * 1.25 + logoRevFlash * samp.a);
      float finalLogoAlpha = clamp(samp.a + halo * 0.85, 0.0, 1.0);
      color = mix(color, finalLogoCol, finalLogoAlpha * logoFade);
    }
  }

  // 4.7 TEXTO EN PANTALLA CON EFECTOS (nombre del DJ, mensajes, felicitaciones...)
  if (uTextEnabled > 0.005 && uTextOpacity > 0.005 && sliceHasLogo) {
    float textFade = clamp(uTextEnabled * uTextOpacity, 0.0, 1.0);
    vec2 tAnchor = vec2(0.5, 0.5);
    if (uTextPos == 1) tAnchor = vec2(0.5, 0.82);
    else if (uTextPos == 2) tAnchor = vec2(0.5, 0.17);

    float tSize = clamp(uTextScale, 0.08, 1.2) * 0.42;
    if (uTextFx == 1) tSize *= 1.0 + 0.10 * uBeatPulse + 0.10 * uAudioFFT.x;
    float tAspect = clamp(uTextAspect, 0.3, 40.0);
    float stageAspect = aspect * sliceAspectScale.x / max(sliceAspectScale.y, 0.001);
    vec2 rel = (logoStageUv - tAnchor) * vec2(aspect * sliceAspectScale.x, sliceAspectScale.y);

    vec2 tHalf = vec2(tSize * 0.5 * tAspect, tSize * 0.5);
    // Si el texto es más ancho que la pantalla se reduce para que quepa (excepto en modo ticker)
    float maxHalfW = stageAspect * 0.47;
    if (uTextFx != 3 && tHalf.x > maxHalfW) {
      tHalf *= maxHalfW / tHalf.x;
    }
    vec2 tuv = rel / max(tHalf * 2.0, vec2(0.0001)) + 0.5;
    float textRevMask = 1.0;
    float textRevFlash = 0.0;
    if (uTextFx != 3) {
      applyOverlayReveal(uTextReveal, uTime, tuv, textRevMask, textRevFlash);
      textFade *= textRevMask;
    }

    float tBack = smoothstep(1.3, 0.35, length(rel / max(tHalf * vec2(1.08, 1.5), vec2(0.0001))));
    vec4 ts = vec4(0.0);
    vec3 tAura = vec3(0.0);
    vec3 accent = (uTextColorMode == 2) ? hueRainbow(uTime * 0.05) : uLogoAccentCol;
    vec2 textStep = vec2(0.012 / max(tAspect * 0.45, 0.5), 0.014);

    if (uTextFx == 3) {
      // TICKER: banda a lo ancho con el texto desplazándose
      float bandMask = step(abs(tuv.y - 0.5), 0.5);
      tBack = bandMask * smoothstep(0.62, 0.45, abs(tuv.y - 0.5));
      float tx = (rel.x / max(tHalf.y * 2.0 * tAspect, 0.001)) + uTextScroll;
      ts = sampleTickerRGBA(vec2(tx, tuv.y));
    } else if (uTextFx == 4) {
      // ONDA: las letras ondulan como una bandera al ritmo
      vec2 wuv = tuv;
      wuv.y += sin(tuv.x * 9.0 - uTime * 3.2) * (0.07 + 0.06 * uBeatPulse);
      ts = sampleTextRGBA(wuv);
    } else if (uTextFx == 2) {
      // NEÓN + GLITCH RGB
      float slot = floor(uTime * 16.0);
      float band = floor(tuv.y * 14.0);
      float tear = (hash11(band + slot * 2.3) - 0.5) * 0.06 * step(0.7 - 0.25 * uBeatPulse, hash21(vec2(band, slot)));
      vec2 g = vec2(tuv.x + tear, tuv.y);
      vec2 sh = vec2(0.008 * (0.5 + uBeatPulse + uAudioFFT.x) + abs(tear) * 0.4, 0.0);
      vec4 c0 = sampleTextRGBA(g);
      vec4 cr = sampleTextRGBA(g + sh);
      vec4 cb = sampleTextRGBA(g - sh);
      float nb = max(max(sampleTextRGBA(g + vec2(textStep.x, 0.0)).a, sampleTextRGBA(g - vec2(textStep.x, 0.0)).a),
                     max(sampleTextRGBA(g + vec2(0.0, textStep.y)).a, sampleTextRGBA(g - vec2(0.0, textStep.y)).a));
      float rim = clamp(nb - c0.a, 0.0, 1.0);
      vec3 rgb = vec3(cr.r, c0.g, cb.b) + accent * rim * 1.6;
      ts = vec4(rgb, clamp(max(c0.a, max(cr.a, cb.a) * 0.75) + rim * 0.9, 0.0, 1.0));
    } else if (uTextFx == 6) {
      // RELIEVE 3D con caras laterales sombreadas
      vec2 dir = vec2(cos(uTime * 0.6) / max(tAspect * 0.35, 1.0), sin(uTime * 0.5)) * 0.036;
      vec3 acc = vec3(0.0);
      float aAcc = 0.0;
      for (int i = 10; i >= 0; i--) {
        float s = float(i) / 10.0;
        vec4 smp = sampleTextRGBA(tuv - dir * s);
        if (i == 0) {
          acc = mix(acc, smp.rgb * 1.08, smp.a);
        } else {
          acc = mix(acc, mix(smp.rgb, accent, 0.55) * mix(0.75, 0.18, s), smp.a);
        }
        aAcc = max(aAcc, smp.a);
      }
      ts = vec4(acc, aAcc);
    } else if (uTextFx == 7) {
      // 7. CROMO 3D + DESTELLO DE LUZ (LIGHT SWEEP)
      vec2 dir = vec2(cos(uTime * 0.55) / max(tAspect * 0.35, 1.0), sin(uTime * 0.45)) * 0.040;
      vec3 acc = vec3(0.0);
      float aAcc = 0.0;
      float sweepPos = fract(uTime * 0.28) * 2.2 - 0.6;
      for (int i = 10; i >= 0; i--) {
        float s = float(i) / 10.0;
        vec2 sUv = tuv - dir * s;
        vec4 smp = sampleTextRGBA(sUv);
        if (i == 0) {
          float diag = sUv.x * 0.9 + sUv.y * 0.4 - 0.2;
          float sheen = exp(-abs(diag - sweepPos) * 10.0);
          float fres = clamp(0.35 + 0.65 * (1.0 - abs(sUv.y - 0.5) * 1.7), 0.0, 1.0);
          vec3 ch = chromeRamp(fres * 0.72 + sheen * 0.65, accent);
          vec3 fg = mix(smp.rgb * ch, ch, 0.55) + vec3(1.0, 0.98, 0.95) * sheen * (0.95 + 0.3 * uBeatPulse);
          acc = mix(acc, fg, smp.a);
        } else {
          float bTone = sin(s * PI * 1.5) * 0.5 + 0.5;
          vec3 metalSide = chromeRamp(0.22 + bTone * 0.52, accent) * mix(0.80, 0.22, s);
          acc = mix(acc, metalSide, smp.a);
        }
        aAcc = max(aAcc, smp.a);
      }
      ts = vec4(acc, aAcc);
    } else if (uTextFx == 8) {
      // 8. RAYOS VOLUMÉTRICOS DETRÁS DEL TEXTO
      ts = sampleTextRGBA(tuv);
      vec2 rayOrg = vec2(0.5 + 0.16 * sin(uTime * 0.5), 0.5 + 0.08 * cos(uTime * 0.4));
      vec2 delta = (tuv - rayOrg) * 0.036;
      vec2 rUv = tuv;
      float rays = 0.0;
      float w = 0.25;
      for (int i = 0; i < 12; i++) {
        rUv -= delta;
        rays += sampleTextRGBA(rUv).a * w;
        w *= 0.86;
      }
      tAura = mix(accent, vec3(1.0, 0.97, 0.90), clamp(rays * 0.55, 0.0, 0.75)) * rays * (0.82 + 0.42 * uBeatPulse);
    } else if (uTextFx == 9) {
      // 9. FUEGO / PLASMA ARDIENDO EN LAS LETRAS
      float f1 = pfxFbm(vec2(tuv.x * max(tAspect * 1.5, 4.0), tuv.y * 4.5 - uTime * 2.4));
      float f2 = pfxFbm(vec2(tuv.x * max(tAspect * 2.8, 7.0) + 4.1, tuv.y * 7.0 - uTime * 3.5));
      float fAccum = 0.0;
      for (int i = 1; i <= 5; i++) {
        float fi = float(i) / 5.0;
        vec2 fUv = tuv + vec2((f1 - 0.5) * (0.08 / max(tAspect * 0.35, 1.0)) * fi, -fi * (0.055 + 0.04 * f2));
        fAccum += sampleTextRGBA(fUv).a * (1.0 - fi * 0.68) * 0.38;
      }
      ts = sampleTextRGBA(tuv);
      float intensity = clamp(fAccum * (0.72 + 0.5 * f1), 0.0, 1.3);
      tAura = fireRamp(intensity * 0.88, accent) * intensity * (0.85 + 0.35 * uBeatPulse);
      ts.rgb = mix(ts.rgb, fireRamp(0.95, accent), 0.28 * ts.a);
    } else if (uTextFx == 10) {
      // 10. NEÓN TUBO / CONTORNO HUECO BRILLANTE
      vec4 base = sampleTextRGBA(tuv);
      vec2 txIn = textStep * 0.85;
      vec2 txOut = textStep * 1.65;
      float dil = max(
        max(sampleTextRGBA(tuv + vec2(txIn.x, 0.0)).a, sampleTextRGBA(tuv - vec2(txIn.x, 0.0)).a),
        max(sampleTextRGBA(tuv + vec2(0.0, txIn.y)).a, sampleTextRGBA(tuv - vec2(0.0, txIn.y)).a)
      );
      float erd = min(
        min(sampleTextRGBA(tuv + vec2(txIn.x, 0.0)).a, sampleTextRGBA(tuv - vec2(txIn.x, 0.0)).a),
        min(sampleTextRGBA(tuv + vec2(0.0, txIn.y)).a, sampleTextRGBA(tuv - vec2(0.0, txIn.y)).a)
      );
      float haloWide = max(
        max(sampleTextRGBA(tuv + vec2(txOut.x, 0.0)).a, sampleTextRGBA(tuv - vec2(txOut.x, 0.0)).a),
        max(sampleTextRGBA(tuv + vec2(0.0, txOut.y)).a, sampleTextRGBA(tuv - vec2(0.0, txOut.y)).a)
      );
      float tubeEdge = clamp(dil - erd, 0.0, 1.0);
      float pulseTravel = 0.65 + 0.35 * sin(tuv.x * 14.0 - uTime * 4.5);
      vec3 tubeCol = mix(accent, vec3(1.0), 0.52) * tubeEdge * (1.25 + 0.4 * uBeatPulse) * pulseTravel;
      tAura = accent * clamp(haloWide - base.a, 0.0, 1.0) * 0.85;
      ts = vec4(tubeCol + base.rgb * 0.22, clamp(tubeEdge + base.a * 0.32, 0.0, 1.0));
    } else if (uTextFx == 11) {
      // 11. CRISTAL / VIDRIO REFRACTIVO EN LETRAS
      vec4 base = sampleTextRGBA(tuv);
      float ax1 = sampleTextRGBA(tuv + vec2(textStep.x, 0.0)).a;
      float ax0 = sampleTextRGBA(tuv - vec2(textStep.x, 0.0)).a;
      float ay1 = sampleTextRGBA(tuv + vec2(0.0, textStep.y)).a;
      float ay0 = sampleTextRGBA(tuv - vec2(0.0, textStep.y)).a;
      vec2 grad = vec2(ax1 - ax0, ay1 - ay0);
      vec2 refrUv = clamp(uv + grad * 0.055, 0.002, 0.998);
      vec3 bgR = vec3(
        texture(uTexComposite, clamp(refrUv + vec2(0.006, 0.0), 0.002, 0.998)).r,
        texture(uTexComposite, refrUv).g,
        texture(uTexComposite, clamp(refrUv - vec2(0.006, 0.0), 0.002, 0.998)).b
      );
      vec3 nG = normalize(vec3(-grad * 4.0, 0.68));
      float spec = pow(max(dot(nG, normalize(vec3(0.45, 0.65, 0.60))), 0.0001), 7.0);
      float edgeG = clamp(length(grad) * 1.4, 0.0, 1.0);
      vec3 crystal = mix(bgR * 1.45, base.rgb, 0.28) + accent * (edgeG * 0.90 + 0.16) + vec3(1.0) * spec * 0.85;
      ts = vec4(crystal * base.a, base.a);
    } else if (uTextFx == 12) {
      // 12. HOLOGRAMA 3D + LÍNEAS DE ESCANEO
      vec2 pSh = vec2(0.04 * cos(uTime * 0.5) / max(tAspect * 0.35, 1.0), 0.04 * sin(uTime * 0.6));
      vec3 cCyan = mix(accent, vec3(0.15, 0.92, 1.0), 0.48);
      vec3 hCol = vec3(0.0);
      float hA = 0.0;
      for (int i = 0; i < 3; i++) {
        float fi = float(i);
        vec4 es = sampleTextRGBA(tuv + pSh * (fi - 1.0));
        float w = (i == 1) ? 1.0 : 0.45;
        vec3 lt = (i == 1) ? mix(es.rgb, cCyan, 0.36) : cCyan * 0.85;
        hCol = max(hCol, lt * w * es.a);
        hA = max(hA, es.a * w);
      }
      float scan = 0.68 + 0.32 * sin(tuv.y * 65.0 - uTime * 7.5);
      hCol = hCol * scan * (1.05 + 0.25 * uBeatPulse);
      ts = vec4(hCol, hA);
    } else if (uTextFx == 13) {
      // 13. CHISPAS / ENERGÍA ELÉCTRICA
      ts = sampleTextRGBA(tuv);
      float nb = max(max(sampleTextRGBA(tuv + vec2(textStep.x, 0.0)).a, sampleTextRGBA(tuv - vec2(textStep.x, 0.0)).a),
                     max(sampleTextRGBA(tuv + vec2(0.0, textStep.y)).a, sampleTextRGBA(tuv - vec2(0.0, textStep.y)).a));
      float rim = clamp(nb - ts.a, 0.0, 1.0);
      float sp = sparkField(tuv, uTime, max(tAspect * 0.45, 1.0)) * smoothstep(1.3, 0.2, length((tuv - 0.5) * vec2(1.0, 1.3)));
      vec3 enCol = mix(accent, vec3(1.0, 0.96, 0.82), 0.42);
      tAura = enCol * (sp * 0.78 + rim * (0.8 + 0.5 * uBeatPulse));
      ts.rgb += enCol * sp * 0.25 * ts.a;
    } else {
      ts = sampleTextRGBA(tuv);
      if (uTextFx == 1) {
        float nb = max(max(sampleTextRGBA(tuv + vec2(textStep.x, 0.0)).a, sampleTextRGBA(tuv - vec2(textStep.x, 0.0)).a),
                       max(sampleTextRGBA(tuv + vec2(0.0, textStep.y)).a, sampleTextRGBA(tuv - vec2(0.0, textStep.y)).a));
        float halo = clamp(nb - ts.a, 0.0, 1.0) * (0.6 + 0.6 * uBeatPulse);
        ts = vec4(ts.rgb + accent * halo * 1.3, clamp(ts.a + halo * 0.85, 0.0, 1.0));
      }
    }

    if (uTextFx == 5) {
      // SILUETA: los visuales brillan dentro de las letras y se oscurece el resto
      color = mix(color * (1.0 - 0.7 * textFade * max(uTextBackdrop, 0.35)), color * 1.45 + accent * 0.12, ts.a * textFade);
      color += accent * textRevFlash * ts.a * textFade;
    } else {
      color *= (1.0 - tBack * uTextBackdrop * textFade * 0.85);
      color += tAura * textFade;
      // ts.rgb ya viene multiplicado por alfa
      color = color * (1.0 - ts.a * textFade) + (ts.rgb + accent * textRevFlash * ts.a) * textFade;
    }
  }

  // 5. LIVE PERFORMANCE MOMENTARY & KILL OVERRIDES
  // Strobe Burst: 18 Hz shutter in unrestricted mode, max 3 Hz when the photosensitive safety limiter is on
  if (uStrobeBurst > 0.5) {
    float burstHz = (uSafeStrobe == 1) ? 3.0 : 18.0;
    float burstGate = step(0.45, fract(uTime * burstHz));
    color = mix(color * 0.05, color * 1.6 + vec3(0.35), burstGate);
  }

  // Flash Button (Blinding festival white-out overdrive)
  if (uFlash > 0.01) {
    color = mix(color, vec3(1.0), uFlash * 0.88);
  }

  // B/W Monochrome Kill (High-contrast razor luminance)
  if (uMonochrome > 0.5) {
    float luma = dot(color, vec3(0.299, 0.587, 0.114));
    luma = smoothstep(0.05, 0.92, luma * 1.15);
    color = vec3(luma);
  }

  // Invert Kill
  if (uInvert > 0.5) {
    color = 1.0 - color;
  }

  // 5.3 SLICE OUTLINE FX ENGINE (11 ANIMATED BORDER / CHASER / BEAT MODES)
  if (uSliceOutlineMode > 0) {
    vec2 physSize = max(sliceSizeNorm * vec2(aspect, 1.0), vec2(0.02));
    float dLeft   = sliceBoxUv.x * physSize.x;
    float dRight  = (1.0 - sliceBoxUv.x) * physSize.x;
    float dTop    = (1.0 - sliceBoxUv.y) * physSize.y;
    float dBottom = sliceBoxUv.y * physSize.y;

    float edgeDist = min(min(dLeft, dRight), min(dTop, dBottom));
    float perimLen = 2.0 * (physSize.x + physSize.y);

    float perimPos = 0.0;
    float edgeSideId = 0.0;
    if (dTop <= dRight && dTop <= dBottom && dTop <= dLeft) {
      perimPos = sliceBoxUv.x * physSize.x;
      edgeSideId = 0.0;
    } else if (dRight <= dTop && dRight <= dBottom && dRight <= dLeft) {
      perimPos = physSize.x + (1.0 - sliceBoxUv.y) * physSize.y;
      edgeSideId = 1.0;
    } else if (dBottom <= dTop && dBottom <= dRight && dBottom <= dLeft) {
      perimPos = physSize.x + physSize.y + (1.0 - sliceBoxUv.x) * physSize.x;
      edgeSideId = 2.0;
    } else {
      perimPos = 2.0 * physSize.x + physSize.y + sliceBoxUv.y * physSize.y;
      edgeSideId = 3.0;
    }
    float perimT = fract(perimPos / max(perimLen, 0.001));

    float alongX = min(sliceBoxUv.x, 1.0 - sliceBoxUv.x) * physSize.x;
    float alongY = min(sliceBoxUv.y, 1.0 - sliceBoxUv.y) * physSize.y;
    float cornerDist = max(alongX, alongY);

    float baseW = mix(0.004, 0.036, clamp(uSliceOutlineWidth, 0.0, 1.0));
    float wCur = baseW;
    float intensity = clamp(uSliceOutlineIntensity, 0.05, 1.0);
    float sliceRatio = (sliceTotal > 1.5) ? (sliceIndex / max(sliceTotal - 1.0, 1.0)) : 0.0;

    float effMask = 0.0;
    float glowAmt = 0.0;

    if (uSliceOutlineMode == 1) {
      // 1. Neón Fijo
      effMask = 0.85 + 0.15 * uBeatPulse;
    } else if (uSliceOutlineMode == 2) {
      // 2. Chaser Perímetro
      float head = fract(uOutlinePhase * 0.45 + sliceIndex * 0.17);
      float distBehind = fract(head - perimT);
      float trail = smoothstep(0.42, 0.0, distBehind);
      float tip = smoothstep(0.06, 0.0, min(distBehind, 1.0 - distBehind));
      effMask = 0.10 + trail * 0.85 + tip * 0.35;
    } else if (uSliceOutlineMode == 3) {
      // 3. Doble Chaser Opuesto
      float h1 = fract(uOutlinePhase * 0.48 + sliceIndex * 0.13);
      float h2 = fract(-uOutlinePhase * 0.48 - sliceIndex * 0.13 + 0.5);
      float d1 = min(abs(perimT - h1), 1.0 - abs(perimT - h1));
      float d2 = min(abs(perimT - h2), 1.0 - abs(perimT - h2));
      float b1 = smoothstep(0.18, 0.0, d1);
      float b2 = smoothstep(0.18, 0.0, d2);
      effMask = 0.08 + max(b1, b2) * 0.90 + (b1 * b2) * 0.45;
    } else if (uSliceOutlineMode == 4) {
      // 4. Secuencia al Beat
      if (sliceTotal > 1.5) {
        float activeIdx = mod(uBeatIndex, sliceTotal);
        float isCurrent = step(abs(activeIdx - sliceIndex), 0.25);
        float prevIdx = mod(uBeatIndex - 1.0 + sliceTotal, sliceTotal);
        float isPrev = step(abs(prevIdx - sliceIndex), 0.25);
        effMask = 0.10 + isCurrent * (0.75 + 0.35 * uBeatPulse) + isPrev * 0.28 * (1.0 - uBeatPhase);
      } else {
        float activeSide = mod(uBeatIndex, 4.0);
        float isCurrentSide = step(abs(activeSide - edgeSideId), 0.25);
        effMask = 0.12 + isCurrentSide * (0.75 + 0.35 * uBeatPulse);
      }
    } else if (uSliceOutlineMode == 5) {
      // 5. Ping-Pong Slices
      if (sliceTotal > 1.5) {
        float ping = abs(fract(uOutlinePhase * 0.28) * 2.0 - 1.0) * (sliceTotal - 1.0);
        float prox = smoothstep(1.15, 0.0, abs(ping - sliceIndex));
        effMask = 0.08 + prox * 0.95;
      } else {
        float sidePing = abs(fract(uOutlinePhase * 0.35) * 2.0 - 1.0) * 3.0;
        float proxS = smoothstep(1.1, 0.0, abs(sidePing - edgeSideId));
        effMask = 0.10 + proxS * 0.92;
      }
    } else if (uSliceOutlineMode == 6) {
      // 6. Latido de Graves
      float k = max(uAudioFFT.x, uBeatPulse);
      wCur = baseW * (0.75 + k * 1.15);
      effMask = 0.72 + 0.35 * k;
      float echoPos = baseW * (1.8 + fract(uOutlinePhase * 0.5) * 3.2);
      float echoLine = smoothstep(baseW * 0.9, 0.0, abs(edgeDist - echoPos)) * (0.35 + 0.45 * k);
      glowAmt += echoLine * 0.55;
    } else if (uSliceOutlineMode == 7) {
      // 7. Esquinas LED
      float bracketLen = min(physSize.x, physSize.y) * (0.20 + 0.12 * uBeatPulse);
      float inBracket = smoothstep(bracketLen + baseW, bracketLen * 0.78, cornerDist);
      effMask = inBracket * (0.88 + 0.20 * uBeatPulse);
    } else if (uSliceOutlineMode == 8) {
      // 8. Segmentos Giratorios
      float dashPhase = fract(perimT * 8.0 - uOutlinePhase * 0.85);
      float dash = smoothstep(0.55, 0.45, dashPhase) * smoothstep(0.0, 0.08, dashPhase);
      effMask = 0.08 + dash * 0.94;
    } else if (uSliceOutlineMode == 9) {
      // 9. Ola de Barrido
      float waveCoord = canvasUv.x * 0.8 + canvasUv.y * 0.45 - uOutlinePhase * 0.75;
      float wBand = 0.5 + 0.5 * cos(waveCoord * TAU);
      effMask = 0.12 + pow(max(wBand, 0.0001), 2.5) * 0.95;
    } else if (uSliceOutlineMode == 10) {
      // 10. Chispas / Estrobo Borde
      float segId = floor(perimT * 24.0);
      float tRate = (uSafeStrobe == 1) ? 2.8 : 9.0;
      float tick = floor(uTime * tRate + uOutlinePhase);
      float rnd = fract(sin((segId * 17.31 + tick * 53.7 + sliceIndex * 11.1) * 12.9898) * 43758.5453);
      float spark = smoothstep(0.45, 0.92, rnd);
      effMask = 0.08 + spark * 0.96;
    } else {
      // 11. Doble Marco + Eco
      effMask = 0.82 + 0.18 * uBeatPulse;
      float innerOffset = baseW * (2.6 + 1.4 * sin(uOutlinePhase * 1.4));
      float innerRing = smoothstep(baseW * 1.1, baseW * 0.25, abs(edgeDist - innerOffset));
      glowAmt += innerRing * 0.80;
    }

    float borderLine = smoothstep(wCur * 1.15, wCur * 0.35, edgeDist);
    float borderBloom = exp(-max(edgeDist - wCur * 0.35, 0.0) / max(wCur * 1.85, 0.004)) * 0.55;
    float finalMask = clamp((borderLine * 0.92 + borderBloom) * effMask + glowAmt, 0.0, 1.35);

    vec3 accentA = clamp(uLogoAccentCol, vec3(0.08), vec3(0.92));
    vec3 accentB = clamp(0.5 + 0.5 * cos(TAU * (vec3(0.55, 0.72, 0.92) + vec3(0.12) + perimT * 0.08)), vec3(0.08), vec3(0.92));
    vec3 outCol = accentA;
    if (uSliceOutlineColor == 1) {
      outCol = vec3(0.84, 0.87, 0.92);
    } else if (uSliceOutlineColor == 2) {
      float beatParity = mod(uBeatIndex + sliceIndex, 2.0);
      outCol = mix(accentA, accentB, beatParity);
    } else if (uSliceOutlineColor == 3) {
      float hueT = fract(perimT + uOutlinePhase * 0.18 + sliceRatio * 0.35);
      outCol = clamp(0.52 + 0.45 * cos(TAU * (hueT + vec3(0.0, 0.33, 0.67))), vec3(0.05), vec3(0.92));
    } else if (uSliceOutlineColor == 4) {
      float idHue = fract(sliceIndex * 0.27 + 0.12);
      outCol = clamp(0.52 + 0.45 * cos(TAU * (idHue + vec3(0.0, 0.33, 0.67))), vec3(0.05), vec3(0.92));
    }

    vec3 neonOut = outCol * finalMask * intensity;
    float oPeak = max(neonOut.r, max(neonOut.g, neonOut.b));
    if (oPeak > 0.88) neonOut *= 0.88 / oPeak;
    color = clamp(color + neonOut, 0.0, 0.96);
  }

  // 5.5 STAGE MAPPING & SLICE CALIBRATION TEST CARD OVERLAY
  if (uMapTestGrid == 1) {
    vec2 bDist = min(sliceBoxUv, 1.0 - sliceBoxUv);
    float sliceBorder = smoothstep(0.012, 0.003, min(bDist.x, bDist.y));
    float centerCross = max(
      smoothstep(0.005, 0.001, abs(sliceBoxUv.x - 0.5)),
      smoothstep(0.005, 0.001, abs(sliceBoxUv.y - 0.5))
    );
    float diag = max(
      smoothstep(0.004, 0.001, abs(sliceBoxUv.x - sliceBoxUv.y)),
      smoothstep(0.004, 0.001, abs(sliceBoxUv.x - (1.0 - sliceBoxUv.y)))
    ) * 0.45;
    vec2 cRel = (sliceBoxUv - 0.5) * vec2(aspect * sliceAspectScale.x, sliceAspectScale.y);
    float ring = smoothstep(0.008, 0.002, abs(length(cRel) - 0.25));

    vec3 gridCol = vec3(0.0, 0.95, 1.0) * (sliceBorder + ring) + vec3(1.0, 0.72, 0.0) * (centerCross + diag);
    float gridMask = clamp(sliceBorder + centerCross * 0.85 + ring * 0.85 + diag, 0.0, 1.0);
    color = mix(color * 0.55, gridCol, gridMask);
  }

  // 5.8 OUTPUT MASTER: COLOR TEMPERATURE & BRIGHTNESS (applied last so it also dims logo, grid and flashes)
  float temp = clamp(uColorTemp, -1.0, 1.0);
  color *= vec3(1.0 + 0.10 * temp, 1.0 + 0.01 * temp, 1.0 - 0.16 * temp);
  color *= clamp(uMasterBright, 0.0, 1.0);

  // 5.9 EDGE BLENDING (fundido en la zona de solape) + MÁSCARAS NEGRAS EN COORDENADAS DE PANTALLA
  color *= edgeGain;
  vec2 screenUi = vec2(vUv.x, 1.0 - vUv.y);
  for (int i = 0; i < 4; i++) {
    vec4 r = uMaskRect[i];
    if (r.z > 0.0005 && r.w > 0.0005) {
      float fe = max(uMaskFeather[i], 0.0005);
      vec2 dLo = screenUi - r.xy;
      vec2 dHi = (r.xy + r.zw) - screenUi;
      float inside = smoothstep(0.0, fe, min(min(dLo.x, dLo.y), min(dHi.x, dHi.y)));
      color *= (1.0 - inside);
    }
  }

  // 6. BACKGROUND & ALPHA / LUMA / CHROMA KEY OUTPUT MODE FOR RESOLUME
  float outAlpha = 1.0;
  if (uBgMode == 1) {
    // True 32-bit Straight Alpha channel: 0.0 on black background, 1.0 on geometry
    float peakChannel = max(color.r, max(color.g, color.b));
    float luma = dot(color, vec3(0.299, 0.587, 0.114));
    outAlpha = clamp(smoothstep(0.012, 0.22, max(peakChannel, luma)), 0.0, 1.0);
    // Un-premultiply anti-aliased edge pixels so colors stay 100% vibrant over transparent background
    color = (outAlpha > 0.005) ? clamp(color / outAlpha, 0.0, 1.0) : vec3(0.0);
  } else if (uBgMode == 2) {
    // Broadcast Chroma Key Green (#00FF00) for HDMI / Capture Card workflows without RGBA
    float peakChannel = max(color.r, max(color.g, color.b));
    float shapeMask = clamp(smoothstep(0.015, 0.22, peakChannel), 0.0, 1.0);
    vec3 pureColor = (shapeMask > 0.005) ? clamp(color / shapeMask, 0.0, 1.0) : vec3(0.0);
    color = mix(vec3(0.0, 1.0, 0.0), pureColor, shapeMask);
    outAlpha = 1.0;
  }

  fragColor = vec4(clamp(color, 0.0, 1.0), outAlpha);
}
`;

export const SIGNAGE_ZONE_SHADER_SRC = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uTexMedia;
uniform float uMediaMix;
uniform vec2 uUvScale;
uniform int uTransMode;
uniform vec2 uTrans;
uniform float uMasterBright;
uniform float uColorTemp;
uniform float uBlackout;
uniform int uMapTestGrid;
uniform vec2 uResolution;
uniform int uBgMode;

vec4 sampleMediaRaw(vec2 muv) {
  vec4 p = texture(uTexMedia, vec2(muv.x, 1.0 - muv.y));
  vec3 straight = (p.a > 0.002) ? clamp(p.rgb / p.a, 0.0, 1.0) : vec3(0.0);
  return vec4(straight, p.a);
}

void main() {
  if (uBlackout > 0.5) {
    fragColor = vec4(0.0, 0.0, 0.0, (uBgMode == 1) ? 0.0 : 1.0);
    return;
  }

  vec2 muv = (vUv - 0.5) * uUvScale + 0.5;
  float transAlpha = 1.0;
  float tp = clamp(uTrans.x, 0.0, 1.0);
  float tdir = uTrans.y;
  float te = smoothstep(0.0, 1.0, tp);

  if (uTransMode > 0 && tp > 0.001) {
    if (uTransMode == 1) {
      transAlpha = 1.0 - te;
    } else if (uTransMode == 2) {
      float z = (tdir < 0.0) ? (1.0 + 0.14 * te) : (1.0 - 0.14 * te);
      muv = (muv - 0.5) / max(z, 0.2) + 0.5;
      transAlpha = 1.0 - te;
    } else if (uTransMode == 3) {
      muv.x += (tdir < 0.0) ? (te * 0.55) : (-te * 0.55);
      transAlpha = 1.0 - te * 0.85;
    } else if (uTransMode == 4) {
      float fe = 0.09;
      if (tdir < 0.0) {
        float edge = te * (1.0 + fe);
        transAlpha = smoothstep(edge - fe, edge, vUv.x);
      } else {
        float rev = 1.0 - te;
        float edge = rev * (1.0 + fe);
        transAlpha = 1.0 - smoothstep(edge - fe, edge, vUv.x);
      }
    } else if (uTransMode == 5) {
      float distC = length((vUv - 0.5) * vec2(1.0, 0.72));
      float rad = (1.0 - te) * 0.72;
      transAlpha = 1.0 - smoothstep(rad - 0.09, rad + 0.02, distC);
    }
  }

  vec3 color = vec3(0.0);
  if (uMediaMix > 0.003 && transAlpha > 0.001 && muv.x >= 0.0 && muv.x <= 1.0 && muv.y >= 0.0 && muv.y <= 1.0) {
    vec4 raw = sampleMediaRaw(muv);
    float a = clamp(uMediaMix * raw.a * transAlpha, 0.0, 1.0);
    color = raw.rgb * a;
  }

  if (uMapTestGrid == 1) {
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 bDist = min(vUv, 1.0 - vUv);
    float border = smoothstep(0.015, 0.004, min(bDist.x, bDist.y));
    float crossLine = max(
      smoothstep(0.006, 0.0015, abs(vUv.x - 0.5)),
      smoothstep(0.006, 0.0015, abs(vUv.y - 0.5))
    );
    float diag = max(
      smoothstep(0.005, 0.0015, abs(vUv.x - vUv.y)),
      smoothstep(0.005, 0.0015, abs(vUv.x - (1.0 - vUv.y)))
    ) * 0.45;
    vec2 cRel = (vUv - 0.5) * vec2(aspect, 1.0);
    float ring = smoothstep(0.010, 0.0025, abs(length(cRel) - 0.25));
    vec3 gridCol = vec3(1.0, 0.15, 0.75) * (border + ring) + vec3(1.0, 0.78, 0.0) * (crossLine + diag);
    float gridMask = clamp(border + crossLine * 0.85 + ring * 0.85 + diag, 0.0, 1.0);
    color = mix(color * 0.55, gridCol, gridMask);
  }

  float temp = clamp(uColorTemp, -1.0, 1.0);
  color *= vec3(1.0 + 0.10 * temp, 1.0 + 0.01 * temp, 1.0 - 0.16 * temp);
  color *= clamp(uMasterBright, 0.0, 1.0);

  float outAlpha = 1.0;
  if (uBgMode == 1) {
    float peakChannel = max(color.r, max(color.g, color.b));
    float luma = dot(color, vec3(0.299, 0.587, 0.114));
    outAlpha = clamp(smoothstep(0.012, 0.22, max(peakChannel, luma)), 0.0, 1.0);
    color = (outAlpha > 0.005) ? clamp(color / outAlpha, 0.0, 1.0) : vec3(0.0);
  } else if (uBgMode == 2) {
    float peakChannel = max(color.r, max(color.g, color.b));
    float shapeMask = clamp(smoothstep(0.015, 0.22, peakChannel), 0.0, 1.0);
    vec3 pureColor = (shapeMask > 0.005) ? clamp(color / shapeMask, 0.0, 1.0) : vec3(0.0);
    color = mix(vec3(0.0, 1.0, 0.0), pureColor, shapeMask);
    outAlpha = 1.0;
  }

  fragColor = vec4(clamp(color, 0.0, 1.0), outAlpha);
}
`;
