/**
 * AETHER-VJ: Single Source of Truth Metadata for the 161 Replaced 0–1★ Loops
 * Preserves all array indices 0..1015 so the 855 existing 2–5★ ratings & presets remain 100% intact.
 * Zero dependencies so it can be imported by ESM modules, server-remote.js, and bundled cleanly.
 */

export const REPLACED_01_VERSION = 1;

export const REPLACED_01_IDS = [
  2, 4, 5, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23,
  24, 31, 34, 35, 36, 37, 41, 42, 44, 45, 47, 57, 59, 60, 61, 65, 100, 124,
  125, 128, 129, 132, 133, 150, 154, 160, 161, 163, 165, 166, 167, 185, 186,
  187, 188, 189, 190, 191, 198, 202, 218, 225, 253, 264, 290, 317, 318, 321,
  326, 327, 344, 345, 358, 359, 362, 368, 369, 370, 372, 374, 394, 398, 399,
  400, 402, 408, 409, 410, 412, 415, 417, 440, 442, 444, 445, 460, 464, 465,
  466, 467, 468, 469, 480, 481, 486, 487, 509, 510, 511, 512, 513, 514, 515,
  518, 519, 520, 521, 523, 524, 525, 530, 533, 534, 539, 543, 544, 556, 557,
  558, 559, 581, 582, 587, 588, 608, 609, 619, 625, 629, 646, 650, 652, 653,
  654, 655, 656, 659, 690, 691, 692, 733, 738, 740, 819, 838, 840, 844, 891,
  966, 989, 990
];

