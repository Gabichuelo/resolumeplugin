/**
 * AETHER-VJ: Curated Cosine Gradient Palettes (Inigo Quilez Mathematical Model)
 * Formula: color(t) = a + b * cos(6.28318 * (c * t + d))
 * Designed for high-contrast LED walls, laser projection, and Resolume luma/alpha keying.
 */

export const PALETTES = [
  {
    id: 0,
    name: 'CYBERPUNK',
    code: 'CYB-01',
    a: [0.42, 0.28, 0.62],
    b: [0.45, 0.38, 0.38],
    c: [0.85, 0.75, 0.85],
    d: [0.00, 0.22, 0.45],
    preview: ['#ff007f', '#7900ff', '#00f0ff']
  },
  {
    id: 1,
    name: 'TECHNO MONOCHROME',
    code: 'MNO-02',
    a: [0.52, 0.52, 0.55],
    b: [0.48, 0.48, 0.48],
    c: [1.00, 1.00, 1.00],
    d: [0.00, 0.00, 0.02],
    preview: ['#1a1a1f', '#8e9299', '#ffffff']
  },
  {
    id: 2,
    name: 'ACID GREEN',
    code: 'ACD-03',
    a: [0.35, 0.65, 0.20],
    b: [0.45, 0.45, 0.30],
    c: [1.00, 1.00, 0.50],
    d: [0.25, 0.00, 0.60],
    preview: ['#0c2e00', '#39ff14', '#d4ff00']
  },
  {
    id: 3,
    name: 'SUNSET IBIZA',
    code: 'IBZ-04',
    a: [0.60, 0.35, 0.45],
    b: [0.45, 0.40, 0.40],
    c: [1.00, 1.00, 1.00],
    d: [0.00, 0.18, 0.42],
    preview: ['#ff2a54', '#ff9900', '#601878']
  },
  {
    id: 4,
    name: 'ICE BLUE',
    code: 'ICE-05',
    a: [0.30, 0.55, 0.72],
    b: [0.35, 0.42, 0.35],
    c: [1.00, 1.00, 1.00],
    d: [0.52, 0.58, 0.65],
    preview: ['#051c38', '#00bfff', '#e0ffff']
  },
  {
    id: 5,
    name: 'INFERNO',
    code: 'INF-06',
    a: [0.58, 0.25, 0.08],
    b: [0.48, 0.38, 0.22],
    c: [1.00, 0.85, 0.60],
    d: [0.00, 0.12, 0.28],
    preview: ['#4a0000', '#ff3c00', '#ffcc00']
  },
  {
    id: 6,
    name: 'GOLD LUXURY',
    code: 'GLD-07',
    a: [0.58, 0.46, 0.24],
    b: [0.42, 0.38, 0.24],
    c: [1.00, 1.00, 0.80],
    d: [0.02, 0.08, 0.20],
    preview: ['#2b1d03', '#d4af37', '#fff1b5']
  },
  {
    id: 7,
    name: 'ULTRAVIOLET',
    code: 'UVX-08',
    a: [0.45, 0.22, 0.68],
    b: [0.45, 0.32, 0.42],
    c: [1.00, 1.00, 1.00],
    d: [0.75, 0.90, 0.55],
    preview: ['#20004d', '#9d00ff', '#ff00c8']
  },
  {
    id: 8,
    name: 'MATRIX',
    code: 'MTX-09',
    a: [0.15, 0.58, 0.28],
    b: [0.22, 0.45, 0.25],
    c: [0.80, 1.00, 0.80],
    d: [0.35, 0.00, 0.30],
    preview: ['#001a06', '#00ff41', '#88ffaa']
  },
  {
    id: 9,
    name: 'INDUSTRIAL RED',
    code: 'IND-10',
    a: [0.55, 0.10, 0.12],
    b: [0.48, 0.16, 0.16],
    c: [1.00, 0.70, 0.70],
    d: [0.00, 0.05, 0.08],
    preview: ['#1a0002', '#e60012', '#ff5533']
  },
  {
    id: 10,
    name: 'GRIDFLOW SILK',
    code: 'GRD-11',
    a: [0.66, 0.32, 0.18],
    b: [0.36, 0.32, 0.16],
    c: [0.85, 0.90, 0.70],
    d: [0.00, 0.10, 0.25],
    preview: ['#5c1328', '#e85d3f', '#ffd166']
  },
  {
    id: 11,
    name: 'CUBECITY POP',
    code: 'CBC-12',
    a: [0.58, 0.16, 0.56],
    b: [0.42, 0.24, 0.40],
    c: [0.90, 0.85, 0.80],
    d: [0.05, 0.28, 0.58],
    preview: ['#4c0099', '#e11d74', '#ff758f']
  },
  {
    id: 12,
    name: 'CHROME CRIMSON',
    code: 'CRM-13',
    a: [0.56, 0.34, 0.38],
    b: [0.44, 0.38, 0.42],
    c: [1.00, 1.00, 1.00],
    d: [0.00, 0.14, 0.18],
    preview: ['#1c202c', '#e6193c', '#eef3ff']
  },
  {
    id: 13,
    name: 'ELECTRIC LAGOON',
    code: 'ELG-14',
    a: [0.22, 0.56, 0.72],
    b: [0.36, 0.42, 0.32],
    c: [0.95, 0.95, 0.85],
    d: [0.50, 0.62, 0.78],
    preview: ['#06285a', '#00cfff', '#c8fff9']
  },
  {
    id: 14,
    name: 'ACID CANDY POP',
    code: 'ACP-15',
    a: [0.64, 0.48, 0.46],
    b: [0.42, 0.46, 0.44],
    c: [1.00, 1.00, 1.00],
    d: [0.02, 0.32, 0.64],
    preview: ['#ff007f', '#ffbe0b', '#00f5d4']
  },
  {
    id: 15,
    name: 'ROYAL AMETHYST',
    code: 'RYL-16',
    a: [0.54, 0.28, 0.52],
    b: [0.44, 0.38, 0.42],
    c: [0.95, 0.90, 0.95],
    d: [0.82, 0.08, 0.42],
    preview: ['#1d0842', '#9b5de5', '#ff9e00']
  },
  {
    id: 16,
    name: 'AFTERLIFE VOID',
    code: 'AFT-17',
    a: [0.48, 0.44, 0.42],
    b: [0.46, 0.42, 0.38],
    c: [0.85, 0.85, 0.85],
    d: [0.02, 0.14, 0.34],
    preview: ['#090d16', '#c8d6e5', '#ff9f43']
  },
  {
    id: 17,
    name: 'PRYDZ HOLO CYAN',
    code: 'PRZ-18',
    a: [0.34, 0.54, 0.72],
    b: [0.42, 0.44, 0.38],
    c: [0.95, 0.95, 0.90],
    d: [0.55, 0.42, 0.28],
    preview: ['#041438', '#00e5ff', '#b388ff']
  },
  {
    id: 18,
    name: 'NEBULA EMERALD',
    code: 'NEB-19',
    a: [0.22, 0.52, 0.48],
    b: [0.42, 0.44, 0.42],
    c: [0.95, 0.90, 0.95],
    d: [0.48, 0.14, 0.62],
    preview: ['#071a18', '#00e6a8', '#c77dff']
  },
  {
    id: 19,
    name: 'SOLAR STAINED GLASS',
    code: 'STG-20',
    a: [0.62, 0.34, 0.18],
    b: [0.38, 0.38, 0.28],
    c: [0.92, 0.88, 0.85],
    d: [0.02, 0.12, 0.36],
    preview: ['#2b0804', '#ff6b1a', '#ffd166']
  },
  {
    id: 20,
    name: 'PSYCHEDELIC NEON',
    code: 'PSY-21',
    a: [0.55, 0.42, 0.58],
    b: [0.46, 0.46, 0.42],
    c: [1.00, 1.00, 1.00],
    d: [0.00, 0.33, 0.67],
    preview: ['#ff00cc', '#00f5ff', '#ffe600']
  },
  {
    id: 21,
    name: 'HYPER INFINITY',
    code: 'INF-22',
    a: [0.28, 0.48, 0.68],
    b: [0.44, 0.44, 0.36],
    c: [0.95, 0.95, 0.90],
    d: [0.62, 0.25, 0.08],
    preview: ['#070b2e', '#00e5ff', '#ff2e93']
  },
  {
    id: 22,
    name: 'COBALT HYPNO',
    code: 'COB-23',
    a: [0.36, 0.46, 0.72],
    b: [0.46, 0.46, 0.34],
    c: [0.85, 0.85, 0.75],
    d: [0.58, 0.52, 0.35],
    preview: ['#001466', '#2b6cff', '#eef6ff']
  },
  {
    id: 23,
    name: 'MAGENTA VORTEX',
    code: 'MAG-24',
    a: [0.60, 0.24, 0.48],
    b: [0.44, 0.36, 0.44],
    c: [0.95, 0.90, 0.95],
    d: [0.00, 0.16, 0.55],
    preview: ['#1e0038', '#ff1e8e', '#ff8c24']
  },
  {
    id: 24,
    name: 'AMBER CYAN TRUSS',
    code: 'ACT-25',
    a: [0.54, 0.44, 0.42],
    b: [0.46, 0.42, 0.48],
    c: [0.95, 0.90, 0.95],
    d: [0.00, 0.24, 0.56],
    preview: ['#071224', '#ff6a00', '#00e5ff']
  },
  {
    id: 25,
    name: 'LIMINAL SAGE',
    code: 'LMS-26',
    a: [0.46, 0.54, 0.52],
    b: [0.42, 0.42, 0.40],
    c: [0.85, 0.85, 0.85],
    d: [0.35, 0.28, 0.30],
    preview: ['#070b0a', '#a8d5c2', '#f2faf6']
  },
  {
    id: 26,
    name: 'SYNTHWAVE SUNSET',
    code: 'SYN-27',
    a: [0.46, 0.36, 0.56],
    b: [0.48, 0.42, 0.40],
    c: [0.95, 0.90, 0.90],
    d: [0.04, 0.28, 0.62],
    preview: ['#140836', '#00e5ff', '#ff9e4a']
  },
  {
    id: 27,
    name: 'BIO GOLD OBSIDIAN',
    code: 'BIO-28',
    a: [0.44, 0.42, 0.38],
    b: [0.48, 0.42, 0.44],
    c: [0.92, 0.92, 0.88],
    d: [0.00, 0.16, 0.54],
    preview: ['#080c14', '#ffb703', '#00b4d8']
  },
  {
    id: 28,
    name: 'STAGE CHROME LED',
    code: 'RIG-29',
    a: [0.52, 0.54, 0.58],
    b: [0.46, 0.46, 0.44],
    c: [0.80, 0.80, 0.80],
    d: [0.00, 0.02, 0.06],
    preview: ['#07080a', '#9aa4b2', '#ffffff']
  },
  {
    id: 29,
    name: 'WARM TUNGSTEN RIG',
    code: 'TNG-30',
    a: [0.58, 0.48, 0.36],
    b: [0.42, 0.42, 0.38],
    c: [0.85, 0.82, 0.78],
    d: [0.00, 0.06, 0.16],
    preview: ['#080706', '#f4c27f', '#fff7e8']
  }
];

