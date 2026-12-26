/**
 * AETHER-VJ: Extra Shaders Pack 32 — Mega-Banks CST16 & GBO16 (Indices 1112..1143)
 *   - BANK CST16 (1112..1127) [CST16]: Orbit Constellation — Cyan/Magenta HUD Frames, Plexus & Orbs (16)
 *   - BANK GBO16 (1128..1143) [GBO16]: Gobo Effects, Pro Minimal & Stack — High-Contrast Stage Shutters (16)
 */

import { COMMON_GLSL_HEADER } from './common.glsl.js';

// ============================================================================
// BANK CST16 (1112..1127): ORBIT CONSTELLATION — CYAN/MAGENTA HUD & PLEXUS
// ============================================================================

const SHADER_CST16_BOWTIE_NEON_FRAME = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec2 pm = vec2(abs(p.x), abs(p.y));
  vec3 cCyan = mix(vec3(0.14, 0.96, 0.88), proPalette(0.48), 0.25);
  vec3 cMag = mix(vec3(0.96, 0.24, 0.94), proPalette(0.84), 0.25);
  float w = mix(0.006, 0.016, uThickness);
  float s1 = sdSegment(pm, vec2(0.06, 0.16), vec2(0.68, 0.42 + 0.06 * sin(t)));
  float s2 = sdSegment(pm, vec2(0.68, 0.42 + 0.06 * sin(t)), vec2(0.68, 0.0));
  vec3 col = renderNeonTube(s1, w, cMag) + renderNeonTube(s2, w, cCyan);
  col += renderNeonTube(sdSegment(pm, vec2(0.18, 0.28), vec2(0.56, 0.04)), w * 0.8, cCyan) * 0.72;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CST16_CHEVRON_X_GATE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  vec2 pm = vec2(abs(p.x), abs(p.y));
  vec3 cCyan = mix(vec3(0.14, 0.96, 0.88), proPalette(0.48), 0.25);
  vec3 cMag = mix(vec3(0.96, 0.24, 0.94), proPalette(0.84), 0.25);
  float w = mix(0.008, 0.020, uThickness);
  float shift = 0.06 * sin(t * 1.4);
  float inner = sdSegment(pm, vec2(0.08 + shift, 0.0), vec2(0.32 + shift, 0.56));
  float outer = sdSegment(pm, vec2(0.24 - shift, 0.0), vec2(0.48 - shift, 0.56));
  vec3 col = renderNeonTube(inner, w, cCyan) + renderNeonTube(outer, w, cMag);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CST16_RECT_TUNNEL_HUD = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.50;
  vec3 cCyan = mix(vec3(0.14, 0.96, 0.88), proPalette(0.48), 0.25);
  vec3 cMag = mix(vec3(0.96, 0.24, 0.94), proPalette(0.84), 0.25);
  vec3 col = vec3(0.0);
  float w = mix(0.004, 0.012, uThickness);
  for (int i = 0; i < 7; i++) {
    float fi = float(i);
    float z = fract(fi / 7.0 + t * 0.30);
    vec2 b = vec2(0.18, 0.11) * exp(z * 2.25);
    float env = smoothstep(0.04, 0.18, z) * (1.0 - smoothstep(0.84, 1.0, z));
    col += renderNeonTube(abs(sdBox2D(p, b)), w, (mod(fi, 2.0) < 0.5) ? cCyan : cMag) * env;
  }
  col += mix(cCyan, cMag, 0.5) * exp(-length(p) * 4.2) * (0.75 + 0.45 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CST16_PLEXUS_MESH_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 cMint = mix(vec3(0.24, 1.0, 0.78), proPalette(0.46), 0.25);
  vec3 col = vec3(0.0);
  vec2 pts[8];
  for (int i = 0; i < 8; i++) {
    float fi = float(i);
    pts[i] = vec2(
      0.55 * sin(t * 0.45 + fi * 1.7),
      0.42 * cos(t * 0.38 + fi * 2.3)
    );
    col += cMint * exp(-length(p - pts[i]) * 26.0) * 1.1;
  }
  float w = mix(0.0022, 0.006, uThickness);
  for (int i = 0; i < 8; i++) {
    for (int j = i + 1; j < 8; j++) {
      float dist = length(pts[i] - pts[j]);
      if (dist < 0.72) {
        col += cMint * (w / max(sdSegment(p, pts[i], pts[j]) + w * 0.4, 0.002)) * (1.0 - dist / 0.72) * 0.68;
      }
    }
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CST16_CUBE_ASSEMBLY_ROW = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 cCyan = mix(vec3(0.16, 0.94, 0.84), proPalette(0.48), 0.25);
  vec3 cMag = mix(vec3(0.92, 0.24, 0.88), proPalette(0.84), 0.25);
  vec3 col = vec3(0.0);
  float w = mix(0.0035, 0.01, uThickness);
  for (int i = -2; i <= 2; i++) {
    float fi = float(i);
    float dy = 0.08 * sin(t * 1.4 + fi);
    col += renderNeonTube(abs(sdSquare(p - vec2(fi * 0.34, dy), 0.12)), w, cCyan) * 0.82;
    col += renderNeonTube(abs(sdSquare(p - vec2(fi * 0.34, 0.34 - dy), 0.09)), w * 0.8, cMag) * 0.72;
    col += renderNeonTube(abs(sdSquare(p - vec2(fi * 0.34, -0.34 - dy), 0.09)), w * 0.8, cMag) * 0.72;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CST16_DASH_SPIN_RADAR = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec3 cCyan = mix(vec3(0.16, 0.98, 0.74), proPalette(0.44), 0.25);
  vec3 cMag = mix(vec3(0.98, 0.22, 0.76), proPalette(0.86), 0.25);
  float arc1 = step(0.15, sin(a * 4.0 + t * 1.2));
  float arc2 = step(0.25, sin(a * 6.0 - t * 1.6));
  vec3 col = renderNeonTube(abs(r - 0.56), mix(0.012, 0.032, uThickness), cCyan) * arc1;
  col += renderNeonTube(abs(r - 0.34), mix(0.010, 0.026, uThickness), cMag) * arc2;
  col += cMag * exp(-r * 5.2) * (0.7 + 0.5 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CST16_FULL_ORBIT_WAVE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec2 pm = vec2(abs(p.x), p.y);
  vec3 cCyan = mix(vec3(0.18, 0.96, 0.92), proPalette(0.50), 0.25);
  vec3 cWht = vec3(0.94, 0.98, 1.0);
  float w = mix(0.005, 0.013, uThickness);
  float line1 = abs(p.y - (-0.18 + 0.16 * sin(pm.x * 4.0 - t * 1.2)));
  float line2 = abs(p.y - ( 0.28 - 0.10 * cos(pm.x * 3.0 + t * 1.0)));
  vec3 col = renderNeonTube(line1, w, cCyan) + renderNeonTube(line2, w * 0.8, cWht) * 0.72;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CST16_GATE_RISE_STAIRS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec2 pm = vec2(abs(p.x), abs(p.y));
  vec3 cCyan = mix(vec3(0.16, 0.98, 0.88), proPalette(0.48), 0.25);
  vec3 cMag = mix(vec3(0.98, 0.22, 0.88), proPalette(0.84), 0.25);
  vec3 col = vec3(0.0);
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    vec2 center = vec2(0.55 - fi * 0.06, 0.12 + fi * 0.09);
    float dBox = sdBox2D(pm - center, vec2(0.22 + 0.04 * sin(t + fi), 0.025));
    col += ((p.x > 0.0) ? cCyan : cMag) * flatFill(dBox) * (0.55 + 0.45 * (fi / 5.0));
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CST16_LINE_RISE_DIAMOND = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 cWht = mix(vec3(0.94, 0.98, 0.96), proPalette(0.48), 0.15);
  float w = mix(0.008, 0.022, uThickness);
  vec3 col = renderNeonTube(abs(sdDiamond(p, 0.42 + 0.04 * sin(t * 2.0))), w, cWht);
  col += renderNeonTube(abs(p.y - 0.10), w * 0.7, cWht) * smoothstep(0.36, 0.44, abs(p.x));
  col += renderNeonTube(abs(p.y + 0.10), w * 0.7, cWht) * smoothstep(0.36, 0.44, abs(p.x));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CST16_ORB_ABSTRACT_CORE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec3 cCyan = mix(vec3(0.16, 0.98, 0.88), proPalette(0.48), 0.25);
  vec3 cMag = mix(vec3(0.98, 0.24, 0.96), proPalette(0.84), 0.25);
  vec3 col = mix(cMag, vec3(1.0), 0.45) * exp(-r * 6.2) * (1.0 + 0.5 * uBeatPulse);
  col += renderNeonTube(abs(r - 0.24), mix(0.008, 0.022, uThickness), cCyan);
  float ticks = step(0.2, sin(a * 24.0 + t * 0.8));
  col += renderNeonTube(abs(r - 0.62), mix(0.014, 0.032, uThickness), mix(cCyan, vec3(1.0), 0.35)) * ticks * 0.85;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CST16_ORB_BUMP_SCOPE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.50;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec3 cMag = mix(vec3(0.98, 0.26, 0.98), proPalette(0.84), 0.25);
  vec3 cWht = vec3(0.95, 0.98, 1.0);
  float bump = 0.04 * sin(a * 12.0 + t * 2.4) * (0.5 + 0.8 * uAudioFFT.x);
  vec3 col = cMag * (1.0 - smoothstep(0.10, 0.19, r)) * (0.9 + 0.4 * uBeatPulse);
  col += renderNeonTube(abs(r - 0.24 - bump), mix(0.004, 0.011, uThickness), cWht);
  col += renderNeonTube(abs(r - 0.52), mix(0.003, 0.008, uThickness), cWht) * step(0.0, sin(a + t * 0.8)) * 0.72;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CST16_ORB_EQ_SPECTRUM = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.52;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec3 cCyan = mix(vec3(0.16, 0.98, 0.88), proPalette(0.48), 0.25);
  float bars = step(0.35, fract(a / TAU * 36.0));
  float eqH = 0.24 + 0.18 * (0.5 + 0.5 * sin(a * 7.0 - t * 2.2)) * (0.65 + 0.55 * uAudioFFT.x);
  float eqMask = smoothstep(0.19, 0.21, r) * (1.0 - smoothstep(eqH, eqH + 0.02, r)) * bars;
  vec3 col = cCyan * (eqMask * 0.95 + exp(-r * 6.5) * 1.1) + vec3(0.95, 1.0, 1.0) * (1.0 - smoothstep(0.10, 0.16, r));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CST16_TWIN_ORBIT_LINK = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec2 pm = vec2(abs(p.x), p.y);
  vec3 cCyan = mix(vec3(0.16, 0.98, 0.88), proPalette(0.48), 0.25);
  vec3 cMag = mix(vec3(0.98, 0.24, 0.92), proPalette(0.84), 0.25);
  float w = mix(0.005, 0.013, uThickness);
  vec3 col = cCyan * exp(-length(pm - vec2(0.09, 0.0)) * 7.5);
  col += renderNeonTube(abs(length(pm - vec2(0.62, 0.0)) - 0.18), w, cMag);
  col += renderNeonTube(abs(pm.y) - (0.04 + 0.14 * exp(-pm.x * 2.2)), w * 0.8, mix(cCyan, cMag, 0.5)) * (1.0 - smoothstep(0.55, 0.68, pm.x));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CST16_ORB_RADIALS_TRI = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 cMag = mix(vec3(0.98, 0.22, 0.94), proPalette(0.84), 0.25);
  vec3 cCyan = mix(vec3(0.16, 0.98, 0.86), proPalette(0.48), 0.25);
  float w = mix(0.005, 0.014, uThickness);
  vec3 col = cMag * (1.0 - smoothstep(0.10, 0.18, length(p))) * (0.9 + 0.4 * uBeatPulse);
  col += renderNeonTube(abs(sdEquilateralTriangle(p, 0.48)), w, cMag);
  col += renderNeonTube(abs(length(vec2(abs(p.x), p.y) - vec2(0.62, -0.05)) - 0.16), w, cCyan);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CST16_ORGANIZED_ORBIT_X = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  vec2 pm = vec2(abs(p.x), abs(p.y));
  vec3 cCyan = mix(vec3(0.16, 0.98, 0.88), proPalette(0.48), 0.25);
  vec3 cMag = mix(vec3(0.98, 0.24, 0.94), proPalette(0.84), 0.25);
  float w = mix(0.006, 0.016, uThickness);
  float dStar = abs(sdDiamond(p, 0.28 + 0.04 * sin(t * 2.0)));
  vec3 col = renderNeonTube(dStar, w, cCyan);
  col += renderNeonTube(sdSegment(pm, vec2(0.24, 0.56), vec2(0.58, 0.18)), w, cMag);
  col += renderNeonTube(sdSegment(pm, vec2(0.58, 0.18), vec2(0.42, 0.0)), w, cMag);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CST16_POINT_PERSPECTIVE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec2 pm = vec2(abs(p.x), p.y);
  vec3 cMag = mix(vec3(0.98, 0.26, 0.98), proPalette(0.84), 0.25);
  vec3 cCyan = mix(vec3(0.16, 0.98, 0.88), proPalette(0.48), 0.25);
  float w = mix(0.004, 0.011, uThickness);
  float dD = sdDiamond(p, 0.34);
  vec3 col = cMag * flatFill(dD) * 0.55 + renderNeonTube(abs(dD), w, cCyan);
  col += renderNeonTube(abs(length(pm - vec2(0.52, 0.28)) - 0.18), w * 0.85, vec3(0.92, 0.96, 1.0)) * 0.72;
  col += cMag * exp(-length(p) * 3.8) * (0.7 + 0.4 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK GBO16 (1128..1143): GOBO EFFECTS, PRO MINIMAL & M1N1MAL STACK
// ============================================================================

const SHADER_GBO16_GOBO_MANDALA_STAR = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.38;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec3 cTint = mix(vec3(0.96, 0.98, 1.0), proPalette(0.55), 0.28);
  float spokes = sin(a * 6.0 + t * 0.25);
  float mask = step(0.15, abs(spokes)) * (1.0 - smoothstep(0.68, 0.78, r));
  float ring = step(0.45, fract(r * 8.0 - t * 0.4));
  vec3 col = cTint * max(mask * ring, 1.0 - smoothstep(0.08, 0.14, r));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_GBO16_GOBO_OPTICAL_TUNNEL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec2 q = p + vec2(0.10 * sin(t * 0.7), 0.08 * cos(t * 0.6));
  float r = max(length(q), 0.001);
  vec3 cTint = mix(vec3(0.95, 0.98, 1.0), proPalette(0.52), 0.26);
  float rings = smoothstep(-0.1, 0.1, sin(1.1 / r - t * 2.2));
  vec3 col = cTint * rings * (0.4 + 0.6 * smoothstep(0.08, 0.35, r));
  col += cTint * exp(-r * 4.2) * (0.7 + 0.4 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_GBO16_GOBO_DOT_DOME = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = max(length(p), 0.001);
  float a = atan(p.y, p.x);
  vec2 uv = vec2(a / TAU * 28.0, 0.85 / r + t * 0.65);
  vec2 f = fract(uv) - 0.5;
  float dotMask = 1.0 - smoothstep(0.28, 0.36, length(f));
  vec3 cTint = mix(vec3(0.96, 0.98, 1.0), proPalette(0.56), 0.26);
  vec3 col = cTint * dotMask * smoothstep(0.10, 0.38, r);
  col += cTint * exp(-r * 4.0) * 0.55;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_GBO16_GOBO_3D_CORRIDOR = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  vec3 cTint = mix(vec3(0.96, 0.98, 1.0), proPalette(0.58), 0.26);
  float z = max(abs(p.x), abs(p.y));
  vec2 uv = vec2(p.x / max(z, 0.12), p.y / max(z, 0.12)) * 2.4;
  float bars = step(0.45, fract(uv.x * 2.0)) * step(0.35, fract(0.5 / max(z, 0.08) + t * 0.5));
  vec3 col = cTint * bars * smoothstep(0.10, 0.36, z);
  col += renderNeonTube(abs(sdSquare(p, 0.28)), mix(0.005, 0.015, uThickness), cTint) * 0.85;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_GBO16_GOBO_SHATTER_WEB = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  float r = length(p);
  float a = atan(p.y, p.x);
  float sec = TAU / 8.0;
  float ma = abs(mod(a + t * 0.15, sec) - sec * 0.5);
  vec2 kp = vec2(cos(ma), sin(ma)) * r * 6.0;
  float web = min(abs(fract(kp.x) - 0.5), abs(fract(kp.y) - 0.5));
  vec3 cTint = mix(vec3(0.96, 0.98, 1.0), proPalette(0.62), 0.26);
  vec3 col = cTint * (1.0 - smoothstep(0.04, 0.12, web));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_GBO16_GOBO_SWIRL_VORTEX = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float r = max(length(p), 0.001);
  float a = atan(p.y, p.x);
  float swirl = sin(1.0 / r * 6.0 + a * 3.0 - t * 2.4);
  vec3 cTint = mix(vec3(0.96, 0.98, 1.0), proPalette(0.50), 0.25);
  vec3 col = cTint * smoothstep(-0.08, 0.08, swirl);
  col += cTint * exp(-r * 4.5) * 0.65;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_GBO16_GOBO_MANDALA_HEX = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.36;
  vec2 pm = vec2(abs(p.x), abs(p.y));
  vec3 cTint = mix(vec3(0.96, 0.98, 1.0), proPalette(0.54), 0.24);
  float d1 = abs(sdHexagon(pm - vec2(0.32, 0.24), 0.26));
  float d2 = abs(length(pm - vec2(0.0, 0.0)) - 0.34 - 0.04 * sin(t * 1.4));
  vec3 col = cTint * (1.0 - smoothstep(0.006, 0.022, min(d1, d2)));
  col += cTint * (1.0 - smoothstep(0.005, 0.018, abs(sin(length(p) * 32.0)))) * 0.45;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_GBO16_GOBO_OPTICAL_QUAD = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  vec2 pm = vec2(abs(p.x), abs(p.y));
  vec3 cTint = mix(vec3(0.96, 0.98, 1.0), proPalette(0.58), 0.26);
  float rings = abs(sin(length(p) * 36.0 - t * 2.0));
  float mask = flatFill(sdDiamond(p, 0.44));
  float quad = flatFill(sdSquare(pm - vec2(0.52, 0.36), 0.22));
  vec3 col = cTint * max(step(0.5, rings) * mask, quad * (1.0 - step(0.5, rings)));

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_GBO16_MINIMAL_HEX_TUNNEL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  vec3 cTint = mix(vec3(0.96, 0.98, 1.0), proPalette(0.52), 0.22);
  vec3 col = vec3(0.0);
  float w = mix(0.004, 0.012, uThickness);
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float z = fract(fi / 6.0 + t * 0.26);
    float rad = 0.09 * exp(z * 2.55);
    float env = smoothstep(0.04, 0.18, z) * (1.0 - smoothstep(0.84, 1.0, z));
    col += renderNeonTube(abs(sdHexagon(p * rot2D(z * 0.55), rad)), w, cTint) * env;
  }
  col += cTint * exp(-length(p) * 4.5) * 0.55;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_GBO16_MINIMAL_RING_FLOWER = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  vec3 cTint = mix(vec3(0.96, 0.98, 1.0), proPalette(0.56), 0.22);
  vec3 col = vec3(0.0);
  float w = mix(0.0025, 0.007, uThickness);
  for (int i = 0; i < 8; i++) {
    float fi = float(i);
    float ang = fi * (TAU / 8.0) + t * 0.18;
    vec2 c = vec2(cos(ang), sin(ang)) * 0.36;
    col += renderNeonTube(abs(length(p - c) - 0.22), w, cTint) * 0.58;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_GBO16_MINIMAL_WIRE_CUBES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec2 pm = vec2(abs(p.x), p.y);
  vec3 cTint = mix(vec3(0.96, 0.98, 1.0), proPalette(0.46), 0.24);
  vec3 col = vec3(0.0);
  float w = mix(0.003, 0.0085, uThickness);
  for (int i = 0; i < 5; i++) {
    float fi = float(i);
    vec2 qp = (pm - vec2(0.42, 0.0)) * rot2D(0.32 + fi * 0.16 + t * 0.28);
    col += renderNeonTube(abs(sdSquare(qp, 0.16 + fi * 0.045)), w, cTint) * 0.56;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_GBO16_MINIMAL_ARCH_SCAN = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec2 pm = vec2(abs(p.x), p.y);
  vec3 cIce = mix(vec3(0.36, 0.92, 1.0), proPalette(0.52), 0.28);
  float lines = abs(fract(pm.x * 8.0 - t * 0.4) - 0.5);
  float dArch = abs(length(vec2(pm.x * 0.7, pm.y * 1.15)) - 0.52);
  vec3 col = cIce * ((1.0 - smoothstep(0.0, 0.08, lines)) * 0.42 + (1.0 - smoothstep(0.0, 0.04, dArch)) * 0.95);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_GBO16_MINIMAL_DIAMOND_EYE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  vec3 cIce = mix(vec3(0.68, 0.96, 1.0), proPalette(0.50), 0.24);
  float d1 = abs(sdDiamond(p, 0.52 + 0.06 * sin(t * 1.4)));
  float d2 = sdDiamond(p, 0.28 + 0.04 * cos(t * 1.4));
  vec3 col = cIce * ((1.0 - smoothstep(0.04, 0.14, d1)) * 0.95 + (1.0 - smoothstep(0.0, 0.05, abs(d2))) * 0.65);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_GBO16_STACK_NEON_FRAMES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  vec3 cRed = mix(vec3(1.0, 0.16, 0.14), proPalette(0.02), 0.25);
  vec3 cGold = mix(vec3(1.0, 0.78, 0.12), proPalette(0.14), 0.25);
  vec3 col = vec3(0.0);
  float w = mix(0.006, 0.016, uThickness);
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float rad = 0.14 + fi * 0.11 + 0.02 * sin(t * 2.0 + fi);
    col += renderNeonTube(abs(sdSquare(p, rad)), w, (mod(fi, 2.0) < 0.5) ? cRed : cGold) * 0.85;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_GBO16_STACK_RIPPLE_RINGS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float r = length(p);
  vec3 cBlue = mix(vec3(0.24, 0.42, 1.0), proPalette(0.64), 0.28);
  vec3 cCyan = mix(vec3(0.20, 0.96, 1.0), proPalette(0.52), 0.28);
  float rings = fract(r * 7.5 - t * 0.85);
  float line = 1.0 - smoothstep(0.0, 0.16, abs(rings - 0.5));
  vec3 col = mix(cBlue, cCyan, 0.5 + 0.5 * sin(r * 16.0 - t * 2.0)) * line * 1.1;
  col += cCyan * exp(-r * 4.5) * 0.55;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_GBO16_STACK_LASER_STRINGS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.46;
  vec3 col = vec3(0.0);
  float w = mix(0.0025, 0.007, uThickness);
  for (int i = 0; i < 12; i++) {
    float fi = float(i);
    float u = (fi / 11.0) * 2.0 - 1.0;
    float y = p.y - (u * 0.42 + 0.18 * sin(p.x * 2.8 + u * 2.5 + t * 1.2));
    vec3 lc = proPalette(fract(0.08 + u * 0.18 + t * 0.04));
    col += renderNeonTube(abs(y), w, lc) * 0.52;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

export const EXTRA_SHADERS_CST_GBO = [
  // CST16 (1112..1127)
  SHADER_CST16_BOWTIE_NEON_FRAME,
  SHADER_CST16_CHEVRON_X_GATE,
  SHADER_CST16_RECT_TUNNEL_HUD,
  SHADER_CST16_PLEXUS_MESH_3D,
  SHADER_CST16_CUBE_ASSEMBLY_ROW,
  SHADER_CST16_DASH_SPIN_RADAR,
  SHADER_CST16_FULL_ORBIT_WAVE,
  SHADER_CST16_GATE_RISE_STAIRS,
  SHADER_CST16_LINE_RISE_DIAMOND,
  SHADER_CST16_ORB_ABSTRACT_CORE,
  SHADER_CST16_ORB_BUMP_SCOPE,
  SHADER_CST16_ORB_EQ_SPECTRUM,
  SHADER_CST16_TWIN_ORBIT_LINK,
  SHADER_CST16_ORB_RADIALS_TRI,
  SHADER_CST16_ORGANIZED_ORBIT_X,
  SHADER_CST16_POINT_PERSPECTIVE,
  // GBO16 (1128..1143)
  SHADER_GBO16_GOBO_MANDALA_STAR,
  SHADER_GBO16_GOBO_OPTICAL_TUNNEL,
  SHADER_GBO16_GOBO_DOT_DOME,
  SHADER_GBO16_GOBO_3D_CORRIDOR,
  SHADER_GBO16_GOBO_SHATTER_WEB,
  SHADER_GBO16_GOBO_SWIRL_VORTEX,
  SHADER_GBO16_GOBO_MANDALA_HEX,
  SHADER_GBO16_GOBO_OPTICAL_QUAD,
  SHADER_GBO16_MINIMAL_HEX_TUNNEL,
  SHADER_GBO16_MINIMAL_RING_FLOWER,
  SHADER_GBO16_MINIMAL_WIRE_CUBES,
  SHADER_GBO16_MINIMAL_ARCH_SCAN,
  SHADER_GBO16_MINIMAL_DIAMOND_EYE,
  SHADER_GBO16_STACK_NEON_FRAMES,
  SHADER_GBO16_STACK_RIPPLE_RINGS,
  SHADER_GBO16_STACK_LASER_STRINGS
];