const R01_FAMILIES = [
  {
    family: 'polyPortalTunnel',
    variants: [
      { name: '★ TÚNEL HEXAGONAL NEÓN LED', shape: 0, rings: 10, twist: 0.42, speed: 0.24, palA: 0.14, palB: 0.62, spokes: 6, dotFreq: 6.0, zoom: 2.85, coreGlow: 0.55 },
      { name: '★ TÚNEL ROMBO DIAMANTE LÁSER', shape: 1, rings: 11, twist: -0.35, speed: 0.27, palA: 0.08, palB: 0.56, spokes: 4, dotFreq: 7.0, zoom: 2.90, coreGlow: 0.62 },
      { name: '★ TÚNEL CUADRADO INFINITO ORO', shape: 2, rings: 10, twist: 0.22, speed: 0.22, palA: 0.12, palB: 0.72, spokes: 8, dotFreq: 5.0, zoom: 2.75, coreGlow: 0.48 },
      { name: '★ TÚNEL TRIÁNGULO PRISMA CYBER', shape: 3, rings: 9, twist: 0.58, speed: 0.29, palA: 0.48, palB: 0.88, spokes: 6, dotFreq: 6.0, zoom: 2.95, coreGlow: 0.66 },
      { name: '★ TÚNEL CÁPSULA TITANIO 3D', shape: 4, rings: 11, twist: -0.26, speed: 0.25, palA: 0.54, palB: 0.16, spokes: 8, dotFreq: 8.0, zoom: 2.80, coreGlow: 0.52 },
      { name: '★ TÚNEL ANILLOS TURBINA AZUL', shape: 5, rings: 12, twist: 0.18, speed: 0.30, palA: 0.58, palB: 0.92, spokes: 10, dotFreq: 9.0, zoom: 2.88, coreGlow: 0.60 },
      { name: '★ TÚNEL HEXA VÓRTICE RUBÍ', shape: 0, rings: 12, twist: -0.64, speed: 0.28, palA: 0.02, palB: 0.48, spokes: 6, dotFreq: 7.0, zoom: 3.00, coreGlow: 0.64 },
      { name: '★ TÚNEL MARCO BISELADO ESMERALDA', shape: 4, rings: 10, twist: 0.34, speed: 0.23, palA: 0.38, palB: 0.78, spokes: 4, dotFreq: 6.0, zoom: 2.78, coreGlow: 0.50 },
      { name: '★ TÚNEL PENTAPORTAL ESPECTRAL', shape: 1, rings: 12, twist: 0.76, speed: 0.26, palA: 0.24, palB: 0.82, spokes: 8, dotFreq: 8.0, zoom: 2.92, coreGlow: 0.58 }
    ]
  },
  {
    family: 'chevronTrussVault',
    variants: [
      { name: '★ BÓVEDA CHEVRON TITANIO', mode: 0, slope: 1.12, ribFreq: 14.0, bayScale: 1.45, speed: 0.56, palA: 0.18, palB: 0.64, dir: 1.0 },
      { name: '★ BÓVEDA A-FRAME ÁMBAR LED', mode: 0, slope: 0.88, ribFreq: 18.0, bayScale: 1.70, speed: 0.62, palA: 0.08, palB: 0.54, dir: -1.0 },
      { name: '★ CELOSÍA ROMBO ESCENARIO X4', mode: 1, slope: 1.25, ribFreq: 12.0, bayScale: 1.35, speed: 0.52, palA: 0.56, palB: 0.86, dir: 1.0 },
      { name: '★ BÓVEDA CRUZADA CROMO NEÓN', mode: 1, slope: 0.96, ribFreq: 16.0, bayScale: 1.60, speed: 0.66, palA: 0.42, palB: 0.12, dir: -1.0 },
      { name: '★ PASARELA CHEVRON VÉRTIGO', mode: 2, slope: 1.40, ribFreq: 15.0, bayScale: 1.55, speed: 0.70, palA: 0.76, palB: 0.22, dir: 1.0 },
      { name: '★ CÚPULA COSTILLAS PLATINO', mode: 2, slope: 0.78, ribFreq: 20.0, bayScale: 1.85, speed: 0.48, palA: 0.62, palB: 0.06, dir: -1.0 },
      { name: '★ TECHO TRUSS ESTADIO LED', mode: 0, slope: 1.52, ribFreq: 13.0, bayScale: 1.30, speed: 0.58, palA: 0.30, palB: 0.78, dir: 1.0 },
      { name: '★ ARCO DIAGONAL FUSIÓN LÁSER', mode: 1, slope: 1.08, ribFreq: 22.0, bayScale: 1.90, speed: 0.64, palA: 0.88, palB: 0.46, dir: -1.0 }
    ]
  },
  {
    family: 'stainedGlassTunnel',
    variants: [
      { name: '★ VIDRIERA DIAMANTE IRLANDESA', metric: 0, tilesU: 16.0, tilesV: 2.2, twist: 0.0, speed: 1.25, palA: 0.14, palB: 0.72, bevel: 0.11, shape: 0 },
      { name: '★ TÚNEL CRISTAL ZAFIRO 3D', metric: 1, tilesU: 14.0, tilesV: 2.6, twist: 0.42, speed: 1.45, palA: 0.56, palB: 0.84, bevel: 0.10, shape: 1 },
      { name: '★ CATEDRAL VITRAL RUBÍ ORO', metric: 2, tilesU: 12.0, tilesV: 1.9, twist: -0.35, speed: 1.15, palA: 0.04, palB: 0.52, bevel: 0.12, shape: 0 },
      { name: '★ TÚNEL FACETAS ESMERALDA', metric: 0, tilesU: 18.0, tilesV: 2.4, twist: 0.65, speed: 1.55, palA: 0.34, palB: 0.78, bevel: 0.09, shape: 2 },
      { name: '★ POZO CRISTAL AMATISTA', metric: 1, tilesU: 10.0, tilesV: 2.0, twist: -0.55, speed: 1.35, palA: 0.76, palB: 0.24, bevel: 0.13, shape: 1 },
      { name: '★ BÓVEDA PRISMA CROMÁTICO', metric: 2, tilesU: 20.0, tilesV: 2.8, twist: 0.28, speed: 1.60, palA: 0.46, palB: 0.92, bevel: 0.08, shape: 2 },
      { name: '★ MOSAICO CÚPULA TORCIDA', metric: 1, tilesU: 15.0, tilesV: 2.1, twist: 0.88, speed: 1.30, palA: 0.18, palB: 0.66, bevel: 0.11, shape: 0 },
      { name: '★ VIDRIERA HIPERCUBO NEÓN', metric: 2, tilesU: 16.0, tilesV: 2.5, twist: -0.72, speed: 1.50, palA: 0.62, palB: 0.12, bevel: 0.10, shape: 1 }
    ]
  },
  {
    family: 'fracturedKaleido3D',
    variants: [
      { name: '★ CALEIDOSCOPIO CRISTAL X6', folds: 6.0, scale: 2.8, shape: 0, spin: 0.18, drift: 0.55, palA: 0.10, palB: 0.62, bevel: 0.11 },
      { name: '★ CALEIDOSCOPIO ROMBO X8', folds: 8.0, scale: 3.2, shape: 1, spin: -0.22, drift: 0.48, palA: 0.54, palB: 0.88, bevel: 0.10 },
      { name: '★ CALEIDOSCOPIO HEXA X6', folds: 6.0, scale: 2.5, shape: 2, spin: 0.14, drift: 0.62, palA: 0.36, palB: 0.14, bevel: 0.12 },
      { name: '★ CALEIDOSCOPIO ESTRELLA X10', folds: 10.0, scale: 3.6, shape: 1, spin: -0.16, drift: 0.50, palA: 0.78, palB: 0.32, bevel: 0.09 },
      { name: '★ CALEIDOSCOPIO PRISMA X4', folds: 4.0, scale: 2.4, shape: 0, spin: 0.25, drift: 0.70, palA: 0.04, palB: 0.58, bevel: 0.13 },
      { name: '★ CALEIDOSCOPIO DIAMANTE X12', folds: 12.0, scale: 4.0, shape: 2, spin: 0.12, drift: 0.42, palA: 0.62, palB: 0.18, bevel: 0.08 },
      { name: '★ CALEIDOSCOPIO VÓRTICE X5', folds: 5.0, scale: 3.0, shape: 1, spin: -0.28, drift: 0.66, palA: 0.22, palB: 0.74, bevel: 0.11 },
      { name: '★ CALEIDOSCOPIO JOYA X8', folds: 8.0, scale: 2.7, shape: 0, spin: 0.20, drift: 0.58, palA: 0.86, palB: 0.42, bevel: 0.12 }
    ]
  },
  {
    family: 'voxelHyperboxCanyon',
    variants: [
      { name: '★ CAÑÓN VOXEL BRUTALISTA CIAN', mode: 0, cols: 8.0, depthSpd: 1.9, twist: 0.0, palA: 0.54, palB: 0.12, glow: 0.88, round: 0.05 },
      { name: '★ TÚNEL HYPERBOX DATOS ORO', mode: 1, cols: 10.0, depthSpd: 2.2, twist: 0.25, palA: 0.12, palB: 0.62, glow: 0.92, round: 0.04 },
      { name: '★ CORREDOR MONOLITOS OBSIDIANA', mode: 2, cols: 6.0, depthSpd: 1.6, twist: -0.18, palA: 0.76, palB: 0.52, glow: 0.82, round: 0.07 },
      { name: '★ TÚNEL CUBOS KNOCKOUT NEÓN', mode: 0, cols: 12.0, depthSpd: 2.4, twist: 0.38, palA: 0.88, palB: 0.42, glow: 0.95, round: 0.03 },
      { name: '★ CAÑÓN BLOQUES ESMERALDA 3D', mode: 1, cols: 9.0, depthSpd: 1.8, twist: -0.32, palA: 0.36, palB: 0.74, glow: 0.85, round: 0.06 },
      { name: '★ TÚNEL ARISTA LÁSER RUBÍ', mode: 2, cols: 11.0, depthSpd: 2.5, twist: 0.44, palA: 0.04, palB: 0.56, glow: 0.94, round: 0.04 },
      { name: '★ POZO VOXEL CÚBICO ULTRA', mode: 0, cols: 14.0, depthSpd: 2.1, twist: -0.12, palA: 0.62, palB: 0.18, glow: 0.90, round: 0.05 },
      { name: '★ GALERÍA PILARES PLATINO 3D', mode: 1, cols: 7.0, depthSpd: 1.7, twist: 0.15, palA: 0.22, palB: 0.68, glow: 0.84, round: 0.08 }
    ]
  },
  {
    family: 'hyperwarpVortex',
    variants: [
      { name: '★ HIPERWARP VÓRTICE ROMBO', streaks: 18.0, gates: 6, speed: 0.30, twist: 0.55, palA: 0.24, palB: 0.72, gateShape: 0 },
      { name: '★ SPEED RACER TÚNEL HEXA', streaks: 24.0, gates: 7, speed: 0.36, twist: -0.42, palA: 0.56, palB: 0.10, gateShape: 1 },
      { name: '★ ESTELAS HIPERVELOCIDAD ORO', streaks: 20.0, gates: 5, speed: 0.40, twist: 0.18, palA: 0.10, palB: 0.58, gateShape: 2 },
      { name: '★ VÓRTICE HIPERTORCIDO AZUL', streaks: 16.0, gates: 8, speed: 0.32, twist: 0.95, palA: 0.60, palB: 0.88, gateShape: 0 },
      { name: '★ WARP TRIÁNGULO MAGENTA', streaks: 22.0, gates: 6, speed: 0.38, twist: -0.78, palA: 0.84, palB: 0.46, gateShape: 3 },
      { name: '★ CORRIENTE LÁSER VERDE NEÓN', streaks: 28.0, gates: 7, speed: 0.34, twist: 0.35, palA: 0.36, palB: 0.78, gateShape: 1 },
      { name: '★ SALTO ESPACIAL CÁPSULAS', streaks: 26.0, gates: 6, speed: 0.42, twist: -0.60, palA: 0.70, palB: 0.16, gateShape: 2 },
      { name: '★ TÚNEL TORBELLINO RUBÍ', streaks: 19.0, gates: 8, speed: 0.35, twist: 1.15, palA: 0.02, palB: 0.52, gateShape: 3 }
    ]
  },
  {
    family: 'turbineIrisTunnel',
    variants: [
      { name: '★ TURBINA PLACAS REFLECTANTES', slabs: 14.0, spin: 0.35, speed: 1.9, wave: 1.6, palA: 0.72, palB: 0.16, blades: 0 },
      { name: '★ CÁMARA CHEVRONS ESMERALDA', slabs: 12.0, spin: -0.42, speed: 2.1, wave: 2.1, palA: 0.38, palB: 0.82, blades: 1 },
      { name: '★ TÚNEL IRIS REVERSIÓN MAGENTA', slabs: 16.0, spin: 0.52, speed: 2.3, wave: 1.8, palA: 0.84, palB: 0.52, blades: 0 },
      { name: '★ ROTOR TITANIO 3D COBALTO', slabs: 10.0, spin: -0.28, speed: 1.6, wave: 2.4, palA: 0.58, palB: 0.12, blades: 1 },
      { name: '★ HÉLICE LÁSER ÁMBAR', slabs: 18.0, spin: 0.46, speed: 2.2, wave: 1.5, palA: 0.10, palB: 0.64, blades: 0 },
      { name: '★ TURBINA HUD POLIGONAL', slabs: 20.0, spin: -0.38, speed: 2.0, wave: 2.2, palA: 0.48, palB: 0.90, blades: 1 },
      { name: '★ CORONA REFLEJOS VIOLETA', slabs: 15.0, spin: 0.62, speed: 2.4, wave: 1.9, palA: 0.78, palB: 0.28, blades: 0 },
      { name: '★ CILINDRO ASPAS PLATINO', slabs: 13.0, spin: -0.55, speed: 1.8, wave: 2.6, palA: 0.22, palB: 0.66, blades: 1 }
    ]
  },
  {
    family: 'cymaticMandala3D',
    variants: [
      { name: '★ COPO CIMÁTICO CRISTAL X8', petals: 8.0, ringFreq: 9.0, twist: 0.35, layers: 4, palA: 0.54, palB: 0.14 },
      { name: '★ FILIGRANA ELÉCTRICA SAGRADA', petals: 12.0, ringFreq: 11.0, twist: -0.28, layers: 5, palA: 0.78, palB: 0.42 },
      { name: '★ ESPIRAL SAGRADA LATERALUS', petals: 7.0, ringFreq: 8.0, twist: 0.62, layers: 4, palA: 0.12, palB: 0.64 },
      { name: '★ MANDALA RESONANCIA ORO', petals: 6.0, ringFreq: 12.0, twist: -0.45, layers: 5, palA: 0.16, palB: 0.72 },
      { name: '★ ESTRELLA ARMÓNICA ESMERALDA', petals: 10.0, ringFreq: 10.0, twist: 0.22, layers: 4, palA: 0.36, palB: 0.84 },
      { name: '★ ROSA CIMÁTICA MAGENTA', petals: 9.0, ringFreq: 13.0, twist: -0.54, layers: 5, palA: 0.86, palB: 0.48 },
      { name: '★ GEOMETRÍA PLASMA X16', petals: 16.0, ringFreq: 9.5, twist: 0.40, layers: 4, palA: 0.60, palB: 0.08 },
      { name: '★ FLOR DE LUZ RUBÍ 3D', petals: 14.0, ringFreq: 10.5, twist: -0.32, layers: 5, palA: 0.04, palB: 0.56 }
    ]
  },
  {
    family: 'liquidChromeRelief',
    variants: [
      { name: '★ CROMO LÍQUIDO ARCOÍRIS 3D', scale: 1.5, folds: 7.5, warp: 1.35, speed: 0.42, palA: 0.82, palB: 0.18, spec: 24.0 },
      { name: '★ SEDA MERCURIO COBALTO', scale: 1.8, folds: 9.0, warp: 1.60, speed: 0.38, palA: 0.56, palB: 0.12, spec: 30.0 },
      { name: '★ ONDAS ORO FUNDIDO 3D', scale: 1.3, folds: 6.5, warp: 1.20, speed: 0.35, palA: 0.10, palB: 0.62, spec: 26.0 },
      { name: '★ PLASMA SEDA ESMERALDA', scale: 2.0, folds: 8.5, warp: 1.50, speed: 0.44, palA: 0.36, palB: 0.78, spec: 22.0 },
      { name: '★ TORRENTE CROMO RUBÍ', scale: 1.6, folds: 10.0, warp: 1.45, speed: 0.46, palA: 0.02, palB: 0.54, spec: 28.0 },
      { name: '★ SATÉN LÍQUIDO AMATISTA', scale: 1.4, folds: 7.0, warp: 1.70, speed: 0.40, palA: 0.74, palB: 0.32, spec: 20.0 },
      { name: '★ RELIEVE TITANIO IRIDISCENTE', scale: 2.2, folds: 11.0, warp: 1.30, speed: 0.36, palA: 0.46, palB: 0.90, spec: 32.0 },
      { name: '★ OLEAJE COSENO NEÓN 3D', scale: 1.7, folds: 8.0, warp: 1.55, speed: 0.48, palA: 0.24, palB: 0.68, spec: 25.0 }
    ]
  },
  {
    family: 'equalizerMountain3D',
    variants: [
      { name: '★ MONTAÑAS ECUALIZADOR CIAN', mode: 0, freq: 1.6, speed: 1.8, amp: 0.85, palA: 0.54, palB: 0.14 },
      { name: '★ HORIZONTE CIRCUITO ORO 3D', mode: 1, freq: 1.35, speed: 2.0, amp: 0.90, palA: 0.12, palB: 0.58 },
      { name: '★ CORDILLERA SINTWAVE RUBÍ', mode: 0, freq: 2.1, speed: 2.2, amp: 0.80, palA: 0.04, palB: 0.66 },
      { name: '★ LLANURA FRACTAL ESMERALDA', mode: 1, freq: 1.5, speed: 1.7, amp: 0.88, palA: 0.36, palB: 0.76 },
      { name: '★ CAÑÓN EQ MAGENTA ESPEJO', mode: 0, freq: 1.9, speed: 2.4, amp: 0.92, palA: 0.84, palB: 0.46 },
      { name: '★ AUTOPISTA PCB COBALTO', mode: 1, freq: 1.7, speed: 2.1, amp: 0.86, palA: 0.58, palB: 0.88 },
      { name: '★ CRESTA PULSO ÁMBAR 3D', mode: 0, freq: 1.4, speed: 1.9, amp: 0.84, palA: 0.08, palB: 0.52 },
      { name: '★ PISTA DATOS VIOLETA ESPEJO', mode: 1, freq: 2.0, speed: 2.3, amp: 0.90, palA: 0.74, palB: 0.22 }
    ]
  },
  {
    family: 'nestedGimbal3D',
    variants: [
      { name: '★ CUBOS ANIDADOS GIMBAL ORO', count: 7, shape: 0, spin: 0.34, scale: 1.0, palA: 0.12, palB: 0.58 },
      { name: '★ GIMBAL ROMBO CIAN LÁSER', count: 8, shape: 1, spin: -0.40, scale: 1.05, palA: 0.54, palB: 0.86 },
      { name: '★ JAULA HEXAGONAL GIMBAL', count: 7, shape: 2, spin: 0.28, scale: 0.98, palA: 0.36, palB: 0.78 },
      { name: '★ GIROSCOPIO ANILLOS NEÓN', count: 8, shape: 3, spin: -0.36, scale: 1.08, palA: 0.76, palB: 0.18 },
      { name: '★ REACTOR MARCOS MAGENTA', count: 9, shape: 0, spin: 0.44, scale: 1.02, palA: 0.86, palB: 0.44 },
      { name: '★ ÓRBITA CRISTAL DIAMANTE', count: 7, shape: 1, spin: -0.30, scale: 1.06, palA: 0.46, palB: 0.92 },
      { name: '★ BÓVEDA ANILLOS PLATINO', count: 8, shape: 3, spin: 0.38, scale: 0.96, palA: 0.62, palB: 0.10 },
      { name: '★ GIMBAL TRIÁNGULO RUBÍ', count: 8, shape: 2, spin: -0.46, scale: 1.04, palA: 0.04, palB: 0.56 }
    ]
  },
  {
    family: 'cyberMatrixCorridor',
    variants: [
      { name: '★ CÓDIGO MATRIX VERDE 3D', cols: 14.0, speed: 2.0, palA: 0.36, palB: 0.54, mode: 0 },
      { name: '★ CIRCUITO PCB COBALTO 3D', cols: 10.0, speed: 1.7, palA: 0.58, palB: 0.14, mode: 1 },
      { name: '★ RIELES TÉCNICOS ILIUM', cols: 12.0, speed: 2.3, palA: 0.48, palB: 0.86, mode: 0 },
      { name: '★ CORREDOR DATOS ÁMBAR', cols: 16.0, speed: 1.9, palA: 0.10, palB: 0.62, mode: 1 },
      { name: '★ TÚNEL MATRIX CIAN NEÓN', cols: 18.0, speed: 2.5, palA: 0.52, palB: 0.84, mode: 0 },
      { name: '★ CONDUCTO PCB RUBÍ 3D', cols: 11.0, speed: 1.8, palA: 0.04, palB: 0.56, mode: 1 },
      { name: '★ FLUJO BINARIO VIOLETA', cols: 15.0, speed: 2.2, palA: 0.76, palB: 0.24, mode: 0 },
      { name: '★ TRAZAS ORO CIBERNÉTICO', cols: 13.0, speed: 2.1, palA: 0.14, palB: 0.68, mode: 1 }
    ]
  },
  {
    family: 'galacticGravityWell',
    variants: [
      { name: '★ POZO GRAVITATORIO ORO', arms: 3.0, tight: 3.8, speed: 0.85, palA: 0.08, palB: 0.18, rings: 3 },
      { name: '★ GALAXIA ESPIRAL CIAN', arms: 4.0, tight: 4.4, speed: -0.92, palA: 0.54, palB: 0.76, rings: 4 },
      { name: '★ AGUJERO NEGRO MAGENTA', arms: 2.0, tight: 5.2, speed: 1.05, palA: 0.84, palB: 0.14, rings: 4 },
      { name: '★ ESPIRAL BOKEH ESMERALDA', arms: 5.0, tight: 3.4, speed: -0.78, palA: 0.36, palB: 0.58, rings: 3 },
      { name: '★ NEBULOSA VÓRTICE RUBÍ', arms: 3.0, tight: 4.8, speed: 0.96, palA: 0.02, palB: 0.82, rings: 4 },
      { name: '★ SINGULARIDAD PLATINO 3D', arms: 6.0, tight: 4.0, speed: -0.88, palA: 0.62, palB: 0.12, rings: 3 },
      { name: '★ CORRIENTE ASTRAL VIOLETA', arms: 4.0, tight: 5.0, speed: 1.10, palA: 0.74, palB: 0.46, rings: 4 },
      { name: '★ DISCO ACRECIÓN ÁMBAR', arms: 2.0, tight: 3.6, speed: -0.82, palA: 0.12, palB: 0.54, rings: 3 }
    ]
  },
  {
    family: 'kineticMonolithWall',
    variants: [
      { name: '★ MURO HEXÁGONOS 3D RELIEVE', shape: 0, dens: 5.2, waveSpd: 2.2, palA: 0.54, palB: 0.14, bevel: 0.12 },
      { name: '★ PANELES OP-ART BISELADOS', shape: 1, dens: 6.0, waveSpd: 2.6, palA: 0.12, palB: 0.62, bevel: 0.11 },
      { name: '★ BLOQUES 3D ESCÁNER COLOR', shape: 2, dens: 4.8, waveSpd: 1.9, palA: 0.84, palB: 0.48, bevel: 0.13 },
      { name: '★ ROMBOS CINÉTICOS ESMERALDA', shape: 3, dens: 5.6, waveSpd: 2.4, palA: 0.36, palB: 0.78, bevel: 0.10 },
      { name: '★ TECLAS LED PULSO RUBÍ', shape: 1, dens: 7.0, waveSpd: 2.8, palA: 0.04, palB: 0.56, bevel: 0.09 },
      { name: '★ MONOLITOS DIAMANTE ORO', shape: 3, dens: 4.4, waveSpd: 2.0, palA: 0.16, palB: 0.68, bevel: 0.13 },
      { name: '★ BALDOSAS CROMO AMATISTA', shape: 2, dens: 6.4, waveSpd: 2.3, palA: 0.76, palB: 0.24, bevel: 0.10 },
      { name: '★ PANEL HEXA TURBINA CIAN', shape: 0, dens: 6.2, waveSpd: 2.5, palA: 0.58, palB: 0.90, bevel: 0.11 }
    ]
  },
  {
    family: 'stadiumLaserTruss',
    variants: [
      { name: '★ HACES DIAGONALES ÁMBAR 3D', beams: 10, originMode: 0, speed: 0.65, palA: 0.12, palB: 0.56 },
      { name: '★ ABANICO LÁSER ESTADIO CIAN', beams: 12, originMode: 1, speed: 0.72, palA: 0.54, palB: 0.86 },
      { name: '★ CRUCE PRISMAS MAGENTA', beams: 10, originMode: 2, speed: 0.60, palA: 0.84, palB: 0.46 },
      { name: '★ RAYOS CATEDRAL ESMERALDA', beams: 14, originMode: 0, speed: 0.78, palA: 0.36, palB: 0.78 },
      { name: '★ TRUSS LÁSER ESCENARIO RUBÍ', beams: 12, originMode: 1, speed: 0.68, palA: 0.04, palB: 0.58 },
      { name: '★ VELO LÁSER VIOLETA 3D', beams: 11, originMode: 2, speed: 0.74, palA: 0.76, palB: 0.18 },
      { name: '★ SINFONÍA HAZ PLATINO', beams: 13, originMode: 0, speed: 0.62, palA: 0.22, palB: 0.64 },
      { name: '★ ABANICO DOBLE ORO COBALTO', beams: 12, originMode: 1, speed: 0.80, palA: 0.14, palB: 0.60 }
    ]
  },
  {
    family: 'voronoiCrystalCathedral',
    variants: [
      { name: '★ CRISTALES VORONOI ACUA 3D', scale: 3.4, speed: 0.48, palA: 0.48, palB: 0.72, ridge: 4.5 },
      { name: '★ CATEDRAL CÁUSTICA ORO', scale: 2.9, speed: 0.42, palA: 0.12, palB: 0.58, ridge: 5.0 },
      { name: '★ RED BIOLUMINISCENTE VIOLETA', scale: 4.0, speed: 0.54, palA: 0.76, palB: 0.44, ridge: 4.2 },
      { name: '★ GEODA ESMERALDA LÍQUIDA', scale: 3.2, speed: 0.45, palA: 0.36, palB: 0.68, ridge: 4.8 },
      { name: '★ VIDRIO VORONOI RUBÍ NEÓN', scale: 3.8, speed: 0.52, palA: 0.04, palB: 0.54, ridge: 4.6 },
      { name: '★ MARMOL CÁUSTICO COBALTO', scale: 2.7, speed: 0.40, palA: 0.60, palB: 0.16, ridge: 5.2 },
      { name: '★ TEJIDO CRISTAL MAGENTA', scale: 4.2, speed: 0.56, palA: 0.84, palB: 0.52, ridge: 4.0 },
      { name: '★ PRISMA VORONOI ÁMBAR 3D', scale: 3.5, speed: 0.46, palA: 0.16, palB: 0.64, ridge: 4.7 }
    ]
  },
  {
    family: 'spiralRibbedAbyss',
    variants: [
      { name: '★ COSTILLAS ABISMO ESPIRAL', ribs: 12.0, twist: 2.6, speed: 1.5, palA: 0.58, palB: 0.14 },
      { name: '★ TÚNEL REJILLA LÍQUIDA ORO', ribs: 10.0, twist: -2.2, speed: 1.8, palA: 0.12, palB: 0.64 },
      { name: '★ GARGANTA NEÓN MAGENTA', ribs: 14.0, twist: 3.2, speed: 1.6, palA: 0.84, palB: 0.46 },
      { name: '★ TOROIDE ESPIRAL ESMERALDA', ribs: 11.0, twist: -2.8, speed: 1.9, palA: 0.36, palB: 0.78 },
      { name: '★ ABISMO ANILLOS RUBÍ 3D', ribs: 16.0, twist: 2.4, speed: 2.0, palA: 0.04, palB: 0.54 },
      { name: '★ WORMHOLE COSTILLAS CIAN', ribs: 9.0, twist: -3.5, speed: 1.7, palA: 0.52, palB: 0.88 },
      { name: '★ TÚNEL ESPIRAL AMATISTA', ribs: 13.0, twist: 2.9, speed: 1.65, palA: 0.74, palB: 0.22 },
      { name: '★ VÓRTICE TORCIDO PLATINO', ribs: 15.0, twist: -2.5, speed: 2.1, palA: 0.22, palB: 0.68 }
    ]
  },
  {
    family: 'cylinderEqualizerTunnel',
    variants: [
      { name: '★ ECUALIZADOR CILINDRO CIAN', cols: 16.0, speed: 2.0, palA: 0.54, palB: 0.14, twist: 0.35 },
      { name: '★ TAMBOR ESPACIAL ORO LED', cols: 14.0, speed: 1.8, palA: 0.12, palB: 0.60, twist: -0.25 },
      { name: '★ TÚNEL ESPECTRO MAGENTA', cols: 20.0, speed: 2.2, palA: 0.84, palB: 0.48, twist: 0.42 },
      { name: '★ CILINDRO RITMO ESMERALDA', cols: 18.0, speed: 1.9, palA: 0.36, palB: 0.78, twist: -0.38 },
      { name: '★ TUBO AUDIO RUBÍ 3D', cols: 12.0, speed: 2.4, palA: 0.04, palB: 0.56, twist: 0.20 },
      { name: '★ CÁMARA EQ VIOLETA', cols: 22.0, speed: 2.1, palA: 0.76, palB: 0.24, twist: -0.46 },
      { name: '★ TAMBOR NEÓN COBALTO', cols: 16.0, speed: 2.3, palA: 0.60, palB: 0.12, twist: 0.52 },
      { name: '★ ECUALIZADOR 360° ÁMBAR', cols: 24.0, speed: 1.95, palA: 0.10, palB: 0.66, twist: -0.30 }
    ]
  },
  {
    family: 'discoCubeBokehTube',
    variants: [
      { name: '★ TUBO ESFERAS COLOR 3D', mode: 0, count: 10.0, speed: 1.7, twist: 0.55, palA: 0.16, palB: 0.64 },
      { name: '★ TÚNEL CUBOS ELECTRO DISCO', mode: 1, count: 10.0, speed: 1.9, twist: -0.42, palA: 0.56, palB: 0.88 },
      { name: '★ ESPIRAL PERLAS BOKEH ORO', mode: 0, count: 12.0, speed: 1.5, twist: 0.78, palA: 0.10, palB: 0.52 },
      { name: '★ CORREDOR DADOS MAGENTA', mode: 1, count: 12.0, speed: 2.1, twist: -0.62, palA: 0.84, palB: 0.44 },
      { name: '★ TUBO ORBES ESMERALDA', mode: 0, count: 9.0, speed: 1.8, twist: 0.45, palA: 0.36, palB: 0.78 },
      { name: '★ TÚNEL CUBOS RUBÍ CROMO', mode: 1, count: 11.0, speed: 2.0, twist: -0.35, palA: 0.04, palB: 0.58 },
      { name: '★ ESPIRAL ESFERAS AMATISTA', mode: 0, count: 11.0, speed: 1.6, twist: 0.88, palA: 0.76, palB: 0.22 },
      { name: '★ TUBO DISCO PLATINO NEÓN', mode: 1, count: 13.0, speed: 2.2, twist: -0.50, palA: 0.48, palB: 0.90 }
    ]
  },
  {
    family: 'prismaticMirrorHall',
    variants: [
      { name: '★ SALÓN PANORÁMICO COBRE', arches: 9, shape: 0, speed: 0.28, palA: 0.08, palB: 0.56 },
      { name: '★ GALERÍA ESPEJOS CIAN 3D', arches: 10, shape: 1, speed: 0.32, palA: 0.54, palB: 0.86 },
      { name: '★ PÓRTICOS INFINITOS ORO', arches: 8, shape: 2, speed: 0.26, palA: 0.14, palB: 0.68 },
      { name: '★ SALA PRISMA MAGENTA', arches: 10, shape: 0, speed: 0.34, palA: 0.84, palB: 0.48 },
      { name: '★ ARCOS REFLEJO ESMERALDA', arches: 9, shape: 1, speed: 0.30, palA: 0.36, palB: 0.78 },
      { name: '★ PASILLO CUADROS MINIMAL 3D', arches: 11, shape: 2, speed: 0.29, palA: 0.60, palB: 0.12 },
      { name: '★ BÓVEDA ESPEJO RUBÍ LÁSER', arches: 9, shape: 0, speed: 0.36, palA: 0.04, palB: 0.54 },
      { name: '★ ATRIO CRISTAL VIOLETA', arches: 10, shape: 1, speed: 0.27, palA: 0.76, palB: 0.22 }
    ]
  }
];

export const REPLACED_01_SPECS = (() => {
  const specs = [];
  let cursor = 0;
  for (const group of R01_FAMILIES) {
    for (const v of group.variants) {
      specs.push({
        id: REPLACED_01_IDS[cursor++],
        family: group.family,
        ...v
      });
    }
  }
  return specs;
})();

export const REPLACED_01_NAMES = Object.fromEntries(
  REPLACED_01_SPECS.map((s) => [s.id, s.name])
);