/**
 * Linearly interpolates between two palette coefficient sets (for smooth palette morphing)
 * Writes directly into pre-allocated Float32Arrays to avoid GC pressure during 8h sessions.
 */
export function interpolatePalette(palA, palB, mix, outA, outB, outC, outD) {
  const inv = 1.0 - mix;
  for (let i = 0; i < 3; i++) {
    outA[i] = palA.a[i] * inv + palB.a[i] * mix;
    outB[i] = palA.b[i] * inv + palB.b[i] * mix;
    outC[i] = palA.c[i] * inv + palB.c[i] * mix;
    outD[i] = palA.d[i] * inv + palB.d[i] * mix;
  }
}

/**
 * Evaluates a palette in JS for UI swatch/LED color feedback
 */
export function samplePaletteHex(paletteIndex, t) {
  const p = PALETTES[paletteIndex] || PALETTES[0];
  const TAU = 6.28318530718;
  const r = Math.min(255, Math.max(0, Math.round((p.a[0] + p.b[0] * Math.cos(TAU * (p.c[0] * t + p.d[0]))) * 255)));
  const g = Math.min(255, Math.max(0, Math.round((p.a[1] + p.b[1] * Math.cos(TAU * (p.c[1] * t + p.d[1]))) * 255)));
  const b = Math.min(255, Math.max(0, Math.round((p.a[2] + p.b[2] * Math.cos(TAU * (p.c[2] * t + p.d[2]))) * 255)));
  return `rgb(${r}, ${g}, ${b})`;
}
